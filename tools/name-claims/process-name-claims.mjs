#!/usr/bin/env node
// Fluid name-claims processor: signed claim → Nostr → names.json.
//
// The app publishes a signed name claim as a Nostr kind-30078 event
// (see buildSignedNameClaim in src/wallet-core.js). This processor
// reads recent claim events from the same public relays and, for
// each claim in ARRIVAL order (the order this processor first
// observed it — see decideClaims; security audit H-D, 2026-11-15):
//   1. verifies the Nostr event's own Schnorr signature;
//   2. verifies the claim inside it with the app's own rules
//      (verifyNameClaim: name format + every address sanitized +
//      the EIP-191 signature recovering EXACTLY the claimed EVM
//      address — a tampered claim can never verify);
//   3. enforces first-come-first-served: the name must not exist in
//      the published names.json, nor have been won by an earlier
//      valid claim in this or a prior run. An identical re-claim of
//      an already-published entry (same name, same addresses) is an
//      idempotent no-op, never an edit.
// Winners are appended to names.json — the registry is append-only
// in this flow; the processor never edits or removes an entry — and
// the file is committed ALONE (the repo's names-commit pattern) and
// pushed via the working SSH route, after a pull --rebase (hand
// commits may land from elsewhere). New names are capped per run.
// ONE exception to append-only (2026-11-09, native Lightning): a
// SAME-OWNER UPDATE — a verified claim whose EVM equals the
// registered entry's EVM and which does not try to move a
// registered chain address — merges into the published entry (see
// nameUpdateMerge). The claim's EIP-191 signature recovering the
// registered EVM address is the ownership proof, so only the owner
// can ever do this; it exists so a live name can gain or refresh
// its Lightning fields (ln / lnOffer) through the same pipeline
// instead of a hand edit.
// The operator-removal path (2026-11-11): names-retired.json at the
// repo root lists names the registry operator has retired (first
// used for the 46 QA/walk test names whose wallet keys no longer
// exist anywhere). A retired name is stripped from the registry if
// present, and EVERY claim for it is refused — including a rescan
// of its original winning event after a state loss, and any fresh
// claim from any wallet. The names stay in the processor state's
// winners map as well, so FCFS refuses them twice over. Retirement
// is deliberately one-way: un-retiring is a hand edit of
// names-retired.json by the operator, never a claim.
// The same names.json is then published to the gh-pages branch:
// the live site (and the registry URL every wallet reads) is served
// from gh-pages, so a main-only names commit never resolves for
// anyone — the old hand pattern paired every names commit with a
// full release for exactly this reason. The sync also maintains
// the LNURL step-1 files (.well-known/lnurlp/<name>) derived from
// the registry's lnBridge opt-ins — the only other artifact class
// it touches — and runs on every run so a failed sync heals
// itself on the next one.
//
// State + a decision log live OUTSIDE the repo, under the Fluid
// goal's hidden_files (override with FLUID_NAME_CLAIMS_STATE_DIR).
// The run refuses to touch git while the working tree has tracked
// changes (a release may be in flight) and reports that as a skip,
// not a failure. Hard failures exit 1; the scheduled job reports
// failures only.
//
// Usage:
//   node tools/name-claims/process-name-claims.mjs [--dry-run]
//   --dry-run: fetch + decide + print, no state writes, no git ops.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync, copyFileSync, cpSync, rmSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { NAME_CLAIM_KIND, NAME_CLAIM_D_PREFIX, NAME_CLAIM_RELAYS, verifyNameClaim, verifyNostrEventSignature, normalizeFluidName } from "../../src/wallet-core.js";
import { queryEvents } from "./relay-client.mjs";
import { planLnurlEmission, LNURL_DIR } from "./lnurl-emit.mjs";

export const MAX_NEW_NAMES_PER_RUN = 10;

const ROOT = new URL("../..", import.meta.url).pathname;
const NAMES_PATH = join(ROOT, "names.json");
const RETIRED_PATH = join(ROOT, "names-retired.json");

/** The operator's retired-names list (names-retired.json at the
 *  repo root): a JSON object whose `retired` map keys are the
 *  retired names. Returns a Set of normalized names. A missing or
 *  corrupt file yields an empty set — a broken list must never
 *  wedge the run, and the state's winners map still refuses
 *  re-claims of ever-won names on its own. */
export function loadRetiredNames(path = RETIRED_PATH) {
  try {
    const parsed = JSON.parse(readFileSync(path, "utf8"));
    const names = parsed && parsed.retired ? Object.keys(parsed.retired) : [];
    return new Set(names.map((n) => normalizeFluidName(n)).filter(Boolean));
  } catch { return new Set(); }
}
const STATE_DIR = process.env.FLUID_NAME_CLAIMS_STATE_DIR
  || join(process.env.HOME || "/home/hatch", "workspace/goals/fluid-universal-wallet-and-ogo-era/hidden_files");
const STATE_PATH = join(STATE_DIR, "name-claims-state.json");
const LOG_PATH = join(STATE_DIR, "name-claims-log.jsonl");
// Skip-health record (2026-11-12): a dirty-tree skip used to return
// exit 0 with state untouched, so a blocked processor looked exactly
// like a healthy one for 41h (2026-11-11→12) while real claims queued.
// Skips now record first/last skip here, a successful scan clears the
// file, and a blockage older than SKIP_LOUD_AFTER_SECS exits non-zero
// so the caller's failure reporting fires.
const HEALTH_PATH = join(STATE_DIR, "name-claims-health.json");
const SKIP_LOUD_AFTER_SECS = 3600;
const SSH_ENV = { ...process.env, GIT_SSH_COMMAND: "ssh -F /home/hatch/.ssh/config" };

/** Teardown-socket errors (2026-11-17): the relay queries run
 *  through `ws` + https-proxy-agent, whose tls.connect() returns a
 *  TLSSocket with no 'error' listener in the window before Node's
 *  HTTP machinery attaches one — and `ws` stops listening for
 *  request errors once a handshake is aborted. A relay/proxy RST
 *  landing in that window throws an unhandled 'error' on the
 *  TLSSocket and crashes the process AFTER all work is done
 *  (four runs exited 1 this way on 2026-11-17, most recently
 *  19:36 and 19:46 WAT). Once the scan + commit + gh-pages publish
 *  have all succeeded, such a late disconnect is noise, not a
 *  failure: swallow it and exit 0. Before that point the run still
 *  fails loud, so a scan-phase socket failure keeps its existing
 *  failure reporting. */
const TEARDOWN_SOCKET_CODES = new Set(["ECONNRESET", "EPIPE", "ETIMEDOUT", "ECONNABORTED", "ENOTFOUND", "EAI_AGAIN", "ERR_SOCKET_CLOSED"]);
export function isTeardownSocketError(err) {
  if (!err || typeof err !== "object") return false;
  if (TEARDOWN_SOCKET_CODES.has(err.code)) return true;
  const msg = String((err && err.message) || err);
  return /socket disconnected before secure TLS connection/i.test(msg)
    || /socket hang up/i.test(msg)
    || /Client network socket disconnected/i.test(msg);
}

/** Two registry entries are "the same claim" when every field the
 *  registry carries matches (EVM case-insensitively, the rest
 *  exactly — the same comparison findNameForAddresses documents). */
export function nameEntriesEqual(a, b) {
  if (!a || !b) return false;
  const keys = ["evm", "btc", "ln", "lnOffer", "lnBridge", "algo", "sol", "tron", "sui"];
  return keys.every((k) => {
    const x = a[k] || "", y = b[k] || "";
    return k === "evm" || k === "algo" ? String(x).toLowerCase() === String(y).toLowerCase() : x === y;
  });
}

/** Same-owner update test: decideClaims hands this a REGISTERED
 *  entry and a VERIFIED claim's entry. The claim only qualifies as
 *  an update when its EVM is the registered EVM (verifyNameClaim
 *  has already proven the claim's signature recovers exactly that
 *  EVM — the ownership proof) AND it does not try to move a
 *  registered chain address. Returns the merged entry, or null
 *  when this is not a clean same-owner update (a different wallet,
 *  or a conflicting chain-address value). Merge rules: the claim's
 *  fields win where the claim carries them and registered fields
 *  are kept where the claim is silent — so a republish can ADD a
 *  family field the entry predates and can never silently drop
 *  one; ln/lnOffer, the Lightning identity this update path exists
 *  to manage, may also be REPLACED by the owner; every other field
 *  is additions-only. lnBridge — the external-payments opt-in — is
 *  the single exception to additions-only: it is a toggle, not an
 *  address, and opting OUT must be able to clear it, so the merged
 *  entry carries it exactly when the owner's verified claim does
 *  (the app states the flag from the device's bridge state on
 *  every claim it signs, so absence in a verified same-owner claim
 *  is the owner's current word, not silence). */
export function nameUpdateMerge(existing, entry) {
  if (!existing || !entry) return null;
  if (String(existing.evm || "").toLowerCase() !== String(entry.evm || "").toLowerCase()) return null;
  const keys = ["evm", "btc", "ln", "lnOffer", "lnBridge", "algo", "sol", "tron", "sui"];
  const merged = {};
  for (const k of keys) {
    const x = existing[k] || "", y = entry[k] || "";
    if (x && y && x !== y && k !== "evm" && k !== "ln" && k !== "lnOffer" && k !== "lnBridge") return null; // a chain address changed value — a conflict, not an update
    if (k === "lnBridge") { if (y === true) merged[k] = true; continue; }
    const v = y || x;
    if (v) merged[k] = v;
  }
  return merged;
}

/** Pure decision pass — the FCFS heart, unit-tested in
 *  process.test.mjs. `events` are raw Nostr events; `registry` is
 *  the parsed names.json; `state` carries { processed, winners,
 *  seen } from prior runs (seen = the arrival sequence stamps
 *  main() records — the FCFS order, see decideClaims). Returns
 *  { decisions, winners, updates } where
 *  winners are [{ name, entry }] in claim order, capped, and
 *  updates are same-owner merges into already-published entries
 *  (never capped — they are not new names). Decisions for events
 *  deferred by the cap are NOT marked processed — they retry next
 *  run. */
/** Per-relay scan summary (audit P0-1): what each relay actually
 *  returned for this run's bulk query, BEFORE the merge. A relay
 *  that silently returns nothing (outage, policy, pruning) is
 *  otherwise indistinguishable from "no claims existed" — and a
 *  claim accepted only by such a relay is exactly the claim that
 *  used to vanish without a trace. Pure; pinned by the suite. */
export function summarizeRelayScan(perRelayResults, relays) {
  const perRelay = {};
  let total = 0;
  relays.forEach((r, i) => {
    const res = perRelayResults[i];
    const n = res && res.status === "fulfilled" && Array.isArray(res.value) ? res.value.length : 0;
    perRelay[r] = res && res.status === "fulfilled" ? n : -1; // -1 = query failed outright
    if (n > 0) total += n;
  });
  return { perRelay, total };
}

export const RELAY_PAGE_SIZE = 500; // the relays' observed per-query cap

/** Next scan window floor. A scan where every relay returned
 *  nothing is a blind scan (egress/relay outage — measured
 *  2026-12-13: 29 consecutive all-zero scans, 15:06–17:27 WAT),
 *  NOT proof no claims exist. Advancing the floor on a blind scan
 *  slides the 1h window past any claim published during an outage
 *  longer than an hour, losing it permanently. Hold the floor at
 *  the blind scan's `since` so the next sighted scan re-covers the
 *  outage; the processed set dedupes the overlap. */
export function nextQuerySince(scanTotal, since, now) {
  return scanTotal > 0 ? now - 3600 : since;
}

/** Paged relay scan. One bulk query returns only the relay's newest
 *  page (observed cap ~500 on primal) of the global kind-30078
 *  firehose, so a claim minutes old can sit ON the relay yet never
 *  appear in any single scan — measured 2026-11-10: a verified
 *  offer-update claim (lnpubqa5110) sat on primal for 90+ minutes
 *  across eighteen 5-minute scans without once being seen, while
 *  newer foreign events kept refilling the first page. Page
 *  backwards with `until` until the window's `since` is covered or
 *  a short page proves the relay has no more in the window. Pure
 *  apart from the injected query fn; pinned by process.test.mjs. */
export async function fetchClaimsPaged(queryFn, filter, pageSize = RELAY_PAGE_SIZE, maxPages = 24) {
  const events = [];
  const seenIds = new Set();
  let until = filter.until;
  for (let page = 0; page < maxPages; page++) {
    const batch = await queryFn({ ...filter, limit: pageSize, ...(until ? { until } : {}) });
    if (!Array.isArray(batch) || batch.length === 0) break;
    let oldest = Infinity;
    for (const ev of batch) {
      if (ev && typeof ev.created_at === "number" && ev.created_at < oldest) oldest = ev.created_at;
      if (ev && ev.id && !seenIds.has(ev.id)) { seenIds.add(ev.id); events.push(ev); }
    }
    if (batch.length < pageSize) break; // relay exhausted the window
    if (!(oldest > (filter.since || 0))) break; // reached the window floor
    until = oldest - 1;
  }
  return events;
}

export function decideClaims(events, registry, state, cap = MAX_NEW_NAMES_PER_RUN, retired = null) {
  const processed = (state && state.processed) || {};
  const priorWinners = (state && state.winners) || {};
  // FCFS by ARRIVAL, not by the claimant-written created_at
  // (security audit H-D, 2026-11-15): created_at is chosen by
  // the signer, so under the old order a bot that saw an honest
  // claim could copy the name, backdate its own event inside
  // the scan overlap, and win the name. main() stamps every
  // fetched event with a persistent arrival sequence number
  // (state.seen) in observation order before deciding; that
  // sequence is the order here whenever both events carry one.
  // Events with no arrival record (a state loss, or the legacy
  // unit fixtures) fall back to created_at order — and every
  // decision records which basis decided it (seq + basis), so
  // the log never pretends an arrival order it did not have.
  const seen = (state && state.seen) || {};
  const seqOf = (e) => { const s = seen[e.id]; return s && typeof s.seq === "number" ? s.seq : null; };
  const sorted = [...(events || [])]
    .filter((e) => e && typeof e.id === "string" && !processed[e.id])
    .sort((a, b) => {
      const sa = seqOf(a), sb = seqOf(b);
      if (sa != null && sb != null && sa !== sb) return sa - sb;
      if ((sa != null) !== (sb != null)) return sa != null ? -1 : 1;
      return (a.created_at - b.created_at) || String(a.id).localeCompare(String(b.id));
    });
  const decisions = [];
  const winners = [];
  const updates = [];
  const wonThisRun = new Set();
  for (const event of sorted) {
    // Kind 30078 is Nostr's generic app-data kind — other apps'
    // events arrive in the same query. Everything rejected before
    // the d-tag check is foreign noise: still marked processed (so
    // it is never re-verified), but flagged ours=false so the log
    // stays a record of Fluid claim attempts only.
    let ours = false;
    const decide = (decision, name, reason) => decisions.push({ eventId: event.id, name: name || null, decision, reason: reason || "", created_at: event.created_at || 0, seq: seqOf(event), basis: seqOf(event) != null ? "arrival" : "created_at", ours });
    if (event.kind !== NAME_CLAIM_KIND) { decide("rejected", null, "wrong kind"); continue; }
    if (!verifyNostrEventSignature(event)) { decide("rejected", null, "bad nostr signature"); continue; }
    let claim;
    try { claim = JSON.parse(event.content); } catch { decide("rejected", null, "content is not JSON"); continue; }
    const name = normalizeFluidName(claim && claim.name);
    const dTag = Array.isArray(event.tags) ? event.tags.find((t) => Array.isArray(t) && t[0] === "d") : null;
    if (!dTag || dTag[1] !== NAME_CLAIM_D_PREFIX + name) { decide("rejected", name, "d-tag does not match the claimed name"); continue; }
    ours = true;
    const check = verifyNameClaim(claim);
    if (!check.ok) { decide("rejected", name, check.reason); continue; }
    // Retired names refuse EVERY verified claim — a fresh claim, a
    // same-owner update, or a rescan of the original winning event
    // after a state loss — before any registry/FCFS handling, so a
    // retired name can never re-enter the registry through this
    // pipeline.
    if (retired && retired.has(name)) { decide("rejected", name, "name retired by the registry operator — claims refused"); continue; }
    const existing = registry ? registry[name] : null;
    if (existing) {
      if (nameEntriesEqual(existing, check.entry)) decide("duplicate", name, "identical claim already published — no-op");
      else {
        const merged = nameUpdateMerge(existing, check.entry);
        if (merged) { updates.push({ name, entry: merged, eventId: event.id }); decide("updated", name, "same-owner update — merged into the published entry"); }
        else decide("rejected", name, "name already registered to a different wallet");
      }
      continue;
    }
    if (wonThisRun.has(name) || priorWinners[name]) { decide("rejected", name, "name won by an earlier valid claim"); continue; }
    if (winners.length >= cap) { decisions.push({ eventId: event.id, name, decision: "deferred", reason: `per-run cap of ${cap} reached`, created_at: event.created_at || 0, seq: seqOf(event), basis: seqOf(event) != null ? "arrival" : "created_at", deferred: true }); continue; }
    wonThisRun.add(name);
    winners.push({ name, entry: check.entry, eventId: event.id });
    decide("winner", name, "");
  }
  return { decisions, winners, updates };
}

function git(args, opts = {}) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", env: SSH_ENV, ...opts });
}

// Durable worktree (2026-12-16): this used to live at
// /tmp/fluid-names-gh-pages and was torn down + recreated every
// run. /tmp is a 512 MB tmpfs wiped on VM replacement, so runs
// died on a full /tmp (2026-12-08/09/10/11) and on stale/partial
// worktree state after a mid-sync SIGTERM (2026-12-16: fatal
// "'/tmp/fluid-names-gh-pages' is not a working tree"). The
// worktree now persists under STATE_DIR (~/workspace, survives
// VM replacement) and is reset to origin/gh-pages each run;
// ensureGhPagesWorktree() detects a broken/stale registration
// and recreates it, so no manual repair is ever needed.
const GH_PAGES_WORKTREE = join(STATE_DIR, "gh-pages-worktree");
const LEGACY_GH_PAGES_WORKTREE = "/tmp/fluid-names-gh-pages";

function ensureGhPagesWorktree() {
  git(["fetch", "origin", "gh-pages"]);
  // Best-effort cleanup of the pre-2026-12-16 /tmp worktree and
  // any registration whose directory a VM replacement wiped.
  try { git(["worktree", "remove", "--force", LEGACY_GH_PAGES_WORKTREE]); } catch { /* not registered */ }
  rmSync(LEGACY_GH_PAGES_WORKTREE, { recursive: true, force: true });
  try { git(["worktree", "prune"]); } catch { /* non-fatal */ }
  const wtGit = (args, opts = {}) => execFileSync("git", args, { cwd: GH_PAGES_WORKTREE, encoding: "utf8", env: SSH_ENV, ...opts });
  let healthy = false;
  if (existsSync(join(GH_PAGES_WORKTREE, ".git"))) {
    try { wtGit(["rev-parse", "--git-dir"]); healthy = true; } catch { healthy = false; }
  }
  if (healthy) {
    // Reuse: hard-reset to the fetched branch tip so a prior
    // run's half-finished sync (or a hand edit) can never leak
    // into this run's commit.
    wtGit(["reset", "--hard", "origin/gh-pages"]);
    wtGit(["clean", "-fd"]);
  } else {
    // Broken/stale/missing: drop registration + directory and
    // recreate from scratch — the self-heal path.
    try { git(["worktree", "remove", "--force", GH_PAGES_WORKTREE]); } catch { /* not registered */ }
    rmSync(GH_PAGES_WORKTREE, { recursive: true, force: true });
    try { git(["worktree", "prune"]); } catch { /* non-fatal */ }
    mkdirSync(STATE_DIR, { recursive: true });
    git(["worktree", "add", "--detach", GH_PAGES_WORKTREE, "origin/gh-pages"]);
  }
}
/** Publish the repo's names.json to the gh-pages branch if the
 *  served copy differs, in the persistent worktree, mirroring
 *  publish.mjs's hash-checked copy scoped to the registry. The
 *  LNURL step-1 files ride the same sync: for every name whose
 *  registry entry carries the owner's `lnBridge: true` opt-in, a
 *  static `.well-known/lnurlp/<name>` file (content derived from
 *  the name alone, see lnurl-emit.mjs) must be served beside
 *  names.json — that file is what lets other wallets resolve
 *  name@fluidwallet.dpdns.org. The emission plan is computed from
 *  the same registry bytes being published, and stale files are
 *  deleted, so the served set always matches the registry exactly.
 *  One commit carries names.json + the emission delta together. */
function syncGhPagesNames(label) {
  {
    ensureGhPagesWorktree();
    const served = readFileSync(join(GH_PAGES_WORKTREE, "names.json"), "utf8");
    const current = readFileSync(NAMES_PATH, "utf8");
    const registry = JSON.parse(current);
    const lnurlRoot = join(GH_PAGES_WORKTREE, LNURL_DIR);
    const currentFiles = new Map();
    if (existsSync(lnurlRoot)) {
      for (const fn of readdirSync(lnurlRoot)) {
        const fp = join(lnurlRoot, fn);
        if (statSync(fp).isFile()) currentFiles.set(LNURL_DIR + "/" + fn, readFileSync(fp, "utf8"));
      }
    }
    const plan = planLnurlEmission(registry, currentFiles);
    if (served === current && plan.writes.size === 0 && plan.deletes.length === 0) { console.log("name-claims: gh-pages names.json + lnurlp files already current."); return; }
    if (served !== current) copyFileSync(NAMES_PATH, join(GH_PAGES_WORKTREE, "names.json"));
    for (const [path, content] of plan.writes) {
      const fp = join(GH_PAGES_WORKTREE, path);
      mkdirSync(dirname(fp), { recursive: true });
      writeFileSync(fp, content);
    }
    for (const path of plan.deletes) rmSync(join(GH_PAGES_WORKTREE, path), { force: true });
    const wt = (args, opts = {}) => execFileSync("git", args, { cwd: GH_PAGES_WORKTREE, encoding: "utf8", env: SSH_ENV, ...opts });
    wt(["add", "names.json"]);
    if (existsSync(lnurlRoot)) wt(["add", "-A", LNURL_DIR]);
    wt(["commit", "-m", label || "names: sync registry from main"], { stdio: "inherit" });
    wt(["push", "origin", "HEAD:gh-pages"], { stdio: "inherit" });
    console.log(`name-claims: gh-pages published (names.json ${served === current ? "unchanged" : "updated"}, lnurlp +${plan.writes.size} -${plan.deletes.length}).`);
  }
  // No teardown: the worktree persists for the next run, which
  // hard-resets it to origin/gh-pages before touching anything.
}

const CF_NAMES_URL = "https://fluid-wallet.pages.dev/names.json";
const CF_DEPLOY_SCRIPT = "/home/hatch/workspace/cloudflare-pages/deploy_fluid.py";
const CF_BUILD_DIST = "/home/hatch/workspace/fluid-wallet/dist";
// Also moved off /tmp (2026-12-16): staging a full dist/ copy in
// the 512 MB tmpfs was part of the same failure class.
const CF_STAGE_DIR = join(STATE_DIR, "cf-stage");
/** Publish the repo's names.json to the Cloudflare Pages project
 *  (fluid-wallet) — since 2026-12-06 that is the copy the app
 *  actually reads (NAMES_REGISTRY_URL), so it must not wait for a
 *  Fluid release to refresh. Mirrors the gh-pages sync's shape:
 *  compare the served bytes first and no-op when already current.
 *  The deploy reuses deploy_fluid.py (the release flow's own
 *  machinery) over a staged copy of the build repo's current dist/
 *  with this run's names.json dropped in — wrangler uploads only
 *  the delta, so in practice only names.json changes. BEST-EFFORT
 *  by contract: the caller logs any failure loudly and carries on;
 *  a Cloudflare failure never fails the run, and the next run
 *  re-checks and heals. */
export async function syncCloudflareNames() {
  const servedRes = await fetch(CF_NAMES_URL, { cache: "no-store" });
  if (!servedRes.ok) throw new Error(`served registry fetch returned HTTP ${servedRes.status}`);
  const served = await servedRes.text();
  const current = readFileSync(NAMES_PATH, "utf8");
  if (served === current) { console.log("name-claims: cloudflare names.json already current."); return; }
  rmSync(CF_STAGE_DIR, { recursive: true, force: true });
  try {
    mkdirSync(CF_STAGE_DIR, { recursive: true });
    cpSync(CF_BUILD_DIST, CF_STAGE_DIR, { recursive: true });
    copyFileSync(NAMES_PATH, join(CF_STAGE_DIR, "names.json"));
    execFileSync("python3", [CF_DEPLOY_SCRIPT, "fluid-wallet", CF_STAGE_DIR], { stdio: "inherit", timeout: 600_000 });
    console.log("name-claims: cloudflare names.json published.");
  } finally {
    rmSync(CF_STAGE_DIR, { recursive: true, force: true });
  }
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const now = Math.floor(Date.now() / 1000);
  // Run lock (2026-12-16): the cron fires every 5 minutes and a
  // slow relay scan can still be syncing when the next run
  // starts — two runs sharing one worktree/state is how a
  // mid-sync SIGTERM left "'/tmp/fluid-names-gh-pages' is not a
  // working tree" behind. A fresh lock (<10 min) means another
  // run owns the pipeline: skip quietly, claims wait 5 minutes.
  // A stale lock (killed run) is stolen.
  if (!dryRun) {
    const lockPath = join(STATE_DIR, "name-claims.lock");
    try {
      const lock = JSON.parse(readFileSync(lockPath, "utf8"));
      if (lock && typeof lock.at === "number" && now - lock.at < 600 && lock.pid !== process.pid) {
        console.log(`name-claims: skipped — another run (pid ${lock.pid}) started ${now - lock.at}s ago.`);
        return;
      }
    } catch { /* no lock / unreadable — take it */ }
    try {
      mkdirSync(STATE_DIR, { recursive: true });
      writeFileSync(lockPath, JSON.stringify({ pid: process.pid, at: now }) + "\n");
      process.on("exit", () => { try { rmSync(lockPath, { force: true }); } catch { /* stale-steal covers it */ } });
    } catch { /* lock is best-effort; never wedge the run on it */ }
  }
  // Teardown guard (see isTeardownSocketError above): installed
  // here, not at module top, so unit tests importing the pure
  // helpers never inherit process-level handlers. runSettled flips
  // true only once every substantive step has succeeded — the
  // gh-pages publish (or, for a dry run, the fetch + decide +
  // print). A late relay-socket disconnect after that point exits
  // 0; anything else still fails loud with exit 1, as before.
  let runSettled = false;
  const onFatalSocketError = (err) => {
    if (runSettled && isTeardownSocketError(err)) {
      console.warn("name-claims: ignoring late relay-socket disconnect after publish confirmed —", (err && err.message) || err);
      process.exit(0);
    }
    console.error("name-claims: FAILED —", (err && err.message) || err);
    process.exit(1);
  };
  process.on("uncaughtException", onFatalSocketError);
  process.on("unhandledRejection", onFatalSocketError);
  let state = { processed: {}, winners: {}, lastQuerySince: null };
  if (existsSync(STATE_PATH)) {
    try { state = { ...state, ...JSON.parse(readFileSync(STATE_PATH, "utf8")) }; } catch { /* corrupt state must not wedge the run — decisions still enforce registry FCFS */ }
  }

  // Git gate (live runs only): never touch a dirty tree.
  if (!dryRun) {
    const dirty = git(["status", "--porcelain", "--untracked-files=no"]).trim();
    if (dirty) {
      console.log("name-claims: skipped — working tree has tracked changes (a release may be in flight).");
      // Record the blockage; if it has persisted past the loud
      // threshold, fail the run so the skip can never again pass as
      // success (see HEALTH_PATH note above).
      let health = null;
      try { health = JSON.parse(readFileSync(HEALTH_PATH, "utf8")); } catch { /* first skip */ }
      if (!health || typeof health.firstSkipAt !== "number") health = { firstSkipAt: now, skips: 0 };
      health.lastSkipAt = now;
      health.skips += 1;
      try { writeFileSync(HEALTH_PATH, JSON.stringify(health, null, 2) + "\n"); } catch { /* health write must not mask the exit decision below */ }
      if (now - health.firstSkipAt >= SKIP_LOUD_AFTER_SECS) {
        console.error(`name-claims: BLOCKED — dirty-tree skips have persisted for ${Math.round((now - health.firstSkipAt) / 60)} minutes (${health.skips} skips). Claims are NOT being processed.`);
        process.exit(3);
      }
      return;
    }
    git(["fetch", "origin", "main"]);
    const head = git(["rev-parse", "HEAD"]).trim();
    const origin = git(["rev-parse", "origin/main"]).trim();
    if (head !== origin) {
      // Behind (hand commits land from elsewhere) or ahead (a prior
      // run's names commit whose push failed): rebase, then make
      // sure the branch is pushed before deciding on stale data.
      git(["pull", "--rebase", "origin", "main"], { stdio: "inherit" });
      git(["push", "origin", "main"], { stdio: "inherit" });
    }
  }

  const since = state.lastQuerySince || now - 14 * 24 * 3600;
  const perRelay = await Promise.allSettled(NAME_CLAIM_RELAYS.map((r) => fetchClaimsPaged((f) => queryEvents(r, f, 25000), { kinds: [NAME_CLAIM_KIND], since })));
  const scan = summarizeRelayScan(perRelay, NAME_CLAIM_RELAYS);
  const byId = new Map();
  for (const res of perRelay) {
    if (res.status !== "fulfilled") continue;
    for (const ev of res.value) if (ev && ev.id && !byId.has(ev.id)) byId.set(ev.id, ev);
  }
  const events = [...byId.values()];

  // Arrival stamps (H-D): every event this run fetched gets the
  // next persistent sequence number if it has never been seen —
  // in merged observation order (relays answer newest-first, so
  // within a scan an honest claim is observed ahead of a
  // backdated copy of it, and across runs the stamp is exact
  // first-observation order). Stamps are assigned for ALL
  // fetched events, including ones the per-run cap later
  // defers, so a deferred honest claim keeps its place ahead
  // of anything that arrives after it. Persisted with the state
  // write below (dry runs stamp in memory only).
  state.seen = state.seen && typeof state.seen === "object" ? state.seen : {};
  let nextSeq = typeof state.seenSeq === "number" ? state.seenSeq : 0;
  for (const ev of events) {
    if (!state.seen[ev.id]) state.seen[ev.id] = { seq: ++nextSeq, at: now };
  }
  state.seenSeq = nextSeq;

  const retired = loadRetiredNames();
  const registry = JSON.parse(readFileSync(NAMES_PATH, "utf8"));
  // Self-heal: a retired name that reappears in the registry (a
  // hand commit, a stale checkout) is stripped again here, and the
  // strip rides the same names commit as any winners/updates below
  // — or its own, when it is the only change.
  const stripped = [];
  for (const name of Object.keys(registry)) {
    if (retired.has(name)) { delete registry[name]; stripped.push(name); }
  }
  if (stripped.length) console.log(`name-claims: stripped retired name(s) from the registry: ${stripped.join(", ")}`);
  const { decisions, winners, updates = [] } = decideClaims(events, registry, state, MAX_NEW_NAMES_PER_RUN, retired);

  for (const d of decisions) console.log(`name-claims: ${d.decision} ${d.name || "?"} ${d.eventId.slice(0, 12)}… ${d.reason}`.trim());
  console.log(`name-claims: ${events.length} claim event(s) seen, ${winners.length} winner(s), ${updates.length} update(s), ${decisions.filter((d) => d.decision === "rejected").length} rejected.`);
  console.log(`name-claims: relay scan — ${NAME_CLAIM_RELAYS.map((r) => `${r}=${scan.perRelay[r]}`).join(" ")} (pre-merge total ${scan.total}, unique ${events.length}).`);

  if (dryRun) {
    console.log("name-claims: dry run — no state written, no git operations performed.");
    runSettled = true; // fetch + decide + print all done; a late socket error is teardown noise
    return;
  }

  const commitLabel = [
    winners.length ? `add ${winners.map((w) => w.name).join(", ")}` : "",
    updates.length ? `update ${updates.map((u) => u.name).join(", ")}` : "",
    stripped.length ? `retire ${stripped.join(", ")}` : "",
  ].filter(Boolean).join("; ");
  const claimSuffix = (winners.length || updates.length) ? " (in-app claim)" : " (operator retirement)";
  if (winners.length || updates.length || stripped.length) {
    for (const w of winners) registry[w.name] = w.entry;
    for (const u of updates) registry[u.name] = u.entry;
    writeFileSync(NAMES_PATH, JSON.stringify(registry, null, 2) + "\n");
    git(["add", "names.json"]);
    // A same-owner republish can merge byte-identically (e.g. the
    // owner re-publishes their current offer): then nothing is
    // staged and `git commit` would exit 1 with "nothing to
    // commit", killing the run BEFORE the state/log writes below —
    // the event is never recorded and fails again on every run
    // until it ages out of the relay window (2026-12-06, ethuram).
    // Commit only when the tree actually has staged changes.
    const staged = git(["status", "--porcelain", "--", "names.json"]).trim();
    if (staged) {
      git(["commit", "-m", `names: ${commitLabel}${claimSuffix}`], { stdio: "inherit" });
      git(["push", "origin", "main"], { stdio: "inherit" });
      console.log(`name-claims: names.json committed + pushed (${commitLabel}).`);
    } else {
      console.log(`name-claims: registry unchanged after merge (${commitLabel}) — no commit needed.`);
    }
  }

  // Record FIRST (audit P0-1): decisions, per-relay scan counts and
  // state are written BEFORE the gh-pages sync. The 2026-11-09
  // /tmp-disk incident proved the old order loses the whole run's
  // record when the sync throws — winners already committed to
  // main became invisible in the log, and the app (which reads the
  // registry from gh-pages) kept polling a stale file. A decision
  // record must never depend on a later step succeeding.
  mkdirSync(STATE_DIR, { recursive: true });
  appendFileSync(LOG_PATH, JSON.stringify({ type: "scan", at: new Date(now * 1000).toISOString(), perRelay: scan.perRelay, seen: events.length, winners: winners.length, updates: updates.length, rejected: decisions.filter((d) => d.decision === "rejected").length }) + "\n");
  for (const d of decisions) {
    if (d.deferred) continue;
    state.processed[d.eventId] = { decision: d.decision, name: d.name, reason: d.reason, at: now };
    if (d.ours) appendFileSync(LOG_PATH, JSON.stringify({ at: new Date(now * 1000).toISOString(), ...d }) + "\n");
  }
  // Prune processed records older than 24h — they can never be
  // fetched again in normal operation (the query window is
  // lastQuerySince, i.e. ~1h back), and the map must not grow
  // without bound on other apps' kind-30078 traffic. The 14-day
  // window previously used here let the state grow to ~410 MB /
  // 2.4M records and OOM the default Node heap (2026-11-20).
  // A re-fetch after a state loss re-decides old events safely:
  // winners are in state.winners (never pruned), the registry
  // refuses duplicates, and retired names refuse outright.
  const cutoff = now - 24 * 3600;
  for (const [id, rec] of Object.entries(state.processed)) if (!rec.at || rec.at < cutoff) delete state.processed[id];
  // Arrival stamps prune on the same horizon: an event older
  // than the query window can never be fetched again. (Deferred
  // claims retry every 5 min, so none stays undecided for 24h.)
  if (state.seen) for (const [id, rec] of Object.entries(state.seen)) if (!rec.at || rec.at < cutoff) delete state.seen[id];
  for (const w of winners) state.winners[w.name] = w.eventId;
  if (scan.total === 0) console.warn(`name-claims: BLIND scan — every relay returned 0; holding query window at ${new Date(since * 1000).toISOString()} so claims published during the outage are re-covered, not slid past.`);
  state.lastQuerySince = nextQuerySince(scan.total, since, now); // 1h overlap; the processed set dedupes
  state.lastRunAt = now;
  writeFileSync(STATE_PATH, JSON.stringify(state, null, 2) + "\n");
  // A completed scan clears any recorded skip blockage.
  try { rmSync(HEALTH_PATH, { force: true }); } catch { /* non-fatal */ }

  // The live registry is served from gh-pages — sync the file there
  // on EVERY run (not only winner runs) so a failed sync heals. A
  // sync failure still fails the run (exit 1, reported by the cron)
  // — but the record above is already durable when it does.
  try {
    syncGhPagesNames(commitLabel ? `names: ${commitLabel}${claimSuffix}` : undefined);
    runSettled = true; // scan + commit + publish all succeeded — late socket errors are teardown noise from here
  } catch (e) {
    console.error("name-claims: gh-pages sync FAILED (decisions + state already recorded) —", e.message || e);
    process.exitCode = 1;
  }

  // The app reads the registry from Cloudflare Pages now — publish
  // names.json there on every run too (it no-ops when the served
  // copy already matches). Best-effort by contract: a failure is
  // logged loudly but NEVER fails the run or undoes the commit /
  // push / gh-pages sync above; the next run re-checks and heals.
  try {
    await syncCloudflareNames();
  } catch (e) {
    console.error("name-claims: CLOUDFLARE names publish FAILED (non-fatal — run still succeeds, will retry next run) —", e.message || e);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => { console.error("name-claims: FAILED —", e.message || e); process.exit(1); });
}
