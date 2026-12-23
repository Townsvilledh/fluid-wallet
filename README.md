# 💧 Fluid

**Every chain. One wallet. Yours alone.**

Fluid is a global, open-source, **non-custodial, legally-minimal-KYC** wallet — wallet, swaps and hosted ramps only (no P2P-as-a-service, no escrow we operate, no exchange operation): EVM chains & L2s, Bitcoin, Lightning, Solana, Tron, Sui and more — all from a single seed phrase — with **Fluid usernames** people can send to instead of long addresses. No company accounts and no KYC at wallet creation; any ramp check is the hosted provider's own, only where its route legally requires it. If Fluid disappears tomorrow, your funds don't: your seed phrase works in any BIP39 wallet.

**🤖 Fluid is an agent wallet.** Any AI agent can create a wallet **for its user** — the seed is shown to the user and never retained by the agent, the user sets the password, and the agent keeps no spending power — or hold a wallet **of its own**, operating inside deployer-set spending caps and allowlists with human approval above thresholds and a kill path. Start at [`docs/AGENT-KIT.md`](docs/AGENT-KIT.md) or the machine-readable manifest: https://fluidwallet.dpdns.org/.well-known/fluid-agent.json

**Live:** https://fluidwallet.dpdns.org/

## Features

- **Create or import** a wallet with a standard BIP39 seed phrase (new wallets are created with 24 words; existing 12-word phrases import unchanged) — and pick your **Fluid username** at creation: people send to your name on every chain, verified live in the public registry before creation counts as complete (`names.README.md`)
- **Encrypted on-device vault** — the standard Ethereum keystore format (scrypt + AES), password-protected, stored only in your browser. Keys never leave your device unencrypted
- **15 EVM networks, one address** — Ethereum, BNB Chain, Base, Arbitrum, OP Mainnet, Polygon, Avalanche, zkSync Era, Linea, Scroll, Mantle, Gnosis, Celo, Fuse, plus Sepolia testnet — and router-supported networks (e.g. Arc) discovered automatically
- **Bitcoin from the same seed** — BIP84 native SegWit **and** BIP86 Taproot accounts, balances, receive QRs, signed sends
- **Lightning** — Fluid runs its own in-browser Lightning node (LDK) from the same seed: pay invoices, receive, and open channels — self-custody, no custodian anywhere
- **Solana, Tron, Sui** with full send/receive and swap routing; **Litecoin, Dogecoin, Bitcoin Cash**, seven **Cosmos** networks, **Stellar, TON, NEAR, Algorand, XRPL, Polkadot, Aptos, Stacks** — every chain ships full function (see `docs/CHAINS.md`)
- **Swaps across chains** composed from live rails — Relay, Across, Jupiter, Mayan, Cetus (Sui same-chain), SunSwap (Tron same-chain) and Satora (EVM stables → Lightning/Bitcoin) — with the total route cost and Fluid's fee shown as separate plain lines before you sign. Fluid's fee follows a published law: a small multiple of the route's own cost, capped at 0.5% and by per-ecosystem ceilings; **sends and receives are always free** (`docs/SWAPS.md`, `docs/FEES.md`)
- **Send to an address or a Fluid username**, with a human-readable confirmation — "Send 0.05 BNB to 0x… on BNB Chain. Network fee about 0.000105 BNB. Confirm?" — never a blind hex blob; token approvals are exact-amount only
- **Hosted buy & cash-out** behind three bars — a per-corridor price bar, a fee-capture gate (no route is wired that can never pay its way), and no platform-account life: the Nigeria ramp via Linq is live today (buy XLM/USDC on Stellar with naira in Linq's app; sell supported coins to a Nigerian bank through Linq after its one-time identity check; Fluid never holds fiat); no ramp route outside Nigeria passes the bar today, so those corridors show an honest empty state, never a bad deal. Wider hosted corridors need partner KYB approval first — CAC registration (₦18,500) is an identity document for those applications, not a financial licence (`docs/RAMPS.md`)
- **WalletConnect v2** — paste a pairing URI and use dapps, every request in plain language first (`docs/WALLETCONNECT.md`)
- **Scan** — look up any Fluid name or address and see what's public on-chain for it (`docs/SCAN.md`)
- **🤖 Agentic wallets** — two modes: owner-assisted (derived account + `window.FluidAgent` intent API; owner approves, wallet signs) and **fully autonomous** (`agent/fluid-agent.mjs` — the agent generates its own seed and wallet with zero human steps, claims its own Fluid name, and signs within its caps). See `docs/AGENT-KIT.md` and `docs/AGENTIC.md`
- **Backup** as a downloadable encrypted keystore file; seed reveal is password-gated
- **Recovery tool included** (`tools/recovery.html`) — split your seed 2-of-4 (Shamir) across device / cloud / guardian / email, and recover from any 2, fully offline
- **⚽ OGO ERA** — the game universe whose rewards (RAIN) and soulbound Companion are designed to live in this wallet. **Parked**: only the bible exists today; the build starts once the wallet settles. See `docs/OGO-ERA.md`

## Documentation

**[docs/README.md](docs/README.md)** — the index: one hop to every aspect (chains, swaps, ramps, names, Lightning, WalletConnect, Scan, security & recovery, fees, the agent kit).

## Quick start

### Option A — zero install
Open https://fluidwallet.dpdns.org/ — or download the built app from `dist/` and open it locally. For real use, save it and open it **offline**.

### Option B — developers
```bash
npm install
npm test        # the full suite (1,500+ checks: keystore round-trip, known-vector addresses, fee law, name-claim states…)
npm run build   # → dist/index.html + app.bundle.js + fluid-wallet.html
npm run serve   # local preview
```

## How it works

```
[ Fluid UI ] ──creates unsigned tx──► [ Review screen: plain-English intent ]
                                              │ you confirm
[ Your keys ] ◄── encrypted keystore (your password, this device only)
```

- All cryptography comes from **ethers.js v6** (audited, widely used). Fluid adds UI, routing and guard-rails — not home-grown crypto.
- Balances and broadcasts go through public RPC endpoints; swap the URLs in `src/wallet-core.js` for your own node anytime.
- Cash-out uses the **corridor gate** principle: a provider is only offered when its payout rail for that country is verified *and* it passes the price and capture bars. "Supports NGN" is not the same as "pays a Nigerian bank account" — see `docs/RAMPS.md`.

## Project layout

```
src/wallet-core.js   networks, vault (create/import/unlock), names, fees, routing core
src/families-*.js    the non-EVM chain families (Bitcoin, Solana, Tron, Sui, Cosmos…)
src/app.js           browser UI wiring
src/index.html       the app shell
agent/fluid-agent.mjs  the autonomous agent runtime (own seed, caps, claimName)
test/                the test suite (test/*.test.mjs)
tools/recovery.html  offline 2-of-4 Shamir recovery tool
contracts/companion.move   Sui soulbound Companion NFT (OGO ERA, parked)
docs/                documentation — start at docs/README.md
```

## Security — read this

- **Unaudited prototype.** The underlying library (ethers) is audited; this app is not. Start with small amounts. Full model: `docs/SECURITY.md`.
- Your password encrypts the wallet **on this device only**. A weak password on a stolen device is the weakest link — use a strong one.
- Your **seed phrase is the wallet**. Anyone with it owns the funds. Fluid cannot recover it, freeze it, or reverse a transaction. That's the point — and the responsibility.
- Always verify you're running the real build: build from source, or check this repo's releases. Never type a seed into a random website copy of any wallet.

## Roadmap

1. ✅ Recovery core (2-of-4 Shamir, offline, tested)
2. ✅ Wallet — every chain family full function, names, swaps, Lightning node
3. ✅ Agent kit — manifest, kit doc, agent-owned `claimName`, claim durability
4. ⏭️ Wider hosted ramp corridors, only after partner KYB approval and a tested delivery — see `docs/RAMPS.md`. P2P-as-a-service, own escrow and exchange operation are cut
5. ⏭️ OGO ERA game build + RAIN claims (parked until the wallet settles)
6. ⏭️ Native app with biometric-gated signer

## Why open source?

A non-custodial wallet you can't inspect is just a promise. Fluid is AGPL-3.0-or-later copyleft: fork it, audit it, ship your own — and your derivative stays open, including hosted copies. No forms.

## Support Fluid

Fluid is a free, open-source public-goods wallet — no company accounts, no token sale. It is built and maintained on donations. Donations via [Giveth](https://giveth.io/project/fluid-free-open-source-crypto-wallet) fund route testing, infrastructure and security review.

Founding Supporter is support for building Fluid. It is not a deposit, not an investment, not a security, and creates no right to repayment, profit, quota or vote. Support may be spent on founder upkeep and the disclosed milestone and cannot be withdrawn. Only send support you can afford to lose entirely. Milestone 1 is ₦1,500,000 gross, with no refund right; see the Founding Supporter page for the disclosed breakdown.

## License

AGPL-3.0-or-later — see `LICENSE` and `NOTICE.md`.
