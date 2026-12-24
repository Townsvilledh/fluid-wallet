// Fluid v2 — app-shell UI. Keys live only in memory while unlocked;
// the only thing persisted is the standard encrypted keystore JSON.
import "./buffer-shim.js"; // must stay first: @solana/web3.js needs Buffer
import QRCode from "qrcode";
import {
  NETWORKS, createVault, importVault, unlockVault, validatePassword, needsKdfUpgrade, reencryptVault,
  KYC_COUNTRIES, KYC_COPY, kycCountry, kycVerificationAvailable, readKycRecords, walletVerifiedFor, withKycRecord, verifyIdNumber, identityBadgeChips, rampVerificationRequirement, rampCellGated,
  getBalances, estimateSend, executeSend, prepareEvmSend, formatSendIntent,
  humanizeTxError, amountVsBalance, amountExceedsBalance, swapBalanceGate, amountUsdLine, heldBalanceText, sheetBalanceLine,
  dustDisplayFloor, formatDisplayAmount, formatDisplayFixed, formatDisplayUsd,
  rampRoutesFor, rampNetworksFor, rampAssetsFor, rampChainName, RAMP_COUNTRIES, LINQ_SELL_GATE_NOTE, fetchPaycrestNgnBuyRate, fetchPaycrestRate, getPrices,
  bitcoinAddress, bitcoinTaprootAddress, getBitcoinBalance, planBitcoinSend, broadcastBitcoinTx, feeRateNote, payLightningInvoice,
  getBitcoinExposure, getLitecoinExposure, getDogecoinExposure, getBitcoinCashExposure, getZcashExposure, getDashExposure, classifyKeyExposure,
  getInscriptions, getRuneBalances, planRuneTransfer, formatInscriptionRow, formatRuneRow,
  litecoinAddress, getLitecoinBalance, planLitecoinSend, broadcastLitecoinTx, isValidLitecoinAddress, formatLitecoinSendIntent,
  dogecoinAddress, getDogecoinBalance, isValidDogeAddress, DOGE_MIN_OUTPUT,
  planDogecoinSend, broadcastDogeTx, formatDogeSendIntent,
  bitcoinCashAddress, getBitcoinCashBalance, planBitcoinCashSend, broadcastBitcoinCashTx, isValidBchAddress, formatBitcoinCashSendIntent,
  cardanoAddress, cardanoStakeAddress, getCardanoBalance, getCardanoAccount, planCardanoSend, submitCardanoTx, isValidCardanoAddress, formatCardanoSendIntent, CARDANO_EXPLORER, CARDANO_SWAP_NATIVE_TOKEN,
  zcashAddress, getZcashBalance, planZcashSend, broadcastZcashTx, isValidZcashAddress, formatZcashSendIntent, ZCASH_EXPLORER, ZCASH_SWAP_NATIVE_TOKEN,
  dashAddress, getDashBalance, planDashSend, broadcastDashTx, isValidDashAddress, formatDashSendIntent, DASH_EXPLORER, DASH_SWAP_NATIVE_TOKEN, DASH_MIN_OUTPUT,
  tronAddressFromPhrase, getTronBalances, getTronAllTokens, getTronTokenBalance, sendTron, isValidTronAddress, formatTronSendIntent, TRON_TOKENS, TRON_SWAP_NATIVE_TOKEN,
  solanaAddressFromPhrase, getSolanaBalances, getSolanaAllTokens, getSolanaTokenBalance, sendSolana, isValidSolanaAddress, formatSolanaSendIntent, solanaSendPlan, SOLANA_TOKENS, SOLANA_EXPLORER, SOLANA_SWAP_NATIVE_TOKEN, swapChainOf,
  suiAddressFromPhrase, getSuiBalances, getSuiAllBalances, getSuiTokenBalance, sendSui, isValidSuiAddress, formatSuiSendIntent, SUI_TOKENS, SUI_COIN_TYPE, SUI_EXPLORER, SUI_SWAP_NATIVE_TOKEN,
  stellarAddressFromPhrase, getStellarAccount, sendStellar, isValidStellarAddress, formatStellarSendIntent, stellarSendPlan, STELLAR_EXPLORER, STELLAR_USDC_ISSUER, STELLAR_SWAP_NATIVE_TOKEN,
  tonAddressFromPhrase, getTonAccount, sendTon, isValidTonAddress, formatTonSendIntent, tonSendPlan, TON_EXPLORER, TON_USDT,
  nearAddressFromPhrase, getNearAccount, sendNear, isValidNearAddress, formatNearSendIntent, nearSendPlan, NEAR_EXPLORER, NEAR_TOKENS,
  algoAddressFromPhrase, getAlgorandAccount, sendAlgorand, isValidAlgorandAddress, formatAlgoSendIntent, algoSendPlan, ALGO_EXPLORER, ALGO_USDC,
  tezosAddressFromPhrase, getTezosAccount, sendTezos, isValidTezosAddress, formatTezosSendIntent, tezosSendPlan, TEZOS_EXPLORER, TEZOS_USDT, TEZOS_SWAP_TOKENS,
  hederaAddressFromPhrase, getHederaAccount, sendHedera, isValidHederaAddress, formatHederaSendIntent, hederaSendPlan, HEDERA_EXPLORER, HEDERA_USDC, HEDERA_SWAP_TOKENS,
  xrplAddressFromPhrase, getXrplAccount, sendXrpl, isValidXrplAddress, formatXrplSendIntent, xrplSendPlan, XRPL_EXPLORER,
  dotAddressFromPhrase, getDotAccount, sendDot, isValidDotAddress, formatDotSendIntent, dotSendPlan, DOT_EXPLORER, DOT_TOKENS, loadPolkadotSdk,
  aptosAddressFromPhrase, aptosPublicKeyFromPhrase, getAptosAccount, sendAptos, isValidAptosAddress, formatAptosSendIntent, aptosSendPlan, aptosOctasToApt, aptosAmountToRaw, APTOS_EXPLORER, APTOS_TOKENS,
  escapeHtml, sanitizePersistedSymbol, historyTxUrl, formatHistoryEntry, formatApprovalRow, formatRevokePrompt, formatWelcomeHeader, fluidStorageKeysToWipe, toChecksumAddress,
  gameHonoursForCounts, gameTitleForCounts, GAME_HONOUR_LADDER,
  stacksAddressFromPhrase, fetchStacksAccount, planStacksSend, sendStacks, isValidStacksAddress, stxMicroToStx, stacksRawToAmount, stacksExplorerTxUrl, STACKS_TOKENS, STACKS_EXPLORER,
  cosmosAddresses, getCosmosBalances, getCosmosAllBalances, sendCosmos, estimateCosmosFee, isValidCosmosAddress, formatCosmosSendIntent, COSMOS_CHAINS,
  SKIP_ASSETS, skipChainOf, executeSkipSwapRoute, executeOpenOceanSwapRoute, executeSoroswapSwapRoute,
  RECEIVE_NETWORKS, filterReceiveNetworks, receiveNetworkMatches, rankPickerTokens, pickerListState, cosmosSendSelection,
  FLUID_DOMAIN, validateFluidName, normalizeFluidName, canonicalHostAction, FLUID_CANONICAL_HOST, fluidNamePreviewHint, buildNameEntry, resolveFluidName, resolveChainRecipient, fetchNameRegistry, findNameForAddresses, annotateHistoryNames, lightningInvoiceForAddress, lightningTargetForNameEntry,
  buildSeedQuiz, seedQuizResults, seedQuizPassed, fetchServedBuildStamp, staleBuildAction,
  buildSignedNameClaim, publishNameClaimEvent, publishNameClaimEventDetailed, queryNameClaimEvent, nameClaimState, NAME_STATE_COPY, NAME_CLAIM_REPAIR_AFTER_MS,
  lnErrorText, parseSisPathsInput, lnReceiveTransition, lnReceiveView, lnReceivePlan, lnLsps2OpeningFeeMsat, waitForLnPeerConnected,
  lnNodeStatus, lnLightningAddressState,
  AGENT_POLICY_DEFAULTS, agentAddresses, agentEvmWallet, buildAgentDescriptor, checkAgentPolicy, sendFromAgent,
  NATIVE_TOKEN_ADDRESS, getSwapRoutes, rankSwapRoutes, swapRouteExecutable, swapRouteCostLabel, swapOwnAddressFor, familyRowsTotalUsd, familyRollupTotalUsd, injectiveCountedOnEvmSide, executeRelaySwapRoute, prepareRelaySwapExecution, prepareJupiterSwapExecution, executeRelayTronSwapRoute, executeRelayTonSwapRoute, TON_SWAP_NATIVE_TOKEN, executeAcrossSwapRoute, executeJupiterSwapRoute, executeCetusSwapRoute, executeSunswapSwapRoute, executeChainflipSwapRoute, executeOneClickSwapRoute, executeWrapSwapRoute, executeNodeBridgeSwapRoute, loadOneClickSwapRecords, pollOneClickSwapStatuses, oneClickSwapHistoryLine, oneClickSwapPhase, NEAR_SWAP_NATIVE_TOKEN, XRPL_SWAP_NATIVE_TOKEN, LITECOIN_SWAP_NATIVE_TOKEN, DOGECOIN_SWAP_NATIVE_TOKEN, BITCOINCASH_SWAP_NATIVE_TOKEN, APTOS_SWAP_NATIVE_TOKEN, TRON_EXPLORER, formatSwapIntent, swapAmountToRaw, swapRawToAmount, isNoQuoteSwapError, diagnoseNoRouteSwap, formatSwapNoRouteMessage, swapInboundPaused,
  fetchTokenTrust, fetchTokenTrustBatch, resolveTokenTrustSync, tokenTrustSwapCheck, assertSwapTokensNotScam, tokenTrustReasonLine, tokenTrustSourceLabel,
  formatSatoraSwapIntent, satoraRifDisclosureLines, formatSatoraArkadeSourceIntent, executeSatoraArkadeSourceRoute, claimSatoraArkadeEvmSwap, saveSatoraSwapRecord, checkSatoraLightningReceivability, classifySatoraLightningDestination, loadSatoraSwapRecords, pollSatoraSwapStatuses, satoraSwapHistoryLine, executeSatoraSwapRoute, resumeSatoraBridgedSwaps,
  rifSmartWalletAddress, rifSmartWalletBalanceRow, readRifSmartWalletState, estimateRifRelayCall, sendRifSmartWalletRbtc,
  formatSatoraLnSourceIntent, executeSatoraLnSourceRoute, claimSatoraLnEvmSwap, buildSatoraBtcHtlcClaimTx, satoraBtcHtlcAddress, fetchBtcUtxos, getBtcFeeRateInfo,
  formatSatoraBtcSourceIntent, executeSatoraBtcSourceRoute, claimSatoraBtcEvmSwap, satoraTaprootClaimKey, checkSatoraEvmBtcClaim, buildSatoraEvmBtcClaim, satoraBtcSourceHtlcAddress, buildSatoraBtcHtlcRefundTx, fetchSatoraSwapStatus, executeSatoraCollabRefundEvmSwap, executeSatoraUnilateralRefundEvmSwap, satoraSwapPhase,
  satoraSwapClaimKey, fetchLnArkadePair, estimateLnArkadeFeeSats, createLnArkadeSwap, fetchLnArkadeSwapStatus, parseArkadeIntentFees, arkadeOffboardFeeSats, composeBridgeQuote, formatBridgeQuoteLines, loadBridgeRecords, saveBridgeRecord, bridgeCreationIndex, bumpBridgeCreationIndex, bridgePhaseLabel, bridgeHistoryLine, BRIDGE_ROUTE_COST_CAP_SATS, isValidBitcoinAddress,
  runArkadeAutoExit, loadArkadeAutoExitRecords, arkadeAutoExitSentence, getSatoraArkadeSourceRoute, getArkadeOffboardRoute, executeArkadeOffboardRoute,
  acquireTabLease, heartbeatTabLease, releaseTabLease, tabLeaseStatus, tabLeaseSentence, TAB_LEASE_HEARTBEAT_MS,
  executeMayanSwapRoute, loadMayanSwapRecords, saveMayanSwapRecord, pollMayanSwapStatuses, mayanSwapHistoryLine, mayanSwapPhase, formatMayanRefundNote,
  movePairForToken, movePairForRoute, estimateMoveGas, executeBridgeMove, moveDisclosureLines, loadBridgeMoveRecords, saveBridgeMoveRecord, bridgeMoveHistoryLine, bridgeMovePhase, moveClaimableAt,
  movePairById, probeBridgeMoveClaim, bridgeMoveChainPhase, estimateMoveClaimGas, executeBridgeMoveClaim,
  executeCctpAptosSwapRoute, loadCctpAptosRecords, advanceCctpAptosRecords, cctpAptosHistoryLine, cctpAptosDisclosureLines, cctpAptosPhase,
  sbtcPegPairForRoute, planSbtcPegIn, executeSbtcPegIn, planSbtcPegOut, executeSbtcPegOut, sbtcPegInDisclosureLines, sbtcPegOutDisclosureLines,
  loadSbtcPegRecords, advanceSbtcPegRecords, sbtcPegHistoryLine, sbtcPegPhase, executeBitflowSwapRoute, bitflowDisclosureLines, STACKS_SWAP_NATIVE_TOKEN, stacksAmountToRaw,
  executeAlgoSwapRoute, algoDisclosureLines, ALGORAND_SWAP_TOKENS,
  formatDestGasLine, executeGasFallbackRoute, completeGasFallbackSwap, advanceGasFallbackRecords, loadGasFallbackRecords, gasFallbackHistoryLine, gasFallbackNeedsAction,
  executeMilestoneRoute, completeMilestoneSwap, advanceMilestoneRecords, loadMilestoneRecords, milestoneHistoryLine, milestoneNeedsAction, milestoneRecordFromAmountHuman, milestoneRetryDelayMs, refusalRecheckDue, milestoneRecordDestinationCheck, gasFallbackRecordDestinationCheck, milestoneTouchesArkade, homeFinishingTitle, milestoneDuplicatePending,
  createIntentJournalEntry, transitionIntentJournalEntry, loadIntentJournal, unfinishedIntentJournalEntries, reconcileIntentJournal, recordLeaseRefusal, intentJournalSentence,
  looksLikePoison, looksLikePoisonText, revokeApproval, revokeTronApproval, scanOnChainAllowances, LEGACY_ROUTER_DIAMOND,
  registerNetworks, fetchEvmChainSources, gateChains, probeChain, fetchStableTokens,
  fetchChainTokenList, chainTokenVerified, fetchJupiterStrictMap, getDexScreenerTokenInfo, dexChainIdForEvmChain,
  getCgContractPrices, pegSymbolForToken, routeCardReceiveLine, routeCardCostLine, evmRowPriceUsd,
  scanEvmTokenBalances, getEvmTokenBalance, readEvmTokenMeta, formatTokenAmount,
  DISCOVERY_BLOCKSCOUT_APIS, discoverEvmAccountHoldings, probeEvmTokenContractChains,
  orderEvmScanList, fetchTokenMarketExtras, cgPlatformForChain, cgIdForSymbol, sparklineSvg,
  classifyLightningTarget, resolveBip353Address, parseBolt11, holdWindowCopy, fundingAddressFromScript,
  detectScanFamily, detectScanTxid, fetchScanTxid, scanTargetsForName, scanTargetsForAddress, fetchScan, mergeScanRows,
  formatScanFeedEntry, scanChainStatusText, scanChainBadge, scanTxUrl, scanAddressUrl,
  WALLETCONNECT_PROJECT_ID, walletConnectConfigured, parseWcUri, describeWcProposal, buildWcNamespaces, planWcNamespaces,
  decodeWcRequest, wcSessionSummary, wcRequestWithinGrant, signWcMessage, signWcTypedData, executeWcTransaction, estimateWcTxFee, evmNetworkKeyForChainId,
  sortHomeFamilies, sortHomeRows, splitHomeRows, countUnpricedHoldings, mergeCgFallbackPrices,
  heldScopes, withJumpedScopes, flattenHeldRows, pendingGateScopes,
  evmChainFailureRows, mergeEvmChainRows, sumEvmChainsUsd,
  BALANCE_READ_ATTEMPT_MS, SCAN_ATTEMPT_TIMEOUT_MS, SCAN_DEADLINE_MS,
  BALANCE_CACHE_KEY, packBalanceCache, unpackBalanceCache, dropLegacyBalanceCache,
  balanceCachePricesFresh, stripCachedRowPrices,
  FEE_SPLIT, rampFeeQuote, rampTier1Eligible, formatRampSellIntent,
  newRampFeeOrder, rampFeeOrderTransition, rampFeeOrderSummary,
  loadRampFeeOrders, saveRampFeeOrder,
  estimateRampFeeEvmGasUsd, executeRampFeeSendEvm,
  solanaRampSplitPlan, sendSolanaRampSplit, SOLANA_ATA_RENT_LAMPORTS, solLamportsToSol, solSolToLamports, solanaNativeSendGate,
  RAMP_FEE_TRON_LEG_GAS_USD,
} from "./wallet-core.js";
import { ethers } from "ethers";
import { LN_WASM_PIN, LN_CHUNK_SHA256 } from "./ln-asset-pins.generated.js";
import {
  registerLnBridge, unregisterLnBridge, startLnBridgeResponder,
  loadLnBridgeState,
} from "./ln-nwc-bridge.js";

const $ = (id) => document.getElementById(id);
// Framing protection (security audit F-4.2, 2026-11-15): the
// wallet must never run inside someone else's frame — a framed
// wallet is a clickjacking surface, and the header defences
// that would normally apply (X-Frame-Options, CSP
// frame-ancestors) cannot be delivered on GitHub Pages: Pages
// sends no custom headers, dist/_headers is inert there, and
// frame-ancestors is ignored in a <meta> CSP by spec. So the
// app refuses itself: try to break out to the top, and if it
// is still framed, initialise nothing and say why, in plain
// text. No legitimate embedding of the wallet exists.
if (window.top !== window.self) {
  try { window.top.location = window.location.href; } catch { /* a sandboxed frame can refuse the navigation — the refusal below still stands */ }
  if (document.body) document.body.innerHTML = '<main style="font-family:system-ui,sans-serif;background:#070606;color:#f5f0e8;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center"><div><h1 style="color:#f7931a">Fluid does not run inside a frame</h1><p>Open <b>fluidwallet.dpdns.org</b> directly in your browser — never inside another site or app.</p></div></main>';
  throw new Error("Fluid does not run inside a frame.");
}
const VAULT_KEY = "fluid_vault_v1";
// Canonical-host guard (2026-12-12): apex/www/pages.dev serve the
// same files but storage is per-origin, so a vault on one address
// is invisible on another ("unlock" here, "create/import" there).
// Alias host with no vault -> go canonical before anything renders
// (nothing stored here to strand). Alias host WITH a vault -> stay
// (redirecting would hide their wallet) and say so in a banner.
let aliasHostWithVault = false;
try {
  const hostAction = canonicalHostAction(location.hostname, !!localStorage.getItem(VAULT_KEY));
  if (hostAction === "redirect") {
    location.replace("https://" + FLUID_CANONICAL_HOST + location.pathname + location.search + location.hash);
    throw new Error("Redirecting to the canonical Fluid address.");
  }
  aliasHostWithVault = hostAction === "warn";
} catch (e) {
  if (e && /canonical Fluid address/.test(e.message || "")) throw e;
  /* storage unavailable: never block the wallet on the guard */
}
if (aliasHostWithVault && document.body) {
  const bar = document.createElement("div");
  bar.setAttribute("role", "note");
  bar.style.cssText = "background:#3a2a12;color:#f5f0e8;padding:10px 14px;font-size:14px;text-align:center";
  bar.textContent = "Your wallet is stored on this address (" + location.hostname + "). Fluid's main address is " + FLUID_CANONICAL_HOST + " — a wallet stored here does not appear there, so do not create a second wallet there. To move, import this wallet's seed phrase at the main address.";
  document.body.prepend(bar);
}
const NAME_CLAIM_KEY = "fluid_name_claim"; // the device-held signed name claim + its publish state
const HISTORY_KEY = "fluid_history_v1";
const BACKUP_STATE_KEY = "fluid_backup_state"; // "pending" | "confirmed" — the seed-backup quiz state (audit P1-1); wallet-scoped like fluid_name
const BACKUP_DISMISS_KEY = "fluid_backup_card_dismissed"; // sessionStorage: the home backup reminder's per-session dismissal
const APPROVALS_KEY = "fluid_approvals_v1";
const CHAINS_KEY = "fluid_chains_v1";
const HISTORY_MAX = 100; // §4.9: history storage cap (was 20)
// ---------- view context (§4.2 universal network picker) ----------
// viewKey scopes the WHOLE wallet view: "all" | "evm" (the EVM network
// in networkKey, behaviour unchanged) | a family id from
// RECEIVE_NETWORKS / COSMOS_CHAINS. Persisted per device.
const VIEW_KEY_LS = "fluid_view_v1";
const SHOW_ZERO_LS = "fluid_show_zero_v1"; // legacy key only: the zero-balance toggle is RETIRED (rev5 §3) — the constant stays so the retirement is greppable; nothing reads it
let viewKey = "all";
try { const v = localStorage.getItem(VIEW_KEY_LS); if (v) viewKey = v; } catch { /* storage unavailable */ }
const famLoaded = new Set();      // families whose balance read settled this render (§4.13 skeletons)
// Balance-cache paint state (2026-11-09 load fix): liveFams tracks
// families whose LIVE read settled this render (famLoaded also
// gains cache-hydrated families, so the two sets answer different
// questions); hydratedFams tracks which families are currently
// showing last-known cached values; cachePaint is true while any
// hydrated family is still waiting on its live read — the hero
// carries an "Updating…" marker for exactly that window, and a
// failed live read always overrides the cached paint.
const liveFams = new Set();
const hydratedFams = new Set();
let cachePaint = false;
// Holding EVIDENCE per family (balance-speed round, 2026-11-17):
// families whose cached paint carries a positive balance — the
// device has seen this family hold something. Together with the
// §147 per-chain evidence it decides which scopes GATE the
// header's "Updating…" (core's pendingGateScopes): evidence
// scopes hold the flag until their LIVE read settles; zero-
// evidence families settle in the background without holding
// it. Populated by hydrateBalanceCache + the renderMain
// evidence pass; reset every render.
const evidenceFams = new Set();
const markLoaded = (k) => { famLoaded.add(k); liveFams.add(k); };
// Cache-honesty provenance (2026-11-14): liveOkFams tracks families
// whose LIVE read this render actually SUCCEEDED — whole, or in the
// family's partial sense (its rows then carry per-row nulls for the
// parts that failed, which are part of the proven result).
// persistBalanceCache writes ONLY these families: a failed read
// produces no cache content — it neither invents a number nor
// erases the family's last proven entry (docs/CHAINS.md, "The
// balance cache contract"). markLiveOk also arms a one-shot
// throttle bypass so a family's settled state is written at its
// own settle paint, not left to whatever snapshot happens last.
const liveOkFams = new Set();
let cacheWriteNeeded = false;
const markLiveOk = (k) => { if (!liveOkFams.has(k)) { liveOkFams.add(k); cacheWriteNeeded = true; } };
const HOME_FAMILIES = ["bitcoin", "evm", "tron", "solana", "sui", "stellar", "ton", "near",
  "algorand", "tezos", "hedera", "xrpl", "polkadot", "aptos", "stacks", "cosmos", "litecoin", "dogecoin", "bitcoincash", "cardano", "zcash", "dash"];
function saveViewKey() { try { localStorage.setItem(VIEW_KEY_LS, viewKey); } catch { /* best effort */ } }
const viewMeta = () => RECEIVE_NETWORKS.find(m => m.id === viewKey) || null;
const isCosmosView = () => COSMOS_CHAINS.some(c => c.key === viewKey);
// Snapshot BEFORE discovery merges anything: these are the 15 canonical
// built-ins. Some surfaces (ramps) intentionally list only these.
const BUILTIN_NETWORK_KEYS = Object.keys(NETWORKS);
const BUILTIN_CHAIN_IDS = new Set(Object.values(NETWORKS).map(n => n.chainId));
const COIN_COLORS = { BTC: "#f7931a", ETH: "#627eea", BNB: "#f0b90b", USDC: "#2775ca", USDT: "#26a17b",
  POL: "#8247e5", AVAX: "#e84142", CELO: "#35d07f", MNT: "#5eead4", xDAI: "#04795d", FUSE: "#b4f461", TRX: "#eb0029", SOL: "#9945ff", SUI: "#4da2ff",
  LTC: "#345d9d", DOGE: "#c2a633", BCH: "#8dc351", ADA: "#0033ad", ZEC: "#f4b728", DASH: "#008de4", XLM: "#3b5bdb",
  TON: "#2aabee", NEAR: "#00c08b", wNEAR: "#00c08b", ALGO: "#454545", XRP: "#4b5563", DOT: "#e6007a", APT: "#2dd4bf", lzUSDC: "#2775ca",
  ATOM: "#2e3148", OSMO: "#750bbb", TIA: "#7c2bf0", INJ: "#25b6e9", SEI: "#c1272d", DYDX: "#6966ff", STX: "#5546ff", sBTC: "#f7931a",
  XTZ: "#2c7df7", HBAR: "#000000" };
// P2-1: the display formatters live in wallet-core (dustDisplayFloor &
// friends) so a nonzero value can never render as an apparent zero —
// dust shows as "<0.000001" / "<$0.01", a true zero stays plain zero.
const usd = (n) => formatDisplayUsd(n);
const fmt = (n, d = 6) => formatDisplayAmount(n, d);
const fmtFixed = (n, d = 6) => formatDisplayFixed(n, d);

let wallet = null, networkKey = "bsc", balances = [], prices = {}, btcAddr = null, btcBal = 0, btcTrAddr = null, btcTrBal = 0, pendingSend = null;
// Cross-chain sheet guard (2026-11-26 defect D): the settle
// record of the CURRENT render's EVM read — which chain it is
// reading for, and a promise that resolves the moment that
// read has settled (balances assigned, or the failure state
// flagged). renderMain registers it before its first await;
// openAfterNetworkSwitch waits on it so a sheet opened after a
// network switch is built from the NEW chain's balances, never
// the previous chain's rows.
let evmSettleKey = null, evmSettlePromise = Promise.resolve();
let tronAddr = null, tronBalances = [], tronLoadFailed = false;
let solAddr = null, solBalances = [];
let suiAddr = null, suiBalances = [];
let stellarAddr = null, stellarBalances = [], stellarFunded = null, stellarLoadFailed = false;
let tonAddr = null, tonBalances = [], tonState = null, tonLoadFailed = false, tonScanFailed = false;
let nearAddr = null, nearBalances = [], nearExists = null, nearLoadFailed = false;
let algoAddr = null, algoBalances = [], algoFunded = null, algoLoadFailed = false;
let tezAddr = null, tezBalances = [], tezFunded = null, tezLoadFailed = false;
let hbaAddr = null, hbaBalances = [], hbaExists = null, hbaLoadFailed = false;
let xrpAddr = null, xrpBalances = [], xrpFunded = null, xrpLoadFailed = false;
let dotAddr = null, dotBalances = [], dotExists = null, dotLoadFailed = false;
let aptosAddr = null, aptosBalances = [], aptosExists = null, aptosLoadFailed = false, aptosScanFailed = false;
let stacksAddr = null, stacksBalances = [], stacksLoadFailed = false, stacksScanFailed = false;
let ltcAddr = null, ltcBal = 0, ltcLoadFailed = false;
let dogeAddr = null, dogeBal = 0, dogeLoadFailed = false;
let bchAddr = null, bchBal = 0, bchLoadFailed = false;
let adaAddr = null, adaBal = 0, adaLoadFailed = false;
let zecAddr = null, zecBal = 0, zecLoadFailed = false;
let dashAddr = null, dashBal = 0, dashLoadFailed = false;
let cosmosAddrs = {}, cosmosRows = [];

// ---------- universal tokens: shared presentation state ----------
// Token names/symbols now arrive from external lists and contracts —
// they are DATA, never markup: everything token-derived that reaches
// innerHTML goes through esc() first.
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const UNVERIFIED_CAUTION = "This token isn't on a verified list — check the contract address carefully.";
let familyScanFailed = {};        // tron/solana/sui -> true when the all-token read fell back to curated rows
let evmScanState = { key: null, status: "idle" }; // idle|scanning|done|limited|failed, for the ACTIVE chain
// Per-network EVM reads (§147, 2026-11-17): the All page promises
// every chain's holdings, so each NON-active EVM chain with
// on-device evidence (an ever-held or custom token record) gets
// its own bounded balance read at open. evmChainState maps
// netKey -> { status: "cached"|"ok"|"failed", rows } ("cached" =
// last-known rows from the balance cache, shown under the
// "Updating…" flag until the live read lands); evmChainOk is the
// cache-provenance set (chains whose LIVE read succeeded this
// render); evmChainsPending holds evidence-bearing chains whose
// live read has not settled yet — the header's "Updating…" stays
// up while it is non-empty, so the grand total never presents
// itself as final over an unread held chain.
let evmChainState = new Map();
let evmChainOk = new Set();
const evmChainsPending = new Set();
// Chains already given the no-evidence indexer probe this
// session (2026-11-28 repair): one keyless Blockscout call per
// untouched chain per session is the bound — a hit promotes the
// chain into the pending set with real held records.
const evmDiscoveryProbed = new Set();
// The ACTIVE chain's RIF smart-wallet read (§154, Rootstock
// only): { status: "ok"|"failed", row } once the live read
// settles this render — the row the Rootstock view adds beside
// the plain account's RBTC, labelled as smart-wallet held and
// never merged into it. Reset with every render; the read is
// live-only (the balance cache never carries this row — it
// re-enters only from a fresh read, like a scanned row).
let rifSwLive = null;
// The current render's per-network pass (§147), kept as a
// promise so the active chain's DEEP scan can defer its start
// until those known-token reads settle (balance-speed round,
// 2026-11-17): known reads first, discovery behind them.
let evmChainsPassPromise = null;
// The active chain's KNOWN-token reads (custom + quick read in
// hydrateEvmTokens) are part of the visible list: while they
// are in flight the header keeps "Updating…" — the total must
// not present as final over held records that are still
// unread. evmKnownSeq ties the flag to one hydrate invocation
// so a superseded run can never clear a newer run's flag.
let evmKnownPending = false;
let evmKnownSeq = 0;
// Render context for EVM rows painted from a NON-active chain's
// read: the chain whose native-coin badge and token-trust chain
// a row belongs to. Set inside those rows' render closures only;
// null everywhere else (the active network is the default).
let evmRowCtxKey = null;
let renderSeq = 0; // increments per renderMain run — stale renders must not adopt late reads
const EVM_LATE_ADOPT_MS = 120000; // bounded window in which a rescued EVM read may still repaint its scan
// Deep-scan paint discipline (balance-speed round, 2026-11-17):
// the discovery tail merges its finds at most once per batch
// window — a chunk landing every few hundred ms must not
// repaint the whole tab each time and visually disturb the
// settled list above it.
const SCAN_PAINT_BATCH_MS = 1000;
// How long the deep scan's start waits for this render's
// per-network known-token reads before starting anyway —
// deferral is a priority rule, not a dependency: discovery
// must never be held hostage by a hung chain.
const EVM_SCAN_DEFER_MS = 15000;
let evmLoadFailed = false; // the curated EVM balance load failed — rows are UNKNOWN, never zero (DOGE precedent)
// Bitcoin has TWO balance reads (SegWit + Taproot) feeding one row:
// each account tracks its own failure, and the family flag is the
// OR — the combined total is unknown if either account is unknown.
let btcSegwitFailed = false, btcTaprootFailed = false, btcLoadFailed = false;
function syncBtcLoadFailed() { btcLoadFailed = btcSegwitFailed || btcTaprootFailed; }
// Per-ACCOUNT success provenance for the balance cache: the
// family's combined failure flag cannot say WHICH account's
// scalar is proven, and the two reads settle independently — a
// persist between them must write only the settled account's
// number (never the other account's untouched global).
let btcSegwitOk = false, btcTaprootOk = false;
// A row's own priceUsd (present on discovered rows, null when no
// source prices them) always wins over the symbol table — a scam
// token can call itself "USDC", it cannot borrow USDC's price here.
const priceOfRow = (b, symPrice) => (b.priceUsd !== undefined ? b.priceUsd : symPrice);
const rowUsdValue = (b, symPrice) => { const p = priceOfRow(b, symPrice); return p != null ? Number(b.amount) * p : null; };
// Custom tokens (added by contract address) persist per EVM chain id.
const CUSTOM_TOKENS_KEY = "fluid_custom_tokens_v1";
const CG_TOKENS_KEY = "fluid_cg_tokens_v1"; // per-chain CoinGecko token lists, 24h TTL (see cgCacheGet)
function loadCustomTokens(chainId) {
  try { const all = JSON.parse(localStorage.getItem(CUSTOM_TOKENS_KEY) || "{}"); return Array.isArray(all[chainId]) ? all[chainId] : []; }
  catch { return []; }
}
function saveCustomToken(chainId, tok) {
  let all = {};
  try { all = JSON.parse(localStorage.getItem(CUSTOM_TOKENS_KEY) || "{}"); } catch { /* start fresh */ }
  const list = (Array.isArray(all[chainId]) ? all[chainId] : []).filter(c => c.address.toLowerCase() !== tok.address.toLowerCase());
  list.push(tok); all[chainId] = list;
  try { localStorage.setItem(CUSTOM_TOKENS_KEY, JSON.stringify(all)); } catch { /* storage full/blocked */ }
}
function removeCustomToken(chainId, address) {
  let all = {};
  try { all = JSON.parse(localStorage.getItem(CUSTOM_TOKENS_KEY) || "{}"); } catch { return; }
  if (Array.isArray(all[chainId])) all[chainId] = all[chainId].filter(c => c.address.toLowerCase() !== address.toLowerCase());
  try { localStorage.setItem(CUSTOM_TOKENS_KEY, JSON.stringify(all)); } catch { /* best effort */ }
}
/* Ever-held EVM token identities per chain id (item E, 2026-11-12):
 * the scan's read order + quick-read memory. Only token metadata
 * persists — NEVER amounts — so a spent token can never resurrect
 * as a cached balance (the phantom rule): every figure on screen
 * still comes from a fresh chain read this session. The set only
 * grows from completed scans (union, capped), so a partial scan
 * can never shrink it, and the worst a stale entry costs is one
 * early balanceOf read that comes back zero. */
const HELD_TOKENS_KEY = "fluid_held_tokens_v1";
function normalizeHeldToken(entry) {
  if (typeof entry === "string") return { address: entry };
  if (!entry || typeof entry.address !== "string") return null;
  const out = { address: entry.address };
  if (typeof entry.symbol === "string" && entry.symbol) out.symbol = entry.symbol;
  if (typeof entry.name === "string" && entry.name) out.name = entry.name;
  if (Number.isInteger(entry.decimals) && entry.decimals >= 0 && entry.decimals <= 36) out.decimals = entry.decimals;
  if (typeof entry.logoURI === "string" && entry.logoURI) out.logoURI = entry.logoURI;
  return out;
}
function loadHeldTokens(chainId) {
  try {
    const all = JSON.parse(localStorage.getItem(HELD_TOKENS_KEY) || "{}");
    return (Array.isArray(all[chainId]) ? all[chainId] : []).map(normalizeHeldToken).filter(Boolean);
  } catch { return []; }
}
function saveHeldTokens(chainId, entries) {
  let all = {};
  try { all = JSON.parse(localStorage.getItem(HELD_TOKENS_KEY) || "{}"); } catch { /* start fresh */ }
  const byAddress = new Map();
  for (const entry of Array.isArray(all[chainId]) ? all[chainId] : []) {
    const held = normalizeHeldToken(entry);
    if (held) byAddress.set(held.address.toLowerCase(), held);
  }
  for (const entry of entries || []) {
    const held = normalizeHeldToken(entry);
    if (!held) continue;
    const key = held.address.toLowerCase();
    byAddress.set(key, { ...(byAddress.get(key) || {}), ...held });
  }
  all[chainId] = [...byAddress.values()].slice(-500);
  try { localStorage.setItem(HELD_TOKENS_KEY, JSON.stringify(all)); } catch { /* best effort */ }
}
/* CoinGecko token-list cache — PER CHAIN (2026-11-13 performance
 * repair): this used to be a single slot holding only the most
 * recent chain's list, so every chain switch evicted the
 * previous chain's list and the next visit re-downloaded the
 * full multi-thousand-token list and re-ran the whole scan —
 * a steady "slower every time you move around" tax. The cache
 * now keeps up to CG_CACHE_MAX_CHAINS chains (freshest kept),
 * each with the same 24 h TTL. Storage stays best-effort: a
 * list that does not fit simply is not stored, exactly as
 * before. The stored shape is { v: 2, byChain: { [chainId]:
 * { fetchedAt, tokens } } }; the old single-slot shape is
 * migrated on first read. */
const CG_CACHE_MAX_CHAINS = 3;
function cgCacheReadAll() {
  try {
    const s = JSON.parse(localStorage.getItem(CG_TOKENS_KEY) || "null");
    if (!s) return {};
    if (s.byChain && typeof s.byChain === "object") return s.byChain;
    if (s.chainId != null && Array.isArray(s.tokens)) return { [s.chainId]: { fetchedAt: s.fetchedAt || 0, tokens: s.tokens } };
  } catch { /* no cache */ }
  return {};
}
function cgCacheGet(chainId) {
  const entry = cgCacheReadAll()[chainId];
  if (entry && Date.now() - (entry.fetchedAt || 0) < 24 * 3600 * 1000 && Array.isArray(entry.tokens)) return entry.tokens;
  return null;
}
function cgCacheSet(chainId, tokens) {
  try {
    const byChain = cgCacheReadAll();
    byChain[chainId] = { fetchedAt: Date.now(), tokens };
    const ids = Object.keys(byChain).sort((a, b) => (byChain[b].fetchedAt || 0) - (byChain[a].fetchedAt || 0));
    for (const id of ids.slice(CG_CACHE_MAX_CHAINS)) delete byChain[id];
    localStorage.setItem(CG_TOKENS_KEY, JSON.stringify({ v: 2, byChain }));
  } catch { /* list too big for storage — session-only, refetched next time */ }
}

function show(id, on = true) { $(id).classList.toggle("hidden", !on); }
function msg(id, text, ok = false) { const e = $(id); if (e) { e.textContent = text; e.className = "msg " + (ok ? "ok" : "err"); } if (ok && text && sheetBusy) txProgressSay(text); }
// ---------- build freshness (audit P1-9) ----------
// The build this tab booted with, recorded once at startup from
// the stamped page. A sheet whose data load fails or hangs checks
// the SERVED stamp once: if Fluid has updated since this tab
// opened, the stuck sheet is not a network problem — the sheet
// offers a clean refresh (the wallet itself lives in the vault;
// a reload loses nothing) instead of stranding the user on a
// loading line or a dead-end error. When the stamp has not moved,
// the existing honest error copy stands untouched.
const BOOT_BUILD_STAMP = (() => { const m = document.querySelector('meta[name="fluid-build"]'); return m && m.content ? m.content : null; })();
const STALE_BUILD_DEADLINE_MS = 20000;
async function staleBuildCheck(noteEl, loadFailed = true) {
  if (!noteEl || !BOOT_BUILD_STAMP) return false;
  const served = await fetchServedBuildStamp(fetch, location.href.split("#")[0]).catch(() => null);
  if (staleBuildAction({ loadFailed, bootStamp: BOOT_BUILD_STAMP, servedStamp: served }) !== "refresh") return false;
  if (!document.contains(noteEl)) return false;
  noteEl.innerHTML = "";
  const span = document.createElement("span");
  span.textContent = "Fluid has updated since you opened it — this screen is running the old build. ";
  const btn = document.createElement("button");
  btn.className = "btn ghost";
  btn.style.cssText = "width:auto;padding:6px 12px;margin:4px 0";
  btn.textContent = "Tap to refresh";
  btn.onclick = () => location.reload();
  noteEl.append(span, btn);
  return true;
}
// ---------- sheet chrome: busy lock, error banner, toast (§4.7/§4.8) ----------
// While a transaction broadcasts, the sheet is NOT dismissible: the X,
// the scrim and closeSheet() all refuse until the send settles.
let sheetBusy = false;
let sheetGen = 0; // guards the animated close against a same-tick reopen
// Set by lockWallet when it dismisses a sheet (audit P1-14): the
// next unlock explains the closed sheet once, via toast.
let lockClosedSheet = false;
// Browser/Android back closes an open sheet instead of leaving
// the wallet (audit P1-17): opening a sheet arms ONE history
// entry; a popstate while a sheet is open closes the sheet and
// the app stays; closeSheet consumes its own entry so the two
// never fight. All history calls are best-effort (embedded
// webviews may refuse them, and the sheet must work regardless).
let sheetHistArmed = false, sheetHistSwallow = false;
function armSheetHistory() {
  if (sheetHistArmed) return;
  try { history.pushState({ fluidSheet: 1 }, ""); sheetHistArmed = true; } catch { /* no history to arm */ }
}
function disarmSheetHistory() {
  if (!sheetHistArmed) return;
  sheetHistArmed = false; sheetHistSwallow = true;
  try { history.back(); } catch { sheetHistSwallow = false; }
}
addEventListener("popstate", () => {
  if (sheetHistSwallow) { sheetHistSwallow = false; return; }
  if (sheetHistArmed) { sheetHistArmed = false; closeSheet(); }
});
function openSheet(html) { fireSheetCloseHook(); sheetBusy = false; txProgressHide(); sheetGen++; const r = $("sheetRoot"); const wasOpen = !!(r && !r.classList.contains("hidden")); if (r) { r.removeAttribute("data-busy"); r.classList.remove("closing"); } $("sheetBody").innerHTML = html; show("sheetRoot"); armSheetHistory(); if (!wasOpen) focusSheetPrimary(); }
/** P2-4: when a sheet opens, the cursor lands in its primary field —
 *  the field the sheet's markup marks data-autofocus (the recipient
 *  field on sends, the amount on Swap, the paste field on Lightning /
 *  WalletConnect). Only on a FRESH open: in-place repaints of an
 *  already-open sheet (the Lightning panel refreshes itself on node
 *  events) must never steal focus from what the user is typing. */
function focusSheetPrimary() {
  const body = $("sheetBody"); if (!body) return;
  const el = body.querySelector("[data-autofocus]");
  if (!el || typeof el.focus !== "function") return;
  try { el.focus({ preventScroll: true }); } catch { try { el.focus(); } catch { /* field already gone — sheet replaced */ } }
}
function closeSheet(force = false) {
  if (sheetBusy && !force) return;
  txProgressHide();
  fireSheetCloseHook();
  disarmSheetHistory();
  const r = $("sheetRoot");
  if (!r || r.classList.contains("hidden")) { show("sheetRoot", false); return; }
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { show("sheetRoot", false); return; }
  // Part 5: closing mirrors the entry (translateY + fade, ~190ms). A
  // reopen inside the window bumps sheetGen and cancels the hide.
  const gen = ++sheetGen;
  r.classList.add("closing");
  setTimeout(() => { if (sheetGen === gen) { show("sheetRoot", false); r.classList.remove("closing"); } }, 190);
}
$("sheetX").onclick = () => closeSheet(); $("scrim").onclick = () => closeSheet();
/** In-flight processing block (2026-11-25 black-screen defect):
 *  while any send/swap is busy, a block pinned to the top of the
 *  sheet shows a large brand spinner, the current step (mirrored
 *  from the flow's own progress messages by msg()) and an elapsed
 *  counter ticking every second. The settle waits behind a
 *  broadcast can run ~30–60 s; before this block the only visible
 *  signal was a 16px spinner inside a dimmed disabled button and
 *  the progress line sat scrolled out of view at the sheet's
 *  bottom, so on the user's phone the whole window read as a
 *  dead black page. The per-second tick also guarantees the
 *  screen keeps repainting for the entire window. */
let txProgressTimer = null, txProgressStartedAt = 0;
function txProgressShow() {
  const box = $("txProgress"); if (!box) return;
  box.classList.remove("hidden");
  if (!txProgressTimer) {
    txProgressStartedAt = Date.now();
    const tick = () => {
      const el = $("txProgressElapsed"); if (!el) return;
      const s = Math.max(0, Math.round((Date.now() - txProgressStartedAt) / 1000));
      el.textContent = `${s}s — keep this screen open`;
    };
    tick();
    txProgressTimer = setInterval(tick, 1000);
  }
}
function txProgressHide() {
  if (txProgressTimer) { clearInterval(txProgressTimer); txProgressTimer = null; }
  const box = $("txProgress"); if (box) box.classList.add("hidden");
  const t = $("txProgressText"); if (t) t.textContent = "Working…";
}
function txProgressSay(text) {
  const t = $("txProgressText"); if (t && text) t.textContent = text;
}
/** Put a confirm button into / out of its broadcasting state:
 *  spinner + "Sending…", disabled, sheet locked (§4.8). */
function setSendBusy(btn, on) {
  if (on) txProgressShow(); else txProgressHide();
  if (!btn) return;
  sheetBusy = !!on;
  const root = $("sheetRoot"); if (root) { if (on) root.setAttribute("data-busy", "1"); else root.removeAttribute("data-busy"); }
  if (on) {
    if (btn.dataset.label == null) btn.dataset.label = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner" aria-hidden="true"></span>Sending…`;
  } else {
    btn.disabled = false;
    if (btn.dataset.label != null) { btn.innerHTML = btn.dataset.label; delete btn.dataset.label; }
  }
}
/** A broadcast failure: sheet stays open, the error lands in a banner
 *  at the TOP of the sheet — never a silent close (§4.8). */
function showSheetError(text) {
  const body = $("sheetBody"); if (!body) return;
  let b = $("sheetBanner");
  if (!b) { b = document.createElement("div"); b.id = "sheetBanner"; body.prepend(b); }
  b.className = "banner err";
  b.innerHTML = `<svg class="ic"><use href="#i-alert"/></svg><span></span>`;
  b.querySelector("span").textContent = text;
}
/** Post-activity rescan (2026-11-12 defect B): after ANY swap/send
 *  attempt — success, failure or ambiguous — balances are re-read
 *  before the user can act on them again. The 2026-11-12 incident:
 *  a swap LANDED but was labelled failed, no rescan ran, and the
 *  pre-swap rows (BTCB 0.00001 / BNB 0.000157) drove five more
 *  broadcasts and a string of failed sends. The token scan's
 *  5-minute cache is busted for the active chain so token rows
 *  re-read for real, not from the in-session cache. */
let postActivityRescanQueued = false;
function rescanAfterActivity() {
  if (!wallet) return;
  /* 2026-11-26 blackout-gap repair (defect C): the rescan is a
   * FULL home re-render. Running it synchronously in the same
   * task as the terminal sheet swap meant the browser could not
   * paint the Sent/failed state until the re-render had blocked
   * the main thread — on the user's phone the invalidated sheet
   * layer presented black for seconds between the processing
   * block and the terminal sheet. The rescan now queues behind
   * the next paint (rAF + a macrotask), coalesced, so the
   * terminal sheet always paints first. The scan-cache bust and
   * the re-read itself are unchanged — only their timing moved. */
  if (postActivityRescanQueued) return;
  postActivityRescanQueued = true;
  const run = () => {
    postActivityRescanQueued = false;
    if (!wallet) return;
    try { evmScanCache.delete(NETWORKS[networkKey].chainId); } catch { /* the rescan must never break the flow */ }
    try { const p = renderMain(); if (p && p.catch) p.catch(() => {}); } catch { /* a failed rescan keeps the honest load-failure paint */ }
  };
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => setTimeout(run, 0));
  else setTimeout(run, 0);
}

/** Send-confirm failure path shared by every family sheet. The
 *  banner text is ALWAYS humanized (2026-11-12 repair): raw
 *  library/RPC strings — "could not coalesce error", BEP20 revert
 *  text — reached this banner verbatim before; the raw error now
 *  goes to the console only. Every failure also triggers the
 *  post-activity rescan (defect B): a failed attempt can still
 *  have moved funds (a landed swap misread as failed), so the
 *  figures the user sees next must be fresh chain state. */
function sendFailed(btn, msgId, e, prefix = "Send failed: ") {
  setSendBusy(btn, false);
  if (msgId) msg(msgId, "");
  try { console.warn("[fluid] raw failure:", e); } catch { /* logging must never break the sheet */ }
  showSheetError(prefix + humanizeTxError(e));
  rescanAfterActivity();
}
/** Tiny toast for micro-confirmations ("Copied", "Name resolved"). */
let toastTimer = null;
function toast(text) {
  let t = $("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
  t.textContent = text;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1600);
}

// ---------- game mode: the recognition layer (2026-11-16) ----------
// Ethuram's shape, from the preview he approved: black + Bitcoin
// orange kept, same layout and tap targets, skin + motion only —
// dim glyph rain behind the unlock screen and Home, a short
// terminal boot on unlock, a scanning line on the receive code,
// and HONOURS for real completed actions. Recognition only, by
// his ruling: this layer renders no tallies, no levels, no bars —
// counts of completed actions live only in local per-wallet state
// (fluid_game_v1) and never reach the screen; all the screen ever
// shows is the earned title and the earned milestone badges
// (derivation: wallet-core gameTitleForCounts /
// gameHonoursForCounts). Sheets and signing surfaces are
// untouched: the rain hides under any open sheet, and toasts
// queue until the sheet closes and Home is visible. Settings →
// Game mode (default on, fluid_game_mode_v1) removes the whole
// layer from the DOM; turning it back on rebuilds it in place.
const GAME_MODE_KEY = "fluid_game_mode_v1";
const GAME_STATE_KEY = "fluid_game_v1";
let gameModeOn = true;
try { gameModeOn = localStorage.getItem(GAME_MODE_KEY) !== "0"; } catch { /* storage unavailable — default on */ }
const gameReducedMotion = () => { try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch { return false; } };
const gameHost = () => document.querySelector(".phone") || document.body;
let gameAllCache = null;
function gameLoadAll() {
  if (gameAllCache) return gameAllCache;
  try { const all = JSON.parse(localStorage.getItem(GAME_STATE_KEY) || "{}"); gameAllCache = all && typeof all === "object" ? all : {}; }
  catch { gameAllCache = {}; }
  return gameAllCache;
}
function gameSave() { try { localStorage.setItem(GAME_STATE_KEY, JSON.stringify(gameLoadAll())); } catch { /* best effort */ } }
function gameState() {
  if (!wallet || !wallet.address) return null;
  const all = gameLoadAll();
  let st = all[wallet.address];
  if (!st || typeof st !== "object") {
    st = { counts: { swaps: 0, sends: 0, receives: 0, hopperSwaps: 0 }, honoured: {}, seenSwaps: [], lastSwapAt: 0, balSnap: null, balSnapAt: 0 };
    all[wallet.address] = st;
  }
  if (!st.counts) st.counts = { swaps: 0, sends: 0, receives: 0, hopperSwaps: 0 };
  if (!st.honoured) st.honoured = {};
  if (!Array.isArray(st.seenSwaps)) st.seenSwaps = [];
  return st;
}
/** Grant any honours the hidden counts have newly earned. Each
 *  fires its toast exactly once ever — the honoured flag is set
 *  (and saved) before the toast is queued, so a lock or a crash
 *  can never re-fire it. A swap completion also queues the
 *  SWAP COMPLETE flourish, first in line. */
function gameGrantHonours(flourish) {
  const st = gameState(); if (!st) return;
  const fresh = [];
  for (const key of gameHonoursForCounts(st.counts)) {
    if (!st.honoured[key]) {
      st.honoured[key] = 1;
      const rung = GAME_HONOUR_LADDER.find(h => h.key === key);
      if (rung) fresh.push(rung.toast);
    }
  }
  if (fresh.length) gameSave();
  if (flourish) gameQueueBurst();
  for (const t of fresh) gameQueueToast(t);
  paintGameHonours();
  paintHomeIntro();
}
function gameCountSwap(id, composed) {
  const st = gameState(); if (!st) return;
  if (id) {
    if (st.seenSwaps.includes(id)) return;
    st.seenSwaps.push(id);
    if (st.seenSwaps.length > 200) st.seenSwaps = st.seenSwaps.slice(-200);
  }
  st.counts.swaps++;
  if (composed) st.counts.hopperSwaps++;
  st.lastSwapAt = Date.now();
  gameSave();
  gameGrantHonours(true);
}
function gameOnReceive() {
  if (!gameModeOn) return;
  try {
    const st = gameState(); if (!st) return;
    st.counts.receives++;
    gameSave();
    gameGrantHonours(false);
  } catch { /* recognition must never break a completion */ }
}
/** Send + direct-swap completions funnel through showTxSuccess;
 *  its verbs are the app's own completion signals (the success
 *  screen only opens for a broadcast the app made). Move verbs
 *  are neither sends nor swaps and are ignored. */
const GAME_SEND_VERBS = ["Sent", "Broadcast", "Sold", "Paid", "Submitted"];
/** Record-backed swaps (milestone, gas-fallback, 1Click,
 *  CCTP-Aptos) ALSO pass through showTxSuccess at first-leg /
 *  deposit broadcast — counting there would double-count them
 *  (the pending-swap sync counts them at true completion) and
 *  would fire the SWAP COMPLETE flourish while legs are still
 *  in flight. Their records exist by broadcast time and carry
 *  the broadcast hash, so a "Swapped" success whose txid backs
 *  a record is left for the sync; only true one-leg swaps
 *  count here. */
function gameRecordHash(record) {
  if (!record || typeof record !== "object") return null;
  return (Array.isArray(record.hashes) && record.hashes[0]) || record.depositTxHash || record.burnTxHash || null;
}
function gameTxIsRecordBacked(txid) {
  const loaders = [loadMilestoneRecords, loadGasFallbackRecords, loadOneClickSwapRecords, loadCctpAptosRecords];
  for (const load of loaders) {
    try { if (load(localStorage).some(r => gameRecordHash(r) === txid)) return true; } catch { /* an unreadable store backs nothing */ }
  }
  return false;
}
function gameOnTxSuccess(verb, txid) {
  if (!gameModeOn) return;
  try {
    if (verb === "Swapped") {
      if (txid && gameTxIsRecordBacked(txid)) return;
      gameCountSwap(txid ? "tx:" + txid : null, false);
      return;
    }
    if (GAME_SEND_VERBS.includes(verb)) {
      const st = gameState(); if (!st) return;
      st.counts.sends++;
      gameSave();
      gameGrantHonours(false);
    }
  } catch { /* as above */ }
}
/** Pending and composed swaps complete through the pending-swap
 *  history sync; the first time a record lands in its done state
 *  it counts, deduped by record id so polls and reloads never
 *  recount. milestone + gasfallback are the composed multi-leg
 *  swaps (the Chain Hopper honour); oneclick and cctp-aptos count
 *  as swaps; sbtc-peg is a peg move, not a swap, and never
 *  counts. */
function gameOnSwapSync(kind, record, done) {
  if (!gameModeOn || !done || !record || !record.id) return;
  try {
    if (kind === "sbtc-peg") return;
    const hash = gameRecordHash(record);
    gameCountSwap(hash ? "tx:" + hash : "sync:" + record.id, kind === "milestone" || kind === "gasfallback");
  } catch { /* as above */ }
}
/** A swap still in flight anywhere (composed legs, gas-fallback
 *  legs, a 1Click deposit) means a balance increase may be that
 *  swap landing — never a receive. */
function gameSwapInFlight() {
  try {
    if (loadMilestoneRecords(localStorage).some(r => r && r.state !== "done")) return true;
    if (loadGasFallbackRecords(localStorage).some(r => r && r.state !== "done")) return true;
    if (loadOneClickSwapRecords(localStorage).some(r => r && !["SUCCESS", "REFUNDED", "FAILED", "INCOMPLETE_DEPOSIT"].includes(r.status))) return true;
  } catch { /* unreadable stores read as no flight */ }
  return false;
}
/** On-chain receive detection, from the app's own proven balance
 *  snapshot: persistBalanceCache hands over the exact rows and
 *  scalars it just persisted (live reads only, never cache
 *  echoes). The first snapshot for a wallet is a baseline and
 *  never counts. A later strict increase counts once — unless a
 *  swap completed after the baseline was taken, or one is still
 *  in flight, in which case the snapshot simply re-baselines:
 *  swap proceeds are not a receive. Lightning receives arrive
 *  separately through the node event funnel (lnHandleEvents). */
function gameOnBalanceSnapshot(rows, scalars, evm, cosmosRows) {
  if (!gameModeOn) return;
  try {
    const st = gameState(); if (!st) return;
    const map = {};
    const put = (k, v) => { const n = Number(v); if (Number.isFinite(n)) map[k] = n; };
    for (const [fam, arr] of Object.entries(rows || {})) {
      if (!Array.isArray(arr)) continue;
      for (const r of arr) { if (r && r.symbol != null) put(fam + ":" + r.symbol + ":" + (r.address || r.contract || ""), r.amount); }
    }
    if (evm && Array.isArray(evm.rows)) for (const r of evm.rows) { if (r && r.symbol != null) put("evm:" + (evm.network || "") + ":" + r.symbol + ":" + (r.address || ""), r.amount); }
    if (Array.isArray(cosmosRows)) for (const r of cosmosRows) { if (r && r.symbol != null) put("cosmos:" + (r.key || r.symbol) + ":" + r.symbol, r.amount); }
    for (const [k, v] of Object.entries(scalars || {})) put("scalar:" + k, v);
    const prev = st.balSnap, prevAt = st.balSnapAt || 0;
    st.balSnap = map;
    st.balSnapAt = Date.now();
    if (!prev) { gameSave(); return; }
    let increased = false;
    if ((st.lastSwapAt || 0) <= prevAt && !gameSwapInFlight()) {
      for (const k of Object.keys(map)) {
        const p = prev[k], v = map[k];
        if (v > 0 && (p == null || v > p * (1 + 1e-9) + 1e-12)) { increased = true; break; }
      }
    }
    gameSave();
    if (increased) gameOnReceive();
  } catch { /* as above */ }
}
// ---------- glyph rain ----------
let gameRainCv = null, gameRainCtx = null, gameRainCols = [], gameRainLast = 0, gameRainRunning = false;
const GAME_GLYPHS = "アカサタナハマヤラワガザダバパ0123456789₿Ξ◆◇";
function gameRainWanted() {
  if (!gameModeOn || gameReducedMotion() || document.hidden) return false;
  const sr = $("sheetRoot"); if (sr && !sr.classList.contains("hidden")) return false;
  const onb = $("onboard"); if (onb && !onb.classList.contains("hidden")) return true;
  const app = $("app"); if (!app || app.classList.contains("hidden")) return false;
  const tw = $("tab-wallet"); return !!(tw && !tw.classList.contains("hidden"));
}
function gameRainSize() {
  if (!gameRainCv) return;
  gameRainCv.width = window.innerWidth;
  gameRainCv.height = window.innerHeight;
  const n = Math.max(8, Math.floor(window.innerWidth / 19));
  gameRainCols = Array.from({ length: n }, (_, i) => ({ x: i * 19 + 4, y: Math.random() * window.innerHeight, sp: 0.7 + Math.random() * 1.6, seed: Math.random() * 90 | 0 }));
}
function gameRainTick(t) {
  if (!gameRainCv || !gameRainCtx) { gameRainRunning = false; return; }
  requestAnimationFrame(gameRainTick);
  const want = gameRainWanted();
  gameRainCv.style.visibility = want ? "visible" : "hidden";
  if (!want) return;
  if (t - gameRainLast < 66) return;
  gameRainLast = t;
  const ctx = gameRainCtx, W = gameRainCv.width, H = gameRainCv.height;
  const onb = $("onboard"); const target = onb && !onb.classList.contains("hidden") ? 0.5 : 0.14;
  ctx.clearRect(0, 0, W, H);
  ctx.font = "15px ui-monospace, Menlo, Consolas, monospace";
  for (const c of gameRainCols) {
    for (let k = 8; k >= 0; k--) {
      const gy = c.y - k * 17;
      if (gy < -20 || gy > H + 20) continue;
      ctx.fillStyle = k === 0 ? "#FFB74D" : "#F7931A";
      ctx.globalAlpha = (k === 0 ? target : target * (1 - k / 10)) ;
      ctx.fillText(GAME_GLYPHS[(c.seed + k * 7 + ((t / 300 | 0) % 5)) % GAME_GLYPHS.length], c.x, gy);
    }
    c.y += c.sp * 17;
    if (c.y - 9 * 17 > H) { c.y = -20 - Math.random() * 160; c.sp = 0.7 + Math.random() * 1.6; c.seed = Math.random() * 90 | 0; }
  }
  ctx.globalAlpha = 1;
}
function gameRainStart() {
  if (!gameModeOn || gameReducedMotion() || gameRainCv) return;
  const cv = document.createElement("canvas");
  cv.id = "gameRain";
  cv.setAttribute("aria-hidden", "true");
  document.body.prepend(cv);
  gameRainCv = cv;
  gameRainCtx = cv.getContext("2d");
  gameRainSize();
  if (!gameRainRunning) { gameRainRunning = true; requestAnimationFrame(gameRainTick); }
}
// ---------- boot overlay (unlock transition only) ----------
let gameBootEl = null, gameBootTimers = [];
function gameBootDismiss() {
  gameBootTimers.forEach(clearTimeout);
  gameBootTimers = [];
  if (gameBootEl) { gameBootEl.remove(); gameBootEl = null; }
}
function gameBootSequence() {
  if (!gameModeOn || gameReducedMotion() || !wallet) return;
  gameBootDismiss();
  const el = document.createElement("div");
  el.id = "gameBoot";
  el.innerHTML = `<div class="gb-in"><div class="gb-logo">FLUID<span>OS</span></div><div class="gb-tag">ONE SEED · EVERY CHAIN · NO CUSTODY</div><div class="gb-lines"></div><div class="gb-ring"><div class="gb-spin"></div><div class="gb-core">₿</div></div><div class="gb-hint">TAP TO SKIP</div></div>`;
  gameHost().appendChild(el);
  gameBootEl = el;
  el.addEventListener("pointerdown", gameBootDismiss);
  const lines = ["> fluid-os ............ loaded ✓", "> keys: local only · seed verified ✓", "> chains online · custody: none", "> syncing balances…"];
  const box = el.querySelector(".gb-lines");
  lines.forEach((text, i) => {
    gameBootTimers.push(setTimeout(() => {
      if (!gameBootEl) return;
      const d = document.createElement("div");
      box.appendChild(d);
      let n = 0;
      const step = () => { if (!gameBootEl) return; d.textContent = text.slice(0, ++n); if (n < text.length) gameBootTimers.push(setTimeout(step, 11)); };
      step();
    }, i * 300));
  });
  gameBootTimers.push(setTimeout(gameBootDismiss, 1400));
}
// ---------- achievement toasts + swap flourish ----------
let gameToastQueue = [], gameToastBusy = false, gameToastEl = null, gameBurstEl = null;
function gameQueueToast(title) { gameToastQueue.push({ kind: "toast", title }); gameFlushToasts(); }
function gameQueueBurst() { gameToastQueue.push({ kind: "burst" }); gameFlushToasts(); }
function gameToastWanted() {
  if (!gameModeOn || !wallet) return false;
  const sr = $("sheetRoot"); if (sr && !sr.classList.contains("hidden")) return false;
  const app = $("app"); if (!app || app.classList.contains("hidden")) return false;
  const tw = $("tab-wallet"); return !!(tw && !tw.classList.contains("hidden"));
}
function gameFlushToasts() {
  if (gameToastBusy || !gameToastQueue.length || !gameToastWanted()) return;
  const item = gameToastQueue.shift();
  gameToastBusy = true;
  const next = () => { gameToastBusy = false; gameFlushToasts(); };
  if (item.kind === "burst") gameShowBurst(next); else gameShowToast(item.title, next);
}
function gameShowToast(title, done) {
  const el = document.createElement("div");
  el.id = "gameToast";
  el.innerHTML = `<div class="gt-ic">🏆</div><div><div class="gt-t1">ACHIEVEMENT UNLOCKED</div><div class="gt-t2"></div></div>`;
  el.querySelector(".gt-t2").textContent = title;
  gameHost().appendChild(el);
  gameToastEl = el;
  requestAnimationFrame(() => el.classList.add("show"));
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    el.classList.remove("show");
    setTimeout(() => { el.remove(); if (gameToastEl === el) gameToastEl = null; done(); }, 350);
  };
  el.addEventListener("pointerdown", finish);
  setTimeout(finish, 4000);
}
function gameShowBurst(done) {
  if (gameReducedMotion()) { done(); return; }
  const el = document.createElement("div");
  el.id = "gameBurst";
  let sparks = "";
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2, d = 90 + (i % 5) * 22;
    sparks += `<span class="gbs" style="--dx:${Math.round(Math.cos(a) * d)}px;--dy:${Math.round(Math.sin(a) * d)}px"></span>`;
  }
  el.innerHTML = `<div class="gbu-t">SWAP COMPLETE</div>` + sparks;
  gameHost().appendChild(el);
  gameBurstEl = el;
  requestAnimationFrame(() => el.classList.add("show"));
  setTimeout(() => { el.remove(); if (gameBurstEl === el) gameBurstEl = null; done(); }, 1950);
}
// ---------- honours card (Home) ----------
let gameCardEl = null;
function gameEnsureCard() {
  if (gameCardEl && gameCardEl.isConnected) return gameCardEl;
  const anchor = document.querySelector("#tab-wallet .actions");
  if (!anchor) return null;
  const el = document.createElement("div");
  el.className = "card game-honours hidden";
  el.id = "gameHonoursCard";
  el.innerHTML = `<span class="gh-ic">🏆</span><span class="gh-tag">HONOUR TITLE</span><span class="gh-title"></span><span class="gh-badges"></span>`;
  anchor.after(el);
  gameCardEl = el;
  return el;
}
/** Renders ONLY the earned title and the earned badges — the
 *  hidden counts are read by the derivation and never written
 *  to the DOM. Before the first honour the card stays absent. */
function paintGameHonours() {
  const st = gameState(); if (!st) return;
  const title = gameModeOn ? gameTitleForCounts(st.counts) : null;
  let chips = [];
  try { chips = identityBadgeChips(localStorage.getItem(VAULT_KEY)); } catch { chips = []; }
  const card = gameEnsureCard(); if (!card) return;
  if (!title && !chips.length) { card.classList.add("hidden"); return; }
  card.classList.remove("hidden");
  card.querySelector(".gh-tag").textContent = title ? "HONOUR TITLE" : "IDENTITY CHECKED";
  card.querySelector(".gh-title").textContent = title || "";
  const box = card.querySelector(".gh-badges");
  box.innerHTML = "";
  if (gameModeOn) for (const key of gameHonoursForCounts(st.counts)) {
    const rung = GAME_HONOUR_LADDER.find(h => h.key === key);
    if (!rung) continue;
    const chip = document.createElement("span");
    chip.className = "gh-chip";
    chip.textContent = "✦ " + rung.toast;
    box.appendChild(chip);
  }
  for (const c of chips) {
    const chip = document.createElement("span");
    chip.className = "gh-chip";
    chip.textContent = "✓ " + c.label;
    box.appendChild(chip);
  }
}
/** The hero's intro sentence is first-run copy: once the
 *  wallet has completed a first send, swap or receive — the
 *  same hidden counts the honours derive from — the sentence
 *  leaves the home screen and the assets own the space
 *  (owner restructure, 2026-12-04). A brand-new wallet
 *  keeps it; the functional line above it ("Across all
 *  networks" / "couldn't load") is honesty labelling and
 *  always stays. */
function paintHomeIntro() {
  const el = $("homeIntro"); if (!el) return;
  const st = gameState(); if (!st) return;
  const c = st.counts || {};
  el.classList.toggle("hidden", (c.sends | 0) > 0 || (c.swaps | 0) > 0 || (c.receives | 0) > 0 || (c.hopperSwaps | 0) > 0);
}
// ---------- receive scan line ----------
function gameDecorateReceiveQrs() {
  if (!gameModeOn || gameReducedMotion()) return;
  const body = $("sheetBody"); if (!body) return;
  body.querySelectorAll("img.qr").forEach(img => {
    if (img.parentElement && img.parentElement.classList.contains("game-qrbox")) return;
    const wrap = document.createElement("span");
    wrap.className = "game-qrbox";
    img.replaceWith(wrap);
    wrap.appendChild(img);
    const scan = document.createElement("i");
    scan.className = "game-scanline";
    wrap.appendChild(scan);
  });
}
// ---------- lifecycle: sheet watch, lock, toggle ----------
function gameOnSheetToggle() {
  const sr = $("sheetRoot");
  const open = !!(sr && !sr.classList.contains("hidden"));
  if (open) { gameBootDismiss(); return; }
  gameFlushToasts();
}
function gameOnLock() {
  gameBootDismiss();
  if (gameToastEl) { gameToastEl.remove(); gameToastEl = null; }
  if (gameBurstEl) { gameBurstEl.remove(); gameBurstEl = null; }
  gameToastBusy = false;
}
function gameTeardown() {
  gameBootDismiss();
  if (gameRainCv) { gameRainCv.remove(); gameRainCv = null; gameRainCtx = null; }
  if (gameToastEl) { gameToastEl.remove(); gameToastEl = null; }
  if (gameBurstEl) { gameBurstEl.remove(); gameBurstEl = null; }
  if (gameCardEl) { gameCardEl.remove(); gameCardEl = null; }
  gameToastQueue = [];
  gameToastBusy = false;
}
function gamePaintModeRow() { const s = $("gameModeState"); if (s) s.textContent = gameModeOn ? "On" : "Off"; }
function gameInit() {
  document.body.classList.toggle("game-on", gameModeOn);
  gamePaintModeRow();
  if (!gameModeOn) return;
  // Rain starts after the first frame so it can never block the
  // home render.
  requestAnimationFrame(() => requestAnimationFrame(gameRainStart));
  paintGameHonours();
}
function gameSetMode(on) {
  gameModeOn = !!on;
  try { localStorage.setItem(GAME_MODE_KEY, gameModeOn ? "1" : "0"); } catch { /* best effort */ }
  if (!gameModeOn) gameTeardown();
  gameInit();
}
if (window.MutationObserver) {
  const sr = $("sheetRoot");
  if (sr) new MutationObserver(gameOnSheetToggle).observe(sr, { attributes: true, attributeFilter: ["class"] });
}
addEventListener("resize", () => { if (gameRainCv) gameRainSize(); });
gameInit();
/** The review step's balance-impact line (§4.8, Pera-style): rendered
 *  as its own line UNDER the intent sentence. fee is subtracted only
 *  when it is denominated in the sent asset; otherwise the line is
 *  labelled "before network fee" — never a wrong number. */
function setBalanceAfter(intentTextEl, { balance, amount, fee = null, symbol, decimals = 6 }) {
  if (!intentTextEl || !intentTextEl.parentElement) return;
  let el = intentTextEl.parentElement.querySelector(".balafter");
  if (!el) { el = document.createElement("p"); el.className = "balafter"; intentTextEl.after(el); }
  const bal = Number(balance), amt = Number(amount);
  if (!Number.isFinite(bal) || !Number.isFinite(amt)) { el.textContent = ""; return; }
  const f = fee != null && Number.isFinite(Number(fee)) ? Number(fee) : null;
  const after = f != null ? bal - amt - f : bal - amt;
  el.textContent = `Balance after: ${fmt(after, decimals)} ${symbol}` + (f == null ? " (before network fee)" : "");
}
/** Activity nav dot (§4.6): set on a completed send, cleared when the
 *  Activity tab is opened. */
function markActivityDot() { const d = $("activityDot"); if (d) d.classList.remove("hidden"); }
function clearActivityDot() { const d = $("activityDot"); if (d) d.classList.add("hidden"); }
// One-shot hook fired when the current sheet goes away — via the X, the
// scrim, closeSheet(), or being replaced by another sheet. Promise-based
// sheets (the agent-transfer approval) register one so a dismissal settles
// the promise as "no" instead of leaving the caller hanging forever.
let sheetCloseHook = null;
function fireSheetCloseHook() { const h = sheetCloseHook; sheetCloseHook = null; if (h) { try { h(); } catch { /* a hook must never break the UI */ } } }

// ---------- copy (one path for the whole app) ----------
// Async Clipboard API where the browser allows it, textarea + execCommand
// fallback where it does not (older Android WebViews silently reject the
// promise, which used to make copy buttons look dead). ALWAYS gives
// visible feedback on the element that was tapped.
async function copyText(text, el) {
  let done = false;
  try { await navigator.clipboard.writeText(text); done = true; } catch { /* fall back below */ }
  if (!done) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      done = document.execCommand("copy");
      ta.remove();
    } catch { done = false; }
  }
  if (el) {
    const old = el.textContent;
    el.textContent = done ? "Copied ✓" : "Copy failed — long-press the text to copy";
    setTimeout(() => { el.textContent = old; }, 1500);
  }
  return done;
}

// ---------- icons + token logos (§4.5) ----------
const icon = (name, cls = "ic") => `<svg class="${cls}"><use href="#i-${name}"/></svg>`;
/** The letter tile — the logo resolver's LAST resort (§4.5 step 4). */
function letterTileHtml(sym) {
  const s = String(sym || "?");
  return `<span class="coin" style="background:${COIN_COLORS[s] || "#3b4a7a"}">${esc(s.slice(0, 1))}</span>`;
}
/** spothq cryptocurrency-icons URL for a symbol (step 3) — the symbol
 *  is sanitised to [a-z0-9] before interpolation (hostile metadata). */
function spothqUrl(symbol) {
  const s = String(symbol || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  return s ? `https://cdn.jsdelivr.net/gh/spothq/cryptocurrency-icons@0.18.1/svg/color/${s}.svg` : null;
}
const TW_CHAIN = { ethereum: "ethereum", bsc: "smartchain", base: "base", arbitrum: "arbitrum",
  polygon: "polygon", optimism: "optimism", avalanche: "avalanchec" };
/** Token logo markup — the ONLY builder of logo <img>s (§4.5/§6).
 *  Resolution order (first hit wins):
 *  1. token.logoURI from a list that provides one (CoinGecko), validated
 *     with new URL() + https: before use;
 *  2. EVM contract → Trust Wallet assets CDN, constructed here from
 *     the checksummed address (network key → TW chain slug);
 *  3. natives/majors by symbol → the pinned spothq icon set;
 *  4. the letter tile.
 *  A failed <img> walks DOWN the same chain via the delegated error
 *  listener below (no inline onerror — the CSP forbids it). */
function tokenLogoHtml(token, familyId) {
  const sym = String((token && token.symbol) || "?");
  let src = null, step = "";
  const uri = token && token.logoURI;
  if (uri) {
    try { const u = new URL(uri); if (u.protocol === "https:") { src = u.href; step = "uri"; } } catch { /* fall through */ }
  }
  if (!src && token && token.address) {
    const evmKey = familyId === "evm" ? networkKey : (TW_CHAIN[familyId] ? familyId : null);
    const tw = evmKey ? TW_CHAIN[evmKey] : null;
    const cs = tw ? toChecksumAddress(token.address) : null;
    if (tw && cs) { src = `https://assets.trustwalletapp.com/blockchains/${tw}/assets/${cs}/logo.png`; step = "tw"; }
  }
  if (!src) { src = spothqUrl(sym); step = "spothq"; }
  if (!src) return letterTileHtml(sym);
  return `<img class="coin-img" src="${esc(src)}" data-step="${step}" data-symbol="${esc(sym)}" width="40" height="40" loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="">`;
}
// One delegated capture-phase listener walks a failed logo DOWN the
// resolution chain (uri/tw → spothq → letter tile) and removes failed
// chain badges. Attached once; covers every list render.
document.addEventListener("error", (e) => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement)) return;
  if (img.classList.contains("coin-badge")) { img.remove(); return; }
  if (!img.classList.contains("coin-img")) return;
  const step = img.dataset.step;
  if (step === "uri" || step === "tw") {
    const next = spothqUrl(img.dataset.symbol);
    if (next && img.src !== next) { img.dataset.step = "spothq"; img.src = next; return; }
  }
  const holder = document.createElement("span");
  holder.innerHTML = letterTileHtml(img.dataset.symbol);
  img.replaceWith(holder.firstElementChild);
}, true);
// Chain badges (§4.5): a symbol living on more than one network gets
// the network's own icon at its logo's corner in the All view.
let dupSymbols = new Set();
const FAMILY_NATIVE_SYM = { bitcoin: "BTC", litecoin: "LTC", dogecoin: "DOGE", bitcoincash: "BCH", cardano: "ADA", zcash: "ZEC", dash: "DASH",
  tron: "TRX", solana: "SOL", sui: "SUI", stellar: "XLM", ton: "TON", near: "NEAR",
  algorand: "ALGO", tezos: "XTZ", hedera: "HBAR", xrpl: "XRP", polkadot: "DOT", aptos: "APT", stacks: "STX" };
/** Badge render context (home restructure, spec rev5 §2): chain
 *  badges belong on the All page's rows (and on Assets search
 *  results) — a chain's own page never badges its own rows, since
 *  the page already says which chain it is. Renderers set this
 *  while they paint; null falls back to the committed view. */
let badgeAllCtx = null;
function badgeHtml(b, famKey) {
  const allCtx = badgeAllCtx != null ? badgeAllCtx : viewKey === "all";
  if (!allCtx || !b || !dupSymbols.has(b.symbol)) return "";
  const nat = famKey === "evm" ? NETWORKS[evmRowCtxKey || networkKey].symbol : FAMILY_NATIVE_SYM[famKey];
  const u = nat ? spothqUrl(nat) : null;
  return u ? `<img class="coin-badge" src="${esc(u)}" width="14" height="14" loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="">` : "";
}

// ---------- THE send-confirmation moment (§4.8) ----------
// One shared success view for EVERY send path and swap completion.
// The caller writes history exactly as before (same entry shape)
// BEFORE calling this; the helper replaces the sheet content with the
// animated check + recap, and Done returns to a refreshed wallet.
function showTxSuccess({ verb, amount, symbol, logoHtml, to, toName, familyName, feeText, explorerUrl, txid, pending }) {
  gameOnTxSuccess(verb, txid);
  /* 2026-11-26 blackout-gap repair (defect C): the busy /
   * processing teardown must NEVER precede the terminal content
   * swap. The processing block stays mounted until the success
   * markup replaces the sheet body (openSheet performs the swap
   * and its own progress hide in one task), and the busy flags
   * are cleared only afterwards — the terminal state REPLACES
   * the processing state; it never follows a blank. */
  try { navigator.vibrate && navigator.vibrate(15); } catch { /* unsupported — fine */ }
  const usdPart = (() => {
    const p = prices[String(symbol || "").split("→")[0]];
    const a = Number(amount);
    return p != null && Number.isFinite(a) ? ` <span class="dim">≈ ${usd(a * p)}</span>` : "";
  })();
  const short = (a) => { const s = String(a || ""); return s.length > 14 ? s.slice(0, 8) + "…" + s.slice(-6) : s; };
  const toLine = toName ? `${esc(toName)}.${FLUID_DOMAIN} · ${esc(short(to))}` : esc(short(to));
  const txShort = txid ? esc(short(txid)) : "";
  openSheet(`<div class="txsuccess">
    <div class="txbadge"><svg viewBox="0 0 72 72" class="txring"><defs><linearGradient id="txgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffbe0b"/><stop offset=".48" stop-color="#f7931a"/><stop offset="1" stop-color="#e85d04"/></linearGradient></defs><circle cx="36" cy="36" r="32" fill="none" stroke="url(#txgrad)" stroke-width="3"/><path d="M24 37.5 32.5 46 49 28" fill="none" stroke="#2fd08c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <h3 class="t-screen txverb">${esc(verb || "Sent")}</h3>
    ${pending ? `<p class="tag txcap">Confirming on ${esc(familyName || "the network")} — follow it in Activity</p>` : ""}
    ${amount != null && amount !== "" ? `<p class="txamt">${logoHtml || ""}<span><b>${esc(fmt(amount, 8))} ${esc(symbol || "")}</b>${usdPart}</span></p>` : ""}
    <div class="card txrecap">
      ${to ? `<div class="txrow"><span>To</span><b>${toLine}</b></div>` : ""}
      ${familyName ? `<div class="txrow"><span>Network</span><b>${esc(familyName)}</b></div>` : ""}
      ${feeText ? `<div class="txrow"><span>Fee</span><b>${esc(feeText)}</b></div>` : ""}
      ${txid ? `<div class="txrow"><span>Tx</span><b class="mono" id="txCopy" title="Tap to copy the full transaction id">${txShort} ⧉</b></div>` : ""}
    </div>
    ${explorerUrl ? `<button class="btn ghost" id="txExplorer">View on explorer ↗</button>` : ""}
    <button class="btn" id="txDone">Done</button>
  </div>`);
  if (txid) { const c = $("txCopy"); if (c) c.onclick = () => { copyText(String(txid), c); toast("Copied"); }; }
  const ex = $("txExplorer");
  if (ex && explorerUrl) ex.onclick = () => window.open(explorerUrl, "_blank", "noopener");
  $("txDone").onclick = () => { closeSheet(true); markActivityDot(); renderMain(); };
  // Terminal state is in the DOM — only NOW may the busy /
  // processing state come down (defect C, see above).
  setSendBusy(null, false); sheetBusy = false;
  const root = $("sheetRoot"); if (root) root.removeAttribute("data-busy");
}

// ---------- tabs ----------
function goTab(name) {
  for (const t of ["wallet", "play", "activity", "scan", "more", "bridge"]) show("tab-" + t, t === name);
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("on", b.dataset.tab === name));
  if (name === "activity") clearActivityDot();
  if (name === "wallet") gameFlushToasts();
  if (name === "bridge") bridgeRefresh().catch(() => {});
  const pane = $("tab-" + name);
  if (pane) { pane.classList.remove("tabenter"); void pane.offsetWidth; pane.classList.add("tabenter"); }
}
document.querySelectorAll(".tab").forEach(b => b.onclick = () => goTab(b.dataset.tab));
$("playJump").onclick = () => goTab("play");
$("notifyBtn").onclick = () => {
  localStorage.setItem("fluid_ogo_notify", "1");
  msg("notifyMsg", "You're on the list — on this device. Launch news will also be posted in the GitHub repo.", true);
};

// Service worker at boot (loading performance, 2026-11-16): the
// worker's fetch handler serves the stamp-versioned app bundle
// cache-first, so a repeat load costs zero bundle network bytes and
// the wallet opens on connections too weak to download it. It
// intercepts nothing else (see src/sw.js). Best-effort by design:
// a registration failure must never block the unlock screen. (The
// Lightning wake-up flow registers the same worker separately and
// keeps its own loud failure — push needs the registration to be
// real; the bundle cache does not.)
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

// ---------- gate ----------
// Lock-screen recovery: a stored vault used to trap anyone who
// forgot the password — the gate hid the create/import box (the only
// import form) whenever a vault existed, and the lock screen offered
// nothing but Unlock. Recovery needs no new flow: a confirmed detour
// (see lockRestoreBtn) back to the SAME onboarding box, whose create
// and import handlers remain the only paths that write the vault.
let restoreMode = false;
let gateWasLocked = true;
function refreshGate() {
  const hasVault = !!localStorage.getItem(VAULT_KEY);
  if (wallet) restoreMode = false; // reaching the app ends the detour
  show("onboard", !wallet);
  show("unlockBox", hasVault && !wallet && !restoreMode);
  show("createBox", (!hasVault || restoreMode) && !wallet);
  show("restoreBackBtn", restoreMode && !wallet && hasVault);
  show("app", !!wallet);
  // Just-in-time verification (2026-12-03): a lock with the
  // verification screen open settles it as not-verified (the cell
  // simply doesn't proceed) and clears the box — the screen never
  // floats over the unlock screen, and a typed number never
  // lingers in the field.
  if (!wallet) {
    show("kycBox", false);
    const kycInput = $("kycIdNumber"); if (kycInput) kycInput.value = "";
    if (kycGateResolver) { const r = kycGateResolver; kycGateResolver = null; r(false); }
  }
  // Entering the app (create, import, or unlock) always lands on
  // the Wallet home (QA F14): the tab panes are DOM state, so
  // without this an import finished after browsing Settings would
  // reopen on Settings, unlike a fresh create.
  if (wallet && gateWasLocked) goTab("wallet");
  gateWasLocked = !wallet;
  if (wallet) renderMain();
  // Cross-tab lease + intent journal (2026-12-03): entering
  // the app takes the lease (this tab becomes the active
  // wallet) and reconciles every unfinished intent against
  // ground truth — a leg that already landed settles, one
  // that never broadcast is set aside with a plain record,
  // and nothing is ever re-broadcast blindly. The lease is
  // async (claim-then-verify), so it runs unawaited: the
  // per-intent claim is the guard until the lease lands.
  if (wallet) {
    try { reconcileIntentJournal(localStorage); } catch { /* reconcile never blocks entering the app */ }
    acquireTabLeaseNow().catch(() => {});
  }
  // Arkade auto-exit (owner directive, 2026-12-01): entering
  // the app — create, import or unlock — starts the exit
  // engine and its while-unlocked tick; sats already sitting
  // in Arkade (or landing later) move out on their own.
  if (wallet) startArkadeAutoExit();
  if (wallet && lockClosedSheet) { lockClosedSheet = false; toast("The sheet that was open when the wallet locked was closed."); }
  // Wake-up deep link: a Lightning push notification lands on
  // /#lightning — open the node panel once per arrival so held
  // payments settle.
  if (wallet && location.hash === "#lightning" && !window.__lnDeepLinkDone) {
    window.__lnDeepLinkDone = true;
    history.replaceState(null, "", location.pathname + location.search);
    setTimeout(() => openLightningPanel(), 350);
  }
  // WalletConnect pairing deep link (#wc=<uri>): consumed here so
  // a link that arrived while the wallet was locked fires the
  // moment the app unlocks. See consumeWcDeepLink in the WC section.
  if (wallet) consumeWcDeepLink();
}

// ---------- just-in-time verification (owner directive, 2026-12-03) ----------
// THE GOVERNING PRINCIPLE: Legally-minimal KYC. This screen appears
// ONLY when the user first opens a ramp cell whose provider
// legally requires a verified customer — the requirement is
// declared per provider+mode in wallet-core
// (RAMP_VERIFICATION_REQUIREMENTS; today only Linq's buy shows the
// screen, and Linq's sell reuses that buy-side confirmation — the
// reuse gate, verification-on-demand, owner decision 2026-12-05).
// No screen at creation, no prompt at unlock, nothing for cells that
// require none. One box: the government ID number, sent through
// the fluid-quote Worker's pass-through to the verifier (the
// provider itself, or Didit for legs with no verifier of their
// own); Fluid persists ONLY the verdict record, embedded in the
// keystore (so it rides the encrypted backup), and a stored
// confirmation means the screen never repeats for that verifier.
// Degradation is honest and CELL-scoped: an unreachable service
// makes that one route unavailable with a plain message — the
// wallet itself is never locked out.
let kycGateResolver = null;
let kycGateBusy = false;
let kycGateCtx = null; // { provider, verifier, country, mode, fromSheet } for the open screen
function paintKycCountry() {
  const code = $("kycCountry").value;
  const entry = kycCountry(code);
  // A fixed-country cell (Linq: Nigeria only) always shows the
  // form; a free-picker (Didit) cell shows it only where a
  // number-only route exists for the chosen country.
  const available = kycGateCtx && kycGateCtx.country
    ? code === kycGateCtx.country
    : kycVerificationAvailable(code);
  show("kycForm", available);
  show("kycUnavailable", !available);
  if (entry && available) {
    $("kycIdLabel").textContent = entry.idLabel;
    $("kycIdNumber").placeholder = entry.idLabel;
  }
  // The exit is ALWAYS visible (defect D2, 2026-12-03 walk):
  // Not now used to render only on the unsupported-country dead
  // end, so the normal path left it display:none (0×0) and
  // Verify was the only control on screen — no way out of the
  // panel short of reloading the app. The note stays scoped to
  // the dead-end states it describes.
  show("kycLaterBtn", true);
  show("kycLaterNote", !available);
  if (!available) msg("kycMsg", "");
}
function openVerification(req, providerName, mode, opts = {}) {
  // Defect D1 (2026-12-03 walk): this panel is a SCREEN (a
  // top-level section, like onboard/app), but it used to open
  // while the ramp sheet — a fixed overlay — was still up, so
  // the panel painted BEHIND the sheet and the row tap looked
  // dead. The sheet is dismissed first, instantly: closeSheet
  // runs its bookkeeping (close hook, history disarm — the same
  // takeover lockWallet performs), then the root is hidden on
  // the spot rather than after closeSheet's 190ms animated
  // close, which would leave it covering the panel for the
  // whole animation. closeSheet's own delayed hide then lands
  // on an already-hidden root (a no-op), and any reopen bumps
  // sheetGen and cancels it. The origin is remembered so an
  // exit can return the user to the sheet they came from.
  const sheetWasOpen = !!($("sheetRoot") && !$("sheetRoot").classList.contains("hidden"));
  if (sheetWasOpen) {
    closeSheet(true);
    const sr = $("sheetRoot");
    if (sr) { sr.classList.remove("closing"); show("sheetRoot", false); }
  }
  kycGateCtx = { provider: providerName, verifier: req.verifier, country: req.country || null, mode: mode || null, fromSheet: sheetWasOpen, verificationOnly: !!opts.verificationOnly };
  const sel = $("kycCountry");
  if (!sel.options.length) {
    for (const c of KYC_COUNTRIES) {
      const o = document.createElement("option");
      o.value = c.code;
      o.textContent = c.name;
      sel.appendChild(o);
    }
    sel.onchange = paintKycCountry;
  }
  if (req.country) { sel.value = req.country; sel.disabled = true; }
  else sel.disabled = false;
  $("kycTitle").textContent = KYC_COPY.title;
  // Verification-on-demand (owner decision 2026-12-05, refined
  // the same day): a buy intent that runs ONLY to verify — the
  // intro says so plainly before anything runs, so the user never
  // mistakes it for a purchase.
  $("kycIntro").textContent = opts.verificationOnly
    ? KYC_COPY.verifyOnlyBuy
    : `${providerName} asks for a one-time identity check before this route can be used. Your ID number goes straight to ${req.verifier === "linq" ? providerName : "Didit, the verification provider"} — Fluid never stores it. Fluid keeps only the fact that you were verified.`;
  $("kycUnavailable").textContent = KYC_COPY.unavailable;
  $("kycLaterBtn").textContent = KYC_COPY.later;
  $("kycLaterNote").textContent = KYC_COPY.laterNote;
  msg("kycMsg", "");
  paintKycCountry();
  show("onboard", false);
  show("app", false);
  show("kycBox", true);
}
function closeVerification(verified) {
  show("kycBox", false);
  $("kycIdNumber").value = "";
  const ctx = kycGateCtx;
  kycGateCtx = null;
  const r = kycGateResolver;
  kycGateResolver = null;
  if (r) r(verified);
  refreshGate();
  // An exit (Not now) returns the user to the ramp sheet they
  // came from, reopened fresh — the walk's D2 criterion. A
  // verified close never reopens: the row's own flow proceeds
  // from here (link-out, or the Peer sheet). Exiting records
  // nothing: the only write in this whole flow is the verdict
  // record on a verified verdict, in the Verify handler.
  if (!verified && ctx && ctx.fromSheet && ctx.mode) rampSheet(ctx.mode);
}
/** Show the screen for one requiring cell; resolves true only on
 *  a verified verdict. `opts.verificationOnly` runs the screen as
 *  a verification-only buy intent (the reuse gate's way through):
 *  the intro says so, and the caller — not the screen — decides
 *  what happens after verification (the buy link-out never opens). */
function runVerificationGate(req, providerName, mode, opts) {
  openVerification(req, providerName, mode, opts);
  return new Promise((resolve) => { kycGateResolver = resolve; });
}
/** The just-in-time trigger the ramp sheet calls before a route
 *  proceeds: no requirement → proceed; a stored confirmation for
 *  the cell's verifier → proceed (the screen never repeats);
 *  otherwise the screen decides. */
async function ensureRampVerification(providerName, mode) {
  const req = rampVerificationRequirement(providerName, mode);
  if (!req) return true;
  try { if (walletVerifiedFor(localStorage.getItem(VAULT_KEY), req.verifier)) return true; } catch { /* a storage read failure asks again — the safe direction */ }
  if (kycGateResolver) return false; // a verification is already on screen
  return runVerificationGate(req, providerName, mode);
}
/** The reuse gate (Linq sell — owner decision 2026-12-05,
 *  refined the same day to verification-on-demand): the cell
 *  opens only for a wallet holding Linq's stored buy-side NIN
 *  confirmation. A stored confirmation proceeds at once; without
 *  one, the tap runs a VERIFICATION-ONLY buy intent — the buy
 *  cell's own NIN check (Linq's own endpoint, via the Worker's
 *  pass-through), shown with the plain verification-only copy —
 *  and the moment verification confirms, the buy is killed: the
 *  buy link-out never opens, the stored record satisfies the
 *  gate, and the offramp proceeds. Backing out (Not now) records
 *  nothing and returns to the sell sheet — the plain gate is the
 *  state the user lands back in.
 *  WHY NO MONEY CAN MOVE ON THIS PATH (evidence tiers, checked
 *  2026-12-05 — do not re-assert the secondhand leg as live
 *  fact): (1) STRUCTURAL, proven in this repo: the app never
 *  creates a B2B onramp order — no onramp-create call exists
 *  anywhere in src (pinned in the suite: no such call in app.js
 *  or wallet-core.js) — and its only buy-side network call is
 *  the Worker's /kyc/verify, which forwards ONLY to Linq's
 *  customer KYC endpoint (Worker source read in the workspace,
 *  x402-quote-service/worker.js, kycVerifyLinq). There is no buy
 *  order on this path to kill and no payment instruction for
 *  one to issue; the link-out that opens after verification is
 *  the SELL url. (2) LIVE, from the 2026-11-27 record:
 *  Ethuram's own buy verified FIRST (NIN → verified:true) and
 *  only then was an order created; and the XLM test order
 *  7502fa97 expired unpaid — an unpaid order lapses with no
 *  money moved. (3) SECONDHAND, not live-observed by Fluid:
 *  the provider module records Linq refusing an unverified
 *  customer's onramp create with customer_not_verified, sourced
 *  from a second production integrator's documented client —
 *  the module's test proves only that the client surfaces the
 *  code from a mocked response. No live Fluid refusal was ever
 *  exercised, and the gate's safety does not depend on it: leg
 *  (1) already makes money movement impossible here.
 *  NOT wired here yet, named honestly: the live Linq
 *  customer-status read (GET /b2b/customers/status) — the
 *  deployed Worker exposes no such endpoint (Worker source read
 *  2026-12-05: /kyc/verify is its only Linq route), so a user
 *  already verified with Linq but without a stored record is
 *  asked for the NIN again, and Linq may answer nin_already_used
 *  — which the Worker maps to service_error, a dead end, never
 *  a pass. That is the follow-up (a Worker endpoint + deploy),
 *  not a silent gap. */
async function ensureReuseGate(providerName, mode) {
  let gated = false;
  try { gated = rampCellGated(providerName, mode, localStorage.getItem(VAULT_KEY)); } catch { return false; }
  if (!gated) return true;
  if (providerName !== "Linq" || mode !== "sell") return false;
  if (kycGateResolver) return false; // a verification is already on screen
  const req = rampVerificationRequirement("Linq", "buy");
  if (!req) return false; // the buy cell must require Linq's check for this path to exist
  if (!(await runVerificationGate(req, "Linq", "sell", { verificationOnly: true }))) return false;
  // The buy died at confirmation (its link-out never opened);
  // the stored record is the gate's answer now.
  try { return !rampCellGated(providerName, mode, localStorage.getItem(VAULT_KEY)); } catch { return false; }
}
$("kycVerifyBtn").onclick = async () => {
  if (kycGateBusy || !kycGateCtx) return;
  const code = $("kycCountry").value;
  const raw = $("kycIdNumber").value;
  if (!String(raw || "").trim()) return msg("kycMsg", "Enter your ID number first.");
  // The number is captured, the box is cleared, and only then is
  // the call made — the value is never written to storage, never
  // logged, and does not linger in the field.
  $("kycIdNumber").value = "";
  kycGateBusy = true;
  $("kycVerifyBtn").disabled = true;
  msg("kycMsg", "Verifying…", true);
  try {
    const customerRef = (() => { try { return localStorage.getItem("fluid_name"); } catch { return null; } })() || (wallet && wallet.address) || null;
    const res = await verifyIdNumber({ verifier: kycGateCtx.verifier, country: code, idNumber: raw, customerRef, provider: kycGateCtx.provider, username: (() => { try { return localStorage.getItem("fluid_name"); } catch { return null; } })() });
    // The screen was closed while the call was in flight (Not
    // now, or a lock settling the gate): the late result is
    // dropped — an exit records nothing, not even a verified
    // verdict that lands after it.
    if (!kycGateCtx) return;
    if (res.status === "verified") {
      try { localStorage.setItem(VAULT_KEY, withKycRecord(localStorage.getItem(VAULT_KEY), res.record)); } catch { /* storage unavailable — unverified is the honest state; the screen returns at the next use of the cell */ }
      paintGameHonours();
      closeVerification(true);
      return;
    }
    if (res.status === "unreachable") {
      let other = null;
      try { other = identityBadgeChips(localStorage.getItem(VAULT_KEY)).find(c => c.provider.toLowerCase() !== String(kycGateCtx.provider).toLowerCase()); } catch { other = null; }
      if (other) {
        msg("kycMsg", KYC_COPY.providerUnavailable(kycGateCtx.provider, other.provider));
        $("kycFallbackVerifyBtn").textContent = KYC_COPY.verifyWith(other.provider);
        $("kycFallbackWaitBtn").textContent = KYC_COPY.waitFor(kycGateCtx.provider);
        $("kycFallbackCancelBtn").textContent = KYC_COPY.cancel;
        show("kycFallback", true);
      } else msg("kycMsg", res.message);
    } else msg("kycMsg", res.message);
    // Every non-verified outcome — a plain rejection, an
    // unreachable service, an unsupported country — is honest,
    // cell-scoped degradation: the route does not proceed, the
    // wallet is untouched, and the exit plus its note are on
    // screen (D2). Not now returns to the sheet.
    show("kycLaterBtn", true);
    show("kycLaterNote", true);
  } finally {
    kycGateBusy = false;
    $("kycVerifyBtn").disabled = false;
  }
};
$("kycLaterBtn").onclick = () => closeVerification(false);
$("kycFallbackVerifyBtn").onclick = () => closeVerification(false);
$("kycFallbackWaitBtn").onclick = () => closeVerification(false);
$("kycFallbackCancelBtn").onclick = () => closeVerification(false);

/** Load a family's ALL-token rows; if the discovery read itself is
 *  unreachable, fall back to the curated-rows read and flag the
 *  family so the UI can say "scan unavailable — main tokens only"
 *  instead of silently pretending the wallet holds nothing else. */
async function loadFamilyRows(allFn, fallbackFn, fam) {
  try { return await allFn(); }
  catch {
    familyScanFailed[fam] = true;
    try { return await fallbackFn(); } catch { return null; }
  }
}

/* ---------- slow-network family-load discipline (2026-12-04) ----------
 * renderMain's family reads no longer all fire at once. Each
 * read runs through famRead / famReadRows, which (a) queue it
 * behind at most FAMILY_LOAD_CONCURRENCY other family reads —
 * the visible scope's family first, then the active EVM
 * chain, then Bitcoin, then the rest in fire order — and
 * (b) retry it with backoff (1.5 s, then 4 s) before the
 * family is allowed to settle as failed. Together with core's
 * balance-read slot gate (which caps the EVM fan-out inside
 * each read), the open-time census is a queue, not a burst:
 * on a slow-but-alive network the families land one by one
 * instead of mass-timing-out together. A still-queued read
 * whose render has been superseded never starts — the new
 * render fires its own reads for every family, and the old
 * handlers stale-check before touching anything.
 * Concurrency 4 since 2026-12-07 (owner's slow-load report):
 * measured single-family reads run 2–17 s each on real links
 * and the census carries ~22 reads, so at 3 the tail family
 * settled minutes after open on the owner's phone. The
 * families read independent hosts, and core's slot gate still
 * caps the EVM fan-out at 6 — 4 keeps the census a queue, not
 * a burst, while cutting the tail by a quarter. */
const FAMILY_LOAD_CONCURRENCY = 4;
const BALANCE_RETRY_DELAYS_MS = [1500, 4000];
const famLoadQueue = [];
let famLoadActive = 0;
function famLoadRank(key) {
  if (key === viewKey) return 0;
  if (key === "evm") return 1;
  if (key === "bitcoin") return 2;
  return 3;
}
function pumpFamLoadQueue() {
  while (famLoadActive < FAMILY_LOAD_CONCURRENCY && famLoadQueue.length) {
    let best = 0;
    for (let i = 1; i < famLoadQueue.length; i++)
      if (famLoadRank(famLoadQueue[i].key) < famLoadRank(famLoadQueue[best].key)) best = i;
    const entry = famLoadQueue.splice(best, 1)[0];
    famLoadActive++;
    (async () => {
      try { entry.resolve(await entry.job()); }
      catch (e) { entry.reject(e); }
      finally { famLoadActive--; pumpFamLoadQueue(); }
    })();
  }
}
function enqueueFamLoad(key, seq, job) {
  for (let i = famLoadQueue.length - 1; i >= 0; i--)
    if (famLoadQueue[i].seq !== seq) { famLoadQueue[i].reject(new Error("family read superseded")); famLoadQueue.splice(i, 1); }
  return new Promise((resolve, reject) => {
    famLoadQueue.push({ key, seq, job, resolve, reject });
    pumpFamLoadQueue();
  });
}
async function retryBalanceRead(fn) {
  let lastErr;
  for (let i = 0; i <= BALANCE_RETRY_DELAYS_MS.length; i++) {
    try { return await fn(); }
    catch (e) {
      lastErr = e;
      if (i < BALANCE_RETRY_DELAYS_MS.length)
        await new Promise(r => setTimeout(r, BALANCE_RETRY_DELAYS_MS[i]));
    }
  }
  throw lastErr;
}
/** A family's read, queued and retried: resolves with the
 *  read's value and rejects only after every attempt failed —
 *  the caller's existing .catch then paints the honest
 *  failure state. */
function famRead(key, seq, fn) {
  return enqueueFamLoad(key, seq, () => retryBalanceRead(fn));
}
/** The loadFamilyRows shape (Tron/Solana/Sui): failure is a
 *  null result, not a rejection — retry the whole read while
 *  it comes back null, then settle with the final result
 *  (rows or null) exactly as the un-queued read would. A
 *  superseded read settles null; its handler stale-checks. */
function famReadRows(key, seq, fn) {
  return enqueueFamLoad(key, seq, async () => {
    let rows = null;
    for (let i = 0; i <= BALANCE_RETRY_DELAYS_MS.length; i++) {
      rows = await fn();
      if (rows) break;
      if (i < BALANCE_RETRY_DELAYS_MS.length)
        await new Promise(r => setTimeout(r, BALANCE_RETRY_DELAYS_MS[i]));
    }
    return rows;
  }).catch(() => null);
}

/* One-time balance-cache reset (2026-11-14): entries written
 * before the cache-honesty fix cannot be trusted to trace to a
 * successful read (the old persist path could store an
 * initialiser 0 or a mid-scan partial sum as if measured), so the
 * legacy fluid_balcache_v1 store is dropped here, once, at load —
 * before any hydrate can run. The first open after the upgrade is
 * an honest cold start: rows load, then settle to proven values
 * or couldn't-load. Every other store is untouched. The full
 * contract is in docs/CHAINS.md, "The balance cache contract". */
try { dropLegacyBalanceCache(localStorage); } catch { /* storage unavailable — the v2 key alone guarantees nothing legacy is read */ }

/* ---------- balance cache: paint last-known amounts instantly ----------
 * hydrateBalanceCache runs mid-renderMain (after the placeholder
 * state is set up, before the EVM await): it copies the cached rows
 * into the live globals and marks those families loaded, so the
 * first paint shows real amounts — marked "Updating…" in the hero —
 * instead of skeletons. Every live read then replaces its family's
 * paint as it lands; persistBalanceCache (called from paintAssets)
 * writes back only families whose live read SUCCEEDED this render
 * (liveOkFams), so a failed read never overwrites the last good
 * values and never writes an untouched balance global as if it
 * were measured — the failure rendering (couldn't-load) overrides
 * the cache in-session only. The full contract is stated in
 * docs/CHAINS.md, "The balance cache contract". */
function hydrateBalanceCache(w) {
  let cached = null;
  try { cached = unpackBalanceCache(localStorage.getItem(BALANCE_CACHE_KEY), w.address); } catch { /* storage unavailable */ }
  if (!cached) return;
  // Prices age out (2026-11-23 stale-price defect): the
  // cache envelope carries `t`, and anything older than the
  // max age is NOT live — its prices never paint, and its
  // rows lose their priceUsd so the live re-price (or the
  // symbol table) supplies a current value instead of the
  // hours-old one standing as fact. Amounts still paint
  // instantly either way; only prices are age-gated.
  const pricesFresh = balanceCachePricesFresh(cached);
  if (pricesFresh && cached.prices && typeof cached.prices === "object" && Object.keys(cached.prices).length) {
    prices = { ...prices, ...cached.prices };
  }
  const stripIfStale = (rows) => { if (!pricesFresh) stripCachedRowPrices(rows); return rows; };
  const f = cached.fams || {};
  // A cached family whose rows carry a positive balance is
  // holding EVIDENCE (balance-speed round): it gates the
  // header's done state until its live read settles. A cached
  // all-zero family is proven-quiet, not evidence — it settles
  // in the background like any zero-evidence scope.
  const put = (key, apply) => { if (Array.isArray(f[key])) { stripIfStale(f[key]); apply(f[key]); famLoaded.add(key); hydratedFams.add(key); if (f[key].some(r => r && Number(r.amount) > 0)) evidenceFams.add(key); } };
  put("tron", (rows) => { tronBalances = rows; });
  put("solana", (rows) => { solBalances = rows; });
  put("sui", (rows) => { suiBalances = rows; });
  put("stellar", (rows) => { stellarBalances = rows; });
  put("ton", (rows) => { tonBalances = rows; });
  put("near", (rows) => { nearBalances = rows; });
  put("algorand", (rows) => { algoBalances = rows; });
  put("tezos", (rows) => { tezBalances = rows; });
  put("hedera", (rows) => { hbaBalances = rows; });
  put("xrpl", (rows) => { xrpBalances = rows; });
  put("polkadot", (rows) => { dotBalances = rows; });
  put("aptos", (rows) => { aptosBalances = rows; });
  put("stacks", (rows) => { stacksBalances = rows; });
  put("cosmos", (rows) => { cosmosRows = rows; });
  // Per-chain Cosmos evidence (§157/D8): the family-level put
  // records "cosmos" when ANY chain held; the All view's
  // couldn't-load rule and the page census judge each chain on
  // its own evidence, so a cached positive on one chain also
  // records that chain's key.
  for (const r of cosmosRows) if (r && r.key && Number(r.amount) > 0) evidenceFams.add(r.key);
  if (cached.evm && cached.evm.network === networkKey && Array.isArray(cached.evm.rows)) {
    balances = stripIfStale(cached.evm.rows);
    famLoaded.add("evm"); hydratedFams.add("evm");
    if (cached.evm.rows.some(r => r && Number(r.amount) > 0)) evidenceFams.add("evm");
  }
  // Per-network EVM rows (§147): last-known rows for non-active
  // chains paint instantly under the "Updating…" flag (their
  // chains sit in the pending set until the live read lands) —
  // never presented as live, exactly the family discipline.
  if (cached.evmChains && typeof cached.evmChains === "object") {
    for (const [k, rows] of Object.entries(cached.evmChains)) {
      if (k === networkKey || !NETWORKS[k] || !Array.isArray(rows)) continue;
      evmChainState.set(k, { status: "cached", rows: stripIfStale(rows) });
    }
  }
  const sc = cached.scalars || {};
  // Scalars hydrate ONLY as stored finite numbers — never coerced
  // (Number(null) is 0, and a coerced unknown would paint as a
  // measured zero). Bitcoin's two account scalars hydrate TOGETHER
  // or not at all: the row shows their sum, and a one-sided cache
  // must not present a partial sum as the BTC balance — the live
  // reads fill in whichever account is missing.
  const isNum = (v) => typeof v === "number" && Number.isFinite(v);
  if (isNum(sc.btcBal) && isNum(sc.btcTrBal)) {
    btcBal = sc.btcBal; btcTrBal = sc.btcTrBal;
    famLoaded.add("bitcoin"); hydratedFams.add("bitcoin");
    if (sc.btcBal > 0 || sc.btcTrBal > 0) evidenceFams.add("bitcoin");
  }
  if (isNum(sc.ltcBal)) { ltcBal = sc.ltcBal; famLoaded.add("litecoin"); hydratedFams.add("litecoin"); if (sc.ltcBal > 0) evidenceFams.add("litecoin"); }
  if (isNum(sc.dogeBal)) { dogeBal = sc.dogeBal; famLoaded.add("dogecoin"); hydratedFams.add("dogecoin"); if (sc.dogeBal > 0) evidenceFams.add("dogecoin"); }
  if (isNum(sc.bchBal)) { bchBal = sc.bchBal; famLoaded.add("bitcoincash"); hydratedFams.add("bitcoincash"); if (sc.bchBal > 0) evidenceFams.add("bitcoincash"); }
  if (isNum(sc.adaBal)) { adaBal = sc.adaBal; famLoaded.add("cardano"); hydratedFams.add("cardano"); if (sc.adaBal > 0) evidenceFams.add("cardano"); }
  if (isNum(sc.zecBal)) { zecBal = sc.zecBal; famLoaded.add("zcash"); hydratedFams.add("zcash"); if (sc.zecBal > 0) evidenceFams.add("zcash"); }
  if (isNum(sc.dashBal)) { dashBal = sc.dashBal; famLoaded.add("dash"); hydratedFams.add("dash"); if (sc.dashBal > 0) evidenceFams.add("dash"); }
  cachePaint = hydratedFams.size > 0;
  if (cachePaint || evmChainState.size) paintAssets();
}

let lastCacheWrite = 0;
function persistBalanceCache() {
  if (!wallet || !liveFams.size) return;
  const now = Date.now();
  const complete = HOME_FAMILIES.every((k) => liveFams.has(k));
  // Throttle mid-load writes — EXCEPT when a family has just
  // settled with proven state (cacheWriteNeeded): its final state
  // is written at its own settle paint, so the record of it never
  // depends on a later snapshot happening to run.
  if (!complete && !cacheWriteNeeded && now - lastCacheWrite < 2000) return;
  lastCacheWrite = now;
  cacheWriteNeeded = false;
  try {
    const prev = unpackBalanceCache(localStorage.getItem(BALANCE_CACHE_KEY), wallet.address);
    const rows = { ...(prev ? prev.fams : {}) };
    // PROVENANCE GATE (the cache contract, docs/CHAINS.md): only
    // families whose live read SUCCEEDED this render are written.
    // A failed family's previous entry stands untouched (it came
    // from `prev` above) — the failure is rendered live in this
    // session but never memorialised over the last proven state.
    const take = (key, arr) => { if (liveOkFams.has(key)) rows[key] = arr; };
    take("tron", tronBalances); take("solana", solBalances); take("sui", suiBalances);
    take("stellar", stellarBalances); take("ton", tonBalances); take("near", nearBalances);
    take("algorand", algoBalances); take("tezos", tezBalances); take("hedera", hbaBalances); take("xrpl", xrpBalances); take("polkadot", dotBalances);
    take("aptos", aptosBalances); take("stacks", stacksBalances);
    delete rows.cosmos; // cosmos travels via cosmosRows in the pack format
    const scalars = { ...(prev && prev.scalars ? prev.scalars : {}) };
    // Scalars are per-ACCOUNT proven: each is written only when
    // ITS read succeeded this render. (The defect this replaces:
    // a family's failure path marked it "live" via markLoaded and
    // this copied the UNTOUCHED global — on a first-ever open,
    // the initialiser 0 — into the cache as if measured; the next
    // open painted it as fact for ~30 s. Bitcoin Cash, live
    // verification walk 2026-11-14, defect 1.)
    if (btcSegwitOk) scalars.btcBal = btcBal;
    if (btcTaprootOk) scalars.btcTrBal = btcTrBal;
    if (liveOkFams.has("litecoin")) scalars.ltcBal = ltcBal;
    if (liveOkFams.has("dogecoin")) scalars.dogeBal = dogeBal;
    if (liveOkFams.has("bitcoincash")) scalars.bchBal = bchBal;
    if (liveOkFams.has("cardano")) scalars.adaBal = adaBal;
    if (liveOkFams.has("zcash")) scalars.zecBal = zecBal;
    if (liveOkFams.has("dash")) scalars.dashBal = dashBal;
    // Phantom-balance fix (2026-11-12): only CURATED rows are
    // persisted. Scanned/custom rows are session reads — persisting
    // them let a stale scan result (a token the wallet no longer
    // holds, e.g. BTCB 0.00001 against an on-chain zero) repaint
    // next session as spendable truth in the Send/Swap sheets.
    // They now re-enter only from a fresh scan/read this session.
    const evm = liveOkFams.has("evm")
      ? { network: networkKey, rows: balances.filter(b => !b.scanned && !b.custom && !b.rifSmartWallet) }
      : (prev && prev.evm ? prev.evm : null);
    // Per-network EVM rows (§147), same provenance gate: a
    // chain's entry is written only when ITS live read succeeded
    // this render (evmChainOk); a failed or unread chain's
    // previous entry stands untouched. The active network's rows
    // travel in the evm slot above, never duplicated here.
    const evmChainsSnap = { ...(prev && prev.evmChains ? prev.evmChains : {}) };
    for (const [k, st] of evmChainState) {
      if (k === networkKey) { delete evmChainsSnap[k]; continue; }
      if (evmChainOk.has(k) && st && st.status === "ok") evmChainsSnap[k] = st.rows.filter(b => !b.rifSmartWallet);
    }
    for (const k of Object.keys(evmChainsSnap)) if (!NETWORKS[k]) delete evmChainsSnap[k];
    const cosmosRowsSnap = liveOkFams.has("cosmos") ? cosmosRows
      : (prev && prev.fams && Array.isArray(prev.fams.cosmos) ? prev.fams.cosmos : null);
    const packed = packBalanceCache(wallet.address, {
      rows, scalars,
      ...(evm ? { evmNetwork: evm.network, evmRows: evm.rows } : {}),
      ...(Object.keys(evmChainsSnap).length ? { evmChains: evmChainsSnap } : {}),
      ...(cosmosRowsSnap ? { cosmosRows: cosmosRowsSnap } : {}),
      prices,
    }, now);
    if (packed) localStorage.setItem(BALANCE_CACHE_KEY, packed);
    if (packed) gameOnBalanceSnapshot(rows, scalars, evm, cosmosRowsSnap);
  } catch { /* storage unavailable/full — the cache is an optimisation only */ }
}

async function renderMain() {
  // Snapshot the wallet for the whole render: this function awaits
  // (prices, balances) while the auto-lock / lock button can null
  // the global at any moment, and every derivation below reads
  // w.mnemonic. Without the snapshot, a lock landing mid-render
  // threw "Cannot read properties of null (reading 'mnemonic')"
  // as an unhandled rejection (live WC QA walk, 2026-11-08) — the
  // gate already owned the screen by then, so the correct move is
  // to abandon the stale render, never to dereference the lock.
  const w = wallet;
  if (!w) return;
  // Wallet-switch staleness discipline (repair batch,
  // 2026-11-15): this render takes the render sequence NOW,
  // before any family read fires, and every family handler
  // below settles through staleRender() before it may write
  // its family's globals or paint. The EVM read further down
  // has always guarded this way (wallet identity + network +
  // renderSeq); the other families' .then handlers checked
  // NOTHING, so a read fired for wallet A could land after a
  // switch and persist/paint A's rows under wallet B. A
  // handler whose render is stale — wallet locked, wallet
  // switched, or a newer render of any wallet owns the
  // screen — returns without touching anything; the current
  // render's own reads repaint every family for real.
  const myRenderSeq = ++renderSeq;
  const staleRender = () => wallet !== w || renderSeq !== myRenderSeq;
  // Defect D settle record (see the declaration up top):
  // registered NOW, in this render's synchronous prefix before
  // its first await, so a waiter starting the moment a network
  // switch returns always finds the record for the chain that
  // was switched to. Resolved at the end of the EVM section
  // below, once this render's read has settled.
  let resolveMyEvmSettle;
  const myEvmSettled = new Promise(res => { resolveMyEvmSettle = res; });
  evmSettleKey = networkKey; evmSettlePromise = myEvmSettled;
  // The name-section description (#namePreview) is painted by
  // renderNameSection() below — its only writer (QA round 3). A
  // set-only write here used to leave the previous wallet's name
  // in the description across a remove + import.
  renderAgents();
  famLoaded.clear();
  liveFams.clear();
  liveOkFams.clear();
  cacheWriteNeeded = false;
  hydratedFams.clear();
  evidenceFams.clear();
  cachePaint = false;
  // Per-network EVM state (§147) resets with the render, like
  // every family's; the cache hydration below re-seeds the
  // last-known rows, and the evidence pass after it arms the
  // pending set BEFORE any family settle can paint — so the
  // header's "Updating…" covers the chain reads from the first
  // paint, not just from when they happen to land.
  evmChainState = new Map();
  evmChainOk = new Set();
  evmChainsPending.clear();
  rifSwLive = null;
  evmChainsPassPromise = null;
  evmKnownPending = false;
  paintHeader();
  // Prices NO LONGER GATE the render (2026-11-09 load fix): this
  // function used to await getPrices() — raced against a 10 s
  // timeout — before ANY balance load fired, so opening the wallet
  // meant staring at skeletons for the whole price round trip
  // (measured: first balance request left ~3.5 s after the prices
  // that preceded it; a stalled fetch ate the full 10 s and left
  // prices = {} for the session, which also silently zeroed every
  // family's USD total and defeated the held-first ordering).
  // Prices now load in parallel and repaint values when they land;
  // amounts paint first, dollars a beat later. The cache hydrates
  // FIRST (2026-11-09 unpriced-native fix): its stored prices are
  // the floor this load merges over, so a slow or partial live load
  // can add prices but never strip the ones the last good session
  // had — cached amounts painting with their cached prices is what
  // makes the first paint truthful. On timeout the merged (cached)
  // prices stay — display-only either way; sends re-verify prices
  // independently.
  hydrateBalanceCache(w);
  // Per-network EVM reads (§147): every NON-active EVM chain
  // with on-device evidence — an ever-held or custom token
  // record, or last-known rows in the cache — joins the pending
  // set now; hydrateEvmChains works the set with bounded
  // concurrency.
  for (const k of Object.keys(NETWORKS)) {
    if (k === networkKey) continue;
    if (evmChainEvidence(k) || evmChainState.has(k)) evmChainsPending.add(k);
  }
  // Rootstock evidence (§154): a Satora swap record paying out
  // to this wallet's RIF smart wallet (a native chain-30
  // destination) means the smart wallet may hold RBTC — the
  // chain joins the pending set so its page reads the smart
  // wallet live even when nothing else marks the chain held.
  if (networkKey !== "rootstock" && hasRifClaimEvidence()) evmChainsPending.add("rootstock");
  // All-view start delay repair (2026-12-07): the per-network
  // pass fires HERE, in the render's synchronous prefix — not at
  // the end of the render, where it used to wait behind the
  // ACTIVE chain's awaited balance read (a 20 s settle race on a
  // slow link) before any other chain even STARTED loading. The
  // owner's phone report: on All, balances only appeared after
  // visiting each network — the pass now runs concurrently with
  // everything else this render fires, so the All page's chains
  // load at open like the families do.
  evmChainsPassPromise = hydrateEvmChains(w, myRenderSeq); // background: per-network reads for the All page (§147)
  // The ACTIVE chain's held/custom records are holding evidence
  // too (balance-speed round): its known-token reads gate the
  // header through evmKnownPending while they run.
  if (evmChainEvidence(networkKey)) evidenceFams.add("evm");
  const cachedPriceSnapshot = { ...prices };
  (async () => {
    try {
      const p = await Promise.race([
        getPrices(),
        new Promise((_, reject) => setTimeout(() => reject(new Error("prices timed out")), 20000)),
      ]);
      if (staleRender()) return; // locked, wallet switched, or superseded meanwhile
      prices = { ...cachedPriceSnapshot, ...p };
      paintAssets();
    } catch { /* keep last-known (cached) prices */ }
  })();
  if (wallet !== w) return;
  // Bitcoin first (all chains, one wallet)
  btcAddr = bitcoinAddress(w.mnemonic.phrase);
  // Fluid name: paint the owned/claim state, then (once per session) try
  // to adopt a registry name that already belongs to this wallet — a
  // restored wallet whose name was published earlier should SEE its name,
  // not an empty claim form that rejects the name as "already claimed".
  renderNameSection();
  adoptRegistryNameIfMine();
  // Claim durability (agent kit): finish a claim an interrupted
  // creation left unsubmitted, and surface any in-flight claim on
  // Home until it verifies live in the registry.
  resumePendingClaim();
  refreshHomeClaimBanner();
  refreshHomeBackupCard();
  paintHomeMilestoneSwaps();
  paintGameHonours();
  paintHomeIntro();
  // A failed Bitcoin load is UNKNOWN, not zero (EVM precedent): each
  // account tracks its own failure, and the family flag is the OR.
  // Flags reset at load start so a Refresh can clear them.
  btcSegwitFailed = btcTaprootFailed = false; btcLoadFailed = false;
  btcSegwitOk = btcTaprootOk = false;
  famRead("bitcoin", myRenderSeq, () => getBitcoinBalance(btcAddr)).then(b => { if (staleRender()) return; btcBal = b; btcSegwitFailed = false; btcSegwitOk = true; syncBtcLoadFailed(); markLoaded("bitcoin"); paintAssets(); }).catch(() => { if (staleRender()) return; btcSegwitFailed = true; syncBtcLoadFailed(); markLoaded("bitcoin"); paintAssets(); });
  // Taproot (BIP86) — a second Bitcoin account from the same seed
  // (Build B): its own address and balance, rolled into the BTC totals.
  btcTrAddr = bitcoinTaprootAddress(w.mnemonic.phrase);
  famRead("bitcoin", myRenderSeq, () => getBitcoinBalance(btcTrAddr)).then(b => { if (staleRender()) return; btcTrBal = b; btcTaprootFailed = false; btcTaprootOk = true; syncBtcLoadFailed(); markLoaded("bitcoin"); paintAssets(); }).catch(() => { if (staleRender()) return; btcTaprootFailed = true; syncBtcLoadFailed(); markLoaded("bitcoin"); paintAssets(); });
  // Tron next (a family like Bitcoin, not an EVM network): same key as
  // the EVM account, its own rows, painted with zero placeholders until
  // TronGrid answers.
  //
  // In-flight placeholder rule (2026-11-14, re-sweep observation
  // 2): the "0" placeholder rows below are a COLD-START shape
  // only — familyRowsHtml renders skeletons until famLoaded, so
  // they never paint. When the balance cache hydrated this
  // family, famLoaded already contains it, and overwriting the
  // cached rows with placeholders made every mid-scan repaint
  // render "0" until the live read settled — the re-sweep
  // watched a cached couldn't-load USDT·TON row regress to "0"
  // for ~18 s of scan 5. So on a hydrated render the cached
  // rows stand (they are settled last-known state; the header
  // shows "Updating…") until the live read replaces them or the
  // failure branch nulls them. Every row family below follows
  // the same guard.
  tronAddr = tronAddressFromPhrase(w.mnemonic.phrase);
  if (!hydratedFams.has("tron")) tronBalances = [{ symbol: "TRX", amount: "0", address: null, decimals: 6 },
                  ...TRON_TOKENS.map(t => ({ ...t, amount: "0" }))];
  tronLoadFailed = false;
  famReadRows("tron", myRenderSeq, () => loadFamilyRows(() => getTronAllTokens(tronAddr), () => getTronBalances(tronAddr), "tron"))
    .then(rows => {
      if (staleRender()) return;
      if (rows) tronBalances = rows;
      else {
        // BOTH the scan and the curated read failed (TronGrid 429s
        // did exactly this on sweep day): the placeholders above are
        // NOT balances. Mark the curated rows unknown (null) so they
        // render "couldn't load" under a load-failure alert — never
        // silent zeros dressed as a loaded wallet.
        tronLoadFailed = true;
        tronBalances = tronBalances.map(b => ({ ...b, amount: null }));
      }
      if (rows) markLiveOk("tron");
      markLoaded("tron"); paintAssets();
    });
  // Solana (a family like Bitcoin/Tron, not an EVM network): SLIP-0010
  // Ed25519 branch of the same seed, its own rows, painted with zero
  // placeholders until the RPC answers.
  solAddr = solanaAddressFromPhrase(w.mnemonic.phrase);
  if (!hydratedFams.has("solana")) solBalances = [{ symbol: "SOL", amount: "0", address: null, decimals: 9 },
                 ...SOLANA_TOKENS.map(t => ({ ...t, amount: "0" }))];
  famReadRows("solana", myRenderSeq, () => loadFamilyRows(() => getSolanaAllTokens(solAddr), () => getSolanaBalances(solAddr), "solana"))
    .then(rows => {
      if (staleRender()) return;
      if (rows) solBalances = rows;
      else {
        // BOTH reads failed: the balances are unknown — couldn't-
        // load rows (the EVM failure shape), on a cold start too.
        // This used to null the rows only over a cache paint, so a
        // first-ever open on a bad network showed the "0"
        // placeholders as fact (2026-11-14 silent-zero fix).
        solBalances = [{ symbol: "SOL", amount: null, address: null, decimals: 9 },
                       ...SOLANA_TOKENS.map(t => ({ ...t, amount: null }))];
      }
      if (rows) markLiveOk("solana");
      markLoaded("solana"); paintAssets();
    });
  // Sui (Phase 2b): SLIP-0010 Ed25519 branch (coin type 784) of the
  // same seed — the same derivation family as Solana, Sui's own path.
  // Also the future home of the OGO ERA Companion NFT.
  suiAddr = suiAddressFromPhrase(w.mnemonic.phrase);
  if (!hydratedFams.has("sui")) suiBalances = [{ symbol: "SUI", amount: "0", address: null, decimals: 9 },
                 ...SUI_TOKENS.map(t => ({ ...t, amount: "0" }))];
  famReadRows("sui", myRenderSeq, () => loadFamilyRows(() => getSuiAllBalances(suiAddr), () => getSuiBalances(suiAddr), "sui"))
    .then(rows => {
      if (staleRender()) return;
      if (rows) suiBalances = rows;
      else {
        // Same rule as Solana: a total read failure is unknown,
        // cold start included — never standing "0" placeholders
        // (2026-11-14 silent-zero fix).
        suiBalances = [{ symbol: "SUI", amount: null, address: null, decimals: 9 },
                       ...SUI_TOKENS.map(t => ({ ...t, amount: null }))];
      }
      if (rows) markLiveOk("sui");
      markLoaded("sui"); paintAssets();
    });
  // Stellar (Phase 3b): SLIP-0010 Ed25519 branch (coin type 148) of
  // the same seed. The single account read IS the all-asset read
  // (XLM + every trustline). An unfunded account is a state — "not
  // yet activated" — painted honestly; a failed read keeps the
  // placeholder row plus a "couldn't load" note, never a fake zero.
  stellarAddr = stellarAddressFromPhrase(w.mnemonic.phrase);
  if (!hydratedFams.has("stellar")) stellarBalances = [{ symbol: "XLM", name: "Stellar Lumens", amount: "0", address: null, assetCode: null, issuer: null, decimals: 7, verified: true }];
  stellarFunded = null; stellarLoadFailed = false;
  famRead("stellar", myRenderSeq, () => getStellarAccount(stellarAddr))
    .then(acct => { if (staleRender()) return; stellarBalances = acct.balances; stellarFunded = acct.funded; markLiveOk("stellar"); markLoaded("stellar"); paintAssets(); })
    .catch(() => {
      if (staleRender()) return;
      // A failed read is UNKNOWN, not zero (the XRPL/DOT pattern):
      // the row carries amount null and renders "couldn't load" —
      // never a $0.00 presented as a loaded balance (2026-11-14
      // silent-zero fix: this catch used to leave the "0"
      // placeholder standing as fact).
      stellarLoadFailed = true;
      stellarBalances = [{ symbol: "XLM", name: "Stellar Lumens", amount: null, address: null, assetCode: null, issuer: null, decimals: 7, verified: true }];
      markLoaded("stellar"); paintAssets();
    });
  // Phase 4 — payments-grade families: TON (SLIP-0010 coin 607,
  // Wallet V4R2), NEAR (coin 397, implicit account), Algorand (coin
  // 283), XRP Ledger (BIP44 secp256k1 coin 144), Polkadot Asset Hub
  // (Sr25519, Substrate derivation). Each follows the Stellar
  // discipline: placeholder rows, honest state notes on failure —
  // never a fake zero presented as a loaded balance.
  tonAddr = tonAddressFromPhrase(w.mnemonic.phrase);
  if (!hydratedFams.has("ton")) tonBalances = [{ symbol: "GRAM", name: "Gram", amount: "0", address: null, decimals: 9, verified: true },
                 { ...TON_USDT, amount: "0" }];
  tonState = null; tonLoadFailed = false; tonScanFailed = false;
  famRead("ton", myRenderSeq, () => getTonAccount(tonAddr))
    .then(acct => { if (staleRender()) return; tonBalances = acct.balances; tonState = acct.state; tonScanFailed = !!acct.jettonsFailed; markLiveOk("ton"); markLoaded("ton"); paintAssets(); })
    .catch(() => {
      if (staleRender()) return;
      // Failed read = unknown, not zero (2026-11-14 silent-zero fix).
      tonLoadFailed = true;
      tonBalances = [{ symbol: "GRAM", name: "Gram", amount: null, address: null, decimals: 9, verified: true },
                     { ...TON_USDT, amount: null }];
      markLoaded("ton"); paintAssets();
    });
  nearAddr = nearAddressFromPhrase(w.mnemonic.phrase);
  if (!hydratedFams.has("near")) nearBalances = [{ symbol: "NEAR", name: "NEAR", amount: "0", address: null, decimals: 24, verified: true },
                  ...NEAR_TOKENS.map(t => ({ ...t, amount: "0" }))];
  nearExists = null; nearLoadFailed = false;
  famRead("near", myRenderSeq, () => getNearAccount(nearAddr))
    .then(acct => { if (staleRender()) return; nearBalances = acct.balances; nearExists = acct.exists; familyScanFailed.near = !!acct.tokensScanFailed; markLiveOk("near"); markLoaded("near"); paintAssets(); })
    .catch(() => {
      if (staleRender()) return;
      // Failed read = unknown, not zero (2026-11-14 silent-zero fix).
      nearLoadFailed = true;
      nearBalances = [{ symbol: "NEAR", name: "NEAR", amount: null, address: null, decimals: 24, verified: true },
                      ...NEAR_TOKENS.map(t => ({ ...t, amount: null }))];
      markLoaded("near"); paintAssets();
    });
  algoAddr = algoAddressFromPhrase(w.mnemonic.phrase);
  if (!hydratedFams.has("algorand")) algoBalances = [{ symbol: "ALGO", name: "Algorand", amount: "0", address: null, decimals: 6, verified: true },
                  { ...ALGO_USDC, amount: "0" }];
  algoFunded = null; algoLoadFailed = false;
  famRead("algorand", myRenderSeq, () => getAlgorandAccount(algoAddr))
    .then(acct => { if (staleRender()) return; algoBalances = acct.balances; algoFunded = acct.funded; markLiveOk("algorand"); markLoaded("algorand"); paintAssets(); })
    .catch(() => {
      if (staleRender()) return;
      // Failed read = unknown, not zero (2026-11-14 silent-zero fix:
      // the send sheet used to present this placeholder as "0 ALGO").
      algoLoadFailed = true;
      algoBalances = [{ symbol: "ALGO", name: "Algorand", amount: null, address: null, decimals: 6, verified: true },
                      { ...ALGO_USDC, amount: null }];
      markLoaded("algorand"); paintAssets();
    });
  // Tezos (gap #16): SLIP-0010 Ed25519 branch (coin type 1729)
  // of the same seed. TzKT reads; a failed read is unknown,
  // never a dressed-up zero.
  tezAddr = tezosAddressFromPhrase(w.mnemonic.phrase);
  if (!hydratedFams.has("tezos")) tezBalances = [{ symbol: "XTZ", name: "Tezos", amount: "0", address: null, decimals: 6, verified: true },
                  { ...TEZOS_USDT, amount: "0" }];
  tezFunded = null; tezLoadFailed = false;
  famRead("tezos", myRenderSeq, () => getTezosAccount(tezAddr))
    .then(acct => { if (staleRender()) return; tezBalances = acct.balances; tezFunded = acct.funded; markLiveOk("tezos"); markLoaded("tezos"); paintAssets(); })
    .catch(() => {
      if (staleRender()) return;
      tezLoadFailed = true;
      tezBalances = [{ symbol: "XTZ", name: "Tezos", amount: null, address: null, decimals: 6, verified: true },
                      { ...TEZOS_USDT, amount: null }];
      markLoaded("tezos"); paintAssets();
    });
  // Hedera (gap #16): BIP32 secp256k1 (coin type 3030),
  // ECDSA-first — the EVM-address alias is the receive face;
  // the account is created by its first receive (the sender
  // pays the creation fee), so an uncreated account is a
  // true-zero state, not an error.
  hbaAddr = hederaAddressFromPhrase(w.mnemonic.phrase);
  if (!hydratedFams.has("hedera")) hbaBalances = [{ symbol: "HBAR", name: "Hedera", amount: "0", address: null, decimals: 8, verified: true },
                  { ...HEDERA_USDC, amount: "0" }];
  hbaExists = null; hbaLoadFailed = false;
  famRead("hedera", myRenderSeq, () => getHederaAccount(hbaAddr))
    .then(acct => { if (staleRender()) return; hbaBalances = acct.balances; hbaExists = acct.exists; markLiveOk("hedera"); markLoaded("hedera"); paintAssets(); })
    .catch(() => {
      if (staleRender()) return;
      hbaLoadFailed = true;
      hbaBalances = [{ symbol: "HBAR", name: "Hedera", amount: null, address: null, decimals: 8, verified: true },
                      { ...HEDERA_USDC, amount: null }];
      markLoaded("hedera"); paintAssets();
    });
  xrpAddr = xrplAddressFromPhrase(w.mnemonic.phrase);
  if (!hydratedFams.has("xrpl")) xrpBalances = [{ symbol: "XRP", name: "XRP", amount: "0", address: null, decimals: 6, verified: true }];
  xrpFunded = null; xrpLoadFailed = false;
  famRead("xrpl", myRenderSeq, () => getXrplAccount(xrpAddr))
    .then(acct => { if (staleRender()) return; xrpBalances = acct.balances; xrpFunded = acct.funded; markLiveOk("xrpl"); markLoaded("xrpl"); paintAssets(); })
    .catch(() => {
      if (staleRender()) return;
      // A failed read is UNKNOWN, not zero (QA F12): the row carries
      // amount null and renders "couldn't load" — never a $0.00
      // presented as a loaded balance.
      xrpLoadFailed = true;
      xrpBalances = [{ symbol: "XRP", name: "XRP", amount: null, address: null, decimals: 6, verified: true }];
      markLoaded("xrpl"); paintAssets();
    });
  // Polkadot rides the lazy SDK chunk (loading performance,
  // 2026-11-16): the module loads here, on first home render, and
  // the family resolves asynchronously so the chunk download never
  // blocks the families below. A failed chunk load lands in the
  // same honest "couldn't load" state as a failed chain read.
  if (!hydratedFams.has("polkadot")) dotBalances = [{ symbol: "DOT", name: "Polkadot", amount: "0", address: null, decimals: 10, verified: true },
                 ...DOT_TOKENS.map(t => ({ ...t, amount: "0" }))];
  dotExists = null; dotLoadFailed = false;
  (async () => {
    try { await loadPolkadotSdk(); dotAddr = dotAddressFromPhrase(w.mnemonic.phrase); }
    catch { dotAddr = null; }
    if (!dotAddr) {
      if (staleRender()) return;
      dotLoadFailed = true;
      dotBalances = [{ symbol: "DOT", name: "Polkadot", amount: null, address: null, decimals: 10, verified: true },
                     ...DOT_TOKENS.map(t => ({ ...t, amount: null }))];
      markLoaded("polkadot"); paintAssets();
      return;
    }
    famRead("polkadot", myRenderSeq, () => getDotAccount(dotAddr))
      .then(acct => { if (staleRender()) return; dotBalances = acct.balances; dotExists = acct.exists; markLiveOk("polkadot"); markLoaded("polkadot"); paintAssets(); })
      .catch(() => {
        if (staleRender()) return;
        // A failed read is UNKNOWN, not zero (QA F12, same pattern
        // as XRPL): rows carry amount null and render "couldn't
        // load" — never a $0.00 presented as a loaded balance.
        dotLoadFailed = true;
        dotBalances = [{ symbol: "DOT", name: "Polkadot", amount: null, address: null, decimals: 10, verified: true },
                       ...DOT_TOKENS.map(t => ({ ...t, amount: null }))];
        markLoaded("polkadot"); paintAssets();
      });
  })();
  // Aptos (Phase 5): SLIP-0010 Ed25519 branch (coin type 637, the
  // Petra path) of the same seed. The account read reports existence
  // honestly — an address the chain has never seen is "not yet
  // created", not a fake zero — and a failed read keeps the
  // placeholder rows plus a note.
  aptosAddr = aptosAddressFromPhrase(w.mnemonic.phrase);
  if (!hydratedFams.has("aptos")) aptosBalances = [{ symbol: "APT", name: "Aptos", amount: "0", address: null, decimals: 8, verified: true },
                   ...APTOS_TOKENS.map(t => ({ ...t, amount: "0", verified: true }))];
  aptosExists = null; aptosLoadFailed = false; aptosScanFailed = false;
  famRead("aptos", myRenderSeq, () => getAptosAccount(aptosAddr))
    .then(acct => { if (staleRender()) return; aptosBalances = acct.balances; aptosExists = acct.exists; aptosScanFailed = acct.scanFailed; markLiveOk("aptos"); markLoaded("aptos"); paintAssets(); })
    .catch(() => {
      if (staleRender()) return;
      // Failed read = unknown, not zero (2026-11-14 silent-zero fix).
      aptosLoadFailed = true;
      aptosBalances = [{ symbol: "APT", name: "Aptos", amount: null, address: null, decimals: 8, verified: true },
                       ...APTOS_TOKENS.map(t => ({ ...t, amount: null, verified: true }))];
      markLoaded("aptos"); paintAssets();
    });
  // Stacks (Bitcoin L2): BIP44 coin-5757 branch of the same seed. STX +
  // every SIP-010 balance via Hiro; pinned tokens (sBTC, USDA) verified,
  // everything else unverified (⚠) with contract-read metadata.
  stacksAddr = stacksAddressFromPhrase(w.mnemonic.phrase);
  if (!hydratedFams.has("stacks")) stacksBalances = [{ symbol: "STX", name: "Stacks", amount: "0", decimals: 6, verified: true, contract: null },
                    ...STACKS_TOKENS.map(t => ({ ...t, amount: "0", balanceRaw: "0", verified: true }))];
  stacksLoadFailed = false; stacksScanFailed = false;
  famRead("stacks", myRenderSeq, () => fetchStacksAccount(stacksAddr))
    .then(acct => {
      if (staleRender()) return;
      markLoaded("stacks");
      if (acct.scanFailed) {
        // Hiro never answered: the balances are UNKNOWN (amount
        // null rows), never the "0" placeholders dressed as fact
        // (2026-11-14 silent-zero fix — this branch used to leave
        // the placeholders standing).
        stacksScanFailed = true;
        stacksBalances = [{ symbol: "STX", name: "Stacks", amount: null, decimals: 6, verified: true, contract: null },
                          ...STACKS_TOKENS.map(t => ({ ...t, amount: null, balanceRaw: "0", verified: true }))];
        paintAssets(); return;
      }
      stacksBalances = [{ symbol: "STX", name: "Stacks", amount: stxMicroToStx(acct.stxUstx), decimals: 6, verified: true, contract: null },
                        ...acct.tokens.map(t => ({ ...t, amount: stacksRawToAmount(t.balanceRaw, t.decimals) }))];
      markLiveOk("stacks");
      paintAssets();
    })
    .catch(() => {
      if (staleRender()) return;
      stacksLoadFailed = true;
      stacksBalances = [{ symbol: "STX", name: "Stacks", amount: null, decimals: 6, verified: true, contract: null },
                        ...STACKS_TOKENS.map(t => ({ ...t, amount: null, balanceRaw: "0", verified: true }))];
      markLoaded("stacks"); paintAssets();
    });
  // Bitcoin-family altcoins (Phase 2a): same seed, own branches —
  // Litecoin (BIP84 coin 2), Dogecoin (BIP44 coin 3, legacy),
  // Bitcoin Cash (BIP44 coin 145, CashAddr).
  ltcAddr = litecoinAddress(w.mnemonic.phrase);
  famRead("litecoin", myRenderSeq, () => getLitecoinBalance(ltcAddr)).then(b => { if (staleRender()) return; ltcBal = b; ltcLoadFailed = false; markLiveOk("litecoin"); markLoaded("litecoin"); paintAssets(); }).catch(() => { if (staleRender()) return; ltcLoadFailed = true; markLoaded("litecoin"); paintAssets(); });
  dogeAddr = dogecoinAddress(w.mnemonic.phrase);
  famRead("dogecoin", myRenderSeq, () => getDogecoinBalance(dogeAddr)).then(b => { if (staleRender()) return; dogeBal = b; dogeLoadFailed = false; markLiveOk("dogecoin"); markLoaded("dogecoin"); paintAssets(); }).catch(() => { if (staleRender()) return; dogeLoadFailed = true; markLoaded("dogecoin"); paintAssets(); });
  bchAddr = bitcoinCashAddress(w.mnemonic.phrase);
  famRead("bitcoincash", myRenderSeq, () => getBitcoinCashBalance(bchAddr)).then(b => { if (staleRender()) return; bchBal = b; bchLoadFailed = false; markLiveOk("bitcoincash"); markLoaded("bitcoincash"); paintAssets(); }).catch(() => { if (staleRender()) return; bchLoadFailed = true; markLoaded("bitcoincash"); paintAssets(); });
  // Cardano (audit gap #3): CIP-1852 from the same phrase,
  // hand-rolled in core; the balance is the Koios UTxO sum.
  adaAddr = cardanoAddress(w.mnemonic.phrase);
  famRead("cardano", myRenderSeq, () => getCardanoBalance(adaAddr)).then(b => { if (staleRender()) return; adaBal = b; adaLoadFailed = false; markLiveOk("cardano"); markLoaded("cardano"); paintAssets(); }).catch(() => { if (staleRender()) return; adaLoadFailed = true; markLoaded("cardano"); paintAssets(); });
  // Zcash + Dash (audit gap #8): BIP44 coins 133 / 5 from the
  // same phrase; Zcash reads ride Blockchair's dashboard, Dash
  // reads BlockCypher with a Blockchair fallback (wallet-core).
  zecAddr = zcashAddress(w.mnemonic.phrase);
  famRead("zcash", myRenderSeq, () => getZcashBalance(zecAddr)).then(b => { if (staleRender()) return; zecBal = b; zecLoadFailed = false; markLiveOk("zcash"); markLoaded("zcash"); paintAssets(); }).catch(() => { if (staleRender()) return; zecLoadFailed = true; markLoaded("zcash"); paintAssets(); });
  dashAddr = dashAddress(w.mnemonic.phrase);
  famRead("dash", myRenderSeq, () => getDashBalance(dashAddr)).then(b => { if (staleRender()) return; dashBal = b; dashLoadFailed = false; markLiveOk("dash"); markLoaded("dash"); paintAssets(); }).catch(() => { if (staleRender()) return; dashLoadFailed = true; markLoaded("dash"); paintAssets(); });
  // Cosmos (Phase 3a): seven chains — six share one account's bytes
  // under their bech32 prefixes; Injective derives at coin type 60
  // (the Keplr path). Rows start as "unavailable"
  // (amount null) and fill in per chain as the public REST endpoints
  // answer; a chain that never answers keeps the honest null instead
  // of a fake zero (the DOGE precedent).
  cosmosAddrs = cosmosAddresses(w.mnemonic.phrase);
  // Same hydration guard as every row family (the in-flight
  // placeholder rule): on a re-open the cached Cosmos rows are
  // settled last-known state and must stand until the live read
  // replaces them. This reset used to run UNCONDITIONALLY and
  // clobbered the cache paint with null placeholders before the
  // first presented frame, so rotation-rescued chains repainted
  // as "couldn't load" although the cache held their proven
  // zeros (live verification walk 2026-11-14, observation 2).
  if (!hydratedFams.has("cosmos")) cosmosRows = COSMOS_CHAINS.map(c => ({ ...c, address: cosmosAddrs[c.key], amount: null }));
  paintAssets();
  famRead("cosmos", myRenderSeq, () => getCosmosAllBalances(w.mnemonic.phrase)).then(rows => { if (staleRender()) return; cosmosRows = rows; markLiveOk("cosmos"); markLoaded("cosmos"); paintAssets(); }).catch(() => {
    if (staleRender()) return;
    // A failed live read over a cache paint: cached Cosmos amounts
    // become "unavailable" (amount null), never final numbers.
    if (hydratedFams.has("cosmos")) cosmosRows = cosmosRows.map(r => ({ ...r, amount: null }));
    markLoaded("cosmos"); paintAssets();
  });
  // First-paint fix (2026-11-13 performance repair): when the
  // balance cache hydrated, paintAssets has ALREADY rendered the
  // last-known snapshot above — overwriting it here, in the same
  // synchronous run before the browser can present it, erased
  // the snapshot and left "Loading assets…" standing until the
  // EVM read landed. The loading line is only for a genuine
  // cold start with nothing painted yet.
  if (!cachePaint) $("assetList").innerHTML = "Loading assets…";
  // Hydration already ran at the top of renderMain (its prices are
  // the floor the live price merge builds on); the cached amounts it
  // painted stand until the live reads fired above replace them
  // family by family.
  evmLoadFailed = false;
  // myRenderSeq was taken at the TOP of this render (repair
  // batch, 2026-11-15) so the family handlers above share the
  // one sequence this EVM guard has always used.
  const evmKey = networkKey;
  const evmRead = getBalances(w, evmKey);
  // The read's rotation may outlive the settle race below and
  // reject after it — expected, and never an unhandled rejection.
  evmRead.catch(() => {});
  try {
    balances = await Promise.race([
      evmRead,
      new Promise((_, reject) => setTimeout(() => reject(new Error("balance load timed out")), 20000)),
    ]);
  } catch {
    // A failed load is UNKNOWN, not zero: the flag makes paintAssets
    // render "couldn't load" rows under a load-failure alert. (The old
    // code wrote an honest message into #assetList here — and the
    // paintAssets() call on the very next line erased it, which is
    // how the silent $0.00 shipped. The message now lives in the
    // alert, where rendering can't clobber it.)
    evmLoadFailed = true; balances = [];
    // Late adoption (2026-11-14 BSC fix): this settle used to
    // DISCARD the still-running read — in the post-release sweep
    // the BSC rotation reached a healthy endpoint (blastapi,
    // 200 ×4) seconds after the rows had settled "couldn't load",
    // and nothing ever repainted them within the scan. The read
    // keeps rotating in the background; if it lands inside this
    // scan's bounded budget (EVM_LATE_ADOPT_MS) while this render
    // is still current, its rows replace the failure state and
    // the token scan starts. Past the budget the scan is honestly
    // over — a Refresh re-reads.
    const settleAt = Date.now();
    evmRead.then((late) => {
      if (!evmLoadFailed) return;
      if (wallet !== w || networkKey !== evmKey || renderSeq !== myRenderSeq) return;
      if (Date.now() - settleAt > EVM_LATE_ADOPT_MS) return;
      balances = late;
      evmLoadFailed = false;
      markLiveOk("evm");
      markLoaded("evm");
      upsertRifSwRow();
      paintAssets();
      hydrateEvmTokens();
    }).catch(() => {});
  }
  if (!evmLoadFailed) markLiveOk("evm");
  markLoaded("evm");
  // Defect D: this render's EVM read has settled — balances
  // (or the honest failure state) now belong to evmKey, and a
  // sheet waiting on the switch may open against them.
  resolveMyEvmSettle();
  paintAssets();
  hydrateEvmTokens(); // background: custom tokens + full scan of the active chain
  hydrateRifSmartWallet(w, myRenderSeq); // background: the RIF smart wallet's own read (§154; Rootstock only, no-ops elsewhere)
  // (The per-network pass for the All page fires in the sync
  // prefix above — see the All-view start delay repair there.)
  renderHistory();
  discoverChains(); // background, non-blocking; no-ops while the cache is fresh
}

function heroTotal() {
  // A failed Bitcoin load is unknown, not $0.00: its contribution
  // stays out of the total (same discipline as the EVM family).
  // A failed scalar load is UNKNOWN, not its cached value: BTC's
  // exclusion rule applies to LTC/DOGE/BCH identically (their
  // per-family totals already null out on failure —
  // familyUsdTotals). Before this, the hero total kept counting
  // a failed altcoin's last cached value while its row said
  // "couldn't load".
  let t = (btcLoadFailed ? 0 : btcBal + btcTrBal) * (prices.BTC || 0)
    + (ltcLoadFailed ? 0 : ltcBal) * (prices.LTC || 0) + (dogeLoadFailed ? 0 : dogeBal) * (prices.DOGE || 0) + (bchLoadFailed ? 0 : bchBal) * (prices.BCH || 0)
    + (adaLoadFailed ? 0 : adaBal) * (prices.ADA || 0)
    + (zecLoadFailed ? 0 : zecBal) * (prices.ZEC || 0) + (dashLoadFailed ? 0 : dashBal) * (prices.DASH || 0);
  // Token trust (§146): a Scam-tagged token is EXCLUDED from
  // the total — its pairs quote fantasy prices, and letting
  // them inflate the hero figure would break the live-prices
  // rule in spirit. The token still shows on its row, untotalled.
  // Per-network reads (§147): the EVM contribution sums EVERY
  // read chain — the active network plus each evidence-bearing
  // chain read at open — never the active network alone. A
  // chain whose read failed is excluded as unknown (core's
  // sumEvmChainsUsd owns the rule), not silently zeroed into
  // a total labelled "Across all networks".
  const evmChainsForTotal = [{ key: networkKey, rows: balances, failed: evmLoadFailed }];
  for (const [k, st] of evmChainState) {
    if (k !== networkKey && st) evmChainsForTotal.push({ key: k, rows: st.rows, failed: st.status === "failed" });
  }
  t += sumEvmChainsUsd(evmChainsForTotal, (k, b) => {
    if (b.address && trustScamActive(k, b.address)) return null;
    const n = NETWORKS[k];
    return evmRowPriceUsd(b, prices[n.priceSym]);
  });
  for (const b of tronBalances) {
    if (b.address && trustScamActive("tron", b.address)) continue;
    const p = priceOfRow(b, prices[b.symbol]);
    if (p != null) t += Number(b.amount) * p;
  }
  for (const b of solBalances) {
    if (b.address && trustScamActive("solana", b.address)) continue;
    const p = priceOfRow(b, prices[b.symbol]);
    if (p != null) t += Number(b.amount) * p;
  }
  for (const b of suiBalances) {
    if (b.address && trustScamActive("sui", b.address)) continue;
    const p = priceOfRow(b, prices[b.symbol]);
    if (p != null) t += Number(b.amount) * p;
  }
  for (const b of stellarBalances) {
    if (b.issuer && trustScamActive("stellar", b.issuer)) continue;
    const p = priceOfRow(b, prices[b.symbol]);
    if (p != null) t += Number(b.amount) * p;
  }
  for (const b of tonBalances) {
    if (b.address && trustScamActive("ton", b.address)) continue;
    const p = priceOfRow(b, prices[b.symbol]);
    if (p != null) t += Number(b.amount) * p;
  }
  for (const b of nearBalances) {
    // wNEAR is NEAR, wrapped 1:1 — price it as NEAR.
    const p = priceOfRow(b, b.symbol === "wNEAR" ? prices.NEAR : prices[b.symbol]);
    if (p != null) t += Number(b.amount) * p;
  }
  for (const b of algoBalances) {
    const p = priceOfRow(b, prices[b.symbol]);
    if (p != null) t += Number(b.amount) * p;
  }
  for (const b of xrpBalances) {
    const p = priceOfRow(b, prices[b.symbol]);
    if (p != null) t += Number(b.amount) * p;
  }
  for (const b of dotBalances) {
    const p = priceOfRow(b, prices[b.symbol]);
    if (p != null) t += Number(b.amount) * p;
  }
  for (const b of aptosBalances) {
    if (b.address && trustScamActive("aptos", b.address)) continue;
    const p = priceOfRow(b, prices[b.symbol]);
    if (p != null) t += Number(b.amount) * p;
  }
  for (const b of stacksBalances) {
    const p = priceOfRow(b, prices[b.symbol]);
    if (p != null) t += Number(b.amount) * p;
  }
  // Injective is ONE account on two faces (gap #5, 2026-11-15):
  // when Injective EVM is the active network and its native INJ
  // row is counted above, the Cosmos row's INJ is the same
  // coins — counting both would double the user's INJ.
  const injOnEvm = injectiveCountedOnEvmSide(networkKey, balances);
  for (const r of cosmosRows) {
    if (r.amount == null) continue; // unavailable is not zero — it is unknown, and stays out of the total
    if (injOnEvm && r.key === "injective") continue; // the same INJ, already counted on its EVM face
    const p = prices[r.symbol] ?? null;
    if (p != null) t += Number(r.amount) * p;
  }
  return t;
}

// ---------- view scoping (§4.2): per-family USD totals ----------
// Reads the SAME per-family balance variables heroTotal() sums — no
// new fetching. heroTotal() stays the "all" total; scoped views read
// their slice here.
function familyUsdTotals() {
  // The sum goes through core's familyRowsTotalUsd (DOT-walk
  // repair, 2026-11-14): a family containing ANY couldn't-load
  // row (amount null) totals null — unknown, rendered "—" —
  // never a figure summed over unloaded rows. The reduce this
  // replaces coerced a null amount to 0, so Solana and Sui
  // (the two families with no load-failed flag below) showed
  // a bare "$0.00" subtotal over couldn't-load rows in the
  // verification walk, and every family had the same hole on
  // a partial failure.
  const sumRows = (rows, priceFn) => familyRowsTotalUsd(rows, (b) => priceOfRow(b, priceFn(b)));
  // Token trust (§146): a Scam-tagged row prices as null here,
  // so family subtotals exclude it exactly like the hero total.
  const sumTrustRows = (rows, fam, idOf, priceFn) => familyRowsTotalUsd(rows, (b) => { const id = idOf(b); return id && trustScamActive(fam, id) ? null : priceOfRow(b, priceFn(b)); });
  const m = {};
  // A failed Bitcoin load is unknown, not $0.00: the card total is
  // null (renders "—") and the unknown rows stay out of the total.
  // A family that has not LOADED yet this render (nor been
  // cache-hydrated — hydration marks it loaded) has no total
  // at all (incident repair I2, 2026-11-14): before this, an
  // unloaded family's initialised globals summed to a bare
  // $0.00 card subtotal over its skeleton rows, so a cold or
  // slow reopen read as "all my balances are zero" while the
  // scan was still running. Loaded-and-failed stays null via
  // the flags; loaded carries the null-row rule inside
  // sumRows (familyRowsTotalUsd).
  m.bitcoin = (btcLoadFailed || !famLoaded.has("bitcoin")) ? null : (btcBal + btcTrBal) * (prices.BTC || 0);
  // EVERY family's failed load is unknown, not $0.00 (audit
  // TS-F2): the Bitcoin/EVM rule above applies to all — a family
  // whose rows couldn't load gets a null total, which the card
  // header renders as "—". (Before this fix Tron, XRPL, BCH and
  // the Cosmos chains printed "$0.00" over "couldn't load" rows.)
  m.litecoin = (ltcLoadFailed || !famLoaded.has("litecoin")) ? null : ltcBal * (prices.LTC || 0);
  m.dogecoin = (dogeLoadFailed || !famLoaded.has("dogecoin")) ? null : dogeBal * (prices.DOGE || 0);
  m.bitcoincash = (bchLoadFailed || !famLoaded.has("bitcoincash")) ? null : bchBal * (prices.BCH || 0);
  m.cardano = (adaLoadFailed || !famLoaded.has("cardano")) ? null : adaBal * (prices.ADA || 0);
  m.zcash = (zecLoadFailed || !famLoaded.has("zcash")) ? null : zecBal * (prices.ZEC || 0);
  m.dash = (dashLoadFailed || !famLoaded.has("dash")) ? null : dashBal * (prices.DASH || 0);
  const net = NETWORKS[networkKey];
  m.evm = (evmLoadFailed || !famLoaded.has("evm")) ? null : sumTrustRows(balances, networkKey, (b) => b.address, (b) => evmRowPriceUsd(b, prices[net.priceSym]));
  m.tron = (tronLoadFailed || !famLoaded.has("tron")) ? null : sumTrustRows(tronBalances, "tron", (b) => b.address, (b) => prices[b.symbol]);
  m.solana = !famLoaded.has("solana") ? null : sumTrustRows(solBalances, "solana", (b) => b.address, (b) => prices[b.symbol]);
  m.sui = !famLoaded.has("sui") ? null : sumTrustRows(suiBalances, "sui", (b) => b.address, (b) => prices[b.symbol]);
  m.stellar = (stellarLoadFailed || !famLoaded.has("stellar")) ? null : sumTrustRows(stellarBalances, "stellar", (b) => b.issuer, (b) => prices[b.symbol]);
  m.ton = (tonLoadFailed || !famLoaded.has("ton")) ? null : sumTrustRows(tonBalances, "ton", (b) => b.address, (b) => prices[b.symbol]);
  m.near = (nearLoadFailed || !famLoaded.has("near")) ? null : sumRows(nearBalances, (b) => b.symbol === "wNEAR" ? prices.NEAR : prices[b.symbol]);
  m.algorand = (algoLoadFailed || !famLoaded.has("algorand")) ? null : sumRows(algoBalances, (b) => prices[b.symbol]);
  m.tezos = (tezLoadFailed || !famLoaded.has("tezos")) ? null : sumRows(tezBalances, (b) => prices[b.symbol]);
  m.hedera = (hbaLoadFailed || !famLoaded.has("hedera")) ? null : sumRows(hbaBalances, (b) => prices[b.symbol]);
  m.xrpl = (xrpLoadFailed || !famLoaded.has("xrpl")) ? null : sumRows(xrpBalances, (b) => prices[b.symbol]);
  m.polkadot = (dotLoadFailed || !famLoaded.has("polkadot")) ? null : sumRows(dotBalances, (b) => prices[b.symbol]);
  m.aptos = (aptosLoadFailed || !famLoaded.has("aptos")) ? null : sumTrustRows(aptosBalances, "aptos", (b) => b.address, (b) => prices[b.symbol]);
  m.stacks = (stacksLoadFailed || stacksScanFailed || !famLoaded.has("stacks")) ? null : sumRows(stacksBalances, (b) => prices[b.symbol]);
  m.lightning = lnSession ? (Number(lnSession.balance().spendableMsat || 0) / 1e11) * (prices.BTC || 0) : null;
  for (const r of cosmosRows) m[r.key] = r.amount == null ? null : Number(r.amount) * (prices[r.symbol] || 0);
  return m;
}
function scopedTotal() {
  if (viewKey === "all") return heroTotal();
  const m = familyUsdTotals();
  if (viewKey === "evm") return m.evm;
  // An unknown family total stays unknown (null) — the hero
  // renders "—" for it (DOT-walk repair). The mapping this
  // replaces turned null into 0, so a scoped view of a failed
  // family headed itself with the same fabricated $0.00 the
  // card subtotals showed.
  return m[viewKey] != null ? m[viewKey] : null;
}

/** Unpriced-holdings signal (2026-11-09 unpriced-native fix):
 *  holdings the totals CANNOT value — a nonzero balance whose
 *  price never arrived. The priced total stays the priced total.
 *  (The hero note this once drove is RETIRED by rev5 §7: prices
 *  live silently, so the sub no longer annotates unpriced
 *  holdings; the counter stays for the surfaces that still ask.)
 *  The price lookups mirror heroTotal() exactly
 *  (row priceUsd wins, EVM natives read the network symbol, wNEAR
 *  reads NEAR, Cosmos reads its symbol table); failed reads (amount
 *  null / load-failed flags) are unknown, not unpriced, and never
 *  counted. */
function unpricedHoldingGroups() {
  const net = NETWORKS[networkKey];
  return [
    [balances, (b) => evmRowPriceUsd(b, prices[net.priceSym])],
    [tronBalances, (b) => prices[b.symbol]],
    [solBalances, (b) => prices[b.symbol]],
    [suiBalances, (b) => prices[b.symbol]],
    [stellarBalances, (b) => prices[b.symbol]],
    [tonBalances, (b) => prices[b.symbol]],
    [nearBalances, (b) => b.symbol === "wNEAR" ? prices.NEAR : prices[b.symbol]],
    [algoBalances, (b) => prices[b.symbol]],
    [tezBalances, (b) => prices[b.symbol]],
    [hbaBalances, (b) => prices[b.symbol]],
    [xrpBalances, (b) => prices[b.symbol]],
    [dotBalances, (b) => prices[b.symbol]],
    [aptosBalances, (b) => prices[b.symbol]],
    [stacksBalances, (b) => prices[b.symbol]],
    [cosmosRows, (r) => prices[r.symbol]],
  ];
}
function countUnpricedInView() {
  let n = 0;
  const btcTotal = Number(btcBal) + Number(btcTrBal);
  if (!btcLoadFailed && btcTotal > 0 && prices.BTC == null) n++;
  for (const [bal, sym] of [[ltcBal, "LTC"], [dogeBal, "DOGE"], [bchBal, "BCH"], [adaBal, "ADA"], [zecBal, "ZEC"], [dashBal, "DASH"]]) {
    if (Number(bal) > 0 && prices[sym] == null) n++;
  }
  n += countUnpricedHoldings(unpricedHoldingGroups());
  return n;
}
function hasUnpricedHoldings() { return countUnpricedInView() > 0; }
function viewDisplayName() {
  if (viewKey === "all") return "All networks";
  if (viewKey === "evm") return NETWORKS[networkKey].name;
  const meta = viewMeta();
  return meta ? meta.name : viewKey;
}
/** The header address line for the current view (§4.1/§4.2):
 *  { text, copy } — copy is the full address, or null when the view
 *  has no single copyable address (Lightning). */
function viewAddress() {
  const short = (a) => { const s = String(a || ""); return s.length > 14 ? s.slice(0, 8) + "…" + s.slice(-6) : s; };
  if (viewKey === "all" || viewKey === "evm") return { text: short(wallet.address), copy: wallet.address };
  const byKey = {
    bitcoin: btcAddr, tron: tronAddr, solana: solAddr, sui: suiAddr, stellar: stellarAddr,
    ton: tonAddr, near: nearAddr, algorand: algoAddr, tezos: tezAddr, hedera: hbaAddr, xrpl: xrpAddr, polkadot: dotAddr,
    aptos: aptosAddr, stacks: stacksAddr, litecoin: ltcAddr, dogecoin: dogeAddr, bitcoincash: bchAddr, cardano: adaAddr, zcash: zecAddr, dash: dashAddr,
  };
  if (viewKey === "lightning") return { text: "Your own Lightning node", copy: null };
  const a = isCosmosView() ? cosmosAddrs[viewKey] : byKey[viewKey];
  return a ? { text: short(a), copy: a } : { text: "", copy: null };
}
/** Couldn't-load signal for the hero (2026-11-14 header-honesty
 *  fix; the All-view branch is evidence-scoped since §157/D8 —
 *  see allViewUnloaded below): true when any family IN THE
 *  CURRENT VIEW sits in its
 *  couldn't-load state, so the header total — which can only sum
 *  the rows that loaded — is annotated instead of posing as the
 *  whole story (the sweep caught a bare "$0.00 · Across all
 *  networks" over 22 failed rows). Mirrors the unpriced-holdings
 *  annotation's view scoping. Cosmos rows start null before their
 *  first read settles, so the family only counts once loaded.
 *  Partial-failure extension (2026-11-14, re-sweep defect 1):
 *  the signal is per ROW, not only per family — a single token
 *  row at amount null inside an otherwise loaded family (the
 *  re-sweep's case: native TON loaded, the USDT jetton row
 *  nulled on a 429, settled header unannotated) also counts, in
 *  every row family's flag, its row array, and TON's scan flag:
 *  the total silently excludes that row's unknown balance, so
 *  the footnote owes the user the same warning. */
/** The All view's couldn't-load signal (§157/D8): the hero line
 *  annotates the total only for failures where holdings are at
 *  stake — the same evidence rule the All list itself applies
 *  (familyHeldEvidence and its scalar/cosmos equivalents). A
 *  bare failed read on a chain with no held evidence no longer
 *  raises the line: against a settled picture it is empty-chain
 *  noise, and the line must not claim it (the owner's total sat
 *  annotated over Algorand/Aptos/Zcash failures on chains he
 *  holds nothing on). One exception keeps the 2026-11-14
 *  header-honesty fix intact: a cold start where no live read
 *  anywhere has succeeded and no evidence exists — nothing is
 *  known at all, so any failure keeps the annotation (a bare
 *  $0.00 must never pose as the whole story over a wholly
 *  unread wallet). Scoped (per-chain) views keep their own
 *  per-family signal in balancesUnloadedInView, unchanged. */
function allViewUnloaded() {
  const pos = (rows) => Array.isArray(rows) && rows.some(b => b && Number(b.amount) > 0);
  const nul = (rows) => Array.isArray(rows) && rows.some(b => b && b.amount == null);
  let evid = false, raw = false;
  const fam = (flag, rows, key) => {
    if (!(flag || nul(rows))) return;
    raw = true;
    if (evidenceFams.has(key) || pos(rows)) evid = true;
  };
  // Active EVM chain: its failure shape is all-null rows. The
  // list stamps the active chain's items with held evidence BY
  // DEFINITION (§159, familyHeldEvidence: the active network is
  // always reportable — its read is running on this very
  // paint), so whenever its read fails or a row nulls, its
  // couldn't-load rows ARE constituents of the combined list
  // and the header must say so (§160, 2026-11-30: build-9
  // observation, build-10 confirmed FAIL — a fresh wallet on a
  // bad connection rendered five failed BNB Chain rows under a
  // bare "Across all networks", because this branch demanded
  // record/cache evidence the list never asks the active chain
  // for, and the cold-start fallback below dies the moment any
  // unrelated family's read lands).
  if (evmLoadFailed || nul(balances)) { raw = true; evid = true; }
  // Per-network EVM reads (§147).
  for (const [k, st] of evmChainState) {
    if (!st) continue;
    const ev = evmChainEvidence(k) || (k === "rootstock" && hasRifClaimEvidence());
    if (st.status === "failed") { raw = true; if (ev) evid = true; }
    else if (nul(st.rows)) { raw = true; if (ev || pos(st.rows)) evid = true; }
  }
  if (btcLoadFailed) { raw = true; if (evidenceFams.has("bitcoin") || (Number(btcBal) + Number(btcTrBal)) > 0) evid = true; }
  const scalar = (flag, bal, key) => { if (flag) { raw = true; if (evidenceFams.has(key) || Number(bal) > 0) evid = true; } };
  scalar(ltcLoadFailed, ltcBal, "litecoin"); scalar(dogeLoadFailed, dogeBal, "dogecoin");
  scalar(bchLoadFailed, bchBal, "bitcoincash"); scalar(adaLoadFailed, adaBal, "cardano");
  scalar(zecLoadFailed, zecBal, "zcash"); scalar(dashLoadFailed, dashBal, "dash");
  fam(tronLoadFailed, tronBalances, "tron");
  fam(stellarLoadFailed, stellarBalances, "stellar");
  fam(tonLoadFailed || tonScanFailed, tonBalances, "ton");
  fam(nearLoadFailed, nearBalances, "near");
  fam(algoLoadFailed, algoBalances, "algorand");
  fam(tezLoadFailed, tezBalances, "tezos");
  fam(hbaLoadFailed, hbaBalances, "hedera");
  fam(xrpLoadFailed, xrpBalances, "xrpl");
  fam(dotLoadFailed, dotBalances, "polkadot");
  fam(aptosLoadFailed, aptosBalances, "aptos");
  fam(stacksLoadFailed || stacksScanFailed, stacksBalances, "stacks");
  fam(false, solBalances, "solana");
  fam(false, suiBalances, "sui");
  if (famLoaded.has("cosmos") && cosmosRows.some(r => r.amount == null)) {
    raw = true;
    if (cosmosRows.some(r => r.amount == null && evidenceFams.has(r.key))) evid = true;
  }
  if (evid) return true;
  return raw && evidenceFams.size === 0 && liveOkFams.size === 0 && evmChainOk.size === 0;
}
function balancesUnloadedInView() {
  const rowNull = (rows) => Array.isArray(rows) && rows.some(b => b && b.amount == null);
  const cosmosChainFailed = (key) => famLoaded.has("cosmos") && cosmosRows.some(r => r.key === key && r.amount == null);
  if (viewKey === "all") return allViewUnloaded();
  switch (viewKey) {
    case "evm": return evmLoadFailed || rowNull(balances);
    case "bitcoin": return btcLoadFailed;
    case "litecoin": return ltcLoadFailed;
    case "dogecoin": return dogeLoadFailed;
    case "bitcoincash": return bchLoadFailed;
    case "cardano": return adaLoadFailed;
    case "zcash": return zecLoadFailed;
    case "dash": return dashLoadFailed;
    case "tron": return tronLoadFailed || rowNull(tronBalances);
    case "stellar": return stellarLoadFailed || rowNull(stellarBalances);
    case "ton": return tonLoadFailed || tonScanFailed || rowNull(tonBalances);
    case "near": return nearLoadFailed || rowNull(nearBalances);
    case "algorand": return algoLoadFailed || rowNull(algoBalances);
    case "tezos": return tezLoadFailed || rowNull(tezBalances);
    case "hedera": return hbaLoadFailed || rowNull(hbaBalances);
    case "xrpl": return xrpLoadFailed || rowNull(xrpBalances);
    case "polkadot": return dotLoadFailed || rowNull(dotBalances);
    case "aptos": return aptosLoadFailed || rowNull(aptosBalances);
    case "stacks": return stacksLoadFailed || stacksScanFailed || rowNull(stacksBalances);
    case "solana": return rowNull(solBalances);
    case "sui": return rowNull(suiBalances);
    default: return cosmosChainFailed(viewKey);
  }
}

/** Header (§4.1) + hero (§4.3) + pill (§4.2) for the current view. */
function paintHeader() {
  if (!wallet) return;
  const pill = $("netBtn");
  if (pill) pill.innerHTML = `${esc(viewDisplayName())} <svg class="ic ic-sm"><use href="#i-chev-d"/></svg>`;
  const totalEl = $("totalUsd");
  if (totalEl) {
    const st = scopedTotal();
    const t = st == null ? "—" : usd(st);
    if (totalEl.textContent !== t) { // Part 5: hero number cross-fades on change
      totalEl.textContent = t;
      totalEl.classList.remove("herofade"); void totalEl.offsetWidth; totalEl.classList.add("herofade");
    }
  }
  const sub = $("totalSub");
  if (sub) {
    // While a cache paint is still waiting on live reads, say so —
    // the numbers on screen are last-known, not final.
    // "Updating…" covers BOTH paints (incident repair I2,
    // 2026-11-14): a cache paint waiting on live reads (the
    // original case) AND a cold start with no cache at all —
    // before this, a cold reopen showed a bare hero figure
    // with no disclosure while every family was still
    // loading, which reads as "all my balances are zero".
    // Balance-speed round (2026-11-17): the gate is EVIDENCE,
    // not the whole family list (core's pendingGateScopes).
    // The all-or-nothing form held the flag on the slowest
    // family alive — Zcash behind Blockchair, Polkadot's 30 s
    // connect — long after everything the user actually holds
    // had settled, training the eye to ignore the flag. Now:
    // a scope with holding evidence (prior balances, held/
    // custom records, a §147 chain read) holds the flag until
    // its LIVE read settles — settled-as-failed included, the
    // couldn't-load note below then speaks for it — and zero-
    // evidence scopes settle in the background. A cold start
    // (no evidence anywhere) still gates on every family:
    // nothing is known, so nothing may present as final.
    const gateScopes = pendingGateScopes(evidenceFams, HOME_FAMILIES, evmChainsPending.size > 0);
    const updating = gateScopes.some((k) => !liveFams.has(k))
      // The active chain's known-token reads (custom + quick
      // read) are visible-list reads: held records still
      // unread keep the flag up (§148).
      || evmKnownPending
      // Per-network EVM reads (§147): an evidence-bearing EVM
      // chain whose read has not settled is part of the promised
      // total — the header stays "Updating…" until it lands, so
      // a partial sum never presents as the finished figure.
      || evmChainsPending.size > 0;
    sub.textContent = (viewKey === "all" ? "Across all networks" : `${viewDisplayName()} only`)
      + (balancesUnloadedInView() ? " + some balances couldn't load" : "")
      + (updating ? " · Updating…" : "");
  }
  const va = viewAddress();
  const addrEl = $("addrText");
  if (addrEl) {
    addrEl.innerHTML = va.text ? `${esc(va.text)} <svg class="ic ic-sm"><use href="#i-copy"/></svg>` : "";
    addrEl.onclick = va.copy ? () => { copyText(va.copy, addrEl); toast("Copied"); } : null;
  }
  const nameEl = $("welcomeText");
  if (nameEl) {
    const n = localStorage.getItem("fluid_name");
    nameEl.onclick = n ? () => { copyText(n + "." + FLUID_DOMAIN, nameEl); toast("Copied"); } : null;
  }
}

// ---------- universal tokens: asset-list presentation ----------
// Every HELD token renders as a normal row in the main list,
// sorted by USD value (§155, 2026-11-18): priced or not,
// verified or not — the "Other tokens" bucket is abolished by
// the owner's direct order. A held token no source can price
// keeps its own named row with a blank fiat area. Token-derived
// strings are escaped (see esc): a token's name is
// attacker-controlled data.
// ---------- token trust tags (§146, 2026-11-17) ----------
// Verdicts live in wallet-core (proof-grade evidence standard,
// per-chain+contract cache); this layer only renders them and
// keeps them fresh. Refresh is fire-and-forget AFTER balances
// paint — tagging never delays the 1–2 s balance standard —
// and a verdict change repaints once (the signature guard
// stops any loop: a settled batch reproduces its signature).
let trustSig = "";
let trustRefreshTimer = null;
let trustRefreshRunning = false;
/** The trust identity of one balance row, or null when the
 *  row has no verdict surface (native assets, scalar coins,
 *  families without a token id on the row). */
function rowTrustId(famKey, b) {
  if (!b) return null;
  if (famKey === "evm") return b.address ? { chainKey: evmRowCtxKey || networkKey, tokenId: b.address } : null;
  if (famKey === "stellar") return b.issuer ? { chainKey: "stellar", tokenId: b.issuer } : null;
  if (["solana", "sui", "ton", "tron", "aptos", "near", "polkadot"].includes(famKey)) return b.address ? { chainKey: famKey, tokenId: b.address } : null;
  return null;
}
function trustChipHtml(chainKey, tokenId) {
  const v = resolveTokenTrustSync(chainKey, tokenId);
  if (!v || v.source === "native") return "";
  if (v.verdict === "scam") return ` <span class="tchip scam">Scam</span>`;
  if (v.verdict === "verified") return ` <span class="tchip verified">Verified</span>`;
  return "";
}
function trustScamActive(chainKey, tokenId) {
  if (tokenId == null) return false;
  const v = resolveTokenTrustSync(chainKey, tokenId);
  return !!v && v.verdict === "scam";
}
function heldTrustEntries() {
  const out = [];
  const push = (chainKey, id, amount) => { if (id && Number(amount) > 0) out.push({ chainKey, tokenId: id }); };
  for (const b of balances) push(networkKey, b.address, b.amount);
  for (const [k, st] of evmChainState) if (st && st.rows) for (const b of st.rows) push(k, b.address, b.amount);
  for (const b of solBalances) push("solana", b.address, b.amount);
  for (const b of suiBalances) push("sui", b.address, b.amount);
  for (const b of tonBalances) push("ton", b.address, b.amount);
  for (const b of stellarBalances) push("stellar", b.issuer, b.amount);
  for (const b of tronBalances) push("tron", b.address, b.amount);
  for (const b of aptosBalances) push("aptos", b.address, b.amount);
  return out;
}
function scheduleTrustRefresh() {
  if (trustRefreshTimer || trustRefreshRunning) return;
  trustRefreshTimer = setTimeout(async () => {
    trustRefreshTimer = null;
    const entries = heldTrustEntries();
    if (!entries.length) return;
    trustRefreshRunning = true;
    try {
      const map = await fetchTokenTrustBatch(entries);
      const sig = [...map.entries()].map(([k, v]) => k + "=" + (v ? v.verdict + "/" + (v.source || "") : "null")).sort().join(";");
      if (sig !== trustSig) { trustSig = sig; paintAssets(); }
    } catch { /* tagging fails open — balances never depend on it */ }
    trustRefreshRunning = false;
  }, 350);
}

function tokenRowHtml(b, v, sub, dataAttr, famKey) {
  // §4.5 anatomy: logo | name (+ UNVERIFIED chip) / "SYMBOL · Network"
  // (ONE network mention — the standard moves to the asset sheet) |
  // amount / USD, tabular, right-aligned.
  const title = b.name && b.name !== b.symbol ? b.name : b.symbol;
  const chip = b.verified === false ? ` <span class="vchip">UNVERIFIED</span>` : "";
  // Token trust (§146): the Verified / Scam badge rides the
  // name line — the one annotation class the design carries
  // besides UNVERIFIED. A Scam-tagged token shows NO fiat
  // figure (its pairs quote fantasy prices) — the amount
  // alone, exactly the unpriced treatment — and heroTotal /
  // familyUsdTotals exclude it from every total.
  const tid = rowTrustId(famKey, b);
  const tchip = tid ? trustChipHtml(tid.chainKey, tid.tokenId) : "";
  const scamRow = tid ? trustScamActive(tid.chainKey, tid.tokenId) : false;
  if (scamRow) v = null;
  // amount null = the read failed: the balance is unknown, and the
  // row says so instead of dressing a placeholder zero as fact.
  // Prices live SILENTLY (spec rev5 §7): a held amount with no
  // price shows the amount alone — no "price unavailable" text,
  // no $0.00 where a value could be read into it. A true zero
  // (reachable only outside the held-only home lists, e.g. inside
  // a send sheet) keeps its $0.00: 0 is worth $0.00 at any price.
  const amt = b.amount == null
    ? `<b>—</b><small>couldn't load</small>`
    : (v != null ? `<b>${fmt(b.amount)}</b><small>${usd(v)}</small>`
        : (Number(b.amount) > 0 ? `<b>${fmt(b.amount)}</b><small></small>`
            : `<b>${fmt(b.amount)}</b><small>${usd(0)}</small>`));
  // Contract/mint/coin-type chip (item F addendum, 2026-11-12):
  // every token row carries its on-chain identifier, tap-to-copy —
  // the tap copies and does NOT trigger the row's own tap (detail
  // view), wired with stopPropagation in paintAssets. Native rows
  // have no address and show nothing here — never a fake contract.
  const addrLine = b.address && ["evm", "solana", "sui", "tron"].includes(famKey)
    ? `<br><small class="addrchip" data-copyaddr="${esc(b.address)}" title="Copy address">${esc(shortAddr(b.address))} ⧉</small>` : "";
  return `<div class="row"${dataAttr ? " " + dataAttr : ""}>
      <span class="logowrap">${tokenLogoHtml(b, famKey)}${badgeHtml(b, famKey)}</span>
      <span class="grow"><b class="rname">${esc(title)}${chip}${tchip}</b><small>${esc(b.symbol)} · ${esc(sub)}</small>${addrLine}</span>
      <span class="amt">${amt}</span></div>`;
}
// ---------- zero-balance collapse + skeletons (§4.5/§4.13) ----------
function isNativeRow(famKey, b) {
  if (famKey === "stacks") return !b.contract;
  return !b.address && !b.lpShare;
}
function isCuratedStableEvm(b) {
  return (b.symbol === "USDC" || b.symbol === "USDT") && b.verified !== false && !b.custom;
}
/* The collapsed zero-balances group is RETIRED (home
 * restructure, spec rev5 §3, Ethuram 2026-11-17 ~00:58 WAT):
 * zero-balance tokens render NOWHERE on Home/Assets — not as
 * rows, not under a group. Unheld assets live in Explore and in
 * search results only. familyRowsHtml below is held-only by
 * construction now; there is no mode that brings zeros back. */
function skeletonRowsHtml(n = 3) {
  return Array.from({ length: n }, () => `<div class="skelrow"><span class="skel skelc"></span><span class="skelbars"><span class="skel skelb1"></span><span class="skel skelb2"></span></span></div>`).join("");
}
/** One family's list body: skeleton while loading; otherwise the
 *  HELD rows only (spec rev5 §3) — a row renders iff its amount
 *  is a real number > 0, or null (a failed read: the balance is
 *  unknown, and the row stays as "couldn't load" rather than
 *  vanishing or posing as zero). Zero-balance rows are dropped
 *  here, at the single choke point every home list flows
 *  through — natives and curated stables included, no exceptions
 *  on this surface. Every held row is a main-list row (§155):
 *  unverified or unpriced held tokens render exactly like the
 *  rest, annotations riding the row itself. */
function familyRowsHtml(famKey, rowsArr, priceOf, renderItem) {
  return familyRowItems(famKey, rowsArr, priceOf, renderItem).html;
}
/** The same pass, also returning the flat held ITEMS (spec rev5
 * §2): the All page's cross-chain list is built from these — one
 * item per held row across every family, each carrying its
 * pre-rendered row html plus the fields core's flattenHeldRows
 * orders by (amount, valueUsd, symbol). Chain page and All page
 * render the same items — no grouping anywhere (§155). */
function familyRowItems(famKey, rowsArr, priceOf, renderItem, opts) {
  if (!famLoaded.has(famKey)) return { items: [], html: skeletonRowsHtml() };
  return familyRowItemsNow(famKey, rowsArr, priceOf, renderItem, opts);
}
/** Held evidence for a family's couldn't-load rows in the All
 *  view (§157/D8): true when this device has reason to believe
 *  the family/chain holds something — a positive row in this
 *  very read (a null sibling is then a discovered holding whose
 *  own read failed), a previously known balance in the cache
 *  (evidenceFams), an ever-held/custom token record on the
 *  chain, or Rootstock's Satora claim record (§154). The All
 *  view shows a couldn't-load row ONLY under evidence; the
 *  chain pages render their rows regardless (their §147/§148
 *  treatment is untouched — this flag feeds core's
 *  flattenHeldRows filter, nothing else). */
function familyHeldEvidence(famKey, rowsArr) {
  if (Array.isArray(rowsArr) && rowsArr.some(b => b && Number(b.amount) > 0)) return true;
  if (famKey === "evm") {
    const k = evmRowCtxKey || networkKey;
    // §159: the ACTIVE network is always reportable — its read
    // is running on this very paint, so its rows carry evidence
    // by definition; held/custom TOKEN records are not the gate
    // (a native-only chain like Ethereum mainnet has none, and
    // its failed read rendered nowhere — build-6/7 walks).
    if (k === networkKey) return true;
    return evmChainEvidence(k)
      || (k === "rootstock" && hasRifClaimEvidence());
  }
  return evidenceFams.has(famKey);
}
/** familyRowItems without the family-loaded gate: for row sets
 *  whose loaded state is their own fact, not the family's — the
 *  per-network EVM reads (§147), whose per-chain state IS the
 *  settle record. */
function familyRowItemsNow(famKey, rowsArr, priceOf, renderItem, opts) {
  // §159: the pinned native zero — a caller (the ACTIVE EVM
  // group only) may keep the chain's native row at a proven
  // true zero; the item is stamped pinZero so core's All
  // flatten keeps it. The current network's gas coin renders
  // as a value, a true zero, or a couldn't-load — never as
  // an absence (build-6/7: ETH · Ethereum rendered nowhere).
  const isPinnedZero = (b) => !!(opts && opts.keepNativeZero) && !b.rifSmartWallet && isNativeRow(famKey, b) && b.amount != null && Number(b.amount) === 0;
  const visible = rowsArr.filter(b => b && (b.amount == null || Number(b.amount) > 0 || isPinnedZero(b)));
  const sp = splitRows(visible, priceOf, (b) => isNativeRow(famKey, b),
    (b) => { const tid = rowTrustId(famKey, b); return tid ? trustScamActive(tid.chainKey, tid.tokenId) : false; });
  // Items carry a RENDER closure, not finished html: the chain
  // badge belongs on All-page rows only, so each surface renders
  // its items under its own badge context (badgeAllCtx).
  const famEvidence = familyHeldEvidence(famKey, rowsArr);
  const mk = ({ b, v }) => ({ b, famKey, amount: b.amount, valueUsd: v, symbol: b.symbol, evidence: famEvidence || Number(b.amount) > 0, ...(isPinnedZero(b) ? { pinZero: true } : {}), render: () => renderItem({ b, v }) });
  const items = sp.main.map(mk);
  const html = items.map(x => x.render()).join("");
  return { items, html };
}
// Load/scan problems surface as a small alert in the group header
// (§4.5) — the message + Retry live in a sheet, never as list prose.
function familyAlertMap() {
  const m = {};
  if (tronLoadFailed) m.tron = "Main Tron balances couldn't be loaded right now.";
  else if (familyScanFailed.tron) m.tron = "Full token scan unavailable — showing main Tron tokens only.";
  if (ltcLoadFailed) m.litecoin = "Litecoin balances couldn't be loaded right now.";
  if (dogeLoadFailed) m.dogecoin = "Dogecoin balances couldn't be loaded right now.";
  if (bchLoadFailed) m.bitcoincash = "Bitcoin Cash balances couldn't be loaded right now.";
  if (adaLoadFailed) m.cardano = "Cardano balances couldn't be loaded right now.";
  if (zecLoadFailed) m.zcash = "Zcash balances couldn't be loaded right now.";
  if (dashLoadFailed) m.dash = "Dash balances couldn't be loaded right now.";
  if (btcLoadFailed) m.bitcoin = "Bitcoin balances couldn't be loaded right now.";
  if (familyScanFailed.solana) m.solana = "Full token scan isn't available from the free public Solana endpoints right now — showing main Solana tokens only. Your main tokens above are up to date; the full scan needs an endpoint that serves indexed token lookups, which the free ones currently refuse.";
  if (familyScanFailed.sui) m.sui = "Full token scan unavailable — showing main Sui tokens only.";
  if (stellarLoadFailed) m.stellar = "Stellar balances couldn't be loaded right now.";
  if (tonLoadFailed) m.ton = "TON balances couldn't be loaded right now.";
  else if (tonScanFailed) m.ton = "Full jetton scan unavailable — showing the native TON balance only; jetton balances couldn't load.";
  if (nearLoadFailed) m.near = "NEAR balances couldn't be loaded right now.";
  else if (familyScanFailed.near) m.near = "Full token scan unavailable — showing main NEAR tokens only.";
  if (algoLoadFailed) m.algorand = "Algorand balances couldn't be loaded right now.";
  if (tezLoadFailed) m.tezos = "Tezos balances couldn't be loaded right now.";
  if (hbaLoadFailed) m.hedera = "Hedera balances couldn't be loaded right now.";
  if (xrpLoadFailed) m.xrpl = "XRP Ledger balances couldn't be loaded right now.";
  if (dotLoadFailed) m.polkadot = "Polkadot Asset Hub balances couldn't be loaded right now.";
  if (aptosLoadFailed) m.aptos = "Aptos balances couldn't be loaded right now.";
  else if (aptosScanFailed) m.aptos = "Full token scan unavailable — showing main Aptos tokens only.";
  if (stacksLoadFailed || stacksScanFailed) m.stacks = "Stacks balances couldn't be loaded right now.";
  if (evmLoadFailed) m.evm = `${NETWORKS[networkKey].name} balances couldn't be loaded right now.`;
  else if (evmScanState.key === networkKey && evmScanState.status === "limited")
    m.evm = `Token scan is limited on ${NETWORKS[networkKey].name} — showing known tokens; a held token outside the known lists may still be missing. Any token can be added by contract address.`;
  else if (evmScanState.key === networkKey && evmScanState.status === "failed")
    m.evm = "Token scan unavailable right now — showing known tokens.";
  // Per-network EVM reads (§147): a failed non-active chain gets
  // its own alert under its "evm:<key>" scope, like any family.
  for (const [k, st] of evmChainState) if (st && st.status === "failed") m["evm:" + k] = `${NETWORKS[k].name} balances couldn't be loaded right now.`;
  if (famLoaded.has("cosmos") && cosmosRows.some(r => r.amount == null))
    m.cosmos = "Some Cosmos chains didn't answer just now — those balances couldn't load. Receiving still works on every chain.";
  return m;
}
function openFamilyAlert(key) {
  const text = familyAlertMap()[key];
  if (!text) return;
  const meta = RECEIVE_NETWORKS.find(x => x.id === key);
  const title = key === "evm" ? NETWORKS[networkKey].name : key === "cosmos" ? "Cosmos"
    : key.startsWith("evm:") && NETWORKS[key.slice(4)] ? NETWORKS[key.slice(4)].name : (meta ? meta.name : key);
  openSheet(`<h3>${esc(title)}</h3>
    <p class="tag" id="famAlertText">${esc(text)}</p>
    <button class="btn" id="famRetry">Retry</button>`);
  $("famRetry").onclick = () => retryFamily(key, title);
}
/** Retry that VISIBLY re-runs and reports its outcome (QA F12/F13):
 *  the button spins in place; success closes the sheet with a
 *  confirmation toast and the refreshed list behind it; failure
 *  restates the problem in the sheet and re-arms the button. The
 *  old behaviour — close silently and reload everything — told the
 *  user nothing about whether the retry did anything. XRPL and the
 *  Solana scan re-run their own reads deterministically; other
 *  families reload fully and are judged by whether their alert
 *  clears. */
async function retryFamily(key, title) {
  const btn = $("famRetry");
  if (!btn || btn.disabled) return;
  // Same wallet-switch discipline as renderMain's handlers
  // (repair batch, 2026-11-15): a retry that settles after a
  // lock or switch must not write its rows under the new
  // wallet — it simply stops.
  const w0 = wallet;
  btn.disabled = true;
  btn.innerHTML = `<span class="spinner"></span>Retrying…`;
  const fail = (what, note) => {
    btn.disabled = false;
    btn.textContent = "Retry";
    const t = $("famAlertText");
    if (t) t.textContent = note || `${what} still couldn't be loaded right now — check your connection and try again.`;
  };
  const done = (what) => { closeSheet(); toast(what); };
  try {
    if (key === "xrpl") {
      try {
        const acct = await getXrplAccount(xrpAddr);
        if (wallet !== w0) return;
        xrpBalances = acct.balances; xrpFunded = acct.funded; xrpLoadFailed = false;
        paintAssets();
        return done("XRP Ledger balances updated");
      } catch { return fail("XRP Ledger balances"); }
    }
    if (key === "solana") {
      familyScanFailed.solana = false;
      const rows = await loadFamilyRows(() => getSolanaAllTokens(solAddr), () => getSolanaBalances(solAddr), "solana");
      if (wallet !== w0) return;
      if (rows) solBalances = rows;
      paintAssets();
      if (!familyScanFailed.solana) return done("Solana token scan updated");
      // Not a connection problem: the free public Solana endpoints
      // refuse the indexed lookups a full scan needs. Say that,
      // plainly — the retry above really did re-run the scan.
      return fail("The full Solana token scan",
        "The full Solana token scan still isn't available — the free public Solana endpoints aren't serving full scans right now. Your main Solana tokens above are up to date.");
    }
    await renderMain();
    await new Promise(r => setTimeout(r, 2500));
    if (!familyAlertMap()[key]) return done(`${title} balances updated`);
    return fail(`${title} balances`);
  } catch { return fail(`${title} balances`); }
}
function splitRows(rows, symPriceOf, isNative = () => false, valueNullOf = null) {
  // The ordering rule lives in wallet-core (splitHomeRows) so it
  // is unit-testable: EVERY held row is a main row (§155 — the
  // "Other tokens" bucket is abolished); the split only orders.
  // valueNullOf (§156): a row whose USD value must not rank it —
  // an active §146 scam verdict displays no fiat figure and is
  // excluded from every total, so it sorts with the unpriced
  // group (§156 tier 1) instead of by its fantasy price. The
  // totals' own scam exclusion is separate and unchanged.
  return splitHomeRows(rows, (b) => (valueNullOf && valueNullOf(b)) ? null : rowUsdValue(b, symPriceOf(b)), isNative);
}

/** Amount cell for the scalar-balance families (LTC/DOGE/BCH):
 *  a failed read renders the same "couldn't load" state as a null
 *  token row (tokenRowHtml) — the balance is unknown, never a
 *  dressed-up zero. */
/** One scalar-family row (LTC/DOGE/BCH/ADA/ZEC/DASH — a single
 *  coin per chain), shared by the chain page and the All page's
 *  flat list so the two can never drift (home restructure). */
function scalarRowHtml({ attr, sym, name, sub, failed, bal, price, famKey }) {
  return `<div class="row" ${attr}>
      <span class="logowrap">${tokenLogoHtml({ symbol: sym }, famKey)}${badgeHtml({ symbol: sym }, famKey)}</span>
      <span class="grow"><b class="rname">${name}</b><small>${sym} · ${sub}</small></span>
      <span class="amt">${scalarAmtHtml(failed, bal, price)}</span></div>`;
}
function scalarAmtHtml(failed, bal, price) {
  if (failed) return `<b>—</b><small>couldn't load</small>`;
  // Prices live silently (spec rev5 §7): a held scalar coin with
  // no price shows its amount alone — never a $0.00 under a real
  // balance (the old `price || 0` printed exactly that). A true
  // zero keeps its $0.00: that one is a fact, not a missing price.
  if (price == null && Number(bal) > 0) return `<b>${fmt(bal, 8)}</b><small></small>`;
  return `<b>${fmt(bal, 8)}</b><small>${usd(bal * (price || 0))}</small>`;
}

function paintAssets() {
  rowRefs.clear(); rowRefSeq = 0; // rendered-row registry: this paint's renders re-register (see rowRefFor)
  badgeAllCtx = false; // group html is chain-page html: no All-page chain badges
  paintHeader();
  const net = NETWORKS[networkKey];
  // Chain-badge census (§4.5): symbols living on more than one network.
  {
    const symNets = new Map();
    const noteSym = (sym, where) => { if (!sym) return; if (!symNets.has(sym)) symNets.set(sym, new Set()); symNets.get(sym).add(where); };
    for (const b of balances) noteSym(b.symbol, "evm:" + networkKey);
    for (const [k, st] of evmChainState) if (st && st.rows) for (const b of st.rows) noteSym(b.symbol, "evm:" + k);
    for (const b of tronBalances) noteSym(b.symbol, "tron");
    for (const b of solBalances) noteSym(b.symbol, "solana");
    for (const b of suiBalances) noteSym(b.symbol, "sui");
    for (const b of stellarBalances) noteSym(b.symbol, "stellar");
    for (const b of tonBalances) noteSym(b.symbol, "ton");
    for (const b of nearBalances) noteSym(b.symbol, "near");
    for (const b of algoBalances) noteSym(b.symbol, "algorand");
    for (const b of tezBalances) noteSym(b.symbol, "tezos");
    for (const b of hbaBalances) noteSym(b.symbol, "hedera");
    for (const b of xrpBalances) noteSym(b.symbol, "xrpl");
    for (const b of dotBalances) noteSym(b.symbol, "polkadot");
    for (const b of aptosBalances) noteSym(b.symbol, "aptos");
    for (const b of stacksBalances) noteSym(b.symbol, "stacks");
    for (const r of cosmosRows) noteSym(r.symbol, r.key);
    dupSymbols = new Set([...symNets].filter(([, s]) => s.size > 1).map(([sym]) => sym));
  }
  // §4.2: rows are built per family ONCE into groups, then rendered
  // per viewKey (All = fixed family order; scoped = that group only).
  const groups = [];
  const grp = (key, header, rowsArr, items = []) => groups.push({ key, header, html: rowsArr.join(""), items });
  // Bitcoin group (tap the row for the Bitcoin sheet)
  const btcRowHtml = () => `<div class="row" id="btcRow">
      <span class="logowrap">${tokenLogoHtml({ symbol: "BTC" }, "bitcoin")}${badgeHtml({ symbol: "BTC" }, "bitcoin")}</span>
      <span class="grow"><b class="rname">Bitcoin</b><small>BTC · SegWit + Taproot</small></span>
      <span class="amt">${scalarAmtHtml(btcLoadFailed, btcBal + btcTrBal, prices.BTC)}</span></div>`;
  grp("bitcoin", "", [famLoaded.has("bitcoin") ? btcRowHtml() : skeletonRowsHtml(1)],
    [{ famKey: "bitcoin", amount: btcLoadFailed ? null : btcBal + btcTrBal, valueUsd: prices.BTC != null ? (btcBal + btcTrBal) * prices.BTC : null, symbol: "BTC", evidence: evidenceFams.has("bitcoin") || (Number(btcBal) + Number(btcTrBal)) > 0, render: btcRowHtml }]);
  // EVM rows for the active network: native + curated + custom +
  // scanned (hydrateEvmTokens merges the discovered ones into
  // `balances`), presented priced-and-verified first. A failed load
  // renders native + curated tokens as "couldn't load" rows (amount
  // null) — never an empty list under a $0.00 header.
  {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, b.rifSmartWallet ? net.name + " · Smart wallet" : net.name, `data-evmrow="${rowRefFor(b)}"`, "evm");
    // The failure shape (§147): native + curated + the chain's
    // held/custom token RECORDS — a non-curated held token whose
    // read failed pins as "couldn't load" on its own chain too,
    // never silently absent (core's evmChainFailureRows).
    let evmRows = evmLoadFailed
      ? evmChainFailureRows(networkKey, loadHeldTokens(net.chainId), loadCustomTokens(net.chainId))
      : balances;
    // §154: the base read failed but the smart wallet's own
    // read landed live — its proven row replaces the failure
    // shape's placeholder, so a true balance is never hidden
    // behind the other read's failure.
    if (evmLoadFailed && networkKey === "rootstock" && rifSwLive && rifSwLive.status === "ok" && Number(rifSwLive.row.amount) > 0)
      evmRows = evmRows.map(r => r.rifSmartWallet ? rifSwLive.row : r);
    const fi = familyRowItems("evm", evmRows, (b) => evmRowPriceUsd(b, prices[net.priceSym]), render, { keepNativeZero: true });
    rows.push(fi.html);
    if (evmScanState.key === networkKey && evmScanState.status === "scanning") rows.push(skeletonRowsHtml(2));
    rows.push(`<button class="btn ghost" id="addTokBtn" style="margin:8px 0">＋ Add a token by contract address</button>`);
    grp("evm", "", rows, fi.items);
  }
  // Per-network EVM groups (§147): one items-source per READ
  // non-active chain, parameterised by that network — these feed
  // the All page's flatten and the chain's own pager page. The
  // render closure carries the chain context (badge + trust +
  // tap routing) so the rows stay correct on every surface that
  // renders them (All, search). No Add-token button here: token
  // management belongs to the active chain; the page's own
  // commit switches the network first.
  for (const [k, st] of evmChainState) {
    if (k === networkKey || !st || !Array.isArray(st.rows)) continue;
    const cnet = NETWORKS[k]; if (!cnet) continue;
    const render = ({ b, v }) => {
      evmRowCtxKey = k;
      try { return tokenRowHtml(b, v, b.rifSmartWallet ? cnet.name + " · Smart wallet" : cnet.name, `data-evmrow="${rowRefFor(b)}" data-evmchain="${k}"`, "evm"); }
      finally { evmRowCtxKey = null; }
    };
    // The split resolves trust verdicts under the same chain
    // context the render closure sets (§156: the scam sort
    // predicate reads rowTrustId, which is ctx-keyed for EVM).
    evmRowCtxKey = k;
    let fi;
    try { fi = familyRowItemsNow("evm", st.rows, (b) => evmRowPriceUsd(b, prices[cnet.priceSym]), render); }
    finally { evmRowCtxKey = null; }
    grp("evm:" + k, "", [fi.html], fi.items);
  }
  // Tron family rows (tap a row to send on Tron)
  if (tronBalances.length) {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, "Tron", `data-tron="${rowRefFor(b)}"`, "tron");
    const fi = familyRowItems("tron", tronBalances, (b) => prices[b.symbol], render);
    rows.push(fi.html);
    grp("tron", `<p class="tag" style="margin:12px 0 2px">Tron</p>`, rows, fi.items);
  }
  // Solana family rows (tap a row to send on Solana)
  if (solBalances.length) {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, "Solana", `data-sol="${rowRefFor(b)}"`, "solana");
    const fi = familyRowItems("solana", solBalances, (b) => prices[b.symbol], render);
    rows.push(fi.html);
    grp("solana", `<p class="tag" style="margin:12px 0 2px">Solana</p>`, rows, fi.items);
  }
  // Sui family rows (tap a row to send on Sui)
  if (suiBalances.length) {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, "Sui", `data-sui="${rowRefFor(b)}"`, "sui");
    const fi = familyRowItems("sui", suiBalances, (b) => prices[b.symbol], render);
    rows.push(fi.html);
    grp("sui", `<p class="tag" style="margin:12px 0 2px">Sui</p>`, rows, fi.items);
  }
  // Stellar family rows (tap a row to send on Stellar)
  if (stellarBalances.length) {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, "Stellar", `data-stellar="${rowRefFor(b)}"`, "stellar");
    const fi = familyRowItems("stellar", stellarBalances, (b) => prices[b.symbol], render);
    rows.push(fi.html);
    grp("stellar", `<p class="tag" style="margin:12px 0 2px">Stellar</p>`, rows, fi.items);
  }
  // TON family rows (Phase 4; tap a row to send on TON)
  if (tonBalances.length) {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, "TON", `data-ton="${rowRefFor(b)}"`, "ton");
    const fi = familyRowItems("ton", tonBalances, (b) => prices[b.symbol], render);
    rows.push(fi.html);
    grp("ton", `<p class="tag" style="margin:12px 0 2px">TON</p>`, rows, fi.items);
  }
  // NEAR family rows (Phase 4; tap a row to send on NEAR)
  if (nearBalances.length) {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, "NEAR", `data-near="${rowRefFor(b)}"`, "near");
    const fi = familyRowItems("near", nearBalances, (b) => b.symbol === "wNEAR" ? prices.NEAR : prices[b.symbol], render);
    rows.push(fi.html);
    grp("near", `<p class="tag" style="margin:12px 0 2px">NEAR</p>`, rows, fi.items);
  }
  // Algorand family rows (Phase 4; tap a row to send on Algorand)
  if (algoBalances.length) {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, "Algorand", `data-algo="${rowRefFor(b)}"`, "algorand");
    const fi = familyRowItems("algorand", algoBalances, (b) => prices[b.symbol], render);
    rows.push(fi.html);
    grp("algorand", `<p class="tag" style="margin:12px 0 2px">Algorand</p>`, rows, fi.items);
  }
  // Tezos family rows (gap #16; tap a row to send on Tezos)
  if (tezBalances.length) {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, "Tezos", `data-tez="${rowRefFor(b)}"`, "tezos");
    const fi = familyRowItems("tezos", tezBalances, (b) => prices[b.symbol], render);
    rows.push(fi.html);
    grp("tezos", `<p class="tag" style="margin:12px 0 2px">Tezos</p>`, rows, fi.items);
  }
  // Hedera family rows (gap #16; tap a row to send on Hedera)
  if (hbaBalances.length) {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, "Hedera", `data-hba="${rowRefFor(b)}"`, "hedera");
    const fi = familyRowItems("hedera", hbaBalances, (b) => prices[b.symbol], render);
    rows.push(fi.html);
    grp("hedera", `<p class="tag" style="margin:12px 0 2px">Hedera</p>`, rows, fi.items);
  }
  // XRP Ledger family rows (Phase 4; tap a row to send on XRPL)
  if (xrpBalances.length) {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, "XRP Ledger", `data-xrp="${rowRefFor(b)}"`, "xrpl");
    const fi = familyRowItems("xrpl", xrpBalances, (b) => prices[b.symbol], render);
    rows.push(fi.html);
    grp("xrpl", `<p class="tag" style="margin:12px 0 2px">XRP Ledger</p>`, rows, fi.items);
  }
  // Polkadot Asset Hub family rows (Phase 4; tap a row to send)
  if (dotBalances.length) {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, "Polkadot Asset Hub", `data-dot="${rowRefFor(b)}"`, "polkadot");
    const fi = familyRowItems("polkadot", dotBalances, (b) => prices[b.symbol], render);
    rows.push(fi.html);
    grp("polkadot", `<p class="tag" style="margin:12px 0 2px">Polkadot Asset Hub</p>`, rows, fi.items);
  }
  // Aptos family rows (Phase 5; tap a row to send on Aptos)
  if (aptosBalances.length) {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, "Aptos", `data-aptos="${rowRefFor(b)}"`, "aptos");
    const fi = familyRowItems("aptos", aptosBalances, (b) => prices[b.symbol], render);
    rows.push(fi.html);
    grp("aptos", `<p class="tag" style="margin:12px 0 2px">Aptos</p>`, rows, fi.items);
  }
  // Stacks family rows (Bitcoin L2; tap a row to send on Stacks)
  if (stacksBalances.length) {
    const rows = [];
    const render = ({ b, v }) => tokenRowHtml(b, v, "Stacks", `data-stacks="${rowRefFor(b)}"`, "stacks");
    const fi = familyRowItems("stacks", stacksBalances, (b) => prices[b.symbol], render);
    rows.push(fi.html);
    grp("stacks", `<p class="tag" style="margin:12px 0 2px">Stacks · Bitcoin L2</p>`, rows, fi.items);
  }
  // Cosmos family rows (Phase 3a): one phrase, seven chains — a row
  // per chain showing that chain's native asset. An unavailable read
  // shows "couldn't load" (the wording every family uses, audit
  // §1.11), never a fake zero. Each chain is its OWN
  // view group (§4.2); in the All view they render consecutively
  // under one shared header.
  cosmosRows.forEach((r, i) => {
    const p = prices[r.symbol];
    const cosmosRowHtml = () => (r.amount == null && !famLoaded.has("cosmos")) ? skeletonRowsHtml(1) : `<div class="row" data-cosmos="${r.key}">
        <span class="logowrap">${tokenLogoHtml({ symbol: r.symbol }, r.key)}</span>
        <span class="grow"><b class="rname">${esc(r.name)}${r.legacy ? " (legacy)" : ""}</b><small>${esc(r.symbol)} · Cosmos</small></span>
        <span class="amt">${r.amount == null
          ? `<b>—</b><small>couldn't load</small>`
          : `<b>${fmt(r.amount)}</b><small>${p != null ? usd(Number(r.amount) * p) : (Number(r.amount) > 0 ? "" : usd(0))}</small>`}</span></div>`;
    grp(r.key, i === 0 ? `<p class="tag" style="margin:12px 0 2px">Cosmos — one phrase, seven chains</p>` : "", [cosmosRowHtml()],
      [{ famKey: r.key, amount: r.amount, valueUsd: p != null && r.amount != null ? Number(r.amount) * p : null, symbol: r.symbol, evidence: evidenceFams.has(r.key) || Number(r.amount) > 0, render: cosmosRowHtml }]);
  });
  // Lightning scoped view (§4.2): no token rows — one row into the
  // Lightning panel (the Wallet tab's Lightning button covers All).
  grp("lightning", "", [`<div class="row" data-ln="1">
      <span class="logowrap"><span class="coin" style="background:#f7931a">${icon("bolt", "ic ic-wht")}</span></span>
      <span class="grow"><b class="rname">Bitcoin Lightning</b><small class="lnNodeStatusText">Your own node — pay invoices, offers and Lightning addresses</small></span>
      <span>›</span></div>`]);
  // Bitcoin-family rows (Phase 2a): Litecoin, Dogecoin, Bitcoin Cash
  const scalarGrp = (key, header, cfg) => {
    const render = () => scalarRowHtml(cfg);
    grp(key, header, [famLoaded.has(key) ? render() : skeletonRowsHtml(1)],
      [{ famKey: key, amount: cfg.failed ? null : cfg.bal, valueUsd: cfg.price != null ? cfg.bal * cfg.price : null, symbol: cfg.sym, evidence: evidenceFams.has(key) || Number(cfg.bal) > 0, render }]);
  };
  scalarGrp("litecoin", `<p class="tag" style="margin:12px 0 2px">Bitcoin family</p>`,
    { attr: `data-ltc="1"`, sym: "LTC", name: "Litecoin", sub: "Native SegWit", failed: ltcLoadFailed, bal: ltcBal, price: prices.LTC, famKey: "litecoin" });
  scalarGrp("dogecoin", "",
    { attr: `data-doge="1"`, sym: "DOGE", name: "Dogecoin", sub: "Legacy", failed: dogeLoadFailed, bal: dogeBal, price: prices.DOGE, famKey: "dogecoin" });
  scalarGrp("bitcoincash", "",
    { attr: `data-bch="1"`, sym: "BCH", name: "Bitcoin Cash", sub: "CashAddr", failed: bchLoadFailed, bal: bchBal, price: prices.BCH, famKey: "bitcoincash" });
  scalarGrp("cardano", "",
    { attr: `data-ada="1"`, sym: "ADA", name: "Cardano", sub: "Shelley", failed: adaLoadFailed, bal: adaBal, price: prices.ADA, famKey: "cardano" });
  scalarGrp("zcash", "",
    { attr: `data-zec="1"`, sym: "ZEC", name: "Zcash", sub: "Transparent", failed: zecLoadFailed, bal: zecBal, price: prices.ZEC, famKey: "zcash" });
  scalarGrp("dash", "",
    { attr: `data-dash="1"`, sym: "DASH", name: "Dash", sub: "Legacy", failed: dashLoadFailed, bal: dashBal, price: prices.DASH, famKey: "dash" });
  // Render per viewKey (§4.5): each family is its OWN card with a
  // header (name + subtotal + alert) in the All view; a scoped view
  // renders its single group without the header. The seven Cosmos
  // chains share one Cosmos card in the All view.
  const totals = familyUsdTotals();
  const alerts = familyAlertMap();
  // Unpriced-native card totals (2026-11-09 unpriced-native fix): a
  // family holding its native asset with no live price shows the
  // native amount in its card header instead of a bare priced-sum
  // $0.00. Cosmos is keyed per chain row (its card spans seven).
  const unpricedNativeByKey = {};
  {
    const net0 = NETWORKS[networkKey];
    if (!evmLoadFailed) {
      const row = balances.find(b => isNativeRow("evm", b));
      if (row && Number(row.amount) > 0) {
        const p = evmRowPriceUsd(row, prices[net0.priceSym]);
        if (p == null) unpricedNativeByKey.evm = { amount: fmt(row.amount), sym: row.symbol };
      }
    }
    for (const [k, st] of evmChainState) {
      if (!st || st.status === "failed" || !Array.isArray(st.rows)) continue;
      const cn = NETWORKS[k]; if (!cn) continue;
      const row = st.rows.find(b => isNativeRow("evm", b));
      if (row && Number(row.amount) > 0) {
        const p = evmRowPriceUsd(row, prices[cn.priceSym]);
        if (p == null) unpricedNativeByKey["evm:" + k] = { amount: fmt(row.amount), sym: row.symbol };
      }
    }
    const btcT = Number(btcBal) + Number(btcTrBal);
    if (!btcLoadFailed && btcT > 0 && prices.BTC == null)
      unpricedNativeByKey.bitcoin = { amount: fmt(btcT), sym: "BTC" };
    for (const [bal, sym, key] of [[ltcBal, "LTC", "litecoin"], [dogeBal, "DOGE", "dogecoin"], [bchBal, "BCH", "bitcoincash"], [adaBal, "ADA", "cardano"], [zecBal, "ZEC", "zcash"], [dashBal, "DASH", "dash"]])
      if (Number(bal) > 0 && prices[sym] == null) unpricedNativeByKey[key] = { amount: fmt(bal, 8), sym };
    for (const [key, rows, sym0, flag] of [
      ["tron", tronBalances, "TRX", tronLoadFailed], ["solana", solBalances, "SOL", false],
      ["sui", suiBalances, "SUI", false], ["stellar", stellarBalances, "XLM", stellarLoadFailed],
      ["ton", tonBalances, "TON", tonLoadFailed], ["near", nearBalances, "NEAR", nearLoadFailed],
      ["algorand", algoBalances, "ALGO", algoLoadFailed], ["tezos", tezBalances, "XTZ", tezLoadFailed], ["hedera", hbaBalances, "HBAR", hbaLoadFailed], ["xrpl", xrpBalances, "XRP", xrpLoadFailed],
      ["polkadot", dotBalances, "DOT", dotLoadFailed], ["aptos", aptosBalances, "APT", aptosLoadFailed],
      ["stacks", stacksBalances, "STX", stacksLoadFailed],
    ]) {
      if (flag || !Array.isArray(rows)) continue;
      const row = rows.find(b => isNativeRow(key, b)) || rows.find(b => b.symbol === sym0 && !b.address);
      if (row && Number(row.amount) > 0 && priceOfRow(row, prices[row.symbol]) == null)
        unpricedNativeByKey[key] = { amount: fmt(row.amount), sym: row.symbol };
    }
    for (const r of cosmosRows)
      if (Number(r.amount) > 0 && prices[r.symbol] == null) { unpricedNativeByKey[r.key] = { amount: fmt(r.amount), sym: r.symbol }; unpricedNativeByKey.cosmos = unpricedNativeByKey[r.key]; }
  }
  const cardTotalHtml = (key, totalVal) => {
    // Prices live silently (spec rev5 §3/§7): an unpriced native
    // holding shows as the native amount alone ("0.42 SOL"), and
    // an unknown total shows NOTHING — no "no live price" text,
    // no dash posing as a figure.
    const un = unpricedNativeByKey[key];
    if (un && !(totalVal > 0)) return `<span class="unpriced-total">${esc(un.amount)} ${esc(un.sym)}</span>`;
    return totalVal == null ? "" : usd(totalVal || 0);
  };
  // Held is a RAW-balance fact (2026-11-09 ordering fix): any
  // nonzero amount in a family marks it held for sortHomeFamilies,
  // independent of prices — a priced-or-not holding must never
  // classify as zero again. USD totals only order the held tier.
  const anyHeld = (rows) => Array.isArray(rows) && rows.some(b => Number(b && b.amount) > 0);
  const heldMap = {
    bitcoin: (Number(btcBal) + Number(btcTrBal)) > 0,
    evm: anyHeld(balances), tron: anyHeld(tronBalances), solana: anyHeld(solBalances),
    sui: anyHeld(suiBalances), stellar: anyHeld(stellarBalances), ton: anyHeld(tonBalances),
    near: anyHeld(nearBalances), algorand: anyHeld(algoBalances), tezos: anyHeld(tezBalances), hedera: anyHeld(hbaBalances), xrpl: anyHeld(xrpBalances),
    polkadot: anyHeld(dotBalances), aptos: anyHeld(aptosBalances), stacks: anyHeld(stacksBalances),
    litecoin: Number(ltcBal) > 0, dogecoin: Number(dogeBal) > 0, bitcoincash: Number(bchBal) > 0,
    cardano: Number(adaBal) > 0, zcash: Number(zecBal) > 0, dash: Number(dashBal) > 0,
    cosmos: cosmosRows.some(r => Number(r.amount) > 0),
  };
  // Home ordering (owner request, 2026-11-08): what you hold comes
  // first. A family's load failure is read from its flag — several
  // families keep a $0 total on failure (the scalar coins, Tron),
  // while EVM/Bitcoin report a null total; sortHomeFamilies treats
  // both as "unknown", ranked below held value and above true
  // zeros. Solana/Sui have no load-failed flag (their main reads
  // either land or the group never renders), so they sort purely
  // on their totals. Cosmos counts as failed only when no chain
  // holds anything and at least one read came back unavailable.
  const famFailed = {
    bitcoin: btcLoadFailed, evm: evmLoadFailed, litecoin: ltcLoadFailed,
    dogecoin: dogeLoadFailed, bitcoincash: bchLoadFailed, cardano: adaLoadFailed, zcash: zecLoadFailed, dash: dashLoadFailed, tron: tronLoadFailed,
    stellar: stellarLoadFailed, ton: tonLoadFailed, near: nearLoadFailed,
    algorand: algoLoadFailed, tezos: tezLoadFailed, hedera: hbaLoadFailed, xrpl: xrpLoadFailed, polkadot: dotLoadFailed,
    aptos: aptosLoadFailed, stacks: stacksLoadFailed || stacksScanFailed,
    cosmos: famLoaded.has("cosmos") && cosmosRows.some(r => r.amount == null) && !cosmosRows.some(r => Number(r.amount) > 0),
  };
  const titleOf = (key) => key === "evm" ? net.name : key === "bitcoin" ? "Bitcoin" : key === "cosmos" ? "Cosmos"
    : (RECEIVE_NETWORKS.find(x => x.id === key) || {}).name || key;
  const cardFor = (key, innerHtml, titled, totalVal) => {
    const head = titled ? `<div class="ghead"><span class="t-strong">${esc(titleOf(key))}</span><span class="gsub">${cardTotalHtml(key, totalVal)}${alerts[key] ? ` <button class="falert" data-famalert="${key}" aria-label="Network note">${icon("alert", "ic ic-sm")}</button>` : ""}</span></div>` : "";
    return `<div class="card groupcard">${head}${innerHtml}</div>`;
  };
  // ---- home restructure (spec rev5): census -> pager -> pages ----
  // A scope earns a page iff it holds something, its read failed
  // WITH held evidence (§157/D8 — a bare failed read on an
  // evidence-free chain earns no page), or a send/swap touching
  // it is in flight (core's heldScopes owns the rule and the
  // order). The ACTIVE EVM network is the
  // "evm" scope; any OTHER EVM chain earns a page only on
  // on-device evidence (an ever-held or custom token record) --
  // its scope key is "evm:<netKey>" and committing the page
  // switches the network through the normal path. Page 0 (All)
  // is the flat held-only list; chain pages keep their family's
  // grouped rows under a quiet total line.
  const inFlight = inFlightScopes();
  const isCosmosKey = (k) => COSMOS_CHAINS.some(c => c.key === k);
  // Per-network EVM totals (§147): a read chain's REAL total —
  // null while failed (unknown) or while any of its rows is
  // unknown, exactly the family rule (familyRowsTotalUsd).
  const evmTotals = {};
  for (const [k, st] of evmChainState) {
    if (!st || st.status === "failed" || !Array.isArray(st.rows)) { evmTotals[k] = null; continue; }
    const cn = NETWORKS[k]; if (!cn) { evmTotals[k] = null; continue; }
    evmTotals[k] = familyRowsTotalUsd(st.rows, (b) => (b.address && trustScamActive(k, b.address)) ? null : evmRowPriceUsd(b, prices[cn.priceSym]));
  }
  const census = [];
  const censusPush = (scopeKey, groupKey, name) => {
    census.push({ key: scopeKey, name,
      held: groupKey === "evm" ? heldMap.evm
        : isCosmosKey(groupKey) ? Number((cosmosRows.find(r => r.key === groupKey) || {}).amount) > 0
        : !!heldMap[groupKey],
      failed: groupKey === "evm" ? evmLoadFailed
        : isCosmosKey(groupKey) ? (famLoaded.has("cosmos") && (cosmosRows.find(r => r.key === groupKey) || {}).amount == null)
        : !!famFailed[groupKey],
      // §157/D8: held evidence — a failed scope earns its page
      // only with it (core's heldScopes applies the rule).
      evidence: groupKey === "evm" ? (evidenceFams.has("evm") || evmChainEvidence(networkKey))
        : evidenceFams.has(groupKey),
      // §159: the ACTIVE network's scope is flagged active —
      // its page always exists (held, failed or true zero);
      // the evidence gate never applies to the network the
      // user is on (build-6/7: the Ethereum page vanished).
      active: groupKey === "evm",
      inFlight: inFlight.has(scopeKey),
      totalUsd: scopeKey === "evm" ? totals.evm : (groupKey ? totals[groupKey] : null) });
  };
  censusPush("bitcoin", "bitcoin", "Bitcoin");
  censusPush("evm", "evm", net.name);
  for (const g of groups) {
    if (["bitcoin", "evm", "lightning"].includes(g.key)) continue;
    if (g.key.startsWith("evm:")) continue; // per-network EVM scopes are censused from their read state below
    if (isCosmosKey(g.key)) { const r = cosmosRows.find(x => x.key === g.key); censusPush(g.key, g.key, r ? r.name : g.key); continue; }
    censusPush(g.key, g.key, titleOf(g.key));
  }
  for (const k of Object.keys(NETWORKS)) {
    if (k === networkKey) continue;
    let evidence = false;
    try { evidence = loadHeldTokens(NETWORKS[k].chainId).length > 0 || loadCustomTokens(NETWORKS[k].chainId).length > 0; } catch { evidence = false; }
    const st = evmChainState.get(k);
    if (st) {
      // The chain was READ at open (§147): its census entry is
      // its real state — held from its rows, failed from its
      // read, total from its rows — never the record-only
      // placeholder this loop used to hard-code.
      census.push({ key: "evm:" + k, name: NETWORKS[k].name,
        held: (st.rows || []).some(b => Number(b && b.amount) > 0),
        failed: st.status === "failed",
        evidence: evmChainEvidence(k) || (k === "rootstock" && hasRifClaimEvidence()),
        inFlight: inFlight.has("evm:" + k),
        totalUsd: evmTotals[k] != null ? evmTotals[k] : null });
    } else if (evidence || inFlight.has("evm:" + k)) census.push({ key: "evm:" + k, name: NETWORKS[k].name, held: evidence, failed: false, evidence: true, inFlight: inFlight.has("evm:" + k), totalUsd: null });
  }
  if (lnSession || inFlight.has("lightning")) census.push({ key: "lightning", name: "Lightning", held: !!lnSession, failed: false, inFlight: inFlight.has("lightning"), totalUsd: totals.lightning });
  // §158: the earned pages PLUS the pages the user jumped to
  // themselves (their own chain tap, or the committed view
  // restored on reload) — the hero follows viewKey, so a
  // committed view must always find its page here, or the two
  // disagree (the Sui search defect). Failure still mints
  // nothing: jumped keys are user intent only (core's
  // withJumpedScopes owns the assembly).
  const jumpedKeys = new Set(sessionJumpedScopes);
  if (viewKey !== "all" && viewKey !== "evm") jumpedKeys.add(viewKey);
  const scopes = withJumpedScopes(heldScopes(census), census, jumpedKeys);
  homeScopes = scopes;
  homeGroups = groups;
  // Page 0: the flat held-only list across every chain (value
  // descending, then amount, then evidence-bearing couldn't-load
  // rows -- core's §157 order), each row badged with its chain.
  // No family cards, no group headers.
  const renderAllPage = () => {
    const listEl = $("assetList"); if (!listEl) return;
    const items = [];
    for (const g of groups) { if (g.key === "lightning") continue; for (const it of g.items || []) items.push(it); }
    badgeAllCtx = true;
    const flat = flattenHeldRows(items);
    // Slow-network honesty (2026-12-04): while any family is
    // still reading, the All list SAYS so — a family that has
    // not landed yet is visibly loading, never silently absent
    // just because another family painted first.
    const stillLoading = HOME_FAMILIES.some(k => !famLoaded.has(k)) || evmChainsPending.size > 0;
    const loadingTail = `<p class="tag" style="text-align:center;margin:10px 0 2px">${flat.length ? "Still loading other chains…" : "Loading balances…"}</p>`;
    listEl.innerHTML = flat.length ? flat.map(it => it.render()).join("") + (stillLoading ? loadingTail : "")
      : (stillLoading ? skeletonRowsHtml(3) + loadingTail : "");
    badgeAllCtx = null;
  };
  const renderChainPage = (sec, scope) => {
    let inner;
    if (scope.key.startsWith("evm:")) {
      // The chain's own read rows (§147): the per-network read at
      // open feeds this page directly — held rows, or couldn't-
      // load rows when its read failed — instead of a skeleton
      // that only the page commit (network switch) could fill.
      // The skeleton remains only while the read is in flight.
      const k = scope.key.slice(4);
      const g = groups.find(x => x.key === scope.key);
      if (g) {
        const totalTxt = cardTotalHtml(scope.key, evmTotals[k]);
        const chip = alerts[scope.key] ? ` <button class="falert" data-famalert="${scope.key}" aria-label="Network note">${icon("alert", "ic ic-sm")}</button>` : "";
        inner = `<div class="pagetotal">${totalTxt}${chip}</div>` + g.html;
      } else {
        inner = skeletonRowsHtml(2) + `<p class="tag" style="text-align:center;margin:8px 0 2px">Loading ${esc(scope.name || scope.key)}…</p>`;
      }
    } else {
      const gkey = scope.key === "evm" ? "evm" : scope.key;
      const g = groups.find(x => x.key === gkey);
      const alertKey = scope.key === "evm" ? "evm" : (isCosmosKey(scope.key) ? "cosmos" : scope.key);
      const totalTxt = cardTotalHtml(gkey, scope.key === "evm" ? totals.evm : totals[scope.key]);
      const chip = alerts[alertKey] ? ` <button class="falert" data-famalert="${alertKey}" aria-label="Network note">${icon("alert", "ic ic-sm")}</button>` : "";
      // A page whose family is still reading shows the loading
      // state — never a bare total over an empty page while the
      // read is still in flight (2026-12-04 slow-network round).
      const famKey = isCosmosKey(scope.key) ? "cosmos" : scope.key;
      inner = `<div class="pagetotal">${totalTxt}${chip}</div>` + (g ? g.html
        : (!famLoaded.has(famKey) ? skeletonRowsHtml(2) + `<p class="tag" style="text-align:center;margin:8px 0 2px">Loading ${esc(scope.name || scope.key)}…</p>` : ""));
    }
    if (sec._h !== inner) { sec.innerHTML = inner; sec._h = inner; }
  };
  const pagerEl = $("homePager");
  if (pagerEl) {
    const sig = scopes.map(s => s.key).join("|");
    if (sig !== pagerSig) {
      pagerSig = sig;
      const keep = new Map();
      pagerEl.querySelectorAll(".hpage").forEach(p => keep.set(p.dataset.page, p.scrollTop));
      pagerEl.querySelectorAll('.hpage:not([data-page="all"])').forEach(p => p.remove());
      for (const s of scopes.slice(1)) {
        const sec = document.createElement("section");
        sec.className = "hpage"; sec.dataset.page = s.key;
        pagerEl.appendChild(sec);
      }
      pagerScrollRestore = keep;
      requestAnimationFrame(() => pagerGoTo(scopeIndexForView(homeScopes), true));
    }
    const activeIdx = scopeIndexForView(scopes);
    for (let i = 0; i < scopes.length; i++) {
      if (Math.abs(i - activeIdx) > 1) continue; // only the active page and its neighbours render rows
      const sec = pagerEl.querySelector(`[data-page="${CSS.escape(scopes[i].key)}"]`);
      if (!sec) continue;
      if (scopes[i].key === "all") renderAllPage(); else renderChainPage(sec, scopes[i]);
      if (pagerScrollRestore && pagerScrollRestore.has(scopes[i].key)) sec.scrollTop = pagerScrollRestore.get(scopes[i].key);
    }
    pagerScrollRestore = null;
    paintSwipeBar(activeIdx);
  }
  paintLnNodeStatus();
  persistBalanceCache();
  if (pagerEl) wireHomeRows(pagerEl);
  // §4.13 home zero state: one compact card, All view only, and only
  // once balances have actually loaded with nothing anywhere. The
  // fresh-wallet line rides the same condition (spec rev5 §8).
  const hz = $("homeZero");
  if (hz) {
    const anyBal = (btcBal + btcTrBal + ltcBal + dogeBal + bchBal + adaBal + zecBal + dashBal) > 0
      || [balances, tronBalances, solBalances, suiBalances, stellarBalances, tonBalances, nearBalances, algoBalances, tezBalances, hbaBalances, xrpBalances, dotBalances, aptosBalances, stacksBalances]
        .some(a => a.some(b => Number(b.amount) > 0))
      || [...evmChainState.values()].some(st => st && (st.rows || []).some(b => Number(b.amount) > 0))
      || cosmosRows.some(r => Number(r.amount) > 0);
    const zeroShow = viewKey === "all" && famLoaded.has("evm") && !evmLoadFailed && !btcLoadFailed && !ltcLoadFailed && !dogeLoadFailed && !bchLoadFailed && !adaLoadFailed && !zecLoadFailed && !dashLoadFailed && !anyBal && scopedTotal() === 0;
    hz.classList.toggle("hidden", !zeroShow);
    const cal = $("chainsAppearLine");
    if (cal) cal.classList.toggle("hidden", !zeroShow);
  }
  if (homeSearchQuery) paintHomeSearch();
  if (tokenPageState) { refreshTokenPageDesc(); renderTokenPage(); }
  scheduleTrustRefresh(); // §146: verdicts land after the paint, never in front of it
}


// ---------- home restructure: pager, search, Explore, token pages ----------
// (spec rev5) The Assets tab's interactive machinery. paintAssets
// owns the census + page rendering; this block owns navigation
// between pages, the pinned search, the Explore view and the
// token page that replaced the old detail sheet.
let homeScopes = [{ key: "all" }];
/** Session pages minted by the user's own chain jumps (§158):
 *  scope keys (family / Cosmos chain keys) the census did not
 *  earn but the user explicitly navigated to. A tap is intent,
 *  not evidence — the set is session-only and never feeds the
 *  All view's rows or the §157 failure rule. */
let sessionJumpedScopes = new Set();
let homeGroups = [];
let pagerSig = "";
let pagerScrollRestore = null;
let homeSearchQuery = "";
let tokenPageState = null; // { desc, rangeDays, returnTo }
let tokenPageSeq = 0;

/** Scopes with a send/swap in flight (unfinished milestone
 * records): each leg's chain maps to its pager scope — EVM chains
 * to the active network's page when active, else their own
 * "evm:<key>" page; Arkade rides the Bitcoin page. Best-effort:
 * unreadable records simply earn no pages. */
function inFlightScopes() {
  const out = new Set();
  try {
    for (const r of loadMilestoneRecords(localStorage)) {
      if (!r || r.state === "done") continue;
      for (const l of r.legs || []) {
        for (const ck of [l.fromChainKey, l.toChainKey]) {
          if (!ck) continue;
          if (NETWORKS[ck]) out.add(ck === networkKey ? "evm" : "evm:" + ck);
          else if (ck === "arkade") out.add("bitcoin");
          else out.add(ck);
        }
      }
    }
  } catch { /* records unreadable — no in-flight pages */ }
  return out;
}
/** The pager index matching the committed view (page 0 = All). */
function scopeIndexForView(scopes) {
  const i = scopes.findIndex(s => s.key === "all" ? viewKey === "all"
    : s.key === "evm" ? viewKey === "evm"
    : s.key.startsWith("evm:") ? (viewKey === "evm" && networkKey === s.key.slice(4))
    : s.key === viewKey);
  return i < 0 ? 0 : i;
}
function paintSwipeBar(activeIdx) {
  const s = homeScopes[activeIdx] || homeScopes[0];
  const nameEl = $("swName"), dotsEl = $("swDots");
  if (nameEl) nameEl.textContent = !s || s.key === "all" ? "ALL" : String(s.name || s.key).toUpperCase();
  if (dotsEl) dotsEl.innerHTML = homeScopes.map((x, i) => `<span class="swdot${i === activeIdx ? " on" : ""}"></span>`).join("");
  const prev = $("swPrev"), next = $("swNext");
  if (prev) prev.classList.toggle("dim", activeIdx <= 0);
  if (next) next.classList.toggle("dim", activeIdx >= homeScopes.length - 1);
}
function pagerGoTo(idx, instant = false) {
  const pagerEl = $("homePager"); if (!pagerEl) return;
  const w = pagerEl.clientWidth; if (!w) return;
  const clamped = Math.max(0, Math.min(homeScopes.length - 1, idx));
  pagerEl.scrollTo({ left: clamped * w, behavior: instant ? "auto" : "smooth" });
}
/** Commit a settled pager page: the scope becomes the view (the
 * hero, the pill and every scoped surface follow viewKey), and a
 * non-active EVM page switches the network through the normal
 * selectNetwork path. renderMain re-reads and re-paints. */
function pagerCommit(idx) {
  const s = homeScopes[idx]; if (!s) return;
  if (s.key === "all") { if (viewKey !== "all") { viewKey = "all"; saveViewKey(); renderMain(); } return; }
  if (s.key === "evm") { if (viewKey !== "evm") { viewKey = "evm"; saveViewKey(); renderMain(); } return; }
  if (s.key.startsWith("evm:")) { viewKey = "evm"; saveViewKey(); selectNetwork(s.key.slice(4)); return; }
  if (viewKey !== s.key) { viewKey = s.key; saveViewKey(); renderMain(); }
}
/** Land the user ON a chain (§158): the one commit every
 *  chain-name surface uses — Assets search, Explore's "Open the
 *  page" jumps, the Network sheet. A chain with a pager page
 *  commits through pagerCommit exactly as a swipe does. A chain
 *  with NO page (zero balance, no held evidence — the Sui case)
 *  still lands: the user's own tap mints the page for the
 *  session (sessionJumpedScopes; paintAssets' census assembly
 *  adds it via withJumpedScopes), the repaint puts the pager on
 *  it, and the commit scopes the hero, the pill and the
 *  Send/Receive/Swap actions to the chain — hero and page can
 *  never disagree. An EVM network key (or "evm:<key>") rides
 *  the normal network switch, whose census page is the active
 *  network's own. Returns true when the jump landed. */
function jumpToChainPage(key) {
  if (!key) return false;
  if (NETWORKS[key] || key.startsWith("evm:")) {
    const netKey = key.startsWith("evm:") ? key.slice(4) : key;
    if (!NETWORKS[netKey]) return false;
    if (netKey === networkKey) {
      const idx = homeScopes.findIndex(s => s.key === "evm");
      if (idx >= 0) { pagerGoTo(idx); pagerCommit(idx); }
      else if (viewKey !== "evm") { viewKey = "evm"; saveViewKey(); renderMain(); }
    } else {
      viewKey = "evm"; saveViewKey();
      selectNetwork(netKey);
    }
    return true;
  }
  let idx = homeScopes.findIndex(s => s.key === key);
  if (idx < 0) {
    // No census page: the tap itself earns one for the session.
    sessionJumpedScopes.add(key);
    renderMain();
    idx = homeScopes.findIndex(s => s.key === key);
    if (idx < 0) { sessionJumpedScopes.delete(key); return false; }
  }
  pagerGoTo(idx);
  pagerCommit(idx);
  return true;
}
{
  const pagerEl = $("homePager");
  if (pagerEl) {
    let settleTimer = null;
    pagerEl.addEventListener("scroll", () => {
      const w = pagerEl.clientWidth; if (!w) return;
      const idx = Math.round(pagerEl.scrollLeft / w);
      paintSwipeBar(Math.max(0, Math.min(homeScopes.length - 1, idx))); // the indicator follows the finger
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(() => { if (idx !== scopeIndexForView(homeScopes)) pagerCommit(idx); }, 140);
    }, { passive: true });
  }
  const prev = $("swPrev"), next = $("swNext");
  if (prev) prev.onclick = () => { const w = $("homePager"); if (w && w.clientWidth) pagerGoTo(Math.round(w.scrollLeft / w.clientWidth) - 1); };
  if (next) next.onclick = () => { const w = $("homePager"); if (w && w.clientWidth) pagerGoTo(Math.round(w.scrollLeft / w.clientWidth) + 1); };
}

/** Rendered-row references: a row's data-* value is a registry
 * id for the exact balance object the row was rendered from —
 * never an index into a live balances array. The arrays are
 * rebuilt on every refresh (fresh object identities), and a
 * failed EVM load renders native + curated rows that were never
 * in `balances` at all; an index resolved by identity at render
 * time comes back -1 for those rows, the attribute is dropped
 * or points nowhere, and the tap is dead (the 2026-11-17
 * search-row defect: the rows rendered correctly and wired to
 * nothing). The registry resets at the top of every
 * paintAssets; wireHomeRows resolves each id to its object at
 * the element's FIRST wiring and keeps the object ON the
 * element itself (bindRow below): paintAssets re-runs
 * wireHomeRows over the whole pager on every paint, and a
 * section whose HTML did not change keeps its DOM across
 * paints — resolving that kept element's id against a LATER
 * paint's registry retargets its tap to a different token
 * (§154 walks 1–2: the smart-wallet row opened a NEAR page,
 * even with wire-time capture, because the pager-wide re-wire
 * re-resolved). An element is only ever rendered for one row,
 * so the element is the stable key. */
const rowRefs = new Map();
let rowRefSeq = 0;
function rowRefFor(b) { const id = ++rowRefSeq; rowRefs.set(id, b); return id; }

/** Row wiring for the home surfaces (spec rev5): every row tap
 * lands on the token page (detail-capable families) or the
 * family's own pre-scoped sheet, exactly as the old list wired
 * them — scoped to the subtree being painted so the pager, the
 * search results and Explore never double-wire. */
function wireHomeRows(root) {
  if (!root) return;
  // Resolve a row element's object ONCE — at the element's own
  // first wiring — and keep it on the element (see the registry
  // comment above): later paints re-run this function over kept
  // DOM, and only the element itself still knows which row it
  // was rendered for.
  const bindRow = (r, id) => {
    if (r._fluidRow === undefined) {
      const b = rowRefs.get(Number(id));
      if (!b) return null;
      r._fluidRow = b;
    }
    return r._fluidRow;
  };
  root.querySelectorAll("[data-famalert]").forEach(b => b.onclick = (e) => { e.stopPropagation(); openFamilyAlert(b.dataset.famalert); });
  // Address chips copy WITHOUT opening the row's destination —
  // the two taps are unambiguous (chip = copy, row = detail).
  root.querySelectorAll("[data-copyaddr]").forEach(el => el.onclick = (e) => {
    e.stopPropagation();
    copyText(el.dataset.copyaddr, el);
    toast("Address copied");
  });
  root.querySelectorAll("[data-evmrow]").forEach(r => {
    const b = bindRow(r, r.dataset.evmrow);
    if (!b) return;
    const ck = r.dataset.evmchain;
    r.onclick = () => {
      if (ck && ck !== networkKey) openTokenPage(evmChainRowDesc(ck, b), "home");
      else openTokenPage(evmDetailDesc(b), "home");
    };
  });
  root.querySelectorAll("#btcRow").forEach(el => el.onclick = () => openTokenPage(scalarTokenDesc("bitcoin"), "home"));
  const scalarWire = (attr, key) => { const el = root.querySelector(`[${attr}]`); if (el) el.onclick = () => openTokenPage(scalarTokenDesc(key), "home"); };
  scalarWire("data-ltc", "litecoin"); scalarWire("data-doge", "dogecoin"); scalarWire("data-bch", "bitcoincash");
  scalarWire("data-ada", "cardano"); scalarWire("data-zec", "zcash"); scalarWire("data-dash", "dash");
  const lnEl = root.querySelector("[data-ln]"); if (lnEl) lnEl.onclick = () => openLightningPanel();
  root.querySelectorAll("[data-tron]").forEach(r => {
    const b = bindRow(r, r.dataset.tron);
    if (b) r.onclick = () => openTokenPage(tronDetailDesc(b), "home");
  });
  root.querySelectorAll("[data-sol]").forEach(r => {
    const b = bindRow(r, r.dataset.sol);
    if (b) r.onclick = () => openTokenPage(solanaDetailDesc(b), "home");
  });
  root.querySelectorAll("[data-sui]").forEach(r => {
    const b = bindRow(r, r.dataset.sui);
    if (b) r.onclick = () => openTokenPage(suiDetailDesc(b), "home");
  });
  const sheetWire = (attr, fn) => root.querySelectorAll(`[${attr}]`).forEach(r => {
    const b = bindRow(r, r.dataset[attr.slice(5)]);
    if (b) r.onclick = () => fn(b);
  });
  sheetWire("data-stellar", (b) => openTokenPage(familyTokenDesc("stellar", b), "home"));
  sheetWire("data-ton", (b) => openTokenPage(familyTokenDesc("ton", b), "home"));
  sheetWire("data-near", (b) => openTokenPage(familyTokenDesc("near", b), "home"));
  sheetWire("data-algo", (b) => openTokenPage(familyTokenDesc("algorand", b), "home"));
  sheetWire("data-tez", (b) => openTokenPage(familyTokenDesc("tezos", b), "home"));
  sheetWire("data-hba", (b) => openTokenPage(familyTokenDesc("hedera", b), "home"));
  sheetWire("data-xrp", (b) => openTokenPage(familyTokenDesc("xrpl", b), "home"));
  sheetWire("data-dot", (b) => openTokenPage(familyTokenDesc("polkadot", b), "home"));
  sheetWire("data-aptos", (b) => openTokenPage(familyTokenDesc("aptos", b), "home"));
  sheetWire("data-stacks", (b) => openTokenPage(familyTokenDesc("stacks", b), "home"));
  root.querySelectorAll("[data-cosmos]").forEach(r => r.onclick = () => {
    const row = cosmosRows.find(x => x.key === r.dataset.cosmos);
    if (row) openTokenPage(familyTokenDesc(row.key, row), "home");
  });
  const atb = root.querySelector("#addTokBtn");
  if (atb) atb.onclick = openAddTokenSheet;
}

/** A token-page descriptor for the scalar families (one coin per
 * chain): the page's Send opens the family's own sheet; Swap
 * pre-selects the coin in the swap sheet. */
function scalarTokenDesc(key) {
  const table = {
    bitcoin: { sym: "BTC", name: "Bitcoin", bal: () => btcBal + btcTrBal, failed: () => btcLoadFailed, send: () => openBtcSheet() },
    litecoin: { sym: "LTC", name: "Litecoin", bal: () => ltcBal, failed: () => ltcLoadFailed, send: () => openLtcSheet() },
    dogecoin: { sym: "DOGE", name: "Dogecoin", bal: () => dogeBal, failed: () => dogeLoadFailed, send: () => openDogeSheet() },
    bitcoincash: { sym: "BCH", name: "Bitcoin Cash", bal: () => bchBal, failed: () => bchLoadFailed, send: () => openBchSheet() },
    cardano: { sym: "ADA", name: "Cardano", bal: () => adaBal, failed: () => adaLoadFailed, send: () => openCardanoSheet() },
    zcash: { sym: "ZEC", name: "Zcash", bal: () => zecBal, failed: () => zecLoadFailed, send: () => openZecSheet() },
    dash: { sym: "DASH", name: "Dash", bal: () => dashBal, failed: () => dashLoadFailed, send: () => openDashSheet() },
  };
  const t = table[key];
  const row = { symbol: t.sym, name: t.name, amount: t.failed() ? null : String(t.bal()), decimals: 8, verified: true };
  return {
    family: key, row, chainLabel: t.name, scopeKey: key,
    identLabel: null, ident: null,
    price: prices[t.sym] != null ? prices[t.sym] : null,
    extras: { cgId: cgIdForSymbol(t.sym) },
    send: t.send,
    swap: () => { pendingSwapFrom = { netKey: key, address: null }; $("actSwap").click(); },
  };
}
/** A token-page descriptor for the sheet families and the Cosmos
 * chains: Send opens the family's pre-scoped sheet with the row;
 * Swap pre-selects the chain + token in the swap sheet. Price and
 * chart extras follow the same rules as the EVM descriptors
 * (coin route for natives, contract route where CoinGecko can
 * address the asset, otherwise no chart). */
function familyTokenDesc(key, b) {
  const meta = (RECEIVE_NETWORKS.find(x => x.id === key) || {});
  const isCosmos = COSMOS_CHAINS.some(c => c.key === key);
  const chainLabel = isCosmos ? (b.name || key) : (meta.name || key);
  const senders = {
    stellar: () => openStellarSheet(b), ton: () => openTonSheet(b), near: () => openNearSheet(b),
    algorand: () => openAlgoSheet(b), tezos: () => openTezosSheet(b), hedera: () => openHederaSheet(b),
    xrpl: () => openXrplSheet(b), polkadot: () => openDotSheet(b), aptos: () => openAptosSheet(b),
    stacks: () => openStacksSheet(b),
  };
  const price = priceOfRow(b, b.symbol === "wNEAR" ? prices.NEAR : prices[b.symbol]);
  return {
    family: key, row: b, chainLabel, scopeKey: key,
    identLabel: b.address ? "Token" : (b.contract ? "Contract" : null),
    ident: b.address || b.contract || null,
    price: price != null ? price : null,
    extras: !b.address && !b.contract ? { cgId: cgIdForSymbol(b.symbol) } : {},
    send: isCosmos ? () => openCosmosSheet(b) : senders[key],
    swap: () => { pendingSwapFrom = { netKey: key, address: b.address || null }; $("actSwap").click(); },
  };
}
/** Wait until the EVM balances on screen belong to `key` —
 *  the render a network switch started has finished its EVM
 *  read (success, or the honest failure state). False when the
 *  wallet locked or the user switched away again meanwhile.
 *  Bounded: the read itself races a 20 s timeout, so the
 *  settle record always resolves; the loop cap is a backstop. */
async function awaitEvmSettled(key) {
  for (let i = 0; i < 300; i++) {
    if (!wallet || networkKey !== key) return false;
    if (evmSettleKey === key) { await evmSettlePromise; return !!wallet && networkKey === key; }
    await new Promise(r => setTimeout(r, 100));
  }
  return false;
}

/** Switch-then-open for the cross-chain descriptors
 *  (2026-11-26 defect D): selectNetwork swaps networkKey at
 *  once, but the new chain's balances land seconds later — a
 *  send/swap sheet opened immediately rendered the PREVIOUS
 *  chain's rows under the new chain's name. The user tapped
 *  ETH on Base and got a "Send on Base" sheet holding his BNB
 *  Chain rows with BNB pre-selected — and because the switch
 *  had closed the picker sheet, the wait happened behind a
 *  black screen. Now the switch shows a live switching sheet
 *  with the progress block, the open waits for the new chain's
 *  own read to settle, and only then does the real sheet open,
 *  against the right chain's balances. If the user closes the
 *  switching sheet (or anything else replaces it) the open is
 *  abandoned — their close wins. */
async function openAfterNetworkSwitch(key, open) {
  if (key === networkKey) { open(); return; }
  await selectNetwork(key);
  if (!wallet || networkKey !== key) return;
  openSheet(`<h3>${esc(NETWORKS[key].name)}</h3>
    <p class="tag">Switching networks — loading this chain's balances first, so the sheet opens on the right assets.</p>`);
  txProgressShow();
  txProgressSay(`Switching to ${NETWORKS[key].name}…`);
  const gen = sheetGen;
  const ok = await awaitEvmSettled(key);
  txProgressHide();
  if (!ok || sheetGen !== gen) return;
  open();
}

/** A descriptor for an EVM token on a NON-active chain (Explore /
 * search catalogue entries): the token page shows it not-held;
 * Send/Swap switch the network first, then open the pre-scoped
 * flow on the freshly loaded chain. */
function evmCatalogDesc(netKey, t) {
  const net = NETWORKS[netKey];
  const row = { symbol: t.symbol, name: t.name || t.symbol, amount: "0", address: t.address || null, decimals: t.decimals, verified: t.verified !== false };
  return {
    family: "evm", row, chainLabel: net.name, scopeKey: "evm:" + netKey,
    identLabel: t.address ? "Contract address" : null, ident: t.address || null,
    price: null,
    extras: t.address ? { cgPlatform: cgPlatformForChain(net.chainId), address: t.address, cgId: null } : { cgId: cgIdForSymbol(net.priceSym || t.symbol) },
    send: async () => { await openAfterNetworkSwitch(netKey, () => openEvmSendSheet({ address: t.address || null })); },
    swap: async () => { await openAfterNetworkSwitch(netKey, () => { pendingSwapFrom = { netKey, address: t.address || null }; $("actSwap").click(); }); },
  };
}

/** A token-page descriptor for the RIF smart wallet's RBTC
 *  row (§154): its own page, its own identity (the smart wallet
 *  address, tap-to-copy), and its own actions — Send opens the
 *  relayed smart-wallet send sheet, Swap opens the honest
 *  not-available sheet (Rootstock's swap routes fund their
 *  locks from the plain account; the working path is one
 *  relayed send first), Receive shows the smart wallet's own
 *  address. The note states plainly where this RBTC sits and
 *  that a relay fee applies to sends. `scoped` marks the
 *  non-active-chain variant (its descriptor is kept, not
 *  rebuilt, while the page is open — the evmChainRowDesc
 *  discipline); the active-chain variant carries no scopeKey
 *  so refreshTokenPageDesc rebuilds it from live rows. */
function rifSmartWalletDesc(b, netKey, scoped) {
  const net = NETWORKS[netKey];
  const sw = b.smartWalletAddress || (wallet ? rifSmartWalletAddress(wallet.address) : null);
  const row = { ...b, smartWalletAddress: sw };
  const price = priceOfRow(row, prices[net.priceSym]);
  return {
    family: "evm", row, chainLabel: net.name + " · Smart wallet",
    ...(scoped ? { scopeKey: "evm:" + netKey } : {}),
    identLabel: "Smart wallet address", ident: sw,
    price: price != null ? price : null,
    extras: { cgId: cgIdForSymbol(net.priceSym || b.symbol) },
    note: "This RBTC sits in your RIF Relay smart wallet on Rootstock — the contract wallet your own Fluid key controls, where payouts from Bitcoin-family swaps land. It is separate from your plain Rootstock account's RBTC. Sending it runs through the RIF Relay: a relay submits the send for you and takes a small fee out of the smart wallet, estimated live and shown before you confirm.",
    send: () => openRifSendSheet(row),
    swap: () => openRifSwapInfoSheet(row),
    receive: () => openRifReceiveSheet(row),
  };
}

/** A token-page descriptor for a HELD row on a NON-active EVM
 *  chain (§147 — the All page's per-network rows): the page shows
 *  the balance the per-network read proved; Send/Swap switch the
 *  network first (which re-reads the chain live), then open the
 *  pre-scoped flow — the same discipline as the catalogue
 *  descriptor, carrying the real held row instead of a zero. */
function evmChainRowDesc(netKey, b) {
  if (b.rifSmartWallet) return rifSmartWalletDesc(b, netKey, true);
  const net = NETWORKS[netKey];
  const price = evmRowPriceUsd(b, prices[net.priceSym]);
  return {
    family: "evm", row: b, chainLabel: net.name, scopeKey: "evm:" + netKey,
    identLabel: b.address ? "Contract address" : null, ident: b.address || null,
    price: price != null ? price : null,
    extras: b.address
      ? { cgPlatform: cgPlatformForChain(net.chainId), address: b.address, cgId: b.verified === false ? null : cgIdForSymbol(b.symbol) }
      : { cgId: cgIdForSymbol(net.priceSym || b.symbol) },
    send: async () => { await openAfterNetworkSwitch(netKey, () => openEvmSendSheet({ address: b.address || null })); },
    swap: async () => { await openAfterNetworkSwitch(netKey, () => { pendingSwapFrom = { netKey, address: b.address || null }; $("actSwap").click(); }); },
  };
}

/** Refresh an open token page's descriptor from the freshest
 * rows (spec §6: the price refreshes while the page is open).
 * Descriptors for the detail-capable families rebuild from the
 * current balance arrays by address + symbol; scalars rebuild
 * from their live globals. Anything else keeps its descriptor. */
function refreshTokenPageDesc() {
  const st = tokenPageState; if (!st || !st.desc || !st.desc.row) return;
  const d = st.desc;
  const same = (b) => b && (b.address || null) === (d.row.address || null) && b.symbol === d.row.symbol && !!b.rifSmartWallet === !!d.row.rifSmartWallet;
  try {
    if (d.family === "evm" && !String(d.scopeKey || "").startsWith("evm:")) { const b = balances.find(same); if (b) st.desc = evmDetailDesc(b); }
    else if (d.family === "tron") { const b = tronBalances.find(same); if (b) st.desc = tronDetailDesc(b); }
    else if (d.family === "solana") { const b = solBalances.find(same); if (b) st.desc = solanaDetailDesc(b); }
    else if (d.family === "sui") { const b = suiBalances.find(same); if (b) st.desc = suiDetailDesc(b); }
    else if (["bitcoin", "litecoin", "dogecoin", "bitcoincash", "cardano", "zcash", "dash"].includes(d.family)) st.desc = scalarTokenDesc(d.family);
  } catch { /* keep the existing descriptor */ }
}
/** Open the token page (spec rev5 §6) for a descriptor shaped
 * like the detail descriptors above. The page replaces the home
 * surface inside the Assets tab; Back returns to where the tap
 * came from (home / Explore / search). */
function openTokenPage(desc, returnTo = "home") {
  tokenPageState = { desc, rangeDays: 1, returnTo };
  renderTokenPage();
  const tv = $("tokenView"), hm = $("homeMain"), ev = $("exploreView");
  if (tv) tv.classList.remove("hidden");
  if (hm) hm.classList.add("hidden");
  if (ev) ev.classList.add("hidden"); // closeTokenPage restores it when returnTo is "explore"
  if (tv) tv.scrollTop = 0;
}
function closeTokenPage() {
  const st = tokenPageState; tokenPageState = null; tokenPageSeq++;
  const tv = $("tokenView"), hm = $("homeMain"), ev = $("exploreView");
  if (tv) tv.classList.add("hidden");
  if (st && st.returnTo === "explore" && ev) { ev.classList.remove("hidden"); return; }
  if (hm) hm.classList.remove("hidden");
}
/** The trust identity of a token-page descriptor (§146):
 *  the family + the on-chain id the verdict cache keys on. */
function tokenPageTrustId(d) {
  if (!d) return null;
  if (d.family === "evm") return d.ident && !(d.row && d.row.rifSmartWallet) ? { chainKey: networkKey, tokenId: d.ident } : null;
  if (d.family === "stellar") { const iss = (d.row && d.row.issuer) || null; return iss ? { chainKey: "stellar", tokenId: iss } : null; }
  if (["solana", "sui", "ton", "tron", "aptos", "near", "polkadot"].includes(d.family)) return d.ident ? { chainKey: d.family, tokenId: d.ident } : null;
  return null;
}
/** The token page's trust line (§146): the badge, WHICH
 *  source flagged or verified the token (a report to the
 *  operator is checkable in one look), the one-line reason,
 *  and RugCheck's named risks on Solana — displayed, never
 *  scored into the verdict. A fresh fetch lands async; if it
 *  changes the verdict the page re-renders so the scam price
 *  suppression below follows the newest word. */
function paintTokenTrust(st) {
  const id = tokenPageTrustId(st.desc);
  if (!id) return;
  const paint = () => {
    const host = $("tdTrust");
    if (!host || tokenPageState !== st) return;
    const v = resolveTokenTrustSync(id.chainKey, id.tokenId);
    if (!v || v.source === "native" || v.verdict === "unknown") { host.innerHTML = ""; return; }
    if (v.verdict === "scam") {
      host.innerHTML = `<p class="tag" style="margin-top:10px"><span class="tchip scam">Scam</span> Flagged by ${esc(tokenTrustSourceLabel(v.source) || "a trust registry")} — ${esc(tokenTrustReasonLine(v))} Fluid won't swap this token; you can still send it.</p>`;
    } else {
      const risks = Array.isArray(v.risks) && v.risks.length ? `<br>Risks noted by RugCheck: ${v.risks.map(r => esc(r.name)).join(", ")}.` : "";
      host.innerHTML = `<p class="tag" style="margin-top:10px"><span class="tchip verified">Verified</span>${tokenTrustSourceLabel(v.source) ? ` Verified by ${esc(tokenTrustSourceLabel(v.source))}.` : ""}${risks}</p>`;
    }
  };
  paint();
  const before = resolveTokenTrustSync(id.chainKey, id.tokenId);
  fetchTokenTrust(id.chainKey, id.tokenId).then(() => {
    if (tokenPageState !== st) return;
    const after = resolveTokenTrustSync(id.chainKey, id.tokenId);
    if ((after && after.verdict) !== (before && before.verdict)) { renderTokenPage(); return; }
    paint();
  }).catch(() => {});
}
function renderTokenPage() {
  const st = tokenPageState; if (!st) return;
  const d = st.desc, b = d.row;
  const host = $("tokenView"); if (!host) return;
  const seq = ++tokenPageSeq;
  const title = b.name && b.name !== b.symbol ? b.name : b.symbol;
  const held = b.amount != null && Number(b.amount) > 0;
  const failed = b.amount == null;
  // Token trust (§146): a Scam-tagged token shows no fiat
  // value, no price line and no chart — its pairs quote
  // fantasy prices, and none of them are presented as fact.
  const trustId = tokenPageTrustId(d);
  const pageScam = trustId ? trustScamActive(trustId.chainKey, trustId.tokenId) : false;
  const valLine = !pageScam && d.price != null && held ? usd(Number(b.amount) * d.price) : null;
  const hasExtrasRoute = !!(!pageScam && d.extras && (d.extras.address || d.extras.cgId));
  const decimals = b.decimals != null ? Number(b.decimals) : null;
  host.innerHTML = `
    <div class="xhead"><button class="xback" id="tdBack" aria-label="Back">‹</button><b class="t-title">${esc(title)}</b>${b.verified === false ? ` <span class="vchip">UNVERIFIED</span>` : ""}</div>
    <p class="tag" style="margin:2px 0 0">${esc(b.symbol)} · ${esc(d.chainLabel)}</p>
    <p style="margin:12px 0 2px"><b style="font-size:22px">${failed ? "—" : fmt(b.amount)} ${esc(b.symbol)}</b></p>
    ${failed ? `<p class="tag">This balance couldn't load right now.</p>` : (valLine ? `<p class="tag">${esc(valLine)}</p>` : "")}
    ${!held && !failed ? `<p class="tag">Not held</p>` : ""}
    ${!pageScam && d.price != null ? `<p class="tag">Price: <b>${esc(tdPriceText(d.price))}</b> per ${esc(b.symbol)}</p>` : ""}
    <div id="tdChart">${hasExtrasRoute ? (st.chartDone === st.rangeDays ? (st.chartHtml || "") : `<p class="tag">Loading price chart…</p>`) : ""}</div>
    <div id="tdMarket">${st.chartDone === st.rangeDays ? (st.marketHtml || "") : ""}</div>
    ${d.ident ? `<label class="tag" style="display:block;margin-top:12px">${esc(d.identLabel || "Contract address")}</label>
      <p class="seed" id="tdIdent" style="word-break:break-all;cursor:pointer" title="Tap to copy">${esc(d.ident)}</p>
      ${decimals != null ? `<p class="tag">Decimals: ${decimals}</p>` : ""}`
    : `<p class="tag" style="margin-top:12px">This is the network's native asset — it has no contract address.</p>`}
    <div id="tdTrust"></div>
    <div id="tdMoves"></div>
    ${(() => { const pk = d.family === "evm" ? String(d.scopeKey || "").replace(/^evm:/, "") : d.family; return swapInboundPaused(pk) ? `<p class="tag" style="color:var(--warn);margin-top:12px">Swaps into ${esc(d.chainLabel)} are paused in Fluid: Fluid can't swap back out of ${esc(d.chainLabel)} yet, so value swapped in could only leave again by a plain send. Holding, sending and receiving work as normal.</p>` : ""; })()}
    ${d.note ? `<p class="tag" style="margin-top:12px">${esc(d.note)}</p>` : ""}
    <div style="margin-top:16px">
      ${d.swap ? `<button class="btn" id="tdSwap" style="width:100%">Swap</button>` : ""}
      <div style="display:flex;gap:8px;margin-top:8px">
        <button class="btn ghost" id="tdSend" style="flex:1">Send</button>
        <button class="btn ghost" id="tdReceive" style="flex:1">Receive</button>
        ${d.move ? `<button class="btn ghost" id="tdMove" style="flex:1">Move to ${esc(NETWORKS[d.movePair.toChainKey]?.name || "Ethereum")}</button>` : ""}
      </div>
    </div>`;
  $("tdBack").onclick = () => closeTokenPage();
  const identEl = $("tdIdent");
  if (identEl) identEl.onclick = () => { copyText(d.ident, identEl); toast("Address copied"); };
  $("tdSend").onclick = () => d.send();
  const swapBtn = $("tdSwap");
  if (swapBtn && d.swap) swapBtn.onclick = () => d.swap();
  const moveBtn = $("tdMove");
  if (moveBtn && d.move) moveBtn.onclick = () => d.move();
  $("tdReceive").onclick = () => {
    if (d.receive) { d.receive(); return; }
    if (d.scopeKey && d.scopeKey !== viewKey && !String(d.scopeKey).startsWith("evm:")) { viewKey = d.scopeKey; saveViewKey(); renderMain(); }
    $("actReceive").click();
  };
  if (d.movePair) paintTokenMoves(d.movePair);
  if (hasExtrasRoute) { wireTdRanges(st); if (st.chartDone !== st.rangeDays) loadTokenChart(seq, st); }
  paintTokenTrust(st);
}
/** Range-switch wiring for the token page chart (24H/7D/1M/1Y):
 * switching re-renders the page, which reloads the chart for the
 * new range (the settled range's html is cached on the state, so
 * balance-driven repaints never refetch). */
function wireTdRanges(st) {
  const host = $("tokenView"); if (!host) return;
  host.querySelectorAll("[data-tdrange]").forEach(btn => btn.onclick = () => {
    st.rangeDays = Number(btn.dataset.tdrange);
    renderTokenPage();
  });
}
/** The token page's chart block: range-switchable (24H/7D/1M/1Y)
 * via core's market-extras fetch (CoinGecko market_chart days).
 * An unpriced token gets NO chart section at all (spec §6/§7) —
 * the block simply empties. */
function loadTokenChart(seq, st) {
  const d = st.desc;
  fetchTokenMarketExtras({ ...d.extras, days: st.rangeDays }).then(x => {
    if (seq !== tokenPageSeq || !tokenPageState || tokenPageState !== st) return;
    // The settled range's html is cached on the state: repaint
    // cycles (every family read repaints) reuse it instead of
    // refetching, and an unpriced token settles to NO chart
    // section at all (spec §6/§7).
    if (x.history && x.history.length) {
      const vals = x.history.map(p => p.p);
      const label = st.rangeDays === 1 ? "last 24 hours" : st.rangeDays === 7 ? "last 7 days" : st.rangeDays === 30 ? "last 30 days" : "last year";
      st.chartHtml = `<div class="tdranges">${[[1, "24H"], [7, "7D"], [30, "1M"], [365, "1Y"]].map(([dd, ll]) =>
        `<button data-tdrange="${dd}" class="${st.rangeDays === dd ? "on" : ""}">${ll}</button>`).join("")}</div>`
        + `<label class="tag" style="display:block;margin-top:6px">Price — ${label}</label>`
        + sparklineSvg(x.history)
        + `<p class="tag">Low ${esc(tdPriceText(Math.min(...vals)))} · High ${esc(tdPriceText(Math.max(...vals)))}</p>`;
    } else st.chartHtml = "";
    const lines = [];
    if (x.marketCapUsd != null) lines.push(`Market cap: <b>${esc(usd(x.marketCapUsd))}</b>`);
    if (x.volume24hUsd != null) lines.push(`Volume (24h): <b>${esc(usd(x.volume24hUsd))}</b>`);
    st.marketHtml = lines.length ? `<p class="tag">${lines.join("<br>")}</p>` : "";
    st.chartDone = st.rangeDays;
    const chartHost = $("tdChart"), mktHost = $("tdMarket");
    if (chartHost) { chartHost.innerHTML = st.chartHtml; wireTdRanges(st); }
    if (mktHost) mktHost.innerHTML = st.marketHtml;
  }).catch(() => {
    if (seq === tokenPageSeq && tokenPageState === st) { st.chartDone = st.rangeDays; st.chartHtml = ""; st.marketHtml = ""; }
    if (seq === tokenPageSeq && $("tdChart")) $("tdChart").innerHTML = "";
  });
}

/** Assets search (spec rev5 §5): token name/symbol across all
 * chains + chain names. Held results first with live balances,
 * then unheld (curated catalogues + family natives); a chain-name
 * match leads with a row that jumps the pager to that chain's
 * page. Results exist only while a query is typed. */
function paintHomeSearch() {
  const host = $("homeSearchResults"); if (!host) return;
  const q = homeSearchQuery.trim().toLowerCase();
  const tab = $("tab-wallet");
  if (!q) { host.classList.add("hidden"); host.innerHTML = ""; if (tab) tab.classList.remove("searching"); return; }
  host.classList.remove("hidden");
  if (tab) tab.classList.add("searching");
  const matches = (sym, name) => String(sym || "").toLowerCase().includes(q) || String(name || "").toLowerCase().includes(q);
  let html = "";
  // Chain-name matches first: tapping lands the user ON the
  // chain (§158) — a chain with a page commits the pager to it,
  // an EVM chain switches the network, and a family with no
  // page yet earns one from the tap itself (jumpToChainPage).
  // Before §158 a pageless family routed into Explore instead,
  // so the chain view opened under an "All networks" hero.
  const chainHits = homeScopes.filter(s => s.key !== "all" && String(s.name || "").toLowerCase().includes(q))
    .map(s => ({ key: s.key, name: s.name || s.key }));
  for (const k of Object.keys(NETWORKS)) {
    if (k === networkKey || chainHits.some(h => h.key === "evm:" + k)) continue;
    if (NETWORKS[k].name.toLowerCase().includes(q)) chainHits.push({ key: "evm:" + k, name: NETWORKS[k].name });
  }
  for (const m of RECEIVE_NETWORKS) {
    if (m.id === "evm" || m.id === "lightning" || chainHits.some(h => h.key === m.id)) continue;
    if (String(m.name || "").toLowerCase().includes(q)) chainHits.push({ key: m.id, name: m.name });
  }
  for (const s of chainHits) {
    html += `<div class="row" data-chainjump="${esc(s.key)}">
      <span class="logowrap"><span class="coin" style="background:#3b4a7a">${esc(String(s.name || s.key).slice(0, 1).toUpperCase())}</span></span>
      <span class="grow"><b class="rname">${esc(s.name || s.key)}</b><small>Chain — tap to open its page</small></span>
      <span>›</span></div>`;
  }
  // Held tokens (from the last paint's groups), badged + wired
  // exactly like the All page's rows.
  badgeAllCtx = true;
  const heldHtml = [];
  for (const g of homeGroups) {
    if (g.key === "lightning") continue;
    for (const it of g.items || []) {
      const b = it.b || {};
      if (matches(b.symbol, b.name)) heldHtml.push(it.render());
    }
  }
  badgeAllCtx = null;
  if (heldHtml.length) html += `<p class="tag" style="margin:10px 0 2px">Held</p>` + heldHtml.join("");
  // Unheld: family natives not currently held + the curated EVM
  // catalogues (active chain's rows are the held ones above; the
  // other chains' catalogues are Explore's source too).
  const unheld = [];
  const seen = new Set();
  const pushUnheld = (desc, sym, name, chainLabel) => {
    const k = (desc.family || "") + "|" + (desc.row.address || desc.row.symbol || "") + "|" + chainLabel;
    if (seen.has(k)) return; seen.add(k);
    unheld.push({ desc, sym, name, chainLabel });
  };
  for (const m of RECEIVE_NETWORKS) {
    if (m.id === "evm" || m.id === "lightning") continue;
    const nat = FAMILY_NATIVE_SYM[m.id];
    if (!nat || !matches(nat, m.name)) continue;
    const heldHere = (homeGroups.find(g => g.key === m.id)?.items || []).some(it => it.b && it.b.symbol === nat && !it.b.address);
    if (!heldHere) pushUnheld(familyTokenDesc(m.id, { symbol: nat, name: m.name, amount: "0", verified: true }), nat, m.name, m.name);
  }
  const heldOnChain = (kk, addr) => {
    const rows = kk === networkKey ? balances : ((evmChainState.get(kk) || {}).rows || []);
    return rows.some(b => b.address && b.address.toLowerCase() === addr);
  };
  for (const k of Object.keys(NETWORKS)) {
    const net = NETWORKS[k];
    for (const t of net.tokens || []) {
      if (!matches(t.symbol, t.symbol)) continue;
      if (t.address && heldOnChain(k, t.address.toLowerCase())) continue;
      pushUnheld(evmCatalogDesc(k, t), t.symbol, t.symbol, net.name);
    }
    const natSym = net.symbol;
    if (matches(natSym, net.name) && k !== networkKey
      && !((evmChainState.get(k) || {}).rows || []).some(b => !b.address && Number(b.amount) > 0)) {
      pushUnheld(evmCatalogDesc(k, { symbol: natSym, name: net.name, address: null, decimals: 18 }), natSym, net.name, net.name);
    }
  }
  if (unheld.length) {
    html += `<p class="tag" style="margin:10px 0 2px">Not held</p>` + unheld.map((u, i) => `<div class="row" data-unheld="${i}">
      <span class="logowrap">${tokenLogoHtml({ symbol: u.sym, address: u.desc.row.address }, u.desc.family === "evm" ? "evm" : u.desc.family)}</span>
      <span class="grow"><b class="rname">${esc(u.name || u.sym)}</b><small>${esc(u.sym)} · ${esc(u.chainLabel)}</small></span>
      <span class="amt"><b>0</b><small></small></span></div>`).join("");
  }
  host.innerHTML = html || `<p class="tag" style="padding:10px 0">No tokens or chains match.</p>`;
  wireHomeRows(host);
  host.querySelectorAll("[data-chainjump]").forEach(r => r.onclick = () => {
    const key = r.dataset.chainjump;
    clearHomeSearch();
    jumpToChainPage(key);
  });
  host.querySelectorAll("[data-unheld]").forEach(r => r.onclick = () => {
    const u = unheld[Number(r.dataset.unheld)];
    if (u) openTokenPage(u.desc, "home");
  });
}
function clearHomeSearch() {
  homeSearchQuery = "";
  const inp = $("homeSearch"); if (inp) inp.value = "";
  const clr = $("homeSearchClear"); if (clr) clr.classList.add("hidden");
  paintHomeSearch();
}
{
  const inp = $("homeSearch");
  if (inp) inp.addEventListener("input", () => {
    homeSearchQuery = inp.value;
    const clr = $("homeSearchClear"); if (clr) clr.classList.toggle("hidden", !inp.value);
    paintHomeSearch();
  });
  const clr = $("homeSearchClear");
  if (clr) clr.onclick = () => clearHomeSearch();
  const line = $("exploreLine");
  if (line) line.onclick = () => openExplore();
}

/** Explore (spec rev5 §9): the ONLY surface besides search that
 * enumerates chains — two exhaustive A–Z sections (chains you
 * hold, chains you don't), each chain row opening a chain view
 * listing its curated tokens (held first with balances, then the
 * rest) with the pager's jump for chains that have a page. */
function openExplore() {
  const ev = $("exploreView"), hm = $("homeMain"), tv = $("tokenView");
  if (!ev) return;
  renderExplore();
  ev.classList.remove("hidden");
  if (hm) hm.classList.add("hidden");
  if (tv) tv.classList.add("hidden");
  ev.scrollTop = 0;
}
function closeExplore() {
  const ev = $("exploreView"), hm = $("homeMain");
  if (ev) ev.classList.add("hidden");
  if (hm) hm.classList.remove("hidden");
}
function exploreChains() {
  // { key, name, held, scopeKey|null, netKey|null, familyId }
  const out = [];
  const heldKeys = new Set(homeGroups.filter(g => (g.items || []).some(it => it.amount == null || Number(it.amount) > 0)).map(g => g.key));
  for (const k of Object.keys(NETWORKS)) {
    out.push({ key: "evm:" + k, name: NETWORKS[k].name, held: k === networkKey ? heldKeys.has("evm") : heldKeys.has("evm:" + k), scopeKey: k === networkKey ? "evm" : "evm:" + k, netKey: k, familyId: "evm" });
  }
  for (const m of RECEIVE_NETWORKS) {
    if (m.id === "evm" || m.id === "lightning") continue;
    out.push({ key: m.id, name: m.name, held: heldKeys.has(m.id), scopeKey: m.id, netKey: null, familyId: m.id });
  }
  // RECEIVE_NETWORKS already carries every Cosmos chain (it
  // spreads COSMOS_CHAINS into its own list above), so this
  // pass is a SECOND source for the same keys — dedupe at the
  // merge, or every Cosmos chain renders twice in Explore
  // (build-6/7 walks: Celestia…Sei, adjacent duplicate rows).
  const seenChainKeys = new Set(out.map(c => c.key));
  for (const c of COSMOS_CHAINS) {
    if (seenChainKeys.has(c.key)) continue;
    seenChainKeys.add(c.key);
    out.push({ key: c.key, name: c.name, held: heldKeys.has(c.key), scopeKey: c.key, netKey: null, familyId: c.key });
  }
  return out;
}
function renderExplore() {
  const host = $("exploreView"); if (!host) return;
  const chains = exploreChains();
  const byName = (a, b) => a.name.localeCompare(b.name);
  const held = chains.filter(c => c.held).sort(byName);
  const rest = chains.filter(c => !c.held).sort(byName);
  const rowFor = (c) => `<div class="row" data-xchain="${esc(c.key)}">
      <span class="logowrap"><span class="coin" style="background:#3b4a7a">${esc(c.name.slice(0, 1).toUpperCase())}</span></span>
      <span class="grow"><b class="rname">${esc(c.name)}</b><small>${c.held ? "Held" : "Not held"}</small></span>
      <span>›</span></div>`;
  host.innerHTML = `
    <div class="xhead"><button class="xback" id="xBack" aria-label="Back">‹</button><b class="t-title">Explore</b></div>
    ${held.length ? `<p class="tag" style="margin:10px 0 2px">Chains you hold</p>` + held.map(rowFor).join("") : ""}
    <p class="tag" style="margin:10px 0 2px">Chains you don't hold yet</p>
    ${rest.map(rowFor).join("")}`;
  $("xBack").onclick = () => closeExplore();
  host.querySelectorAll("[data-xchain]").forEach(r => r.onclick = () => renderExploreChain(r.dataset.xchain));
}
function renderExploreChain(key) {
  const host = $("exploreView"); if (!host) return;
  const c = exploreChains().find(x => x.key === key);
  if (!c) return;
  let rowsHtml = "";
  let jumpKey = null;
  if (c.netKey) {
    const net = NETWORKS[c.netKey];
    const isActive = c.netKey === networkKey;
    const heldToks = isActive ? balances.filter(b => b.address) : [];
    const heldAddrs = new Set(heldToks.map(b => (b.address || "").toLowerCase()));
    badgeAllCtx = false;
    rowsHtml = heldToks.map(b => tokenRowHtml(b, rowUsdValue(b, evmRowPriceUsd(b, prices[net.priceSym])), net.name, `data-xevm="${balances.indexOf(b)}"`, "evm")).join("");
    badgeAllCtx = null;
    rowsHtml += (net.tokens || []).filter(t => !heldAddrs.has((t.address || "").toLowerCase())).map((t, i) => `<div class="row" data-xunheld="${i}">
      <span class="logowrap">${tokenLogoHtml({ symbol: t.symbol, address: t.address }, "evm")}</span>
      <span class="grow"><b class="rname">${esc(t.symbol)}</b><small>${esc(t.symbol)} · ${esc(net.name)}</small></span>
      <span class="amt"><b>0</b><small></small></span></div>`).join("");
    if (!heldToks.length && !(net.tokens || []).length) rowsHtml = `<p class="tag" style="padding:10px 0">No curated tokens listed for this chain yet.</p>`;
    jumpKey = c.scopeKey;
    host.innerHTML = `
      <div class="xhead"><button class="xback" id="xBack2" aria-label="Back">‹</button><b class="t-title">${esc(net.name)}</b></div>
      ${rowsHtml}
      ${jumpKey ? `<button class="btn ghost" id="xJump" style="width:100%;margin-top:10px">Open the ${esc(net.name)} page</button>` : ""}`;
    $("xBack2").onclick = () => renderExplore();
    host.querySelectorAll("[data-xevm]").forEach(r => r.onclick = () => {
      const b = balances[Number(r.dataset.xevm)];
      if (b) openTokenPage(evmDetailDesc(b), "explore");
    });
    host.querySelectorAll("[data-xunheld]").forEach(r => r.onclick = () => {
      const t = (net.tokens || []).filter(x => !heldAddrs.has((x.address || "").toLowerCase()))[Number(r.dataset.xunheld)];
      if (t) openTokenPage(evmCatalogDesc(c.netKey, t), "explore");
    });
  } else {
    const g = homeGroups.find(x => x.key === c.key);
    badgeAllCtx = false;
    rowsHtml = g ? g.html : "";
    badgeAllCtx = null;
    if (!rowsHtml || !c.held) {
      const nat = FAMILY_NATIVE_SYM[c.familyId];
      rowsHtml = nat ? `<div class="row" data-xnat="1">
        <span class="logowrap">${tokenLogoHtml({ symbol: nat }, c.familyId)}</span>
        <span class="grow"><b class="rname">${esc(nat)}</b><small>${esc(nat)} · ${esc(c.name)}</small></span>
        <span class="amt"><b>0</b><small></small></span></div>` : `<p class="tag" style="padding:10px 0">Nothing listed here yet.</p>`;
      // §158: the not-held branch carries the same "Open the
      // page" jump as the held branch — before, it returned
      // here with no path that scopes the wallet to the chain
      // at all (the search dead-end Ethuram hit on Sui).
      host.innerHTML = `
        <div class="xhead"><button class="xback" id="xBack2" aria-label="Back">‹</button><b class="t-title">${esc(c.name)}</b></div>
        ${rowsHtml}
        <button class="btn ghost" id="xJump" style="width:100%;margin-top:10px">Open the ${esc(c.name)} page</button>`;
      $("xBack2").onclick = () => renderExplore();
      const natEl = host.querySelector("[data-xnat]");
      if (natEl && nat) natEl.onclick = () => openTokenPage(familyTokenDesc(c.familyId, { symbol: nat, name: c.name, amount: "0", verified: true }), "explore");
      const jump0 = host.querySelector("#xJump");
      if (jump0) jump0.onclick = () => { closeExplore(); jumpToChainPage(c.scopeKey); };
      wireHomeRows(host);
      return;
    }
    host.innerHTML = `
      <div class="xhead"><button class="xback" id="xBack2" aria-label="Back">‹</button><b class="t-title">${esc(c.name)}</b></div>
      ${rowsHtml}
      <button class="btn ghost" id="xJump" style="width:100%;margin-top:10px">Open the ${esc(c.name)} page</button>`;
    $("xBack2").onclick = () => renderExplore();
    wireHomeRows(host);
  }
  const jump = $("xJump");
  if (jump) jump.onclick = () => {
    closeExplore();
    jumpToChainPage(jumpKey || c.scopeKey);
  };
}

// ---------- chain discovery (Phase 0: gated EVM auto-discovery) ----------
// The 15 built-ins stay canonical. Discovered chains (gated in core:
// active, no reused ids, no testnets, real TVL) persist on
// this device, refresh every 24h, and are fingerprint-checked with
// probeChain before the wallet ever switches to one. Discovery runs in
// the background after unlock and can never break the wallet — if every
// source fails, the built-ins simply carry on.
let discoveredChains = {};   // key -> gated entry produced by gateChains
let chainsCache = null;      // parsed fluid_chains_v1 payload
let discoveryRunning = false;

function applyDiscovered(list) {
  discoveredChains = {};
  const reg = {};
  for (const d of list || []) {
    if (!d || !d.key || !d.rpc || BUILTIN_CHAIN_IDS.has(d.chainId)) continue;
    discoveredChains[d.key] = d;
    reg[d.key] = { name: d.name, chainId: d.chainId, symbol: d.symbol, priceSym: d.symbol,
      rpc: d.rpc, explorer: d.explorer, tokens: d.tokens || [], discovered: true };
  }
  registerNetworks(reg);
}
function loadStoredChains() {
  try { chainsCache = JSON.parse(localStorage.getItem(CHAINS_KEY) || "null"); } catch { chainsCache = null; }
  if (chainsCache && Array.isArray(chainsCache.chains)) applyDiscovered(chainsCache.chains);
}
async function discoverChains() {
  if (discoveryRunning) return;
  if (chainsCache && Date.now() - (chainsCache.fetchedAt || 0) < 24 * 3600 * 1000) return;
  discoveryRunning = true;
  try {
    const gated = gateChains(await fetchEvmChainSources());
    if (gated.length) {
      // Keep stable-token lists fetched lazily in earlier sessions.
      const oldById = new Map(Object.values(discoveredChains).map(d => [d.chainId, d]));
      for (const d of gated) {
        const old = oldById.get(d.chainId);
        if (old && old.tokens) { d.tokens = old.tokens; d.tokensLoaded = true; }
      }
      chainsCache = { fetchedAt: Date.now(), chains: gated };
      try { localStorage.setItem(CHAINS_KEY, JSON.stringify(chainsCache)); } catch { /* full/blocked storage — run uncached */ }
      applyDiscovered(gated);
    }
  } catch { /* every source failed — the built-ins carry on regardless */ }
  discoveryRunning = false;
}
/** Lazily fetch a discovered chain's USDC/USDT (CoinGecko list) the first time it
 *  is selected; the result is cached on the entry, in the live registry
 *  and in local storage. Built-ins and already-loaded chains are no-ops. */
async function ensureStableTokens(key) {
  const d = discoveredChains[key];
  if (!d || d.tokensLoaded) return;
  const toks = await fetchStableTokens(d.chainId);
  if (toks === null) return; // lookup failed — leave unloaded so a later selection retries
  d.tokens = toks; d.tokensLoaded = true;
  if (NETWORKS[key]) NETWORKS[key].tokens = toks;
  try {
    const s = JSON.parse(localStorage.getItem(CHAINS_KEY) || "null");
    const rec = s && (s.chains || []).find(c => c.key === key);
    if (rec) { rec.tokens = toks; rec.tokensLoaded = true; localStorage.setItem(CHAINS_KEY, JSON.stringify(s)); chainsCache = s; }
  } catch { /* cache write is best-effort */ }
  if (key === networkKey) renderMain();
}
loadStoredChains();

// ---------- universal tokens: EVM discovery on the ACTIVE chain ----------
// Runs in the background after the base balances paint (renderMain).
// Custom tokens merge first (a handful of direct reads); then the
// active chain's CoinGecko list is scanned for positive balances via
// Multicall3. Only the ACTIVE chain is ever scanned — never the whole
// universe. Scan results are session-cached per chain for 5 minutes;
// the CoinGecko list itself is cached on-device per chain for 24h
// (see cgCacheGet — up to three chains kept).
const evmScanCache = new Map(); // chainId -> { at, status, rows }
let evmHydrateSeq = 0;
async function cgTokensForChain(chainId) {
  const cached = cgCacheGet(chainId);
  if (cached) return cached;
  const list = await fetchChainTokenList(chainId);
  if (list) cgCacheSet(chainId, list);
  return list;
}
function mergeEvmRows(customRows, scannedRows) {
  const base = balances.filter(b => !b.custom && !b.scanned);
  const seen = new Set(base.map(b => (b.address || "").toLowerCase()));
  const extra = [];
  for (const r of [...customRows, ...scannedRows]) {
    const k = (r.address || "").toLowerCase();
    if (!k || seen.has(k)) continue; // curated/native identity wins; discovered rows never duplicate it
    seen.add(k);
    extra.push(r.custom ? r : { ...r, scanned: true });
  }
  balances = [...base, ...extra];
  paintAssets();
}
/* ---------- per-network EVM reads (§147, 2026-11-17) ----------
 * The All page's promise is every chain's holdings, but the EVM
 * balance machinery above reads only the ACTIVE network. These
 * functions give every OTHER EVM chain with on-device evidence
 * the same honest read at open: native + curated from the
 * balance read, plus the chain's ever-held/custom records via
 * the small known-token scan — never the full CoinGecko list
 * scan (that stays active-chain-only, as documented there). */
/** On-device evidence that a chain may hold something: an
 *  ever-held or custom token record (the census's own test). */
function evmChainEvidence(k) {
  try { return loadHeldTokens(NETWORKS[k].chainId).length > 0 || loadCustomTokens(NETWORKS[k].chainId).length > 0; }
  catch { return false; }
}
/** Price held EVM rows no list priced (§155, 2026-11-18):
 *  CoinGecko by-contract first — the same source whose chain
 *  list verifies these tokens, and the only source that prices
 *  real held long-tail tokens at all (DexScreener returned
 *  pairs:null for LADYS on Arbitrum while CG's by-contract
 *  endpoint priced it) — then DexScreener for whatever CG does
 *  not track. Mutates the rows' priceUsd in place; returns true
 *  when any price landed. Never throws: a row no source prices
 *  keeps priceUsd null and renders as a normal row with a blank
 *  fiat area — held is held, priced or not. */
async function priceHeldEvmRows(chainId, rows) {
  // Normalize first (2026-11-28 drawing-board repair): a row
  // whose priceUsd was never stamped carries an explicit null
  // from here on — "not priced by contract" is a state, not an
  // absence a symbol fallback may fill (evmRowPriceUsd's rule).
  for (const r of rows || []) if (r && r.address && r.priceUsd === undefined) r.priceUsd = null;
  const want = (rows || []).filter(r => r && r.address && r.priceUsd == null && Number(r.amount) > 0);
  if (!want.length) return false;
  let changed = false;
  try {
    const m = await getCgContractPrices(chainId, want.map(r => r.address));
    for (const r of want) {
      const p = m.get(String(r.address).toLowerCase());
      if (p != null) { r.priceUsd = p; changed = true; }
    }
  } catch { /* the DexScreener fallback below still runs */ }
  const still = want.filter(r => r.priceUsd == null);
  const dexId = dexChainIdForEvmChain(chainId);
  if (still.length && dexId) {
    try {
      const info = await getDexScreenerTokenInfo(dexId, still.map(r => r.address));
      for (const r of still) {
        const d = info.get(r.address);
        if (d && d.priceUsd != null) { r.priceUsd = d.priceUsd; changed = true; }
      }
    } catch { /* unpriced stays unpriced — an honest blank fiat area */ }
  }
  // Canonical 1:1 wrapped assets (2026-11-23 stale-price
  // defect): a pegged token no feed tracks — cbBTC is the
  // proof, CoinGecko answers {} and DexScreener has no
  // pairs for it — prices at its peg's LIVE price from this
  // render's table, never from a persisted value. The peg
  // resolves per contract (pegSymbolForToken), so a
  // same-symbol impostor cannot borrow it; if the peg
  // itself never priced, the row stays honestly unpriced.
  for (const r of still) {
    if (r.priceUsd != null) continue;
    const peg = pegSymbolForToken(chainId, r.address);
    if (peg && prices[peg] != null) { r.priceUsd = prices[peg]; changed = true; }
  }
  return changed;
}
/* §155 D1 follow-through (2026-11-18): a held row's price gets
 * more than one chance. The first pricing pass runs inside the
 * open-time request storm, where one timed-out by-contract call
 * can eat the only attempt (proven across the §155 walks: the
 * call fired at open and never landed, while the identical call
 * succeeded minutes later in a quiet session — the row sat
 * unpriced for the whole session). When the EVM chain reads
 * settle, every still-unpriced held row is priced again through
 * the same fallback stack, and the loop below keeps offering
 * further passes on a delay. Live prices only — a row that
 * still cannot be priced keeps its honest blank fiat area. */
async function repriceUnpricedHeldRows() {
  if (!wallet) return;
  const jobs = [];
  for (const [k, st] of evmChainState) {
    const net = NETWORKS[k];
    if (!net || !st || !Array.isArray(st.rows)) continue;
    const rows = st.rows.filter(r => r && r.address && r.priceUsd == null && Number(r.amount) > 0);
    if (rows.length) jobs.push(priceHeldEvmRows(net.chainId, rows));
  }
  const net = NETWORKS[networkKey];
  if (net) {
    const rows = balances.filter(r => r && r.address && r.priceUsd == null && Number(r.amount) > 0);
    if (rows.length) jobs.push(priceHeldEvmRows(net.chainId, rows));
  }
  if (!jobs.length) return;
  const changed = await Promise.all(jobs).catch(() => []);
  if (changed.some(Boolean)) paintAssets();
}
let heldRepriceLoop = null; // { wallet, rounds } while armed
function unpricedHeldRowCount() {
  let n = 0;
  for (const [, st] of evmChainState) if (st && Array.isArray(st.rows)) n += st.rows.filter(r => r && r.address && r.priceUsd == null && Number(r.amount) > 0).length;
  if (NETWORKS[networkKey]) n += balances.filter(r => r && r.address && r.priceUsd == null && Number(r.amount) > 0).length;
  return n;
}
/* The re-price loop (§155 D1, completed in the follow-through
 * release): while any held row is still unpriced, the fallback
 * stack gets another pass on a 45 s clock — armed when the
 * chain reads START, not only when they settle, because on a
 * slow network the settle itself can be minutes away (the
 * §155 walks: five runs, the price never landed inside the
 * poll windows while every quiet-session call succeeded).
 * Bounded at 8 rounds per wallet; stops the moment nothing
 * held is unpriced. */
function scheduleHeldReprice() {
  if (!wallet) return;
  if (heldRepriceLoop && heldRepriceLoop.wallet === wallet) return;
  const loop = { wallet, rounds: 0 };
  heldRepriceLoop = loop;
  const tick = async () => {
    if (heldRepriceLoop !== loop || wallet !== loop.wallet) return;
    loop.rounds++;
    await repriceUnpricedHeldRows().catch(() => {});
    if (heldRepriceLoop !== loop || wallet !== loop.wallet) return;
    if (unpricedHeldRowCount() > 0 && loop.rounds < 8) setTimeout(tick, 45000);
    else heldRepriceLoop = null;
  };
  setTimeout(tick, 45000);
}
/** One non-active chain's balance read. Throws when the base
 *  read (native + curated) fails — the caller shapes the
 *  failure — and when account-driven discovery fails outright
 *  on a chain with held evidence. When the base lands but the
 *  known-token scan refuses, the known tokens come back as
 *  amount-null rows: unknown, never silently absent. */
async function readEvmChainRows(w, k) {
  const net = NETWORKS[k], chainId = net.chainId;
  const base = await getBalances(w, k);
  const held = loadHeldTokens(chainId), custom = loadCustomTokens(chainId);
  const baseAddrs = new Set(base.map(b => String((b && b.address) || "").toLowerCase()).filter(Boolean));
  const knownByAddr = new Map();
  const addKnown = (t, isCustom) => {
    if (!t || !t.address) return;
    const a = String(t.address).toLowerCase();
    if (baseAddrs.has(a) || knownByAddr.has(a)) return;
    // The quick-read set (hydrateEvmTokens' own rule): only
    // records carrying full metadata can be read as a batch.
    if (!t.symbol || !Number.isInteger(t.decimals)) return;
    knownByAddr.set(a, { ...t, custom: isCustom });
  };
  for (const t of custom) addKnown(t, true);
  for (const t of held) addKnown(t, false);
  const known = [...knownByAddr.values()];
  let knownRows = [];
  if (known.length) {
    try {
      // A known-token read is a paint-path read (§148): it rides
      // the balance attempt budget, never the 30 s scan default.
      const scan = await scanEvmTokenBalances(k, w.address, known, { attemptTimeoutMs: BALANCE_READ_ATTEMPT_MS });
      for (const [addrLower, raw] of scan.balances) {
        const t = knownByAddr.get(addrLower);
        if (!t) continue;
        knownRows.push({ symbol: t.symbol, name: t.name || t.symbol, amount: formatTokenAmount(raw, t.decimals),
          address: t.address, decimals: t.decimals, verified: false, ...(t.custom ? { custom: true } : {}) });
      }
    } catch {
      knownRows = known.map(t => ({ symbol: t.symbol, name: t.name || t.symbol, amount: null,
        address: t.address, decimals: t.decimals, verified: false, ...(t.custom ? { custom: true } : {}) }));
    }
  }
  // Account-driven discovery (2026-11-28 repair) NO LONGER
  // rides this read (All-view paint repair, 2026-12-07): the
  // discovery enumeration (indexer + Transfer-log scan, up to
  // its 50 s deadline per chain) used to be awaited here, and a
  // discovery failure on an evidence-bearing chain threw the
  // WHOLE read away — so on the All page a chain's measured
  // native + known-token rows painted only after a minutes-long
  // log scan, or settled "couldn't load" when the scan failed,
  // while visiting the network itself painted the same rows at
  // once (the active path defers its discovery exactly this
  // way). The measured rows below are this chain's read;
  // discovery now runs as a merge tail behind the paint
  // (mergeEvmChainDiscovery, fired by hydrateEvmChains) and
  // only ever ADDS rows — the same discipline the active chain
  // has always had. A failed discovery contradicts nothing that
  // was measured, so it settles silently, never as a failed
  // chain.
  const extraRows = [...knownRows];
  // Held-row pricing + verification (§155): a known row's price
  // resolves on THIS pass — by-contract, with the balance read —
  // not from the symbol table (which cannot know long-tail
  // tokens) and not from a later scan this chain never gets.
  // Verification heals from the chain's CoinGecko list when it
  // is already cached on-device (no extra fetch on this path).
  const cgCached = cgCacheGet(chainId);
  if (cgCached) {
    const inList = new Set(cgCached.map(t => String(t.address || "").toLowerCase()));
    for (const r of extraRows) if (r.address && inList.has(r.address.toLowerCase())) r.verified = true; // CG list membership IS the verification (chainTokenVerified's rule)
  }
  // Base (curated-pin) rows price by contract here too
  // (2026-11-28): they used to ride the symbol fallback, which
  // is exactly the surface the impostor-USDG price came
  // through — every addressed row on the chain prices from
  // its own contract record or not at all.
  await priceHeldEvmRows(chainId, [...base.filter(r => r && r.address), ...knownRows]);
  return withRifSmartWalletRow(mergeEvmChainRows(base, extraRows), w, k);
}
/** The per-network discovery merge tail (2026-12-07): account-
 *  driven discovery for a chain whose measured rows have
 *  ALREADY painted (readEvmChainRows). Holdings no on-device
 *  record names — enumerated from the account itself (indexer
 *  + Transfer logs, verified on-chain in core) — merge into the
 *  chain's settled rows and repaint; their identities persist
 *  as held records so later opens read them directly in the
 *  known-token scan. Fire-and-forget from hydrateEvmChains: it
 *  never blocks the chain's own paint or the next chain's read,
 *  and any failure is silent — discovery only adds, and what
 *  the balance read measured stands either way. */
async function mergeEvmChainDiscovery(w, k, myRenderSeq) {
  const stale = () => wallet !== w || renderSeq !== myRenderSeq;
  const net = NETWORKS[k], chainId = net.chainId;
  let disc;
  try { disc = await discoverEvmAccountHoldings(k, w.address); }
  catch { return; /* nothing measured is contradicted — see readEvmChainRows */ }
  if (stale()) return;
  if (disc.holdings.length) saveHeldTokens(chainId, disc.holdings);
  const st = evmChainState.get(k);
  if (!st || st.status !== "ok" || !Array.isArray(st.rows)) return;
  const seen = new Set(st.rows.map(r => String((r && r.address) || "").toLowerCase()).filter(Boolean));
  const fresh = disc.holdings.filter(h => !seen.has(h.address.toLowerCase()));
  if (!fresh.length) return;
  const rows = fresh.map(h => ({ symbol: h.symbol, name: h.name, amount: formatTokenAmount(BigInt(h.raw), h.decimals),
    address: h.address, decimals: h.decimals, verified: false }));
  const cgCached = cgCacheGet(chainId);
  if (cgCached) {
    const inList = new Set(cgCached.map(t => String(t.address || "").toLowerCase()));
    for (const r of rows) if (inList.has(r.address.toLowerCase())) r.verified = true;
  }
  await priceHeldEvmRows(chainId, rows);
  if (stale()) return;
  const st2 = evmChainState.get(k);
  if (!st2 || st2.status !== "ok" || !Array.isArray(st2.rows)) return;
  st2.rows = mergeEvmChainRows(st2.rows, rows);
  paintAssets();
}
/** Rootstock's per-network rows gain the RIF smart wallet's
 *  RBTC row (§154), read live on the same pass: a proven
 *  balance above zero joins the chain's rows as its own
 *  labelled row; a failed smart-wallet read joins as a
 *  couldn't-load row (the chain was evidence-bearing by
 *  construction, so the balance's existence is a live question
 *  the surface must answer honestly — never a silent absence);
 *  a proven zero adds nothing (held-only rendering). Other
 *  chains pass through untouched. */
async function withRifSmartWalletRow(rows, w, k) {
  if (k !== "rootstock") return rows;
  try {
    const st = await readRifSmartWalletState(w.address);
    const row = rifSmartWalletBalanceRow(st);
    if (Number(row.amount) > 0) rows.push(row);
  } catch {
    rows.push(rifSmartWalletBalanceRow({ smartWallet: rifSmartWalletAddress(w.address) }));
  }
  return rows;
}
/** Does this wallet hold on-device evidence of a Rootstock
 *  smart-wallet payout — a Satora swap record whose payout
 *  claimed (or will claim) into the RIF smart wallet? */
function hasRifClaimEvidence() {
  try {
    return loadSatoraSwapRecords(localStorage).some(r => r && Number(r.destChainId) === 30 && String(r.htlcKind || "").toLowerCase() === "native");
  } catch { return false; }
}
/** The ACTIVE chain's smart-wallet read (§154): fires beside
 *  the base read when Rootstock is active and settles the row
 *  into `balances` — success above zero, or the couldn't-load
 *  row on failure (a failed read is unknown, never zero and
 *  never absence). A proven zero settles to no row. */
async function hydrateRifSmartWallet(w, myRenderSeq) {
  if (networkKey !== "rootstock" || !w) return;
  const stale = () => wallet !== w || renderSeq !== myRenderSeq || networkKey !== "rootstock";
  try {
    const st = await readRifSmartWalletState(w.address);
    if (stale()) return;
    rifSwLive = { status: "ok", row: rifSmartWalletBalanceRow(st) };
  } catch {
    if (stale()) return;
    rifSwLive = { status: "failed", row: rifSmartWalletBalanceRow({ smartWallet: rifSmartWalletAddress(w.address) }) };
  }
  upsertRifSwRow();
  paintAssets();
}
/** Settle the render's smart-wallet read into the active
 *  chain's rows: the flagged row replaces any earlier copy of
 *  itself; held-only discipline applies (a proven zero never
 *  renders; a failed read renders as couldn't-load). While the
 *  base read stands failed, `balances` keeps its failed-state
 *  contract (empty — paint renders the failure shape, which
 *  carries the smart-wallet row itself, with any live-proven
 *  row substituted from rifSwLive): pushing the row here
 *  would leak it into the plain send sheet's picker as that
 *  sheet's only option. A late-adopted base read re-runs this
 *  upsert with the flag cleared. */
function upsertRifSwRow() {
  if (networkKey !== "rootstock" || !rifSwLive || evmLoadFailed) return;
  balances = balances.filter(b => !b.rifSmartWallet);
  if (rifSwLive.status === "failed" || Number(rifSwLive.row.amount) > 0) balances.push(rifSwLive.row);
}
/** Work the pending set with bounded concurrency (2): the
 *  active network and the families keep priority for the 1–2 s
 *  standard; these settle progressively behind them, each
 *  settle repainting. Stale renders (lock, switch, supersede)
 *  adopt nothing — the current render's own pass owns the set. */
async function hydrateEvmChains(w, myRenderSeq) {
  // Arm the re-price loop up front (§155 D1 follow-through):
  // still-unpriced held rows get their repeat passes on a
  // clock, independent of how long the reads below take.
  scheduleHeldReprice();
  const keys = [...evmChainsPending];
  let next = 0;
  const runOne = async (k) => {
    const stale = () => wallet !== w || renderSeq !== myRenderSeq;
    try {
      // Slow-network discipline (2026-12-04): a chain's read
      // retries with backoff before the chain may settle as
      // failed — one timeout on a weak link is not a verdict.
      const rows = await retryBalanceRead(() => readEvmChainRows(w, k));
      if (stale()) return;
      evmChainState.set(k, { status: "ok", rows });
      evmChainOk.add(k);
      // Discovery merge tail (2026-12-07): fired, never awaited —
      // the chain's measured rows paint now; holdings no record
      // names merge in behind them when discovery lands.
      mergeEvmChainDiscovery(w, k, myRenderSeq);
    } catch {
      if (stale()) return;
      const net = NETWORKS[k];
      evmChainState.set(k, { status: "failed", rows: evmChainFailureRows(k, loadHeldTokens(net.chainId), loadCustomTokens(net.chainId)) });
    }
    evmChainsPending.delete(k);
    paintAssets();
  };
  const workers = Array.from({ length: Math.min(2, keys.length) }, async () => {
    while (next < keys.length) { const k = keys[next++]; await runOne(k); }
  });
  await Promise.all(workers);
  // §155 D1 follow-through: the chain reads have settled — give
  // every still-unpriced held row its second pricing pass now,
  // and arm one more on a delay.
  repriceUnpricedHeldRows().catch(() => {});
  scheduleHeldReprice();
  // No-evidence indexer probe (2026-11-28 repair): a chain the
  // wallet has never touched earns no read above, so a token
  // sent there would have no section at all. One keyless
  // Blockscout call per such chain, once per session — a hit
  // persists held records and the chain gets its full read; a
  // miss or a failure is silent, because with no evidence
  // nothing is contradicted. Chains with no keyless indexer
  // are covered when visited (their page runs the log scan).
  const probeKeys = Object.keys(NETWORKS).filter(k => k !== networkKey && DISCOVERY_BLOCKSCOUT_APIS[k]
    && !evmChainState.has(k) && !evmDiscoveryProbed.has(k) && !evmChainEvidence(k));
  for (const k of probeKeys) evmDiscoveryProbed.add(k);
  let pi = 0;
  const probeWorkers = Array.from({ length: Math.min(2, probeKeys.length) }, async () => {
    while (pi < probeKeys.length) {
      const k = probeKeys[pi++];
      try {
        const disc = await discoverEvmAccountHoldings(k, w.address, { skipLogs: true });
        if (wallet !== w || renderSeq !== myRenderSeq) return;
        if (!disc.holdings.length) continue;
        saveHeldTokens(NETWORKS[k].chainId, disc.holdings);
        evmChainsPending.add(k);
        await runOne(k);
      } catch { /* no evidence — a failed probe contradicts nothing */ }
    }
  });
  await Promise.all(probeWorkers);
}

/** Account-driven discovery for the ACTIVE chain (2026-11-28
 *  repair): holdings no list names — enumerated from the account
 *  itself in core (Blockscout index + Transfer-log scan, every
 *  figure verified on-chain there). Returns { outcome, rows }:
 *  outcome "ok" only when discovery completed; "partial" when it
 *  stopped early; "failed" when every source was unreachable.
 *  The rows are priced here and their identities persisted as
 *  held-token records, so every later open quick-reads them
 *  directly from the chain. Never throws. */
async function runEvmDiscovery(myKey, chainId) {
  let disc;
  try { disc = await discoverEvmAccountHoldings(myKey, wallet.address); }
  catch { return { outcome: "failed", rows: [] }; }
  const rows = disc.holdings.map(h => ({ symbol: h.symbol, name: h.name, amount: formatTokenAmount(BigInt(h.raw), h.decimals),
    address: h.address, decimals: h.decimals, verified: false, priceUsd: null, logoURI: null }));
  if (rows.length) {
    saveHeldTokens(chainId, rows);
    await priceHeldEvmRows(chainId, rows);
  }
  return { outcome: disc.complete ? "ok" : "partial", rows };
}

async function hydrateEvmTokens() {
  if (!wallet) return;
  // The curated load failed: nothing the scan reads is trustworthy
  // right now (same RPC), and merging custom rows at their fallback
  // "0" would dress the failure up as loaded balances. Wait for a
  // successful load — renderMain re-runs this after one.
  if (evmLoadFailed) return;
  const myKey = networkKey, chainId = NETWORKS[networkKey].chainId;
  const seq = ++evmHydrateSeq;
  const alive = () => seq === evmHydrateSeq && networkKey === myKey && !!wallet;
  // Known-token phase (balance-speed round, 2026-11-17): steps
  // 1–2 below — custom reads + the quick read over curated /
  // custom / ever-held records — ARE the visible list. The
  // header holds "Updating…" while they run (evmKnownPending),
  // and the discovery tail (steps 3–4) does not start until
  // they settle: a slow scan must never delay, block, or
  // visually disturb the list the user is looking at.
  evmKnownSeq = seq;
  evmKnownPending = true;
  paintHeader();
  // 1) Custom tokens: few, read directly, merged immediately.
  const customRows = [];
  for (const ct of loadCustomTokens(chainId)) {
    // A failed custom-token read is unknown (amount null — the
    // row renders "couldn't load"), never a fabricated zero
    // (2026-11-14 silent-zero fix). The read rides the balance
    // attempt budget (§148): a custom token is a known token,
    // not a scan.
    let amount = null;
    try { amount = await getEvmTokenBalance(wallet, myKey, ct, { attemptTimeoutMs: BALANCE_READ_ATTEMPT_MS }); } catch { /* stays null — unknown, not zero */ }
    customRows.push({ symbol: ct.symbol, name: ct.name, amount, address: ct.address, decimals: ct.decimals, custom: true, verified: false, priceUsd: null });
  }
  if (!alive()) return;
  const prev = evmScanCache.get(chainId);
  mergeEvmRows(customRows, (prev && prev.rows) || []);
  // 2) QUICK READ (item E): curated + custom + ever-held tokens with
  // persisted metadata are read as one small Multicall round BEFORE
  // the full token list is fetched. This is the snapshot Ethuram
  // asked for: what the wallet actually holds paints from a single
  // small chain read, not after a 3,000-token list + 250-wide chunk.
  // The full scan below still runs and reconciles everything.
  const heldTokens = loadHeldTokens(chainId);
  const quickByAddr = new Map();
  const addQuickToken = (t) => {
    if (!t || !t.address) return;
    const key = t.address.toLowerCase();
    if (!quickByAddr.has(key)) quickByAddr.set(key, t);
  };
  for (const t of NETWORKS[myKey].tokens || []) addQuickToken(t);
  for (const r of customRows) addQuickToken(r);
  for (const t of [...heldTokens].reverse()) {
    if (t.symbol && Number.isInteger(t.decimals)) addQuickToken(t);
  }
  const quickTokens = [...quickByAddr.values()].slice(0, 60);
  const quickRows = [];
  const quickSeen = new Set();
  const quickRowsFromBalances = (balMap) => {
    for (const [addrLower, raw] of balMap) {
      if (quickSeen.has(addrLower)) continue;
      const t = quickByAddr.get(addrLower);
      if (!t) continue;
      quickSeen.add(addrLower);
      quickRows.push({ symbol: t.symbol || "TOKEN", name: t.name || t.symbol || "Token",
                       amount: formatTokenAmount(raw, t.decimals), address: t.address,
                       decimals: t.decimals, verified: false, priceUsd: null, logoURI: t.logoURI || null });
    }
  };
  if (quickTokens.length) {
    evmScanState = { key: myKey, status: "scanning" };
    paintAssets();
    try {
      // The quick read is a KNOWN-token read (§148): one small
      // round over the priority set, riding the balance attempt
      // budget — a hung endpoint is raced past in 2.5 s, not
      // waited out for the scan's 30 s default.
      const quick = await scanEvmTokenBalances(myKey, wallet.address, quickTokens, {
        attemptTimeoutMs: BALANCE_READ_ATTEMPT_MS,
        onChunk: async (balMap) => {
          if (!alive()) return;
          const before = quickRows.length;
          quickRowsFromBalances(balMap);
          if (quickRows.length !== before) mergeEvmRows(customRows, quickRows);
        },
      });
      if (!alive()) return;
      quickRowsFromBalances(quick.balances);
      if (quickRows.length) {
        mergeEvmRows(customRows, quickRows);
        // The quick read is a completed fresh read: its positives
        // join held memory now, even if the full scan later fails.
        saveHeldTokens(chainId, quickRows);
      }
    } catch { /* the full scan below remains the fallback */ }
  }
  // Held-row pricing (§155): the visible list's prices resolve
  // HERE — with the known-token reads, in one batched
  // by-contract pass — not after the discovery tail below. A
  // held token's value must land inside the balance window,
  // not minutes later when the full scan happens to finish
  // (the LADYS failure: its price waited behind the list fetch
  // + full scan for a DexScreener step that had no pairs for
  // it at all, so the row sat unpriced for the whole session).
  if (await priceHeldEvmRows(chainId, [...customRows, ...quickRows]) && alive()) mergeEvmRows(customRows, quickRows);
  if (!alive()) return;
  // Known-token phase settled: the visible list is now as
  // complete as this render's reads can make it, and the
  // header may stop holding the flag for it.
  if (evmKnownSeq === seq) { evmKnownPending = false; paintHeader(); }
  // Discovery deferral (§148): the list fetch + deep scan are
  // a tail, and this render's per-network known-token reads
  // (§147) outrank them — the scan starts when that pass
  // settles, or after EVM_SCAN_DEFER_MS at the latest: a hung
  // chain delays discovery briefly, never blocks it.
  if (evmChainsPassPromise) {
    await Promise.race([evmChainsPassPromise, new Promise(r => setTimeout(r, EVM_SCAN_DEFER_MS))]);
    if (!alive()) return;
  }
  // 3) The chain's CoinGecko list (24h on-device cache when it fits).
  const list = await cgTokensForChain(chainId);
  if (!alive()) return;
  if (!list) {
    // No token list, no full scan: previously merged scanned rows
    // must not stand as truth (2026-11-12 phantom fix) — drop to
    // the freshly-read custom rows plus this session's quick read,
    // which is itself a fresh chain read of the priority set.
    mergeEvmRows(customRows, quickRows);
    evmScanState = { key: myKey, status: quickRows.length ? "limited" : "failed" };
    paintAssets();
    // Account-driven discovery still runs without a token list
    // (2026-11-28 repair): the indexer + log scan need no list,
    // and their finds are exactly the tokens the list-bound
    // passes cannot see. When they land on a chain that read as
    // "failed", the state rises to "limited" — rows on screen
    // must never sit under a "scan unavailable" banner.
    const discNl = await runEvmDiscovery(myKey, chainId);
    if (!alive()) return;
    if (discNl.rows.length) {
      mergeEvmRows(customRows, [...quickRows, ...discNl.rows]);
      if (evmScanState.status === "failed") evmScanState = { key: myKey, status: "limited" };
      paintAssets();
    }
    return;
  }
  const byAddr = new Map(list.map(t => [t.address.toLowerCase(), t]));
  for (const cr of customRows) {
    const t = byAddr.get(cr.address.toLowerCase());
    if (t) { cr.verified = chainTokenVerified(t); if (t.priceUSD != null) cr.priceUsd = t.priceUSD; if (t.logoURI) cr.logoURI = t.logoURI; }
  }
  if (prev && prev.status === "done" && Date.now() - prev.at < 5 * 60 * 1000) {
    mergeEvmRows(customRows, prev.rows);
    evmScanState = { key: myKey, status: "done" };
    paintAssets();
    return;
  }
  // 4) The full scan — PRIORITISED and PROGRESSIVE (item E,
  // 2026-11-12): curated + custom + ever-held tokens read in the
  // FIRST chunk round, and every chunk's finds merge + paint as
  // they land. The held snapshot is complete within seconds; the
  // long tail keeps scanning behind it (skeleton rows stay up
  // until it finishes — never a blank, never a fake zero).
  // Balance-speed shape (§148, 2026-11-17): the scan is a
  // DISCOVERY tail now, bounded on every axis — its attempts
  // race SCAN_ATTEMPT_TIMEOUT_MS, its whole run is capped at
  // SCAN_DEADLINE_MS (past which it reports incomplete and the
  // chain reads "limited", never "done"), and its finds merge
  // in batches (SCAN_PAINT_BATCH_MS) so a chunk landing every
  // few hundred ms cannot repaint-storm the settled list.
  evmScanState = { key: myKey, status: "scanning" };
  paintAssets();
  const priority = [
    ...(NETWORKS[myKey].tokens || []).map(t => t.address),
    ...loadCustomTokens(chainId).map(t => t.address),
    ...heldTokens.map(t => t.address),
  ];
  const orderedList = orderEvmScanList(list, priority);
  const scannedRows = [];
  const seenScanned = new Set(quickSeen);
  const rowsFromBalances = (balMap) => {
    for (const [addrLower, raw] of balMap) {
      if (seenScanned.has(addrLower)) continue;
      const t = byAddr.get(addrLower);
      if (!t) continue;
      seenScanned.add(addrLower);
      scannedRows.push({ symbol: t.symbol, name: t.name, amount: formatTokenAmount(raw, t.decimals),
                         address: t.address, decimals: t.decimals, verified: chainTokenVerified(t), priceUsd: t.priceUSD, logoURI: t.logoURI || null });
    }
  };
  let scanFlushTimer = null;
  const flushScanRows = () => {
    scanFlushTimer = null;
    if (!alive()) return;
    mergeEvmRows(customRows, [...quickRows, ...scannedRows]);
  };
  const scheduleScanFlush = () => {
    if (scanFlushTimer != null) return;
    scanFlushTimer = setTimeout(flushScanRows, SCAN_PAINT_BATCH_MS);
  };
  const cancelScanFlush = () => { if (scanFlushTimer != null) { clearTimeout(scanFlushTimer); scanFlushTimer = null; } };
  let scan;
  try {
    scan = await scanEvmTokenBalances(myKey, wallet.address, orderedList, {
      attemptTimeoutMs: SCAN_ATTEMPT_TIMEOUT_MS,
      deadlineMs: SCAN_DEADLINE_MS,
      onChunk: async (balMap) => {
        if (!alive()) return;
        const before = scannedRows.length;
        rowsFromBalances(balMap);
        if (scannedRows.length !== before) scheduleScanFlush();
      },
    });
  }
  catch {
    cancelScanFlush();
    if (!alive()) return;
    // A failed scan reconciles DOWN (2026-11-12 phantom fix):
    // long-tail rows merged earlier this session are dropped rather
    // than left standing as unreconciled truth. The quick read's
    // rows stay: they are a completed fresh read of the priority
    // set from this session, not an unreconciled cache. Chunks that
    // DID land before the failure still feed held memory — each was
    // a completed read of its slice, and remembering the token's
    // identity (never an amount) lets the next open quick-read it.
    if (scannedRows.length) saveHeldTokens(chainId, scannedRows);
    mergeEvmRows(customRows, quickRows);
    // The list scan failed, but account-driven discovery is an
    // independent source (2026-11-28 repair): its finds still land.
    const discF = await runEvmDiscovery(myKey, chainId);
    if (!alive()) return;
    if (discF.rows.length) mergeEvmRows(customRows, [...quickRows, ...discF.rows]);
    evmScanCache.set(chainId, { at: Date.now(), status: "limited", rows: quickRows });
    evmScanState = { key: myKey, status: "limited" };
    paintAssets();
    return;
  }
  cancelScanFlush();
  if (!alive()) return;
  rowsFromBalances(scan.balances);
  // Enrich quick-read rows with the list's verification + price
  // metadata now that the list is here (their balances were read
  // before it arrived).
  for (const r of quickRows) {
    const t = byAddr.get(r.address.toLowerCase());
    if (t) { r.verified = chainTokenVerified(t); if (t.priceUSD != null) r.priceUsd = t.priceUSD; if (t.logoURI) r.logoURI = t.logoURI; }
  }
  const allScannedRows = [...quickRows, ...scannedRows];
  // Remember every held token's identity (metadata only — never
  // amounts) so the next open quick-reads it before the list loads.
  saveHeldTokens(chainId, [...scan.balances.keys()].map(a => byAddr.get(a)).filter(Boolean)
    .concat(quickRows, customRows.filter(r => Number(r.amount) > 0)));
  // 5) Prices for held rows nothing above priced (§155):
  // CoinGecko by-contract, then DexScreener — the same
  // priceHeldEvmRows pass the known-token phase already ran;
  // this one covers rows only the full scan could discover.
  await priceHeldEvmRows(chainId, [...customRows, ...allScannedRows]);
  if (!alive()) return;
  // 6) Account-driven discovery (2026-11-28 repair): holdings no
  // list names — enumerated from the account itself (indexer +
  // Transfer logs, verified on-chain in core). Their rows join
  // the scanned set, enriched from the list when the list knows
  // them after all; a failed or partial discovery keeps the
  // chain at "limited", never "done".
  const disc = await runEvmDiscovery(myKey, chainId);
  if (!alive()) return;
  for (const r of disc.rows) {
    const t = byAddr.get(r.address.toLowerCase());
    if (t) { r.verified = chainTokenVerified(t); if (t.priceUSD != null && r.priceUsd == null) r.priceUsd = t.priceUSD; if (t.logoURI) r.logoURI = t.logoURI; }
    allScannedRows.push(r);
  }
  // A deadline-stopped scan is honest about its tail (§148):
  // its finds stand and are cached, but the chain reads
  // "limited" — discovery resumes on the next open — never
  // "done" over chunks that never ran.
  const scanStatus = scan.complete === false ? "limited" : "done";
  // Discovery honesty (2026-11-28 repair): a failed or partial
  // account-driven discovery caps the state at "limited" too —
  // the chain is only "done" when BOTH passes completed.
  const finalScanStatus = (scanStatus === "done" && disc.outcome !== "ok") ? "limited" : scanStatus;
  evmScanCache.set(chainId, { at: Date.now(), status: finalScanStatus, rows: allScannedRows });
  mergeEvmRows(customRows, allScannedRows);
  evmScanState = { key: myKey, status: finalScanStatus };
  paintAssets();
}

// ---------- token detail (item F, 2026-11-12) ----------
// Tapping an asset row opens this screen. Every field comes from
// a source the app already holds: the balance + price are the home
// screen's own state (one source of truth), the identifier is the
// exact contract/mint/coin-type the balance was read from, and the
// chart / market cap / volume arrive from CoinGecko keyless — each
// omitted cleanly when no source provides it, never fabricated.
// Send and Swap reuse the shipped flows, pre-selected with this
// token (the send sheet's token picker / the swap sheet's From
// pick via pendingSwapFrom, consumed synchronously by actSwap).
let pendingSwapFrom = null; // { netKey, address|null } — set by a detail Swap tap immediately before actSwap fires
let tokenDetailSeq = 0;
const tdPriceText = (p) => p == null ? null : (p >= 0.01 ? usd(p) : "$" + Number(p.toPrecision(3)).toString());
function evmDetailDesc(b) {
  if (b.rifSmartWallet) return rifSmartWalletDesc(b, networkKey, false);
  const net = NETWORKS[networkKey];
  const price = evmRowPriceUsd(b, prices[net.priceSym]);
  // Canonical-bridge Move (2026-11-15): a held token that is
  // the bridged form of an L1 token (the pair table is the
  // only source) gains the Move action beside Send/Swap.
  // The table is EMPTY since 2026-11-17 (the LADYS pair was
  // invalid — a standalone token, not a bridged form), so
  // no token page offers a Move today.
  const mvPair = b.address ? movePairForToken(networkKey, b.address) : null;
  return {
    family: "evm", row: b, chainLabel: net.name,
    identLabel: b.address ? "Contract address" : null, ident: b.address || null,
    price: price != null ? price : null,
    extras: b.address
      ? { cgPlatform: cgPlatformForChain(net.chainId), address: b.address, cgId: b.verified === false ? null : cgIdForSymbol(b.symbol) }
      : { cgId: cgIdForSymbol(net.priceSym || b.symbol) },
    send: () => openEvmSendSheet({ address: b.address || null }),
    swap: () => { pendingSwapFrom = { netKey: networkKey, address: b.address || null }; $("actSwap").click(); },
    movePair: mvPair,
    move: mvPair ? () => openMoveSheet(mvPair, b) : null,
  };
}
function solanaDetailDesc(b) {
  const price = priceOfRow(b, prices[b.symbol]);
  return {
    family: "solana", row: b, chainLabel: "Solana",
    identLabel: b.address ? "Mint address" : null, ident: b.address || null,
    price: price != null ? price : null,
    extras: b.address ? { cgPlatform: "solana", address: b.address, cgId: null } : { cgId: cgIdForSymbol("SOL") },
    send: () => openSolanaSheet(b),
    swap: () => { pendingSwapFrom = { netKey: "solana", address: b.address || null }; $("actSwap").click(); },
  };
}
function suiDetailDesc(b) {
  const price = priceOfRow(b, prices[b.symbol]);
  return {
    family: "sui", row: b, chainLabel: "Sui",
    identLabel: b.address ? "Coin type" : null, ident: b.address || null,
    price: price != null ? price : null,
    // CoinGecko's contract route doesn't address Sui coin types;
    // only the native asset takes the coin route. Others omit.
    extras: b.address ? {} : { cgId: cgIdForSymbol("SUI") },
    send: () => openSuiSheet(b),
    swap: () => { pendingSwapFrom = { netKey: "sui", address: b.address || null }; $("actSwap").click(); },
  };
}
function tronDetailDesc(b) {
  const price = priceOfRow(b, prices[b.symbol]);
  return {
    family: "tron", row: b, chainLabel: "Tron",
    identLabel: b.address ? "Contract address" : null, ident: b.address || null,
    price: price != null ? price : null,
    extras: b.address ? { cgPlatform: "tron", address: b.address, cgId: null } : { cgId: cgIdForSymbol("TRX") },
    send: () => openTronSheet(b),
    swap: () => { pendingSwapFrom = { netKey: "tron", address: b.address || null }; $("actSwap").click(); },
  };
}
// ---------- canonical-bridge Move (2026-11-15; pair table EMPTY since 2026-11-17 — dormant) ----------
// A Move is its own action, never a swap: the token page of a
// bridged-form token offers it, the swap screen presents it
// for the exact pair instead of a market quote, and its
// pending records (with the countdown / Ready to claim) show
// on the token page, in the swap sheet and in Activity. Claim
// EXECUTION is live (the follow-up landed the same day): the
// wall clock only ESTIMATES readiness — the Outbox probe in
// wallet-core is the authority, and the Claim button below
// activates only on probe success. Arbitrum's official
// bridge stays named as the alternative it always was.
// Probe results cache briefly so the three surfaces don't
// each pay the probe's chain reads on every paint.
const moveProbeStates = new Map(); // record id -> { state, at }
const moveProbesInFlight = new Set();
async function refreshMoveClaimStates(repaint) {
  let changed = false;
  for (const r of loadBridgeMoveRecords(localStorage)) {
    if (r.status === "claimed") continue;
    const clock = bridgeMovePhase(r);
    // Nowhere near maturity the clock is enough; the probe's
    // reads are spent only once confirmation is plausible.
    if (clock.phase === "waiting" && clock.msLeft > 24 * 3600 * 1000) continue;
    const cached = moveProbeStates.get(r.id);
    if (cached && Date.now() - cached.at < 60000) continue;
    if (moveProbesInFlight.has(r.id)) continue;
    moveProbesInFlight.add(r.id);
    try {
      const probe = await probeBridgeMoveClaim(r, { storage: localStorage });
      const prev = moveProbeStates.get(r.id)?.state;
      moveProbeStates.set(r.id, { state: probe.state, at: Date.now() });
      if (probe.state === "claimed") {
        // Reconcile: claimed through any other front-end —
        // the record flips without us broadcasting anything.
        saveBridgeMoveRecord(localStorage, { ...probe.record, status: "claimed", claimedExternally: true });
        changed = true;
      } else if (probe.state !== prev) changed = true;
    } catch { /* best-effort — the clock line already renders */ }
    finally { moveProbesInFlight.delete(r.id); }
  }
  if (changed && typeof repaint === "function") repaint();
}

/** The claim affordance on one move line: a Claim button
 *  once the PROBE says ready (never on the clock alone),
 *  a checking note while a clock-matured move awaits the
 *  probe's verdict, nothing before that. */
function attachMoveClaimUi(el, r) {
  if (r.status === "claimed") return;
  const st = moveProbeStates.get(r.id)?.state;
  if (st === "claimed") return;
  if (st !== "ready") {
    if (bridgeMovePhase(r).phase === "ready") {
      const note = document.createElement("span");
      note.className = "tag";
      note.textContent = " Checking the bridge's own confirmation before the claim can be made…";
      el.appendChild(note);
    }
    return;
  }
  const btn = document.createElement("button");
  btn.className = "btn";
  btn.style.margin = "8px 0 2px";
  btn.textContent = `Claim on ${NETWORKS[r.toChainKey]?.name || "Ethereum"}`;
  btn.onclick = () => openMoveClaimSheet(r.id);
  el.appendChild(document.createElement("br"));
  el.appendChild(btn);
  const note = document.createElement("span");
  note.className = "tag";
  note.textContent = " Or claim on Arbitrum's official bridge (bridge.arbitrum.io) with this same wallet.";
  el.appendChild(note);
}

function paintTokenMoves(pair) {
  const host = $("tdMoves"); if (!host) return;
  const records = loadBridgeMoveRecords(localStorage)
    .filter(r => r.pairId === pair.id && String(r.fromToken).toLowerCase() === String(pair.fromToken).toLowerCase());
  if (!records.length) { host.innerHTML = ""; return; }
  host.innerHTML = records.map(r => `<p class="tag" data-td-move="${esc(r.id)}" style="margin:10px 0 2px"></p>`).join("");
  host.querySelectorAll("[data-td-move]").forEach((el, i) => {
    const r = records[i];
    el.textContent = bridgeMoveHistoryLine(r);
    attachMoveClaimUi(el, r);
  });
  refreshMoveClaimStates(() => paintTokenMoves(pair));
}

/** The Activity entry for a move, written AT BROADCAST and
 *  keyed by the record id; renderHistory refreshes its state
 *  from the record store, so it is written exactly once. */
function writeMoveHistoryEntry(record) {
  try {
    const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    if (h.some(x => x && x.msId === record.id)) return;
    h.unshift({
      msId: record.id, msKind: "move", msState: "in-progress",
      claimableAt: record.claimableAt,
      hash: record.txHash, amount: record.amount, symbol: sanitizePersistedSymbol(record.symbol || ""),
      to: record.to, explorer: NETWORKS[record.fromChainKey]?.explorer || NETWORKS.arbitrum.explorer,
      at: record.initiatedAt || Date.now(),
    });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
    markActivityDot();
  } catch { /* history is a record, never a blocker */ }
}

let pendingMove = null;
function openMoveSheet(pair, row = null, presetAmount = "") {
  pendingMove = null;
  const fromName = NETWORKS[pair.fromChainKey]?.name || pair.fromChainKey;
  const destName = NETWORKS[pair.toChainKey]?.name || "Ethereum";
  openSheet(`<h3>Move ${esc(pair.symbol)} to ${esc(destName)}</h3>
    <p class="tag">This ${esc(pair.symbol)} is the canonical bridged form of ${esc(pair.symbol)} on ${esc(destName)}. The bridge redeems it <b>1:1</b> — a swap would price the two differently and hand you the cheaper side. The move takes about 7 days (Arbitrum's challenge period) and costs only the Arbitrum network fee; Fluid adds no fee.</p>
    <input id="mvAmt" inputmode="decimal" data-autofocus placeholder="Amount" value="${esc(String(presetAmount || ""))}">
    <div style="display:flex;align-items:center;gap:8px;margin:2px 0 6px">
      <p class="tag" id="mvBal" style="flex:1;margin:0">${row && row.amount != null ? `Balance: ${fmt(row.amount)} ${esc(pair.symbol)}` : ""}</p>
      <button class="btn ghost" id="mvMax" style="margin:0;padding:4px 12px">MAX</button>
    </div>
    <button class="btn" id="mvReview">Review move</button>
    <div id="mvIntent" class="hidden">
      <p class="seed" id="mvIntentText"></p>
      <div id="mvNotes"></div>
      <button class="btn" id="mvConfirm">Confirm &amp; move</button>
    </div>
    <p class="msg err" id="mvMsg"></p>`);
  const tokenArg = { address: pair.fromToken, decimals: pair.decimals, symbol: pair.symbol };
  $("mvMax").onclick = async () => {
    try {
      const exact = await getEvmTokenBalance(wallet, pair.fromChainKey, tokenArg);
      $("mvAmt").value = exact;
      const balEl = $("mvBal"); if (balEl) balEl.textContent = `Balance: ${fmt(Number(exact))} ${pair.symbol}`;
    } catch { msg("mvMsg", "Your balance couldn't load right now — try again in a moment."); }
  };
  $("mvReview").onclick = async () => {
    const amount = $("mvAmt").value.trim();
    if (!amount || Number(amount) <= 0) return msg("mvMsg", "Enter an amount.");
    let amountRaw;
    try { amountRaw = ethers.parseUnits(amount, pair.decimals); } catch { return msg("mvMsg", "That amount isn't valid."); }
    try {
      msg("mvMsg", "Pricing this move…", true);
      const balText = await getEvmTokenBalance(wallet, pair.fromChainKey, tokenArg);
      const balEl = $("mvBal"); if (balEl) balEl.textContent = `Balance: ${fmt(Number(balText))} ${pair.symbol}`;
      if (Number(amount) > Number(balText)) return msg("mvMsg", `Not enough ${pair.symbol} on ${fromName} (you have ${fmt(Number(balText))}).`);
      const est = await estimateMoveGas(wallet, pair, amountRaw);
      let ethZero = false;
      try { ethZero = Number(await getEvmTokenBalance(wallet, pair.toChainKey, null)) === 0; } catch { ethZero = false; }
      pendingMove = { pair, amount, amountRaw: amountRaw.toString(), gasText: est.gasNativeText };
      $("mvIntentText").textContent = `Move ${amount} ${pair.symbol} from ${fromName} to ${destName} (1:1). The same ${amount} ${pair.symbol} becomes claimable in your own ${destName} wallet — the same address as this one — after the ~7-day wait.`;
      const notes = $("mvNotes");
      notes.innerHTML = "";
      for (const line of moveDisclosureLines(pair, { gasText: est.gasNativeText, ethBalanceZero: ethZero })) {
        const p = document.createElement("p");
        p.className = "tag";
        p.textContent = line;
        notes.appendChild(p);
      }
      show("mvIntent");
      msg("mvMsg", "");
    } catch (e) { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the sheet */ } msg("mvMsg", humanizeTxError(e)); }
  };
  $("mvConfirm").onclick = async () => {
    if (!pendingMove) return;
    const btn = $("mvConfirm");
    const { pair: p, amount, amountRaw, gasText } = pendingMove;
    try {
      setSendBusy(btn, true);
      msg("mvMsg", "Starting the move…", true);
      const record = await executeBridgeMove(wallet, p, amountRaw, { storage: localStorage, onProgress: (t) => msg("mvMsg", t, true) });
      writeMoveHistoryEntry(record);
      pendingMove = null;
      showTxSuccess({ verb: "Move started", amount, symbol: p.symbol,
        logoHtml: tokenLogoHtml({ symbol: p.symbol, address: p.fromToken }, "evm"),
        to: record.to, familyName: `${fromName} → ${destName}`,
        feeText: `≈ ${fmtFixed(Number(gasText))} ETH network fee · no Fluid fee`,
        explorerUrl: historyTxUrl({ hash: record.txHash, explorer: NETWORKS[p.fromChainKey].explorer }), txid: record.txHash, pending: false });
      rescanAfterActivity();
    } catch (e) { sendFailed(btn, "mvMsg", e, "Move failed: "); }
  };
}

// ---------- sBTC peg move sheet (gap #11, 2026-11-15) ----------
// The peg counterpart of openMoveSheet: amount → live-priced
// review (the signer set is read live inside core's plan; a
// failed read refuses the sheet rather than pricing against a
// stale key) → the disclosure lines verbatim → confirm. The
// record is written at broadcast through the executor's
// onBroadcast hook, and its phases advance from protocol
// evidence in core's driver — the sheet never claims a state.
let pendingPeg = null;
function openSbtcPegSheet(direction, presetAmount = "") {
  pendingPeg = null;
  const pegIn = direction === "in";
  const title = pegIn ? "Move BTC to sBTC on Stacks" : "Move sBTC back to Bitcoin";
  openSheet(`<h3>${title}</h3>
    <p class="tag">${pegIn
      ? "sBTC is Bitcoin's canonical form on Stacks. The peg mints it <b>1:1</b> against your BTC deposit — a swap would price the two differently and hand you the cheaper side. The deposit is a plain Bitcoin send to an address computed in this wallet from the signers' current aggregate key, read live from the sBTC registry when you review."
      : "The sBTC peg redeems sBTC for BTC at exactly <b>1:1</b> — a swap would price the two differently and hand you the cheaper side. One Stacks transaction starts the withdrawal; the signers pay the BTC to your own Bitcoin address."}</p>
    <input id="pgAmt" inputmode="decimal" data-autofocus placeholder="Amount" value="${esc(String(presetAmount || ""))}">
    <div style="display:flex;align-items:center;gap:8px;margin:2px 0 6px">
      <p class="tag" id="pgBal" style="flex:1;margin:0"></p>
      <button class="btn ghost" id="pgMax" style="margin:0;padding:4px 12px">MAX</button>
    </div>
    <button class="btn" id="pgReview">Review move</button>
    <div id="pgIntent" class="hidden">
      <p class="seed" id="pgIntentText"></p>
      <div id="pgNotes"></div>
      <button class="btn" id="pgConfirm">Confirm &amp; move</button>
    </div>
    <p class="msg err" id="pgMsg"></p>`);
  const balText = async () => {
    if (pegIn) { const b = await getBitcoinBalance(btcAddr); return b == null ? null : Number(b); }
    const acct = await fetchStacksAccount(stacksAddr);
    if (!acct || acct.scanFailed) return null;
    const row = (acct.tokens || []).find(t => t.contract === "SM3VDXK3WZZSA84XXFKAFAF15NNZX32CTSG82JFQ4.sbtc-token");
    return row ? Number(BigInt(row.balanceRaw || "0")) / 1e8 : 0;
  };
  const paintBal = async () => {
    try { const b = await balText(); const el = $("pgBal"); if (el) el.textContent = b == null ? "Balance couldn't load right now." : `Balance: ${fmt(b)} ${pegIn ? "BTC" : "sBTC"}`; return b; }
    catch { const el = $("pgBal"); if (el) el.textContent = "Balance couldn't load right now."; return null; }
  };
  paintBal();
  $("pgMax").onclick = async () => {
    const b = await paintBal();
    if (b == null) return msg("pgMsg", "Your balance couldn't load right now — try again in a moment.");
    $("pgAmt").value = String(b);
  };
  $("pgReview").onclick = async () => {
    const amount = $("pgAmt").value.trim();
    if (!amount || Number(amount) <= 0) return msg("pgMsg", "Enter an amount.");
    let amountSats;
    try { amountSats = stacksAmountToRaw(amount, 8); } catch { return msg("pgMsg", "That amount isn't valid."); }
    try {
      msg("pgMsg", "Pricing this move…", true);
      const bal = await paintBal();
      if (bal != null && Number(amount) > bal) return msg("pgMsg", `Not enough ${pegIn ? "BTC" : "sBTC"} (you have ${fmt(bal)}).`);
      const phrase = wallet.mnemonic.phrase;
      const plan = pegIn
        ? await planSbtcPegIn(phrase, { amountSats })
        : await planSbtcPegOut(phrase, { amountSats });
      pendingPeg = { direction, amount, amountSats: amountSats.toString(), plan };
      $("pgIntentText").textContent = pegIn
        ? `Move ${amount} BTC to sBTC on Stacks (1:1). The peg mints your deposit minus the signers' sweep fee (capped at 80,000 sats), so ${fmt(Number(amount) - 0.0008)} sBTC or more lands at your Stacks address ${plan.stacksAddress}. Bitcoin network fee: ${Number(plan.feeSat).toLocaleString()} sats. No Fluid fee.`
        : `Move ${amount} sBTC back to Bitcoin (1:1). Exactly ${amount} BTC lands at your Bitcoin address ${plan.recipientBtcAddress}. Stacks network fee: about ${stxMicroToStx(BigInt(plan.feeUstx))} STX. No Fluid fee.`;
      const notes = $("pgNotes");
      notes.innerHTML = "";
      const lines = pegIn ? sbtcPegInDisclosureLines(plan) : sbtcPegOutDisclosureLines(plan);
      // Emily's live per-deposit cap, when it answered with one
      // (best-effort only — its absence never blocks and never
      // fabricates a figure; see core).
      const capRaw = plan.emilyLimits ? (plan.emilyLimits.per_deposit_cap_satoshis ?? plan.emilyLimits.perDepositCapSatoshis) : null;
      if (pegIn && capRaw != null && Number.isFinite(Number(capRaw)) && Number(capRaw) > 0)
        lines.push(`The signers' deposit service (Emily) currently reports a per-deposit cap of ${Number(capRaw).toLocaleString()} sats — deposits above it wait for the cap to move.`);
      for (const line of lines) {
        const p = document.createElement("p");
        p.className = "tag";
        p.textContent = line;
        notes.appendChild(p);
      }
      show("pgIntent");
      msg("pgMsg", "");
    } catch (e) { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the sheet */ } msg("pgMsg", humanizeTxError(e)); }
  };
  $("pgConfirm").onclick = async () => {
    if (!pendingPeg) return;
    const btn = $("pgConfirm");
    const { direction: dir, amount, plan } = pendingPeg;
    try {
      setSendBusy(btn, true);
      msg("pgMsg", "Starting the move…", true);
      const phrase = wallet.mnemonic.phrase;
      const out = dir === "in"
        ? await executeSbtcPegIn(phrase, plan, { storage: localStorage, onBroadcast: (rec) => syncPendingSwapHistory("sbtc-peg", rec, { amount, fromSymbol: "BTC", toSymbol: "sBTC", to: plan.stacksAddress, explorer: "https://mempool.space" }) })
        : await executeSbtcPegOut(phrase, plan, { storage: localStorage, onBroadcast: (rec) => syncPendingSwapHistory("sbtc-peg", rec, { amount, fromSymbol: "sBTC", toSymbol: "BTC", to: plan.recipientBtcAddress, explorer: STACKS_EXPLORER }) });
      pendingPeg = null;
      showTxSuccess({ verb: "Move started", amount, symbol: dir === "in" ? "BTC→sBTC" : "sBTC→BTC",
        logoHtml: `<span class="swaplogos">${tokenLogoHtml({ symbol: dir === "in" ? "BTC" : "sBTC" }, dir === "in" ? "bitcoin" : "stacks")}${tokenLogoHtml({ symbol: dir === "in" ? "sBTC" : "BTC" }, dir === "in" ? "stacks" : "bitcoin")}</span>`,
        to: dir === "in" ? out.record.stacksAddress : out.record.recipientBtcAddress, familyName: dir === "in" ? "Bitcoin → Stacks" : "Stacks → Bitcoin",
        feeText: dir === "in" ? `${Number(plan.feeSat).toLocaleString()} sats Bitcoin network fee · no Fluid fee` : `≈ ${stxMicroToStx(BigInt(plan.feeUstx))} STX network fee · no Fluid fee`,
        explorerUrl: historyTxUrl({ hash: out.txid, explorer: dir === "in" ? "https://mempool.space" : STACKS_EXPLORER }), txid: out.txid, pending: false });
      rescanAfterActivity();
    } catch (e) { sendFailed(btn, "pgMsg", e, "Move failed: "); }
  };
}

// ---------- Move claim sheet (L1 Outbox execution, 2026-11-15) ----------
// The probe runs first and gates everything: not confirmed
// on-chain → no confirm button, just the honest state; ready
// → the confirm carries the LIVE-estimated Ethereum gas and
// the wallet's ETH balance checked against it. Execution
// re-probes inside wallet-core before signing, so a stale
// sheet can never sign a claim the protocol hasn't confirmed.
let pendingClaim = null;
async function openMoveClaimSheet(recordId) {
  const record0 = loadBridgeMoveRecords(localStorage).find(r => r.id === recordId);
  if (!record0) return;
  pendingClaim = null;
  const destName = NETWORKS[record0.toChainKey]?.name || "Ethereum";
  const amtText = record0.amount != null ? String(record0.amount) : "";
  openSheet(`<h3>Claim ${esc(record0.symbol || "")} on ${esc(destName)}</h3>
    <p class="tag">This completes your move: the ${esc(record0.symbol || "")} you moved is released by Arbitrum's bridge to this same wallet on ${esc(destName)} — the same address. One Ethereum transaction; Fluid adds no fee.</p>
    <p class="tag" id="mcStatus">Checking this move on Ethereum…</p>
    <div id="mcIntent" class="hidden">
      <p class="seed" id="mcIntentText"></p>
      <div id="mcNotes"></div>
      <button class="btn" id="mcConfirm">Confirm &amp; claim</button>
    </div>
    <p class="msg err" id="mcMsg"></p>`);
  try {
    const probe = await probeBridgeMoveClaim(record0, { storage: localStorage });
    moveProbeStates.set(record0.id, { state: probe.state, at: Date.now() });
    const statusEl = $("mcStatus");
    if (!statusEl) return; // the sheet was closed while probing
    if (probe.state === "claimed") {
      saveBridgeMoveRecord(localStorage, { ...probe.record, status: "claimed", claimedExternally: true });
      statusEl.textContent = `This move has already been claimed — the ${record0.symbol || "tokens"} are in this wallet on ${destName}.`;
      return;
    }
    if (probe.state !== "ready") {
      statusEl.textContent = "This move isn't confirmed on Ethereum yet — Arbitrum's challenge period is still running its course on-chain, whatever the estimate says. Your tokens stay claimable; check again later. Arbitrum's official bridge (bridge.arbitrum.io) reads the same state.";
      return;
    }
    const est = await estimateMoveClaimGas(wallet, probe.record, probe.proof);
    let bal = null;
    try { bal = Number(await getEvmTokenBalance(wallet, record0.toChainKey, null)); } catch { bal = null; }
    const cost = Number(est.gasNativeText);
    pendingClaim = { record: probe.record };
    $("mcIntentText").textContent = `Claim ${amtText} ${record0.symbol} on ${destName} (1:1 — exactly the amount you moved). The tokens land in this wallet, at this same address, on ${destName}.`;
    const notes = $("mcNotes");
    notes.innerHTML = "";
    const gasLine = document.createElement("p");
    gasLine.className = "tag";
    gasLine.textContent = `Network fee on ${destName}: about ${est.gasNativeText} ETH — estimated live for this exact claim — paid from your ${destName} ETH. Fluid adds no fee.`;
    notes.appendChild(gasLine);
    if (bal != null && Number.isFinite(bal) && Number.isFinite(cost) && bal < cost) {
      const warn = document.createElement("p");
      warn.className = "tag";
      warn.textContent = `⚠ This wallet holds ${bal} ETH on ${destName} — less than the estimated fee. Add a little ETH on ${destName} before claiming; your ${record0.symbol} stays claimable meanwhile.`;
      notes.appendChild(warn);
      $("mcConfirm").disabled = true;
    }
    statusEl.textContent = "The bridge has confirmed this move — it is ready to claim.";
    show("mcIntent");
  } catch (e) { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the sheet */ } msg("mcMsg", humanizeTxError(e)); }
  const confirmBtn = $("mcConfirm");
  if (confirmBtn) confirmBtn.onclick = async () => {
    if (!pendingClaim) return;
    const btn = $("mcConfirm");
    try {
      setSendBusy(btn, true);
      msg("mcMsg", "Claiming…", true);
      const result = await executeBridgeMoveClaim(wallet, pendingClaim.record, { storage: localStorage, onProgress: (t) => msg("mcMsg", t, true) });
      pendingClaim = null;
      moveProbeStates.set(result.record.id, { state: "claimed", at: Date.now() });
      if (result.alreadyClaimed) {
        msg("mcMsg", "");
        $("mcStatus").textContent = `This move has already been claimed — the ${result.record.symbol || "tokens"} are in this wallet on ${destName}.`;
        show("mcIntent", false);
        rescanAfterActivity();
        return;
      }
      showTxSuccess({ verb: "Move complete", amount: amtText, symbol: result.record.symbol,
        logoHtml: tokenLogoHtml({ symbol: result.record.symbol, address: result.record.fromToken }, "evm"),
        to: result.record.to, familyName: `${NETWORKS[result.record.fromChainKey]?.name || "Arbitrum"} → ${destName}`,
        feeText: "no Fluid fee",
        explorerUrl: historyTxUrl({ hash: result.claimTxHash, explorer: NETWORKS[result.record.toChainKey]?.explorer }), txid: result.claimTxHash, pending: false });
      rescanAfterActivity();
    } catch (e) { sendFailed(btn, "mcMsg", e, "Claim failed: "); }
  };
}

// ---------- custom token add (by contract address, read from chain) ----------
// The sheet is network-aware (2026-11-28 repair): it used to be
// bound to whichever network was active, so a token pasted while
// standing on the wrong chain failed as if it did not exist.
// The network is now chosen IN the sheet (default: the current
// network); the metadata + balance read runs on the SELECTED
// network; and when the pasted address has no readable token
// contract there, an eth_getCode sweep names the networks where
// the contract DOES exist instead of leaving a dead end.
function openAddTokenSheet() {
  const addNetKeys = BUILTIN_NETWORK_KEYS.filter(k => k !== "sepolia");
  openSheet(`<h3>Add a token</h3>
    <p class="tag">Pick the network the token lives on, then paste its contract address. Fluid reads its name, symbol, decimals and your balance straight from the contract on that network — nothing is taken on trust from a list. A token added this way is marked ⚠ unverified unless a verified list also knows it.</p>
    <select id="ctNet" style="width:100%;margin:4px 0 10px">${addNetKeys.map(k => `<option value="${k}" ${k === networkKey ? "selected" : ""}>${esc(NETWORKS[k].name)}</option>`).join("")}</select>
    <input id="ctAddr" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Contract address 0x…" autocapitalize="none">
    <button class="btn" id="ctLookup">Look up token</button>
    <div id="ctInfo"></div>
    <p class="msg err" id="ctMsg"></p>`);
  $("ctLookup").onclick = async () => {
    const addr = $("ctAddr").value.trim();
    const selKey = ($("ctNet") && $("ctNet").value) || networkKey;
    const selNet = NETWORKS[selKey], selChainId = selNet.chainId;
    try {
      msg("ctMsg", "Reading the contract…", true);
      $("ctInfo").innerHTML = "";
      let meta = null;
      try { meta = await readEvmTokenMeta(selKey, addr, wallet.address); }
      catch {
        // No readable token contract on the SELECTED network:
        // fail plainly and name where this contract DOES exist
        // (the probe includes the selected network itself — code
        // there with an unreadable meta means "a contract, but
        // not an ERC-20 we can read", a different fact).
        const where = await probeEvmTokenContractChains(addr, { keys: addNetKeys }).catch(() => []);
        if (where.includes(selKey)) throw new Error(`A contract exists at that address on ${selNet.name}, but it didn't answer as an ERC-20 token — its name, symbol and decimals couldn't be read.`);
        if (where.length) throw new Error(`No token contract at that address on ${selNet.name}. This contract exists on: ${where.map(k => NETWORKS[k].name).join(", ")}. Pick that network above and look up again.`);
        throw new Error(`No token contract at that address on ${selNet.name}, and it was not found on any other supported network either. Check the address and the network.`);
      }
      const exists = loadCustomTokens(selChainId).some(ct => ct.address.toLowerCase() === meta.address.toLowerCase());
      $("ctInfo").innerHTML = `<p class="seed" style="margin-top:10px">${esc(meta.name)} (${esc(meta.symbol)}) · ${meta.decimals} decimals · on ${esc(selNet.name)}<br>Your balance: ${fmt(meta.balance)} ${esc(meta.symbol)}<br><span style="font-size:11px">${esc(meta.address)}</span></p>
        ${exists
          ? `<button class="btn danger" id="ctRemove">Remove this token</button>`
          : `<button class="btn" id="ctAdd">Add this token</button>`}`;
      msg("ctMsg", "");
      // After a successful add the token's row renders from a
      // direct balance read immediately: on the active network
      // the hydrate re-reads custom tokens first; on any other
      // network that chain's per-network read is re-run so its
      // section gains the row now, not on the next open.
      const refreshAddedChain = () => {
        if (selKey === networkKey) { hydrateEvmTokens(); return; }
        evmChainsPending.add(selKey);
        if (wallet) hydrateEvmChains(wallet, renderSeq);
      };
      const addBtn = $("ctAdd"), rmBtn = $("ctRemove");
      if (addBtn) addBtn.onclick = () => {
        saveCustomToken(selChainId, { address: meta.address, symbol: meta.symbol, name: meta.name, decimals: meta.decimals });
        closeSheet(); refreshAddedChain();
      };
      if (rmBtn) rmBtn.onclick = () => {
        removeCustomToken(selChainId, meta.address);
        closeSheet(); refreshAddedChain();
      };
    } catch (e) { msg("ctMsg", e.message); }
  };
}

// ---------- network sheet ----------
async function selectNetwork(key) {
  if (!NETWORKS[key] || key === networkKey) { closeSheet(); return; }
  const d = discoveredChains[key];
  if (d) {
    msg("netMsg", `Checking ${d.name}…`, true);
    if (!(await probeChain(d))) return msg("netMsg", "That network didn't answer correctly — not switching.");
    networkKey = key; closeSheet(); renderMain();
    ensureStableTokens(key);
    return;
  }
  networkKey = key; closeSheet(); renderMain();
}
$("netBtn").onclick = () => {
  // Search-first picker (home restructure, spec rev5 §10): the
  // sheet opens with a search box and NOTHING enumerated — no
  // pre-rendered chain list on any surface. Results appear only
  // while a query is typed: chains that have a pager page jump
  // the pager to it; other EVM networks switch through the normal
  // path; families land on their chain page (§158: a pageless
  // family earns a session page from the tap).
  // §155 D6 (2026-11-18): ONE pinned entry sits above the search
  // — "All networks", the combined view — rendered at all times
  // (it is a selector option, not an enumerated chain list, so
  // the no-partial-list rule stands). Ethuram asked for it by
  // name: open the selector, tap All networks, see every held
  // token on every chain with the grand total.
  openSheet(`<h3>Network</h3>
    <div id="netAllSlot"></div>
    <input id="netSearch" placeholder="Search networks…" autocapitalize="none">
    <div id="netList"></div>
    <p class="msg err" id="netMsg"></p>`);
  const paint = () => {
    const q = $("netSearch").value.trim().toLowerCase();
    const host = $("netList");
    const totals = familyUsdTotals();
    const total = (v) => v == null ? "—" : usd(v);
    const check = `<svg class="ic ic-sm ic-brand"><use href="#i-check"/></svg>`;
    // The pinned All-networks entry: always rendered (empty
    // query included), outside the results list, wired to the
    // same view-all action the search match used to carry.
    const allSlot = $("netAllSlot");
    if (allSlot) {
      const selAll = viewKey === "all";
      allSlot.innerHTML = `<button class="netitem${selAll ? " sel" : ""}" data-viewall="1"><span><svg class="ic ic-sm"><use href="#i-layers"/></svg> All networks</span><span class="vtotal">${total(heroTotal())}${selAll ? " " + check : ""}</span></button>`;
      allSlot.querySelector("[data-viewall]").onclick = () => {
        viewKey = "all"; saveViewKey(); closeSheet(); renderMain();
      };
    }
    if (!q) { host.innerHTML = ""; return; }
    let html = "";
    // Chains with a pager page: jump the pager to the page.
    for (const s of homeScopes) {
      if (s.key === "all") continue;
      if (!String(s.name || "").toLowerCase().includes(q)) continue;
      const sel = scopeIndexForView(homeScopes) === homeScopes.indexOf(s);
      html += `<button class="netitem${sel ? " sel" : ""}" data-jump="${esc(s.key)}"><span>${esc(s.name || s.key)}</span><span class="vtotal">${s.key === "evm" ? total(totals.evm) : total(totals[s.key])}${sel ? " " + check : ""}</span></button>`;
    }
    // EVM networks without a page: switch (the switch creates
    // the page). SECURITY (audit M3): discovered-chain names are
    // registry data — escaped even though gateChains sanitises.
    const evmKeys = [...BUILTIN_NETWORK_KEYS, ...Object.keys(discoveredChains)];
    for (const k of evmKeys) {
      if (k === networkKey || homeScopes.some(s => s.key === "evm:" + k)) continue;
      const n = NETWORKS[k]; if (!n) continue;
      if (!n.name.toLowerCase().includes(q) && String(n.symbol || "").toLowerCase() !== q) continue;
      html += `<button class="netitem" data-net="${k}"><span>${esc(n.name)}${n.symbol ? ` <small style="color:var(--dim)">${esc(n.symbol)}</small>` : ""}</span><span class="vtotal">—</span></button>`;
    }
    // Families: jump when paged, else land on the chain page
    // via the §158 jump (data-xplore carries the family id).
    for (const m of RECEIVE_NETWORKS) {
      if (m.id === "evm" || m.id === "lightning") continue;
      if (!receiveNetworkMatches(m, q)) continue;
      if (homeScopes.some(s => s.key === m.id)) {
        const sel = viewKey === m.id;
        html += `<button class="netitem${sel ? " sel" : ""}" data-jump="${m.id}"><span>${esc(m.name)}</span><span class="vtotal">${total(totals[m.id])}${sel ? " " + check : ""}</span></button>`;
      } else {
        html += `<button class="netitem" data-xplore="${m.id}"><span>${esc(m.name)}${m.sub ? ` <small style="color:var(--dim)">${esc(m.sub)}</small>` : ""}</span><span class="vtotal">—</span></button>`;
      }
    }
    host.innerHTML = html || `<p class="tag">No networks match.</p>`;
    host.querySelectorAll("[data-jump]").forEach(b => b.onclick = () => {
      const idx = homeScopes.findIndex(s => s.key === b.dataset.jump);
      closeSheet();
      if (idx >= 0) { goTab("wallet"); pagerGoTo(idx); pagerCommit(idx); }
    });
    host.querySelectorAll("[data-net]").forEach(b => b.onclick = async () => {
      viewKey = "evm"; saveViewKey();
      const before = networkKey;
      await selectNetwork(b.dataset.net);
      if (networkKey === before) { closeSheet(); renderMain(); } // same network: selectNetwork only closed the sheet
    });
    host.querySelectorAll("[data-xplore]").forEach(b => b.onclick = () => {
      // §158: a pageless family lands ON its chain page (the
      // tap mints the session page) — no longer routed into
      // Explore, where the hero stayed on the old view.
      closeSheet(); goTab("wallet"); jumpToChainPage(b.dataset.xplore);
    });
  };
  $("netSearch").addEventListener("input", paint);
  paint();
};

// ---------- receive ----------
// Address-reuse note (quantum Phase 1, 2026-12-06): every UTXO
// family in Fluid reuses ONE fixed address, and sends return their
// change to it. The note states the consequence plainly, without
// alarm: payments to one address are linkable in public, and the
// first send from an address publishes its public key — the fact
// the Key exposure view (More tab) inventories per address.
const REUSE_NOTE = `<p class="tag">Fluid uses this same address every time. Payments to it can be linked together by anyone watching the chain — and the first time you send from it, your public key becomes public too.</p>`;
function qr(el, text) { QRCode.toDataURL(text, { width: 180, margin: 1 }).then(u => { const i = $(el); if (i) i.src = u; }).catch(() => {}); }
$("actReceive").onclick = () => {
  // Selector + search, not a scroll: one panel per network (the exact
  // blocks the old list stacked — same labels, QR ids, copy buttons and
  // state notes), and only the selected network's panel is in the sheet.
  // Entries + alias matching live in wallet-core (RECEIVE_NETWORKS) so the
  // search behaviour is unit-tested.
  const panels = {
    evm: `<p class="tag">EVM address — the same on every EVM network:</p>
      <img class="qr" id="qrEvm"><p class="mono">${wallet.address}</p>
      <button class="btn ghost" id="cpEvm">Copy EVM address</button>`,
    bitcoin: `<p class="tag">Bitcoin — Native SegWit address (bc1q…):</p>
      <img class="qr" id="qrBtc"><p class="mono">${btcAddr}</p>
      <button class="btn ghost" id="cpBtc">Copy SegWit address</button>
      <p class="tag">Bitcoin — Taproot address (bc1p…), same seed:</p>
      <img class="qr" id="qrBtcTr"><p class="mono">${btcTrAddr}</p>
      <button class="btn ghost" id="cpBtcTr">Copy Taproot address</button>
      <p class="tag">Both addresses are yours and both can receive BTC. Taproot is the newer format — some older services only send to SegWit. One difference matters for the long term: a SegWit address hides your public key behind a hash until you spend from it; a Taproot address shows the key itself.</p>
      ${REUSE_NOTE}`,
    lightning: `<div class="lnAddrOut"></div>
      <div id="rcvLnSlot"><p class="tag">Checking for your Lightning receive address…</p></div>
      <p class="tag">Fluid's Lightning is a real node inside this app, run from your own seed — nobody custodies your sats. Your reusable BOLT 12 offer (below, once the node has run) is your shareable Lightning address; a Lightning address registered to your Fluid name also works.</p>`,
    tron: `<p class="tag">Tron address (TRX and TRC20 tokens):</p>
      <img class="qr" id="qrTron"><p class="mono">${tronAddr}</p>
      <button class="btn ghost" id="cpTron">Copy Tron address</button>`,
    solana: `<p class="tag">Solana address (SOL and SPL tokens):</p>
      <img class="qr" id="qrSol"><p class="mono">${solAddr}</p>
      <button class="btn ghost" id="cpSol">Copy Solana address</button>`,
    sui: `<p class="tag">Sui address (SUI and Sui coins):</p>
      <img class="qr" id="qrSui"><p class="mono">${suiAddr}</p>
      <button class="btn ghost" id="cpSui">Copy Sui address</button>`,
    stellar: `<p class="tag">Stellar address (XLM and Stellar assets):</p>
      <img class="qr" id="qrStellar"><p class="mono">${stellarAddr}</p>
      <button class="btn ghost" id="cpStellar">Copy Stellar address</button>
      ${stellarFunded === false ? `<p class="tag">This account isn't activated yet — it activates when it first receives at least 1 XLM.</p>` : ""}`,
    ton: `<p class="tag">TON address (TON and jettons like USDT):</p>
      <img class="qr" id="qrTon"><p class="mono">${tonAddr}</p>
      <button class="btn ghost" id="cpTon">Copy TON address</button>
      ${tonState && tonState !== "active" ? `<p class="tag">This wallet deploys automatically with your first send — receiving works right away.</p>` : ""}`,
    near: `<p class="tag">NEAR address (implicit account — NEAR and NEP-141 tokens):</p>
      <img class="qr" id="qrNear"><p class="mono">${nearAddr}</p>
      <button class="btn ghost" id="cpNear">Copy NEAR address</button>
      ${nearExists === false ? `<p class="tag">This account is created when it first receives at least 0.00182 NEAR.</p>` : ""}`,
    algorand: `<p class="tag">Algorand address (ALGO and ASAs like USDC):</p>
      <img class="qr" id="qrAlgo"><p class="mono">${algoAddr}</p>
      <button class="btn ghost" id="cpAlgo">Copy Algorand address</button>`,
    tezos: `<p class="tag">Tezos address (XTZ and Tether USDt):</p>
      <img class="qr" id="qrTez"><p class="mono">${tezAddr}</p>
      <button class="btn ghost" id="cpTez">Copy Tezos address</button>
      <p class="tag">Your tz1 is ready to receive — a fresh address needs nothing before its first incoming transfer.</p>`,
    hedera: `<p class="tag">Hedera address (HBAR and Circle USDC):</p>
      <img class="qr" id="qrHba"><p class="mono">${hbaAddr}</p>
      <button class="btn ghost" id="cpHba">Copy Hedera address</button>
      ${hbaExists === false ? `<p class="tag">This account is created automatically by its first incoming transfer — the sender pays a small creation fee and you receive the full amount. No account number is needed.</p>` : ""}`,
    xrpl: `<p class="tag">XRP Ledger address (XRP and trust-line tokens):</p>
      <img class="qr" id="qrXrp"><p class="mono">${xrpAddr}</p>
      <button class="btn ghost" id="cpXrp">Copy XRP Ledger address</button>
      ${xrpFunded === false ? `<p class="tag">This account activates when it first receives at least the network base reserve (1 XRP).</p>` : ""}`,
    polkadot: `<p class="tag">Polkadot Asset Hub address (DOT, USDC, USDT on Asset Hub):</p>
      <img class="qr" id="qrDot"><p class="mono">${dotAddr}</p>
      <button class="btn ghost" id="cpDot">Copy Polkadot address</button>`,
    aptos: `<p class="tag">Aptos address (APT, USDC, USDt and other Aptos assets):</p>
      <img class="qr" id="qrAptos"><p class="mono">${aptosAddr}</p>
      <button class="btn ghost" id="cpAptos">Copy Aptos address</button>
      ${aptosExists === false ? `<p class="tag">This account isn't created yet — it is created when it first receives APT.</p>` : ""}`,
    stacks: `<p class="tag">Stacks address (STX, sBTC, USDA and other Stacks assets):</p>
      <img class="qr" id="qrStacks"><p class="mono">${stacksAddr}</p>
      <button class="btn ghost" id="cpStacks">Copy Stacks address</button>`,
    litecoin: `<p class="tag">Litecoin address:</p>
      <img class="qr" id="qrLtc"><p class="mono">${ltcAddr}</p>
      <button class="btn ghost" id="cpLtc">Copy Litecoin address</button>
      ${REUSE_NOTE}`,
    dogecoin: `<p class="tag">Dogecoin address:</p>
      <img class="qr" id="qrDoge"><p class="mono">${dogeAddr}</p>
      <button class="btn ghost" id="cpDoge">Copy Dogecoin address</button>
      ${REUSE_NOTE}`,
    bitcoincash: `<p class="tag">Bitcoin Cash address:</p>
      <img class="qr" id="qrBch"><p class="mono">${bchAddr}</p>
      <button class="btn ghost" id="cpBch">Copy Bitcoin Cash address</button>
      ${REUSE_NOTE}`,
    cardano: `<p class="tag">Cardano address (ADA and Cardano native tokens):</p>
      <img class="qr" id="qrAda"><p class="mono">${adaAddr}</p>
      <button class="btn ghost" id="cpAda">Copy Cardano address</button>`,
    zcash: `<p class="tag">Zcash address (transparent — t1):</p>
      <img class="qr" id="qrZec"><p class="mono">${zecAddr}</p>
      <button class="btn ghost" id="cpZec">Copy Zcash address</button>
      <p class="tag">Transparent addresses only — this wallet cannot receive shielded (zs…) or unified (ua…) payments.</p>
      ${REUSE_NOTE}`,
    dash: `<p class="tag">Dash address:</p>
      <img class="qr" id="qrDash"><p class="mono">${dashAddr}</p>
      <button class="btn ghost" id="cpDash">Copy Dash address</button>
      ${REUSE_NOTE}`,
  };
  // Cosmos: seven prefixes (six over one shared account, Injective on the
  // Keplr path) — one panel per chain, as the family's own sheets show.
  for (const c of COSMOS_CHAINS) {
    panels[c.key] = `<p class="tag">${c.name}${c.legacy ? " (legacy)" : ""} address (${c.symbol}):</p>
      <img class="qr" id="qrCosmos_${c.key}"><p class="mono">${cosmosAddrs[c.key]}</p>
      <button class="btn ghost" data-cpcosmos="${c.key}">Copy ${c.name} address</button>
      <p class="tag">${c.legacy
        ? "Sei's retired Cosmos form — most SEI now lives on Sei EVM."
        : c.key === "injective"
        ? "Injective uses the standard Keplr path, so this address matches Keplr/Leap for the same phrase. Its balance is unified with Injective EVM — the same account in its 0x form. Send each coin only on its own chain."
        : "One Cosmos account on six chains — only the prefix differs; this is its " + c.name + " form. Send each coin only on its own chain."}</p>`;
  }
  const binds = {
    evm: () => { qr("qrEvm", wallet.address); $("cpEvm").onclick = () => copyText(wallet.address, $("cpEvm")); },
    bitcoin: () => { qr("qrBtc", btcAddr); $("cpBtc").onclick = () => copyText(btcAddr, $("cpBtc"));
      qr("qrBtcTr", btcTrAddr); $("cpBtcTr").onclick = () => copyText(btcTrAddr, $("cpBtcTr")); },
    lightning: () => {
      // The "Your Lightning address" block tops this panel: the
      // Receive flow is where a user looks for the address people
      // pay them at, so its publish action lives here too — the
      // same block, from the same state, as the Lightning panel's
      // Receive section (paintLnAddress paints every surface).
      paintLnAddress();
      const paintLn = (ln, name, kind = "address") => {
        const slot = $("rcvLnSlot"); if (!slot) return; // sheet has moved on
        if (ln) {
          // The registered-domain line names the LIVE front door
          // (fluidwallet.dpdns.org) — it used to render FLUID_DOMAIN
          // (fluid.is-a.dev, the legacy display domain), which told
          // users their address lived on a domain it doesn't
          // (Lightning completion audit G7; pinned in tests).
          const label = kind === "offer"
            ? `Your Fluid node's offer${name ? ` (registered to ${esc(name)} — pay it from any Lightning wallet, or by name inside Fluid)` : ""}:`
            : `Your Lightning address${name ? ` (registered to ${esc(name)}.fluidwallet.dpdns.org)` : ""}:`;
          slot.innerHTML = `<p class="tag">${label}</p>
            <img class="qr" id="qrLn"><p class="mono">${esc(ln)}</p>
            <button class="btn ghost" id="cpLn">Copy Lightning ${kind === "offer" ? "offer" : "address"}</button>`;
          qr("qrLn", ln);
          $("cpLn").onclick = () => copyText(ln, $("cpLn"));
        } else {
          slot.innerHTML = `<p class="tag">No Lightning address is registered to your Fluid name yet — add one under “Your Fluid name” in the More tab and it will show here.</p>`;
        }
      };
      // Prefer the native node's own reusable BOLT 12 offer when the
      // node has been booted this session; otherwise the Lightning
      // target registered to the user's Fluid name — the native
      // offer (lnOffer) first, then a hosted address (ln).
      if (lnSession) {
        // P1-15 (completion audit §5.3): an amountless offer is only
        // payable when the node has receiving room. At receivable 0
        // the sheet says so plainly and renders NO artifact.
        const plan = lnReceivePlan({ receivableMsat: Number(lnSession.balance().receivableMsat || 0), requestedMsat: null, hasLsp: !!lnSession.lsp });
        if (plan.kind === "offer") {
          try { return paintLn(lnSession.createOffer(null, "Fluid"), null, "offer"); } catch { /* no peer yet — fall through */ }
        } else {
          const slot = $("rcvLnSlot");
          if (slot) slot.innerHTML = `<p class="tag">Your node can't receive yet — it has no channel with room in it. Open the Lightning panel (Wallet tab → Lightning) and receive a first payment — the payment itself opens your channel.</p>`;
          return;
        }
      }
      const myName = localStorage.getItem("fluid_name");
      if (!myName) {
        const slot = $("rcvLnSlot");
        if (slot) slot.innerHTML = `<p class="tag">Open the Lightning panel (Wallet tab → Lightning) once to start your node — your reusable receive offer will appear here. You can also register a Lightning address to your Fluid name under “Your Fluid name” in the More tab.</p>`;
        return;
      }
      resolveFluidName(myName).then(hit => {
        const t = hit ? lightningTargetForNameEntry(hit) : null;
        paintLn(t ? t.value : null, myName, t ? t.kind : "address");
      }).catch(() => paintLn(null, myName));
    },
    tron: () => { qr("qrTron", tronAddr); $("cpTron").onclick = () => copyText(tronAddr, $("cpTron")); },
    solana: () => { qr("qrSol", solAddr); $("cpSol").onclick = () => copyText(solAddr, $("cpSol")); },
    sui: () => { qr("qrSui", suiAddr); $("cpSui").onclick = () => copyText(suiAddr, $("cpSui")); },
    stellar: () => { qr("qrStellar", stellarAddr); $("cpStellar").onclick = () => copyText(stellarAddr, $("cpStellar")); },
    ton: () => { qr("qrTon", tonAddr); $("cpTon").onclick = () => copyText(tonAddr, $("cpTon")); },
    near: () => { qr("qrNear", nearAddr); $("cpNear").onclick = () => copyText(nearAddr, $("cpNear")); },
    algorand: () => { qr("qrAlgo", algoAddr); $("cpAlgo").onclick = () => copyText(algoAddr, $("cpAlgo")); },
    tezos: () => { qr("qrTez", tezAddr); $("cpTez").onclick = () => copyText(tezAddr, $("cpTez")); },
    hedera: () => { qr("qrHba", hbaAddr); $("cpHba").onclick = () => copyText(hbaAddr, $("cpHba")); },
    xrpl: () => { qr("qrXrp", xrpAddr); $("cpXrp").onclick = () => copyText(xrpAddr, $("cpXrp")); },
    polkadot: () => { qr("qrDot", dotAddr); $("cpDot").onclick = () => copyText(dotAddr, $("cpDot")); },
    aptos: () => { qr("qrAptos", aptosAddr); $("cpAptos").onclick = () => copyText(aptosAddr, $("cpAptos")); },
    stacks: () => { qr("qrStacks", stacksAddr); $("cpStacks").onclick = () => copyText(stacksAddr, $("cpStacks")); },
    litecoin: () => { qr("qrLtc", ltcAddr); $("cpLtc").onclick = () => copyText(ltcAddr, $("cpLtc")); },
    dogecoin: () => { qr("qrDoge", dogeAddr); $("cpDoge").onclick = () => copyText(dogeAddr, $("cpDoge")); },
    bitcoincash: () => { qr("qrBch", bchAddr); $("cpBch").onclick = () => copyText(bchAddr, $("cpBch")); },
    cardano: () => { qr("qrAda", adaAddr); $("cpAda").onclick = () => copyText(adaAddr, $("cpAda")); },
    zcash: () => { qr("qrZec", zecAddr); $("cpZec").onclick = () => copyText(zecAddr, $("cpZec")); },
    dash: () => { qr("qrDash", dashAddr); $("cpDash").onclick = () => copyText(dashAddr, $("cpDash")); },
  };
  for (const c of COSMOS_CHAINS) {
    binds[c.key] = () => {
      qr("qrCosmos_" + c.key, cosmosAddrs[c.key]);
      document.querySelectorAll("[data-cpcosmos]").forEach(b => b.onclick = () => copyText(cosmosAddrs[b.dataset.cpcosmos], b));
    };
  }
  // Default: the context the user came from (§4.2) — a family view
  // preselects that family's entry; All/EVM preselect the shared EVM
  // panel (the active network is an EVM chain).
  let selected = (viewKey === "all" || viewKey === "evm") ? "evm" : viewKey;
  // Sheet order (owner feedback, 2026-11-11): the network list
  // LEADS and the selected network's panel follows it — a normal
  // multi-network receive sheet. The Lightning address block lives
  // inside the Lightning panel like every other network's own
  // section, never as a banner over the list; and the search
  // drives BOTH halves: the list filters, and while a query is
  // typed the shown panel must be one of the hits, so a match is
  // on screen the moment it's typed. (Field report: searching
  // "algo" left the Algorand row at the bottom of the scroll box
  // under an unrelated Lightning panel — most users never found
  // it.)
  openSheet(`<h3>Receive</h3>
    <input id="rcvSearch" placeholder="Search networks…" autocapitalize="none">
    <div id="rcvList" style="max-height:38dvh;overflow-y:auto"></div>
    <hr style="border-color:var(--line)">
    <div id="rcvPanel"></div>`);
  const paintPanel = () => {
    const host = $("rcvPanel"); if (!host) return;
    host.innerHTML = panels[selected] || "";
    if (binds[selected]) binds[selected]();
    gameDecorateReceiveQrs();
  };
  const paintList = () => {
    const host = $("rcvList"); if (!host) return;
    const q = $("rcvSearch").value;
    const hits = filterReceiveNetworks(q);
    // Search moves the panel too: if the current selection fell
    // out of the hits, the panel follows the top hit — the match
    // and its address are visible without scrolling or a tap.
    // A selection that still matches (or a blank query) is left
    // exactly where the user put it.
    if (String(q).trim() && hits.length && !hits.some(m => m.id === selected)) {
      selected = hits[0].id;
      paintPanel();
    }
    host.innerHTML = hits.length
      ? hits.map(m => `<button class="netitem" data-rcv="${m.id}"><span>${esc(m.name)}${m.sub ? ` <small style="color:var(--dim)">${esc(m.sub)}</small>` : ""}</span>${m.id === selected ? '<span class="pill">SHOWING</span>' : ""}</button>`).join("")
      : `<p class="tag">No networks match.</p>`;
    document.querySelectorAll("[data-rcv]").forEach(b => b.onclick = () => {
      selected = b.dataset.rcv;
      paintPanel(); paintList();
      const p = $("rcvPanel"); if (p) p.scrollIntoView({ block: "nearest" });
    });
  };
  $("rcvSearch").addEventListener("input", paintList);
  paintPanel();
  paintList();
};

// ---------- send (EVM) ----------
// §4.2: the Send button dispatches on the current view — a family
// view opens that family's own send sheet; All/EVM open the EVM sheet.
/** All-networks send picker (2026-11-26 defect B): Send tapped
 * from the All view offers EVERY held asset across networks —
 * asset, network, balance and USD value per entry — instead of
 * dropping into the ACTIVE network's sheet, which stranded every
 * other chain's assets behind a manual network switch (the user
 * on All networks got "Send on BNB Chain" with BNB only).
 * Entries are gathered from the SAME balance state and with the
 * SAME price rules as the Assets rows (familyRowItems /
 * flattenHeldRows — the All page's own pipeline, held-only with
 * couldn't-load rows kept under evidence), and each entry routes
 * through the very descriptor Send the token pages use, so the
 * per-network sheets, the cash-out checkbox flow and
 * name/address resolution are all reached exactly as before.
 * A single-network view never comes here — it keeps its scoped
 * sheet (the actSend dispatch below). */
function openSendPicker() {
  const items = [];
  const dummyRender = () => "";
  const pushFam = (famKey, rowsArr, priceOf, descOf, labelOf) => {
    const fi = familyRowItems(famKey, rowsArr, priceOf, dummyRender);
    for (const it of fi.items) items.push({ ...it, desc: descOf(it.b), label: labelOf(it.b) });
  };
  // Bitcoin (a scalar family with its own row shape).
  items.push({ famKey: "bitcoin", amount: btcLoadFailed ? null : btcBal + btcTrBal,
    valueUsd: prices.BTC != null ? (btcBal + btcTrBal) * prices.BTC : null, symbol: "BTC",
    evidence: evidenceFams.has("bitcoin") || (Number(btcBal) + Number(btcTrBal)) > 0,
    desc: scalarTokenDesc("bitcoin"),
    scalar: { sym: "BTC", name: "Bitcoin", sub: "SegWit + Taproot", failed: btcLoadFailed, bal: btcBal + btcTrBal, price: prices.BTC, famKey: "bitcoin" } });
  // EVM, active chain — the failure shape when the load failed,
  // exactly as paintAssets renders it (§147/§154 included).
  {
    const net = NETWORKS[networkKey];
    let evmRows = evmLoadFailed
      ? evmChainFailureRows(networkKey, loadHeldTokens(net.chainId), loadCustomTokens(net.chainId))
      : balances;
    if (evmLoadFailed && networkKey === "rootstock" && rifSwLive && rifSwLive.status === "ok" && Number(rifSwLive.row.amount) > 0)
      evmRows = evmRows.map(r => r.rifSmartWallet ? rifSwLive.row : r);
    pushFam("evm", evmRows, (b) => evmRowPriceUsd(b, prices[net.priceSym]),
      (b) => evmDetailDesc(b), (b) => b.rifSmartWallet ? net.name + " · Smart wallet" : net.name);
  }
  // EVM, per-network reads (§147): selecting one switches the
  // network first, then opens that chain's send sheet pre-scoped
  // to the asset (evmChainRowDesc's send — the shipped pattern).
  for (const [k, st] of evmChainState) {
    if (k === networkKey || !st || !Array.isArray(st.rows)) continue;
    const cnet = NETWORKS[k]; if (!cnet) continue;
    evmRowCtxKey = k;
    let fi;
    try { fi = familyRowItemsNow("evm", st.rows, (b) => evmRowPriceUsd(b, prices[cnet.priceSym]), dummyRender); }
    finally { evmRowCtxKey = null; }
    for (const it of fi.items) items.push({ ...it, netKey: k, desc: evmChainRowDesc(k, it.b), label: it.b.rifSmartWallet ? cnet.name + " · Smart wallet" : cnet.name });
  }
  // Token families with their own detail descriptors.
  pushFam("tron", tronBalances, (b) => prices[b.symbol], (b) => tronDetailDesc(b), () => "Tron");
  pushFam("solana", solBalances, (b) => prices[b.symbol], (b) => solanaDetailDesc(b), () => "Solana");
  pushFam("sui", suiBalances, (b) => prices[b.symbol], (b) => suiDetailDesc(b), () => "Sui");
  // Sheet families routed by familyTokenDesc.
  const sheetFams = [["stellar", stellarBalances, "Stellar"], ["ton", tonBalances, "TON"], ["near", nearBalances, "NEAR"],
    ["algorand", algoBalances, "Algorand"], ["tezos", tezBalances, "Tezos"], ["hedera", hbaBalances, "Hedera"],
    ["xrpl", xrpBalances, "XRP Ledger"], ["polkadot", dotBalances, "Polkadot Asset Hub"], ["aptos", aptosBalances, "Aptos"], ["stacks", stacksBalances, "Stacks"]];
  for (const [key, rows, label] of sheetFams) {
    if (!rows.length) continue;
    pushFam(key, rows, (b) => key === "near" && b.symbol === "wNEAR" ? prices.NEAR : prices[b.symbol], (b) => familyTokenDesc(key, b), () => label);
  }
  // Cosmos chains: one native row per chain, as on the All page.
  for (const r of cosmosRows) {
    const p = prices[r.symbol];
    items.push({ famKey: r.key, amount: r.amount, valueUsd: p != null && r.amount != null ? Number(r.amount) * p : null,
      symbol: r.symbol, evidence: evidenceFams.has(r.key) || Number(r.amount) > 0, desc: familyTokenDesc(r.key, r), cosmosRow: r });
  }
  // Scalar families (LTC/DOGE/BCH/ADA/ZEC/DASH).
  const scalarCfgs = [
    ["litecoin", "LTC", "Litecoin", "Native SegWit", ltcLoadFailed, ltcBal, prices.LTC],
    ["dogecoin", "DOGE", "Dogecoin", "Legacy", dogeLoadFailed, dogeBal, prices.DOGE],
    ["bitcoincash", "BCH", "Bitcoin Cash", "CashAddr", bchLoadFailed, bchBal, prices.BCH],
    ["cardano", "ADA", "Cardano", "Shelley", adaLoadFailed, adaBal, prices.ADA],
    ["zcash", "ZEC", "Zcash", "Transparent", zecLoadFailed, zecBal, prices.ZEC],
    ["dash", "DASH", "Dash", "Legacy", dashLoadFailed, dashBal, prices.DASH],
  ];
  for (const [key, sym, name, sub, failed, bal, price] of scalarCfgs)
    items.push({ famKey: key, amount: failed ? null : bal, valueUsd: price != null ? bal * price : null, symbol: sym,
      evidence: evidenceFams.has(key) || Number(bal) > 0, desc: scalarTokenDesc(key),
      scalar: { sym, name, sub, failed, bal, price, famKey: key } });
  const entries = flattenHeldRows(items);
  // Nothing held anywhere (or nothing settled yet): fall back to
  // the active network's sheet, whose own loading/failure notes
  // say exactly where things stand — never an empty picker.
  if (!entries.length) return openEvmSendSheet();
  const rowHtml = (e, i) => {
    if (e.scalar) return scalarRowHtml({ attr: `data-sendpick="${i}"`, ...e.scalar });
    if (e.cosmosRow) {
      const r = e.cosmosRow, p = prices[r.symbol];
      return `<div class="row" data-sendpick="${i}">
        <span class="logowrap">${tokenLogoHtml({ symbol: r.symbol }, r.key)}</span>
        <span class="grow"><b class="rname">${esc(r.name)}${r.legacy ? " (legacy)" : ""}</b><small>${esc(r.symbol)} · Cosmos</small></span>
        <span class="amt">${r.amount == null
          ? `<b>—</b><small>couldn't load</small>`
          : `<b>${fmt(r.amount)}</b><small>${p != null ? usd(Number(r.amount) * p) : (Number(r.amount) > 0 ? "" : usd(0))}</small>`}</span></div>`;
    }
    if (e.netKey) { evmRowCtxKey = e.netKey; try { return tokenRowHtml(e.b, e.valueUsd, e.label, `data-sendpick="${i}"`, "evm"); } finally { evmRowCtxKey = null; } }
    return tokenRowHtml(e.b, e.valueUsd, e.label, `data-sendpick="${i}"`, e.famKey);
  };
  openSheet(`<h3>Send — choose an asset</h3>
    <p class="tag">Every asset you hold, across all networks. Tap one to send it.</p>
    ${entries.map(rowHtml).join("")}`);
  document.querySelectorAll("[data-sendpick]").forEach(el =>
    el.addEventListener("click", () => { const e = entries[Number(el.getAttribute("data-sendpick"))]; if (e && e.desc && e.desc.send) e.desc.send(); }));
}
$("actSend").onclick = () => {
  if (viewKey === "all") return openSendPicker();
  if (viewKey === "evm") return openEvmSendSheet();
  if (viewKey === "bitcoin") return openBtcSheet();
  if (viewKey === "lightning") return openLightningPanel();
  if (viewKey === "litecoin") return openLtcSheet();
  if (viewKey === "dogecoin") return openDogeSheet();
  if (viewKey === "bitcoincash") return openBchSheet();
  if (viewKey === "cardano") return openCardanoSheet();
  if (viewKey === "zcash") return openZecSheet();
  if (viewKey === "dash") return openDashSheet();
  if (isCosmosView()) { const row = cosmosRows.find(r => r.key === viewKey); if (row) return openCosmosSheet(row); return openEvmSendSheet(); }
  const nativeOf = (rows) => rows.find(b => !b.address && !b.contract) || rows[0];
  if (viewKey === "tron") return openTronSheet(nativeOf(tronBalances));
  if (viewKey === "solana") return openSolanaSheet(nativeOf(solBalances));
  if (viewKey === "sui") return openSuiSheet(nativeOf(suiBalances));
  if (viewKey === "stellar") return openStellarSheet(nativeOf(stellarBalances));
  if (viewKey === "ton") return openTonSheet(nativeOf(tonBalances));
  if (viewKey === "near") return openNearSheet(nativeOf(nearBalances));
  if (viewKey === "algorand") return openAlgoSheet(nativeOf(algoBalances));
  if (viewKey === "tezos") return openTezosSheet(nativeOf(tezBalances));
  if (viewKey === "hedera") return openHederaSheet(nativeOf(hbaBalances));
  if (viewKey === "xrpl") return openXrplSheet(nativeOf(xrpBalances));
  if (viewKey === "polkadot") return openDotSheet(nativeOf(dotBalances));
  if (viewKey === "aptos") return openAptosSheet(nativeOf(aptosBalances));
  if (viewKey === "stacks") return openStacksSheet(nativeOf(stacksBalances));
  return openEvmSendSheet();
};
// ---------- cash-out deposits (non-custodial ramp fees) ----------
// A send the user declares as a CASH-OUT — they finished a provider's
// own sale steps and came back with the provider's deposit address
// and its exact quoted amount — is composed with Fluid's own fee
// under the ramp-fee design (wallet-core's rampFeeQuote and friends):
// the provider receives its full quoted amount, Fluid's fee is a
// separate line in the review sentence, sized by the fee law. Plain
// sends are untouched: the toggle defaults off, and every refusal
// inside the composition falls back to the plain send with the fee
// printed as $0 — never a silent charge, and never a silently
// dropped one either (the sentence always shows the fee line).
const RAMP_FEE_FIAT_SYMBOLS = { NGN: "₦", KES: "KSh ", GHS: "GH₵", ZAR: "R ", USD: "$", EUR: "€", GBP: "£" };
function rampFeeFieldsHtml(p) {
  return `<label class="tag" style="display:block;margin-top:10px"><input type="checkbox" id="${p}Ramp"> This is a cash-out — I'm sending to a provider's deposit address for a sale</label>
  <div id="${p}RampFields" class="hidden">
    <input id="${p}ProvName" placeholder="Provider name (optional)" autocapitalize="words">
    <input id="${p}FiatAmt" inputmode="decimal" placeholder="The provider will pay you (fiat amount)">
    <input id="${p}FiatRate" inputmode="decimal" placeholder="Provider's rate — fiat per $1 (e.g. 1378)">
    <input id="${p}FiatCur" placeholder="Currency (e.g. NGN)" autocapitalize="characters">
    <p class="tag">Fluid composes the sale with its own fee where the fee law allows — the provider still receives the full amount in the amount box. The review sentence shows the fee before you confirm. Leave the rate blank and the sale simply carries no Fluid fee.</p>
  </div>`;
}
function wireRampFeeFields(p) {
  const box = $(p + "Ramp");
  if (box) box.onchange = () => { const f = $(p + "RampFields"); if (f) f.classList.toggle("hidden", !box.checked); };
}
function readRampFeeInputs(p) {
  const box = $(p + "Ramp");
  if (!box || !box.checked) return null;
  const fiatAmt = Number(($(p + "FiatAmt") || {}).value);
  const rate = Number(($(p + "FiatRate") || {}).value);
  const cur = String((($(p + "FiatCur") || {}).value || "")).trim().toUpperCase();
  const sym = RAMP_FEE_FIAT_SYMBOLS[cur] || (cur ? cur + " " : "");
  return {
    providerName: String((($(p + "ProvName") || {}).value || "")).trim(),
    fiatText: Number.isFinite(fiatAmt) && fiatAmt > 0 ? sym + fiatAmt.toLocaleString("en-US", { maximumFractionDigits: 2 }) : "",
    amountOutUsd: Number.isFinite(fiatAmt) && fiatAmt > 0 && Number.isFinite(rate) && rate > 0 ? fiatAmt / rate : null,
  };
}
function saveRampOrder(record) {
  try { saveRampFeeOrder(localStorage, record); } catch { /* storage blocked: the in-sheet flow still stands */ }
  return record;
}
function openRampOrder(family, chainKey = null) {
  try {
    return loadRampFeeOrders(localStorage).find(r => r.family === family
      && (chainKey == null || r.chainKey === chainKey)
      && (r.status === "leg1-sent" || r.status === "provider-confirmed" || r.status === "fee-return-due")) || null;
  } catch { return null; }
}
function rampOrderId() {
  return "ramp-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e9).toString(36);
}
/** The tier-2 continuation panel: the deposit is sent; the fee send
 *  waits for the provider's confirmation (the ordering IS the safety
 *  property — a failed sale never costs the fee), and a refund marks
 *  the order closed with nothing owed. Self-contained: it re-renders
 *  itself into its container after every step, and the same panel is
 *  what a reopened send sheet offers for an unfinished sale. */
function mountRampOrderPanel(container, record, sendFee) {
  if (!container) return;
  container.innerHTML = `<p class="tag">${esc(rampFeeOrderSummary(record))}</p>`
    + ((record.status === "leg1-sent" || record.status === "provider-confirmed")
      ? `<button class="btn" data-ramp-fee-send>Provider confirmed — send Fluid's fee</button>
         <button class="btn ghost" data-ramp-refunded>The sale failed / was refunded</button>` : "")
    + (record.status === "fee-return-due"
      ? `<p class="tag">Fluid's fee for this sale is on its way back to your address — it returns automatically.</p>` : "")
    + `<p class="msg err" data-ramp-msg></p>`;
  const msgEl = container.querySelector("[data-ramp-msg]");
  const refBtn = container.querySelector("[data-ramp-refunded]");
  if (refBtn) refBtn.onclick = () => {
    try {
      const next = rampFeeOrderTransition(record, "provider-refunded");
      saveRampOrder(next);
      mountRampOrderPanel(container, next, sendFee);
    } catch (e) { if (msgEl) msgEl.textContent = e.message; }
  };
  const feeBtn = container.querySelector("[data-ramp-fee-send]");
  if (feeBtn) feeBtn.onclick = async () => {
    try {
      feeBtn.disabled = true;
      let rec = record;
      if (rec.status === "leg1-sent") { rec = rampFeeOrderTransition(rec, "provider-confirmed"); saveRampOrder(rec); }
      if (msgEl) msgEl.textContent = "Sending Fluid's fee…";
      const { hash } = await sendFee(rec);
      rec = rampFeeOrderTransition(rec, "fee-sent", { txid: hash }); saveRampOrder(rec);
      rec = rampFeeOrderTransition(rec, "complete"); saveRampOrder(rec);
      mountRampOrderPanel(container, rec, sendFee);
    } catch (e) {
      if (msgEl) msgEl.textContent = "Fee send failed: " + humanizeTxError(e);
      feeBtn.disabled = false;
    }
  };
}
function openRampOrderSheet(record, sendFee) {
  openSheet(`<h3>Cash-out in progress</h3>
    <div id="roPanel"></div>
    <p class="tag">You can close this and finish later — the sale is saved on this device, and the send sheet will offer to complete it.</p>`);
  mountRampOrderPanel($("roPanel"), record, sendFee);
}
/** The tier-2 fee send, per family — an ordinary plain send of the
 *  recorded fee amount to the recorded collection address. */
function evmRampSendFee(record) {
  return async (rec) => {
    const dec = rec.token.decimals ?? 6;
    const tx = await executeSend(wallet, rec.chainKey, {
      to: rec.feeTo, amount: ethers.formatUnits(BigInt(rec.feeRaw), dec),
      token: rec.token.address ? { address: rec.token.address, decimals: dec } : null,
    });
    return { hash: tx.hash };
  };
}
function solanaRampSendFee() {
  return async (rec) => {
    const dec = rec.token.decimals ?? 6;
    const { hash } = await sendSolana(wallet.mnemonic.phrase, {
      to: rec.feeTo, amount: ethers.formatUnits(BigInt(rec.feeRaw), dec),
      token: rec.token.address ? { address: rec.token.address, decimals: dec, program: rec.token.program || undefined } : null,
    });
    return { hash };
  };
}
function tronRampSendFee() {
  return async (rec) => {
    const dec = rec.token.decimals ?? 6;
    const { hash } = await sendTron(wallet, {
      to: rec.feeTo, amount: ethers.formatUnits(BigInt(rec.feeRaw), dec),
      token: rec.token.address ? { address: rec.token.address, decimals: dec } : null,
    });
    return { hash };
  };
}

// ---------- RIF smart wallet sheets (§154) ----------
// The smart wallet's RBTC gets its own surfaces, never the
// plain account's: its send runs through the RIF Relay (the
// owner signs, a relay submits, the fee comes out of the smart
// wallet and is shown from the relay's live estimate before
// confirming), its receive address is the smart wallet's own,
// and its swap surface states honestly that swaps out of the
// smart wallet are not available yet — Rootstock's swap routes
// fund their locks from the plain account, so the working path
// is one relayed send to the user's own account first.
function openRifSendSheet(row, opts = {}) {
  if (balanceUnknownGate(row, "Rootstock")) return;
  const sw = row.smartWalletAddress || rifSmartWalletAddress(wallet.address);
  if (row.amount != null && Number(row.amount) <= 0) {
    openSheet(`<h3>Smart wallet RBTC</h3>
      <p><b>0 RBTC</b> · in your RIF Relay smart wallet on Rootstock<br><span class="mono">${esc(sw || "")}</span></p>
      <p class="tag">Your smart wallet holds no RBTC right now, so there is nothing to send. Payouts from Bitcoin-family swaps to Rootstock land here when you claim them.</p>`);
    return;
  }
  let pendingRif = null;
  openSheet(`<h3>Send RBTC — smart wallet</h3>
    <p><b>${fmt(row.amount)} RBTC</b> · in your RIF Relay smart wallet on Rootstock<br><span class="mono">${esc(sw || "")}</span></p>
    <p class="tag">This RBTC sits in your smart wallet, not your plain Rootstock account. A relay submits the send for you and takes its fee out of the smart wallet — the fee is estimated live and shown before you confirm, and the send refuses if the fee moves past the bound you reviewed.</p>
    <input id="rifTo" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" data-autofocus placeholder="Recipient 0x… address or Fluid name" value="${opts.prefillTo ? esc(opts.prefillTo) : ""}">
    <div style="display:flex;align-items:center;gap:8px;margin:2px 0 6px">
      <input id="rifAmt" inputmode="decimal" placeholder="Amount" style="flex:1">
      <button class="btn ghost" id="rifMax" style="margin:0;padding:4px 12px">MAX</button>
    </div>
    <button class="btn" id="rifReview">Review send</button>
    <div id="rifIntent" class="hidden">
      <p class="seed" id="rifIntentText"></p>
      <button class="btn" id="rifConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="rifMsg"></p>
    <p class="tag">The recipient receives exactly the amount you enter; the relay fee comes out of the smart wallet on top of it. Sends are final.</p>`);
  $("rifMax").onclick = async () => {
    try {
      msg("rifMsg", "Asking the relay for its fee…", true);
      // The fee is gas-priced, not amount-priced: a nominal
      // amount prices it, then MAX is the balance minus it.
      const est = await estimateRifRelayCall({ phrase: wallet.mnemonic.phrase, to: wallet.address, valueWei: "100000000000000" });
      const maxWei = BigInt(est.balanceWei) - BigInt(est.feeWei);
      if (maxWei <= 0n) return msg("rifMsg", "The relay fee would take the whole smart wallet balance — there is nothing left to send.");
      $("rifAmt").value = swapRawToAmount(maxWei.toString(), 18);
      msg("rifMsg", "");
    } catch (e) { msg("rifMsg", e.message); }
  };
  $("rifReview").onclick = async () => {
    const toRaw = $("rifTo").value.trim(), amount = $("rifAmt").value.trim();
    if (!toRaw) return msg("rifMsg", "Enter a recipient.");
    if (!amount || Number(amount) <= 0) return msg("rifMsg", "Enter an amount.");
    if (Number(amount) > Number(row.amount)) return msg("rifMsg", "Amount is more than your smart wallet balance.");
    let to;
    try {
      const r = await resolveChainRecipient(toRaw, { isValidAddress: (a) => /^0x[0-9a-fA-F]{40}$/.test(a), field: "evm", chainLabel: "Rootstock" });
      to = r.to;
      if (r.name) toast("Name resolved");
    } catch (e) { return msg("rifMsg", e.message); }
    let amountWei;
    try { amountWei = ethers.parseUnits(amount, 18); } catch { return msg("rifMsg", "That amount was unreadable."); }
    try {
      msg("rifMsg", "Asking the relay for its fee…", true);
      const est = await estimateRifRelayCall({ phrase: wallet.mnemonic.phrase, to, valueWei: amountWei.toString() });
      const feeWei = BigInt(est.feeWei);
      const boundWei = (feeWei * 11n + 9n) / 10n; // the reviewed fee + 10% drift headroom
      pendingRif = { to, amount, amountWei: amountWei.toString(), maxFeeWei: boundWei.toString() };
      const feeTxt = swapRawToAmount(feeWei.toString(), 18);
      $("rifIntentText").textContent = `Send ${amount} RBTC from your RIF Relay smart wallet on Rootstock to ${to}. A relay submits the send and takes its fee of about ${feeTxt} RBTC out of the smart wallet, on top of the amount — ${swapRawToAmount((amountWei + feeWei).toString(), 18)} RBTC leaves the smart wallet in total. If the relay's fee jumps past ${swapRawToAmount(boundWei.toString(), 18)} RBTC before you confirm, the send stops and asks you to review again. Sends are final.`;
      setBalanceAfter($("rifIntentText"), { balance: row.amount, amount, fee: feeTxt, symbol: "RBTC", decimals: 8 });
      show("rifIntent"); msg("rifMsg", "");
    } catch (e) { msg("rifMsg", e.message); }
  };
  $("rifConfirm").onclick = async () => {
    if (!pendingRif) return;
    const btn = $("rifConfirm");
    try {
      setSendBusy(btn, true);
      msg("rifMsg", "Signing locally and asking the relay to submit…", true);
      const { txHash, feeWei, confirmed } = await sendRifSmartWalletRbtc({ phrase: wallet.mnemonic.phrase, to: pendingRif.to, amountWei: pendingRif.amountWei, maxFeeWei: pendingRif.maxFeeWei });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash: txHash, amount: pendingRif.amount, symbol: "RBTC", to: pendingRif.to, explorer: NETWORKS.rootstock.explorer, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingRif; pendingRif = null;
      showTxSuccess({ verb: "Sent", amount: done.amount, symbol: "RBTC",
        logoHtml: tokenLogoHtml(row, "evm"), to: done.to, familyName: "Rootstock · Smart wallet",
        feeText: `Relay fee ${swapRawToAmount(feeWei, 18)} RBTC`,
        explorerUrl: historyTxUrl({ hash: txHash, explorer: NETWORKS.rootstock.explorer }), txid: txHash, pending: !confirmed });
      rescanAfterActivity();
    } catch (e) { sendFailed(btn, "rifMsg", e); }
  };
}

function openRifSwapInfoSheet(row) {
  openSheet(`<h3>Swap RBTC — smart wallet</h3>
    <p><b>${row.amount == null ? "—" : fmt(row.amount)} RBTC</b> · in your RIF Relay smart wallet on Rootstock</p>
    <p class="tag">Swaps out of the smart wallet aren't available yet. A Rootstock swap locks its RBTC from the account that creates it, and Fluid's swap routes are built on your plain Rootstock account — the smart wallet's RBTC can't fund those locks directly today, and Fluid won't offer a swap it can't prove end to end.</p>
    <p class="tag">The working path takes one extra step: send the RBTC to your own Rootstock account (one relayed send, fee shown before you confirm), then swap from there as normal.</p>
    <button class="btn" id="rifSwapSendFirst">Send to my Rootstock account</button>
    <button class="btn ghost" id="rifSwapOpen" style="margin-top:8px">Open the swap sheet</button>`);
  $("rifSwapSendFirst").onclick = () => openRifSendSheet(row, { prefillTo: wallet.address });
  $("rifSwapOpen").onclick = async () => {
    await openAfterNetworkSwitch("rootstock", () => { pendingSwapFrom = { netKey: "rootstock", address: null }; $("actSwap").click(); });
  };
}

function openRifReceiveSheet(row) {
  const sw = row.smartWalletAddress || rifSmartWalletAddress(wallet.address);
  openSheet(`<h3>Receive RBTC — smart wallet</h3>
    <p class="tag">This is your RIF Relay smart wallet's own address on Rootstock. RBTC sent here lands in the smart wallet — separate from your plain Rootstock account's address.</p>
    <p class="seed" id="rifRecvAddr" style="word-break:break-all;cursor:pointer" title="Tap to copy">${esc(sw || "")}</p>
    <button class="btn" id="rifRecvCopy">Copy address</button>`);
  const copy = () => { copyText(sw, $("rifRecvAddr")); toast("Address copied"); };
  $("rifRecvCopy").onclick = copy;
  $("rifRecvAddr").onclick = copy;
}

function openEvmSendSheet(prefer = null) {
  // The price rule is the Assets rows' own (priceOfRow: the row's
  // list price wins, else the symbol price) — the selector and
  // the balance line below render the SAME balance state the
  // home rows show, never a fresh unaccounted read (2026-11-26
  // defect A).
  const pxOf = (b) => evmRowPriceUsd(b, prices[NETWORKS[networkKey].priceSym]);
  openSheet(`<h3>Send on ${NETWORKS[networkKey].name}</h3>
    <div id="sRampOrder"></div>
    ${!balances.length ? `<p class="tag" id="sLoadNote">${evmLoadFailed ? "Balances couldn't load right now — tap More → Refresh and try again." : "Balances are still loading — wait a moment and try again."}</p>` : ""}
    <select id="sToken">${balances.map((b, i) => `<option value="${i}"${b.rifSmartWallet ? " disabled" : ""}>${b.verified === false ? "⚠ " : ""}${esc(b.symbol)} — ${esc(heldBalanceText(b.amount, b.symbol, pxOf(b)))}${b.rifSmartWallet ? " (in your smart wallet — send it from its own page)" : ""}</option>`).join("")}</select>
    <p class="tag" id="sBalLine" style="margin:2px 0 0"></p>
    <input id="sTo" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" data-autofocus placeholder="Recipient 0x… address or Fluid name (e.g. kemi)">
    <input id="sAmt" inputmode="decimal" placeholder="Amount">
    <div style="display:flex;align-items:center;gap:8px;margin:2px 0 6px">
      <p class="tag" id="sAmtUsd" style="flex:1;margin:0"></p>
      <button class="btn ghost" id="sMax" style="margin:0;padding:4px 12px">MAX</button>
    </div>
    ${rampFeeFieldsHtml("s")}
    <button class="btn" id="sReview">Review send</button>
    <div id="sIntent" class="hidden">
      <p class="seed" id="sIntentText"></p>
      <button class="btn" id="sConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="sMsg"></p>
    <p class="tag">For Bitcoin, tap the Bitcoin row instead.</p>`);
  wireRampFeeFields("s");
  // Live USD under the amount (2026-11-12): priced only from a
  // price the app already holds (the getPrices-fed map, else the
  // row's own list price); no price → the line stays empty.
  const paintSendAmtUsd = () => {
    const el = $("sAmtUsd"); if (!el) return;
    const b = balances[Number($("sToken").value)];
    el.textContent = amountUsdLine($("sAmt").value.trim(), b ? pxOf(b) : null) || "";
  };
  // The selected asset's balance + USD value, kept beside the
  // amount field and repainted whenever the selection changes
  // (2026-11-26 defect A). An unloaded balance says so — never a
  // blank, never a fake zero.
  const paintSendBal = () => {
    const el = $("sBalLine"); if (!el) return;
    const b = balances[Number($("sToken").value)];
    el.textContent = !b ? (evmLoadFailed ? "Balance couldn't load" : "") : sheetBalanceLine(b.amount, b.symbol, pxOf(b));
  };
  paintSendBal();
  $("sAmt").addEventListener("input", paintSendAmtUsd);
  $("sToken").addEventListener("change", () => { paintSendAmtUsd(); paintSendBal(); });
  // Token-detail entry (item F): open with the tapped token already
  // selected — the picker holds balances indices; a null address is
  // the native row. An unmatched preference leaves the default.
  if (prefer) {
    const idx = balances.findIndex(x => !x.rifSmartWallet && (x.address || null) === (prefer.address || null));
    if (idx >= 0) { $("sToken").value = String(idx); paintSendAmtUsd(); paintSendBal(); }
  }
  // MAX fills the EXACT on-chain balance (a fresh read; the row's
  // exact string as fallback) — never the rounded display value,
  // which can exceed the real balance by dust (2026-11-12 repair).
  $("sMax").onclick = async () => {
    const b = balances[Number($("sToken").value)];
    if (!b) return;
    let exact = null;
    try { exact = await getEvmTokenBalance(wallet, networkKey, b.address ? b : null); } catch { /* row string fallback below */ }
    $("sAmt").value = exact != null ? exact : String(b.amount);
    paintSendAmtUsd();
  };
  // Audit P1-9: the two states above are exactly where a stale
  // build strands this sheet after a deploy — a failed load checks
  // the served build stamp now; a load still unfinished at the
  // deadline checks it then. A moved stamp replaces the note with
  // the refresh offer; anything else leaves the copy untouched.
  if (!balances.length) {
    const note = $("sLoadNote");
    if (evmLoadFailed) staleBuildCheck(note, true);
    else setTimeout(() => { if (!balances.length) staleBuildCheck(note, true); }, STALE_BUILD_DEADLINE_MS);
  }
  const sOpenOrder = openRampOrder("evm", networkKey);
  if (sOpenOrder) mountRampOrderPanel($("sRampOrder"), sOpenOrder, evmRampSendFee(sOpenOrder));
  $("sReview").onclick = async () => {
    let to = $("sTo").value.trim();
    let sendName = null;
    const amount = $("sAmt").value.trim(), b = balances[Number($("sToken").value)];
    if (!to) return msg("sMsg", "Enter a recipient.");
    // Recipient resolution is the shared resolveChainRecipient path
    // (audit P1-2): a well-formed address is accepted as a raw
    // external address; a name-shaped string is checked against the
    // registry, and only that registry read decides whether the
    // name exists; anything else is reported as what it is — a
    // malformed address. The three states are never conflated.
    if (!/^0x[0-9a-fA-F]{40}$/.test(to)) msg("sMsg", "Checking the recipient…", true);
    try {
      const r = await resolveChainRecipient(to, { isValidAddress: (a) => /^0x[0-9a-fA-F]{40}$/.test(a), field: "evm", chainLabel: NETWORKS[networkKey].name });
      to = r.to; sendName = r.name;
    } catch (e) { return msg("sMsg", e.message); }
    if (sendName) {
      toast("Name resolved");
      msg("sMsg", sendName + "." + FLUID_DOMAIN + " → " + to.slice(0, 10) + "…", true);
    } else msg("sMsg", "");
    const resolvedNote = sendName ? sendName + "." + FLUID_DOMAIN + " → " + to.slice(0, 10) + "… · " : "";
    // Address-poisoning check (raw addresses only — Fluid names are verified
    // against the registry): warn if the recipient imitates an address the
    // user knows (own address or a past recipient). Never a hard block.
    let poisonNote = "";
    if (!sendName && /^0x[0-9a-fA-F]{40}$/.test(to)) {
      const known = [wallet.address, ...JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]").map(x => x.to).filter(Boolean)];
      const look = looksLikePoison(to, known);
      if (look) poisonNote = `⚠ This address starts and ends like ${look.slice(0, 6)}…${look.slice(-4)} which you've used before, but it is NOT the same address — this is how address-poisoning scams work. Double-check every character.`;
    }
    const warnPrefix = poisonNote ? poisonNote + " " : "";
    // An empty token list means the balances never loaded — say so
    // plainly instead of the misleading "Enter an amount." (the
    // dropdown is empty because there is nothing to pick, not
    // because the user forgot the amount).
    if (evmLoadFailed) return msg("sMsg", warnPrefix + resolvedNote + "Balances couldn't load right now — tap More → Refresh and try again.");
    if (!b) return msg("sMsg", warnPrefix + resolvedNote + "Balances are still loading — wait a moment and try again.");
    if (b.rifSmartWallet) return msg("sMsg", warnPrefix + resolvedNote + "That RBTC sits in your RIF Relay smart wallet, not this account — open its row on the Rootstock page and use its own Send, which runs through the relay.");
    if (!amount || Number(amount) <= 0) return msg("sMsg", warnPrefix + resolvedNote + "Enter an amount.");
    // Cash-out deposits take their own review path: the composition
    // is priced and the design's sentence painted BEFORE the balance
    // gate, so the fee disclosure exists even when the send itself
    // then refuses on funds.
    const rampIn = readRampFeeInputs("s");
    if (rampIn) {
      pendingSend = null;
      show("sIntent", false);
      try {
        msg("sMsg", "Pricing this cash-out…", true);
        const token = b.address ? b : null;
        const dec = token ? token.decimals : 18;
        const px = Number(prices[b.symbol]);
        const amountInUsd = Number(amount) * px;
        const est = await estimateRampFeeEvmGasUsd(wallet, networkKey, { to, amount, token, nativePriceUsd: prices[NETWORKS[networkKey].priceSym] });
        const quote = rampFeeQuote({ family: "evm", chainKey: networkKey,
          tier1Eligible: rampTier1Eligible("evm", networkKey, token),
          amountInUsd, amountOutUsd: rampIn.amountOutUsd,
          gasUsd: est.gasUsd, composeExtraUsd: est.extraGasUsd,
          leg2GasUsd: Math.max(0, est.gasUsd - est.extraGasUsd),
          providerRaw: ethers.parseUnits(String(amount), dec), tokenDecimals: dec, tokenPriceUsd: px });
        const feeText = ethers.formatUnits(quote.feeRaw, dec);
        const totalText = ethers.formatUnits(quote.totalRaw, dec);
        const netFeeText = (quote.tier === 2
          ? fmtFixed(2 * Number(est.bareGasNativeText))
          : fmtFixed(Number(est.gasNativeText))) + " " + NETWORKS[networkKey].symbol;
        $("sIntentText").textContent = formatRampSellIntent({ tier: quote.tier,
          amountText: amount, symbol: b.symbol, authorisation: quote.tier === 1,
          fiatText: rampIn.fiatText || ("$" + (Number.isFinite(amountInUsd) ? amountInUsd.toFixed(2) : amount)),
          providerName: rampIn.providerName, feeText, totalText, networkFeeText: netFeeText })
          + (b.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
        setBalanceAfter($("sIntentText"), { balance: b.amount, amount: totalText, fee: null, symbol: b.symbol });
        show("sIntent");
        if (Number(totalText) > Number(b.amount)) {
          return msg("sMsg", warnPrefix + resolvedNote + (quote.tier
            ? "That amount plus Fluid's fee is more than your balance."
            : "Amount is more than your balance."));
        }
        pendingSend = { to, amount, token, symbol: b.symbol, name: sendName,
          feeNative: Number(est.gasNativeText), ramp: { quote, rampIn } };
        msg("sMsg", poisonNote);
      } catch (e) { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the sheet */ } msg("sMsg", warnPrefix + "Could not price this cash-out: " + humanizeTxError(e)); }
      return;
    }
    // Exact-balance gate (2026-11-12 repair): compare in the
    // token's smallest unit against a FRESH on-chain read — never
    // the old float compare against the (possibly cache-painted)
    // row, which let a typed amount sail past a balance that
    // wasn't there and die as a raw revert string at estimation.
    // Send-speed repair (2026-12-07): the fresh read and the fee
    // estimate are independent, so they run CONCURRENTLY — as
    // two sequential hedged rounds the review waited on both
    // round trips in series before the user could confirm. The
    // gate still judges first, from the same figures; a failed
    // read still falls back to the row's exact string.
    msg("sMsg", "Estimating fee…", true);
    const tokenArg = b.address ? b : null;
    const [balRes, feeRes] = await Promise.allSettled([
      getEvmTokenBalance(wallet, networkKey, tokenArg),
      estimateSend(wallet, networkKey, { to, amount, token: tokenArg }),
    ]);
    const exactBal = balRes.status === "fulfilled" ? balRes.value : null;
    const balStr = exactBal != null ? exactBal : String(b.amount);
    const vs = amountVsBalance(amount, balStr, b.address ? b.decimals : 18);
    if (vs && vs.exceeds) return msg("sMsg", warnPrefix + resolvedNote
      + `That's ${vs.slight ? "slightly " : ""}more than you have — your exact balance is ${balStr} ${b.symbol}.`);
    try {
      if (feeRes.status !== "fulfilled") throw feeRes.reason;
      const fee = feeRes.value;
      pendingSend = { to, amount, token: tokenArg, symbol: b.symbol, name: sendName, feeNative: Number(fee) };
      // Review-time preparation (2026-12-07): the fee pin +
      // population run NOW, while the user reads the intent
      // sentence, so the confirm tap only signs and broadcasts.
      // Never awaited here and never throws — a preparation that
      // fails or goes stale is redone inside the broadcast.
      pendingSend.preparedPromise = prepareEvmSend(wallet, networkKey, { to, amount, token: tokenArg });
      $("sIntentText").textContent = formatSendIntent({ amount, symbol: b.symbol, to, networkKey, feeNative: fmtFixed(fee), name: sendName })
        + (b.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("sIntentText"), { balance: b.amount, amount, fee: b.address ? null : Number(fee), symbol: b.symbol });
      show("sIntent"); msg("sMsg", poisonNote);
    } catch (e) { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the sheet */ } msg("sMsg", warnPrefix + "Could not estimate: " + humanizeTxError(e)); }
  };
  $("sConfirm").onclick = async () => {
    if (!pendingSend) return;
    const btn = $("sConfirm");
    // Cross-tab lease (2026-12-03): the Confirm tap signs —
    // it refuses in a tab without the lease, before any
    // executor is called, and the refusal is recorded in the
    // intent journal so the attempt is visible in Activity.
    const lease = canSignMoney();
    if (!lease.ok) {
      recordLeaseRefusal(localStorage, { kind: "send", dest: pendingSend.to, amount: pendingSend.amount, label: `Send ${pendingSend.symbol || ""}`.trim() || "Send", note: lease.reason });
      return msg("sMsg", lease.reason);
    }
    // Cash-out, tier 1: one Permit2 batch transaction settles the
    // provider's full amount and Fluid's fee atomically.
    if (pendingSend.ramp && pendingSend.ramp.quote.tier === 1) {
      const { quote, rampIn } = pendingSend.ramp;
      let sendEntry = null;
      try {
        setSendBusy(btn, true);
        msg("sMsg", "Composing the sale — the provider's amount and Fluid's fee move together…", true);
        const feeTo = FEE_SPLIT.dripbot.agentWallet.evm;
        sendEntry = journalSendStart(pendingSend);
        const tx = await executeRampFeeSendEvm(wallet, networkKey, {
          token: pendingSend.token,
          legs: [{ to: pendingSend.to, amountRaw: quote.providerRaw },
                 { to: feeTo, amountRaw: quote.feeRaw }],
        });
        journalSendBroadcast(sendEntry, tx);
        const dec = pendingSend.token ? pendingSend.token.decimals : 18;
        saveRampOrder(rampFeeOrderTransition(newRampFeeOrder({
          id: rampOrderId(), tier: 1, family: "evm", chainKey: networkKey,
          token: { symbol: pendingSend.symbol, address: pendingSend.token ? pendingSend.token.address : null, decimals: dec },
          providerTo: pendingSend.to, providerRaw: quote.providerRaw, feeRaw: quote.feeRaw,
          feeTo, userAddress: wallet.address, fiatText: rampIn.fiatText, providerName: rampIn.providerName,
        }), "settled", { txid: tx.hash }));
        const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
        h.unshift({ hash: tx.hash, amount: pendingSend.amount, symbol: pendingSend.symbol, to: pendingSend.to, explorer: NETWORKS[networkKey].explorer, at: Date.now() });
        localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
        const done = pendingSend; pendingSend = null;
        showTxSuccess({ verb: "Sold", amount: done.amount, symbol: done.symbol,
          logoHtml: tokenLogoHtml({ symbol: done.symbol, address: done.token ? done.token.address : null }, "evm"),
          to: done.to, toName: done.name, familyName: NETWORKS[networkKey].name,
          feeText: `Fluid fee ${ethers.formatUnits(quote.feeRaw, dec)} ${done.symbol} — settled in the same transaction`,
          explorerUrl: historyTxUrl({ hash: tx.hash, explorer: NETWORKS[networkKey].explorer }), txid: tx.hash, pending: false });
        rescanAfterActivity();
      } catch (e) { journalSendFailed(sendEntry, e); sendFailed(btn, "sMsg", e); }
      return;
    }
    // Cash-out, tier 2: the provider's amount goes first, in full;
    // the fee send waits for the provider's confirmation.
    if (pendingSend.ramp && pendingSend.ramp.quote.tier === 2) {
      const { quote, rampIn } = pendingSend.ramp;
      let sendEntry = null;
      try {
        setSendBusy(btn, true);
        msg("sMsg", "Sending the provider's amount first…", true);
        sendEntry = journalSendStart(pendingSend);
        const tx = await executeSend(wallet, networkKey, pendingSend);
        journalSendBroadcast(sendEntry, tx);
        const dec = pendingSend.token ? pendingSend.token.decimals : 18;
        const feeTo = FEE_SPLIT.dripbot.agentWallet.evm;
        let record = newRampFeeOrder({
          id: rampOrderId(), tier: 2, family: "evm", chainKey: networkKey,
          token: { symbol: pendingSend.symbol, address: pendingSend.token ? pendingSend.token.address : null, decimals: dec },
          providerTo: pendingSend.to, providerRaw: quote.providerRaw, feeRaw: quote.feeRaw,
          feeTo, userAddress: wallet.address, fiatText: rampIn.fiatText, providerName: rampIn.providerName,
        });
        record = saveRampOrder(rampFeeOrderTransition(record, "leg1-sent", { txid: tx.hash }));
        const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
        h.unshift({ hash: tx.hash, amount: pendingSend.amount, symbol: pendingSend.symbol, to: pendingSend.to, explorer: NETWORKS[networkKey].explorer, at: Date.now() });
        localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
        pendingSend = null;
        openRampOrderSheet(record, evmRampSendFee(record));
        rescanAfterActivity();
      } catch (e) { journalSendFailed(sendEntry, e); sendFailed(btn, "sMsg", e); }
      return;
    }
    let sendEntry = null;
    try {
      setSendBusy(btn, true);
      msg("sMsg", "Sending…", true);
      sendEntry = journalSendStart(pendingSend);
      // Consume the review-time preparation when it landed: the
      // broadcast re-verifies its key, freshness and nonce, and
      // redoes the work when any of those fail — so awaiting it
      // here can only save time, never change the outcome.
      if (pendingSend.preparedPromise) {
        const prep = await pendingSend.preparedPromise.catch(() => null);
        if (prep) pendingSend = { ...pendingSend, prepared: prep };
      }
      const tx = await executeSend(wallet, networkKey, pendingSend);
      journalSendBroadcast(sendEntry, tx);
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash: tx.hash, amount: pendingSend.amount, symbol: pendingSend.symbol, to: pendingSend.to, explorer: NETWORKS[networkKey].explorer, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingSend; pendingSend = null;
      showTxSuccess({ verb: "Sent", amount: done.amount, symbol: done.symbol,
        logoHtml: tokenLogoHtml({ symbol: done.symbol, address: done.token ? done.token.address : null }, "evm"),
        to: done.to, toName: done.name, familyName: NETWORKS[networkKey].name,
        feeText: done.feeNative != null ? `≈ ${fmtFixed(done.feeNative)} ${NETWORKS[networkKey].symbol}` : null,
        explorerUrl: historyTxUrl({ hash: tx.hash, explorer: NETWORKS[networkKey].explorer }), txid: tx.hash, pending: false });
      rescanAfterActivity();
    } catch (e) { journalSendFailed(sendEntry, e); sendFailed(btn, "sMsg", e); }
  };
}

// ---------- Bitcoin sheet ----------
// Mirrors the other family sheets: review → human-readable sentence →
// confirm, all in-app. No native confirm() dialog here — those get
// swallowed in some phone webviews and make the button look dead.
function openBtcSheet() {
  let pendingBtc = null;
  openSheet(`<h3>Bitcoin</h3>
    <p><b>${btcLoadFailed ? "Balance couldn't load" : fmt(btcBal + btcTrBal, 8) + " BTC"}</b>${btcLoadFailed ? "" : ` · ${usd((btcBal + btcTrBal) * (prices.BTC || 0))} across two accounts from the same seed`}</p>
    <p class="tag">Native SegWit (bc1q…) · ${btcSegwitFailed ? "couldn't load" : fmt(btcBal, 8) + " BTC"}</p>
    <img class="qr" id="qrBtc2"><p class="mono">${btcAddr}</p>
    <button class="btn ghost" id="cpBtc2">Copy SegWit address</button>
    <p class="tag">Taproot (bc1p…) · ${btcTaprootFailed ? "couldn't load" : fmt(btcTrBal, 8) + " BTC"}</p>
    <img class="qr" id="qrBtcTr2"><p class="mono">${btcTrAddr}</p>
    <button class="btn ghost" id="cpBtcTr2">Copy Taproot address</button>
    ${REUSE_NOTE}
    <hr style="border-color:var(--line)">
    <h3>Send BTC</h3>
    <p class="tag">Send from</p>
    <select id="bFrom" style="width:100%;margin:4px 0 10px">
      <option value="segwit">SegWit account (bc1q…)</option>
      <option value="taproot">Taproot account (bc1p…)</option>
    </select>
    <input id="bTo" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" data-autofocus placeholder="Recipient bc1… address or Fluid name">
    <input id="bAmt" inputmode="decimal" placeholder="Amount in BTC">
    <button class="btn" id="bSend">Review &amp; send BTC</button>
    <div id="bIntent" class="hidden">
      <p class="seed" id="bIntentText"></p>
      <button class="btn" id="bConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="bMsg"></p>
    <p class="tag">The fee rate is cross-checked against two independent sources and capped for your protection; the exact fee is shown before you confirm. Coins carrying inscriptions are never spent by ordinary sends. Sends are final.</p>
    <hr style="border-color:var(--line)">
    <h3>Collectibles · Inscriptions</h3>
    <div id="bInscList"><p class="tag">Loading inscriptions from the index…</p></div>
    <p class="tag">Inscriptions are collectibles — they are never counted in your BTC balance and ordinary sends never spend the coins carrying them.</p>
    <hr style="border-color:var(--line)">
    <h3>Runes</h3>
    <div id="bRuneList"><p class="tag">Loading rune balances from the index…</p></div>
    <p class="tag">⚠ Runes are not verified by Fluid — anyone can etch a rune with any name, including names imitating well-known ones. Always check the rune id.</p>
    <div id="bRuneForm"></div>`);
  qr("qrBtc2", btcAddr);
  $("cpBtc2").onclick = () => copyText(btcAddr, $("cpBtc2"));
  qr("qrBtcTr2", btcTrAddr);
  $("cpBtcTr2").onclick = () => copyText(btcTrAddr, $("cpBtcTr2"));
  $("bFrom").onchange = () => { pendingBtc = null; $("bIntent").classList.add("hidden"); };
  // Collectibles + Runes, loaded fresh from the keyless index for BOTH
  // Bitcoin accounts each time the sheet opens. Failures show an honest
  // unavailable state — never a false "none".
  (async () => {
    try {
      const [s, t] = await Promise.all([getInscriptions(btcAddr), getInscriptions(btcTrAddr)]);
      const el = $("bInscList"); if (!el) return; // sheet moved on
      const all = [...s, ...t];
      el.innerHTML = all.length ? all.map(formatInscriptionRow).join("")
        : `<p class="tag">No inscriptions on either Bitcoin address.</p>`;
    } catch {
      const el = $("bInscList"); if (el) el.innerHTML =
        `<p class="tag">Couldn't reach the inscription index — collectibles are unavailable right now. Your BTC balance and sends are unaffected.</p>`;
    }
    try {
      const [s, t] = await Promise.all([getRuneBalances(btcAddr), getRuneBalances(btcTrAddr)]);
      const el = $("bRuneList"); if (!el) return;
      const merged = new Map();
      for (const r of [...s, ...t]) {
        const prev = merged.get(r.runeId);
        if (prev) prev.amount = (BigInt(prev.amount) + BigInt(r.amount)).toString();
        else merged.set(r.runeId, { ...r });
      }
      const runes = [...merged.values()];
      el.innerHTML = runes.length ? runes.map((r, i) =>
        `<div>${formatRuneRow(r)}<button class="btn ghost" data-rune-send="${i}">Send ${esc(r.symbol || "rune")}</button></div>`).join("")
        : `<p class="tag">No runes on either Bitcoin address.</p>`;
      el.querySelectorAll("[data-rune-send]").forEach(btn =>
        btn.onclick = () => paintRuneSendForm(runes[Number(btn.getAttribute("data-rune-send"))]));
    } catch {
      const el = $("bRuneList"); if (el) el.innerHTML =
        `<p class="tag">Couldn't reach the rune index — rune balances are unavailable right now.</p>`;
    }
  })();
  // Rune send sub-form, rendered in place under the rune list. Same
  // review-then-broadcast-exact-bytes pattern as the BTC send above.
  const paintRuneSendForm = (r) => {
    const mount = $("bRuneForm"); if (!mount) return;
    let pendingRune = null;
    mount.innerHTML = `<hr style="border-color:var(--line)">
      <h3>Send ${esc(r.name)}</h3>
      <p class="tag">Rune id ${esc(r.runeId)} · you hold ${esc(r.amount)}. The transfer rides on small BTC outputs (546 sats each) plus the network fee — it needs a little inscription-free BTC for postage.</p>
      <input id="rTo" placeholder="Recipient Bitcoin address (bc1…)" autocapitalize="none">
      <input id="rAmt" inputmode="decimal" placeholder="Amount (whole units)">
      <button class="btn" id="rReview">Review rune send</button>
      <div id="rIntent" class="hidden">
        <p class="seed" id="rIntentText"></p>
        <button class="btn" id="rConfirm">Confirm &amp; send</button>
      </div>
      <p class="msg err" id="rMsg"></p>`;
    $("rReview").onclick = async () => {
      const to = $("rTo").value.trim(), amountWhole = $("rAmt").value.trim();
      if (!to || !amountWhole) return msg("rMsg", "Enter a recipient and amount.");
      try {
        msg("rMsg", "Building the transfer…", true);
        const plan = await planRuneTransfer(wallet.mnemonic.phrase, { runeId: r.runeId, to, amountWhole });
        pendingRune = { to, amountWhole, plan };
        const note = feeRateNote(plan.rateInfo);
        $("rIntentText").textContent = `Send ${amountWhole} ${r.name} (rune ${r.runeId}) to ${to} on Bitcoin. Network fee ${plan.feeBtc.toFixed(8)} BTC (${usd(plan.feeBtc * (prices.BTC || 0))}).${plan.protectedCount ? ` ${plan.protectedCount} inscription-bearing coin(s) left untouched.` : ""}${note ? ` Note: ${note}.` : ""} Confirm?`;
        setBalanceAfter($("rIntentText"), { balance: r.amount, amount: amountWhole, fee: null, symbol: sanitizePersistedSymbol(r.name), decimals: 0 });
        show("rIntent"); msg("rMsg", "");
      } catch (e) { msg("rMsg", e.message); }
    };
    $("rConfirm").onclick = async () => {
      if (!pendingRune) return;
      const btn = $("rConfirm");
      try {
        setSendBusy(btn, true);
        msg("rMsg", "Broadcasting the transfer you reviewed…", true);
        const txid = await broadcastBitcoinTx(pendingRune.plan.hex);
        const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
        h.unshift({ hash: txid, amount: pendingRune.amountWhole, symbol: sanitizePersistedSymbol(r.name), to: pendingRune.to, explorer: "https://mempool.space", at: Date.now() });
        localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
        const done = pendingRune; pendingRune = null;
        showTxSuccess({ verb: "Broadcast", amount: done.amountWhole, symbol: sanitizePersistedSymbol(r.name),
          logoHtml: tokenLogoHtml({ symbol: r.name }, "bitcoin"), to: done.to, familyName: "Bitcoin · Runes",
          feeText: `${done.plan.feeBtc.toFixed(8)} BTC`,
          explorerUrl: historyTxUrl({ hash: txid, explorer: "https://mempool.space" }), txid, pending: true });
      } catch (e) { sendFailed(btn, "rMsg", e, ""); }
    };
  };
  $("bSend").onclick = async () => {
    let to = $("bTo").value.trim();
    let sendName = null;
    const amount = Number($("bAmt").value);
    // The shared resolver (audit P1-2): the old startsWith("bc1")
    // test sent legacy 1…/3… addresses — and every typo — down the
    // name path, where they were misreported as name problems. A
    // valid Bitcoin address (any format) is an address; a
    // name-shaped string is settled by the registry read; anything
    // else is a malformed address and says so.
    if (to) {
      try {
        const r = await resolveChainRecipient(to, { isValidAddress: isValidBitcoinAddress, field: "btc", chainLabel: "Bitcoin" });
        to = r.to; sendName = r.name;
      } catch (e) { return msg("bMsg", e.message); }
    }
    if (!to || !amount || amount <= 0) return msg("bMsg", "Enter a recipient and amount.");
    // A failed balance load is UNKNOWN, not zero: never plan a send
    // against the account whose balance didn't load (EVM precedent).
    // The gate is per account — a loaded SegWit account still sends
    // when only Taproot failed, and vice versa.
    const sendKind = $("bFrom").value;
    if (sendKind === "taproot" ? btcTaprootFailed : btcSegwitFailed)
      return msg("bMsg", "Balances couldn't load right now — tap More → Refresh and try again.");
    // Address-poisoning check (red-team Finding D): the EVM sheet has
    // always warned on lookalike recipients; the Bitcoin sheet — the
    // highest-value target for poisoning — showed nothing. Mirror it:
    // warn (never hard-block) when a raw recipient imitates the user's
    // own BTC address or a past BTC recipient.
    let poisonNote = "";
    if (!sendName) {
      const knownBtc = [btcAddr, btcTrAddr, ...JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]").filter(x => x && x.symbol === "BTC").map(x => x.to).filter(Boolean)];
      const look = looksLikePoisonText(to, knownBtc);
      if (look) poisonNote = `⚠ This address starts and ends like ${look.slice(0, 10)}…${look.slice(-6)} which you've used before, but it is NOT the same address — this is how address-poisoning scams work. Double-check every character.`;
    }
    try {
      // Build the transaction NOW (audit H1): the review shows the exact
      // fee, and Confirm broadcasts exactly these bytes — the fee can
      // never change between what the user read and what gets signed.
      msg("bMsg", "Checking the network fee…", true);
      const plan = await planBitcoinSend(wallet.mnemonic.phrase, { to, amountBtc: amount, kind: sendKind });
      pendingBtc = { to, amount, plan, name: sendName };
      if (sendName) toast("Name resolved");
      // Same disclosure as formatSendIntent: when the recipient was given
      // as a Fluid name, the sentence shows the name AND the FULL address
      // it resolved to — the user confirms the resolution, not the name.
      const dest = sendName ? `${sendName}.${FLUID_DOMAIN} (${to})` : to;
      const note = feeRateNote(plan.rateInfo);
      // Inscription protection disclosure (Build B): the exclusion is
      // VISIBLE in the review, and a check that could not run is stated
      // plainly — never silently assumed clean.
      const protNote = !plan.inscriptionCheckOk
        ? " Note: the inscription check could not run, so Fluid could not verify that none of the coins spent carry inscriptions."
        : plan.protectedCount > 0 ? ` ${plan.protectedCount} inscription-bearing coin(s) left untouched.` : "";
      $("bIntentText").textContent = `Send ${amount} BTC to ${dest} on Bitcoin (from your ${plan.kind === "taproot" ? "Taproot" : "SegWit"} account). Network fee ${plan.feeBtc.toFixed(8)} BTC (${usd(plan.feeBtc * (prices.BTC || 0))}).${note ? ` Note: ${note}.` : ""}${protNote} Confirm?`;
      setBalanceAfter($("bIntentText"), { balance: plan.kind === "taproot" ? btcTrBal : btcBal, amount, fee: plan.feeBtc, symbol: "BTC", decimals: 8 });
      show("bIntent"); msg("bMsg", poisonNote);
    } catch (e) { msg("bMsg", e.message); }
  };
  $("bConfirm").onclick = async () => {
    if (!pendingBtc) return;
    const btn = $("bConfirm");
    try {
      setSendBusy(btn, true);
      msg("bMsg", "Broadcasting the transaction you reviewed…", true);
      const txid = await broadcastBitcoinTx(pendingBtc.plan.hex);
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash: txid, amount: pendingBtc.amount, symbol: "BTC", to: pendingBtc.to, explorer: "https://mempool.space", at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingBtc; pendingBtc = null;
      showTxSuccess({ verb: "Broadcast", amount: done.amount, symbol: "BTC",
        logoHtml: tokenLogoHtml({ symbol: "BTC" }, "bitcoin"), to: done.to, toName: done.name, familyName: "Bitcoin",
        feeText: `${done.plan.feeBtc.toFixed(8)} BTC`,
        explorerUrl: historyTxUrl({ hash: txid, explorer: "https://mempool.space" }), txid, pending: true });
    } catch (e) { sendFailed(btn, "bMsg", e, ""); }
  };
}

// ---------- Tron sheet ----------
// Mirrors the EVM send sheet: review → human-readable sentence → confirm.
// The transaction is built by TronGrid but signed locally by sendTron.
/** Send-sheet honesty gate (2026-11-14 silent-zero fix): a row
 *  whose balance read failed carries amount null — its send sheet
 *  must say the balance is unknown and offer no send form, never
 *  print a spendable-looking 0 at the top (the sweep caught the
 *  Algorand sheet presenting an unproven zero as "0 ALGO").
 *  Returns true when the gate fired; sheet openers return at once. */
function balanceUnknownGate(tok, chainLabel) {
  if (!tok || tok.amount != null) return false;
  openSheet(`<h3>${esc(chainLabel)}</h3>
    <p class="tag">This balance couldn't load right now — check your connection and try again. Receiving still works at your address.</p>`);
  return true;
}
function openTronSheet(tok) {
  if (balanceUnknownGate(tok, "Tron")) return;
  let pendingTron = null;
  openSheet(`<h3>Send ${esc(tok.symbol)} on Tron</h3>
    <div id="tRampOrder"></div>
    <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · from <span class="mono">${tronAddr}</span></p>
    <input id="tTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient T… address or Fluid name" autocapitalize="none">
    <input id="tAmt" inputmode="decimal" placeholder="Amount">
    ${rampFeeFieldsHtml("t")}
    <button class="btn" id="tReview">Review send</button>
    <div id="tIntent" class="hidden">
      <p class="seed" id="tIntentText"></p>
      <button class="btn" id="tConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="tMsg"></p>
    <p class="tag">${tok.address
      ? "Token sends burn a little TRX for energy — keep some TRX in this wallet."
      : "Tron network fees are paid in TRX (bandwidth/energy). Sends are final."}</p>`);
  wireRampFeeFields("t");
  const tOpenOrder = openRampOrder("tron");
  if (tOpenOrder) mountRampOrderPanel($("tRampOrder"), tOpenOrder, tronRampSendFee());
  $("tReview").onclick = async () => {
    let to = $("tTo").value.trim();
    const amount = $("tAmt").value.trim();
    // Fluid names resolve via the shared registry path (QA F3–F5):
    // a valid T… address passes untouched; a name is looked up and
    // hard-blocked with the chain-specific registry message.
    if (to && !isValidTronAddress(to)) {
      msg("tMsg", "Resolving Fluid name…", true);
      try {
        const r = await resolveChainRecipient(to, { isValidAddress: isValidTronAddress, field: "tron", chainLabel: "Tron" });
        to = r.to; toast("Name resolved");
      } catch (e) { return msg("tMsg", e.message); }
    }
    if (!amount || Number(amount) <= 0) return msg("tMsg", "Enter an amount.");
    // Cash-out deposits: Tron composes sequentially (tier 2) — the
    // provider's send first, the fee only after it confirms — and
    // the honest energy cost of the second leg is fed into the fee
    // law, which is why small Tron sales price at a $0 fee.
    const rampInTron = readRampFeeInputs("t");
    if (rampInTron) {
      pendingTron = null;
      show("tIntent", false);
      const dec = tok.decimals ?? 6;
      const px = Number(prices[tok.symbol]);
      const amountInUsd = Number(amount) * px;
      const quote = rampFeeQuote({ family: "tron", tier1Eligible: false,
        amountInUsd, amountOutUsd: rampInTron.amountOutUsd,
        gasUsd: 2 * RAMP_FEE_TRON_LEG_GAS_USD, leg2GasUsd: RAMP_FEE_TRON_LEG_GAS_USD,
        providerRaw: ethers.parseUnits(String(amount), dec), tokenDecimals: dec, tokenPriceUsd: px });
      const feeText = ethers.formatUnits(quote.feeRaw, dec);
      const totalText = ethers.formatUnits(quote.totalRaw, dec);
      $("tIntentText").textContent = formatRampSellIntent({ tier: quote.tier,
        amountText: amount, symbol: tok.symbol,
        fiatText: rampInTron.fiatText || ("$" + (Number.isFinite(amountInUsd) ? amountInUsd.toFixed(2) : amount)),
        providerName: rampInTron.providerName, feeText, totalText,
        networkFeeText: "$" + (2 * RAMP_FEE_TRON_LEG_GAS_USD).toFixed(2) + " of TRX (modelled, two sends)" })
        + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("tIntentText"), { balance: tok.amount, amount: totalText, fee: null, symbol: tok.symbol });
      show("tIntent");
      if (Number(totalText) > Number(tok.amount)) {
        return msg("tMsg", quote.tier ? "That amount plus Fluid's fee is more than your balance." : "Amount is more than your balance.");
      }
      pendingTron = { to, amount, ramp: { quote, rampIn: rampInTron } };
      return msg("tMsg", "");
    }
    if (Number(amount) > Number(tok.amount)) return msg("tMsg", "Amount is more than your balance.");
    pendingTron = { to, amount };
    $("tIntentText").textContent = formatTronSendIntent({ amount, symbol: tok.symbol, to })
      + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
    setBalanceAfter($("tIntentText"), { balance: tok.amount, amount, fee: null, symbol: tok.symbol });
    show("tIntent"); msg("tMsg", "");
  };
  $("tConfirm").onclick = async () => {
    if (!pendingTron) return;
    const btn = $("tConfirm");
    // Cash-out, tier 2: the provider's amount goes first, in full;
    // the fee send waits for the provider's confirmation.
    if (pendingTron.ramp && pendingTron.ramp.quote.tier === 2) {
      const { quote, rampIn } = pendingTron.ramp;
      try {
        setSendBusy(btn, true);
        msg("tMsg", "Sending the provider's amount first…", true);
        const { hash } = await sendTron(wallet, {
          to: pendingTron.to, amount: pendingTron.amount,
          token: tok.address ? { address: tok.address, decimals: tok.decimals } : null,
        });
        const feeTo = FEE_SPLIT.dripbot.agentWallet.tron;
        let record = newRampFeeOrder({
          id: rampOrderId(), tier: 2, family: "tron", chainKey: "tron",
          token: { symbol: tok.symbol, address: tok.address || null, decimals: tok.decimals ?? 6 },
          providerTo: pendingTron.to, providerRaw: quote.providerRaw, feeRaw: quote.feeRaw,
          feeTo, userAddress: tronAddr, fiatText: rampIn.fiatText, providerName: rampIn.providerName,
        });
        record = saveRampOrder(rampFeeOrderTransition(record, "leg1-sent", { txid: hash }));
        const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
        h.unshift({ hash, amount: pendingTron.amount, symbol: tok.symbol, to: pendingTron.to,
          link: `https://tronscan.org/#/transaction/${hash}`, explorer: "https://tronscan.org", at: Date.now() });
        localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
        pendingTron = null;
        openRampOrderSheet(record, tronRampSendFee());
      } catch (e) { sendFailed(btn, "tMsg", e); }
      return;
    }
    try {
      setSendBusy(btn, true);
      msg("tMsg", "Signing locally and broadcasting…", true);
      const { hash } = await sendTron(wallet, {
        to: pendingTron.to, amount: pendingTron.amount,
        token: tok.address ? { address: tok.address, decimals: tok.decimals } : null,
      });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: pendingTron.amount, symbol: tok.symbol, to: pendingTron.to,
        link: `https://tronscan.org/#/transaction/${hash}`, explorer: "https://tronscan.org", at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingTron; pendingTron = null;
      showTxSuccess({ verb: "Sent", amount: done.amount, symbol: tok.symbol,
        logoHtml: tokenLogoHtml(tok, "tron"), to: done.to, familyName: "Tron", feeText: null,
        explorerUrl: historyTxUrl({ link: `https://tronscan.org/#/transaction/${hash}` }), txid: hash, pending: false });
    } catch (e) { sendFailed(btn, "tMsg", e); }
  };
}

// ---------- Solana sheet ----------
// Mirrors the Tron sheet: review → human-readable sentence → confirm.
// Transactions are built and signed locally by sendSolana; only the
// finished bytes touch the network.
function openSolanaSheet(tok) {
  if (balanceUnknownGate(tok, "Solana")) return;
  let pendingSol = null;
  openSheet(`<h3>Send ${esc(tok.symbol)} on Solana</h3>
    <div id="oRampOrder"></div>
    <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · from <span class="mono">${solAddr}</span></p>
    <input id="oTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient Solana address or Fluid name" autocapitalize="none">
    <input id="oAmt" inputmode="decimal" placeholder="Amount">
    ${rampFeeFieldsHtml("o")}
    <button class="btn" id="oReview">Review send</button>
    <div id="oIntent" class="hidden">
      <p class="seed" id="oIntentText"></p>
      <button class="btn" id="oConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="oMsg"></p>
    <p class="tag">${tok.address
      ? "Token sends pay a small SOL fee. If the recipient has no " + esc(tok.symbol) + " account yet, one is created for them and you pay about 0.002 SOL rent for it — the review sentence tells you when that applies."
      : "A Solana account must always keep at least 0.00089 SOL (the rent-exempt minimum) or be emptied completely — sends that would strand less than that are blocked. Sends are final."}</p>`);
  wireRampFeeFields("o");
  const oOpenOrder = openRampOrder("solana");
  if (oOpenOrder) mountRampOrderPanel($("oRampOrder"), oOpenOrder, solanaRampSendFee());
  $("oReview").onclick = async () => {
    let to = $("oTo").value.trim();
    const amount = $("oAmt").value.trim();
    // Fluid names resolve via the shared registry path (QA F3–F5),
    // exactly as on the other family sheets.
    if (to && !isValidSolanaAddress(to)) {
      msg("oMsg", "Resolving Fluid name…", true);
      try {
        const r = await resolveChainRecipient(to, { isValidAddress: isValidSolanaAddress, field: "sol", chainLabel: "Solana" });
        to = r.to; toast("Name resolved");
      } catch (e) { return msg("oMsg", e.message); }
    }
    if (!amount || Number(amount) <= 0) return msg("oMsg", "Enter an amount.");
    // Cash-out deposits: priced and sentenced before the balance
    // gate, exactly as on the EVM sheet.
    const rampInSol = readRampFeeInputs("o");
    if (rampInSol) {
      pendingSol = null;
      show("oIntent", false);
      try {
        msg("oMsg", "Pricing this cash-out…", true);
        const token = tok.address ? { address: tok.address, decimals: tok.decimals, program: tok.program } : null;
        const dec = tok.decimals ?? 6;
        const px = Number(prices[tok.symbol]);
        const amountInUsd = Number(amount) * px;
        const plan = await solanaRampSplitPlan(solAddr, { to, token });
        const solPx = Number(prices.SOL) || 0;
        const quote = rampFeeQuote({ family: "solana",
          tier1Eligible: rampTier1Eligible("solana", null, token),
          amountInUsd, amountOutUsd: rampInSol.amountOutUsd,
          gasUsd: ((5000 + plan.ataRentLamports) / 1e9) * solPx,
          composeExtraUsd: (plan.createsFeeAta ? SOLANA_ATA_RENT_LAMPORTS / 1e9 : 0) * solPx,
          leg2GasUsd: (5000 / 1e9) * solPx,
          providerRaw: ethers.parseUnits(String(amount), dec), tokenDecimals: dec, tokenPriceUsd: px });
        const feeText = ethers.formatUnits(quote.feeRaw, dec);
        const totalText = ethers.formatUnits(quote.totalRaw, dec);
        $("oIntentText").textContent = formatRampSellIntent({ tier: quote.tier,
          amountText: amount, symbol: tok.symbol,
          fiatText: rampInSol.fiatText || ("$" + (Number.isFinite(amountInUsd) ? amountInUsd.toFixed(2) : amount)),
          providerName: rampInSol.providerName, feeText, totalText,
          networkFeeText: solLamportsToSol(5000 + plan.ataRentLamports) + " SOL" })
          + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
        setBalanceAfter($("oIntentText"), { balance: tok.amount, amount: totalText, fee: null, symbol: tok.symbol });
        show("oIntent");
        if (Number(totalText) > Number(tok.amount)) {
          return msg("oMsg", quote.tier ? "That amount plus Fluid's fee is more than your balance." : "Amount is more than your balance.");
        }
        pendingSol = { to, amount, ramp: { quote, rampIn: rampInSol } };
        msg("oMsg", "");
      } catch (e) { msg("oMsg", "Could not price this cash-out: " + e.message); }
      return;
    }
    if (Number(amount) > Number(tok.amount)) return msg("oMsg", "Amount is more than your balance.");
    // Native SOL: the leftover gate is judged HERE, at review
    // (thatguy01 repair, 2026-11-30) — a send that would strand a
    // sub-rent-exempt remainder is refused with the true reason
    // before the review arms, not discovered inside sendSolana
    // after a "broadcasting" spinner. The executor re-judges on a
    // fresh read and stays authoritative; an unparseable pair
    // skips the pre-check and is judged there.
    if (!tok.address) {
      try {
        const gate = solanaNativeSendGate(solSolToLamports(tok.amount), solSolToLamports(amount) + 5000n);
        if (!gate.ok) return msg("oMsg", gate.message);
      } catch { /* the executor judges it on its fresh read */ }
    }
    try {
      msg("oMsg", "Checking the recipient…", true);
      const plan = tok.address ? await solanaSendPlan(solAddr, { to, token: tok }) : { createsAta: false };
      pendingSol = { to, amount };
      $("oIntentText").textContent = formatSolanaSendIntent({ amount, symbol: tok.symbol, to, createsAta: plan.createsAta })
        + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("oIntentText"), { balance: tok.amount, amount, fee: null, symbol: tok.symbol });
      show("oIntent"); msg("oMsg", "");
    } catch (e) { msg("oMsg", "Could not check the recipient: " + e.message); }
  };
  $("oConfirm").onclick = async () => {
    if (!pendingSol) return;
    const btn = $("oConfirm");
    // Cash-out, tier 1: one transaction carries the provider's full
    // amount and Fluid's fee together (native Solana composition).
    if (pendingSol.ramp && pendingSol.ramp.quote.tier === 1) {
      const { quote, rampIn } = pendingSol.ramp;
      try {
        setSendBusy(btn, true);
        msg("oMsg", "Composing the sale — both amounts move in one transaction…", true);
        const feeTo = FEE_SPLIT.dripbot.agentWallet.solana;
        const { hash } = await sendSolanaRampSplit(wallet.mnemonic.phrase, {
          to: pendingSol.to, amount: pendingSol.amount,
          feeAmount: ethers.formatUnits(quote.feeRaw, tok.decimals ?? 6),
          token: tok.address ? { address: tok.address, decimals: tok.decimals, program: tok.program } : null,
        });
        saveRampOrder(rampFeeOrderTransition(newRampFeeOrder({
          id: rampOrderId(), tier: 1, family: "solana", chainKey: "solana",
          token: { symbol: tok.symbol, address: tok.address || null, decimals: tok.decimals ?? 6, program: tok.program || null },
          providerTo: pendingSol.to, providerRaw: quote.providerRaw, feeRaw: quote.feeRaw,
          feeTo, userAddress: solAddr, fiatText: rampIn.fiatText, providerName: rampIn.providerName,
        }), "settled", { txid: hash }));
        const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
        h.unshift({ hash, amount: pendingSol.amount, symbol: tok.symbol, to: pendingSol.to,
          link: `${SOLANA_EXPLORER}/tx/${hash}`, explorer: SOLANA_EXPLORER, at: Date.now() });
        localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
        const done = pendingSol; pendingSol = null;
        showTxSuccess({ verb: "Sold", amount: done.amount, symbol: tok.symbol,
          logoHtml: tokenLogoHtml(tok, "solana"), to: done.to, familyName: "Solana",
          feeText: `Fluid fee ${ethers.formatUnits(quote.feeRaw, tok.decimals ?? 6)} ${tok.symbol} — settled in the same transaction`,
          explorerUrl: historyTxUrl({ link: `${SOLANA_EXPLORER}/tx/${hash}` }), txid: hash, pending: false });
      } catch (e) { sendFailed(btn, "oMsg", e); }
      return;
    }
    // Cash-out, tier 2: provider first, fee after confirmation.
    if (pendingSol.ramp && pendingSol.ramp.quote.tier === 2) {
      const { quote, rampIn } = pendingSol.ramp;
      try {
        setSendBusy(btn, true);
        msg("oMsg", "Sending the provider's amount first…", true);
        const { hash } = await sendSolana(wallet.mnemonic.phrase, {
          to: pendingSol.to, amount: pendingSol.amount,
          token: tok.address ? { address: tok.address, decimals: tok.decimals, program: tok.program } : null,
        });
        const feeTo = FEE_SPLIT.dripbot.agentWallet.solana;
        let record = newRampFeeOrder({
          id: rampOrderId(), tier: 2, family: "solana", chainKey: "solana",
          token: { symbol: tok.symbol, address: tok.address || null, decimals: tok.decimals ?? 6, program: tok.program || null },
          providerTo: pendingSol.to, providerRaw: quote.providerRaw, feeRaw: quote.feeRaw,
          feeTo, userAddress: solAddr, fiatText: rampIn.fiatText, providerName: rampIn.providerName,
        });
        record = saveRampOrder(rampFeeOrderTransition(record, "leg1-sent", { txid: hash }));
        const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
        h.unshift({ hash, amount: pendingSol.amount, symbol: tok.symbol, to: pendingSol.to,
          link: `${SOLANA_EXPLORER}/tx/${hash}`, explorer: SOLANA_EXPLORER, at: Date.now() });
        localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
        pendingSol = null;
        openRampOrderSheet(record, solanaRampSendFee());
      } catch (e) { sendFailed(btn, "oMsg", e); }
      return;
    }
    try {
      setSendBusy(btn, true);
      msg("oMsg", "Signing locally and broadcasting…", true);
      const { hash } = await sendSolana(wallet.mnemonic.phrase, {
        to: pendingSol.to, amount: pendingSol.amount,
        // The token's program rides along: the review plan was built
        // with it (Token-2022 mints derive a different ATA and use a
        // different transfer instruction), so execution must use the
        // same program the user reviewed — dropping it silently
        // rebuilt the send against the legacy program.
        token: tok.address ? { address: tok.address, decimals: tok.decimals, program: tok.program } : null,
      });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: pendingSol.amount, symbol: tok.symbol, to: pendingSol.to,
        link: `${SOLANA_EXPLORER}/tx/${hash}`, explorer: SOLANA_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingSol; pendingSol = null;
      showTxSuccess({ verb: "Sent", amount: done.amount, symbol: tok.symbol,
        logoHtml: tokenLogoHtml(tok, "solana"), to: done.to, familyName: "Solana", feeText: null,
        explorerUrl: historyTxUrl({ link: `${SOLANA_EXPLORER}/tx/${hash}` }), txid: hash, pending: false });
    } catch (e) { sendFailed(btn, "oMsg", e); }
  };
}

// ---------- Sui sheet ----------
// Mirrors the Solana sheet: review → human-readable sentence → confirm.
// Transactions are built with the Sui SDK but signed locally by sendSui
// (intent signing with the wallet's derived Ed25519 key); only the
// signed transaction touches the network.
function openSuiSheet(tok) {
  if (balanceUnknownGate(tok, "Sui")) return;
  let pendingSui = null;
  openSheet(`<h3>Send ${esc(tok.symbol)} on Sui</h3>
    <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · from <span class="mono">${suiAddr}</span></p>
    <input id="uTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient Sui address (0x…) or Fluid name" autocapitalize="none">
    <input id="uAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="uReview">Review send</button>
    <div id="uIntent" class="hidden">
      <p class="seed" id="uIntentText"></p>
      <button class="btn" id="uConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="uMsg"></p>
    <p class="tag">${tok.address
      ? "Token sends pay a small SUI fee — keep some SUI in this wallet."
      : "Sui network fees are paid in SUI and are tiny (about 0.001 SUI). Sends are final."}</p>`);
  $("uReview").onclick = async () => {
    let to = $("uTo").value.trim();
    const amount = $("uAmt").value.trim();
    // Fluid names resolve via the shared registry path (QA F3–F5),
    // exactly as on the other family sheets.
    if (to && !isValidSuiAddress(to)) {
      msg("uMsg", "Resolving Fluid name…", true);
      try {
        const r = await resolveChainRecipient(to, { isValidAddress: isValidSuiAddress, field: "sui", chainLabel: "Sui" });
        to = r.to; toast("Name resolved");
      } catch (e) { return msg("uMsg", e.message); }
    }
    if (!amount || Number(amount) <= 0) return msg("uMsg", "Enter an amount.");
    if (Number(amount) > Number(tok.amount)) return msg("uMsg", "Amount is more than your balance.");
    pendingSui = { to, amount };
    $("uIntentText").textContent = formatSuiSendIntent({ amount, symbol: tok.symbol, to })
      + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
    setBalanceAfter($("uIntentText"), { balance: tok.amount, amount, fee: null, symbol: tok.symbol });
    show("uIntent"); msg("uMsg", "");
  };
  $("uConfirm").onclick = async () => {
    if (!pendingSui) return;
    const btn = $("uConfirm");
    try {
      setSendBusy(btn, true);
      msg("uMsg", "Signing locally and executing…", true);
      const { hash } = await sendSui(wallet.mnemonic.phrase, {
        to: pendingSui.to, amount: pendingSui.amount,
        token: tok.address ? { address: tok.address, decimals: tok.decimals } : null,
      });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: pendingSui.amount, symbol: tok.symbol, to: pendingSui.to,
        link: `${SUI_EXPLORER}/mainnet/tx/${hash}`, explorer: SUI_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingSui; pendingSui = null;
      showTxSuccess({ verb: "Sent", amount: done.amount, symbol: tok.symbol,
        logoHtml: tokenLogoHtml(tok, "sui"), to: done.to, familyName: "Sui", feeText: null,
        explorerUrl: historyTxUrl({ link: `${SUI_EXPLORER}/mainnet/tx/${hash}` }), txid: hash, pending: false });
    } catch (e) { sendFailed(btn, "uMsg", e); }
  };
}

// ---------- Stellar sheet ----------
// Mirrors the Sui sheet: review → human-readable sentence → confirm.
// The review pre-flights the destination's state (activation +
// trustline) via stellarSendPlan so the sentence can say what will
// happen; sendStellar re-enforces every rule in code before signing.
function openStellarSheet(tok) {
  if (balanceUnknownGate(tok, "Stellar")) return;
  if (tok.lpShare) {
    openSheet(`<h3>Stellar liquidity pool shares</h3>
      <p><b>${fmt(tok.amount)} shares</b> · from <span class="mono">${stellarAddr}</span></p>
      <p class="tag">These are shares in a Stellar liquidity pool. Fluid shows them so nothing you hold is hidden, but they can't be sent from Fluid yet — withdraw them from the pool with a Stellar tool that supports liquidity pools.</p>`);
    return;
  }
  if (stellarFunded === false) {
    openSheet(`<h3>Stellar</h3>
      <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · <span class="mono">${stellarAddr}</span></p>
      <p class="tag">Account not yet activated — Stellar accounts only exist once they hold XLM. Receive at least 1 XLM at this address to activate it; then you can send.</p>`);
    return;
  }
  let pendingStellar = null;
  const assetTok = tok.address ? { code: tok.assetCode, issuer: tok.issuer } : null;
  openSheet(`<h3>Send ${esc(tok.symbol)} on Stellar</h3>
    <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · from <span class="mono">${stellarAddr}</span></p>
    ${tok.address ? `<p class="tag">Issuer <span class="mono">${esc(tok.issuer)}</span></p>` : ""}
    <input id="stTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient Stellar address (G…)" autocapitalize="none">
    <input id="stAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="stReview">Review send</button>
    <div id="stIntent" class="hidden">
      <p class="seed" id="stIntentText"></p>
      <button class="btn" id="stConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="stMsg"></p>
    <p class="tag">${tok.address
      ? "The recipient must already hold a trustline for this asset — Stellar accounts can only receive assets they have opted into. Sends are final."
      : "Stellar fees are paid in XLM and are tiny. Your account must always keep its minimum XLM reserve. Sends are final."}</p>`);
  $("stReview").onclick = async () => {
    const to = $("stTo").value.trim(), amount = $("stAmt").value.trim();
    if (!isValidStellarAddress(to)) return msg("stMsg", "That is not a valid Stellar address (it starts with G).");
    if (!amount || Number(amount) <= 0) return msg("stMsg", "Enter an amount.");
    if (Number(amount) > Number(tok.amount)) return msg("stMsg", "Amount is more than your balance.");
    try {
      msg("stMsg", "Checking the recipient…", true);
      const plan = await stellarSendPlan(stellarAddr, { to, token: assetTok });
      if (assetTok) {
        if (plan.destFunded === false) return msg("stMsg", `The recipient's Stellar account isn't activated yet, so it can't hold ${tok.symbol} yet. They need to receive at least 1 XLM first.`);
        if (plan.destHasTrustline === false) return msg("stMsg", `The recipient can't receive ${tok.symbol} yet — they have no trustline for it. On Stellar, an account can only hold an asset it has opted into with a trustline.`);
      } else if (plan.destFunded === false && Number(amount) < 1) {
        return msg("stMsg", "That account doesn't exist yet — creating it needs a starting balance of at least 1 XLM.");
      }
      pendingStellar = { to, amount, feeXlm: plan.feeXlm };
      $("stIntentText").textContent = formatStellarSendIntent({
        amount, symbol: tok.symbol, to, feeXlm: plan.feeXlm,
        createsAccount: !assetTok && plan.destFunded === false,
      }) + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("stIntentText"), { balance: tok.amount, amount, fee: assetTok ? null : Number(plan.feeXlm), symbol: tok.symbol, decimals: 7 });
      show("stIntent"); msg("stMsg", "");
    } catch (e) { msg("stMsg", "Could not check the recipient: " + e.message); }
  };
  $("stConfirm").onclick = async () => {
    if (!pendingStellar) return;
    const btn = $("stConfirm");
    try {
      setSendBusy(btn, true);
      msg("stMsg", "Signing locally and submitting…", true);
      const { hash } = await sendStellar(wallet.mnemonic.phrase, {
        to: pendingStellar.to, amount: pendingStellar.amount, token: assetTok,
      });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: pendingStellar.amount, symbol: tok.symbol, to: pendingStellar.to,
        link: `${STELLAR_EXPLORER}/tx/${hash}`, explorer: STELLAR_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingStellar; pendingStellar = null;
      showTxSuccess({ verb: "Sent", amount: done.amount, symbol: tok.symbol,
        logoHtml: tokenLogoHtml(tok, "stellar"), to: done.to, familyName: "Stellar",
        feeText: done.feeXlm != null ? `${done.feeXlm} XLM` : null,
        explorerUrl: historyTxUrl({ link: `${STELLAR_EXPLORER}/tx/${hash}` }), txid: hash, pending: false });
    } catch (e) { sendFailed(btn, "stMsg", e); }
  };
}

// ---------- TON sheet (Phase 4) ----------
// Mirrors the Stellar sheet: review → human-readable sentence →
// confirm. sendTon re-enforces every rule in code before signing
// (balance minus the disclosed fee reserve; jetton wallet must
// exist). TON's broadcast returns the external message hash, which
// is not a tonviewer transaction id — the history link points at
// the wallet's own page, where the transfer appears.
function openTonSheet(tok) {
  if (balanceUnknownGate(tok, "TON")) return;
  let pendingTon = null;
  const tokenArg = tok.address ? tok : null;
  openSheet(`<h3>Send ${esc(tok.symbol)} on TON</h3>
    <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · from <span class="mono">${tonAddr}</span></p>
    ${tok.address ? `<p class="tag">Jetton master <span class="mono">${esc(tok.address)}</span></p>` : ""}
    <input id="tnTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient TON address (EQ… / UQ…)" autocapitalize="none">
    <input id="tnAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="tnReview">Review send</button>
    <div id="tnIntent" class="hidden">
      <p class="seed" id="tnIntentText"></p>
      <button class="btn" id="tnConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="tnMsg"></p>
    <p class="tag">TON fees come out of your TON balance — about 0.05 TON is set aside per send and what isn't used comes back. Sends are final.</p>`);
  $("tnReview").onclick = async () => {
    const to = $("tnTo").value.trim(), amount = $("tnAmt").value.trim();
    if (!isValidTonAddress(to)) return msg("tnMsg", "That is not a valid TON address.");
    if (!amount || Number(amount) <= 0) return msg("tnMsg", "Enter an amount.");
    if (Number(amount) > Number(tok.amount)) return msg("tnMsg", "Amount is more than your balance.");
    try {
      msg("tnMsg", "Checking your wallet…", true);
      await tonSendPlan(tonAddr, { token: tokenArg });
      pendingTon = { to, amount };
      $("tnIntentText").textContent = formatTonSendIntent({ amount, symbol: tok.symbol, to, isJetton: !!tokenArg })
        + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("tnIntentText"), { balance: tok.amount, amount, fee: null, symbol: tok.symbol });
      show("tnIntent"); msg("tnMsg", "");
    } catch (e) { msg("tnMsg", "Could not check: " + e.message); }
  };
  $("tnConfirm").onclick = async () => {
    if (!pendingTon) return;
    const btn = $("tnConfirm");
    try {
      setSendBusy(btn, true);
      msg("tnMsg", "Signing locally and submitting…", true);
      const { hash } = await sendTon(wallet.mnemonic.phrase, { to: pendingTon.to, amount: pendingTon.amount, token: tokenArg });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: pendingTon.amount, symbol: tok.symbol, to: pendingTon.to,
        link: `${TON_EXPLORER}/address/${tonAddr}`, explorer: TON_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingTon; pendingTon = null;
      showTxSuccess({ verb: "Broadcast", amount: done.amount, symbol: tok.symbol,
        logoHtml: tokenLogoHtml(tok, "ton"), to: done.to, familyName: "TON", feeText: null,
        explorerUrl: historyTxUrl({ link: `${TON_EXPLORER}/address/${tonAddr}` }), txid: hash, pending: true });
    } catch (e) { sendFailed(btn, "tnMsg", e); }
  };
}

// ---------- NEAR sheet (Phase 4) ----------
// Review pre-flights the recipient (existence + token registration)
// via nearSendPlan so the sentence can say when a send creates the
// recipient's account or pays their token registration; sendNear
// re-enforces every rule (storage minimums) in code before signing.
function openNearSheet(tok) {
  if (balanceUnknownGate(tok, "NEAR")) return;
  if (nearExists === false) {
    openSheet(`<h3>NEAR</h3>
      <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · <span class="mono">${nearAddr}</span></p>
      <p class="tag">Your NEAR account doesn't exist yet — NEAR accounts are created by their first transfer. Receive at least 0.00182 NEAR at this address to create it; then you can send.</p>`);
    return;
  }
  let pendingNear = null;
  const tokenArg = tok.address ? tok : null;
  openSheet(`<h3>Send ${esc(tok.symbol)} on NEAR</h3>
    <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · from <span class="mono">${nearAddr}</span></p>
    ${tok.address ? `<p class="tag">Token contract <span class="mono">${esc(tok.address)}</span></p>` : ""}
    <input id="nrTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient NEAR account (name.near or 64-hex)" autocapitalize="none">
    <input id="nrAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="nrReview">Review send</button>
    <div id="nrIntent" class="hidden">
      <p class="seed" id="nrIntentText"></p>
      <button class="btn" id="nrConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="nrMsg"></p>
    <p class="tag">${tok.address
      ? "The recipient must have a NEAR account; if they aren't registered for this token yet, a small NEAR storage deposit from your balance registers them in the same transaction. Sends are final."
      : "Your account must always keep the NEAR it holds for storage — Fluid stops any send that would zero it below that minimum. Sends are final."}</p>`);
  $("nrReview").onclick = async () => {
    const to = $("nrTo").value.trim(), amount = $("nrAmt").value.trim();
    if (!isValidNearAddress(to)) return msg("nrMsg", "That is not a valid NEAR account id.");
    if (!amount || Number(amount) <= 0) return msg("nrMsg", "Enter an amount.");
    if (Number(amount) > Number(tok.amount)) return msg("nrMsg", "Amount is more than your balance.");
    try {
      msg("nrMsg", "Checking the recipient…", true);
      const plan = await nearSendPlan(nearAddr, { to, token: tokenArg });
      if (tokenArg) {
        if (plan.destExists === false) return msg("nrMsg", "The recipient's NEAR account doesn't exist yet, so it can't hold tokens. They need a NEAR account first.");
      } else if (plan.destExists === false && !/^[0-9a-fA-F]{64}$/.test(to)) {
        return msg("nrMsg", "That NEAR account doesn't exist — a plain transfer can't create a named account. Check the account id.");
      }
      pendingNear = { to, amount };
      $("nrIntentText").textContent = formatNearSendIntent({
        amount, symbol: tok.symbol, to,
        createsAccount: !tokenArg && plan.destExists === false,
        registerCostNear: tokenArg ? plan.registerNear : null,
      }) + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("nrIntentText"), { balance: tok.amount, amount, fee: null, symbol: tok.symbol });
      show("nrIntent"); msg("nrMsg", "");
    } catch (e) { msg("nrMsg", "Could not check the recipient: " + e.message); }
  };
  $("nrConfirm").onclick = async () => {
    if (!pendingNear) return;
    const btn = $("nrConfirm");
    try {
      setSendBusy(btn, true);
      msg("nrMsg", "Signing locally and broadcasting…", true);
      const { hash } = await sendNear(wallet.mnemonic.phrase, { to: pendingNear.to, amount: pendingNear.amount, token: tokenArg });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: pendingNear.amount, symbol: tok.symbol, to: pendingNear.to,
        link: `${NEAR_EXPLORER}/txns/${hash}`, explorer: NEAR_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingNear; pendingNear = null;
      showTxSuccess({ verb: "Sent", amount: done.amount, symbol: tok.symbol,
        logoHtml: tokenLogoHtml(tok, "near"), to: done.to, familyName: "NEAR", feeText: null,
        explorerUrl: historyTxUrl({ link: `${NEAR_EXPLORER}/txns/${hash}` }), txid: hash, pending: false });
    } catch (e) { sendFailed(btn, "nrMsg", e); }
  };
}

// ---------- Algorand sheet (Phase 4) ----------
// Review pre-flights ASA opt-in via algoSendPlan; sendAlgorand
// re-enforces min-balance and opt-in in code before signing.
function openAlgoSheet(tok) {
  if (balanceUnknownGate(tok, "Algorand")) return;
  if (algoFunded === false) {
    openSheet(`<h3>Algorand</h3>
      <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · <span class="mono">${algoAddr}</span></p>
      <p class="tag">Your Algorand account isn't funded yet, so it can't send. Receive ALGO at this address first — every account must always keep at least 0.1 ALGO (plus 0.1 per asset it holds).</p>`);
    return;
  }
  let pendingAlgo = null;
  const tokenArg = tok.address ? tok : null;
  openSheet(`<h3>Send ${esc(tok.symbol)} on Algorand</h3>
    <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · from <span class="mono">${algoAddr}</span></p>
    ${tok.address ? `<p class="tag">ASA id <span class="mono">${esc(tok.address)}</span></p>` : ""}
    <input id="agTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient Algorand address or Fluid name (e.g. dripbot)" autocapitalize="none">
    <input id="agAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="agReview">Review send</button>
    <div id="agIntent" class="hidden">
      <p class="seed" id="agIntentText"></p>
      <button class="btn" id="agConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="agMsg"></p>
    <p class="tag">${tok.address
      ? "The recipient must already be opted into this asset — Algorand accounts can only hold assets they have opted into. Sends are final."
      : "Every Algorand account must always keep its minimum balance (0.1 ALGO plus 0.1 per asset held) — Fluid stops any send that would break that. Sends are final."}</p>`);
  $("agReview").onclick = async () => {
    let to = $("agTo").value.trim();
    let sendName = null;
    const amount = $("agAmt").value.trim();
    // Recipient handling is the shared resolveChainRecipient path
    // (QA F2): a valid Algorand address — the checksum-verified zero
    // address included — is recognised as an address BEFORE any name
    // lookup; anything else is treated as a Fluid name, resolved
    // against the registry, and hard-blocked when the name is
    // unregistered or carries no Algorand address.
    // Round 2: the sheet hands the trimmed input to that ONE shared
    // function unconditionally — it no longer pre-gates on its own
    // isValidAlgorandAddress check first. The address-vs-name
    // decision lives in exactly one place (the place the suite pins
    // end-to-end), so the sheet's behaviour can never diverge from
    // the pinned core path for any input shape.
    if (!to) return msg("agMsg", "That is not a valid Algorand address.");
    msg("agMsg", "Resolving…", true);
    try {
      const r = await resolveChainRecipient(to, { isValidAddress: isValidAlgorandAddress, field: "algo", chainLabel: "Algorand" });
      to = r.to; sendName = r.name;
      if (sendName) toast("Name resolved");
      msg("agMsg", "");
    } catch (e) { return msg("agMsg", e.message); }
    if (!isValidAlgorandAddress(to)) return msg("agMsg", "That is not a valid Algorand address.");
    if (!amount || Number(amount) <= 0) return msg("agMsg", "Enter an amount.");
    if (Number(amount) > Number(tok.amount)) return msg("agMsg", "Amount is more than your balance.");
    try {
      msg("agMsg", "Checking the recipient…", true);
      const plan = await algoSendPlan(algoAddr, { to, token: tokenArg });
      if (tokenArg && plan.destOptedIn === false) {
        return msg("agMsg", `The recipient can't receive ${tok.symbol} yet — on Algorand, an account can only hold an asset it has opted into, and this account hasn't opted into it.`);
      }
      if (tokenArg && plan.destFunded === false) {
        return msg("agMsg", "The recipient's Algorand account isn't funded yet, so it can't hold assets. They need to receive ALGO first.");
      }
      pendingAlgo = { to, amount, feeAlgo: plan.feeAlgo, name: sendName };
      $("agIntentText").textContent = formatAlgoSendIntent({ amount, symbol: tok.symbol, to, feeAlgo: plan.feeAlgo, name: sendName })
        + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("agIntentText"), { balance: tok.amount, amount, fee: tokenArg ? null : Number(plan.feeAlgo), symbol: tok.symbol });
      show("agIntent"); msg("agMsg", "");
    } catch (e) { msg("agMsg", "Could not check the recipient: " + e.message); }
  };
  $("agConfirm").onclick = async () => {
    if (!pendingAlgo) return;
    const btn = $("agConfirm");
    try {
      setSendBusy(btn, true);
      msg("agMsg", "Signing locally and submitting…", true);
      const { hash } = await sendAlgorand(wallet.mnemonic.phrase, { to: pendingAlgo.to, amount: pendingAlgo.amount, token: tokenArg });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: pendingAlgo.amount, symbol: tok.symbol, to: pendingAlgo.to,
        link: `${ALGO_EXPLORER}/tx/${hash}`, explorer: ALGO_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingAlgo; pendingAlgo = null;
      showTxSuccess({ verb: "Sent", amount: done.amount, symbol: tok.symbol,
        logoHtml: tokenLogoHtml(tok, "algorand"), to: done.to, toName: done.name, familyName: "Algorand",
        feeText: done.feeAlgo != null ? `${done.feeAlgo} ALGO` : null,
        explorerUrl: historyTxUrl({ link: `${ALGO_EXPLORER}/tx/${hash}` }), txid: hash, pending: false });
    } catch (e) { sendFailed(btn, "agMsg", e); }
  };
}

// ---------- Tezos sheet (audit gap #16) ----------
// Tezos presence: hold / receive / send on TzKT reads and
// forge/sign/inject broadcasts. Send-flow honesty: a fresh
// tz1 destination carries the 0.06425 XTZ allocation burn
// and the sender's first outbound op needs a one-time
// reveal — both are stated in the review sentence, never
// silently folded in.
let pendingTezosSend = null;
function openTezosSheet(tok) {
  if (balanceUnknownGate(tok, "Tezos")) return;
  sheetStack = [];
  if (tezFunded === false) {
    openSheet(`<button class="back" data-close>‹ Back</button><h3>Tezos</h3>
      <p class="tag">This account hasn't received anything yet, so there is nothing to send. Receive some XTZ first — a fresh tz1 needs nothing before its first incoming transfer.</p>`);
    return;
  }
  const tokenArg = tok.address ? tok : null;
  openSheet(`<button class="back" data-close>‹ Back</button><h3>Send ${esc(tok.symbol)} on Tezos</h3>
    <p class="tag">Balance: ${fmt(tok.amount)} ${esc(tok.symbol)}${tok.address ? ` · <span class="mono">${esc(tok.address)}</span>` : ""}${tok.verified === false ? " — ⚠ " + UNVERIFIED_CAUTION : ""}</p>
    <label>To (tz1 / tz2 / tz3 / KT1 address or Fluid name)</label><input id="tezTo" placeholder="tz1…">
    <label>Amount (${esc(tok.symbol)})</label><input id="tezAmt" inputmode="decimal" placeholder="0.0">
    <button class="btn" id="tezReview">Review send</button>
    <div id="tezIntent" class="hidden"><p class="tag" id="tezIntentText"></p>
      <button class="btn" id="tezConfirm">Confirm &amp; send</button></div>
    <p class="tag" id="tezMsg"></p>`);
  $("tezReview").onclick = async () => {
    pendingTezosSend = null; show("tezIntent", false);
    const toIn = $("tezTo").value.trim(), amount = $("tezAmt").value.trim();
    if (!amount || Number(amount) <= 0) return msg("tezMsg", "Enter an amount.");
    if (Number(amount) > Number(tok.amount)) return msg("tezMsg", "Amount is more than your balance.");
    try {
      msg("tezMsg", "Checking the destination…", true);
      const resolved = await resolveChainRecipient(toIn, { field: "tezos", validate: isValidTezosAddress, familyLabel: "Tezos" });
      if (!resolved.ok) return msg("tezMsg", resolved.message);
      const to = resolved.address;
      const plan = await tezosSendPlan(tezAddr, to, tokenArg);
      const intent = formatTezosSendIntent({ amount, symbol: tok.symbol, to, name: resolved.name || null,
        feeXtz: plan.feeXtz, needsReveal: plan.needsReveal, burnXtz: plan.burnXtz });
      $("tezIntentText").textContent = intent + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("tezIntentText"), { balance: tok.amount, amount, fee: tok.address ? null : String(Number(plan.feeXtz) + Number(plan.burnXtz || 0)), symbol: tok.symbol });
      pendingTezosSend = { to, amount, token: tokenArg, symbol: tok.symbol, feeXtz: plan.feeXtz, burnXtz: plan.burnXtz || 0 };
      show("tezIntent"); msg("tezMsg", resolved.note || "");
    } catch (e) { msg("tezMsg", "Could not prepare this send: " + humanizeTxError(e)); }
  };
  $("tezConfirm").onclick = async () => {
    if (!pendingTezosSend) return;
    const btn = $("tezConfirm");
    const p = pendingTezosSend; pendingTezosSend = null; show("tezIntent", false);
    try {
      setSendBusy(btn, true);
      msg("tezMsg", "Broadcasting…", true);
      const { hash } = await sendTezos(wallet.mnemonic.phrase, { to: p.to, amount: p.amount, token: p.token });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: p.amount, symbol: p.symbol, to: p.to, link: `${TEZOS_EXPLORER}/${hash}`, explorer: TEZOS_EXPLORER, feeNative: Number(p.feeXtz) + Number(p.burnXtz || 0), feeSym: "XTZ", at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      showTxSuccess({ verb: "Sent", amount: p.amount, symbol: p.symbol, to: p.to, familyName: "Tezos", feeText: `${fmtFixed(Number(p.feeXtz) + Number(p.burnXtz || 0))} XTZ`, explorerUrl: historyTxUrl({ link: `${TEZOS_EXPLORER}/${hash}` }), txid: hash, pending: false });
    } catch (e) { sendFailed(btn, "tezMsg", e); }
  };
}
// ---------- Hedera sheet (audit gap #16) ----------
// Hedera presence: hold / receive / send. The receive face
// is the EVM-address alias (ECDSA, coin type 3030); the
// account is created by its first receive and completed by
// its first signed send. Sends ride the Hashio JSON-RPC
// relay — if the relay is unreachable the send refuses
// with that named plainly, never a silent failure.
let pendingHederaSend = null;
function openHederaSheet(tok) {
  if (balanceUnknownGate(tok, "Hedera")) return;
  sheetStack = [];
  if (hbaExists === false) {
    openSheet(`<button class="back" data-close>‹ Back</button><h3>Hedera</h3>
      <p class="tag">This account hasn't been created yet — a Hedera account is created automatically by its first incoming transfer (the sender pays a small creation fee; you receive the full amount). Receive some HBAR first, then sending works from here.</p>`);
    return;
  }
  const tokenArg = tok.address ? tok : null;
  openSheet(`<button class="back" data-close>‹ Back</button><h3>Send ${esc(tok.symbol)} on Hedera</h3>
    <p class="tag">Balance: ${fmt(tok.amount)} ${esc(tok.symbol)}${tok.address ? ` · <span class="mono">${esc(tok.address)}</span>` : ""}${tok.verified === false ? " — ⚠ " + UNVERIFIED_CAUTION : ""}</p>
    <label>To (0x… address, 0.0.x account id or Fluid name)</label><input id="hbaTo" placeholder="0x…">
    <label>Amount (${esc(tok.symbol)})</label><input id="hbaAmt" inputmode="decimal" placeholder="0.0">
    <button class="btn" id="hbaReview">Review send</button>
    <div id="hbaIntent" class="hidden"><p class="tag" id="hbaIntentText"></p>
      <button class="btn" id="hbaConfirm">Confirm &amp; send</button></div>
    <p class="tag" id="hbaMsg"></p>`);
  $("hbaReview").onclick = async () => {
    pendingHederaSend = null; show("hbaIntent", false);
    const toIn = $("hbaTo").value.trim(), amount = $("hbaAmt").value.trim();
    if (!amount || Number(amount) <= 0) return msg("hbaMsg", "Enter an amount.");
    if (Number(amount) > Number(tok.amount)) return msg("hbaMsg", "Amount is more than your balance.");
    try {
      msg("hbaMsg", "Checking the Hedera relay…", true);
      const resolved = await resolveChainRecipient(toIn, { field: "hedera", validate: isValidHederaAddress, familyLabel: "Hedera" });
      if (!resolved.ok) return msg("hbaMsg", resolved.message);
      const to = resolved.address;
      const plan = await hederaSendPlan(hbaAddr, tokenArg);
      if (!plan.relayOk) return msg("hbaMsg", "The Hedera relay (Hashio) is unreachable right now, so this send can't be prepared. Nothing was sent — try again later.");
      const intent = formatHederaSendIntent({ amount, symbol: tok.symbol, to, name: resolved.name || null });
      $("hbaIntentText").textContent = intent + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("hbaIntentText"), { balance: tok.amount, amount, fee: null, symbol: tok.symbol });
      pendingHederaSend = { to, amount, token: tokenArg, symbol: tok.symbol };
      show("hbaIntent"); msg("hbaMsg", resolved.note || "");
    } catch (e) { msg("hbaMsg", "Could not prepare this send: " + humanizeTxError(e)); }
  };
  $("hbaConfirm").onclick = async () => {
    if (!pendingHederaSend) return;
    const btn = $("hbaConfirm");
    const p = pendingHederaSend; pendingHederaSend = null; show("hbaIntent", false);
    try {
      setSendBusy(btn, true);
      msg("hbaMsg", "Broadcasting…", true);
      const { hash } = await sendHedera(wallet.mnemonic.phrase, { to: p.to, amount: p.amount, token: p.token });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: p.amount, symbol: p.symbol, to: p.to, link: `${HEDERA_EXPLORER}/transaction/${hash}`, explorer: HEDERA_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      showTxSuccess({ verb: "Sent", amount: p.amount, symbol: p.symbol, to: p.to, familyName: "Hedera", explorerUrl: historyTxUrl({ link: `${HEDERA_EXPLORER}/transaction/${hash}` }), txid: hash, pending: false });
    } catch (e) { sendFailed(btn, "hbaMsg", e); }
  };
}
// ---------- XRP Ledger sheet (Phase 4) ----------
// Includes the optional destination tag exchanges require. Review
// pre-flights funding + the live reserve via xrplSendPlan;
// sendXrpl re-enforces the reserve rules in code before signing.
function openXrplSheet(tok) {
  if (balanceUnknownGate(tok, "XRP Ledger")) return;
  if (xrpFunded === false) {
    openSheet(`<h3>XRP Ledger</h3>
      <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · <span class="mono">${xrpAddr}</span></p>
      <p class="tag">Your XRP Ledger account isn't activated yet — accounts only exist once they hold the network base reserve. Receive at least 1 XRP at this address to activate it; then you can send.</p>`);
    return;
  }
  let pendingXrp = null;
  const tokenArg = tok.address ? { currency: tok.currency, issuer: tok.issuer } : null;
  openSheet(`<h3>Send ${esc(tok.symbol)} on the XRP Ledger</h3>
    <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · from <span class="mono">${xrpAddr}</span></p>
    ${tok.address ? `<p class="tag">Issuer <span class="mono">${esc(tok.issuer)}</span></p>` : ""}
    <input id="xrTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient XRP Ledger address (r…)" autocapitalize="none">
    <input id="xrAmt" inputmode="decimal" placeholder="Amount">
    <input id="xrTag" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" inputmode="numeric" placeholder="Destination tag (optional — exchanges often require one)">
    <button class="btn" id="xrReview">Review send</button>
    <div id="xrIntent" class="hidden">
      <p class="seed" id="xrIntentText"></p>
      <button class="btn" id="xrConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="xrMsg"></p>
    <p class="tag">Your account must always keep its reserve (base reserve plus 0.2 XRP per object it owns, read live from the network) — Fluid stops any send that would break that. Sending to an exchange? Add its destination tag or the deposit may be lost. Sends are final.</p>`);
  $("xrReview").onclick = async () => {
    const to = $("xrTo").value.trim(), amount = $("xrAmt").value.trim();
    const tagRaw = $("xrTag").value.trim();
    let destinationTag = null;
    if (tagRaw !== "") {
      if (!/^\d{1,10}$/.test(tagRaw) || Number(tagRaw) > 4294967295) return msg("xrMsg", "The destination tag must be a whole number (0 to 4294967295), or left empty.");
      destinationTag = Number(tagRaw);
    }
    if (!isValidXrplAddress(to)) return msg("xrMsg", "That is not a valid XRP Ledger address (it starts with r).");
    if (!amount || Number(amount) <= 0) return msg("xrMsg", "Enter an amount.");
    if (Number(amount) > Number(tok.amount)) return msg("xrMsg", "Amount is more than your balance.");
    try {
      msg("xrMsg", "Checking the recipient…", true);
      const plan = await xrplSendPlan(xrpAddr, { to });
      if (!tokenArg && plan.destFunded === false && plan.baseReserveXrp != null && Number(amount) < Number(plan.baseReserveXrp)) {
        return msg("xrMsg", `That account doesn't exist yet — creating it needs a starting balance of at least ${plan.baseReserveXrp} XRP (the network base reserve).`);
      }
      pendingXrp = { to, amount, destinationTag, feeXrp: plan.feeXrp };
      $("xrIntentText").textContent = formatXrplSendIntent({ amount, symbol: tok.symbol, to, feeXrp: plan.feeXrp, destinationTag })
        + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("xrIntentText"), { balance: tok.amount, amount, fee: tokenArg ? null : Number(plan.feeXrp), symbol: tok.symbol });
      show("xrIntent"); msg("xrMsg", "");
    } catch (e) { msg("xrMsg", "Could not check the recipient: " + e.message); }
  };
  $("xrConfirm").onclick = async () => {
    if (!pendingXrp) return;
    const btn = $("xrConfirm");
    try {
      setSendBusy(btn, true);
      msg("xrMsg", "Signing locally and submitting…", true);
      const { hash } = await sendXrpl(wallet.mnemonic.phrase, {
        to: pendingXrp.to, amount: pendingXrp.amount, token: tokenArg, destinationTag: pendingXrp.destinationTag,
      });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: pendingXrp.amount, symbol: tok.symbol, to: pendingXrp.to,
        link: `${XRPL_EXPLORER}/tx/${hash}`, explorer: XRPL_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingXrp; pendingXrp = null;
      showTxSuccess({ verb: "Sent", amount: done.amount, symbol: tok.symbol,
        logoHtml: tokenLogoHtml(tok, "xrpl"), to: done.to, familyName: "XRP Ledger",
        feeText: done.feeXrp != null ? `${done.feeXrp} XRP` : null,
        explorerUrl: historyTxUrl({ link: `${XRPL_EXPLORER}/tx/${hash}` }), txid: hash, pending: false });
    } catch (e) { sendFailed(btn, "xrMsg", e); }
  };
}

// ---------- Polkadot Asset Hub sheet (Phase 4) ----------
// The review builds the exact transfer in core to quote the
// network's own fee estimate; sendDot re-enforces the existential
// deposit in code (and transferKeepAlive at the protocol level).
function openDotSheet(tok) {
  if (balanceUnknownGate(tok, "Polkadot Asset Hub")) return;
  let pendingDot = null;
  const tokenArg = tok.address ? tok : null;
  openSheet(`<h3>Send ${esc(tok.symbol)} on Polkadot Asset Hub</h3>
    <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · from <span class="mono">${dotAddr}</span></p>
    ${tok.address ? `<p class="tag">Asset id <span class="mono">${esc(tok.address)}</span> · Polkadot Asset Hub</p>` : ""}
    <input id="dtTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient Polkadot address" autocapitalize="none">
    <input id="dtAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="dtReview">Review send</button>
    <div id="dtIntent" class="hidden">
      <p class="seed" id="dtIntentText"></p>
      <button class="btn" id="dtConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="dtMsg"></p>
    <p class="tag">This address is for Polkadot Asset Hub (DOT and its USDC/USDT). An account must always keep at least 0.01 DOT (the existential deposit) — Fluid stops any send that would reap it. Sends are final.</p>`);
  $("dtReview").onclick = async () => {
    const to = $("dtTo").value.trim(), amount = $("dtAmt").value.trim();
    // The address check rides the lazy Polkadot chunk — make sure
    // it is in before validating (normally already loaded by the
    // home render; a failed load leaves the check answering false,
    // the sheet's honest refusal).
    await loadPolkadotSdk().catch(() => null);
    if (!isValidDotAddress(to)) return msg("dtMsg", "That is not a valid Polkadot address.");
    if (!amount || Number(amount) <= 0) return msg("dtMsg", "Enter an amount.");
    if (Number(amount) > Number(tok.amount)) return msg("dtMsg", "Amount is more than your balance.");
    try {
      msg("dtMsg", "Estimating the network fee…", true);
      const plan = await dotSendPlan(wallet.mnemonic.phrase, { to, amount, token: tokenArg });
      pendingDot = { to, amount, feeDot: plan.feeDot };
      $("dtIntentText").textContent = formatDotSendIntent({ amount, symbol: tok.symbol, to, feeDot: plan.feeDot })
        + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("dtIntentText"), { balance: tok.amount, amount, fee: tokenArg ? null : Number(plan.feeDot), symbol: tok.symbol });
      show("dtIntent"); msg("dtMsg", "");
    } catch (e) { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the sheet */ } msg("dtMsg", "Could not estimate: " + humanizeTxError(e)); }
  };
  $("dtConfirm").onclick = async () => {
    if (!pendingDot) return;
    const btn = $("dtConfirm");
    try {
      setSendBusy(btn, true);
      msg("dtMsg", "Signing locally and submitting…", true);
      const { hash } = await sendDot(wallet.mnemonic.phrase, { to: pendingDot.to, amount: pendingDot.amount, token: tokenArg });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: pendingDot.amount, symbol: tok.symbol, to: pendingDot.to,
        link: `${DOT_EXPLORER}/extrinsic/${hash}`, explorer: DOT_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingDot; pendingDot = null;
      showTxSuccess({ verb: "Sent", amount: done.amount, symbol: tok.symbol,
        logoHtml: tokenLogoHtml(tok, "polkadot"), to: done.to, familyName: "Polkadot Asset Hub",
        feeText: done.feeDot != null ? `${done.feeDot} DOT` : null,
        explorerUrl: historyTxUrl({ link: `${DOT_EXPLORER}/extrinsic/${hash}` }), txid: hash, pending: false });
    } catch (e) { sendFailed(btn, "dtMsg", e); }
  };
}

// ---------- Aptos sheet (Phase 5) ----------
// Review runs the chain's own simulation of the exact call
// (aptosSendPlan) so the intent sentence quotes the network's fee
// estimate; sendAptos re-plans fresh and re-enforces balances in
// code before signing locally.
function openAptosSheet(tok) {
  if (balanceUnknownGate(tok, "Aptos")) return;
  if (aptosExists === false) {
    openSheet(`<h3>Aptos</h3>
      <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · <span class="mono">${aptosAddr}</span></p>
      <p class="tag">Your Aptos account doesn't exist on-chain yet — an account is created when it first receives APT. Receive some APT at this address first; then you can send.</p>`);
    return;
  }
  let pendingAptos = null;
  const tokenArg = tok.address ? tok : null;
  openSheet(`<h3>Send ${esc(tok.symbol)} on Aptos</h3>
    <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · from <span class="mono">${aptosAddr}</span></p>
    ${tok.address ? `<p class="tag">Asset <span class="mono">${esc(tok.address)}</span></p>` : ""}
    <input id="apTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient Aptos address (0x…)" autocapitalize="none">
    <input id="apAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="apReview">Review send</button>
    <div id="apIntent" class="hidden">
      <p class="seed" id="apIntentText"></p>
      <button class="btn" id="apConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="apMsg"></p>
    <p class="tag">Fees are paid in APT and are tiny — the amount in the sentence above is the network's own simulation of this exact send. Sends are final.</p>`);
  $("apReview").onclick = async () => {
    const to = $("apTo").value.trim(), amount = $("apAmt").value.trim();
    if (!isValidAptosAddress(to)) return msg("apMsg", "That is not a valid Aptos address.");
    if (!amount || Number(amount) <= 0) return msg("apMsg", "Enter an amount.");
    if (Number(amount) > Number(tok.amount)) return msg("apMsg", "Amount is more than your balance.");
    try {
      msg("apMsg", "Simulating on the network…", true);
      const plan = await aptosSendPlan(aptosAddr, { to, amountRaw: aptosAmountToRaw(amount, tok.decimals ?? 8), token: tokenArg, publicKey: aptosPublicKeyFromPhrase(wallet.mnemonic.phrase) });
      if (!plan.exists) return msg("apMsg", "Your Aptos account doesn't exist on-chain yet — receive some APT first, then you can send.");
      if (!plan.simSuccess) return msg("apMsg", "The network says this send would fail: " + (plan.simStatus || "simulation failed"));
      pendingAptos = { to, amount, feeApt: aptosOctasToApt(plan.estimatedFeeOctas) };
      $("apIntentText").textContent = formatAptosSendIntent({ amount, symbol: tok.symbol, to, feeApt: aptosOctasToApt(plan.estimatedFeeOctas) })
        + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("apIntentText"), { balance: tok.amount, amount, fee: tokenArg ? null : Number(aptosOctasToApt(plan.estimatedFeeOctas)), symbol: tok.symbol, decimals: 8 });
      show("apIntent"); msg("apMsg", "");
    } catch (e) { msg("apMsg", "Could not simulate the send: " + e.message); }
  };
  $("apConfirm").onclick = async () => {
    if (!pendingAptos) return;
    const btn = $("apConfirm");
    try {
      setSendBusy(btn, true);
      msg("apMsg", "Signing locally and submitting…", true);
      const { hash } = await sendAptos(wallet.mnemonic.phrase, { to: pendingAptos.to, amount: pendingAptos.amount, token: tokenArg });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: pendingAptos.amount, symbol: tok.symbol, to: pendingAptos.to,
        link: `${APTOS_EXPLORER}/transaction/${hash}`, explorer: APTOS_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingAptos; pendingAptos = null;
      showTxSuccess({ verb: "Sent", amount: done.amount, symbol: tok.symbol,
        logoHtml: tokenLogoHtml(tok, "aptos"), to: done.to, familyName: "Aptos",
        feeText: done.feeApt != null ? `${done.feeApt} APT` : null,
        explorerUrl: historyTxUrl({ link: `${APTOS_EXPLORER}/transaction/${hash}` }), txid: hash, pending: false });
    } catch (e) { sendFailed(btn, "apMsg", e); }
  };
}

// ---------- Stacks sheet (Bitcoin L2) ----------
// Review runs planStacksSend so the intent sentence quotes Hiro's fee
// estimate for this exact transaction (sanity-bounded in wallet-core
// before signing); sendStacks re-plans fresh and re-enforces balances
// in code before signing locally. SIP-010 sends carry an exact-amount
// post-condition.
function openStacksSheet(tok) {
  if (balanceUnknownGate(tok, "Stacks")) return;
  let pendingStacks = null;
  const tokenArg = tok.contract ? tok : null;
  openSheet(`<h3>Send ${esc(tok.symbol)} on Stacks</h3>
    <p><b>${fmt(tok.amount)} ${esc(tok.symbol)}</b> · from <span class="mono">${stacksAddr}</span></p>
    ${tok.contract ? `<p class="tag">Token contract <span class="mono">${esc(tok.contract)}</span></p>` : ""}
    <input id="sxTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient Stacks address (SP…)" autocapitalize="none">
    <input id="sxAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="sxReview">Review send</button>
    <div id="sxIntent" class="hidden">
      <p class="seed" id="sxIntentText"></p>
      <button class="btn" id="sxConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="sxMsg"></p>
    <p class="tag">Fees are paid in STX, estimated by the network for this exact send and shown in the sentence above. Sends are final.</p>`);
  $("sxReview").onclick = async () => {
    const to = $("sxTo").value.trim(), amount = $("sxAmt").value.trim();
    if (!isValidStacksAddress(to)) return msg("sxMsg", "That is not a valid Stacks address.");
    if (!amount || Number(amount) <= 0) return msg("sxMsg", "Enter an amount.");
    if (Number(amount) > Number(tok.amount)) return msg("sxMsg", "Amount is more than your balance.");
    try {
      msg("sxMsg", "Checking with the network…", true);
      const plan = await planStacksSend(wallet.mnemonic.phrase, { to, amountText: amount, token: tokenArg });
      pendingStacks = { to, amount, feeUstx: plan.feeUstx };
      $("sxIntentText").textContent = plan.intent + (tok.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("sxIntentText"), { balance: tok.amount, amount, fee: tokenArg ? null : Number(stacksRawToAmount(plan.feeUstx, 6)), symbol: tok.symbol });
      show("sxIntent"); msg("sxMsg", "");
    } catch (e) { msg("sxMsg", e.message); }
  };
  $("sxConfirm").onclick = async () => {
    if (!pendingStacks) return;
    const btn = $("sxConfirm");
    try {
      setSendBusy(btn, true);
      msg("sxMsg", "Signing locally and broadcasting…", true);
      const { hash } = await sendStacks(wallet.mnemonic.phrase, { to: pendingStacks.to, amountText: pendingStacks.amount, token: tokenArg });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: pendingStacks.amount, symbol: sanitizePersistedSymbol(tok.symbol), to: pendingStacks.to,
        link: stacksExplorerTxUrl(hash), explorer: STACKS_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingStacks; pendingStacks = null;
      showTxSuccess({ verb: "Broadcast", amount: done.amount, symbol: tok.symbol,
        logoHtml: tokenLogoHtml(tok, "stacks"), to: done.to, familyName: "Stacks",
        feeText: done.feeUstx != null ? `${stacksRawToAmount(done.feeUstx, 6)} STX` : null,
        explorerUrl: historyTxUrl({ link: stacksExplorerTxUrl(hash) }), txid: hash, pending: true });
    } catch (e) { sendFailed(btn, "sxMsg", e); }
  };
}

// ---------- Litecoin sheet ----------
// Mirrors the Tron/Solana sheets: review → human-readable sentence →
// confirm. Built and signed locally by sendLitecoin (same @scure stack
// as Bitcoin, Litecoin network parameters).
function openLtcSheet() {
  let pendingLtc = null;
  openSheet(`<h3>Send LTC on Litecoin</h3>
    <p><b>${ltcLoadFailed ? "Balance couldn't load" : fmt(ltcBal, 8) + " LTC"}</b> · from <span class="mono">${ltcAddr}</span></p>
    <input id="lTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient ltc1… address" autocapitalize="none">
    <input id="lAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="lReview">Review send</button>
    <div id="lIntent" class="hidden">
      <p class="seed" id="lIntentText"></p>
      <button class="btn" id="lConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="lMsg"></p>
    <p class="tag">The fee rate is cross-checked against two independent sources and capped, like Bitcoin's; the exact fee is shown before you confirm. Sends are final.</p>`);
  $("lReview").onclick = async () => {
    const to = $("lTo").value.trim(), amount = $("lAmt").value.trim();
    if (!isValidLitecoinAddress(to)) return msg("lMsg", "That is not a valid Litecoin address.");
    if (!amount || Number(amount) <= 0) return msg("lMsg", "Enter an amount.");
    // A failed load is UNKNOWN, not zero: the stale 0 balance must
    // never answer "Amount is more than your balance." (EVM precedent).
    if (ltcLoadFailed) return msg("lMsg", "Balance couldn't load right now — tap More → Refresh and try again.");
    if (Number(amount) > ltcBal) return msg("lMsg", "Amount is more than your balance.");
    try {
      // Build now, show the EXACT fee, broadcast the same bytes on
      // confirm (audit H1) — no more 140-vbyte estimate in the sentence.
      msg("lMsg", "Checking the network fee…", true);
      const plan = await planLitecoinSend(wallet.mnemonic.phrase, { to, amountLtc: Number(amount) });
      pendingLtc = { to, amount, plan };
      $("lIntentText").textContent = formatLitecoinSendIntent({
        amount, to, feeLtc: plan.feeLtc.toFixed(8),
        feeUsd: usd(plan.feeLtc * (prices.LTC || 0)), note: feeRateNote(plan.rateInfo),
      });
      setBalanceAfter($("lIntentText"), { balance: ltcBal, amount, fee: plan.feeLtc, symbol: "LTC", decimals: 8 });
      show("lIntent"); msg("lMsg", "");
    } catch (e) { msg("lMsg", "Could not check the fee: " + e.message); }
  };
  $("lConfirm").onclick = async () => {
    if (!pendingLtc) return;
    const btn = $("lConfirm");
    try {
      setSendBusy(btn, true);
      msg("lMsg", "Broadcasting the transaction you reviewed…", true);
      const txid = await broadcastLitecoinTx(pendingLtc.plan.hex);
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash: txid, amount: pendingLtc.amount, symbol: "LTC", to: pendingLtc.to,
        explorer: "https://litecoinspace.org", at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingLtc; pendingLtc = null;
      showTxSuccess({ verb: "Broadcast", amount: done.amount, symbol: "LTC",
        logoHtml: tokenLogoHtml({ symbol: "LTC" }, "litecoin"), to: done.to, familyName: "Litecoin",
        feeText: `${done.plan.feeLtc.toFixed(8)} LTC`,
        explorerUrl: historyTxUrl({ hash: txid, explorer: "https://litecoinspace.org" }), txid, pending: true });
    } catch (e) { sendFailed(btn, "lMsg", e); }
  };
}
// ---------- Bitcoin Cash sheet ----------
// Mirrors the Litecoin sheet: review → human-readable sentence →
// confirm. Built and signed locally by sendBitcoinCash (ForkID
// sighash, validated against bitcore-lib-cash + real mainnet
// signatures before shipping).
function openBchSheet() {
  let pendingBch = null;
  openSheet(`<h3>Send BCH on Bitcoin Cash</h3>
    <p><b>${bchLoadFailed ? "Balance couldn't load" : fmt(bchBal, 8) + " BCH"}</b> · from <span class="mono">${bchAddr}</span></p>
    <input id="cTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient bitcoincash:q… or legacy address" autocapitalize="none">
    <input id="cAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="cReview">Review send</button>
    <div id="cIntent" class="hidden">
      <p class="seed" id="cIntentText"></p>
      <button class="btn" id="cConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="cMsg"></p>
    <p class="tag">Fees are a fixed 1 satoshi per byte — the exact fee for your inputs is shown before you confirm. CashAddr and legacy addresses both work. Sends are final.</p>`);
  $("cReview").onclick = async () => {
    const to = $("cTo").value.trim(), amount = $("cAmt").value.trim();
    if (!isValidBchAddress(to)) return msg("cMsg", "That is not a valid Bitcoin Cash address.");
    if (!amount || Number(amount) <= 0) return msg("cMsg", "Enter an amount.");
    // A failed load is UNKNOWN, not zero: the stale 0 balance must
    // never answer "Amount is more than your balance." (EVM precedent).
    if (bchLoadFailed) return msg("cMsg", "Balance couldn't load right now — tap More → Refresh and try again.");
    if (Number(amount) > bchBal) return msg("cMsg", "Amount is more than your balance.");
    try {
      // Build now, show the EXACT fee, broadcast the same bytes on
      // confirm (audit H1) — no more hardcoded "typical" fee.
      msg("cMsg", "Checking the network fee…", true);
      const plan = await planBitcoinCashSend(wallet.mnemonic.phrase, { to, amountBch: Number(amount) });
      pendingBch = { to, amount, plan };
      $("cIntentText").textContent = formatBitcoinCashSendIntent({
        amount, to, feeBch: plan.feeBch.toFixed(8), feeUsd: usd(plan.feeBch * (prices.BCH || 0)),
      });
      setBalanceAfter($("cIntentText"), { balance: bchBal, amount, fee: plan.feeBch, symbol: "BCH", decimals: 8 });
      show("cIntent"); msg("cMsg", "");
    } catch (e) { msg("cMsg", "Could not check the fee: " + e.message); }
  };
  $("cConfirm").onclick = async () => {
    if (!pendingBch) return;
    const btn = $("cConfirm");
    try {
      setSendBusy(btn, true);
      msg("cMsg", "Broadcasting the transaction you reviewed…", true);
      const txid = await broadcastBitcoinCashTx(pendingBch.plan.hex, pendingBch.plan.txid);
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash: txid, amount: pendingBch.amount, symbol: "BCH", to: pendingBch.to,
        link: `https://blockchair.com/bitcoin-cash/transaction/${txid}`, explorer: "https://blockchair.com/bitcoin-cash", at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingBch; pendingBch = null;
      showTxSuccess({ verb: "Broadcast", amount: done.amount, symbol: "BCH",
        logoHtml: tokenLogoHtml({ symbol: "BCH" }, "bitcoincash"), to: done.to, familyName: "Bitcoin Cash",
        feeText: `${done.plan.feeBch.toFixed(8)} BCH`,
        explorerUrl: historyTxUrl({ link: `https://blockchair.com/bitcoin-cash/transaction/${txid}` }), txid, pending: true });
    } catch (e) { sendFailed(btn, "cMsg", e); }
  };
}

// ---------- Cardano sheet ----------
// Receive (QR + copy), the native-token list (display only
// this slice) and send in the established review -> intent
// sentence -> confirm pattern. The transaction is built and
// signed on this device by core's hand-rolled CIP-1852/CBOR
// builder (no WASM, CSL-verified — see wallet-core) and
// submitted exactly as signed via Koios (Blockfrost fallback
// when the operator configures a project ID). Cardano's
// min-UTxO rule means small sends carry a ~1 ADA floor per
// output — the builder names it when an amount trips it.
function openCardanoSheet() {
  let pendingAda = null;
  openSheet(`<h3>Cardano</h3>
    <p><b>${adaLoadFailed ? "Balance couldn't load" : fmt(adaBal, 6) + " ADA"}</b>${adaLoadFailed ? "" : ` · ${usd(adaBal * (prices.ADA || 0))}`}</p>
    <img class="qr" id="qrAda2"><p class="mono">${adaAddr}</p>
    <button class="btn ghost" id="cpAda2">Copy address</button>
    <div id="cdTokens"></div>
    <hr style="border-color:var(--line)">
    <h3>Send ADA</h3>
    <input id="cdTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient addr1… address" autocapitalize="none">
    <input id="cdAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="cdReview">Review send</button>
    <div id="cdIntent" class="hidden">
      <p class="seed" id="cdIntentText"></p>
      <button class="btn" id="cdConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="cdMsg"></p>
    <p class="tag">Built and signed on this device, then submitted exactly as signed — no server ever builds your transaction. Cardano requires every output to carry about 1 ADA (the network's min-UTxO rule), so very small sends are refused with the minimum named. Sends are final.</p>`);
  qr("qrAda2", adaAddr);
  $("cpAda2").onclick = () => copyText(adaAddr, $("cpAda2"));
  getCardanoAccount(adaAddr).then(acct => {
    const host = $("cdTokens"); if (!host) return;
    if (!acct.tokens.length) { host.innerHTML = ""; return; }
    host.innerHTML = `<p class="tag" style="margin-top:10px">Cardano native tokens here (shown for information — sending tokens is not in this build yet):</p>` +
      acct.tokens.map(t => `<div class="row"><span class="grow"><b class="rname">${esc(t.symbol)}</b><small>${esc(t.fingerprint || "")}</small></span><span class="amt"><b>${fmt(t.amount, t.decimals ? 6 : 0)}</b></span></div>`).join("");
  }).catch(() => { const host = $("cdTokens"); if (host) host.innerHTML = `<p class="tag">The native-token list couldn't load right now.</p>`; });
  $("cdReview").onclick = async () => {
    const to = $("cdTo").value.trim(), amount = $("cdAmt").value.trim();
    if (!isValidCardanoAddress(to)) return msg("cdMsg", "That is not a valid Cardano address.");
    if (!amount || Number(amount) <= 0) return msg("cdMsg", "Enter an amount.");
    // A failed load is UNKNOWN, not zero: the stale 0 balance must
    // never answer "Amount is more than your balance." (EVM precedent).
    if (adaLoadFailed) return msg("cdMsg", "Balance couldn't load right now — tap More → Refresh and try again.");
    if (Number(amount) > adaBal) return msg("cdMsg", "Amount is more than your balance.");
    try {
      // Build now, show the EXACT fee, submit the same bytes on
      // confirm (audit H1) — the fee depends on the selected
      // inputs and the network's live parameters.
      msg("cdMsg", "Checking the network fee…", true);
      const plan = await planCardanoSend(wallet.mnemonic.phrase, { to, amountAda: Number(amount) });
      pendingAda = { to, amount, plan };
      $("cdIntentText").textContent = formatCardanoSendIntent({
        amount, to, feeAda: plan.feeAda.toFixed(6), feeUsd: usd(plan.feeAda * (prices.ADA || 0)),
      });
      setBalanceAfter($("cdIntentText"), { balance: adaBal, amount, fee: plan.feeAda, symbol: "ADA", decimals: 6 });
      show("cdIntent"); msg("cdMsg", "");
    } catch (e) { msg("cdMsg", "Could not check the fee: " + e.message); }
  };
  $("cdConfirm").onclick = async () => {
    if (!pendingAda) return;
    const btn = $("cdConfirm");
    try {
      setSendBusy(btn, true);
      msg("cdMsg", "Submitting the transaction you reviewed…", true);
      const txid = await submitCardanoTx(pendingAda.plan.cborHex, { txHash: pendingAda.plan.txHash });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash: txid, amount: pendingAda.amount, symbol: "ADA", to: pendingAda.to,
        link: `${CARDANO_EXPLORER}/transaction/${txid}`, explorer: CARDANO_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingAda; pendingAda = null;
      showTxSuccess({ verb: "Submitted", amount: done.amount, symbol: "ADA",
        logoHtml: tokenLogoHtml({ symbol: "ADA" }, "cardano"), to: done.to, familyName: "Cardano",
        feeText: `${done.plan.feeAda.toFixed(6)} ADA`,
        explorerUrl: historyTxUrl({ link: `${CARDANO_EXPLORER}/transaction/${txid}` }), txid, pending: true });
    } catch (e) { sendFailed(btn, "cdMsg", e); }
  };
}

// ---------- Dogecoin sheet ----------
// Receive (QR + copy) and send in the established review → intent
// sentence → confirm pattern. The transaction is built and signed
// locally by sendDogecoin and relayed RAW through keyless public
// relays (Bitcore primary, BlockCypher raw-push fallback — both
// verified live 2026-11-06 with a locally-signed transaction; see
// wallet-core). The minimum-amount guard reflects Dogecoin's high
// dust limit (0.01 DOGE).
function openDogeSheet() {
  let pendingDoge = null;
  openSheet(`<h3>Dogecoin</h3>
    <p><b>${dogeLoadFailed ? "Balance couldn't load" : fmt(dogeBal, 8) + " DOGE"}</b>${dogeLoadFailed ? "" : ` · ${usd(dogeBal * (prices.DOGE || 0))}`}</p>
    <img class="qr" id="qrDoge2"><p class="mono">${dogeAddr}</p>
    <button class="btn ghost" id="cpDoge2">Copy address</button>
    <hr style="border-color:var(--line)">
    <h3>Send DOGE</h3>
    <input id="gTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient D… address" autocapitalize="none">
    <input id="gAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="gReview">Review send</button>
    <div id="gIntent" class="hidden">
      <p class="seed" id="gIntentText"></p>
      <button class="btn" id="gConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="gMsg"></p>
    <p class="tag">Built and signed on this device, then broadcast exactly as signed through a public relay — no server ever builds your transaction. Dogecoin's minimum spendable output is ${DOGE_MIN_OUTPUT} DOGE. Sends are final.</p>`);
  qr("qrDoge2", dogeAddr);
  $("cpDoge2").onclick = () => copyText(dogeAddr, $("cpDoge2"));
  $("gReview").onclick = async () => {
    const to = $("gTo").value.trim(), amount = $("gAmt").value.trim();
    if (!isValidDogeAddress(to)) return msg("gMsg", "That is not a valid Dogecoin address.");
    if (!amount || Number(amount) <= 0) return msg("gMsg", "Enter an amount.");
    if (Number(amount) < DOGE_MIN_OUTPUT) return msg("gMsg", `Dogecoin's minimum spendable output is ${DOGE_MIN_OUTPUT} DOGE — send at least that much.`);
    // A failed load is UNKNOWN, not zero: the stale 0 balance must
    // never answer "Amount is more than your balance." (EVM precedent).
    if (dogeLoadFailed) return msg("gMsg", "Balance couldn't load right now — tap More → Refresh and try again.");
    if (Number(amount) > dogeBal) return msg("gMsg", "Amount is more than your balance.");
    try {
      // Build now, show the EXACT fee, relay the same bytes on confirm
      // (audit H1) — no more 226-byte estimate in the sentence.
      msg("gMsg", "Checking the network fee…", true);
      const plan = await planDogecoinSend(wallet.mnemonic.phrase, { to, amountDoge: Number(amount) });
      pendingDoge = { to, amount, plan };
      $("gIntentText").textContent = formatDogeSendIntent({
        amount, to, feeDoge: plan.feeDoge.toFixed(8), feeUsd: usd(plan.feeDoge * (prices.DOGE || 0)),
        note: plan.clamped ? "the live fee quote was unusually high, so Fluid capped the rate — the fee shown is exactly what will be paid" : "",
      });
      setBalanceAfter($("gIntentText"), { balance: dogeBal, amount, fee: plan.feeDoge, symbol: "DOGE", decimals: 8 });
      show("gIntent"); msg("gMsg", "");
    } catch (e) { msg("gMsg", "Could not check the fee: " + e.message); }
  };
  $("gConfirm").onclick = async () => {
    if (!pendingDoge) return;
    const btn = $("gConfirm");
    try {
      setSendBusy(btn, true);
      msg("gMsg", "Relaying the transaction you reviewed…", true);
      await broadcastDogeTx(pendingDoge.plan.hex);
      const txid = pendingDoge.plan.txid;
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash: txid, amount: pendingDoge.amount, symbol: "DOGE", to: pendingDoge.to,
        link: `https://blockchair.com/dogecoin/transaction/${txid}`, explorer: "https://blockchair.com/dogecoin", at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingDoge; pendingDoge = null;
      showTxSuccess({ verb: "Broadcast", amount: done.amount, symbol: "DOGE",
        logoHtml: tokenLogoHtml({ symbol: "DOGE" }, "dogecoin"), to: done.to, familyName: "Dogecoin",
        feeText: `${done.plan.feeDoge.toFixed(8)} DOGE`,
        explorerUrl: historyTxUrl({ link: `https://blockchair.com/dogecoin/transaction/${txid}` }), txid, pending: true });
    } catch (e) { sendFailed(btn, "gMsg", e); }
  };
}

// ---------- Zcash sheet ----------
// Receive (QR + copy) and send in the established review →
// intent sentence → confirm pattern. The transaction is built
// and signed on this device by core's ZIP-225/ZIP-244 builder
// (v5 transparent-only; NU7 retired v4) and relayed through
// Blockchair's push endpoint — a path whose preflight passed
// in research but whose broadcast is unverified until a first
// funded send, which the sheet copy states plainly.
function openZecSheet() {
  let pendingZec = null;
  openSheet(`<h3>Zcash</h3>
    <p><b>${zecLoadFailed ? "Balance couldn't load" : fmt(zecBal, 8) + " ZEC"}</b>${zecLoadFailed ? "" : ` · ${usd(zecBal * (prices.ZEC || 0))}`}</p>
    <img class="qr" id="qrZec2"><p class="mono">${zecAddr}</p>
    <button class="btn ghost" id="cpZec2">Copy address</button>
    <hr style="border-color:var(--line)">
    <h3>Send ZEC</h3>
    <input id="zTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient t1… address" autocapitalize="none">
    <input id="zAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="zReview">Review send</button>
    <div id="zIntent" class="hidden">
      <p class="seed" id="zIntentText"></p>
      <button class="btn" id="zConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="zMsg"></p>
    <p class="tag">Transparent (t1) addresses only — shielded and unified addresses aren't supported yet. Built and signed on this device as a Zcash v5 transaction; the network fee is Zcash's flat ZIP-317 fee (0.0001 ZEC for a typical send), shown exactly before you confirm. Relayed through Blockchair — a new relay path, so check the explorer link after your first send. Sends are final.</p>`);
  qr("qrZec2", zecAddr);
  $("cpZec2").onclick = () => copyText(zecAddr, $("cpZec2"));
  $("zReview").onclick = async () => {
    const to = $("zTo").value.trim(), amount = $("zAmt").value.trim();
    if (!isValidZcashAddress(to)) return msg("zMsg", "That is not a valid Zcash transparent address.");
    if (!amount || Number(amount) <= 0) return msg("zMsg", "Enter an amount.");
    // A failed load is UNKNOWN, not zero: the stale 0 balance must
    // never answer "Amount is more than your balance." (EVM precedent).
    if (zecLoadFailed) return msg("zMsg", "Balance couldn't load right now — tap More → Refresh and try again.");
    if (Number(amount) > zecBal) return msg("zMsg", "Amount is more than your balance.");
    try {
      // Build now, show the EXACT fee, relay the same bytes on
      // confirm (audit H1).
      msg("zMsg", "Checking the network fee…", true);
      const plan = await planZcashSend(wallet.mnemonic.phrase, { to, amountZec: Number(amount) });
      pendingZec = { to, amount, plan };
      $("zIntentText").textContent = formatZcashSendIntent({
        amount, to, feeZec: plan.feeZec.toFixed(8), feeUsd: usd(plan.feeZec * (prices.ZEC || 0)),
      });
      setBalanceAfter($("zIntentText"), { balance: zecBal, amount, fee: plan.feeZec, symbol: "ZEC", decimals: 8 });
      show("zIntent"); msg("zMsg", "");
    } catch (e) { msg("zMsg", "Could not check the fee: " + e.message); }
  };
  $("zConfirm").onclick = async () => {
    if (!pendingZec) return;
    const btn = $("zConfirm");
    try {
      setSendBusy(btn, true);
      msg("zMsg", "Broadcasting the transaction you reviewed…", true);
      const txid = await broadcastZcashTx(pendingZec.plan.hex);
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash: txid, amount: pendingZec.amount, symbol: "ZEC", to: pendingZec.to,
        link: `${ZCASH_EXPLORER}/transaction/${txid}`, explorer: ZCASH_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingZec; pendingZec = null;
      showTxSuccess({ verb: "Broadcast", amount: done.amount, symbol: "ZEC",
        logoHtml: tokenLogoHtml({ symbol: "ZEC" }, "zcash"), to: done.to, familyName: "Zcash",
        feeText: `${done.plan.feeZec.toFixed(8)} ZEC`,
        explorerUrl: historyTxUrl({ link: `${ZCASH_EXPLORER}/transaction/${txid}` }), txid, pending: true });
    } catch (e) { sendFailed(btn, "zMsg", e); }
  };
}

// ---------- Dash sheet ----------
// Receive (QR + copy) and send in the established review →
// intent sentence → confirm pattern. The transaction is built
// and signed locally by core's legacy builder (the Dogecoin
// machinery with Dash parameters) and relayed RAW through
// BlockCypher's push (Blockchair fallback).
function openDashSheet() {
  let pendingDash = null;
  openSheet(`<h3>Dash</h3>
    <p><b>${dashLoadFailed ? "Balance couldn't load" : fmt(dashBal, 8) + " DASH"}</b>${dashLoadFailed ? "" : ` · ${usd(dashBal * (prices.DASH || 0))}`}</p>
    <img class="qr" id="qrDash2"><p class="mono">${dashAddr}</p>
    <button class="btn ghost" id="cpDash2">Copy address</button>
    <hr style="border-color:var(--line)">
    <h3>Send DASH</h3>
    <input id="dTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient X… address" autocapitalize="none">
    <input id="dAmt" inputmode="decimal" placeholder="Amount">
    <button class="btn" id="dReview">Review send</button>
    <div id="dIntent" class="hidden">
      <p class="seed" id="dIntentText"></p>
      <button class="btn" id="dConfirm">Confirm &amp; send</button>
    </div>
    <p class="msg err" id="dMsg"></p>
    <p class="tag">Built and signed on this device, then broadcast exactly as signed through a public relay — no server ever builds your transaction. The fee rate is cross-checked against two independent sources and capped, like Bitcoin's. Sends are final.</p>`);
  qr("qrDash2", dashAddr);
  $("cpDash2").onclick = () => copyText(dashAddr, $("cpDash2"));
  $("dReview").onclick = async () => {
    const to = $("dTo").value.trim(), amount = $("dAmt").value.trim();
    if (!isValidDashAddress(to)) return msg("dMsg", "That is not a valid Dash address.");
    if (!amount || Number(amount) <= 0) return msg("dMsg", "Enter an amount.");
    if (Number(amount) < DASH_MIN_OUTPUT) return msg("dMsg", `Dash's minimum spendable output is ${DASH_MIN_OUTPUT} DASH — send at least that much.`);
    // A failed load is UNKNOWN, not zero: the stale 0 balance must
    // never answer "Amount is more than your balance." (EVM precedent).
    if (dashLoadFailed) return msg("dMsg", "Balance couldn't load right now — tap More → Refresh and try again.");
    if (Number(amount) > dashBal) return msg("dMsg", "Amount is more than your balance.");
    try {
      // Build now, show the EXACT fee, relay the same bytes on
      // confirm (audit H1).
      msg("dMsg", "Checking the network fee…", true);
      const plan = await planDashSend(wallet.mnemonic.phrase, { to, amountDash: Number(amount) });
      pendingDash = { to, amount, plan };
      $("dIntentText").textContent = formatDashSendIntent({
        amount, to, feeDash: plan.feeDash.toFixed(8), feeUsd: usd(plan.feeDash * (prices.DASH || 0)),
        note: feeRateNote(plan.rateInfo),
      });
      setBalanceAfter($("dIntentText"), { balance: dashBal, amount, fee: plan.feeDash, symbol: "DASH", decimals: 8 });
      show("dIntent"); msg("dMsg", "");
    } catch (e) { msg("dMsg", "Could not check the fee: " + e.message); }
  };
  $("dConfirm").onclick = async () => {
    if (!pendingDash) return;
    const btn = $("dConfirm");
    try {
      setSendBusy(btn, true);
      msg("dMsg", "Broadcasting the transaction you reviewed…", true);
      await broadcastDashTx(pendingDash.plan.hex);
      const txid = pendingDash.plan.txid;
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash: txid, amount: pendingDash.amount, symbol: "DASH", to: pendingDash.to,
        link: `${DASH_EXPLORER}/transaction/${txid}`, explorer: DASH_EXPLORER, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingDash; pendingDash = null;
      showTxSuccess({ verb: "Broadcast", amount: done.amount, symbol: "DASH",
        logoHtml: tokenLogoHtml({ symbol: "DASH" }, "dash"), to: done.to, familyName: "Dash",
        feeText: `${done.plan.feeDash.toFixed(8)} DASH`,
        explorerUrl: historyTxUrl({ link: `${DASH_EXPLORER}/transaction/${txid}` }), txid, pending: true });
    } catch (e) { sendFailed(btn, "dMsg", e); }
  };
}

// ---------- Cosmos sheet ----------
// One sheet per Cosmos chain (tap its row): balance, QR + copy for the
// chain's prefixed address, EVERY denom the account holds on that
// chain (universal token support: the bank module reports them all —
// registry-named where the chain registry knows them, IBC/ hashes
// labelled, the rest heuristic and ⚠ unverified), and a MsgSend form
// in the established review → intent sentence → confirm pattern for
// the selected denom. The fee in the sentence is a live simulation at
// the chain's registry gas price, and the confirmed send broadcasts
// with exactly that fee (fees are always paid in the native denom,
// whatever denom is being sent). Injective rides its own hand-rolled
// EthAccount signer inside sendCosmos/estimateCosmosFee (see
// wallet-core) — the sheet is chain-generic and doesn't care. One
// honest limit, stated in the sheet itself: swaps from Cosmos
// chains aren't available yet (no audited rail carries them;
// Skip Go's routes hide the swap inside an opaque transfer memo).
function openCosmosSheet(row) {
  const chain = row; // COSMOS_CHAINS entry + { address, amount|null, tokens|null }
  let pendingCosmos = null;
  const tokens = Array.isArray(chain.tokens) ? chain.tokens : null;
  // Default selection lives in wallet-core (cosmosSendSelection): the
  // native denom in every balance state — including an EMPTY token
  // list, which used to leave sel null and kill every review with
  // "No token selected." (QA 2026-11-07).
  let sel = cosmosSendSelection(chain, chain.tokens);
  const balLine = chain.amount == null
    ? `<p><b>Balance unavailable right now</b> — ${chain.name}'s public API didn't answer. Receiving still works; sending needs a live balance read first.</p>`
    : `<p><b>${fmt(chain.amount)} ${chain.symbol}</b> · ${usd(Number(chain.amount) * (prices[chain.symbol] || 0))}</p>`;
  const tokenList = tokens && tokens.length
    ? `<p class="tag" style="margin:10px 0 4px">Tokens on ${chain.name} — tap one to select it for sending:</p>
       <div id="kTokens">${tokens.map(t => `
         <button class="netitem" data-ktok="${esc(t.denom)}">
           <span>${t.verified ? "" : "⚠ "}${esc(t.symbol)}<br><small style="color:var(--dim)">${esc(t.denom)}${t.ibc ? " · bridged via IBC — the label can't name the original asset" : ""}</small></span>
           <span>${fmt(t.amount)}${sel && t.denom === sel.denom ? ' <span class="pill">SENDING</span>' : ""}</span>
         </button>`).join("")}</div>`
    : "";
  const sendBlock = `<h3>Send <span id="kSendSym">${esc(sel ? sel.symbol : chain.symbol)}</span></h3>
       <input id="kTo" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Recipient ${chain.prefix}1… address" autocapitalize="none">
       <input id="kAmt" inputmode="decimal" placeholder="Amount">
       <button class="btn" id="kReview">Review send</button>
       <div id="kIntent" class="hidden">
         <p class="seed" id="kIntentText"></p>
         <button class="btn" id="kConfirm">Confirm &amp; send</button>
       </div>
       <p class="msg err" id="kMsg"></p>
       <p class="tag">Fees are paid in ${chain.symbol} at ${chain.name}'s going gas price and are estimated live before you confirm. Sends are final.</p>`;
  // Gap #5 presentation notes (2026-11-15): a legacy chain
  // (Sei's retired Cosmos form) shows its retirement note; the
  // Injective sheet states the unified-account truth — its
  // Cosmos and EVM faces are one account, so a Skip leg landing
  // here has already landed on Injective EVM too.
  const chainNote = chain.legacy && chain.legacyNote
    ? `<p class="tag">${esc(chain.legacyNote)}</p>`
    : chain.key === "injective"
      ? `<p class="tag">One account, two faces: Injective keeps a single unified balance across its Cosmos and EVM sides — the INJ here is the same INJ you see on Injective EVM, counted once in your total. A swap or transfer that lands on Injective has already landed on both sides; there is nothing to move between them.</p>`
      : "";
  openSheet(`<h3>${chain.name}${chain.legacy ? " (legacy)" : ""}</h3>
    ${balLine}
    ${chainNote}
    <img class="qr" id="qrCosmos"><p class="mono">${chain.address}</p>
    <button class="btn ghost" id="cpCosmos">Copy address</button>
    <p class="tag">One seed phrase controls all seven Cosmos addresses. Six chains share one account — only the prefix changes (${COSMOS_CHAINS.map(c => c.prefix + "1…").join(", ")}); Injective uses the standard Keplr path (coin type 60), so its address matches Keplr/Leap for the same phrase.</p>
    ${tokenList}
    <hr style="border-color:var(--line)">
    ${sendBlock}
    <hr style="border-color:var(--line)">
    ${chain.legacy
      ? `<p class="tag">This network is retired — SEI trades on Sei EVM. Sends still run while the chain does, but nothing new arrives here.</p>`
      : `<p class="tag">Swaps from Cosmos chains aren't available yet — Fluid can send on ${chain.name}, but swapping cross-chain isn't wired.</p>`}`);
  qr("qrCosmos", chain.address);
  $("cpCosmos").onclick = () => copyText(chain.address, $("cpCosmos"));
  if (tokens && tokens.length) {
    document.querySelectorAll("[data-ktok]").forEach(b => b.onclick = () => {
      const t = tokens.find(x => x.denom === b.dataset.ktok);
      if (!t) return;
      sel = t; pendingCosmos = null;
      // Re-render the selection state without rebuilding the sheet.
      document.querySelectorAll("[data-ktok]").forEach(x => {
        const xt = tokens.find(y => y.denom === x.dataset.ktok);
        const amtSpan = x.querySelector("span:last-child");
        if (amtSpan && xt) amtSpan.innerHTML = `${fmt(xt.amount)}${xt.denom === sel.denom ? ' <span class="pill">SENDING</span>' : ""}`;
      });
      const symEl = $("kSendSym"); if (symEl) symEl.textContent = sel.symbol;
      const intEl = $("kIntent"); if (intEl) intEl.classList.add("hidden");
      msg("kMsg", "");
    });
  }
  $("kReview").onclick = async () => {
    const to = $("kTo").value.trim(), amount = $("kAmt").value.trim();
    if (!sel) return msg("kMsg", "No token selected.");
    if (!isValidCosmosAddress(to, chain.key)) return msg("kMsg", `That is not a valid ${chain.name} address (it starts with ${chain.prefix}1).`);
    if (!amount || Number(amount) <= 0) return msg("kMsg", "Enter an amount.");
    if (sel.amount == null) return msg("kMsg", "Balance is unavailable right now — try again when the network answers.");
    if (Number(amount) > Number(sel.amount)) return msg("kMsg", "Amount is more than your balance.");
    try {
      msg("kMsg", "Estimating fee…", true);
      const est = await estimateCosmosFee(wallet.mnemonic.phrase, chain.key, { to, amount, denom: sel.denom, decimals: sel.decimals });
      pendingCosmos = { to, amount, fee: est.fee, denom: sel.denom, decimals: sel.decimals, symbol: sel.symbol,
        feeText: `${fmtFixed(est.feeText)} ${est.feeSymbol}`, feeAmt: Number(est.feeText) };
      $("kIntentText").textContent = formatCosmosSendIntent({
        amount, symbol: sel.symbol, to, chainName: chain.name,
        feeAmount: fmtFixed(est.feeText), feeSymbol: est.feeSymbol })
        + (sel.verified === false ? " ⚠ " + UNVERIFIED_CAUTION : "");
      setBalanceAfter($("kIntentText"), { balance: sel.amount, amount, fee: sel.denom === chain.denom ? Number(est.feeText) : null, symbol: sel.symbol });
      show("kIntent"); msg("kMsg", "");
    } catch (e) { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the sheet */ } msg("kMsg", "Could not estimate the fee: " + humanizeTxError(e)); }
  };
  $("kConfirm").onclick = async () => {
    if (!pendingCosmos) return;
    const btn = $("kConfirm");
    try {
      setSendBusy(btn, true);
      msg("kMsg", "Signing locally and broadcasting…", true);
      const { hash } = await sendCosmos(wallet.mnemonic.phrase, chain.key, {
        to: pendingCosmos.to, amount: pendingCosmos.amount, fee: pendingCosmos.fee,
        denom: pendingCosmos.denom, decimals: pendingCosmos.decimals });
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      h.unshift({ hash, amount: pendingCosmos.amount, symbol: pendingCosmos.symbol, to: pendingCosmos.to,
        link: `${chain.explorer}/txs/${hash}`, explorer: chain.explorer, at: Date.now() });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      const done = pendingCosmos; pendingCosmos = null;
      showTxSuccess({ verb: "Sent", amount: done.amount, symbol: done.symbol,
        logoHtml: tokenLogoHtml({ symbol: done.symbol }, chain.key), to: done.to, familyName: chain.name,
        feeText: done.feeText || null,
        explorerUrl: historyTxUrl({ link: `${chain.explorer}/txs/${hash}` }), txid: hash, pending: false });
    } catch (e) { sendFailed(btn, "kMsg", e); }
  };
}

// ---------- Lightning ----------
// Native node first: a real rust-lightning node inside the app, seeded
// from the wallet's own phrase, in a LAZY chunk (lightning.chunk.js)
// loaded only when this panel opens. The WebLN/LNURL flow survives as
// a clearly-labelled fallback for builds without the chunk (the
// single-file build) or users who prefer an external wallet.
let lnSession = null, lnChunk = null, lnEvents = [];
// Node-status clarity (owner directive, 2026-11-10): every Lightning
// surface — home row, panel, name card — derives what it says from
// lnStatusSnapshot() below, never from its own local guess. The boot
// bookkeeping lives here: a boot in flight, and the last boot's
// failure (stage + plain headline), so a failed start stays VISIBLE
// as a failure with a retry instead of silently reverting to a
// start button. A successful boot also records the node (id +
// network) per wallet on this device, so "you have created your
// Fluid node" stays true and sayable across restarts even while
// the node isn't running.
let lnBootUiState = { starting: false, failed: null };
let lnNativeOfferError = null; // name-card step-1 offer failure, painted beside the button
let lnNativeLabelHold = false; // the "Check the registry again" label owns the button while set
let lnNativeTermsPainted = false; // the terms step owns the button label while painted
const LN_NODE_REC_KEY = "fluid_ln_node_v1";
function lnNodeRecord() {
  try {
    if (!wallet || !wallet.address) return null;
    const all = JSON.parse(localStorage.getItem(LN_NODE_REC_KEY) || "{}");
    return all[String(wallet.address).toLowerCase()] || null;
  } catch { return null; }
}
function lnRememberNode(session) {
  try {
    if (!wallet || !wallet.address || !session) return;
    const all = JSON.parse(localStorage.getItem(LN_NODE_REC_KEY) || "{}");
    all[String(wallet.address).toLowerCase()] = { nodeId: session.nodeId, network: session.network };
    localStorage.setItem(LN_NODE_REC_KEY, JSON.stringify(all));
  } catch { /* storage blocked — status falls back to the live session alone */ }
}
function lnStatusSnapshot() {
  let running = false, nodeId = null, network = null, recv = 0, spend = 0;
  if (lnSession) {
    running = true; nodeId = lnSession.nodeId; network = lnSession.network;
    try { const b = lnSession.balance(); recv = Number(b.receivableMsat || 0); spend = Number(b.spendableMsat || 0); } catch { recv = 0; spend = 0; }
  }
  const rec = lnNodeRecord();
  return lnNodeStatus({
    running,
    exists: !!rec,
    starting: lnBootUiState.starting,
    failed: lnBootUiState.failed,
    network: network || (rec && rec.network) || null,
    nodeId: nodeId || (rec && rec.nodeId) || null,
    receivableMsat: recv,
    spendableMsat: spend,
  });
}
// Paint the shared status onto every surface currently in the DOM:
// the home Lightning rows (class), and the name card's status line
// + resting button label (ids; the button keeps a held label —
// "Check the registry again" — while lnNativeLabelHold is set).
function paintLnNodeStatus() {
  const st = lnStatusSnapshot();
  document.querySelectorAll(".lnNodeStatusText").forEach((el) => { el.textContent = st.short; });
  const nc = $("ownedLnNodeStatus");
  if (nc) nc.textContent = lnNativeOfferError && lnSession ? lnNativeOfferError : st.headline + " — " + st.detail;
  const nb = $("ownedLnNativeBtn");
  if (nb && !nb.disabled && !lnNativeLabelHold && !lnNativeTermsPainted) nb.textContent = st.nativeBtnLabel;
}
let satoraPollTimer = null;
let mayanPollTimer = null;
let gfbPollTimer = null;
const lnNetKey = () => localStorage.getItem("fluid_ln_network") || "bitcoin";
const lnSats = (msat) => `${(Number(msat || 0) / 1000).toLocaleString(undefined, { maximumFractionDigits: 3 })} sats`;

$("lightningRow").onclick = () => openLightningPanel();

// The Lightning chunk is verified against the fingerprint pinned in
// THIS bundle (ln-asset-pins.generated.js) before it is imported —
// the exact bytes served for the chunk URL are fetched fresh and
// hashed first, and the module that actually loads must carry the
// pinned-boot marker, so a stale cached chunk from a previous build
// is refused plainly (reload) instead of silently running. (The
// import specifier must stay the literal "./lightning.chunk.js":
// the bundler externalises exactly that string.)
let lnChunkPromise = null;
function lnLoadChunk() {
  if (lnChunk) return Promise.resolve(lnChunk);
  if (lnChunkPromise) return lnChunkPromise;
  lnChunkPromise = (async () => {
    try {
      const url = new URL("./lightning.chunk.js", document.baseURI);
      const res = await fetch(url, { cache: "no-cache" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const bytes = new Uint8Array(await res.arrayBuffer());
      const digest = await crypto.subtle.digest("SHA-256", bytes);
      const hex = [...new Uint8Array(digest)].map((x) => x.toString(16).padStart(2, "0")).join("");
      if (hex !== LN_CHUNK_SHA256) {
        const e = new Error("The Lightning code that arrived doesn't match this app's fingerprint — it was refused, and nothing ran. This can happen while the site is mid-update; try again in a moment.");
        e.stage = "integrity";
        throw e;
      }
      const mod = await import("./lightning.chunk.js");
      if (!mod || mod.LN_PINNED_BOOT !== true) {
        const e = new Error("The Lightning code on this device is from an older Fluid build — reload the page to update it, then try again. Nothing ran.");
        e.stage = "integrity";
        throw e;
      }
      lnChunk = mod;
      return lnChunk;
    } catch (e) {
      lnChunkPromise = null;
      if (e && e.stage) throw e;
      const err = new Error("The Lightning code couldn't be downloaded: " + (e && e.message ? e.message : e));
      err.stage = "software";
      throw err;
    }
  })();
  return lnChunkPromise;
}

// One place that turns node events into (a) the panel's recent-events
// line, (b) repaint, (c) answers for lnWaitEvent waiters (the LSPS
// flows are request/event pairs).
let lnEventWaiters = [];
function lnHandleEvents(evs) {
  for (const ev of evs) {
    if (!lnEventWaiters.length) break;
    const remaining = [];
    for (const w of lnEventWaiters) {
      if (ev.type === w.type && (!w.match || w.match(ev))) { clearTimeout(w.timer); w.resolve(ev); }
      else if (w.failTypes && w.failTypes.includes(ev.type)) { clearTimeout(w.timer); w.reject(new Error(ev.error || "The Lightning provider refused the request.")); }
      else remaining.push(w);
    }
    lnEventWaiters = remaining;
  }
  lnEvents = [...evs].reverse().concat(lnEvents).slice(0, 8);
  if (evs.some(ev => ev && ev.type === "payment_received")) gameOnReceive();
  if ($("lnPanel")) paintLnPanel();
  paintLnNodeStatus();
}
function lnWaitEvent(type, { timeoutMs = 45000, match = null, failTypes = ["lsps2_failed", "lsps1_failed"] } = {}) {
  return new Promise((resolve, reject) => {
    const w = { type, match, failTypes, resolve, reject, timer: 0 };
    w.timer = setTimeout(() => {
      lnEventWaiters = lnEventWaiters.filter((x) => x !== w);
      reject(new Error("The Lightning provider didn't answer in time — check your connection and try again."));
    }, timeoutMs);
    lnEventWaiters.push(w);
  });
}

// --- Automatic peer connection (channel-free presentation) ---
// A fresh node has an empty peer book, and the node can only
// build its BOLT 12 offer — or route anything — once it is
// connected to at least one peer. Connecting is plumbing, so the
// app does it itself: on boot it dials the default peer (Megalith,
// the same LSP the JIT flows use, reached through the deployed
// WebSocket proxy) with no channel and no user action, and the
// user is never sent into Advanced to connect by hand (owner
// directive, 2026-11-10: the manual remedy shipped earlier made
// registration silently impossible for a normal user). Dial
// attempts are rate-limited, and a peer already live or dialling
// is left alone; the supervisor only re-dials channel peers, so
// this also tops the connection back up if it drops.
let lnLastAutoDialMs = 0;
function lnAutoConnect(session) {
  try {
    if (!session || session.network !== "bitcoin") return;
    if (session.peerStatus().some((p) => p.state === "connected" || p.state === "connecting")) return;
    const now = Date.now();
    if (now - lnLastAutoDialMs < 15000) return;
    const lsp = session.lsp;
    if (!lsp || !lsp.pubkey) return;
    lnLastAutoDialMs = now;
    session.connectPeer(lsp.pubkey, lsp.host, lsp.port);
  } catch { /* a failed dial is retried by the offer waits below */ }
}

// Boot (or reuse) the node session on a network. Throws an error
// carrying .stage ("software" | "download" | "integrity" | "chain" |
// "node") so callers can say exactly which leg failed — never a bare
// "Failed to fetch" (owner field evidence, 2026-11-10).
async function lnEnsureSession(network, onProgress) {
  const net = network || lnNetKey();
  if (lnSession && lnSession.network === net) { lnAutoConnect(lnSession); return lnSession; }
  if (lnSession) { lnBridgeStopResponder(); lnSession.stopLoops(); lnSession = null; }
  lnBootUiState.starting = true;
  lnBootUiState.failed = null;
  paintLnNodeStatus();
  try {
    const chunk = await lnLoadChunk();
    const session = await chunk.bootLightning({
      phrase: wallet.mnemonic.phrase,
      network: net,
      wsProxy: localStorage.getItem("fluid_ln_wsproxy") || "",
      wasmPin: LN_WASM_PIN,
      onProgress: onProgress || (() => {}),
    });
    lnSession = session;
    session.startLoops((evs) => lnHandleEvents(evs));
    lnBridgeSyncResponder();
    lnAutoConnect(session);
    session.syncNow().catch(() => {});
    lnBootUiState.starting = false;
    lnRememberNode(session);
    paintLnNodeStatus();
    return session;
  } catch (e) {
    // A failed boot is a STATE, not a moment: it stays painted on
    // every Lightning surface (with its stage named) until a retry
    // succeeds — never a silent revert to a start button.
    lnBootUiState.starting = false;
    lnBootUiState.failed = { stage: (e && e.stage) || "software", message: lnBootStageHeadline((e && e.stage) || "software") };
    paintLnNodeStatus();
    throw e;
  }
}

function lnBootStageHeadline(stage) {
  if (stage === "download") return "Your Lightning node couldn't load — the node program didn't finish downloading. This is usually a slow or dropped connection.";
  if (stage === "integrity") return "Your Lightning node couldn't load — the downloaded code didn't match this app's fingerprint, so Fluid refused to run it. Nothing was executed.";
  if (stage === "chain") return "Your Lightning node program loaded, but Fluid couldn't read the Bitcoin chain tip to start it.";
  if (stage === "node") return "Your Lightning node couldn't start.";
  return "Your Lightning node couldn't load — its code didn't download.";
}

function lnBootFailedSheet(e) {
  const stage = (e && e.stage) || "software";
  const reason = e && e.message ? e.message : String(e);
  console.warn("[fluid-ln] boot failed at stage:", stage, e);
  openSheet(`<h3>${icon("bolt", "ic ic-brand")} Lightning</h3>
    <p><b>${esc(lnBootStageHeadline(stage))}</b></p>
    <p class="tag">${esc(reason)}</p>
    <p class="tag">Nothing was sent or changed, and your funds are untouched. Any part of the download that did arrive is kept on your phone — retrying continues from there, not from zero.</p>
    <div class="stickyfoot"><button class="btn" id="lnBootRetry">Retry</button></div>
    <h4>Fallback</h4>
    <p class="tag">This is <b>not</b> your node — an external wallet would pay instead: <button class="btn ghost" id="lnBootFallback">Pay via WebLN / LNURL instead</button></p>`);
  $("lnBootRetry").onclick = () => openLightningPanel();
  $("lnBootFallback").onclick = () => lnFallbackSheet("");
  // If the connection comes back while this sheet is up, retry once
  // automatically — the download resumes from its kept progress.
  const onOnline = () => {
    window.removeEventListener("online", onOnline);
    if ($("lnBootRetry")) openLightningPanel();
  };
  window.addEventListener("online", onOnline);
}

async function openLightningPanel() {
  // Already running on the chosen network: go straight to the
  // panel and its plain "Your Fluid node is ready ✓" status — no
  // "Starting…" sheet flash that reads as if nothing existed.
  if (lnSession && lnSession.network === lnNetKey()) { paintLnPanel(); paintLnNodeStatus(); return; }
  openSheet(`<h3>${icon("bolt", "ic ic-brand")} Lightning</h3>
    <p class="tag" id="lnBootLine"><span class="spinner"></span> Starting your Lightning node… it runs entirely on your device, from your own seed. Nobody custodies your sats.</p>`);
  const line = (html) => { const el = $("lnBootLine"); if (el) el.innerHTML = html; };
  try {
    await lnEnsureSession(lnNetKey(), (stage, info) => {
      if (stage === "download") {
        const mb = (n) => (n / 1048576).toFixed(1);
        line(`<span class="spinner"></span> Downloading the node program: ${mb(info.downloadedBytes)} of ${mb(info.totalBytes)} MB${info.persisted ? " — kept on your phone as it arrives, so if the connection drops it continues where it stopped, even if you leave and come back." : " — this browser can't keep a download between visits, so stay on this screen until it finishes."} First time only; after that your node starts from the copy already on your phone.`);
      } else if (stage === "verify") line(`<span class="spinner"></span> Download complete — checking it against the app's fingerprint…`);
      else if (stage === "chain") line(`<span class="spinner"></span> Node program ready — reading the Bitcoin chain tip…`);
      else if (stage === "node") line(`<span class="spinner"></span> Starting your node…`);
    });
    paintLnPanel();
  } catch (e) {
    lnBootFailedSheet(e);
  }
}

function lnEventLine(ev) {
  if (ev.type === "payment_received") return `Received ${lnSats(ev.amountMsat)} (${esc(ev.kind || "bolt11")})`;
  if (ev.type === "payment_sent") return "Payment sent ✓";
  if (ev.type === "payment_failed") return "Payment failed — no funds moved";
  if (ev.type === "channel_ready") return "Channel is open and ready ✓";
  if (ev.type === "channel_pending") return "Channel funded, waiting for confirmations…";
  if (ev.type === "static_invoice_stored") return "Your offline-receive offer was registered with your holding peer ✓";
  if (ev.type === "held_message_stored") return "A payment message is being held for a peer";
  return "";
}

let lnAdvancedOpen = false;
function paintLnPanel() {
  const s = lnSession; if (!s) return;
  lnAutoConnect(s);
  const bal = s.balance();
  const chans = s.channels();
  const hist = s.history().slice(-8).reverse();
  const net = s.network;
  const peers = s.peerStatus();
  const relayDefault = s.defaultRelayUrl || "";
  const relayVal = relayDefault || localStorage.getItem("fluid_ln_relay") || "";
  const statusNow = lnStatusSnapshot();
  openSheet(`<div id="lnPanel"><h3>${icon("bolt", "ic ic-brand")} Lightning — your own node</h3>
    <p style="margin:8px 0 2px"><b>${esc(statusNow.headline)}</b></p>
    <p class="tag" style="margin:0 0 8px">${esc(statusNow.detail)}</p>
    <p class="tag">Node <span class="mono">${esc(s.nodeId.slice(0, 16))}…</span> · network:
      <select id="lnNetSel">
        <option value="bitcoin" ${net === "bitcoin" ? "selected" : ""}>Bitcoin mainnet</option>
        <option value="signet" ${net === "signet" ? "selected" : ""}>Signet (test coins)</option>
        <option value="testnet" ${net === "testnet" ? "selected" : ""}>Testnet (test coins)</option>
      </select></p>
    <p><b>Receiving room:</b> ${lnSats(bal.receivableMsat)} · <b>Sending room:</b> ${lnSats(bal.spendableMsat)}${bal.claimableOnchainSat ? ` · <b>Claimable on-chain:</b> ${Number(bal.claimableOnchainSat).toLocaleString()} sats` : ""}</p>
    ${lnEvents.length ? `<p class="tag">${lnEvents.map(lnEventLine).filter(Boolean).map(esc).join("<br>")}</p>` : ""}
    <h4>Pay</h4>
    <textarea id="lnTarget" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" data-autofocus rows="3" placeholder="lnbc… invoice, lno… offer, ₿name@domain, name@domain, or a Fluid name"></textarea>
    <input id="lnSatsIn" inputmode="numeric" placeholder="Sats (for offers / addresses / amountless invoices)">
    <div class="stickyfoot"><button class="btn" id="lnPayBtn">Pay with my node</button></div>
    <p class="msg err" id="lnPayMsg"></p>
    <h4>Receive</h4>
    <div id="lnAddrOut" class="lnAddrOut"></div>
    <input id="lnRcvSats" inputmode="numeric" placeholder="Sats (optional for the offer)">
    <input id="lnRcvDesc" placeholder="What is it for? (optional)">
    <button class="btn ghost" id="lnInvoiceBtn">New one-time invoice</button>
    <button class="btn ghost" id="lnOfferBtn">My reusable offer (my Lightning address)</button>
    <div id="lnRcvOut"></div>
    <h4>Buy receiving room</h4>
    <p class="tag">Pay Megalith once to open a channel to your node with the sats on their side — that side is your receiving room. The channel's sats sit on the provider's side; what you then receive into the room becomes yours to spend. ${lnChannelOpenSentence("your", prices.BTC)}</p>
    <p>
      <button class="btn ghost lnBuyPreset" data-sats="100000">100,000 sats</button>
      <button class="btn ghost lnBuyPreset" data-sats="500000">500,000 sats</button>
      <button class="btn ghost lnBuyPreset" data-sats="1000000">1,000,000 sats</button>
    </p>
    <div id="lnBuyOut"></div>
    <h4>Connections</h4>
    ${peers.length ? peers.map(p => `<p class="tag mono">${esc(p.pubkey.slice(0, 16))}… · ${esc(p.host)}:${p.port} · ${p.state === "connected" ? "connected" : p.state === "connecting" ? "connecting…" : "disconnected"}</p>`).join("") : `<p class="tag">No peers yet — your node reconnects to these automatically after every restart.</p>`}
    <h4>Channels (${chans.length})</h4>
    ${chans.length ? chans.map(c => `<p class="tag mono">${esc(String(c.counterparty).slice(0, 16))}… · ${Number(c.valueSat).toLocaleString()} sats · spend ${lnSats(c.outboundMsat)} / receive ${lnSats(c.inboundMsat)}${c.isUsable ? "" : " · not ready yet"}</p>`).join("") : `<p class="tag">No channels yet. Your first received payment can open one (see Receive above), or open one yourself under Advanced.</p>`}
    <div id="lnFundOut"></div>
    <h4>Receive while Fluid is closed</h4>
    <p class="tag">Not set up yet — this needs a holding peer that is always online. Fluid's own holding peer is on its way; for now, payments to your offer need Fluid open.</p>
    <div id="lnSisOut"></div>
    <h4>Wake-up notifications</h4>
    ${relayDefault ? `<p class="tag">Optional: Fluid's notification relay (holds no keys and no funds — see Tools in the project repo) pings your phone when a payment is waiting, so you can open Fluid and claim it.</p>
    <button class="btn ghost" id="lnWakeBtn">Enable wake-up notifications</button>
    <p class="msg" id="lnWakeMsg"></p>` : `<p class="tag">Wake-up notifications need Fluid's notification relay, which isn't live yet.</p>`}
    <details id="lnAdvanced" ${lnAdvancedOpen ? "open" : ""}>
      <summary><b>Advanced — connect to any peer</b></summary>
      <p class="tag">Connect to any Lightning peer — just connect, or connect and open a channel from your own on-chain Bitcoin. Connecting alone needs no Bitcoin and opens no channel; it is what lets your node build its offer and talk to that peer. Peers you connect to are remembered and reconnected automatically.</p>
      <input id="lnPeerKey" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" placeholder="Peer pubkey (66 hex chars)">
      <input id="lnPeerHost" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" placeholder="Peer host — wss://… endpoint, or host for your proxy">
      <input id="lnPeerPort" inputmode="numeric" placeholder="Port (e.g. 9735)">
      <input id="lnChanSats" inputmode="numeric" placeholder="Channel size in sats (open channel only)">
      <input id="lnProxy" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" placeholder="Optional WebSocket proxy template: wss://proxy.example/{host}/{port}" value="${esc(localStorage.getItem("fluid_ln_wsproxy") || s.defaultWsProxy || "")}">
      <button class="btn ghost" id="lnConnectBtn">Connect only — no channel</button>
      <button class="btn ghost" id="lnOpenBtn">Connect &amp; open channel</button>
      <p class="msg" id="lnChanMsg"></p>
      <p class="tag" style="margin-top:14px">Offline receive (manual): if a peer acts as your holding peer, ask it for blinded paths (the DripBot keeper provides them) and paste them here — Fluid builds your offline-receive offer from them. ${esc(holdWindowCopy(24))}</p>
      <textarea id="lnSisPaths" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" rows="2" placeholder='Blinded paths from your holding peer (JSON list)'></textarea>
      <button class="btn ghost" id="lnSisBtn">Use these paths &amp; show my offline offer</button>
      <p class="tag" style="margin-top:14px">Wake-up relay (self-hosted): a relay URL you run yourself. Holds no keys and no funds.</p>
      <input id="lnRelay" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" placeholder="Relay URL, e.g. https://relay.example.com" value="${esc(relayVal)}">
      <button class="btn ghost" id="lnWakeBtnAdv">Enable wake-up notifications via this relay</button>
      <p class="msg" id="lnWakeMsgAdv"></p>
    </details>
    ${hist.length ? `<h4>Recent payments</h4>${hist.map(h => `<p class="tag">${h.dir === "in" ? "+" : h.dir === "out" ? "−" : "failed "}${h.amountMsat ? lnSats(h.amountMsat) + " · " : ""}<span class="mono">${esc(String(h.paymentHash || "").slice(0, 12))}…</span></p>`).join("")}` : ""}
    <h4>Fallback</h4>
    <p class="tag">Prefer an external Lightning wallet? <button class="btn ghost" id="lnFallbackBtn">Pay via WebLN / LNURL instead</button></p>
    </div>`);
  $("lnNetSel").onchange = () => { localStorage.setItem("fluid_ln_network", $("lnNetSel").value); if (lnSession) { lnBridgeStopResponder(); lnSession.stopLoops(); lnSession = null; } openLightningPanel(); };
  $("lnPayBtn").onclick = lnPayWithNode;
  $("lnInvoiceBtn").onclick = () => lnShowReceive("invoice");
  $("lnOfferBtn").onclick = () => lnShowReceive("offer");
  $("lnSisBtn").onclick = lnSetupOfflineOffer;
  if ($("lnWakeBtn")) $("lnWakeBtn").onclick = () => lnEnableWakeUp(relayDefault);
  $("lnWakeBtnAdv").onclick = () => lnEnableWakeUp(($("lnRelay").value || "").trim());
  $("lnConnectBtn").onclick = lnConnectOnly;
  $("lnOpenBtn").onclick = lnOpenChannel;
  $("lnFallbackBtn").onclick = () => lnFallbackSheet("");
  $("lnAdvanced").addEventListener("toggle", (ev) => { lnAdvancedOpen = ev.target.open; });
  document.querySelectorAll(".lnBuyPreset").forEach((b) => { b.onclick = () => lnBuyRoom(Number(b.dataset.sats)); });
  // The event pump repaints this whole panel; the receive, buy and
  // offline-offer displays are state-driven, so repaint them from
  // their state — a rendered offer must never be wiped blank (F6).
  paintLnReceive();
  paintLnBuy();
  paintLnSis();
  paintLnAddress();
}

// First-receive warning state (owner Q&A, 2026-11-11): the
// "name:sats" pair the sender was last warned about, so the
// warning shows once per payment and the second tap sends.
let lnFirstReceiveWarnedFor = null;

// Canonical channel-opening sentence (owner's simple wording,
// 2026-11-11 refinement): the 2,500-sat requirement with a LIVE
// dollar equivalent, then the 1-sat floor for every later transfer.
// The dollar figure is computed at render time from the app's BTC
// price (btcUsd is the getPrices-fed prices.BTC, injected by the
// caller); when no price is loaded the parenthetical is omitted —
// never a stale hardcoded figure.
function lnChannelOpenSentence(whose, btcUsd) {
  const btc = Number(btcUsd);
  const usd = Number.isFinite(btc) && btc > 0 ? ` (about $${(2500 * btc / 1e8).toFixed(2)})` : "";
  return `Opening a channel on the Lightning Network requires 2,500 sats${usd}. After that, every transfer to ${whose} wallet can be as little as 1 sat.`;
}
function lnFirstReceiveWarning(sats) {
  const fmt = (n) => n.toLocaleString();
  if (sats >= 2502) {
    return `Before you send: if this is their first Lightning receive, this payment opens their channel, and Megalith takes a one-time 2,500 sats out of it for the opening — so ${fmt(sats - 2500)} of your ${fmt(sats)} sats would reach them. If they've received a payment before, the full ${fmt(sats)} sats lands and no fee is taken. ${lnChannelOpenSentence("their", prices.BTC)} Tap Pay again to send.`;
  }
  return `Before you send: if this is their first Lightning receive, this payment opens their channel, and Megalith takes a one-time 2,500 sats out of it for the opening — a payment of ${fmt(sats)} sats is too small to survive that: it either can't go through at all or leaves almost nothing behind. Send around 5,000 sats or more so a meaningful amount lands in that case. If they've received a payment before, the full ${fmt(sats)} sats lands and no fee is taken. ${lnChannelOpenSentence("their", prices.BTC)} Tap Pay again to send anyway, or raise the amount.`;
}

/** The swap sheet's Lightning payer (2026-11-14): pays a
 *  Satora LN-source creation's invoice from the user's own
 *  node. Injected into core's executors (the LDK chunk is
 *  app-side). The invoice is a HOLD invoice — it settles only
 *  when the payout side claims — so this awaits DISPATCH, not
 *  settlement: immediate failures (node unavailable, sending
 *  room short, the node refusing the invoice) throw here,
 *  while an in-flight payment returns and Satora's status
 *  machine becomes the settlement evidence. The amount paid
 *  is the invoice's own — core's creation checker has already
 *  pinned it to the reviewed sats to the msat. */
async function payLnSwapInvoice(invoice) {
  if (!lnSession) await lnEnsureSession("bitcoin");
  if (!lnSession) throw new Error("Your Lightning wallet isn't available right now — open the Lightning panel once, then try the swap again.");
  let parsed = null;
  try { parsed = parseBolt11(invoice); } catch { parsed = null; }
  if (parsed?.amountMsat != null) {
    const spendable = Number(lnSession.balance()?.spendableMsat || 0);
    if (Number(parsed.amountMsat) > spendable)
      throw new Error(`You don't have that much you can send over Lightning right now — your sending room is ${Math.floor(spendable / 1000).toLocaleString()} sats.`);
  }
  const sent = lnSession.payInvoice(invoice, null);
  if (sent && typeof sent.catch === "function") {
    await Promise.race([sent, new Promise((resolve) => setTimeout(resolve, 4500))]);
  }
}
async function lnPayWithNode() {
  const target = $("lnTarget").value.trim();
  const sats = Number($("lnSatsIn").value) || 0;
  const msat = sats > 0 ? BigInt(Math.round(sats * 1000)) : null;
  if (!target) return msg("lnPayMsg", "Paste an invoice, offer, address or Fluid name first.");
  let paidMsat = msat;
  try {
    const kind = classifyLightningTarget(target).kind;
    // Pre-checks with plain answers (completion audit §5.2): a dead
    // connection or an over-room amount should say so up front, not
    // surface as a routing failure after the fact.
    const peers = lnSession.peerStatus();
    if (peers.length && !peers.some((p) => p.state === "connected")) {
      return msg("lnPayMsg", "Your node isn't connected right now — give it a few seconds after opening Fluid, then try again.");
    }
    let checkMsat = msat;
    if (kind === "bolt11") {
      try { const p = parseBolt11(target); if (p.amountMsat != null) checkMsat = BigInt(Math.round(Number(p.amountMsat))); } catch { /* the pay attempt reports a bad invoice */ }
    }
    if (checkMsat != null) {
      const spendable = Number(lnSession.balance().spendableMsat || 0);
      if (Number(checkMsat) > spendable) {
        return msg("lnPayMsg", `You don't have that much you can send — your sending room is ${Math.floor(spendable / 1000).toLocaleString()} sats.`);
      }
    }
    msg("lnPayMsg", "Paying…", true);
    if (kind === "bolt11") {
      const parsed = parseBolt11(target);
      if (parsed.amountMsat != null) paidMsat = BigInt(Math.round(Number(parsed.amountMsat)));
      lnSession.payInvoice(target, parsed.amountMsat != null ? null : msat);
    } else if (kind === "bolt12") {
      lnSession.payOffer(target, msat);
    } else if (kind === "address") {
      // BIP-353 first (an offer in DNS); LNURL-pay as the interop path.
      let offer = null;
      try { offer = (await resolveBip353Address(target)).offer; } catch { offer = null; }
      if (offer) { lnSession.payOffer(offer, msat); }
      else {
        if (!msat) return msg("lnPayMsg", "Enter the sats amount for an address payment.");
        const invoice = await lightningInvoiceForAddress(target, sats);
        lnSession.payInvoice(invoice, null);
      }
    } else if (kind === "fluid-name") {
      // Shape-aware (completion audit §5.6.1): the registry value's
      // SHAPE decides the path — a registered BOLT 12 offer is paid
      // as an offer through this node; a registered address goes
      // through LNURL-pay as before. (An offer-shaped value in the
      // old LNURL-only branch would have broken the payment.)
      const hit = await resolveFluidName(target).catch(() => null);
      const t = hit ? lightningTargetForNameEntry(hit) : null;
      if (!t) return msg("lnPayMsg", "That Fluid name has no Lightning address or node offer in the registry.");
      if (!msat) return msg("lnPayMsg", "Enter the sats amount for a name payment.");
      if (t.kind === "offer") {
        // First-receive honesty (owner Q&A, 2026-11-11): this
        // payment goes to the name's own Fluid node. If that node
        // has never received, the payment opens its first channel
        // through Megalith, whose live opening terms take a flat
        // 2,500 sats out of the payment — and a payment too close
        // to that fee can't land at all in that case. The sender
        // can't see the recipient's channels, so the warning is
        // worded for the case it might be; it shows once per
        // (name, amount) before anything is paid, and a second
        // tap sends. (A hosted address on the name is NOT this
        // case — that path's terms are the host's, below.)
        const warnKey = target.toLowerCase() + ":" + sats;
        if (lnFirstReceiveWarnedFor !== warnKey) {
          lnFirstReceiveWarnedFor = warnKey;
          return msg("lnPayMsg", lnFirstReceiveWarning(sats), true);
        }
        lnSession.payOffer(t.value, msat);
      } else {
        const invoice = await lightningInvoiceForAddress(t.value, sats);
        lnSession.payInvoice(invoice, null);
      }
    } else {
      return msg("lnPayMsg", "That doesn't look like a Lightning invoice, offer, address or Fluid name.");
    }
    showTxSuccess({ verb: "Paid", amount: paidMsat != null ? Number(paidMsat) / 1000 : null, symbol: "sats",
      logoHtml: tokenLogoHtml({ symbol: "BTC" }, "lightning"), to: target, familyName: "Lightning",
      feeText: null, explorerUrl: null, txid: null, pending: true });
  } catch (e) { msg("lnPayMsg", "Payment failed: " + lnErrorText(e)); }
}

// Receive + offline-offer displays live in core-driven state
// (lnReceiveTransition/lnReceiveView) and are REPAINTED from that
// state after every panel repaint — the node's event pump repaints
// the whole panel, and a display held only in the DOM was wiped
// blank (QA F6). Errors go through lnErrorText: the WASM node
// throws plain strings, and reading .message off one used to
// render an empty error paragraph — a silent blank.
let lnReceiveState = { status: "idle" };
let lnReceiveWhich = "invoice";
let lnSisState = { status: "idle" };
function paintLnReceive() {
  const out = $("lnRcvOut"); if (!out) return;
  if (lnJitFlow) { paintLnJitFlow(out); return; }
  if (lnPartialState) { paintLnPartial(out); return; }
  const v = lnReceiveView(lnReceiveState);
  if (v.status === "working") {
    out.innerHTML = `<p class="tag"><span class="spinner"></span> Building your ${lnReceiveWhich === "offer" ? "reusable offer" : "invoice"}…</p>`;
  } else if (v.status === "ready") {
    out.innerHTML = `<img class="qr" id="qrLnRcv"><p class="mono">${esc(v.text)}</p>
      <button class="btn ghost" id="cpLnRcv">Copy</button>
      ${lnReceiveWhich === "offer" ? `<p class="tag">This offer is your shareable Lightning address — anyone can pay it any number of times. (For payments while Fluid is closed, use the offline-receive offer below.)</p>` : ""}`;
    qr("qrLnRcv", v.text);
    $("cpLnRcv").onclick = () => copyText(v.text, $("cpLnRcv"));
  } else if (v.status === "failed") {
    out.innerHTML = `<p class="msg err">${esc(v.message)}</p>
      <button class="btn ghost" id="lnRcvRetry">Try again</button>`;
    $("lnRcvRetry").onclick = () => lnShowReceive(lnReceiveWhich);
  } else out.innerHTML = "";
}
// --- Your Lightning address (owner directive, 2026-11-10) ---
// The panel's Receive section shows <name>@fluidwallet.dpdns.org
// and — truth over looks — calls it live ONLY when the published
// registry entry for the name actually carries this node's BOLT 12
// offer (lnLightningAddressState decides). Publishing rides the
// SAME signed-claim pipeline as the name card (submitNameClaim:
// EIP-191 claim → Nostr kind-30078 → processor → names.json) with
// the node's current offer as lnOffer, preserving any hosted
// address already on the entry. State-driven like the other
// receive displays: the panel's event pump repaints the whole
// panel, so everything renders from the state below (F6 rule).
let lnAddrView = { status: "idle" }; // idle | publishing | published | sent | failed{message}
let lnAddrEntry = undefined; // undefined = registry not read yet this panel session; null = no entry
let lnAddrOffer = undefined; // undefined = not built yet; null = the node couldn't build one
let lnAddrOfferSession = null;
let lnAddrPending = null; // { name, offer } — sent, registry hasn't shown it yet
let lnAddrFetching = false;
function lnAddrOfferNow() {
  if (!lnSession) return null;
  if (lnAddrOfferSession === lnSession && lnAddrOffer) return lnAddrOffer;
  // Only a SUCCESS is cached: a failure (no peer connected yet)
  // must be retried on the next paint, or a user who opens the
  // panel before connecting would never be offered Publish.
  try {
    const offer = lnSession.createOffer(null, "Fluid");
    lnAddrOffer = offer;
    lnAddrOfferSession = lnSession;
    return offer;
  } catch { return null; }
}
// Wait for the node's offer to exist, keeping the automatic peer
// connection topped up while waiting. The node builds its offer
// itself once a peer handshake lands (seconds, normally); the
// success is cached by lnAddrOfferNow, so every surface that asks
// afterwards — the name card's Register step and the Receive
// address block alike — works from the same offer. One wait, one
// source of truth.
async function lnAwaitOffer(timeoutMs = 60000) {
  if (!lnSession) return null;
  lnAutoConnect(lnSession);
  const t0 = Date.now();
  for (;;) {
    const offer = lnAddrOfferNow();
    if (offer) return offer;
    if (Date.now() - t0 >= timeoutMs) return null;
    lnAutoConnect(lnSession);
    await new Promise((r) => setTimeout(r, 1500));
  }
}
// While an address block is on screen with no offer yet, keep
// retrying in the background: the moment the offer lands, the
// block repaints with its Publish button — the user watches it
// arrive instead of hunting for the next step.
let lnAddrPollTimer = null;
function lnAddrEnsurePoll() {
  if (lnAddrPollTimer || !lnSession) return;
  let tries = 0;
  lnAddrPollTimer = setInterval(() => {
    tries++;
    if (!document.querySelector(".lnAddrOut") || !lnSession || tries > 40) {
      clearInterval(lnAddrPollTimer); lnAddrPollTimer = null; return;
    }
    lnAutoConnect(lnSession);
    if (lnAddrOfferNow()) { clearInterval(lnAddrPollTimer); lnAddrPollTimer = null; paintLnAddress(); }
  }, 2500);
}
async function lnAddrRefresh() {
  const name = localStorage.getItem("fluid_name");
  if (!name || lnAddrFetching) return;
  lnAddrFetching = true;
  try {
    const hit = await resolveFluidName(name).catch(() => null);
    lnAddrEntry = hit || null;
  } finally {
    lnAddrFetching = false;
    if (document.querySelector(".lnAddrOut")) paintLnAddress();
  }
}
// The address block lives on TWO surfaces — the Lightning
// panel's Receive section and the Receive sheet the asset view's
// Receive button opens — painted from the ONE state above
// (lnAddrView / lnAddrEntry / the session's cached offer), so the
// two can never disagree. Buttons are classes, bound per
// container; the panel instance also keeps the historical id.
function paintLnAddress() {
  document.querySelectorAll(".lnAddrOut").forEach((out) => paintLnAddressInto(out));
}
function paintLnAddressInto(out) {
  const name = localStorage.getItem("fluid_name");
  if (lnAddrView.status === "publishing") {
    out.innerHTML = `<p class="tag"><span class="spinner"></span> Publishing your Lightning address — signing the update and sending it to the registry…</p>`;
    return;
  }
  if (lnAddrView.status === "failed") {
    out.innerHTML = `<p class="msg err">${esc(lnAddrView.message)}</p>
      <button class="btn ghost lnAddrRetry">Try again</button>`;
    out.querySelector(".lnAddrRetry").onclick = () => { lnAddrView = { status: "idle" }; lnPublishAddress(); };
    return;
  }
  if (!name) {
    out.innerHTML = `<p class="tag"><b>Your Lightning address</b> is built from your Fluid name — like <span class="mono">you@fluidwallet.dpdns.org</span> — and people pay it to send you sats. You don't have a Fluid name yet: claim one first under <b>More tab → “Your Fluid name”</b>, then come back here and publish your address.</p>`;
    return;
  }
  if (lnAddrEntry === undefined) {
    out.innerHTML = `<p class="tag"><span class="spinner"></span> Checking the registry for your Lightning address…</p>`;
    lnAddrRefresh();
    return;
  }
  const current = lnAddrOfferNow();
  const st = lnLightningAddressState({
    name,
    registryOffer: lnAddrEntry ? lnAddrEntry.lnOffer : null,
    currentOffer: current,
    hostedLn: lnAddrEntry ? lnAddrEntry.ln : null,
  });
  const addrHtml = `<p class="tag" style="margin-bottom:2px">Your Lightning address:</p>
    <p class="mono" style="font-size:15px;margin:2px 0"><b>${esc(st.address)}</b></p>`;
  const copyShare = `
    <button class="btn ghost lnAddrCopy">Copy address</button>
    <button class="btn ghost lnAddrShare">Share</button>`;
  const bindCopyShare = () => {
    const cp = out.querySelector(".lnAddrCopy"), sh = out.querySelector(".lnAddrShare");
    if (cp) cp.onclick = () => copyText(st.address, cp);
    if (sh) sh.onclick = async () => {
      if (navigator.share) { try { await navigator.share({ title: "My Fluid Lightning address", text: st.address }); } catch { /* user closed the share sheet */ } }
      else copyText(st.address, sh);
    };
  };
  if (st.state === "live") {
    // Copy truth (2026-11-11): the payability claim is scoped to
    // Fluid — outside wallets cannot resolve a Fluid address until
    // the LNURL bridge ships AND its external proof passes.
    // Restore the unscoped "anyone can pay it" wording then.
    out.innerHTML = `${addrHtml}
      <p class="tag"><b>✓ Live</b> — the registry carries your node's offer under this address, so anyone in Fluid can pay it to send you sats. Payments come to your own node inside this app; Fluid must be open on this device when you're paid.${lnAddrView.status === "published" ? " <b>Published ✓ — just confirmed in the registry.</b>" : ""}</p>
      <p>${copyShare}</p>
      ${lnBridgeBlockHtml()}`;
    bindCopyShare();
    bindLnBridge(out);
    return;
  }
  if (st.state === "update-available") {
    out.innerHTML = `${addrHtml}
      <p class="tag"><b>✓ Live</b> — but your node has a newer offer than the one published under this address. Update it so payments keep coming to this node.</p>
      <p><button class="btn lnAddrPublish">${esc(st.publishLabel)}</button></p>
      <p>${copyShare}</p>
      ${lnBridgeBlockHtml()}`;
    out.querySelector(".lnAddrPublish").onclick = () => lnPublishAddress();
    bindCopyShare();
    bindLnBridge(out);
    return;
  }
  // not-published: the address is shown, but plainly NOT live —
  // never present an address that resolves to nothing as usable.
  // The offer is the node's to build, and building it needs a peer
  // connection — which the app makes itself (lnAutoConnect). The
  // states below are the ONE truth per moment: publish when the
  // offer exists; a start button when the node isn't running; a
  // plain "connecting — it happens on its own" while the offer is
  // on its way, with the background poll armed so the Publish
  // button replaces it the moment the offer lands. No state ever
  // sends the user into Advanced to connect a peer by hand.
  let actionHtml;
  if (current) {
    actionHtml = `<p><button class="btn lnAddrPublish">${esc(st.publishLabel)}</button></p>`;
  } else if (!lnSession) {
    actionHtml = `<p class="tag">Your Lightning node isn't running right now — it builds the offer this address publishes. Start it and the publish button appears here.</p>
    <p><button class="btn ghost lnAddrOpenNode">Start my Fluid node</button></p>`;
  } else {
    actionHtml = `<p class="tag">Your node is connecting to the Lightning network so it can build its offer — that happens on its own and takes a few seconds. The publish button appears here the moment the offer is ready; you don't need to do anything.</p>`;
    lnAddrEnsurePoll();
  }
  out.innerHTML = `${addrHtml}
    <p class="tag"><b>Not live yet</b> — nothing is published under this address, so it can't receive anything yet. Publish it and your node's offer is registered under this address through the same signed claim that published your name.${st.hostedLn ? " (A hosted address is registered to your name; publishing adds your own node's offer alongside it.)" : ""}</p>
    ${lnAddrView.status === "sent" ? `<p class="tag">Your signed update was sent, but the registry doesn't show it yet — claims usually appear within a few minutes.</p>
    <p><button class="btn ghost lnAddrCheck">Check the registry again</button></p>` : ""}
    ${actionHtml}`;
  const pub = out.querySelector(".lnAddrPublish"); if (pub) pub.onclick = () => lnPublishAddress();
  const chk = out.querySelector(".lnAddrCheck"); if (chk) chk.onclick = () => lnAddrCheckAgain();
  const opn = out.querySelector(".lnAddrOpenNode"); if (opn) opn.onclick = () => openLightningPanel();
}
async function lnAddrCheckAgain() {
  if (!lnAddrPending) { lnAddrRefresh(); return; }
  const hit = await resolveFluidName(lnAddrPending.name).catch(() => null);
  if (hit && hit.lnOffer && lnAddrPending.offer
    && String(hit.lnOffer).trim().toLowerCase() === String(lnAddrPending.offer).trim().toLowerCase()) {
    lnAddrEntry = hit;
    lnAddrPending = null;
    lnAddrView = { status: "published" };
  }
  if (document.querySelector(".lnAddrOut")) paintLnAddress();
}
async function lnPublishAddress() {
  const name = localStorage.getItem("fluid_name");
  if (!name || !lnSession) return;
  // The publish button only renders once an offer exists, but the
  // session may have dropped its connection since the paint —
  // give the automatic connection a chance to land the offer
  // before declaring anything, and never point the user at
  // Advanced as the remedy.
  let offer = lnAddrOfferNow();
  if (!offer) offer = await lnAwaitOffer(30000);
  if (!offer) {
    lnAddrView = { status: "failed", message: "Your node couldn't build its offer yet — it's still connecting to the Lightning network. Check your internet connection, give it a few seconds, then try again." };
    paintLnAddress();
    return;
  }
  lnAddrView = { status: "publishing" };
  paintLnAddress();
  try {
    const hit = await resolveFluidName(name).catch(() => null);
    if (hit && hit.evm && wallet && String(hit.evm).toLowerCase() !== String(wallet.address).toLowerCase()) {
      throw new Error("That name is registered to a different wallet — this wallet can't publish a Lightning address for it.");
    }
    lnAddrEntry = hit || null;
    const keepLn = hit && hit.ln ? hit.ln : null;
    const n = await submitNameClaim(name, keepLn, offer);
    if (n === 0) {
      // Held claim: a defined state, NOT a publication — the offer
      // publishes together with the name when the name goes live.
      lnAddrView = { status: "failed", message: "Your node's offer was saved into the claim held on this device — it publishes together with your name when the name goes live. It is not in the registry yet, so the address isn't live." };
      paintLnAddress();
      return;
    }
    // Sent is not published: verify against the registry itself,
    // polling like the creation wait sheet, and say which it is.
    let verified = null;
    for (let i = 0; i < 9 && !verified; i++) {
      await new Promise((r) => setTimeout(r, 8000));
      const check = await resolveFluidName(name).catch(() => null);
      if (check && check.lnOffer && String(check.lnOffer).trim().toLowerCase() === offer.trim().toLowerCase()) verified = check;
    }
    if (verified) {
      lnAddrEntry = verified;
      lnAddrPending = null;
      lnAddrView = { status: "published" };
    } else {
      lnAddrPending = { name, offer };
      lnAddrView = { status: "sent" };
    }
    paintLnAddress();
  } catch (e) {
    lnAddrView = { status: "failed", message: "Couldn't publish your Lightning address: " + lnErrorText(e) };
    paintLnAddress();
  }
}

// --- External payments (LNURL-pay bridge, owner directive 2026-11-11) ---
// Turning this on makes the published address payable from OTHER
// Lightning wallets (Wallet of Satoshi, Blink, Phoenix, ...), not
// just inside Fluid: the wallet registers with the bridge service
// as the invoice-minter for its name (NWC make_invoice only — the
// bridge can ask for invoices, never move funds), then republishes
// its name claim with lnBridge: true; the name-claims processor
// sees the flag and serves the step-1 file other wallets resolve.
// The block is presented as ON only when the registry itself shows
// the flag — the same confirm discipline as the offer publish —
// and payments still land on the user's own node, which must be
// open when they're paid (the responder below is what answers).
let lnBridgeView = { status: "idle" }; // idle | working{label} | sent | failed{message}
let lnBridgeResponder = null;
function lnBridgeBlockHtml() {
  const name = localStorage.getItem("fluid_name");
  if (!name || !wallet) return "";
  if (lnBridgeView.status === "working") {
    return `<p class="tag"><span class="spinner"></span> ${esc(lnBridgeView.label || "Working…")}</p>`;
  }
  const deviceState = loadLnBridgeState(wallet.address);
  const registryOn = !!(lnAddrEntry && lnAddrEntry.lnBridge === true);
  let inner;
  if (registryOn) {
    inner = `<p class="tag"><b>✓ Also payable from other wallets</b> — Wallet of Satoshi, Blink, Phoenix and other Lightning wallets can pay this address too. Payments come to your own node inside this app; Fluid must be open on this device when you're paid.</p>
      <p><button class="btn ghost lnBridgeOff">Turn off external payments</button></p>`;
  } else if (deviceState) {
    inner = `<p class="tag">External payments are registered on this device, but the registry doesn't show them yet — claims usually appear within a few minutes.</p>
      <p><button class="btn ghost lnBridgeOn">Finish turning on external payments</button> <button class="btn ghost lnBridgeOff">Turn off external payments</button></p>`;
  } else {
    inner = `<p class="tag"><b>Also payable from other wallets</b> — turn this on and Wallet of Satoshi, Blink, Phoenix and other Lightning wallets can pay this address too, not just Fluid users. Payments still come to your own node, and Fluid must be open on this device when you're paid — the same as now.</p>
      <p><button class="btn ghost lnBridgeOn">Make this address payable from other wallets</button></p>`;
  }
  if (lnBridgeView.status === "sent") inner += `<p class="tag">Your signed update was sent, but the registry doesn't show it yet — claims usually appear within a few minutes. Reopen this panel to check.</p>`;
  if (lnBridgeView.status === "failed") inner += `<p class="msg err">${esc(lnBridgeView.message)}</p>`;
  return inner;
}
function bindLnBridge(out) {
  const on = out.querySelector(".lnBridgeOn"); if (on) on.onclick = () => lnBridgeEnable();
  const off = out.querySelector(".lnBridgeOff"); if (off) off.onclick = () => lnBridgeDisable();
}
async function lnBridgeEnable() {
  const name = localStorage.getItem("fluid_name");
  if (!name || !wallet) return;
  lnBridgeView = { status: "working", label: "Registering this wallet with the bridge…" };
  paintLnAddress();
  try {
    await registerLnBridge({
      name, evm: wallet.address, phrase: wallet.mnemonic.phrase,
      signMessage: (m) => wallet.signMessage(m),
    });
    lnBridgeView = { status: "working", label: "Registered — publishing the update to the registry…" };
    paintLnAddress();
    const keepLn = lnAddrEntry && lnAddrEntry.ln ? lnAddrEntry.ln : null;
    const n = await submitNameClaim(name, keepLn, lnAddrOfferNow(), true);
    if (n === 0) {
      lnBridgeView = { status: "failed", message: "This device is registered with the bridge, but the signed update couldn't reach the relays, so the registry doesn't show external payments yet — the update is saved on this device. Try again in a moment." };
      paintLnAddress();
      return;
    }
    // Sent is not on: verify against the registry itself, polling
    // like the address publish, and say which it is.
    let verified = null;
    for (let i = 0; i < 9 && !verified; i++) {
      await new Promise((r) => setTimeout(r, 8000));
      const check = await resolveFluidName(name).catch(() => null);
      if (check && check.lnBridge === true) verified = check;
    }
    if (verified) {
      lnAddrEntry = verified;
      lnBridgeView = { status: "idle" };
      lnBridgeSyncResponder();
    } else {
      lnBridgeView = { status: "sent" };
    }
    paintLnAddress();
  } catch (e) {
    lnBridgeView = { status: "failed", message: "Couldn't turn on external payments: " + lnErrorText(e) };
    paintLnAddress();
  }
}
async function lnBridgeDisable() {
  const name = localStorage.getItem("fluid_name");
  if (!name || !wallet) return;
  lnBridgeView = { status: "working", label: "Turning off external payments…" };
  paintLnAddress();
  try {
    // unregisterLnBridge clears this device's state even when the
    // bridge service can't be reached; withdrawing the registry
    // flag below is what removes the step-1 file other wallets
    // resolve, and that is the withdrawal that stops payments.
    try {
      await unregisterLnBridge({ name, evm: wallet.address, signMessage: (m) => wallet.signMessage(m) });
    } catch { /* local state is already cleared; the republish proceeds */ }
    lnBridgeStopResponder();
    const keepLn = lnAddrEntry && lnAddrEntry.ln ? lnAddrEntry.ln : null;
    const n = await submitNameClaim(name, keepLn, lnAddrOfferNow(), false);
    if (n === 0) {
      lnBridgeView = { status: "failed", message: "External payments are off on this device, but the signed update couldn't reach the relays — the registry may still show them on until the update publishes. Try again in a moment." };
      paintLnAddress();
      return;
    }
    let verified = null;
    for (let i = 0; i < 9 && !verified; i++) {
      await new Promise((r) => setTimeout(r, 8000));
      const check = await resolveFluidName(name).catch(() => null);
      if (check && check.lnBridge !== true) verified = check;
    }
    if (verified) {
      lnAddrEntry = verified;
      lnBridgeView = { status: "idle" };
    } else {
      lnBridgeView = { status: "sent" };
    }
    paintLnAddress();
  } catch (e) {
    lnBridgeView = { status: "failed", message: "Couldn't turn off external payments: " + lnErrorText(e) };
    paintLnAddress();
  }
}
// The responder: while the wallet is unlocked, the node is running
// and this device holds a bridge registration, answer the bridge's
// make_invoice requests by minting with the wallet's own node.
function lnBridgeStopResponder() {
  if (lnBridgeResponder) { try { lnBridgeResponder.stop(); } catch { /* already gone */ } lnBridgeResponder = null; }
}
function lnBridgeSyncResponder() {
  lnBridgeStopResponder();
  if (!wallet || !lnSession || lnSession.network !== "bitcoin") return;
  const st = loadLnBridgeState(wallet.address);
  if (!st || !st.clientPub) return;
  try {
    lnBridgeResponder = startLnBridgeResponder({
      phrase: wallet.mnemonic.phrase,
      clientPubHex: st.clientPub,
      mintInvoice: lnBridgeMintInvoice,
    });
  } catch { lnBridgeResponder = null; }
}
async function lnBridgeMintInvoice({ amountMsat, descriptionHashHex }) {
  if (!wallet || !lnSession || lnSession.network !== "bitcoin") throw new Error("This wallet's node is not running.");
  const bal = lnSession.balance();
  const plan = lnReceivePlan({
    receivableMsat: Number(bal.receivableMsat || 0),
    requestedMsat: amountMsat,
    hasLsp: !!lnSession.lsp,
  });
  if (plan.kind === "need-channel") throw new Error("This wallet can't receive yet — it has no channel with room in it.");
  if (plan.kind === "need-amount") throw new Error("An amount is required for this wallet's first receive.");
  if (plan.kind === "invoice") {
    // A partial plan would mint an invoice for more than the
    // channels can receive — refuse honestly; the payer's wallet
    // shows the refusal instead of attempting a broken payment.
    if (plan.partial) throw new Error("That amount is more than this wallet can receive right now.");
    return lnSession.createInvoiceDescHash(amountMsat, descriptionHashHex);
  }
  return lnBridgeMintJitInvoice(amountMsat, descriptionHashHex);
}
async function lnBridgeMintJitInvoice(amountMsat, descriptionHashHex) {
  const lsp = lnSession.lsp;
  try { lnSession.connectPeer(lsp.pubkey, lsp.host, lsp.port); } catch { /* already live or dial in flight */ }
  const rid = lnSession.lsps2RequestParams(lsp.pubkey, lsp.token);
  const ev = await lnWaitEvent("lsps2_params_ready", { match: (e) => e.requestId === rid });
  const menu = (ev.menu || []).map((p, i) => ({ ...p, i, feeMsat: lnLsps2OpeningFeeMsat(amountMsat, p) }))
    .filter((p) => amountMsat >= Number(p.minPaymentSizeMsat || 0) && amountMsat <= Number(p.maxPaymentSizeMsat || Infinity))
    .sort((x, y) => x.feeMsat - y.feeMsat);
  if (!menu.length) throw new Error("The channel provider can't open a channel for that amount.");
  const chosen = menu[0];
  const untilMs = Date.parse(chosen.validUntil) || (Date.now() + 3600000);
  const expirySecs = Math.max(120, Math.min(3600, Math.floor((untilMs - Date.now()) / 1000) - 60));
  const buyRid = lnSession.lsps2SelectParams(rid, chosen.i, amountMsat);
  const ip = await lnWaitEvent("lsps2_invoice_params", { match: (e) => e.requestId === buyRid });
  const invoice = lnSession.createInvoiceJitDescHash(amountMsat, descriptionHashHex, expirySecs, lsp.pubkey, ip.interceptScid, ip.cltvExpiryDelta);
  // The same gate record the Receive sheet keeps (audit §5.4), so
  // a bridge-minted JIT invoice is recognised as ours-to-receive.
  try {
    const parsed = parseBolt11(invoice);
    if (parsed && parsed.paymentHash) lnStoreJitRecord(parsed.paymentHash, ip.interceptScid, chosen.maxPaymentSizeMsat);
  } catch { /* the invoice still stands; the gate just won't special-case it */ }
  return invoice;
}

function paintLnSis() {
  const out = $("lnSisOut"); if (!out) return;
  const v = lnReceiveView(lnSisState);
  if (v.status === "working") {
    out.innerHTML = `<p class="tag"><span class="spinner"></span> Paths set. Building your offline-receive offer — this takes a short exchange with your peer…</p>`;
  } else if (v.status === "ready") {
    out.innerHTML = `<img class="qr" id="qrLnSis"><p class="mono">${esc(v.text)}</p>
      <button class="btn ghost" id="cpLnSis">Copy offline-receive offer</button>
      <p class="tag">${esc(holdWindowCopy(24))}</p>`;
    qr("qrLnSis", v.text);
    $("cpLnSis").onclick = () => copyText(v.text, $("cpLnSis"));
  } else if (v.status === "failed") {
    out.innerHTML = `<p class="msg err">${esc(v.message)}</p>`;
  } else out.innerHTML = "";
}
function lnShowReceive(which) {
  if (!$("lnRcvOut")) return;
  lnReceiveWhich = which;
  lnJitFlow = null;
  lnPartialState = null;
  const sats = Number($("lnRcvSats").value) || 0;
  const desc = $("lnRcvDesc").value.trim() || "Fluid payment";
  const bal = lnSession.balance();
  // P1-15 (completion audit §5.3): the plan decides what may render.
  // At receivable 0 NO invoice or offer is produced anywhere — the
  // node would mint an artifact nobody can pay.
  const plan = lnReceivePlan({
    receivableMsat: Number(bal.receivableMsat || 0),
    requestedMsat: sats > 0 ? Math.round(sats * 1000) : null,
    hasLsp: !!lnSession.lsp,
  });
  if (plan.kind === "need-channel") {
    lnReceiveState = lnReceiveTransition(lnReceiveState, { type: "failure", error: new Error("Your node can't receive yet — it has no channel with room in it. A channel with room is what lets sats arrive.") });
    paintLnReceive();
    return;
  }
  if (plan.kind === "need-amount") {
    lnReceiveState = lnReceiveTransition(lnReceiveState, { type: "failure", error: new Error("Enter an amount for your first receive — the first payment opens your channel, so it has to name the amount.") });
    paintLnReceive();
    return;
  }
  if (plan.kind === "jit") {
    lnStartJitReceive(Math.round(sats * 1000), desc);
    return;
  }
  if (plan.kind === "invoice" && plan.partial) {
    lnPartialState = { requestedMsat: plan.requestedMsat, receivableMsat: plan.receivableMsat };
    paintLnReceive();
    return;
  }
  lnReceiveState = lnReceiveTransition(lnReceiveState, { type: "request" });
  paintLnReceive();
  try {
    const text = which === "invoice"
      ? lnSession.createInvoice(sats > 0 ? Math.round(sats * 1000) : null, desc)
      : lnSession.createOffer(sats > 0 ? Math.round(sats * 1000) : null, desc);
    lnReceiveState = lnReceiveTransition(lnReceiveState, { type: "success", text });
  } catch (e) {
    lnReceiveState = lnReceiveTransition(lnReceiveState, { type: "failure", error: e });
  }
  paintLnReceive();
}

// The receivable-0-with-room-elsewhere state (audit §5.3, verbatim
// numbers): offer the largest invoice the channels CAN receive, or
// the path to more room — never the unpayable full amount.
let lnPartialState = null;
function paintLnPartial(out) {
  const x = Math.floor(lnPartialState.requestedMsat / 1000);
  const y = Math.floor(lnPartialState.receivableMsat / 1000);
  out.innerHTML = `<p class="msg err">This invoice asks for ${x.toLocaleString()} sats, but your channels can only receive ${y.toLocaleString()} sats right now. Whoever pays it can send at most ${y.toLocaleString()}.</p>
    <button class="btn ghost" id="lnPartialBtn">Receive ${y.toLocaleString()} instead</button>
    <button class="btn ghost" id="lnPartialMore">Get more receiving room</button>`;
  $("lnPartialBtn").onclick = () => {
    lnPartialState = null;
    if ($("lnRcvSats")) $("lnRcvSats").value = String(y);
    lnShowReceive("invoice");
  };
  $("lnPartialMore").onclick = () => {
    lnPartialState = null;
    paintLnPanel();
    const el = document.querySelector(".lnBuyPreset");
    if (el) el.scrollIntoView({ block: "center" });
  };
}

// --- LSPS2 just-in-time receive (Phase 1) ---------------------------
// State lives outside the DOM for the same F6 reason as the receive
// display: the event pump repaints the panel and must find the flow
// exactly where it was.
let lnJitFlow = null; // { stage, amountMsat, desc, menu, chosen, feeMsat, error }

function paintLnJitFlow(out) {
  const f = lnJitFlow;
  if (f.stage === "params" || f.stage === "buying") {
    out.innerHTML = `<p class="tag"><span class="spinner"></span> ${f.stage === "params" ? "Asking Megalith for its channel-opening terms…" : "Opening your channel and building the invoice…"}</p>`;
    return;
  }
  if (f.stage === "failed") {
    out.innerHTML = `<p class="msg err">${esc(f.error || "The channel opening failed.")}</p>
      <button class="btn ghost" id="lnJitRetry">Try again</button>`;
    $("lnJitRetry").onclick = () => lnShowReceive("invoice");
    return;
  }
  // stage === "review": the fee disclosure, verbatim shape, BEFORE
  // anything is bought or shown as payable.
  const a = Math.floor(f.amountMsat / 1000);
  const fee = Math.max(1, Math.round(f.feeMsat / 1000));
  const landed = a - fee;
  out.innerHTML = `<p>Your first payment opens your channel. The provider (Megalith) takes ${fee.toLocaleString()} sats of this ${a.toLocaleString()}-sat payment for opening it, so ${landed.toLocaleString()} sats land in your wallet. ${lnChannelOpenSentence("your", prices.BTC)} Keep Fluid open until the payment lands.</p>
    <button class="btn" id="lnJitGo">Show my invoice</button>
    <button class="btn ghost" id="lnJitCancel">Cancel</button>`;
  $("lnJitGo").onclick = () => lnConfirmJitReceive();
  $("lnJitCancel").onclick = () => { lnJitFlow = null; paintLnReceive(); };
}

async function lnStartJitReceive(amountMsat, desc) {
  const lsp = lnSession.lsp;
  lnJitFlow = { stage: "params", amountMsat, desc };
  paintLnReceive();
  try {
    // The LSP peer must be connected for the negotiation; this also
    // records it in the peer book so it reconnects after restarts.
    try { lnSession.connectPeer(lsp.pubkey, lsp.host, lsp.port); } catch { /* already live or dial in flight */ }
    const rid = lnSession.lsps2RequestParams(lsp.pubkey, lsp.token);
    const ev = await lnWaitEvent("lsps2_params_ready", { match: (e) => e.requestId === rid });
    const menu = (ev.menu || []).map((p, i) => ({ ...p, i, feeMsat: lnLsps2OpeningFeeMsat(amountMsat, p) }))
      .filter((p) => amountMsat >= Number(p.minPaymentSizeMsat || 0) && amountMsat <= Number(p.maxPaymentSizeMsat || Infinity))
      .sort((x, y) => x.feeMsat - y.feeMsat);
    if (!menu.length) {
      const all = ev.menu || [];
      const lo = all.length ? Math.ceil(Math.min(...all.map((p) => Number(p.minPaymentSizeMsat || 0))) / 1000) : 0;
      const hi = all.length ? Math.floor(Math.max(...all.map((p) => Number(p.maxPaymentSizeMsat || 0))) / 1000) : 0;
      lnJitFlow = { stage: "failed", amountMsat, desc, error: `Megalith can't open a channel for that amount — its range is ${lo.toLocaleString()} to ${hi.toLocaleString()} sats.` };
      paintLnReceive();
      return;
    }
    lnJitFlow = { stage: "review", amountMsat, desc, menu, chosen: menu[0], feeMsat: menu[0].feeMsat, requestId: rid };
    paintLnReceive();
  } catch (e) {
    lnJitFlow = { stage: "failed", amountMsat, desc, error: lnErrorText(e) };
    paintLnReceive();
  }
}

async function lnConfirmJitReceive() {
  const f = lnJitFlow; if (!f || f.stage !== "review") return;
  const lsp = lnSession.lsp;
  const chosen = f.chosen;
  lnJitFlow = { ...f, stage: "buying" };
  paintLnReceive();
  try {
    // Invoice expiry must end before the negotiated terms do.
    const untilMs = Date.parse(chosen.validUntil) || (Date.now() + 3600000);
    const expirySecs = Math.max(120, Math.min(3600, Math.floor((untilMs - Date.now()) / 1000) - 60));
    const buyRid = lnSession.lsps2SelectParams(f.requestId, chosen.i, f.amountMsat);
    const ip = await lnWaitEvent("lsps2_invoice_params", { match: (e) => e.requestId === buyRid });
    const invoice = lnSession.createInvoiceJit(f.amountMsat, f.desc, expirySecs, lsp.pubkey, ip.interceptScid, ip.cltvExpiryDelta);
    // The Satora gate recognises this invoice as ours-to-receive
    // ONLY through this local record (completion audit §5.4).
    try {
      const parsed = parseBolt11(invoice);
      if (parsed && parsed.paymentHash) lnStoreJitRecord(parsed.paymentHash, ip.interceptScid, chosen.maxPaymentSizeMsat);
    } catch { /* the invoice still renders; the gate just won't special-case it */ }
    lnJitFlow = null;
    lnReceiveState = lnReceiveTransition(lnReceiveState, { type: "success", text: invoice });
    paintLnReceive();
  } catch (e) {
    lnJitFlow = { stage: "failed", amountMsat: f.amountMsat, desc: f.desc, error: lnErrorText(e) };
    paintLnReceive();
  }
}

// JIT gate records (audit §5.4): { paymentHash -> { scid, maxMsat } }
// plus the LSP they belong to. Payment hashes and SCIDs are routing
// data the invoice itself reveals — not secrets — so they live in
// plain localStorage, capped at the last 50.
const LN_JIT_RECORDS_KEY = "fluid_ln_jit_records";
function lnLoadJitRecords() {
  try {
    const j = JSON.parse(localStorage.getItem(LN_JIT_RECORDS_KEY) || "{}");
    return j && typeof j === "object" ? j : {};
  } catch { return {}; }
}
function lnStoreJitRecord(paymentHash, scid, maxPaymentMsat) {
  const all = lnLoadJitRecords();
  all[String(paymentHash).toLowerCase()] = { scid: String(scid), maxPaymentMsat: String(maxPaymentMsat || ""), lsp: lnSession ? lnSession.lsp.pubkey : "" };
  const keys = Object.keys(all);
  for (const k of keys.slice(0, Math.max(0, keys.length - 50))) delete all[k];
  try { localStorage.setItem(LN_JIT_RECORDS_KEY, JSON.stringify(all)); } catch { /* full/blocked storage: gate falls back to today's rule */ }
}
// The gate context for one destination invoice: the records map plus
// THIS invoice's negotiated maximum (the gate wants a scalar).
function lnJitGateContext(parsed) {
  if (!parsed || !parsed.paymentHash || !lnSession || !lnSession.lsp) return null;
  const all = lnLoadJitRecords();
  const rec = all[String(parsed.paymentHash).toLowerCase()];
  if (!rec) return null;
  const interceptScids = {};
  for (const [h, r] of Object.entries(all)) interceptScids[h] = r.scid;
  return { lspPubkey: lnSession.lsp.pubkey, interceptScids, maxPaymentMsat: rec.maxPaymentMsat || "0" };
}

// --- LSPS1 buy receiving room (Phase 1) -----------------------------
let lnBuyState = { status: "idle" };
function paintLnBuy() {
  const out = $("lnBuyOut"); if (!out) return;
  const b = lnBuyState;
  if (b.status === "idle") { out.innerHTML = ""; return; }
  if (b.status === "working") { out.innerHTML = `<p class="tag"><span class="spinner"></span> ${esc(b.note || "Talking to Megalith…")}</p>`; return; }
  if (b.status === "failed") { out.innerHTML = `<p class="msg err">${esc(b.error || "The order failed.")}</p>`; return; }
  if (b.status === "order") {
    const o = b.order;
    const bolt11 = o.payment && o.payment.bolt11 ? o.payment.bolt11 : null;
    const onchain = o.payment && o.payment.onchain ? o.payment.onchain : null;
    const totalSat = bolt11 ? Number(bolt11.orderTotalSat) : onchain ? Number(onchain.orderTotalSat) : 0;
    const feeSat = bolt11 ? Number(bolt11.feeTotalSat) : onchain ? Number(onchain.feeTotalSat) : 0;
    let html = `<p>Order placed: ${Number(o.lspBalanceSat || b.sats).toLocaleString()} sats of receiving room. Total to pay: <b>${totalSat.toLocaleString()} sats</b>${feeSat ? ` (includes a ${feeSat.toLocaleString()} sat provider fee)` : ""}. The channel's sats sit on the provider's side — they are your receiving room, not your balance.</p>`;
    if (bolt11) {
      html += `<p class="mono">${esc(bolt11.invoice)}</p>
        <button class="btn ghost" id="lnBuyCopyInv">Copy payment invoice</button>
        ${lnSession.balance().spendableMsat >= totalSat * 1000 ? `<button class="btn" id="lnBuyPayNode">Pay from my node</button>` : `<p class="tag">Your node's sending room doesn't cover this — pay the invoice from any other Lightning wallet, or pay on-chain below if offered.</p>`}`;
    }
    if (onchain) {
      html += `<p class="tag">Pay on-chain instead: send exactly <b>${Number(onchain.orderTotalSat).toLocaleString()} sats</b> to <span class="mono">${esc(onchain.address)}</span></p>
        <button class="btn ghost" id="lnBuyPayBtc">Pay from my Bitcoin</button>`;
    }
    html += `<p class="msg" id="lnBuyMsg"></p>`;
    out.innerHTML = html;
    if ($("lnBuyCopyInv")) $("lnBuyCopyInv").onclick = () => copyText(bolt11.invoice, $("lnBuyCopyInv"));
    if ($("lnBuyPayNode")) $("lnBuyPayNode").onclick = async () => {
      try {
        lnSession.payInvoice(bolt11.invoice, null);
        msg("lnBuyMsg", "Paid ✓ Watching for your new channel…", true);
        lnWatchBuyOrder();
      } catch (e) { msg("lnBuyMsg", "Payment failed: " + lnErrorText(e)); }
    };
    if ($("lnBuyPayBtc")) $("lnBuyPayBtc").onclick = () => lnBuyPayOnchain(onchain);
    return;
  }
  if (b.status === "funded") {
    out.innerHTML = `<p class="msg">Your channel is open ✓ Your receiving room is updated above.</p>`;
    return;
  }
  out.innerHTML = "";
}

async function lnBuyRoom(sats) {
  const lsp = lnSession.lsp;
  lnBuyState = { status: "working", sats, note: "Asking Megalith what receiving room it can sell…" };
  paintLnBuy();
  try {
    try { lnSession.connectPeer(lsp.pubkey, lsp.host, lsp.port); } catch { /* already live or dial in flight */ }
    const rid = lnSession.lsps1RequestOptions(lsp.pubkey);
    const opts = await lnWaitEvent("lsps1_options", { match: (e) => e.requestId === rid });
    const o = opts.options || {};
    if (sats < Math.ceil(Number(o.minInitialLspBalanceSat || 0)) || sats > Math.floor(Number(o.maxInitialLspBalanceSat || Infinity))) {
      lnBuyState = { status: "failed", error: `Megalith sells receiving room between ${Number(o.minInitialLspBalanceSat || 0).toLocaleString()} and ${Number(o.maxInitialLspBalanceSat || 0).toLocaleString()} sats — ${sats.toLocaleString()} is outside that range.` };
      paintLnBuy();
      return;
    }
    lnBuyState = { status: "working", sats, note: "Placing the order…" };
    paintLnBuy();
    lnSession.lsps1CreateOrder(lsp.pubkey, sats);
    const orderEv = await lnWaitEvent("lsps1_order", { failTypes: ["lsps1_failed"] });
    lnBuyState = { status: "order", sats, order: orderEv };
    paintLnBuy();
    lnWatchBuyOrder();
  } catch (e) {
    lnBuyState = { status: "failed", error: lnErrorText(e) };
    paintLnBuy();
  }
}

// After an order exists (whichever way it gets paid), poll its status
// until the channel is funded, then repaint so the room shows.
let lnBuyWatchTimer = null;
function lnWatchBuyOrder() {
  if (lnBuyWatchTimer || !lnBuyState.order) return;
  const orderId = lnBuyState.order.orderId;
  const lsp = lnSession.lsp;
  let rounds = 0;
  lnBuyWatchTimer = setInterval(async () => {
    rounds++;
    if (rounds > 40 || !$("lnBuyOut") || !lnSession) { clearInterval(lnBuyWatchTimer); lnBuyWatchTimer = null; return; }
    try {
      lnSession.lsps1CheckOrder(lsp.pubkey, orderId);
      const ev = await lnWaitEvent("lsps1_order_status", { timeoutMs: 8000, match: (e) => e.orderId === orderId, failTypes: [] }).catch(() => null);
      if (ev && ev.channelFunded) {
        clearInterval(lnBuyWatchTimer); lnBuyWatchTimer = null;
        lnBuyState = { status: "funded", sats: lnBuyState.sats };
        paintLnPanel();
      }
    } catch { /* next round */ }
  }, 15000);
}

async function lnBuyPayOnchain(onchain) {
  const out = $("lnBuyOut"); if (!out) return;
  try {
    const sats = Number(onchain.orderTotalSat);
    const to = onchain.address;
    const plan = await planBitcoinSend(wallet.mnemonic.phrase, { to, amountBtc: sats / 1e8 });
    if (!plan || !plan.hex) throw new Error("Couldn't build the Bitcoin payment — check your Bitcoin balance covers it plus the network fee.");
    out.innerHTML = `<p class="tag">Pay for your receiving room: send exactly <b>${sats.toLocaleString()} sats</b> to <span class="mono">${esc(to)}</span>. Network fee: ${plan.feeSat} sats.</p>
      <button class="btn" id="lnBuyBtcBtn">Pay ${sats.toLocaleString()} sats + ${plan.feeSat} fee</button>
      <p class="msg" id="lnBuyMsg"></p>`;
    $("lnBuyBtcBtn").onclick = async () => {
      try {
        msg("lnBuyMsg", "Broadcasting the payment…", true);
        const txid = await broadcastBitcoinTx(plan.hex);
        msg("lnBuyMsg", "Bitcoin payment sent ✓ (" + String(txid).slice(0, 16) + "…) Watching for your new channel…", true);
        lnWatchBuyOrder();
      } catch (e) { msg("lnBuyMsg", "Payment failed: " + lnErrorText(e)); }
    };
  } catch (e) { msg("lnBuyMsg", "Bitcoin payment failed: " + lnErrorText(e)); }
}

async function lnSetupOfflineOffer() {
  if (!$("lnSisOut")) return;
  // Validate BEFORE JSON.parse ever sees the text (QA F7): empty or
  // malformed input gets a friendly, specific message — never the
  // raw "Unexpected end of JSON input" SyntaxError text.
  let paths;
  try { paths = parseSisPathsInput($("lnSisPaths").value); }
  catch (e) {
    lnSisState = lnReceiveTransition(lnSisState, { type: "failure", error: e });
    paintLnSis();
    return;
  }
  lnSisState = lnReceiveTransition(lnSisState, { type: "request" });
  paintLnSis();
  try {
    lnSession.setSisPaths(paths);
    const offer = lnSession.asyncReceiveOffer();
    lnSisState = lnReceiveTransition(lnSisState, { type: "success", text: offer });
  } catch (e) {
    lnSisState = lnReceiveTransition(lnSisState, { type: "failure", error: e });
  }
  paintLnSis();
}

async function lnEnableWakeUp(relayUrl) {
  const msgId = relayUrl && lnSession && relayUrl === lnSession.defaultRelayUrl ? "lnWakeMsg" : "lnWakeMsgAdv";
  try {
    const url = String(relayUrl || "").trim();
    if (!url) return msg(msgId, "Enter the relay URL first.");
    localStorage.setItem("fluid_ln_relay", url);
    const chunk = await lnLoadChunk();
    if ("serviceWorker" in navigator) {
      await navigator.serviceWorker.register("sw.js").catch(() => { throw new Error("Service worker registration failed — wake-ups need the hosted build."); });
    }
    const { webhookUrl } = await chunk.subscribeWakeUp({ relayUrl: url, nodeId: lnSession.nodeId });
    msg(msgId, "Wake-ups on ✓ Give this webhook URL to your holding peer: " + webhookUrl, true);
  } catch (e) { msg(msgId, lnErrorText(e)); }
}

// Connect to a peer WITHOUT opening a channel (audit batch 4,
// F3): the name-card explainer sends users here to "connect to a
// peer", and connecting is all an offer needs — no on-chain BTC,
// no 10,000-sat minimum, no channel. Success is reported only
// when the node's own status shows the handshake completed; a
// dial that never handshakes gets the honest timeout answer.
async function lnConnectOnly() {
  const pubkey = $("lnPeerKey").value.trim();
  const host = $("lnPeerHost").value.trim();
  const port = Number($("lnPeerPort").value) || 9735;
  const proxy = $("lnProxy").value.trim();
  localStorage.setItem("fluid_ln_wsproxy", proxy);
  if (!/^[0-9a-fA-F]{66}$/.test(pubkey)) return msg("lnChanMsg", "Peer pubkey must be 66 hex characters.");
  if (!host) return msg("lnChanMsg", "Enter the peer host (a wss:// endpoint, or a host your proxy can reach).");
  try {
    msg("lnChanMsg", "Connecting to peer…", true);
    lnSession.connectPeer(pubkey, host, port);
    const res = await waitForLnPeerConnected(() => lnSession.peerStatus(), pubkey, { timeoutMs: 30000 });
    if (res.connected) {
      msg("lnChanMsg", "Connected ✓ Your node is linked to this peer — no channel was opened and no sats were needed. You can open a channel any time with “Connect & open channel”.", true);
    } else {
      msg("lnChanMsg", "Couldn't finish connecting to this peer — the connection didn't complete in time, so your node isn't linked to it yet. Check the host and port (and the proxy template above if this peer needs one), then try again. The peer is saved in your Connections list, and your node dials it again next time Fluid opens.");
    }
  } catch (e) { msg("lnChanMsg", "Connect failed: " + lnErrorText(e)); }
}

async function lnOpenChannel() {
  const pubkey = $("lnPeerKey").value.trim();
  const host = $("lnPeerHost").value.trim();
  const port = Number($("lnPeerPort").value) || 9735;
  const sats = Number($("lnChanSats").value) || 0;
  const proxy = $("lnProxy").value.trim();
  localStorage.setItem("fluid_ln_wsproxy", proxy);
  if (!/^[0-9a-fA-F]{66}$/.test(pubkey)) return msg("lnChanMsg", "Peer pubkey must be 66 hex characters.");
  if (!host) return msg("lnChanMsg", "Enter the peer host (a wss:// endpoint, or a host your proxy can reach).");
  if (sats < 10000) return msg("lnChanMsg", "Channel size must be at least 10,000 sats.");
  try {
    msg("lnChanMsg", "Connecting to peer… (if this peer needs a proxy, set the template above and re-open the panel so the node restarts with it)", true);
    lnSession.connectPeer(pubkey, host, port);
    // Wait on the node's real connection state, not a fixed
    // sleep: 4 s proved shorter than real connection time in the
    // wild (audit batch 4, F3), and requesting a channel from an
    // unconnected peer only fails inside LDK. A wait that times
    // out fails here, truthfully, with no channel requested.
    const res = await waitForLnPeerConnected(() => lnSession.peerStatus(), pubkey, { timeoutMs: 30000 });
    if (!res.connected) return msg("lnChanMsg", "Open channel failed: your node couldn't finish connecting to this peer in time, so no channel was requested. Check the host and port (and the proxy template above if this peer needs one), then try again.");
    lnSession.openChannel(pubkey, sats, 0);
    msg("lnChanMsg", "Channel requested. The funding step appears below when the node is ready for it.", true);
    lnWatchFunding();
  } catch (e) { msg("lnChanMsg", "Open channel failed: " + lnErrorText(e)); }
}

// Poll for the node's funding request; on mainnet offer the in-app BTC
// funding flow (review the EXACT fee, broadcast the reviewed bytes,
// hand them to the node). On test networks the user pastes a funding
// tx built elsewhere (e.g. from a faucet wallet).
function lnWatchFunding() {
  const started = Date.now();
  const iv = setInterval(async () => {
    if (!$("lnFundOut") || Date.now() - started > 180000) return clearInterval(iv);
    const pending = lnSession.pendingFunding();
    if (!pending.length) return;
    clearInterval(iv);
    const req = pending[0];
    const out = $("lnFundOut"); if (!out) return;
    if (lnSession.network === "bitcoin") {
      try {
        const to = fundingAddressFromScript(req.scriptPubkey, "bitcoin");
        const plan = await planBitcoinSend(wallet.mnemonic.phrase, { to, amountBtc: req.valueSat / 1e8 });
        out.innerHTML = `<p class="tag">Fund the channel: send exactly <b>${Number(req.valueSat).toLocaleString()} sats</b> to the channel's funding address <span class="mono">${esc(to)}</span>. Network fee: ${plan.feeSat} sats.</p>
          <button class="btn" id="lnFundBtn">Fund channel (${Number(req.valueSat).toLocaleString()} sats + ${plan.feeSat} fee)</button>
          <p class="msg" id="lnFundMsg"></p>`;
        $("lnFundBtn").onclick = async () => {
          try {
            msg("lnFundMsg", "Broadcasting the funding transaction…", true);
            await broadcastBitcoinTx(plan.hex);
            lnSession.fundingTxReady(req.userChannelId, plan.hex);
            msg("lnFundMsg", "Funding broadcast ✓ The channel opens once it confirms.", true);
          } catch (e) { msg("lnFundMsg", "Funding failed: " + e.message); }
        };
      } catch (e) {
        out.innerHTML = `<p class="msg err">Could not build the funding payment: ${esc(e.message)}</p>`;
      }
    } else {
      out.innerHTML = `<p class="tag">Fund the channel from any ${esc(lnSession.network)} wallet: pay exactly <b>${Number(req.valueSat).toLocaleString()} sats</b> to the funding script <span class="mono">${esc(req.scriptPubkey)}</span> (address form: <span class="mono">${esc(fundingAddressFromScript(req.scriptPubkey, lnSession.network))}</span>), then paste the raw signed transaction hex:</p>
        <textarea id="lnFundHex" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" rows="2" placeholder="Raw funding transaction hex"></textarea>
        <button class="btn" id="lnFundBtn">Submit funding transaction</button>
        <p class="msg" id="lnFundMsg"></p>`;
      $("lnFundBtn").onclick = () => {
        try {
          lnSession.fundingTxReady(req.userChannelId, $("lnFundHex").value.trim());
          msg("lnFundMsg", "Funding submitted ✓ The channel opens once it confirms.", true);
        } catch (e) { msg("lnFundMsg", "Funding failed: " + e.message); }
      };
    }
  }, 3000);
}

function lnFallbackSheet(note) {
  openSheet(`<h3>${icon("bolt", "ic ic-brand")} Lightning payment (fallback)</h3>
    ${note ? `<p class="tag">${esc(note)}</p>` : ""}
    <p class="tag">Fluid never custodies Lightning funds. Paste an invoice — your own WebLN wallet (e.g. Alby) pays it.</p>
    <textarea id="lnInv" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" data-autofocus rows="3" placeholder="lnbc… invoice — or a Fluid name / Lightning address"></textarea>
    <input id="lnSats" inputmode="numeric" placeholder="Sats (only for name / Lightning address)">
    <div class="stickyfoot"><button class="btn" id="lnPay">Pay</button></div>
    <p class="msg err" id="lnMsg"></p>`);
  $("lnPay").onclick = async () => {
    try {
      let target = $("lnInv").value.trim(), invoice = target;
      if (!target.toLowerCase().startsWith("lnbc")) {
        const sats = Number($("lnSats").value);
        if (!sats || sats <= 0) return msg("lnMsg", "Enter the sats amount for a name / Lightning address.");
        let lnAddr = target;
        if (!target.includes("@")) {
          // Shape-aware like the node's own pay path: an external
          // WebLN wallet pays invoices, so it can only serve the
          // LNURL (address) shape — a name whose Lightning is its
          // own Fluid node offer gets the plain refusal, not a
          // broken LNURL attempt against an lno… string.
          const hit = await resolveFluidName(target).catch(() => null);
          const t = hit ? lightningTargetForNameEntry(hit) : null;
          if (!t) return msg("lnMsg", "That Fluid name has no Lightning address or node offer in the registry.");
          if (t.kind === "offer") return msg("lnMsg", "That name receives through its own Fluid node — this fallback pays invoices through an external wallet and can't pay a node offer. Use Wallet tab → Lightning → Pay with my node instead.");
          lnAddr = t.value;
        }
        msg("lnMsg", "Getting invoice for " + lnAddr + "…", true);
        invoice = await lightningInvoiceForAddress(lnAddr, sats);
      }
      await payLightningInvoice(invoice);
      let paidSats = null;
      try { const p = parseBolt11(invoice); if (p.amountMsat != null) paidSats = Number(p.amountMsat) / 1000; } catch { /* amount unknown — the recap omits it */ }
      showTxSuccess({ verb: "Paid", amount: paidSats, symbol: "sats",
        logoHtml: tokenLogoHtml({ symbol: "BTC" }, "lightning"), to: target, familyName: "Lightning",
        feeText: null, explorerUrl: null, txid: null, pending: false });
    } catch (e) { msg("lnMsg", lnErrorText(e)); }
  };
}

// ---------- BTC exit tab: Lightning -> Arkade -> Bitcoin ----------
// ALWAYS-WARN LAW v2 (owner, 2026-11-09): this tab is the only
// home of the bridge; its static warnings and unticked
// acknowledgements live in index.html, and nothing in this
// section runs until all three are ticked. The route: Satora
// Lightning -> Arkade (V-HTLC, lands in the user's own Arkade
// VTXO), then the Arkade operator's batched offboard to the
// user's Bitcoin address. Core holds the quote math and the
// ≈740-sat honesty gate; the Arkade SDK runs in the lazy
// arkade chunk. No custodial moment anywhere: the swap is
// atomic (pay the invoice or it fails back), the claim reveals
// the preimage into the user's own VTXO, and the exit is the
// operator batching outputs it cannot redirect.
let arkChunk = null, arkChunkPromise = null, arkSession = null, arkBootPromise = null;
let bridgePair = null, bridgeFeesInfo = null, bridgeQuote = null, bridgeBusy = false;
let bridgeForm = { sourceSats: "", btcAddress: "", destCustom: false };
let bridgeExitAll = { addr: "", custom: false };

function arkLoadChunk() {
  if (arkChunk) return Promise.resolve(arkChunk);
  if (arkChunkPromise) return arkChunkPromise;
  arkChunkPromise = (async () => {
    let mod;
    try { mod = await import("./arkade.chunk.js"); }
    catch {
      const err = new Error("The Arkade module isn't included in this build (the single-file build doesn't carry it). Open Fluid from fluidwallet.dpdns.org to use the bridge.");
      err.stage = "asset";
      throw err;
    }
    if (!mod || mod.ARKADE_CHUNK_MARKER !== true) {
      const err = new Error("The Arkade module loaded but doesn't match this build — hard-refresh the page and try again.");
      err.stage = "integrity";
      throw err;
    }
    arkChunk = mod;
    return mod;
  })();
  return arkChunkPromise;
}

function arkEnsureSession() {
  if (arkSession) return Promise.resolve(arkSession);
  if (arkBootPromise) return arkBootPromise;
  arkBootPromise = (async () => {
    const mod = await arkLoadChunk();
    const session = await mod.bootArkade({ phrase: wallet.mnemonic.phrase });
    arkSession = session;
    return session;
  })();
  arkBootPromise.catch(() => { arkBootPromise = null; });
  return arkBootPromise;
}

// Arkade claim + milestone injections at APP scope (2026-12-24 repair):
// these lived inside the swap-sheet closure, so the auto-driver could
// not advance or drive a via-Arkade composition on unlock — two
// WBTC->BTC swaps stranded at step 2 of 3 (USDC on Polygon -> Arkade)
// with no automatic continue. Building the injections boots nothing;
// each hand boots the Arkade session lazily when a leg actually runs.
async function claimSatoraArkadeDestRecord(record) {
  if (!record || !record.vhtlc) return null;
  const session = await arkEnsureSession();
  const mod = await arkLoadChunk();
  const identity = satoraSwapClaimKey(wallet.mnemonic.phrase, record.index);
  const flat = { ...record.vhtlc, vhtlcAddress: record.vhtlc.address };
  const funded = await mod.bridgeVhtlcFundedSats(flat, identity.hashLock).catch(() => 0);
  if (!(funded > 0)) return null;
  const res = await mod.claimBridgeVhtlc({
    secretKeyHex: identity.secretKeyHex, claimPkHex: identity.claimPk,
    preimageHex: identity.secretHex, hashLockHex: identity.hashLock,
    record: flat, destinationAddress: session.address,
  });
  record.claimTxId = res.txId;
  record.claimedSats = Number(res.claimAmount);
  record.claimedAt = Date.now();
  record.updatedAt = Date.now();
  saveSatoraSwapRecord(localStorage, record);
  return { txId: res.txId, claimedSats: Number(res.claimAmount) };
}
// Milestone Arkade injections (cheapest-entry, 2026-11-14):
// core's milestone runner cannot import the lazy Arkade
// chunk, so a via-Arkade composition executes through these
// app-side hands — the same boundary as the direct
// Arkade-source swap's fundVhtlc below. Each one boots the
// session lazily, only when a leg actually runs; building
// this object boots nothing.
function milestoneArkadeInjections() {
  return {
    fundVhtlc: async ({ vhtlc, hashLock, amountSats }) => {
      const mod = await arkLoadChunk();
      const session = await arkEnsureSession();
      return mod.fundArkadeVhtlc({ session, record: { ...vhtlc, vhtlcAddress: vhtlc.address }, hashLock, amountSats });
    },
    arkadeOffboard: async ({ btcAddress, amountSats }) => {
      const session = await arkEnsureSession();
      const info = await session.operatorInfo();
      return session.offboard({ btcAddress, feeInfo: info.fees, amountSats });
    },
    arkadeClaimPayout: async ({ hashes }) => {
      const rec = loadSatoraSwapRecords(localStorage).find(r => r.destKey === "arkade" && r.vhtlc && (hashes || []).includes(r.fundTxHash));
      if (!rec) return null;
      if (rec.claimedAt && Number(rec.claimedSats) > 0) return { claimedSats: Number(rec.claimedSats), txId: rec.claimTxId || null };
      return claimSatoraArkadeDestRecord(rec);
    },
  };
}


function bridgeAcksOk() {
  return ["bridgeAck1", "bridgeAck2", "bridgeAck3"].every((id) => { const el = $(id); return !!el && el.checked; });
}

// The wallet's own native Bitcoin mainnet address — the same one
// the Receive view shows for Bitcoin. BTC-exit destinations
// default to it (owner direction, 2026-11-10): the sats land back
// in the user's own Fluid wallet, and the user moves them on from
// there if they choose; sending to a different wallet is an
// explicit "Change destination" choice, never the starting state.
// Null when the address can't be derived, so the form says so
// plainly instead of pre-filling a blank or a wrong address.
function bridgeOwnBtcAddress() {
  if (!wallet) return null;
  try {
    const a = btcAddr || bitcoinAddress(wallet.mnemonic.phrase);
    return a && isValidBitcoinAddress(a) ? a : null;
  } catch { return null; }
}
for (const id of ["bridgeAck1", "bridgeAck2", "bridgeAck3"]) {
  const el = $(id);
  if (el) el.onchange = () => { bridgeQuote = null; if (wallet) bridgeRefresh().catch(() => {}); };
}

async function bridgeRefresh() {
  if (!wallet || !$("tab-bridge")) return;
  paintBridgeRecords();
  if (bridgeAcksOk()) paintBridgeForm(); else paintBridgeLocked();
  paintBridgeArkade(`<p class="tag" style="margin:0">Loading your Arkade wallet…</p>`);
  try {
    await arkEnsureSession();
    const session = arkSession;
    const [info, pair] = await Promise.all([
      session.operatorInfo().catch(() => null),
      fetchLnArkadePair().catch(() => null),
    ]);
    if (info) bridgeFeesInfo = info;
    if (pair) bridgePair = pair;
    if (!prices.BTC) { try { const p = await getPrices(); if (p && p.BTC) prices.BTC = p.BTC; } catch {} }
    await bridgeSyncRecords();
    paintBridgeRecords();
    await paintBridgeArkadeLive();
    if (bridgeAcksOk()) paintBridgeForm(); else paintBridgeLocked();
  } catch (e) {
    paintBridgeArkadeError(e.message || String(e));
    if (bridgeAcksOk()) paintBridgeForm();
  }
}

function paintBridgeArkadeError(message) {
  paintBridgeArkade(`<p class="msg err" style="margin:0 0 8px">${esc(message)}</p><button class="btn ghost" id="bridgeArkRetry" style="width:auto">Retry</button>`);
  const b = $("bridgeArkRetry");
  if (b) b.onclick = () => bridgeRefresh().catch(() => {});
}

function paintBridgeLocked() {
  const el = $("bridgeMain");
  if (el) el.innerHTML = `<div class="card"><p class="tag" style="margin:0">Tick the three confirmations above and the bridge form opens. Nothing here runs until you do — that's deliberate.</p></div>`;
}

function paintBridgeForm() {
  const el = $("bridgeMain");
  if (!el) return;
  if (!bridgeAcksOk()) { paintBridgeLocked(); return; }
  const pair = bridgePair;
  const pairLine = pair
    ? `Satora's live Lightning → Arkade route terms: ${pair.feePercentage * 100}% + ${pair.networkFeeSats} sat per swap · this route's minimum is ${pair.minSats.toLocaleString()} sats · maximum ${pair.maxSats.toLocaleString()} sats.`
    : "Satora's live pair table couldn't be read just now — quoting is paused until it can be. Nothing is guessed.";
  // Destination: the user's own Fluid Bitcoin address by default
  // (filled in, locked); "Change destination" is the explicit
  // choice that unlocks pasting a different wallet. No derivable
  // own address → nothing is pre-filled and the form says why.
  const own = bridgeOwnBtcAddress();
  if (!bridgeForm.destCustom && own) bridgeForm.btcAddress = own;
  const destHtml = !own
    ? `<label class="fld"><span>Destination Bitcoin address</span><input id="bridgeBtcAddr" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="bc1…" autocapitalize="none" value="${esc(bridgeForm.btcAddress)}"></label>
    <p class="tag" style="margin:0 0 10px">Your own Fluid Bitcoin address isn't available right now, so nothing was filled in for you — paste the destination address yourself, and check it carefully.</p>`
    : !bridgeForm.destCustom
    ? `<label class="fld"><span>Destination Bitcoin address — your Fluid Bitcoin address</span><input id="bridgeBtcAddr" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" readonly value="${esc(own)}"></label>
    <p class="tag" style="margin:0 0 6px">These sats land in your own Fluid Bitcoin wallet. From there you can move them wherever you like.</p>
    <button class="btn ghost" id="bridgeDestChange" style="width:auto;margin:0 0 10px">Change destination</button>`
    : `<label class="fld"><span>Destination Bitcoin address</span><input id="bridgeBtcAddr" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="bc1…" autocapitalize="none" value="${esc(bridgeForm.btcAddress)}"></label>
    <button class="btn ghost" id="bridgeDestOwn" style="width:auto;margin:0 0 10px">Use my Fluid Bitcoin address</button>`;
  el.innerHTML = `<div class="card">
    <p class="t-strong" style="margin:0 0 6px">Cross to Bitcoin mainnet</p>
    <p class="tag" style="margin:0 0 10px">${esc(pairLine)}</p>
    <label class="fld"><span>Amount in sats (from your Lightning balance)</span><input id="bridgeAmount" inputmode="numeric" placeholder="e.g. 2700" value="${esc(bridgeForm.sourceSats)}"></label>
    ${destHtml}
    <p class="msg" id="bridgeMsg"></p>
    <div id="bridgeQuoteBox"></div>
    <button class="btn" id="bridgeQuoteBtn" ${pair ? "" : "disabled"}>Get the exact quote</button>
    <p class="tag" style="margin:10px 0 0">The quote is a real, live Satora creation — unpaid, and it simply expires if you stop here. Fluid refuses the crossing, plainly, if the true costs would push the route above its honesty cap.</p>
  </div>`;
  $("bridgeAmount").oninput = (e) => { bridgeForm.sourceSats = e.target.value; };
  const destInput = $("bridgeBtcAddr");
  if (destInput && !destInput.readOnly) destInput.oninput = (e) => { bridgeForm.btcAddress = e.target.value; };
  const destChange = $("bridgeDestChange");
  if (destChange) destChange.onclick = () => { bridgeForm.destCustom = true; bridgeForm.btcAddress = ""; bridgeQuote = null; paintBridgeForm(); };
  const destOwn = $("bridgeDestOwn");
  if (destOwn) destOwn.onclick = () => { bridgeForm.destCustom = false; bridgeQuote = null; paintBridgeForm(); };
  $("bridgeQuoteBtn").onclick = () => bridgeDoQuote().catch((e) => msg("bridgeMsg", e.message || String(e), false));
  if (bridgeQuote) paintBridgeQuoteReview();
}

async function bridgeDoQuote() {
  if (bridgeBusy) return;
  const sourceSats = Math.floor(Number(bridgeForm.sourceSats));
  const btcAddress = String(bridgeForm.btcAddress || "").trim();
  if (!Number.isFinite(sourceSats) || sourceSats <= 0) throw new Error("Enter the amount in sats.");
  if (!bridgePair) throw new Error("Satora's pair table isn't readable right now — try again in a moment.");
  if (sourceSats < bridgePair.minSats) throw new Error(`This route's minimum is ${bridgePair.minSats} sats — that's Satora's Lightning → Arkade pair floor, not a Fluid minimum.`);
  if (sourceSats > bridgePair.maxSats) throw new Error(`Satora's Lightning → Arkade maximum is ${bridgePair.maxSats.toLocaleString()} sats per swap.`);
  if (!isValidBitcoinAddress(btcAddress)) throw new Error("That doesn't look like a Bitcoin mainnet address — check it and try again.");
  const session = await arkEnsureSession();
  const info = bridgeFeesInfo || await session.operatorInfo().catch(() => null);
  const program = info ? parseArkadeIntentFees(info.fees) : null;
  if (!program) throw new Error("The Arkade operator's current fee program isn't one Fluid recognises — quoting is paused rather than guessed. Nothing was created.");
  bridgeBusy = true;
  msg("bridgeMsg", "Asking Satora for the exact quote…", true);
  try {
    const idx = bridgeCreationIndex(localStorage);
    const identity = satoraSwapClaimKey(wallet.mnemonic.phrase, idx);
    const creation = await createLnArkadeSwap({ identity, sourceSats, targetArkadeAddress: session.address, extraFeesBps: 0 });
    bumpBridgeCreationIndex(localStorage, idx);
    const quote = composeBridgeQuote({ sourceSats, pair: bridgePair, legAQuoteSats: creation.legAFeeSats, offboardProgram: program, btcUsd: prices.BTC || 0 });
    if (!quote) throw new Error("After the quoted fees nothing would arrive — increase the amount.");
    bridgeQuote = { quote, quoteLegAFeeSats: creation.legAFeeSats, sourceSats, btcAddress };
    paintBridgeQuoteReview();
    msg("bridgeMsg", "", true);
  } finally { bridgeBusy = false; }
}

function paintBridgeQuoteReview() {
  const box = $("bridgeQuoteBox");
  if (!box || !bridgeQuote) return;
  const { quote, sourceSats, btcAddress } = bridgeQuote;
  const lines = formatBridgeQuoteLines({ ...quote, sourceSats, btcAddress });
  if (!quote.gate.ok) {
    box.innerHTML = `<div class="subcard" style="margin-top:12px">${lines.map((l) => `<p class="tag" style="margin:0 0 4px">${esc(l)}</p>`).join("")}
      <p class="msg err" style="margin:8px 0 0">Fluid won't run this crossing: the true route cost (${quote.routeCostSats} sats) is above the ${BRIDGE_ROUTE_COST_CAP_SATS}-sat honesty cap for this route. Nothing was paid; the quote creation above simply expires unpaid.</p></div>`;
    return;
  }
  box.innerHTML = `<div class="subcard" style="margin-top:12px">${lines.map((l) => `<p class="tag" style="margin:0 0 4px">${esc(l)}</p>`).join("")}
    <button class="btn" id="bridgeGoBtn" style="margin-top:8px">Create the swap</button>
    <p class="tag" style="margin:8px 0 0">Creating charges nothing. You then review the invoice and pay it from your own Lightning node — paying is the irreversible step.</p></div>`;
  $("bridgeGoBtn").onclick = () => bridgeCreateReal().catch((e) => msg("bridgeMsg", e.message || String(e), false));
}

async function bridgeCreateReal() {
  if (bridgeBusy || !bridgeQuote) return;
  const { quote, quoteLegAFeeSats, sourceSats, btcAddress } = bridgeQuote;
  const session = await arkEnsureSession();
  bridgeBusy = true;
  msg("bridgeMsg", "Creating the real swap…", true);
  try {
    const idx = bridgeCreationIndex(localStorage);
    const identity = satoraSwapClaimKey(wallet.mnemonic.phrase, idx);
    const real = await createLnArkadeSwap({ identity, sourceSats, targetArkadeAddress: session.address, extraFeesBps: quote.fluidFeeBps });
    bumpBridgeCreationIndex(localStorage, idx);
    // Two-pass honesty: the real creation's deduction over the
    // fee-free quote creation must be exactly Fluid's quoted fee
    // (±1 sat of integer rounding) — anything else means the
    // server moved the price between quote and creation.
    const expectedExtra = real.legAFeeSats - quoteLegAFeeSats;
    if (Math.abs(expectedExtra - quote.fluidFeeSats) > 1)
      throw new Error(`Satora priced the real swap differently from its own quote (expected Fluid's fee of ${quote.fluidFeeSats} sats on top, saw ${expectedExtra}). Nothing was paid — the created swap expires unpaid.`);
    // Self-check before any money moves: Fluid recomputes the
    // VHTLC lock address from the swap's own parameters and
    // refuses if it differs from the address Satora will fund.
    const mod = await arkLoadChunk();
    const local = mod.bridgeVhtlc({ record: { ...real, receiverPk: identity.claimPk }, hashLock: identity.hashLock });
    if (local.address !== real.vhtlcAddress)
      throw new Error("Fluid computed a different Arkade lock address than the swap's — nothing was paid, and the created swap expires unpaid. This should never happen; please report it.");
    const record = {
      id: real.id, index: idx, phase: "awaiting-payment",
      sourceSats, targetSats: real.targetSats, legAFeeSats: real.legAFeeSats,
      fluidFeeSats: quote.fluidFeeSats, offboardFeeQuotedSats: quote.offboardFeeSats,
      receiveSats: quote.receiveSats, btcAddress, arkadeAddress: session.address,
      vhtlcAddress: real.vhtlcAddress, senderPk: real.senderPk, serverPk: real.serverPk,
      receiverPk: identity.claimPk, refundLocktime: real.refundLocktime,
      unilateralClaimDelay: real.unilateralClaimDelay, unilateralRefundDelay: real.unilateralRefundDelay,
      unilateralRefundWithoutReceiverDelay: real.unilateralRefundWithoutReceiverDelay,
      invoice: real.invoice, invoiceExpiresAt: real.invoiceExpiresAt || null,
      satoraStatus: real.status || "", createdAt: Date.now(), updatedAt: Date.now(),
    };
    saveBridgeRecord(localStorage, record);
    bridgeQuote = null;
    msg("bridgeMsg", "Swap created. Pay its invoice below to start the crossing.", true);
    paintBridgeForm();
    paintBridgeRecords();
  } finally { bridgeBusy = false; }
}

async function bridgeSyncRecords() {
  if (!wallet) return;
  const records = loadBridgeRecords(localStorage);
  const mod = arkChunk || await arkLoadChunk().catch(() => null);
  for (const r of records) {
    if (["done", "expired", "failed"].includes(r.phase)) continue;
    let changed = false;
    try {
      if (r.phase === "awaiting-payment") {
        const st = await fetchLnArkadeSwapStatus(r.id).catch(() => null);
        if (st && st.status && st.status !== r.satoraStatus) { r.satoraStatus = st.status; changed = true; }
        if (!r.paidAt && r.invoiceExpiresAt && Date.now() > r.invoiceExpiresAt) { r.phase = "expired"; changed = true; }
        else if (r.paidAt) { r.phase = "funding"; changed = true; }
      }
      if (r.phase === "funding" && mod) {
        const identity = satoraSwapClaimKey(wallet.mnemonic.phrase, r.index);
        const funded = await mod.bridgeVhtlcFundedSats(r, identity.hashLock).catch(() => 0);
        if (funded > 0) { r.fundedSats = funded; r.phase = "claimable"; changed = true; }
      }
    } catch {}
    if (changed) { r.updatedAt = Date.now(); saveBridgeRecord(localStorage, r); }
  }
}

function paintBridgeRecords() {
  const el = $("bridgeRecords");
  if (!el || !wallet) return;
  const records = loadBridgeRecords(localStorage);
  if (!records.length) { el.innerHTML = `<p class="tag" style="margin:0">None yet.</p>`; return; }
  el.innerHTML = records.map((r) => {
    const line = bridgeHistoryLine(r);
    let action = "";
    if (r.phase === "awaiting-payment") action = `<button class="btn ghost" data-bridge-pay="${esc(r.id)}">Pay the invoice (${Number(r.sourceSats).toLocaleString()} sats)</button>`;
    else if (r.phase === "claimable") action = `<button class="btn ghost" data-bridge-claim="${esc(r.id)}">Claim ${Number(r.fundedSats || r.targetSats).toLocaleString()} sats into my Arkade wallet</button>`;
    else if (r.phase === "claimed") action = `<button class="btn ghost" data-bridge-exit="${esc(r.id)}">Exit to ${esc(String(r.btcAddress || "").slice(0, 10))}… (review the live fee first)</button>`;
    return `<div class="subcard" style="margin:0 0 8px"><p class="tag" style="margin:0 0 2px">${esc(line)}</p><p class="tag" style="margin:0 0 ${action ? 8 : 0}px">Status: ${esc(bridgePhaseLabel(r))}${r.claimTxId ? ` · claim tx ${esc(String(r.claimTxId).slice(0, 16))}…` : ""}${r.exitTxId ? ` · exit tx ${esc(String(r.exitTxId).slice(0, 16))}…` : ""}</p>${action}</div>`;
  }).join("");
  el.querySelectorAll("[data-bridge-pay]").forEach((b) => b.onclick = () => bridgePay(b.dataset.bridgePay).catch((e) => toast(e.message || String(e))));
  el.querySelectorAll("[data-bridge-claim]").forEach((b) => b.onclick = () => bridgeClaim(b.dataset.bridgeClaim).catch((e) => toast(e.message || String(e))));
  el.querySelectorAll("[data-bridge-exit]").forEach((b) => b.onclick = () => bridgeExit(b.dataset.bridgeExit).catch((e) => toast(e.message || String(e))));
}

async function bridgePay(id) {
  const record = loadBridgeRecords(localStorage).find((r) => r.id === id);
  if (!record || record.phase !== "awaiting-payment") return;
  if (record.invoiceExpiresAt && Date.now() > record.invoiceExpiresAt) throw new Error("That invoice has expired — start a fresh crossing.");
  const session = await lnEnsureSession("bitcoin");
  toast("Paying the swap invoice from your Lightning node…");
  await session.payInvoice(record.invoice, null);
  record.paidAt = Date.now();
  record.phase = "funding";
  record.updatedAt = Date.now();
  saveBridgeRecord(localStorage, record);
  paintBridgeRecords();
  try { await lnWaitEvent("payment_sent", { timeoutMs: 120000, failTypes: ["payment_failed"] }); }
  catch (e) { toast(`Payment problem: ${e.message} — the bridge record below tracks the ground truth.`); }
  await bridgeSyncRecords();
  paintBridgeRecords();
}

async function bridgeClaim(id) {
  const record = loadBridgeRecords(localStorage).find((r) => r.id === id);
  if (!record || record.phase !== "claimable") return;
  const session = await arkEnsureSession();
  const mod = await arkLoadChunk();
  const identity = satoraSwapClaimKey(wallet.mnemonic.phrase, record.index);
  toast("Claiming into your Arkade wallet…");
  const res = await mod.claimBridgeVhtlc({
    secretKeyHex: identity.secretKeyHex, claimPkHex: identity.claimPk,
    preimageHex: identity.secretHex, hashLockHex: identity.hashLock,
    record, destinationAddress: session.address,
  });
  record.phase = "claimed";
  record.claimTxId = res.txId;
  record.claimedSats = Number(res.claimAmount);
  record.updatedAt = Date.now();
  saveBridgeRecord(localStorage, record);
  paintBridgeRecords();
  await paintBridgeArkadeLive();
  toast(`Claimed ${Number(res.claimAmount).toLocaleString()} sats into your Arkade wallet ✓`);
  // The claim just landed sats in Arkade — the auto-exit's
  // credit trigger fires now rather than at the next tick.
  kickArkadeAutoExit(true);
}

async function bridgeExit(id) {
  const record = loadBridgeRecords(localStorage).find((r) => r.id === id);
  if (!record || record.phase !== "claimed") return;
  const session = await arkEnsureSession();
  const info = await session.operatorInfo();
  const program = parseArkadeIntentFees(info.fees);
  if (!program) throw new Error("The Arkade operator's current fee program isn't one Fluid recognises — the exit is paused rather than guessed.");
  const vtxos = await session.vtxos();
  const earliest = vtxos.reduce((m, v) => (v.expirySecs && (!m || v.expirySecs < m) ? v.expirySecs : m), null);
  const fee = arkadeOffboardFeeSats(record.claimedSats, program, { vtxoExpirySecs: earliest, nowSecs: Math.floor(Date.now() / 1000) });
  const net = record.claimedSats - fee;
  if (net <= 0) throw new Error("The exit fee would consume the whole amount — nothing to exit.");
  if (!window.confirm(`Exit ${record.claimedSats.toLocaleString()} sats to ${record.btcAddress}?\n\nArkade exit fee (live): ${fee} sats\nYou receive on Bitcoin mainnet: ≈ ${net.toLocaleString()} sats\n\nOnce submitted to the batch this cannot be recalled.`)) return;
  toast("Submitting the exit to the operator's next batch…");
  const txid = await session.offboard({ btcAddress: record.btcAddress, feeInfo: info.fees, amountSats: record.claimedSats });
  record.phase = "done";
  record.exitTxId = txid;
  record.exitFeeQuotedSats = fee;
  record.updatedAt = Date.now();
  saveBridgeRecord(localStorage, record);
  paintBridgeRecords();
  await paintBridgeArkadeLive();
  toast("Exit submitted ✓ — it lands on-chain with the operator's next batch, then confirms like any Bitcoin transaction.");
}

function paintBridgeArkade(html) {
  const el = $("bridgeArkadeBody");
  if (el) el.innerHTML = html;
}

async function paintBridgeArkadeLive() {
  const el = $("bridgeArkadeBody");
  if (!el) return;
  try {
    const session = await arkEnsureSession();
    const [balance, vtxos] = await Promise.all([session.balanceSats().catch(() => null), session.vtxos().catch(() => [])]);
    if (balance == null) { paintBridgeArkadeError("Your Arkade balance couldn't be read just now. Nothing is guessed."); return; }
    const earliest = vtxos.reduce((m, v) => (v.expirySecs && (!m || v.expirySecs < m) ? v.expirySecs : m), null);
    const soon = earliest && earliest * 1000 - Date.now() < 7 * 24 * 3600 * 1000;
    const rows = vtxos.slice(0, 12).map((v) => `<p class="tag" style="margin:0 0 2px">${Number(v.valueSats).toLocaleString()} sats${v.expirySecs ? ` · expires ${esc(new Date(v.expirySecs * 1000).toLocaleString())}` : ""}</p>`).join("");
    // Auto-exit standing state (owner directive, 2026-12-01):
    // the explainer always stands; a dust verdict for THIS
    // balance and the latest settled attempt render their
    // core sentences — a small balance is never a silent skip.
    const aeRecords = loadArkadeAutoExitRecords(localStorage);
    const aeDust = aeRecords.find((r) => r.state === "dust" && r.amountSats === balance);
    const aeLatest = aeRecords.find((r) => r.state === "done" || r.state === "failed");
    const aeHtml = `<p class="tag" style="margin:6px 0 0">Auto-exit is on: sats that land here move out by themselves while Fluid is unlocked — to your Lightning wallet first, or to Bitcoin mainnet if Lightning can't take them.</p>`
      + (aeDust ? `<p class="tag" style="margin:6px 0 0">${esc(arkadeAutoExitSentence(aeDust))}</p>` : "")
      + (aeLatest ? `<p class="tag" style="margin:6px 0 0">${esc(arkadeAutoExitSentence(aeLatest))}</p>` : "");
    // Same destination rule as the bridge form: the user's own
    // Fluid Bitcoin address by default; another wallet only via
    // the explicit "Change destination" choice.
    const own = bridgeOwnBtcAddress();
    if (!bridgeExitAll.custom && own) bridgeExitAll.addr = own;
    const exitDestHtml = !own
      ? `<label class="fld" style="margin-top:10px"><span>Or exit everything to a Bitcoin address</span><input id="bridgeExitAllAddr" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="bc1…" autocapitalize="none" value="${esc(bridgeExitAll.addr)}"></label>
      <p class="tag" style="margin:6px 0 0">Your own Fluid Bitcoin address isn't available right now, so nothing was filled in for you — paste the destination address yourself, and check it carefully.</p>`
      : !bridgeExitAll.custom
      ? `<label class="fld" style="margin-top:10px"><span>Or exit everything to a Bitcoin address — your Fluid Bitcoin address</span><input id="bridgeExitAllAddr" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" readonly value="${esc(own)}"></label>
      <p class="tag" style="margin:6px 0 0">These sats land in your own Fluid Bitcoin wallet. From there you can move them wherever you like.</p>
      <button class="btn ghost" id="bridgeExitAllChange" style="width:auto;margin-top:8px">Change destination</button>`
      : `<label class="fld" style="margin-top:10px"><span>Or exit everything to a Bitcoin address</span><input id="bridgeExitAllAddr" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="bc1…" autocapitalize="none" value="${esc(bridgeExitAll.addr)}"></label>
      <button class="btn ghost" id="bridgeExitAllOwn" style="width:auto;margin-top:8px">Use my Fluid Bitcoin address</button>`;
    paintBridgeArkade(`
      <p style="margin:0 0 4px"><b>${Number(balance).toLocaleString()} sats</b> in Arkade</p>
      <p class="tag" style="margin:0 0 6px">Your Arkade address: <span class="mono">${esc(session.address)}</span></p>
      ${aeHtml}
      ${rows}
      ${earliest ? `<p class="tag" style="margin:6px 0 0${soon ? ";color:#e5484d" : ""}">Earliest expiry: ${esc(new Date(earliest * 1000).toLocaleString())}${soon ? " — renew or exit soon; past expiry the operator can sweep unspent coins." : ""}</p>` : ""}
      ${balance > 0 ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn ghost" id="bridgeRenewBtn" style="width:auto">Renew my Arkade balance</button></div>
      ${exitDestHtml}
      <p class="msg" id="bridgeArkadeMsg"></p>
      <button class="btn ghost" id="bridgeExitAllBtn">Review the exit</button>` : `<p class="tag" style="margin:6px 0 0">Sats you bridge land here first; from here you exit them to Bitcoin mainnet.</p>`}`);
    if (balance > 0) {
      const exitAllInput = $("bridgeExitAllAddr");
      if (exitAllInput && !exitAllInput.readOnly) exitAllInput.oninput = (e) => { bridgeExitAll.addr = e.target.value; };
      const exitAllChange = $("bridgeExitAllChange");
      if (exitAllChange) exitAllChange.onclick = () => { bridgeExitAll.custom = true; bridgeExitAll.addr = ""; paintBridgeArkadeLive().catch(() => {}); };
      const exitAllOwn = $("bridgeExitAllOwn");
      if (exitAllOwn) exitAllOwn.onclick = () => { bridgeExitAll.custom = false; paintBridgeArkadeLive().catch(() => {}); };
      $("bridgeRenewBtn").onclick = async () => {
        try {
          toast("Renewing your Arkade balance…");
          await session.renew();
          toast("Renewed ✓ — your VTXOs carry a fresh expiry.");
          await paintBridgeArkadeLive();
        } catch (e) { msg("bridgeArkadeMsg", e.message || String(e), false); }
      };
      $("bridgeExitAllBtn").onclick = async () => {
        try {
          const addr = String($("bridgeExitAllAddr").value || "").trim();
          if (!isValidBitcoinAddress(addr)) throw new Error("Enter a valid Bitcoin mainnet address.");
          const info = await session.operatorInfo();
          const program = parseArkadeIntentFees(info.fees);
          if (!program) throw new Error("The Arkade operator's current fee program isn't one Fluid recognises — the exit is paused rather than guessed.");
          const fee = arkadeOffboardFeeSats(balance, program, { vtxoExpirySecs: earliest, nowSecs: Math.floor(Date.now() / 1000) });
          const net = balance - fee;
          if (net <= 0) throw new Error("The exit fee would consume the whole balance.");
          if (!window.confirm(`Exit your whole Arkade balance (${Number(balance).toLocaleString()} sats) to ${addr}?\n\nArkade exit fee (live): ${fee} sats\nYou receive on Bitcoin mainnet: ≈ ${net.toLocaleString()} sats\n\nOnce submitted to the batch this cannot be recalled.`)) return;
          await session.offboard({ btcAddress: addr, feeInfo: info.fees });
          toast("Exit submitted ✓ — it lands on-chain with the operator's next batch.");
          await paintBridgeArkadeLive();
        } catch (e) { msg("bridgeArkadeMsg", e.message || String(e), false); }
      };
    }
  } catch (e) {
    paintBridgeArkadeError(e.message || String(e));
  }
}

// ---------- Arkade auto-exit (owner directive, 2026-12-01) ----------
// Sats that land in Arkade move out by themselves while the
// wallet is unlocked — Lightning first, Bitcoin mainnet as
// the fallback — with no tap and no confirm: the confirm
// model belongs to the manual bridge above; this is the
// owner's standing instruction, and every move it makes is
// written to Activity with its amount, destination and
// reason. The engine (records, reconciliation, dust) lives
// in wallet-core's runArkadeAutoExit; this section is only
// the live hands it injects, on the same lazy-chunk boundary
// as every other Arkade execution. Triggers: entering the
// app (refreshGate), a 60-second tick while unlocked (the
// credit detector — a balance that grew gets its exit), and
// a bridge claim landing sats in Arkade. A lock stops it
// cold: lockWallet nulls the wallet and the Arkade session,
// the tick checks `wallet` before running, and the lock
// epoch is re-checked by the engine before every signing
// step — the exit resumes on the next unlock's run.
let arkAutoExitTimer = null, arkAutoExitBusy = false, arkAutoExitLastRun = 0;
function startArkadeAutoExit() {
  if (!arkAutoExitTimer) arkAutoExitTimer = setInterval(() => { if (wallet) kickArkadeAutoExit(); }, 60000);
  kickArkadeAutoExit();
}
async function kickArkadeAutoExit(force = false) {
  if (!wallet || arkAutoExitBusy) return;
  if (!force && Date.now() - arkAutoExitLastRun < 30000) return;
  // Cross-tab lease (2026-12-03): the auto-exit signs
  // unattended — only the lease holder runs it. A tab
  // without the lease stands by; the holding tab's next run
  // carries the exit.
  if (!canSignMoney().ok) return;
  arkAutoExitBusy = true;
  const epoch = lockEpoch;
  let aeBtcAddress = null; // the address quoteBitcoin was last asked to quote for — executeBitcoin's route carries no destination field
  try {
    const res = await runArkadeAutoExit({
      storage: localStorage,
      balanceSats: async () => {
        const session = await arkEnsureSession();
        return session.balanceSats();
      },
      btcAddress: bridgeOwnBtcAddress(),
      quoteLightning: async (amountSats) => {
        // The quote doesn't depend on the destination string
        // (the creation binds it), so quote first, then mint
        // the destination invoice on the user's OWN node for
        // exactly the quote's net — the creation's checker
        // then reconciles the server's lock amount against
        // the reviewed balance before a single VTXO moves.
        // A throw here is a refusal the engine classifies
        // itself (pair-limit refusals included).
        const route = await getSatoraArkadeSourceRoute({
          fromChainKey: "arkade", toChainKey: "lightning", fromTokenAddress: "btc", toTokenAddress: "btc",
          fromAmount: String(amountSats), toAddress: "",
        });
        if (!route) return { refusal: { kind: "unavailable", message: "Satora offered no Arkade -> Lightning route." } };
        const netSats = Math.floor(Number(route.satora?.netTargetRaw) || 0);
        if (!(netSats > 0)) return { refusal: { kind: "unavailable", message: "The Lightning route's quote carried no payable amount." } };
        let invoice = null;
        try {
          if (!lnSession) await lnEnsureSession("bitcoin");
          if (!lnSession) throw new Error("the Lightning node isn't running");
          invoice = lnSession.createInvoice(netSats * 1000, "Fluid: Arkade auto-exit");
        } catch (e) {
          return { refusal: { kind: "unavailable", message: "Your Lightning wallet couldn't take an invoice right now (" + (e?.message || String(e)) + ")." } };
        }
        if (!invoice || typeof invoice !== "string")
          return { refusal: { kind: "unavailable", message: "Your Lightning wallet couldn't take an invoice right now." } };
        return { route: { ...route, satora: { ...route.satora, destInput: invoice } }, invoice, dest: "Lightning" };
      },
      executeLightning: async (route) => {
        const beforeIds = new Set(loadSatoraSwapRecords(localStorage).map((r) => r.id));
        const mod = await arkLoadChunk();
        const session = await arkEnsureSession();
        const txids = await executeSatoraArkadeSourceRoute({
          phrase: wallet.mnemonic.phrase, route, storage: localStorage,
          fundVhtlc: ({ vhtlc, hashLock, amountSats }) => mod.fundArkadeVhtlc({
            session, record: { ...vhtlc, vhtlcAddress: vhtlc.address }, hashLock, amountSats,
          }),
        });
        const created = loadSatoraSwapRecords(localStorage).find((r) => !beforeIds.has(r.id));
        return { txids, swapId: created?.id || null };
      },
      quoteBitcoin: async (amountSats, btcAddress) => {
        aeBtcAddress = btcAddress;
        return getArkadeOffboardRoute({
          fromChainKey: "arkade", toChainKey: "bitcoin", fromTokenAddress: "btc", toTokenAddress: "btc",
          fromAmount: String(amountSats), toAddress: btcAddress,
        });
      },
      executeBitcoin: async (route) => executeArkadeOffboardRoute({
        route, btcAddress: aeBtcAddress, amountSats: route.fromAmount,
        offboard: milestoneArkadeInjections().arkadeOffboard,
      }),
      shouldStop: () => lockEpoch !== epoch || !wallet,
      tabId: TAB_ID,
    });
    arkAutoExitLastRun = Date.now();
    if (res && res.record && (res.action === "exited" || res.action === "failed")) {
      writeArkadeAutoExitHistory(res.record);
      if ($("tab-bridge") && !$("tab-bridge").classList.contains("hidden")) paintBridgeArkadeLive().catch(() => {});
    }
  } catch { /* the auto-exit never breaks the wallet: a failed pass is retried by the next trigger */ }
  finally { arkAutoExitBusy = false; }
}
/** The Activity entry for an auto-exit, written when an
 *  attempt settles (moved or failed), keyed by the record
 *  id; renderHistory refreshes its state from the record
 *  store and synthesises entries for records whose write
 *  was interrupted, so Activity and the store can't drift. */
function writeArkadeAutoExitHistory(record) {
  try {
    const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    if (h.some((x) => x && x.msId === record.id)) return;
    h.unshift({
      msId: record.id, msKind: "arkade-auto-exit", msState: record.state,
      hash: (record.txids && record.txids[0]) || record.id,
      amount: record.amountSats != null ? String(record.amountSats / 1e8) : null, symbol: "BTC",
      to: record.dest || "", aeRoute: record.route, aeAmountSats: record.amountSats,
      aeFailure: record.failure || null, aeReason: record.reason || null,
      at: record.createdAt || Date.now(),
    });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
    markActivityDot();
  } catch { /* history is a record, never a blocker */ }
}

// ---------- WalletConnect ----------
// Fluid as a wallet for OTHER apps: paste a wc: URI, review the
// session proposal, and every later signing request comes back here
// as a human-readable intent (core's decodeWcRequest — F-01: the
// payload is inspected, never just the envelope). Transport is the
// lazy walletconnect.chunk.js (Reown WalletKit); every decision and
// signature happens here + wallet-core, with the unlocked vault's
// key. While Fluid is locked, requests are refused to the dApp —
// the keys only exist in memory while unlocked.
let wcChunk = null, wcClient = null;
// True while a WC proposal/request review sheet is on screen —
// wcDrainPending never paints over one. Cleared when the item
// resolves (approve / reject / refusal dismissed).
let wcReviewActive = false;
// The running QR scanner's stop() (qrscan chunk) + a generation
// counter so a scan started before the sheet moved on can never
// resurrect the camera afterwards.
let wcScanStop = null, wcScanChunk = null, wcScanGen = 0;
function wcStopActiveScan() {
  wcScanGen++;
  const s = wcScanStop; wcScanStop = null;
  if (s) { try { s(); } catch { /* stopping is best-effort */ } }
}

/** After a proposal/request resolves, present the FIRST item that
 *  is still pending (proposals first) through the same review
 *  sheets — one per drain, never over a sheet already showing a
 *  WC review, and never the item that just resolved. Defensive:
 *  any failure here is silent; live events still arrive. */
function wcDrainPending(skip) {
  try {
    if (!wcClient) return;
    if (wcReviewActive) {
      // Only a WC sheet actually on screen blocks the drain — a
      // flag left behind by a sheet the user closed by hand must
      // not wedge pending replay forever.
      const root = $("sheetRoot");
      const showing = !!(root && !root.classList.contains("hidden") && ($("wcProposal") || $("wcRequest") || $("wcRefusal")));
      if (showing) return;
      wcReviewActive = false;
    }
    const skipProp = skip && skip.proposalId != null ? String(skip.proposalId) : null;
    const skipReq = skip && skip.topic != null && skip.id != null ? String(skip.topic) + ":" + String(skip.id) : null;
    for (const p of Object.values(wcClient.pendingProposals() || {})) {
      if (skipProp != null && String(p.id) === skipProp) continue;
      wcOnProposal(p);
      return;
    }
    for (const r of Object.values(wcClient.pendingRequests() || {})) {
      if (skipReq != null && String(r.topic) + ":" + String(r.id) === skipReq) continue;
      wcOnRequest(r).catch(() => {});
      return;
    }
  } catch { /* pending replay is a courtesy — never break the flow */ }
}

$("wcBtn").onclick = () => openWcPanel();

async function wcBoot() {
  if (wcClient) return wcClient;
  if (!wcChunk) wcChunk = await import("./walletconnect.chunk.js");
  wcClient = await wcChunk.bootWalletConnect({
    projectId: WALLETCONNECT_PROJECT_ID,
    metadata: {
      name: "Fluid",
      description: "Fluid — every chain, one wallet. Non-custodial, open source.",
      url: "https://www.fluidwallet.dpdns.org",
      icons: ["https://www.fluidwallet.dpdns.org/og-image.png"],
    },
    onProposal: (p) => wcOnProposal(p),
    onRequest: (ev) => { wcOnRequest(ev).catch(() => {}); },
    onSessionDelete: () => { toast("An app disconnected from Fluid"); if ($("wcSessions")) paintWcSessions(); },
    onAuthenticate: (auth) => {
      wcClient.rejectAuthenticate(auth.id).catch(() => {});
      toast("An app asked for one-tap sign-in, which Fluid doesn't support yet — rejected");
    },
  });
  // Replay anything that arrived while the panel was closed — same
  // review sheets as live items, never silently answered.
  for (const p of Object.values(wcClient.pendingProposals() || {})) wcOnProposal(p);
  for (const r of Object.values(wcClient.pendingRequests() || {})) wcOnRequest(r).catch(() => {});
  return wcClient;
}

async function openWcPanel() {
  if (!walletConnectConfigured()) {
    openSheet(`<h3>${icon("layers", "ic ic-brand")} WalletConnect</h3>
      <p class="tag">WalletConnect isn't configured in this build yet — it needs a Reown project ID, and none is set. Nothing is broken: every other part of Fluid works as normal, and this panel will light up as soon as the ID is added.</p>`);
    return;
  }
  openSheet(`<h3>${icon("layers", "ic ic-brand")} WalletConnect</h3>
    <p class="tag">Starting WalletConnect… the first open downloads its code (once); after that it loads from your device.</p>`);
  try {
    await wcBoot();
    paintWcPanel();
  } catch (e) {
    openSheet(`<h3>${icon("layers", "ic ic-brand")} WalletConnect</h3>
      <p class="tag">WalletConnect isn't available in this build (${esc((e && e.message) || e)}). The single-file build can't load it — open Fluid at <b>fluidwallet.dpdns.org</b> to connect to dApps.</p>`);
  }
}

function paintWcPanel(prefillUri) {
  wcStopActiveScan();
  openSheet(`<div id="wcPanel"><h3>${icon("layers", "ic ic-brand")} WalletConnect</h3>
    <p class="tag">Connect Fluid to an app: open the app, choose WalletConnect, and scan its QR code with Fluid — or paste its pairing code below. You'll review the connection before anything is shared.</p>
    <div class="stickyfoot"><button class="btn" id="wcScanBtn">Scan QR code</button></div>
    <textarea id="wcUri" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus rows="3" placeholder="wc:… pairing code from the app" autocapitalize="none"></textarea>
    <div class="stickyfoot"><button class="btn" id="wcConnectBtn">Connect</button></div>
    <p class="msg err" id="wcMsg"></p>
    <h4>Connected apps</h4>
    <div id="wcSessions"></div>
    </div>`);
  if (prefillUri) $("wcUri").value = prefillUri;
  $("wcScanBtn").onclick = () => { wcStartScan().catch(() => {}); };
  $("wcConnectBtn").onclick = wcConnect;
  paintWcSessions();
}

/** QR pairing: swap the panel for a live camera view (qrscan
 *  chunk, loaded lazily like the WalletConnect chunk). A decoded
 *  WalletConnect URI goes straight into the normal paste flow; a
 *  decoded non-WC code is named as such and scanning continues.
 *  Cancel, a sheet close/replace (via sheetCloseHook), a paste
 *  panel repaint, and a successful decode all stop the camera. */
async function wcStartScan() {
  wcStopActiveScan();
  const gen = wcScanGen;
  openSheet(`<div id="wcScan"><h3>${icon("layers", "ic ic-brand")} Scan QR code</h3>
    <p class="tag">Point Fluid at the app's WalletConnect QR code.</p>
    <video id="wcScanVideo" autoplay playsinline muted style="width:100%;border-radius:12px;background:#000"></video>
    <p class="msg" id="wcScanMsg">Starting the camera…</p>
    <div class="stickyfoot"><button class="btn danger" id="wcScanCancel">Cancel</button>
    <button class="btn" id="wcScanBack" style="display:none">Back</button></div>
    </div>`);
  sheetCloseHook = () => { wcStopActiveScan(); };
  const back = () => { wcStopActiveScan(); sheetCloseHook = null; paintWcPanel(); };
  $("wcScanCancel").onclick = back;
  $("wcScanBack").onclick = back;
  const scanFailed = (text) => {
    if (gen !== wcScanGen) return;
    const m = $("wcScanMsg"); if (m) m.textContent = text;
    const b = $("wcScanBack"); if (b) b.style.display = "";
  };
  if (!wcScanChunk) {
    try { wcScanChunk = await import("./qrscan.chunk.js"); }
    catch {
      scanFailed("Scanning needs the hosted build of Fluid — this build couldn't load the scanner. You can paste the pairing code instead.");
      return;
    }
  }
  if (gen !== wcScanGen || !$("wcScanVideo")) return;
  const m0 = $("wcScanMsg"); if (m0) m0.textContent = "Looking for a QR code…";
  await wcRunScanner(gen, scanFailed);
}

async function wcRunScanner(gen, scanFailed) {
  if (!wcScanChunk || gen !== wcScanGen || !$("wcScanVideo")) return;
  let stop = null;
  try {
    stop = await wcScanChunk.startQrScan($("wcScanVideo"), {
      onCode: (text) => {
        wcScanStop = null;
        if (parseWcUri(text)) {
          sheetCloseHook = null;
          paintWcPanel(text);
          wcConnect();
        } else {
          const m = $("wcScanMsg");
          if (m) m.textContent = "That QR code isn't a WalletConnect pairing code.";
          // Keep scanning: restart the loop for the next code.
          wcRunScanner(gen, scanFailed).catch(() => {});
        }
      },
      onFail: (message) => { wcScanStop = null; scanFailed(message); },
    });
  } catch (e) {
    scanFailed("Scanning couldn't start (" + ((e && e.message) || e) + ") — paste the pairing code instead.");
    return;
  }
  if (gen !== wcScanGen) { if (stop) { try { stop(); } catch { /* already stopped */ } } return; }
  wcScanStop = stop;
}

/** Deep-link pairing: fluidwallet.dpdns.org/#wc=<url-encoded wc: URI>
 *  opens Fluid straight at the WalletConnect panel with the pairing
 *  already started — an agent holding the user's session (Lille
 *  first, Sign Where You Stand) hands over the link instead of
 *  making the user copy a code by hand. The fragment is consumed
 *  once per arrival and only while the wallet is unlocked: a locked
 *  wallet keeps the fragment untouched until the unlock paints the
 *  app, and an invalid fragment is ignored in place. */
let wcDeepLinkBusy = false;
async function consumeWcDeepLink() {
  if (!wallet || wcDeepLinkBusy) return;
  const m = /^#wc=(.+)$/.exec(location.hash || "");
  if (!m) return;
  let uri = "";
  try { uri = decodeURIComponent(m[1]); } catch { return; }
  if (!parseWcUri(uri)) return;
  history.replaceState(null, "", location.pathname + location.search);
  wcDeepLinkBusy = true;
  try {
    if (!walletConnectConfigured()) return;
    openSheet(`<h3>${icon("layers", "ic ic-brand")} WalletConnect</h3>
      <p class="tag">Starting WalletConnect… the first open downloads its code (once); after that it loads from your device.</p>`);
    await wcBoot();
    paintWcPanel(uri);
    wcConnect();
  } catch (e) {
    openSheet(`<h3>${icon("layers", "ic ic-brand")} WalletConnect</h3>
      <p class="tag">WalletConnect isn't available in this build (${esc((e && e.message) || e)}). The single-file build can't load it — open Fluid at <b>fluidwallet.dpdns.org</b> to connect to dApps.</p>`);
  } finally { wcDeepLinkBusy = false; }
}
window.addEventListener("hashchange", () => { consumeWcDeepLink(); });

async function wcConnect() {
  const uri = $("wcUri").value.trim();
  if (!parseWcUri(uri)) return msg("wcMsg", "That doesn't look like a WalletConnect pairing code — it should start with wc: and come fresh from the app's WalletConnect screen.");
  const btn = $("wcConnectBtn"); btn.disabled = true;
  try {
    msg("wcMsg", "Pairing — waiting for the app's connection request…", true);
    await wcClient.pair(uri);
    msg("wcMsg", "Paired. The app's connection request appears here for your review.", true);
  } catch (e) {
    msg("wcMsg", "Pairing failed: " + ((e && e.message) || e) + " — pairing codes expire fast; copy a fresh one and try again.");
  } finally { btn.disabled = false; }
}

function paintWcSessions() {
  const host = $("wcSessions");
  if (!host || !wcClient) return;
  const sessions = Object.values(wcClient.sessions() || {});
  if (!sessions.length) {
    host.innerHTML = `<p class="tag">No apps connected. Connections you approve will appear here, and you can disconnect them any time.</p>`;
    return;
  }
  host.innerHTML = sessions.map(s => {
    const sum = wcSessionSummary(s);
    const chainNames = sum.chainIds.map(id => { const k = evmNetworkKeyForChainId(id); return k ? NETWORKS[k].name : `Chain ${id}`; });
    return `<div class="hist" style="display:flex;justify-content:space-between;align-items:center;gap:8px">
      <span><b>${esc(sum.name || "Unnamed app")}</b>${sum.url ? `<br><small class="mono">${esc(sum.url)}</small>` : ""}<br><small style="color:var(--dim)">${esc(chainNames.join(", ") || "No chains")}</small>${sum.methods && sum.methods.length ? `<br><small class="mono" style="color:var(--dim)">${esc(sum.methods.join(", "))}</small>` : ""}${sum.expiry ? `<br><small style="color:var(--dim)">Expires ${esc(new Date(sum.expiry * 1000).toLocaleDateString())}</small>` : ""}</span>
      <button class="btn ghost" data-wc-disconnect="${esc(sum.topic)}" style="width:auto;padding:6px 12px;flex:none">Disconnect</button>
    </div>`;
  }).join("");
  host.querySelectorAll("[data-wc-disconnect]").forEach(b => b.onclick = async () => {
    b.disabled = true;
    try { await wcClient.disconnect(b.dataset.wcDisconnect); toast("Disconnected"); }
    catch (e) { toast("Disconnect failed: " + ((e && e.message) || e)); }
    paintWcSessions();
  });
}

function wcOnProposal(proposal) {
  wcReviewActive = true;
  const d = describeWcProposal(proposal);
  // The ACTUAL grant (planWcNamespaces) is what approval would
  // hand over — trimmed to what Fluid supports — so the sheet
  // lists that, not the app's raw ask. When planning throws
  // (the refusal case), fall back to the raw describe rendering.
  let wcPlan = null;
  try { wcPlan = planWcNamespaces(proposal); } catch { wcPlan = null; }
  const planChainsHtml = wcPlan ? (wcPlan.chains.length ? wcPlan.chains.map(id => { const k = evmNetworkKeyForChainId(id); return `<p class="tag">${esc(k ? NETWORKS[k].name : `Chain ${id}`)} <span class="mono">(chain ${id})</span></p>`; }).join("") : `<p class="tag">All Fluid EVM chains</p>`) : null;
  const planMethodsHtml = wcPlan ? (wcPlan.methods.length ? wcPlan.methods.map(m => `<p class="tag mono">${esc(m)}</p>`).join("") : `<p class="tag">View your address</p>`) : null;
  const iconHtml = d.icon ? `<img src="${esc(d.icon)}" alt="" width="44" height="44" style="border-radius:10px;vertical-align:middle;margin-right:10px" referrerpolicy="no-referrer">` : "";
  openSheet(`<div id="wcProposal"><h3>${icon("layers", "ic ic-brand")} Connection request</h3>
    <p>${iconHtml}<b style="font-size:17px">${esc(d.name || "Unnamed app")}</b></p>
    ${d.url ? `<p class="tag mono">${esc(d.url)}</p>` : ""}
    ${d.description ? `<p class="tag">${esc(d.description)}</p>` : ""}
    <p class="tag">This app is asking to connect to your Fluid wallet. If you approve, it can see your EVM address and ask you to sign messages and transactions — every request still comes back here for your review before anything is signed.</p>
    <h4>Chains</h4>
    ${planChainsHtml !== null ? planChainsHtml : (d.chains.length ? d.chains.map(c => `<p class="tag">${esc(c.name)} <span class="mono">(chain ${c.chainId})</span>${c.required ? "" : " · optional"}${c.supported ? "" : " · NOT supported by Fluid"}</p>`).join("") : `<p class="tag">All Fluid EVM chains</p>`)}
    <h4>It may ask you to</h4>
    ${planMethodsHtml !== null ? planMethodsHtml : (d.methods.length ? d.methods.map(m => `<p class="tag mono">${esc(m)}</p>`).join("") : `<p class="tag">View your address</p>`)}
    ${d.otherNamespaces.length ? `<p class="tag">It also asks for: ${esc(d.otherNamespaces.join(", "))} — Fluid doesn't support ${d.otherNamespaces.length === 1 ? "that family" : "those families"} yet.</p>` : ""}
    ${d.refusal ? `<p class="banner err">${icon("alert", "ic ic-sm")}<span>${esc(d.refusal)}</span></p>
      <div class="stickyfoot"><button class="btn danger" id="wcPropReject">Reject</button></div>`
    : `<div class="stickyfoot"><button class="btn" id="wcPropApprove">Connect</button>
      <button class="btn danger" id="wcPropReject">Reject</button></div>`}
    <p class="msg err" id="wcPropMsg"></p></div>`);
  $("wcPropReject").onclick = async () => {
    try { await wcClient.rejectSession(proposal.id); } catch { /* already expired — nothing to tell the dApp */ }
    toast("Connection rejected");
    wcReviewActive = false;
    paintWcPanel();
    wcDrainPending({ proposalId: proposal.id });
  };
  const ap = $("wcPropApprove");
  if (ap) ap.onclick = async () => {
    if (!wallet) return msg("wcPropMsg", "Fluid locked itself — unlock it, then ask the app for a fresh connection request.");
    ap.disabled = true;
    try {
      const namespaces = buildWcNamespaces({ proposal, address: wallet.address });
      await wcClient.approveSession(proposal.id, namespaces);
      toast("Connected to " + (d.name || "the app"));
      wcReviewActive = false;
      paintWcPanel();
      wcDrainPending({ proposalId: proposal.id });
    } catch (e) {
      ap.disabled = false;
      msg("wcPropMsg", "Couldn't connect: " + ((e && e.message) || e));
    }
  };
}

async function wcOnRequest(event) {
  const { id, topic } = event;
  const req = (event.params && event.params.request) || {};
  const chainId = event.params && event.params.chainId;
  const session = wcClient && wcClient.sessions() ? wcClient.sessions()[topic] : null;
  const sum = session ? wcSessionSummary(session) : null;
  const dappName = (sum && sum.name) || "A connected app";
  if (!wallet) {
    try { await wcClient.respondError(topic, id, 4100, "Fluid is locked — unlock it to review requests."); } catch { /* relay gone */ }
    wcDrainPending({ topic, id });
    return;
  }
  // Shared refusal sheet (decode refusals + grant refusals): the
  // dApp has already been told, nothing was signed, and dismissing
  // the sheet returns to the panel and drains the next pending item.
  const showWcRefusal = (reason) => {
    wcReviewActive = true;
    openSheet(`<div id="wcRefusal"><h3>${icon("alert", "ic ic-brand")} Request refused</h3>
      <p class="tag"><b>${esc(dappName)}</b> asked Fluid to run <span class="mono">${esc(String(req.method || "an unknown method"))}</span>.</p>
      <p class="banner err">${icon("alert", "ic ic-sm")}<span>${esc(reason)}</span></p>
      <p class="tag">Nothing was signed. The refusal has been sent back to the app.</p>
      <div class="stickyfoot"><button class="btn" id="wcRefusedOk">OK</button></div></div>`);
    $("wcRefusedOk").onclick = () => { wcReviewActive = false; paintWcPanel(); wcDrainPending({ topic, id }); };
    wcDrainPending({ topic, id });
  };
  // Grant check: a request may only use the methods/chains the
  // user approved for THIS session — including the read-only
  // auto-answers, which must never silently answer for an
  // ungranted chain or method.
  const grant = session ? wcRequestWithinGrant(session, req.method, chainId) : { ok: true };
  if (!grant.ok) {
    try { await wcClient.respondError(topic, id, 4200, grant.reason); } catch { /* relay gone */ }
    showWcRefusal(grant.reason);
    return;
  }
  const decoded = decodeWcRequest({ method: req.method, params: req.params, chainId, ownAddress: wallet.address });
  if (!decoded.ok) {
    try { await wcClient.respondError(topic, id, 4200, decoded.reason); } catch { /* relay gone */ }
    showWcRefusal(decoded.reason);
    return;
  }
  if (decoded.auto) {
    // Read-only answers the approved session already granted.
    try {
      if (decoded.kind === "accounts") await wcClient.respondResult(topic, id, [wallet.address]);
      else if (decoded.kind === "chainId") await wcClient.respondResult(topic, id, "0x" + Number(decoded.chainId || 1).toString(16));
    } catch { /* relay gone */ }
    return;
  }
  const netName = decoded.networkKey ? NETWORKS[decoded.networkKey].name : (decoded.chainId ? `Chain ${decoded.chainId}` : "");
  const rowsHtml = decoded.rows.map(r => r.label === "Message"
    ? `<p class="tag" style="margin:10px 0 2px">${esc(r.label)}</p><p class="seed" style="white-space:pre-wrap">${esc(r.value)}</p>`
    : `<div class="txrow"><span>${esc(r.label)}</span><b>${esc(r.value)}</b></div>`).join("");
  wcReviewActive = true;
  openSheet(`<div id="wcRequest"><h3>${icon("layers", "ic ic-brand")} ${decoded.kind === "transaction" ? "Transaction request" : "Sign request"}</h3>
    <p class="tag">From <b>${esc(dappName)}</b>${sum && sum.url ? ` · <span class="mono">${esc(sum.url)}</span>` : ""}${netName ? ` · on ${esc(netName)}` : ""}</p>
    <p class="tag">Account <span class="mono">${esc(wallet.address)}</span></p>
    <p class="seed" style="white-space:pre-wrap">${esc(decoded.intent)}</p>
    ${rowsHtml}
    ${decoded.kind === "transaction" ? `<div class="txrow"><span>Estimated network fee</span><b id="wcFeeVal">estimating…</b></div>` : ""}
    ${decoded.warning ? `<p class="banner err">${icon("alert", "ic ic-sm")}<span>${esc(decoded.warning)}</span></p>` : ""}
    <div class="stickyfoot"><button class="btn" id="wcReqApprove">${decoded.kind === "transaction" ? "Send transaction" : "Sign"}</button>
    <button class="btn danger" id="wcReqReject">Reject</button></div>
    <p class="msg err" id="wcReqMsg"></p></div>`);
  if (decoded.kind === "transaction") {
    // Live fee estimate over Fluid's own RPC for the chain — the
    // same provider the send will use. The row is already on the
    // sheet saying "estimating…"; if the sheet has moved on, the
    // element is gone and the estimate dies with it. A failed
    // estimate says so honestly rather than showing a guess.
    estimateWcTxFee(decoded.networkKey, decoded.sign.tx, wallet.address).then(est => {
      const el = $("wcFeeVal");
      if (!el) return;
      if (!est) { el.textContent = "couldn't estimate — the network sets the final fee when it sends"; return; }
      const feeNative = ethers.formatEther(est.feeWei);
      const px = prices[est.symbol];
      const usd = px != null && Number.isFinite(Number(px)) ? Number(feeNative) * Number(px) : null;
      el.textContent = `≈ ${feeNative} ${est.symbol}` + (usd != null && usd >= 0.005 ? ` (≈ $${usd.toFixed(2)})` : "");
    }).catch(() => {
      const el = $("wcFeeVal");
      if (el) el.textContent = "couldn't estimate — the network sets the final fee when it sends";
    });
  }
  $("wcReqReject").onclick = async () => {
    try { await wcClient.respondError(topic, id, 4001, "User rejected the request."); } catch { /* relay gone */ }
    toast("Request rejected");
    wcReviewActive = false;
    paintWcPanel();
    wcDrainPending({ topic, id });
  };
  $("wcReqApprove").onclick = async () => {
    const btn = $("wcReqApprove");
    if (!wallet) return msg("wcReqMsg", "Fluid locked itself — unlock and ask the app to retry.");
    if (decoded.kind === "transaction") setSendBusy(btn, true); else btn.disabled = true;
    try {
      if (decoded.kind === "personal_sign") {
        const sig = await signWcMessage(wallet, decoded.sign);
        await wcClient.respondResult(topic, id, sig);
        toast("Message signed");
        wcReviewActive = false;
        paintWcPanel();
        wcDrainPending({ topic, id });
      } else if (decoded.kind === "typed_data") {
        const sig = await signWcTypedData(wallet, decoded.sign);
        await wcClient.respondResult(topic, id, sig);
        toast("Typed data signed");
        wcReviewActive = false;
        paintWcPanel();
        wcDrainPending({ topic, id });
      } else if (decoded.kind === "transaction") {
        const tx = await executeWcTransaction(wallet, decoded.sign);
        await wcClient.respondResult(topic, id, tx.hash);
        setSendBusy(btn, false);
        wcReviewActive = false;
        showTxSuccess({ verb: "Sent", amount: null, symbol: "", to: decoded.sign.tx.to, familyName: netName, txid: tx.hash, pending: true });
        wcDrainPending({ topic, id });
      }
    } catch (e) {
      if (decoded.kind === "transaction") setSendBusy(btn, false); else btn.disabled = false;
      try { await wcClient.respondError(topic, id, 5000, "Fluid couldn't complete it: " + ((e && (e.shortMessage || e.message)) || e)); } catch { /* relay gone */ }
      showSheetError("Failed: " + ((e && (e.shortMessage || e.message)) || e));
      wcDrainPending({ topic, id });
    }
  };
}

// ---------- ramps (local currency, country-aware) ----------
function rampSheet(mode) {
  const country = localStorage.getItem("fluid_country") || "NG";
  const ctry = RAMP_COUNTRIES.find(c => c.code === country) || RAMP_COUNTRIES[0];
  // The network + coin pickers are PROVIDER-DRIVEN (owner's
  // scope correction 2026-11-28; built 2026-11-30): paint()
  // builds them from rampNetworksFor / rampAssetsFor in
  // wallet-core — exactly the chains a ramp provider serves
  // for the picked country + side, and the coins it serves on
  // the picked chain. Chains no provider serves are not
  // listed at all.
  openSheet(`<h3>${mode === "buy" ? "Deposit local currency → crypto" : "Withdraw crypto → local currency"}</h3>
    <p class="tag">Pick your country and coin. You complete the ${mode === "buy" ? "purchase" : "sale"} with the provider in your own currency (they handle KYC &amp; fiat) — Fluid never touches your bank money.</p>
    <label class="tag">Country / currency</label>
    <select id="rCountry">${RAMP_COUNTRIES.map(c => `<option value="${c.code}" ${c.code === country ? "selected" : ""}>${c.name}</option>`).join("")}</select>
    <label class="tag">Network</label>
    <select id="rNet"></select>
    <label class="tag" id="rAssetLabel">Coin</label>
    <select id="rAsset"></select>
    <p class="tag" id="rBench" style="display:none;margin-top:10px"></p>
    <div id="rList"></div>`);
  // Live market benchmark: Paycrest's keyless MARKET fields
  // (/v1/currencies marketBuyRate/marketSellRate — a price source,
  // not a route; the provider quote from the same aggregator is
  // only a one-sided sanity witness inside wallet-core), fetched
  // fresh for this sheet opening and never persisted. Served
  // corridors: Nigeria (buy AND sell — QA F9) and Kenya (same
  // surface, QA F10). Any failure leaves the line hidden rather
  // than showing a stale or wrong figure.
  const BENCH = { NG: { fiat: "NGN", sym: "₦", dec: 0 }, KE: { fiat: "KES", sym: "KSh ", dec: 2 } };
  let benchRate = null, benchKey = "";
  const paintBench = () => {
    const el = $("rBench"); if (!el) return;
    const cEl = $("rCountry");
    const b = cEl && BENCH[cEl.value];
    if (b && benchKey === cEl.value + ":" + mode && benchRate != null) {
      // benchRate is the MARKET figure: parsed, band-checked and
      // quote-witnessed in wallet-core; the line is built
      // from that number, never from raw response text.
      const num = benchRate.toLocaleString("en-US", { minimumFractionDigits: b.dec, maximumFractionDigits: b.dec });
      el.textContent = mode === "buy"
        ? `Market rate now: ≈ ${b.sym}${num} per $1 (live)`
        : `Market sell rate now: ≈ ${b.sym}${num} per $1 (live)`;
      el.style.display = "";
    } else el.style.display = "none";
  };
  const kickBench = (code) => {
    paintBench();
    const bMeta = BENCH[code];
    if (bMeta && benchKey !== code + ":" + mode) {
      benchKey = code + ":" + mode;
      benchRate = null;
      const benchEl = $("rBench"), key = benchKey;
      fetchPaycrestRate(bMeta.fiat, mode).then(rate => {
        // Only paint if this sheet's element is still on screen and
        // the user hasn't switched corridor since the fetch started.
        if (benchEl && benchEl.isConnected && benchKey === key) { benchRate = rate; paintBench(); }
      });
    }
  };
  const paint = () => {
    const code = $("rCountry").value;
    localStorage.setItem("fluid_country", code);
    // Rebuild the network + coin pickers from the provider
    // support data for this country + side (see the note at
    // rampSheet's head). The current selection survives while
    // it is still served; otherwise the wallet's active chain
    // wins when a provider serves it, else the first served
    // chain.
    const nets = rampNetworksFor(code, mode);
    const netSel = $("rNet"), assetSel = $("rAsset");
    const prevNet = netSel.value;
    const wantNet = nets.includes(prevNet) ? prevNet : (nets.includes(networkKey) ? networkKey : nets[0]);
    netSel.innerHTML = nets.map(k => `<option value="${k}" ${k === wantNet ? "selected" : ""}>${esc(rampChainName(k))}</option>`).join("");
    const netKey = netSel.value || null;
    const assets = netKey ? rampAssetsFor(code, mode, netKey) : [];
    const prevAsset = assetSel.value;
    const wantAsset = assets.includes(prevAsset) ? prevAsset : assets[0];
    assetSel.innerHTML = assets.map(a => `<option ${a === wantAsset ? "selected" : ""}>${esc(a)}</option>`).join("");
    const asset = assetSel.value;
    $("rAssetLabel").textContent = netKey ? `Coin (on ${rampChainName(netKey)})` : "Coin";
    if (!netKey) {
      // No provider serves this country/side on any chain:
      // no network list, no coin list — the honest empty state.
      const cName = (RAMP_COUNTRIES.find(x => x.code === code) || {}).name || code;
      $("rList").innerHTML = `<p class="tag" style="margin-top:10px">No ${mode === "buy" ? "buy" : "cash-out"} route for ${esc(cName)} yet — no ramp provider serves this country on any network today. We're working on it.</p>`;
      kickBench(code);
      return;
    }
    // Per-country lineup ranked on MEASURED price vs the market rate
    // (rampRoutesFor in wallet-core). The CHEAPEST badge comes from the
    // plan's price evidence, not from list position alone.
    const { country: c, routes } = rampRoutesFor(code, mode, netKey, asset);
    $("rList").innerHTML =
      `<p class="tag" style="margin-top:10px">Sorted by real measured price against the market rate (price checks 6–7 Nov 2026) — where a price couldn't be verified, the note says so. The provider shows your final quote before you pay.</p>` +
      routes.map(r => {
        // The reuse gate (Linq sell, owner decision 2026-12-05,
        // refined the same day): a wallet without Linq's stored
        // buy-side confirmation still gets a LIVE row — tapping
        // it runs the verification-only buy intent (see
        // ensureReuseGate) instead of opening the offramp. The
        // row says so plainly, with the gate note as its note, so
        // the requirement is visible before the tap. Only Linq
        // carries a reuse gate today, so the gate note is its own.
        const gated = rampCellGated(r.name, mode, localStorage.getItem(VAULT_KEY));
        if (r.unavailable)
          // Unavailable-for-this-corridor rows (QA F8) render as plain
          // rows with the reason visible — never as live links.
          return `<div class="netitem rampitem"><span class="rampname">${esc(r.name)} <span class="pill soon">UNAVAILABLE</span></span><small class="rampnote">${esc(r.note)}</small></div>`;
        // No inline onclick (the CSP forbids inline handlers): the URL
        // rides in a data attribute and is opened by the bound listener.
        // Name + badge on their own line, note beneath (stacked layout).
        return `<button class="netitem rampitem" data-ramp-url="${esc(r.url)}" data-ramp-provider="${esc(r.name)}" data-ramp-mode="${esc(mode)}"><span class="rampname">${esc(r.name)}${gated ? ' <span class="pill soon">VERIFICATION NEEDED</span>' : ""}${r.badge ? ' <span class="pill">CHEAPEST</span>' : ""}</span><small class="rampnote">${esc(gated ? LINQ_SELL_GATE_NOTE : r.note)}</small></button>`;
      }).join("") +
      (routes.length === 0 ? `<p class="tag">No ${mode === "buy" ? "buy" : "cash-out"} route for ${esc(c.name)} passes Fluid's bar right now — a direct page that lets you paste your Fluid address, with no WalletConnect step. We're working on it.</p>` : "") +
      // Nigeria sell (form-route full removal, 2026-11-16):
      // with that route gone, NG sell is empty at EVERY size — the gap
      // is restated as the general Nigeria fiat-sell gap, with
      // Fluid's own desk as the planned fix (platform-neutral).
      (routes.length === 0 && c.code === "NG" && mode === "sell" ? `<p class="tag">That gap covers every naira sell size today — small sells under ₦5,000 included. Fluid's own desk is the planned fix.</p>` : "") +
      "";
    // Just-in-time verification (2026-12-03): before any route
    // proceeds, a cell whose provider legally requires a verified
    // customer verifies first — the requirement is declared per
    // provider+mode in wallet-core, most cells require none, and a
    // stored confirmation for the verifier skips the screen. The
    // reuse gate runs after it (Linq sell, 2026-12-05): a wallet
    // without the stored buy-side confirmation runs the
    // verification-only buy intent instead of opening the
    // offramp — see ensureReuseGate.
    document.querySelectorAll("[data-ramp-url]").forEach(b => b.onclick = async () => {
      const u = b.dataset.rampUrl;
      if (!u || !/^https:\/\//.test(u)) return;
      if (!(await ensureRampVerification(b.dataset.rampProvider, b.dataset.rampMode))) return;
      if (!(await ensureReuseGate(b.dataset.rampProvider, b.dataset.rampMode))) return;
      window.open(u, "_blank", "noopener");
    });
    kickBench(code);
  };
  $("rCountry").onchange = paint; $("rAsset").onchange = paint; $("rNet").onchange = paint; paint();
}
$("actBuy").onclick = () => rampSheet("buy");
$("actCash").onclick = () => rampSheet("sell");
const hzBuy = $("homeBuy"); if (hzBuy) hzBuy.onclick = () => $("actBuy").click();
const hzRcv = $("homeReceive"); if (hzRcv) hzRcv.onclick = () => $("actReceive").click();

// ---------- Peer (ZKP2P) — REMOVED IN FULL (2026-12-09, owner's cut ruling) ----------
// The whole Peer integration (sell sheet, order card, local order
// records) is gone with the ramp legs — see wallet-core. The
// Lightning peer book elsewhere in this file is unrelated and
// untouched.

// ---------- swap (multi-rail routes: same-chain + cross-chain) ----------
// Token pickers are searchable over the chain's FULL token list
// (universal token support) — thousands of tokens per chain, fetched
// on demand and cached — plus the user's custom tokens on EVM chains.
// A token is pickable the moment any list knows it; unverified ones
// (custom tokens no list knows) carry ⚠ and add a caution line to the
// approval sentence, exactly like unverified sends.
let pendingSwap = null;
// Route-search generation (2026-11-13 performance repair): a
// search is a multi-second cascade, and a second tap (or an
// amount edit that re-fires the search) used to race the first —
// whichever finished LAST painted, so a slow stale search could
// overwrite the fresh result the user was looking at (the
// screenshot showed a stale route card under a still-running
// "Searching routes…" line). Each search takes a generation;
// only the latest generation may paint or diagnose.
let routeSearchSeq = 0;
const swapChainName = (k) => (k === "bitcoin" ? "Bitcoin" : k === "lightning" ? "Lightning" : k === "arkade" ? "Arkade" : k === "polkadot" ? "Polkadot Asset Hub" : k === "stacks" ? "Stacks" : k === "algorand" ? "Algorand" : k === "tezos" ? "Tezos" : k === "hedera" ? "Hedera" : (swapChainOf(k) ? swapChainOf(k).name : NETWORKS[k].name));
function swapTokenList(netKey) {
  if (netKey === "bitcoin" || netKey === "lightning" || netKey === "arkade") {
    // Satora families: the asset is BTC itself (sats on Bitcoin
    // mainnet, sats over Lightning, sats on Arkade). Not a router token.
    return [{ symbol: "BTC", address: "btc", decimals: 8, native: false }];
  }
  if (netKey === "tron") {
    // The swap universe addresses Tron tokens by their base58
    // T-address; the native TRX entry is the T-form zero address
    // (see core).
    return [{ symbol: "TRX", address: TRON_SWAP_NATIVE_TOKEN, decimals: 6, native: true },
            ...TRON_TOKENS.map(t => ({ ...t, native: false }))];
  }
  if (netKey === "solana") {
    // The swap universe addresses Solana tokens by mint; native
    // SOL is the System Program id (see core).
    return [{ symbol: "SOL", address: SOLANA_SWAP_NATIVE_TOKEN, decimals: 9, native: true },
            ...SOLANA_TOKENS.map(t => ({ ...t, native: false }))];
  }
  if (netKey === "sui") {
    // The swap universe addresses Sui tokens by full coin type;
    // native SUI is the zero-padded 0x2::sui::SUI type (see core).
    return [{ symbol: "SUI", address: SUI_SWAP_NATIVE_TOKEN, decimals: 9, native: true },
            ...SUI_TOKENS.map(t => ({ ...t, native: false }))];
  }
  if (netKey === "polkadot") {
    // The swap universe addresses native DOT by the "dot"
    // sentinel (see core); Asset Hub DOT is the only
    // swap-served Polkadot asset in this build (Chainflip).
    return [{ symbol: "DOT", address: "dot", decimals: 10, native: true }];
  }
  if (netKey === "ton") {
    // TON: the native coin under its rebrand name (GRAM — the
    // swap universe names it by Relay's friendly zero-address
    // sentinel, see core), plus USDT-on-TON. USDT is listed
    // deliberately: holders see their token and get the
    // honest no-route diagnosis (Relay's TON universe is
    // GRAM-only) instead of a missing token.
    return [{ symbol: "GRAM", address: TON_SWAP_NATIVE_TOKEN, decimals: 9, native: true },
            { symbol: "USDT", address: TON_USDT.address, decimals: 6, native: false }];
  }
  if (netKey === "near") {
    // NEAR (1Click, 2026-11-14): the native coin by its
    // sentinel, plus the curated NEAR tokens — 1Click serves
    // the native USDC / USDT and wNEAR; the bridged .e rows
    // stay listed for their holders and diagnose honestly.
    return [{ symbol: "NEAR", address: NEAR_SWAP_NATIVE_TOKEN, decimals: 24, native: true },
            ...NEAR_TOKENS.map(t => ({ ...t, native: false }))];
  }
  if (netKey === "xrpl") {
    // XRP Ledger (1Click): the native coin is the family's
    // only swap-universe asset in this build.
    return [{ symbol: "XRP", address: XRPL_SWAP_NATIVE_TOKEN, decimals: 6, native: true }];
  }
  if (netKey === "litecoin") {
    return [{ symbol: "LTC", address: LITECOIN_SWAP_NATIVE_TOKEN, decimals: 8, native: true }];
  }
  if (netKey === "dogecoin") {
    return [{ symbol: "DOGE", address: DOGECOIN_SWAP_NATIVE_TOKEN, decimals: 8, native: true }];
  }
  if (netKey === "bitcoincash") {
    return [{ symbol: "BCH", address: BITCOINCASH_SWAP_NATIVE_TOKEN, decimals: 8, native: true }];
  }
  if (netKey === "cardano") {
    // Cardano (1Click, audit gap #3): ADA is the family's
    // only swap-universe asset in this build.
    return [{ symbol: "ADA", address: CARDANO_SWAP_NATIVE_TOKEN, decimals: 6, native: true }];
  }
  if (netKey === "zcash") {
    // Zcash (1Click, audit gap #8): ZEC is the family's only
    // swap-universe asset in this build (transparent only).
    return [{ symbol: "ZEC", address: ZCASH_SWAP_NATIVE_TOKEN, decimals: 8, native: true }];
  }
  if (netKey === "dash") {
    // Dash (1Click, audit gap #8): DASH is the family's only
    // swap-universe asset in this build.
    return [{ symbol: "DASH", address: DASH_SWAP_NATIVE_TOKEN, decimals: 8, native: true }];
  }
  if (netKey === "stellar") {
    // Stellar (Soroswap intra-chain + 1Click IN, audit gap
    // #9): XLM by its sentinel, plus Circle's USDC — the only
    // verified Stellar asset (see core's STELLAR_USDC rule),
    // addressed exactly as its balance row is ("USDC:ISSUER").
    // Other trustline assets a user holds stay send/receive
    // only this slice: they are not in the swap table, so the
    // sheet never offers a swap it cannot route.
    return [{ symbol: "XLM", address: STELLAR_SWAP_NATIVE_TOKEN, decimals: 7, native: true },
            { symbol: "USDC", address: "USDC:" + STELLAR_USDC_ISSUER, decimals: 7, native: false }];
  }
  if (netKey === "stacks") {
    // Stacks (Bitflow intra-chain + the sBTC peg Move, audit
    // gap #11): STX by its sentinel, plus the pinned SIP-010s
    // addressed by contract exactly as their balance rows are.
    return [{ symbol: "STX", address: STACKS_SWAP_NATIVE_TOKEN, decimals: 6, native: true },
            ...STACKS_TOKENS.map(t => ({ symbol: t.symbol, name: t.name, address: t.contract, decimals: t.decimals, native: false }))];
  }
  if (netKey === "algorand") {
    // Algorand (Tinyman + Pact intra-chain, audit gap #12):
    // ALGO by its sentinel, plus the pinned ASAs addressed by
    // id exactly as their balance rows are (see core's
    // ALGORAND_SWAP_TOKENS — USDC, USDt, goBTC, goETH).
    return ALGORAND_SWAP_TOKENS.map(t => ({ symbol: t.symbol, address: t.address, decimals: t.decimals, native: !!t.native }));
  }
  if (netKey === "tezos") {
    // Tezos (presence, audit gap #16): XTZ by its sentinel,
    // plus Tether USDt addressed by contract exactly as its
    // balance row is. No swap rail serves Tezos yet — listed
    // deliberately so holders get the honest no-route
    // diagnosis (gap #12 lesson).
    return TEZOS_SWAP_TOKENS.map(t => ({ symbol: t.symbol, address: t.address, decimals: t.decimals, native: !!t.native }));
  }
  if (netKey === "hedera") {
    // Hedera (presence, audit gap #16): HBAR by its sentinel,
    // plus Circle USDC addressed by token id exactly as its
    // balance row is. No swap rail serves Hedera yet — listed
    // deliberately, same reason as Tezos.
    return HEDERA_SWAP_TOKENS.map(t => ({ symbol: t.symbol, address: t.address, decimals: t.decimals, native: !!t.native }));
  }
  if (netKey === "aptos") {
    // Aptos (1Click): the native coin by its sentinel, plus
    // the curated FA stables.
    return [{ symbol: "APT", address: APTOS_SWAP_NATIVE_TOKEN, decimals: 8, native: true },
            ...APTOS_TOKENS.map(t => ({ ...t, native: false }))];
  }
  if (skipChainOf(netKey)) {
    // The Cosmos slice-1 chains (Skip rail, 2026-11-15): a
    // token is addressed by its denom — the chain's native
    // plus the slice's cross-chain assets (ATOM's Osmosis
    // voucher on Osmosis) from core's asset table.
    return SKIP_ASSETS.filter(t => t.chainKey === netKey)
      .map(t => ({ symbol: t.symbol, address: t.denom, decimals: t.decimals, native: t.denom === skipChainOf(netKey).denom }));
  }
  const net = NETWORKS[netKey];
  return [{ symbol: net.symbol, address: NATIVE_TOKEN_ADDRESS, decimals: 18, native: true },
          ...(net.tokens || []).map(t => ({ ...t, native: false }))];
}
function swapRouteName(route) {
  // Every rail names itself plainly — the confirm sentence names
  // the router so the user always sees which one will move their
  // money. Every route the search produces carries one of these
  // providers; the fallback is a plain "Swap route".
  if (route && route.provider === "across") return "Across";
  if (route && route.provider === "relay") return "Relay";
  if (route && route.provider === "satora") return "Satora";
  if (route && route.provider === "jupiter") return "Jupiter";
  if (route && route.provider === "mayan") return "Mayan";
  if (route && route.provider === "cetus") return "Cetus";
  if (route && route.provider === "sunswap") return "SunSwap";
  if (route && route.provider === "chainflip") return "Chainflip";
  if (route && route.provider === "oneclick") return "1Click";
  if (route && route.provider === "skip") return "Skip";
  if (route && route.provider === "openocean") return "OpenOcean";
  if (route && route.provider === "wrap") return route.wrap?.direction === "unwrap" ? "Direct unwrap" : "Direct wrap";
  if (route && route.provider === "nodebridge") return "LayerZero bridge";
  if (route && route.provider === "soroswap") return "Soroswap";
  if (route && route.provider === "cctp-aptos") return "Circle CCTP";
  if (route && route.provider === "bitflow") return "Bitflow";
  if (route && route.provider === "tinyman") return "Tinyman";
  if (route && route.provider === "pact") return "Pact";
  if (route && route.provider === "gasfallback") return "Two-step via " + swapRouteName(route.legs?.leg1 || {});
  if (route && route.provider === "milestone") return "Milestone route: " + (route.milestone?.label || "composed route");
  const names = [...new Set((route.steps || []).map(s => s.toolDetails?.name || s.tool).filter(Boolean))];
  return names.join(" → ") || "Swap route";
}
/** The NODE bridge's review-sheet sentence: what carries the
 *  tokens, the exact bridge fee in the source chain's own coin
 *  (also inside the "route + network fees" figure above), and
 *  the honest ~15-minute delivery as NODE on the other chain. */
function nodeBridgeDisclosureLine(r) {
  const b = r.nodeBridge || {};
  const sym = (NETWORKS[r.fromChainKey] || {}).symbol || "";
  const fee = b.nativeFeeRaw != null && /^\d+$/.test(String(b.nativeFeeRaw))
    ? ` The bridge fee is ${fmt(swapRawToAmount(b.nativeFeeRaw, 18))} ${sym}, paid with the transaction.`
    : "";
  return `This bridges your NODE through the token's own LayerZero bridge — the same bridge the NodeOps Portal uses, run here inside Fluid.${fee} Your NODE arrives as NODE on ${swapChainName(r.toChainKey)} in about 15 minutes.`;
}
function swapDurationText(sec) {
  if (!Number.isFinite(sec)) return "time varies";
  return sec < 90 ? `~${Math.max(1, Math.round(sec))} sec` : `~${Math.round(sec / 60)} min`;
}
// The picker's token universe per chain: curated/native entries first
// (always available instantly), merged with the chain's full token
// list once fetched (CoinGecko for EVM chains, Jupiter's strict list
// for Solana; Tron and Sui merge the wallet's own held rows instead —
// no public full list is wired for them). Entries: {symbol, name,
// address, decimals, native, verified, priceUSD}.
const swapLists = new Map(); // chainKey -> { tokens, full, failed }
const swapListInflight = new Map(); // chainKey -> Promise<tokens> (one fetch per chain at a time)
const swapListListeners = new Set(); // fns called with chainKey when a chain's list settles
/** Subscribe to swap-list settlements — a chain's full list
 *  landing OR its load failing. The swap sheet repaints an open
 *  token picker off this (first-user walk 2026-11-13, D1: the
 *  list landed in cache while the picker sat on "still loading"
 *  and nothing repainted it until the user typed again). Returns
 *  the unsubscribe function. */
function onSwapListSettled(fn) { swapListListeners.add(fn); return () => swapListListeners.delete(fn); }
/** Record a chain's settled list entry and tell every listener.
 *  Display state only: this writes the picker's token universe,
 *  never balances — a late list arrival can never resurrect a
 *  spent balance, because nothing here reads or writes one. */
function settleSwapList(netKey, entry) {
  swapLists.set(netKey, entry);
  for (const fn of [...swapListListeners]) {
    try { fn(netKey); } catch { /* a stale sheet listener must never break a list settle */ }
  }
}
function swapBaseTokens(netKey) {
  return swapTokenList(netKey).map(t => ({ symbol: t.symbol, name: t.symbol, address: t.address,
    decimals: t.decimals, native: !!t.native, verified: true, priceUSD: null }));
}
function swapTokensFor(netKey) {
  const hit = swapLists.get(netKey);
  return hit ? hit.tokens : swapBaseTokens(netKey);
}
/** Solana's picker list: Jupiter's strict token list (the same
 *  list the Solana balance scan resolves metadata against), in
 *  picker-entry shape. Null when the list doesn't answer — the
 *  picker then keeps the curated + held rows and retries next
 *  open. */
async function solanaPickerList() {
  const m = await fetchJupiterStrictMap().catch(() => null);
  if (!m) return null;
  return [...m.entries()].map(([address, t]) => ({ symbol: t.symbol, name: t.name, address,
    decimals: t.decimals, verified: true, priceUSD: null, logoURI: null }));
}
/** The wallet's own held rows for a non-EVM family, in
 *  picker-entry shape — how a held Tron/Sui token outside the
 *  curated set still reaches the picker. */
function heldPickerEntries(rows) {
  const out = [];
  for (const r of rows || []) {
    if (!r || !r.address || !(Number(r.amount) > 0)) continue;
    out.push({ symbol: r.symbol, name: r.name || r.symbol, address: r.address, decimals: r.decimals,
               native: false, verified: !!r.verified, priceUSD: r.priceUsd ?? null, logoURI: null });
  }
  return out;
}
async function ensureSwapList(netKey) {
  const existing = swapLists.get(netKey);
  if (existing && existing.full) return existing.tokens;
  // One fetch per chain at a time: concurrent callers (sheet open,
  // chain switch, a picker render, a retry) share the same load,
  // and every one of them is answered by the same settle.
  const inflight = swapListInflight.get(netKey);
  if (inflight) return inflight;
  const p = loadSwapList(netKey);
  swapListInflight.set(netKey, p);
  try { return await p; } finally { if (swapListInflight.get(netKey) === p) swapListInflight.delete(netKey); }
}
async function loadSwapList(netKey) {
  const base = swapBaseTokens(netKey);
  const sc = swapChainOf(netKey);
  if (!sc) { settleSwapList(netKey, { tokens: base, full: true, failed: false }); return base; }
  // EVM chains reuse the 24h on-device CoinGecko cache; Solana
  // fetches Jupiter's strict list per session; Tron and Sui have
  // no public full list wired, so their pickers merge the
  // wallet's own held rows over the curated base.
  const list = NETWORKS[netKey] ? await cgTokensForChain(sc.chainId)
    : netKey === "solana" ? await solanaPickerList()
    : netKey === "tron" ? heldPickerEntries(tronBalances)
    : netKey === "sui" ? heldPickerEntries(suiBalances)
    : [];
  // A failed load settles as FAILED, not as an endless "loading":
  // the picker shows the failure with a retry (walk D1).
  if (!list) { settleSwapList(netKey, { tokens: base, full: false, failed: true }); return base; }
  const seen = new Set(base.map(t => t.address.toLowerCase()));
  const merged = [...base];
  for (const t of list) {
    const k = t.address.toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    merged.push({ symbol: t.symbol, name: t.name, address: t.address, decimals: t.decimals,
                  native: false, verified: t.verified != null ? t.verified : chainTokenVerified(t), priceUSD: t.priceUSD, logoURI: t.logoURI || null });
  }
  if (NETWORKS[netKey]) {
    for (const ct of loadCustomTokens(sc.chainId)) {
      const k = ct.address.toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      merged.push({ symbol: ct.symbol, name: ct.name, address: ct.address, decimals: ct.decimals,
                    native: false, verified: false, priceUSD: null, custom: true });
    }
  }
  settleSwapList(netKey, { tokens: merged, full: true, failed: false });
  return merged;
}
/** Targeted balance read for the swap sheet's EXECUTION gate —
 *  works for ANY token in the picker, not just balance-list rows.
 *  Since the 2026-11-14 route-preview decision (walk defect D2)
 *  this read never gates route SEARCH: discovery is balance-free,
 *  and the read runs only when a route is taken toward execution. */
async function swapBalanceOf(chainKey, tok) {
  try {
    if (chainKey === "tron") return await getTronTokenBalance(tronAddr, tok.native ? null : { address: tok.address, decimals: tok.decimals });
    if (chainKey === "solana") return await getSolanaTokenBalance(solAddr, tok.native ? null : tok.address, tok.decimals);
    if (chainKey === "sui") return await getSuiTokenBalance(suiAddr, tok.native ? SUI_COIN_TYPE : tok.address, tok.decimals);
    if (chainKey === "bitcoin") {
      // Bitcoin balance for the EXECUTION gate (Part B,
      // 2026-11-14): the wallet's own BTC balance — the same
      // read the Bitcoin tab shows. A failed read yields no
      // number, which the gate reads as its unreadable
      // verdict — never a silent pass.
      const bal = await getBitcoinBalance(btcAddr);
      return bal == null ? null : Number(bal);
    }
    if (chainKey === "arkade") {
      // Arkade balance for the EXECUTION gate (2026-11-14,
      // universal composability §7.2): the session boots lazily
      // here — an execution-time step, never a search side
      // effect (route search stays balance-free and boot-free).
      // A failed boot or read returns null, which the gate
      // reads as its unreadable verdict — never a silent pass.
      const s = await arkEnsureSession();
      return Number(await s.balanceSats()) / 1e8;
    }
    if (chainKey === "lightning") {
      // Lightning balance for the EXECUTION gate (2026-11-14,
      // universal composability §7.3): what can be PAID OUT is
      // the node's spendable balance — the payer's own
      // constraint, surfaced honestly. The session boots lazily
      // here (an execution-time step, like Arkade's — route
      // search stays balance-free and boot-free). A failed boot
      // or read returns null, which the gate reads as its
      // unreadable verdict — never a silent pass.
      if (!lnSession) await lnEnsureSession("bitcoin");
      if (!lnSession) return null;
      const bal = lnSession.balance();
      return Number(bal?.spendableMsat || 0) / 1e11;
    }
    if (chainKey === "polkadot") {
      // Polkadot balance for the EXECUTION gate: the native
      // DOT row of the Asset Hub account read. A failed read
      // throws out of getDotAccount into the catch below,
      // which returns null — the gate's unreadable verdict,
      // never a silent zero or a silent pass.
      const acct = await getDotAccount(dotAddr);
      const row = (acct?.balances || []).find(b => b && b.address == null && b.symbol === "DOT");
      return row && row.amount != null ? Number(row.amount) : null;
    }
    if (chainKey === "ton") {
      // TON balance for the EXECUTION gate: the native GRAM
      // row (balances[0] by construction in core's
      // getTonAccount) or the picked jetton's row. A failed
      // account read throws into the catch below → null; a
      // jetton row whose amount is null is a FAILED jetton
      // read and also returns null — the gate's unreadable
      // verdict, never a silent pass. No row at all for the
      // jetton means no jetton wallet: a true zero.
      const acct = await getTonAccount(tonAddr);
      if (tok.native) { const row = acct?.balances?.[0]; return row && row.amount != null ? Number(row.amount) : null; }
      const row = (acct?.balances || []).find(b => b && b.address === tok.address);
      if (!row) return 0;
      return row.amount != null ? Number(row.amount) : null;
    }
    if (chainKey === "near") {
      // NEAR balance for the EXECUTION gate (1Click,
      // 2026-11-14): the native row (balances[0] by
      // construction in core's getNearAccount) or the picked
      // token's row — same null discipline as TON's: a failed
      // account read throws into the catch → null; a row whose
      // amount is null is a failed token read → null; no row
      // at all is a true zero.
      const acct = await getNearAccount(nearAddr);
      if (tok.native) { const row = acct?.balances?.[0]; return row && row.amount != null ? Number(row.amount) : null; }
      const row = (acct?.balances || []).find(b => b && b.address === tok.address);
      if (!row) return 0;
      return row.amount != null ? Number(row.amount) : null;
    }
    if (chainKey === "xrpl") {
      // XRPL balance for the EXECUTION gate: the native XRP
      // row of the account read; a failed read throws into
      // the catch → null, never a silent pass.
      const acct = await getXrplAccount(xrpAddr);
      const row = acct?.balances?.[0];
      return row && row.amount != null ? Number(row.amount) : null;
    }
    if (chainKey === "litecoin") return await getLitecoinBalance(ltcAddr);
    if (chainKey === "dogecoin") return await getDogecoinBalance(dogeAddr);
    if (chainKey === "bitcoincash") return await getBitcoinCashBalance(bchAddr);
    if (chainKey === "cardano") return await getCardanoBalance(adaAddr);
    if (chainKey === "zcash") return await getZcashBalance(zecAddr);
    if (chainKey === "dash") return await getDashBalance(dashAddr);
    if (chainKey === "stellar") {
      // Stellar balance for the EXECUTION gate (gap #9): the
      // native XLM row (balances[0] by construction in core's
      // getStellarAccount) or the picked asset's trustline
      // row, addressed exactly as the swap list addresses it
      // ("CODE:ISSUER"). Same null discipline as NEAR's: a
      // failed account read throws into the catch → null; a
      // row whose amount is null is a failed read → null; no
      // trustline row at all means the account cannot hold
      // the asset: a true zero.
      const acct = await getStellarAccount(stellarAddr);
      if (tok.native) { const row = acct?.balances?.[0]; return row && row.amount != null ? Number(row.amount) : null; }
      const row = (acct?.balances || []).find(b => b && b.address === tok.address);
      if (!row) return 0;
      return row.amount != null ? Number(row.amount) : null;
    }
    if (chainKey === "stacks") {
      // Stacks balance for the EXECUTION gate (gap #11): the
      // native STX row or the picked SIP-010's row of the
      // account read. fetchStacksAccount never throws — a
      // failed read comes back flagged scanFailed, which maps
      // to null here: the gate's unreadable verdict, never a
      // silent zero or a silent pass. No token row at all is a
      // true zero.
      const acct = await fetchStacksAccount(stacksAddr);
      if (!acct || acct.scanFailed) return null;
      if (tok.native) return Number(BigInt(acct.stxUstx || "0")) / 1e6;
      const row = (acct.tokens || []).find(b => b && b.contract === tok.address);
      if (!row) return 0;
      return Number(BigInt(row.balanceRaw || "0")) / (10 ** (tok.decimals || 0));
    }
    if (chainKey === "aptos") {
      // Aptos balance for the EXECUTION gate: the native APT
      // row or the picked FA's row of the account read, with
      // the same null discipline as NEAR's.
      const acct = await getAptosAccount(aptosAddr);
      if (tok.native) { const row = (acct?.balances || []).find(b => b && b.address == null && b.symbol === "APT"); return row && row.amount != null ? Number(row.amount) : null; }
      const row = (acct?.balances || []).find(b => b && b.address === tok.address);
      if (!row) return 0;
      return row.amount != null ? Number(row.amount) : null;
    }
    if (chainKey === "algorand") {
      // Algorand balance for the EXECUTION gate (gap #12): the
      // native ALGO row (balances[0] by construction in core's
      // getAlgorandAccount) or the picked ASA's row, addressed
      // by asset id exactly as the swap list addresses it.
      // Same null discipline as NEAR's: a row whose amount is
      // null is a failed read → null; no ASA row at all means
      // the account has not opted in: a true zero.
      const acct = await getAlgorandAccount(algoAddr);
      if (tok.native) { const row = acct?.balances?.[0]; return row && row.amount != null ? Number(row.amount) : null; }
      const row = (acct?.balances || []).find(b => b && b.address === tok.address);
      if (!row) return 0;
      return row.amount != null ? Number(row.amount) : null;
    }
    if (chainKey === "tezos") {
      // Tezos balance for the EXECUTION gate (gap #16): the
      // native XTZ row (balances[0] by construction in core's
      // getTezosAccount) or the picked FA2's row, addressed by
      // contract exactly as the swap list addresses it. Same
      // null discipline as NEAR's: a null amount is a failed
      // read → null; no token row at all is a true zero.
      const acct = await getTezosAccount(tezAddr);
      if (tok.native) { const row = acct?.balances?.[0]; return row && row.amount != null ? Number(row.amount) : null; }
      const row = (acct?.balances || []).find(b => b && b.address === tok.address);
      if (!row) return 0;
      return row.amount != null ? Number(row.amount) : null;
    }
    if (chainKey === "hedera") {
      // Hedera balance for the EXECUTION gate (gap #16): the
      // native HBAR row (balances[0] by construction in core's
      // getHederaAccount) or the picked HTS token's row,
      // addressed by token id exactly as the swap list
      // addresses it. Same null discipline as NEAR's; an
      // uncreated account reads as a true zero (exists:false).
      const acct = await getHederaAccount(hbaAddr);
      if (tok.native) { const row = acct?.balances?.[0]; return row && row.amount != null ? Number(row.amount) : null; }
      const row = (acct?.balances || []).find(b => b && b.address === tok.address);
      if (!row) return 0;
      return row.amount != null ? Number(row.amount) : null;
    }
    if (skipChainOf(chainKey)) {
      // Cosmos balance for the EXECUTION gate (Skip rail,
      // 2026-11-15): the picked denom's row of a FRESH
      // all-chains read — same null discipline as NEAR's: a
      // chain whose read failed yields null (the gate's
      // unreadable verdict, never a silent pass); a denom
      // absent from a settled read is a true zero.
      const rows = await getCosmosAllBalances(wallet.mnemonic.phrase);
      const row = (rows || []).find(r => r && r.key === chainKey);
      if (!row || row.amount == null || !Array.isArray(row.tokens)) return null;
      const t = row.tokens.find(x => x && x.denom === tok.address);
      if (!t) return 0;
      return t.amount != null ? Number(t.amount) : null;
    }
    return await getEvmTokenBalance(wallet, chainKey, tok);
  } catch { return null; }
}
/** The execution balance gate (2026-11-14): a FRESH targeted read
 *  judged by core's swapBalanceGate. Returns { ok: true } when the
 *  balance covers the amount; otherwise { ok: false, line } with
 *  the plain sentence the review shows while Confirm stays
 *  disabled. Runs at route-tap (review) time AND again inside the
 *  Confirm handler, so a balance that moved — or a review reached
 *  by any other path — can never carry a preview into signing. */
async function swapExecutionGate(fromKey, fromTok, amount) {
  const have = await swapBalanceOf(fromKey, fromTok);
  const verdict = swapBalanceGate(amount, have, fromTok.decimals);
  if (verdict.ok) {
    // Native SOL: covering the amount is not enough — the
    // deposit send itself must survive Solana's leftover rule
    // (thatguy01 repair, 2026-11-30: a 0.02 SOL swap out of a
    // 0.020235 balance passed this gate, armed the review, then
    // died in preparation because the remainder would have been
    // stranded below the rent-exempt minimum). Judged on the
    // same fresh read, with the executor's own sentence; the
    // executor re-judges at signing and stays authoritative.
    if (fromKey === "solana" && fromTok.native) {
      try {
        const gate = solanaNativeSendGate(solSolToLamports(have), solSolToLamports(amount) + 5000n);
        if (!gate.ok) return { ok: false, have, line: gate.message };
      } catch { /* unparseable figures — the executor judges at signing */ }
    }
    return { ok: true, have };
  }
  const line = verdict.kind === "insufficient"
    ? `Not enough ${fromTok.symbol} on ${swapChainName(fromKey)} (you have ${fmt(have)}).`
    : `Couldn't check your ${fromTok.symbol} balance on ${swapChainName(fromKey)} — check your connection, then search again.`;
  return { ok: false, have, line };
}
$("actSwap").onclick = () => {
  pendingSwap = null;
  // Token-detail entry (item F): a detail Swap tap names its source
  // network + token; consumed here, synchronously, exactly once.
  const swapPre = pendingSwapFrom; pendingSwapFrom = null;
  const swapNets = [...Object.keys(NETWORKS).filter(k => k !== "sepolia"), "tron", "solana", "sui", "arkade", "lightning", "bitcoin", "polkadot", "ton", "near", "xrpl", "litecoin", "dogecoin", "bitcoincash", "aptos", "cosmoshub", "osmosis", "noble", "celestia", "injective", "dydx", "cardano", "zcash", "dash", "stellar", "stacks", "algorand", "tezos", "hedera"];
  // Bitcoin is a full endpoint (Part B, 2026-11-14): a
  // destination from EVM stablecoins AND a source to EVM
  // stablecoins / Lightning, both via Satora — funded by an
  // ordinary Bitcoin send into an HTLC lock whose address
  // Fluid recomputes locally before sending, and refundable
  // by the user's own key after its timelock. Satora's
  // Bitcoin-source floors (20,000 sats; 10,000 to Polygon)
  // are disclosed in the review copy — not $1-class.
  // Lightning is a full endpoint (2026-11-14): a destination
  // from EVM stablecoins AND a source to EVM stablecoins /
  // Bitcoin mainnet, both via Satora, paid from the user's own
  // Lightning node. Arkade is a full endpoint (2026-11-14): a
  // destination from EVM stablecoins AND a source to Lightning
  // / EVM stablecoins, both via Satora.
  const swapDestNets = [...swapNets];
  const fromKey0 = (swapPre && swapNets.includes(swapPre.netKey)) ? swapPre.netKey
    : (viewKey === "tron" || viewKey === "solana" || viewKey === "sui" || viewKey === "lightning" || viewKey === "bitcoin" || viewKey === "ton" || viewKey === "near" || viewKey === "xrpl" || viewKey === "litecoin" || viewKey === "dogecoin" || viewKey === "bitcoincash" || viewKey === "cardano" || viewKey === "zcash" || viewKey === "dash" || viewKey === "stellar" || viewKey === "aptos" || viewKey === "stacks" || viewKey === "algorand" || viewKey === "tezos" || viewKey === "hedera") ? viewKey : (networkKey === "sepolia" ? "bsc" : networkKey);
  const toKey0 = fromKey0 === "base" ? "bsc" : "base";
  // §4.2: from a non-swappable family view the sheet still opens —
  // with a one-line caption, never a dead button.
  const swapViewCaption = (viewKey !== "all" && viewKey !== "evm" && !["tron", "solana", "sui", "lightning", "bitcoin", "ton", "near", "xrpl", "litecoin", "dogecoin", "bitcoincash", "cardano", "zcash", "dash", "stellar", "aptos", "stacks", "algorand", "tezos", "hedera"].includes(viewKey))
    ? `<p class="tag">Swaps run on EVM, Solana, Tron, Sui, TON, Lightning, Bitcoin, NEAR, XRP Ledger, Litecoin, Dogecoin, Bitcoin Cash, Cardano, Zcash, Dash, Stellar, Aptos, Stacks, Algorand, Tezos and Hedera — pick a source chain below.</p>` : "";
  openSheet(`<h3>Swap</h3>
    ${swapViewCaption}
    <label class="tag">From</label>
    <div style="display:flex;gap:8px">
      <button class="btn ghost" id="wFromNetBtn" style="flex:1.2;margin:6px 0">${esc(swapChainName(fromKey0))} ▾</button>
      <button class="btn ghost" id="wFromTokBtn" style="flex:1;margin:6px 0">Select token ▾</button>
    </div>
    <div id="wFromNetPick" class="hidden">
      <input id="wFromNetSearch" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="Search networks…" autocapitalize="none">
      <div id="wFromNetList" style="max-height:240px;overflow:auto"></div>
    </div>
    <div id="wFromPick" class="hidden">
      <input id="wFromSearch" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="Search name or symbol, or paste an address…" autocapitalize="none">
      <div id="wFromList" style="max-height:240px;overflow:auto"></div>
    </div>
    <input id="wAmt" data-autofocus inputmode="decimal" placeholder="Amount">
    <p class="tag" id="wFromBal" style="margin:2px 0 0"></p>
    <p class="tag" id="wAmtUsd" style="margin:2px 0 0"></p>
    <button class="btn ghost" id="wFlip">${icon("swap", "ic ic-sm")} Flip</button>
    <label class="tag">To</label>
    <div style="display:flex;gap:8px">
      <button class="btn ghost" id="wToNetBtn" style="flex:1.2;margin:6px 0">${esc(swapChainName(toKey0))} ▾</button>
      <button class="btn ghost" id="wToTokBtn" style="flex:1;margin:6px 0">Select token ▾</button>
    </div>
    <div id="wToNetPick" class="hidden">
      <input id="wToNetSearch" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="Search networks…" autocapitalize="none">
      <div id="wToNetList" style="max-height:240px;overflow:auto"></div>
    </div>
    <div id="wToPick" class="hidden">
      <input id="wToSearch" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="Search name or symbol, or paste an address…" autocapitalize="none">
      <div id="wToList" style="max-height:240px;overflow:auto"></div>
    </div>
    <div id="wDestWrap" class="hidden">
      <label class="tag" id="wDestLabel"></label>
      <input id="wDestAddr" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false">
    </div>
    <p class="tag hidden" id="wArkWarn" style="color:var(--warn);margin:8px 0 0"></p>
    <p class="tag hidden" id="wOneWayWarn" style="color:var(--warn);margin:8px 0 0"></p>
    <button class="btn" id="wRoutes">Get routes</button>
    <div id="wList"></div>
    <details id="wHow" style="margin:10px 0">
      <summary class="tag" style="cursor:pointer">How swaps work</summary>
      <p class="tag">One search across every Fluid chain (routes by Relay, Across, Mayan and Jupiter; Satora covers Bitcoin, Lightning and Arkade from EVM stablecoins, spends out of Arkade to Lightning and EVM stablecoins, spends out of Lightning to EVM stablecoins and Bitcoin — paid from your own Lightning wallet — and spends out of Bitcoin to EVM stablecoins and Lightning (Satora's minimums apply there: 20,000 sats, 10,000 to Polygon)). Cheapest = most received after fees; Fluid's fee is a small multiple of the route's cost, never more than 0.5% — and you approve the exact sentence before anything is signed.</p>
      <p class="tag">Total cost caps: $0.20 EVM · $1.50 Bitcoin · $0.30 Lightning · $0.30 Solana. Arkade routes cap at $0.20 total cost the same way.</p>
    </details>
    <div id="wConfirm" class="hidden">
      <p class="seed" id="wIntentText"></p>
      <button class="btn" id="wDo">Confirm &amp; swap</button>
    </div>
    <div id="wSatoraSwaps"></div>
    <div id="wMayanSwaps"></div>
    <div id="wOneClickSwaps"></div>
    <div id="wMoves"></div>
    <div id="wCctpAptos"></div>
    <div id="wSbtcPeg"></div>
    <div id="wGasFallback"></div>
    <div id="wMilestone"></div>
    <p class="msg err" id="wMsg"></p>`);
  // Jumper link-out REMOVED 2026-11-27 (owner's order —
  // discard all external link-outs; embedded only).
  const P = {
    from: { btn: "wFromTokBtn", panel: "wFromPick", search: "wFromSearch", list: "wFromList", netBtn: "wFromNetBtn", netPanel: "wFromNetPick", netSearch: "wFromNetSearch", netList: "wFromNetList" },
    to: { btn: "wToTokBtn", panel: "wToPick", search: "wToSearch", list: "wToList", netBtn: "wToNetBtn", netPanel: "wToNetPick", netSearch: "wToNetSearch", netList: "wToNetList" },
  };
  const pick = { from: null, to: null };
  // Network selection (audit P1-4): the network pickers get the
  // same search treatment as the token pickers — a button that
  // opens a searchable list — instead of native <select>s with
  // 90+ options. netSel is the single source of truth the rest of
  // the sheet reads (the old selects were read via .value in a
  // dozen places; they all read netSel now).
  const netSel = { from: fromKey0, to: toKey0 };
  // Destination/origin resolution for this sheet goes through
  // core's swapOwnAddressFor (DOT-walk repair, 2026-11-14):
  // each family resolves to its OWN derived address
  // (shape-validated), an EVM network key to the EVM address,
  // and an unresolvable family to null — an honest refusal,
  // never another family's address. The inline ternary this
  // replaces had no "polkadot" case, so Polkadot fell through
  // to the EVM address and the direct DOT route reached the
  // core gate with a destination it must refuse.
  const addrOf = (k) => swapOwnAddressFor(k, { evm: wallet.address, tron: tronAddr, solana: solAddr, sui: suiAddr, bitcoin: btcAddr, polkadot: dotAddr, ton: tonAddr, near: nearAddr, xrpl: xrpAddr, litecoin: ltcAddr, dogecoin: dogeAddr, bitcoincash: bchAddr, cardano: adaAddr, zcash: zecAddr, dash: dashAddr, stellar: stellarAddr, aptos: aptosAddr, stacks: stacksAddr, algorand: algoAddr, tezos: tezAddr, hedera: hbaAddr, arkade: arkSession && arkSession.address ? arkSession.address : null, cosmoshub: cosmosAddrs.cosmoshub, osmosis: cosmosAddrs.osmosis, noble: cosmosAddrs.noble, celestia: cosmosAddrs.celestia, injective: cosmosAddrs.injective, dydx: cosmosAddrs.dydx });
  function updateNetBtn(side) { $(P[side].netBtn).textContent = swapChainName(netSel[side]) + " ▾"; }
  function setNetValue(side, key) { netSel[side] = key; updateNetBtn(side); }
  function renderNetList(side) {
    const q = $(P[side].netSearch).value.trim().toLowerCase();
    const keys = (side === "to" ? swapDestNets : swapNets)
      .filter(k => !q || swapChainName(k).toLowerCase().includes(q) || k.toLowerCase().includes(q));
    $(P[side].netList).innerHTML = keys.length
      ? keys.map(k => `<button class="netitem" data-netpick="${side}" data-key="${esc(k)}"><span>${esc(swapChainName(k))}${k === netSel[side] ? " ✓" : ""}</span></button>`).join("")
      : `<p class="tag">No networks match.</p>`;
    document.querySelectorAll(`[data-netpick="${side}"]`).forEach(b => b.onclick = async () => {
      show(P[side].netPanel, false);
      await chooseNet(side, b.dataset.key);
    });
  }
  async function chooseNet(side, key) {
    setNetValue(side, key);
    show(P[side].panel, false);
    await ensureStableTokens(key); // discovered chains learn USDC/USDT lazily
    setPick(side, defaultTok(side, key));
    ensureSwapList(key);
    if (side === "to") syncDestRow();
    syncArkadeWarn();
    syncOneWayWarn();
  }
  function updatePickBtn(side) {
    const t = pick[side];
    $(P[side].btn).textContent = t ? `${t.verified === false ? "⚠ " : ""}${t.symbol} ▾` : "Select token ▾";
  }
  function setPick(side, t) {
    // Membership law (Ethuram, 2026-12-01): a pick must belong
    // to the token universe of the network selected on that
    // side. A token from another network's list can never
    // become the pick, so a side can never render an asset its
    // network does not have — Bitcoin's universe is BTC alone,
    // so no USDC, USDT or any other asset may ever appear on
    // the Bitcoin row, during search or after a quote loads.
    // A foreign pick attempt is refused whole: the standing
    // pick stays. (The flip handler's late list landing once
    // set a Base USDC pick under the Bitcoin network button —
    // this guard makes that class impossible, not just
    // unlikely.)
    if (t && !swapTokensFor(netSel[side]).some(x => String(x.address).toLowerCase() === String(t.address).toLowerCase())) return;
    pick[side] = t; updatePickBtn(side); show("wConfirm", false); $("wList").innerHTML = ""; pendingSwap = null; paintSwapAmtUsd(); paintSwapFromBal(); }
  // Live USD under the amount (2026-11-12; §155 repair,
  // 2026-11-18): the price resolves from, in order — the
  // symbol table, the pick's own list price, the held balance
  // row's resolved price for this chain+contract, and finally
  // a live by-contract fetch kicked from here (CoinGecko, then
  // DexScreener) that repaints the line when it lands. The
  // pre-§155 painter read only the first two, and both are
  // structurally empty for long-tail tokens (the symbol table
  // knows ~35 majors; every picker source hardcodes priceUSD
  // null) — so the line silently never rendered for exactly
  // the tokens the home screen was busy pricing (LADYS). No
  // price anywhere → the line stays empty, never a placeholder.
  const swapAmtPriceTried = new Set(); // `${netKey}:${addrLower}` — one fetch per pick per sheet
  function heldRowPriceUsd(netKey, t) {
    if (!t || !t.address || !NETWORKS[netKey]) return null;
    const rows = netKey === networkKey ? balances : ((evmChainState.get(netKey) || {}).rows || []);
    const b = rows.find(r => r.address && String(r.address).toLowerCase() === String(t.address).toLowerCase());
    return b ? evmRowPriceUsd(b, prices[NETWORKS[netKey].priceSym]) : null;
  }
  /* The From pick's held state, resolved from the SAME balance
   * state the Assets rows render (2026-11-26 defect A) — never
   * the execution gate's fresh read (swapBalanceOf stays
   * execution-only). Returns { amount, priceUsd, dp } or null
   * when that state is unsettled or failed: the line then reads
   * "Balance couldn't load" — never a blank, never a fake zero.
   * A settled read with no matching row is a true zero. */
  function swapHeldState(netKey, tok) {
    if (!tok) return null;
    const symPrice = () => Number(prices[tok.symbol]) || tok.priceUSD || null;
    if (NETWORKS[netKey]) {
      let rows;
      if (netKey === networkKey) {
        if (evmLoadFailed) return null;
        rows = balances;
      } else {
        const st = evmChainState.get(netKey);
        if (!st || st.status === "failed") return null;
        rows = st.rows || [];
      }
      const b = tok.native ? rows.find(r => !r.address)
        : rows.find(r => r.address && String(r.address).toLowerCase() === String(tok.address || "").toLowerCase());
      if (!b) return { amount: 0, priceUsd: tok.native ? (Number(prices[NETWORKS[netKey].priceSym]) || null) : (Number(tok.priceUSD) || null) };
      if (b.amount == null) return null;
      // EVM tokens price by contract only (2026-11-28): the
      // held row's own by-contract price, else the pick
      // entry's own by-contract list price — never the symbol
      // table (a same-symbol impostor must not inherit it).
      return { amount: b.amount, priceUsd: tok.native ? priceOfRow(b, prices[NETWORKS[netKey].priceSym]) : (evmRowPriceUsd(b, null) ?? (Number(tok.priceUSD) || null)) };
    }
    if (skipChainOf(netKey)) {
      if (!famLoaded.has("cosmos")) return null;
      const row = cosmosRows.find(r => r && r.key === netKey);
      if (!row || row.amount == null) return null;
      if (tok.native) return { amount: row.amount, priceUsd: symPrice() };
      const t = (row.tokens || []).find(x => x && x.denom === tok.address);
      if (!t) return { amount: 0, priceUsd: symPrice() };
      if (t.amount == null) return null;
      return { amount: t.amount, priceUsd: symPrice() };
    }
    const SCALARS = { bitcoin: [() => btcBal + btcTrBal, () => btcLoadFailed], litecoin: [() => ltcBal, () => ltcLoadFailed], dogecoin: [() => dogeBal, () => dogeLoadFailed], bitcoincash: [() => bchBal, () => bchLoadFailed], cardano: [() => adaBal, () => adaLoadFailed], zcash: [() => zecBal, () => zecLoadFailed], dash: [() => dashBal, () => dashLoadFailed] };
    if (SCALARS[netKey]) {
      const sc = SCALARS[netKey];
      if (!famLoaded.has(netKey) || sc[1]()) return null;
      return { amount: sc[0](), priceUsd: Number(prices[tok.symbol]) || null, dp: 8 };
    }
    if (netKey === "lightning") {
      // Only an already-booted session has Assets state; the
      // paint never boots one (booting stays an execution step).
      if (!lnSession) return null;
      try { return { amount: Number(lnSession.balance().spendableMsat || 0) / 1e11, priceUsd: Number(prices.BTC) || null, dp: 8 }; }
      catch { return null; }
    }
    const FAMROWS = { tron: tronBalances, solana: solBalances, sui: suiBalances, stellar: stellarBalances, ton: tonBalances, near: nearBalances, algorand: algoBalances, tezos: tezBalances, hedera: hbaBalances, xrpl: xrpBalances, polkadot: dotBalances, aptos: aptosBalances, stacks: stacksBalances };
    if (Object.prototype.hasOwnProperty.call(FAMROWS, netKey)) {
      if (!famLoaded.has(netKey)) return null;
      const rows = FAMROWS[netKey] || [];
      const idOf = (r) => netKey === "stacks" ? r.contract : r.address;
      const b = tok.native ? rows.find(r => !idOf(r))
        : rows.find(r => idOf(r) && String(idOf(r)) === String(tok.address || ""));
      if (!b) return { amount: 0, priceUsd: symPrice() };
      if (b.amount == null) return null;
      const px = netKey === "near" && b.symbol === "wNEAR" ? priceOfRow(b, prices.NEAR) : priceOfRow(b, prices[b.symbol]);
      return { amount: b.amount, priceUsd: px || symPrice() };
    }
    return null; // arkade (session-lazy by design) and anything unmapped
  }
  function paintSwapFromBal() {
    const el = $("wFromBal"); if (!el) return;
    const t = pick.from;
    if (!t) { el.textContent = ""; return; }
    const st = swapHeldState(netSel.from, t);
    el.textContent = st ? sheetBalanceLine(st.amount, t.symbol, st.priceUsd, st.dp || 6) : "Balance couldn't load";
  }
  function kickSwapAmtPrice(t) {
    const net = NETWORKS[netSel.from];
    if (!net || !t || !t.address || t.native) return;
    const ck = netSel.from + ":" + String(t.address).toLowerCase();
    if (swapAmtPriceTried.has(ck)) return;
    swapAmtPriceTried.add(ck);
    (async () => {
      let p = null;
      try {
        const m = await getCgContractPrices(net.chainId, [t.address]);
        p = m.get(String(t.address).toLowerCase()) ?? null;
      } catch { /* the DexScreener fallback below still runs */ }
      if (p == null) {
        const dexId = dexChainIdForEvmChain(net.chainId);
        if (dexId) {
          try {
            const info = await getDexScreenerTokenInfo(dexId, [t.address]);
            const d = info.get(t.address);
            if (d && d.priceUsd != null) p = d.priceUsd;
          } catch { /* stays unpriced — the line stays empty */ }
        }
      }
      if (p != null && pick.from === t) { t.priceUSD = p; paintSwapAmtUsd(); paintSwapFromBal(); }
      if (p == null) {
        // One delayed retry (§155 D1 follow-through): the first
        // attempt can die in the open-time request storm; if the
        // pick is unchanged when the delay lapses, the painter
        // re-kicks the fetch.
        setTimeout(() => {
          swapAmtPriceTried.delete(ck);
          if (pick.from === t) { paintSwapAmtUsd(); paintSwapFromBal(); }
        }, 20000);
      }
    })();
  }
  function paintSwapAmtUsd() {
    const el = $("wAmtUsd"); if (!el) return;
    const t = pick.from;
    // EVM picks price by contract only (2026-11-28): the held
    // row's by-contract price, then the pick entry's own
    // by-contract list price — the symbol table never prices
    // an EVM token here either. Other families keep the
    // symbol-first order their curated sets are built on.
    const px = t ? (NETWORKS[netSel.from]
      ? (heldRowPriceUsd(netSel.from, t) || Number(t.priceUSD) || null)
      : (Number(prices[t.symbol]) || t.priceUSD || heldRowPriceUsd(netSel.from, t) || null)) : null;
    if (t && px == null) kickSwapAmtPrice(t);
    el.textContent = amountUsdLine($("wAmt").value.trim(), px) || "";
  }
  $("wAmt").addEventListener("input", paintSwapAmtUsd);
  function defaultTok(side, netKey) {
    const toks = swapTokensFor(netKey);
    return side === "from" ? (toks.find(t => t.native) || toks[0]) : (toks.find(t => !t.native) || toks[0]);
  }
  function findTok(netKey, tok) {
    if (!tok) return null;
    return swapTokensFor(netKey).find(t => t.address.toLowerCase() === String(tok.address).toLowerCase()) || null;
  }
  // Bitcoin / Lightning destinations need a destination the wallet
  // can't derive from the seed alone: a Bitcoin address (defaulted
  // to the user's own Fluid SegWit address — quantum Phase 1,
  // 2026-12-06: SegWit hides the public key behind a hash until
  // first spend, Taproot publishes it in the address itself, so
  // SegWit is the default landing address; Taproot stays fully
  // available, and the Satora lanes' claim KEY is the Taproot key
  // regardless of which address the Bitcoin lands at) or a
  // Lightning invoice / address / LNURL the user pastes.
  function syncDestRow() {
    const tk = netSel.to;
    const wrap = $("wDestWrap"), inp = $("wDestAddr");
    if (tk === "bitcoin") {
      wrap.classList.remove("hidden");
      $("wDestLabel").textContent = "Bitcoin address to receive at — your Fluid SegWit address by default; you claim the Bitcoin with your own key";
      // A field still holding the OLD Taproot auto-fill (or an
      // invoice, or nothing) takes the new default; anything the
      // user typed or pasted themselves is left alone.
      let ownTr = null; try { ownTr = bitcoinTaprootAddress(wallet.mnemonic.phrase); } catch { /* stays editable */ }
      if (!inp.value || /^ln/i.test(inp.value) || (ownTr && inp.value === ownTr)) { inp.value = ""; try { inp.value = bitcoinAddress(wallet.mnemonic.phrase); } catch { /* stays editable */ } }
      inp.placeholder = "bc1q…";
    } else if (tk === "lightning") {
      wrap.classList.remove("hidden");
      $("wDestLabel").textContent = "Lightning destination — an amount-bearing invoice, a Lightning address, or an LNURL";
      if (/^bc1[qp]/i.test(inp.value)) inp.value = "";
      inp.placeholder = "lnbc… invoice, name@domain, or lnurl…";
    } else if (tk === "arkade") {
      wrap.classList.remove("hidden");
      $("wDestLabel").textContent = "Arkade address to receive at — your own Arkade wallet by default; the sats arrive as a lock you claim into it";
      if (/^bc1[qp]/i.test(inp.value) || /^ln/i.test(inp.value)) inp.value = "";
      inp.placeholder = "ark1…";
      if (!inp.value) {
        if (arkSession && arkSession.address) inp.value = arkSession.address;
        else {
          // Lazy boot, the exit flow's pattern: choosing the
          // destination is the user's own action, and the boot
          // fills their address in when it lands. Route search
          // never waits on it — a still-empty field simply asks
          // for the address, exactly like Bitcoin's row does.
          arkEnsureSession().then((s) => {
            const cur = $("wDestAddr");
            if (cur && netSel.to === "arkade" && !cur.value && s && s.address) cur.value = s.address;
          }).catch(() => { /* the field stays editable — any Arkade address can be pasted */ });
        }
      }
    } else {
      wrap.classList.add("hidden");
    }
  }
  // ALWAYS-WARN (Arkade, 2026-11-14): whenever Arkade is either
  // side of this swap, its honesty framing stands in the sheet —
  // the same class of copy the exit tab carries (a Bitcoin
  // layer-2, operator-assisted exits, expiring VTXOs), visible
  // before any route is searched, not buried in the review.
  function syncArkadeWarn(routes) {
    const el = $("wArkWarn"); if (!el) return;
    // Cheapest-entry (2026-11-14): a composition that passes
    // THROUGH Arkade as an intermediate carries the same
    // framing — the swap touches Arkade even when it is
    // neither endpoint. The search re-syncs with its results.
    const viaArkade = Array.isArray(routes) && routes.some(r => r?.provider === "arkade-offboard"
      || (r?.milestone?.legs || []).some(l => l.fromChainKey === "arkade" || l.toChainKey === "arkade"));
    if (netSel.from === "arkade" || netSel.to === "arkade" || viaArkade) {
      el.textContent = "⚠ Arkade is a Bitcoin layer-2 with operator-assisted exits: sats there sit in Arkade VTXOs under your own keys, exits back to Bitcoin mainnet are batched by the Arkade operator rather than sent on-chain directly, and unmaintained VTXOs expire — the Bitcoin bridge tab tracks your Arkade wallet.";
      el.classList.remove("hidden");
    } else el.classList.add("hidden");
  }
  // ONE-WAY PAUSE (§149, 2026-11-17): whenever the TO side
  // names a family Fluid cannot swap back out of, the pause
  // stands in the sheet BEFORE any search — the same
  // always-warn posture as Arkade's framing above. The
  // planner enforces the gate (core's swapInboundGate); this
  // line is the user being told why, never a silent absence.
  // The destination stays fully usable for hold/send/receive.
  function syncOneWayWarn() {
    const el = $("wOneWayWarn"); if (!el) return;
    if (swapInboundPaused(netSel.to)) {
      const dn = swapChainName(netSel.to);
      el.textContent = `⚠ Swaps into ${dn} are paused in Fluid: Fluid can't swap back out of ${dn} yet, so value swapped in could only leave again by a plain send to another wallet. You can still hold, send and receive on ${dn} as normal.`;
      el.classList.remove("hidden");
    } else el.classList.add("hidden");
  }
  // BTC-floor way-through: a sub-10,000-sat swap to Bitcoin mainnet
  // is refused by the swap route (Satora's settlement floor). That
  // floor belongs to the route, not to Fluid and not to Bitcoin:
  // Bitcoin the user holds can be sent at any amount. The sheet
  // turns the refusal into the Lightning alternative at the same
  // amount instead of a dead-end error. One tap switches the
  // destination network to Lightning and re-quotes; the destination
  // prefill uses the user's registered Lightning ADDRESS only —
  // never the own-node BOLT 12 offer, which Satora's creation path
  // cannot pay (it accepts invoice / address / LNURL only), so
  // offering it here would quote and then fail at creation.
  function paintBtcFloorWayThrough(floor) {
    const host = $("wList"); if (!host) return;
    host.innerHTML = `<div class="netitem" style="cursor:default">
        <span>That swap would land about <b>${Number(floor.netSats).toLocaleString("en-GB")} sats</b> on Bitcoin.<br>
        <small style="color:var(--dim)">Mainnet settlement on this swap route opens at 10,000 sats — that is the route's floor, not a Fluid minimum: Bitcoin you hold can be sent at any amount. Lightning settles this amount today, in seconds.</small></span>
      </div>
      <button class="btn" id="wBtcFloorLn" style="margin:8px 0">Swap to Lightning instead</button>`;
    $("wBtcFloorLn").onclick = async () => {
      setNetValue("to", "lightning");
      setPick("to", defaultTok("to", "lightning"));
      syncDestRow();
      const inp = $("wDestAddr");
      if (inp.value && !classifySatoraLightningDestination(inp.value)) inp.value = "";
      if (!inp.value) {
        try {
          const myName = localStorage.getItem("fluid_name");
          const hit = myName ? await resolveFluidName(myName).catch(() => null) : null;
          if (hit && hit.ln) inp.value = hit.ln;
        } catch { /* stays empty — guidance below */ }
      }
      if (inp.value) { searchRoutes(); }
      else { inp.focus(); msg("wMsg", "Lightning is selected with the same amount — paste the invoice or Lightning address to receive at, then tap Get routes.", true); }
    };
  }
  // LN->BTC floor way-through (2026-11-14): the DIRECT
  // Lightning -> Bitcoin pair opens at 10,000 sats (Satora's
  // floor for the pair), but the move itself does not — the
  // Bitcoin bridge tab composes Lightning -> Arkade -> Bitcoin
  // at any size the bridge pair serves (measured end-to-end at
  // ~211 sats total cost on 2,673 sats). The sheet turns the
  // refusal into that way-through instead of a dead end: one
  // tap lands on the bridge tab, where the composition lives.
  function paintLnBtcFloorWayThrough(floor) {
    const host = $("wList"); if (!host) return;
    host.innerHTML = `<div class="netitem" style="cursor:default">
        <span>Direct Lightning → Bitcoin swaps open at <b>${Number(floor.minSats).toLocaleString("en-GB")} sats</b> on this route.<br>
        <small style="color:var(--dim)">That floor belongs to the direct pair, not to the move: the Bitcoin bridge composes Lightning → Arkade → Bitcoin for smaller amounts (about 211 sats of total cost when it was measured on 2,673 sats).</small></span>
      </div>
      <button class="btn" id="wLnBtcBridge" style="margin:8px 0">Open the Bitcoin bridge instead</button>`;
    $("wLnBtcBridge").onclick = () => { closeSheet(true); goTab("bridge"); };
  }
  // Satora swaps in flight / history, inside this sheet (no new
  // surface): persisted swap ids are the recovery key; statuses are
  // polled from the server and rendered as text only (audit C1).
  function paintSatoraSwaps() {
    const host = $("wSatoraSwaps"); if (!host) return;
    const records = loadSatoraSwapRecords(localStorage);
    if (!records.length) { host.innerHTML = ""; return; }
    host.innerHTML = `<h4>Satora swaps</h4>` + records.map(r => `<p class="tag" data-satora-line="${esc(r.id)}"></p>`).join("");
    host.querySelectorAll("[data-satora-line]").forEach((el, i) => {
      const r = records[i];
      el.textContent = satoraSwapHistoryLine(r);
      // Arkade claim actions (2026-11-14): an EVM -> Arkade swap
      // whose VHTLC Satora has funded is claimed into the user's
      // own Arkade wallet (the bridge tab's claim machinery,
      // driven off this record); an Arkade -> EVM swap whose
      // EVM side Satora has locked is claimed under the user's
      // own claim signature (core's gasless claim). Buttons are
      // DOM nodes appended to the text-only line (audit C1).
      const claimable = !r.claimedAt && (r.status === "serverfunded" || r.status === "clientredeeming");
      if (claimable && r.destKey === "arkade" && r.vhtlc) {
        const b = document.createElement("button");
        b.className = "btn"; b.textContent = "Claim sats into my Arkade wallet";
        b.onclick = () => satoraClaimArkadeDest(r.id, b).catch((e) => toast(e.message || String(e)));
        el.appendChild(document.createTextNode(" ")); el.appendChild(b);
      } else if (claimable && r.sourceKey === "arkade" && r.destKey === "evm") {
        const b = document.createElement("button");
        b.className = "btn"; b.textContent = `Claim ${r.targetSymbol || "payout"} on ${swapChainName(r.destChainKey)}`;
        b.onclick = () => satoraClaimArkadeEvm(r.id, b).catch((e) => toast(e.message || String(e)));
        el.appendChild(document.createTextNode(" ")); el.appendChild(b);
      } else if (claimable && r.sourceKey === "lightning" && r.destKey === "evm") {
        // LN -> EVM claim (2026-11-14): the same gasless claim
        // under the user's own claim signature as the
        // Arkade-source lane (core serves both).
        const b = document.createElement("button");
        b.className = "btn"; b.textContent = `Claim ${r.targetSymbol || "payout"} on ${swapChainName(r.destChainKey)}`;
        b.onclick = () => satoraClaimLnEvm(r.id, b).catch((e) => toast(e.message || String(e)));
        el.appendChild(document.createTextNode(" ")); el.appendChild(b);
      } else if (claimable && !r.sourceKey && r.destKey === "bitcoin") {
        // EVM -> BTC claim (Part A, 2026-11-14): the shipped
        // lane's missing half — a client-built on-chain claim
        // keyed by the wallet's Taproot claim key (how these
        // records were created). The lock parameters are
        // recovered from Satora's current swap object and
        // verified in core against the record before anything
        // is built or broadcast.
        const b = document.createElement("button");
        b.className = "btn"; b.textContent = "Claim Bitcoin on-chain";
        b.onclick = () => satoraClaimEvmBtc(r.id, b).catch((e) => toast(e.message || String(e)));
        el.appendChild(document.createTextNode(" ")); el.appendChild(b);
      } else if (claimable && r.sourceKey === "bitcoin" && r.destKey === "evm") {
        // BTC -> EVM claim (Part B, 2026-11-14): the same
        // gasless claim under the user's own claim signature
        // as the other source lanes (core serves all three).
        const b = document.createElement("button");
        b.className = "btn"; b.textContent = `Claim ${r.targetSymbol || "payout"} on ${swapChainName(r.destChainKey)}`;
        b.onclick = () => satoraClaimBtcEvm(r.id, b).catch((e) => toast(e.message || String(e)));
        el.appendChild(document.createTextNode(" ")); el.appendChild(b);
      } else if (claimable && r.sourceKey === "lightning" && r.destKey === "bitcoin") {
        // LN -> BTC claim (2026-11-14): a client-built on-chain
        // claim — core builds + signs the HTLC spend from the
        // record's own lock parameters; the funding output is
        // read from the explorer at the recomputed address.
        const b = document.createElement("button");
        b.className = "btn"; b.textContent = "Claim Bitcoin on-chain";
        b.onclick = () => satoraClaimLnBtc(r.id, b).catch((e) => toast(e.message || String(e)));
        el.appendChild(document.createTextNode(" ")); el.appendChild(b);
      }
      // Bitcoin-source refund (Part B, 2026-11-14): a funded
      // swap Satora could not complete, or one whose refund
      // time has passed unclaimed, is refunded by the user's
      // OWN key from this list — a script-path spend of the
      // lock's timelock leaf, built and bounds-checked in
      // core. Shown only when the record proves funding
      // (fundTxHash) and the refund is actually available.
      if (r.sourceKey === "bitcoin" && r.fundTxHash && !r.claimedAt && !r.refundedAt
        && (r.status === "serverwontfund" || r.status === "expired" || Math.floor(Date.now() / 1000) >= Number(r.btcRefundLocktime || Infinity))) {
        const b = document.createElement("button");
        b.className = "btn"; b.textContent = "Refund my Bitcoin";
        b.onclick = () => satoraRefundBtcSource(r.id, b).catch((e) => toast(e.message || String(e)));
        el.appendChild(document.createTextNode(" ")); el.appendChild(b);
      }
      // EVM-source collaborative refund (2026-11-14): a funded
      // EVM-source record whose state carries the collaborative
      // path is refunded from this list — core refreshes the
      // state, pins Satora's refund terms to the creation
      // record, and runs the path the server names (the
      // coordinator path signs + lets Satora broadcast, gasless;
      // the direct path broadcasts refundBySig from the user's
      // own wallet after an on-chain dry run). A record whose
      // earlier refund broadcast evidently did not land (its
      // polled state is refund-available again) offers the
      // button again; the executor's own guards stop a true
      // double refund.
      const rPhase = satoraSwapPhase(r.status);
      // Unilateral timelock refund (2026-11-14): once the
      // record's refund timelock has passed, a refund-available
      // EVM-source record's primary action is the depositor's
      // OWN refund — no server cooperation, broadcast from the
      // user's wallet (which pays the funding chain's gas) after
      // core gates BOTH conditions (fresh refund-available phase
      // + the lock chain's own clock at/past the timelock) and
      // dry-runs the call. This is also the recovery for a
      // record whose earlier collaborative broadcast evidently
      // never landed: post-timelock it reaches this path. The
      // wall clock here only decides which button PAINTS; the
      // executor's chain-clock check is the gate. Pre-timelock,
      // collaborative states keep the collaborative button
      // below — the two never present as primary together.
      const rTimelockPassed = Number.isInteger(Number(r.refundLocktime)) && Number(r.refundLocktime) > 0
        && Math.floor(Date.now() / 1000) >= Number(r.refundLocktime);
      if (!r.sourceKey && r.fundTxHash && !r.claimedAt && rTimelockPassed
        && (rPhase.phase === "refund-available" || (r.htlcKind === "native" && rPhase.phase !== "complete" && rPhase.phase !== "refunded"))) {
        const b = document.createElement("button");
        b.className = "btn"; b.textContent = "Refund my locked tokens (timelock reached)";
        b.onclick = () => satoraRefundEvmUnilateral(r.id, b).catch((e) => toast(e.message || String(e)));
        el.appendChild(document.createTextNode(" ")); el.appendChild(b);
      } else if (!r.sourceKey && r.fundTxHash && !r.claimedAt && rPhase.refundPath === "collaborative"
        && (!r.refundedAt || rPhase.phase === "refund-available")) {
        const b = document.createElement("button");
        b.className = "btn"; b.textContent = "Refund my locked tokens";
        b.onclick = () => satoraRefundEvmCollab(r.id, b).catch((e) => toast(e.message || String(e)));
        el.appendChild(document.createTextNode(" ")); el.appendChild(b);
      }
    });
  }
  // Claim an EVM -> Arkade swap's funded VHTLC into the user's
  // own Arkade wallet: the bridge claim construction, with the
  // funded state read from the indexer (the ground truth), not
  // from the swap's status string.
  // The claim itself, shared by the swaps-list button below
  // and the milestone runner's intermediate-Arkade-leg
  // completion (cheapest-entry, 2026-11-14): the funded state
  // is read from the indexer (the ground truth), the payout
  // is claimed into the user's own Arkade wallet, and the
  // claimed amount is persisted on the record — the
  // milestone advancer reads claimedSats from it when the
  // claim already happened outside the runner. Returns
  // { txId, claimedSats }, or null when Satora hasn't funded
  // the lock yet.
  async function satoraClaimArkadeDest(id, btn) {
    const record = loadSatoraSwapRecords(localStorage).find((r) => r.id === id);
    if (!record || !record.vhtlc) return;
    if (btn) btn.disabled = true;
    toast("Claiming into your Arkade wallet…");
    const res = await claimSatoraArkadeDestRecord(record);
    if (!res) { toast("Satora hasn't funded the Arkade lock yet — try again in a few minutes."); if (btn) btn.disabled = false; return; }
    paintSatoraSwaps();
    toast(`Claimed ${Number(res.claimedSats).toLocaleString()} sats into your Arkade wallet ✓`);
  }
  // Claim an LN -> EVM swap's payout under the user's own
  // claim signature — the same core claim as the Arkade-source
  // lane, under its Lightning-source name.
  async function satoraClaimLnEvm(id, btn) {
    const record = loadSatoraSwapRecords(localStorage).find((r) => r.id === id);
    if (!record) return;
    if (btn) btn.disabled = true;
    toast("Claiming your payout…");
    const res = await claimSatoraLnEvmSwap(record, { phrase: wallet.mnemonic.phrase });
    record.claimTxId = res.txHash || null;
    record.claimedAt = Date.now();
    if (res.status) record.status = res.status;
    record.updatedAt = Date.now();
    saveSatoraSwapRecord(localStorage, record);
    paintSatoraSwaps();
    toast(record.htlcKind === "native"
      ? "Payout claimed ✓ — the RBTC sits in your RIF Relay smart wallet on Rootstock, the contract wallet your own Fluid key controls there."
      : "Payout claimed ✓ — it lands at your own address on the destination chain.");
  }
  // Claim an LN -> BTC swap's on-chain HTLC: the funding
  // output is read from the explorer at the HTLC address the
  // record's own lock parameters recompute to (never an
  // address the server merely names), the claim transaction
  // is built + signed in core from those same parameters, and
  // the broadcast is a plain Bitcoin send. Claiming reveals
  // the swap secret, which settles the held Lightning payment
  // — that is the swap completing, stated in the review copy.
  async function satoraClaimLnBtc(id, btn) {
    const record = loadSatoraSwapRecords(localStorage).find((r) => r.id === id);
    if (!record || record.destKey !== "bitcoin" || !record.btcHtlcAddress) return;
    if (btn) btn.disabled = true;
    const identity = satoraSwapClaimKey(wallet.mnemonic.phrase, record.index);
    const address = satoraBtcHtlcAddress({
      hashLock160Hex: record.btcHashLock, claimPkXonly: identity.claimPk,
      serverRefundPkXonly: record.btcServerRefundPk, refundLocktime: record.refundLocktime,
    });
    if (!address || address !== record.btcHtlcAddress) { toast("This swap's Bitcoin lock doesn't recompute from its record — refusing to claim."); if (btn) btn.disabled = false; return; }
    const utxos = await fetchBtcUtxos(address).catch(() => null);
    const want = Math.round(Number(record.netTargetRaw) || 0);
    const utxo = (utxos || []).find(u => Number(u.value) === want) || (utxos || [])[0];
    if (!utxo) { toast("Satora hasn't funded the Bitcoin lock yet — try again in a few minutes."); if (btn) btn.disabled = false; return; }
    const fees = await getBtcFeeRateInfo().catch(() => null);
    const built = buildSatoraBtcHtlcClaimTx({
      fundingTxId: utxo.txid, fundingVout: utxo.vout, htlcAmountSats: Number(utxo.value),
      hashLock160Hex: record.btcHashLock, claimPkXonly: identity.claimPk,
      serverRefundPkXonly: record.btcServerRefundPk, refundLocktime: record.refundLocktime,
      secretKeyHex: identity.secretKeyHex, preimageHex: identity.secretHex,
      destinationAddress: record.destInput, feeRateSatPerVb: fees?.rate || 5,
    });
    toast("Broadcasting your Bitcoin claim…");
    const txid = await broadcastBitcoinTx(built.txHex);
    record.claimTxId = txid;
    record.claimedAt = Date.now();
    record.updatedAt = Date.now();
    saveSatoraSwapRecord(localStorage, record);
    paintSatoraSwaps();
    toast(`Claimed ${Number(built.claimAmountSats).toLocaleString()} sats to your Bitcoin address ✓`);
  }
  // Claim an EVM -> BTC swap's on-chain HTLC (Part A,
  // 2026-11-14): these records were created keyed by the
  // wallet's Taproot claim key (satoraClaimKey) but never
  // persisted the BTC lock parameters, so the current swap
  // object is fetched from Satora and verified in core
  // against the record — the hash lock must be this swap's
  // own, the claim key this wallet's Taproot key, and the
  // HTLC address must recompute to the address recorded at
  // creation — before the claim transaction is built from
  // the verified parameters, paying the record's own claim
  // address. Lazy and user-driven, like the Arkade claim.
  async function satoraClaimEvmBtc(id, btn) {
    const record = loadSatoraSwapRecords(localStorage).find((r) => r.id === id);
    if (!record || record.destKey !== "bitcoin" || !record.btcHtlcAddress) return;
    if (btn) btn.disabled = true;
    const phrase = wallet.mnemonic.phrase;
    const identity = satoraSwapClaimKey(phrase, record.index);
    const taproot = satoraTaprootClaimKey(phrase);
    const data = await fetchSatoraSwapStatus(record.id).catch(() => null);
    if (!data) { toast("Satora's swap state couldn't be read just now — try again in a few minutes."); if (btn) btn.disabled = false; return; }
    const check = checkSatoraEvmBtcClaim(record, data, { claimPk: taproot.claimPk });
    if (!check.ok) { toast(check.reason); if (btn) btn.disabled = false; return; }
    const utxos = await fetchBtcUtxos(check.btcHtlcAddress).catch(() => null);
    if (!utxos) { toast("The Bitcoin lock's balance couldn't be read just now — try again in a few minutes."); if (btn) btn.disabled = false; return; }
    const fees = await getBtcFeeRateInfo().catch(() => null);
    let built;
    try {
      built = buildSatoraEvmBtcClaim({ record, swap: data, utxos, identity, taproot, destinationAddress: record.destInput, feeRateSatPerVb: fees?.rate || 5 });
    } catch (e) { toast(e.message || String(e)); if (btn) btn.disabled = false; return; }
    toast("Broadcasting your Bitcoin claim…");
    const txid = await broadcastBitcoinTx(built.txHex);
    record.claimTxId = txid;
    record.claimedAt = Date.now();
    record.updatedAt = Date.now();
    saveSatoraSwapRecord(localStorage, record);
    paintSatoraSwaps();
    toast(`Claimed ${Number(built.claimAmountSats).toLocaleString()} sats to your Bitcoin address ✓`);
  }
  // Claim a BTC -> EVM swap's payout under the user's own
  // claim signature — the same core claim as the other
  // source lanes, under its Bitcoin-source name.
  async function satoraClaimBtcEvm(id, btn) {
    const record = loadSatoraSwapRecords(localStorage).find((r) => r.id === id);
    if (!record) return;
    if (btn) btn.disabled = true;
    toast("Claiming your payout…");
    const res = await claimSatoraBtcEvmSwap(record, { phrase: wallet.mnemonic.phrase });
    record.claimTxId = res.txHash || null;
    record.claimedAt = Date.now();
    if (res.status) record.status = res.status;
    record.updatedAt = Date.now();
    saveSatoraSwapRecord(localStorage, record);
    paintSatoraSwaps();
    toast(record.htlcKind === "native"
      ? "Payout claimed ✓ — the RBTC sits in your RIF Relay smart wallet on Rootstock, the contract wallet your own Fluid key controls there."
      : "Payout claimed ✓ — it lands at your own address on the destination chain.");
  }
  // Refund a Bitcoin-source swap's expired lock with the
  // user's OWN key (Part B, 2026-11-14): the lock address is
  // recomputed from the record's own fields first (never an
  // address the server merely names), the lock's UTXO is
  // read from the explorer at that address, and core builds
  // the timelock-leaf spend — bounds-checked by construction
  // (one input, one output to the user's own Bitcoin
  // address, fee out of the lock, locktime set) and refused
  // before the refund time. If the lock is already empty,
  // Satora has claimed or reclaimed it — stated plainly.
  async function satoraRefundBtcSource(id, btn) {
    const record = loadSatoraSwapRecords(localStorage).find((r) => r.id === id);
    if (!record || record.sourceKey !== "bitcoin" || !record.fundTxHash) return;
    if (btn) btn.disabled = true;
    const phrase = wallet.mnemonic.phrase;
    const identity = satoraSwapClaimKey(phrase, record.index);
    const address = satoraBtcSourceHtlcAddress({
      hashLock160Hex: record.btcHashLock, serverClaimPkXonly: record.btcServerPk,
      userRefundPkXonly: identity.claimPk, refundLocktime: record.btcRefundLocktime,
    });
    if (!address || address !== record.btcHtlcAddress) { toast("This swap's Bitcoin lock doesn't recompute from its record — refusing to refund."); if (btn) btn.disabled = false; return; }
    const utxos = await fetchBtcUtxos(address).catch(() => null);
    const utxo = (utxos || []).find(u => String(u.txid) === String(record.fundTxHash))
      || (utxos || []).find(u => Number(u.value) === Number(record.fromAmount)) || (utxos || [])[0];
    if (!utxo) { toast("The Bitcoin lock is empty — Satora has already claimed it, or the funding hasn't landed yet."); if (btn) btn.disabled = false; return; }
    const fees = await getBtcFeeRateInfo().catch(() => null);
    let built;
    try {
      built = buildSatoraBtcHtlcRefundTx({
        fundingTxId: utxo.txid, fundingVout: utxo.vout, htlcAmountSats: Number(utxo.value),
        hashLock160Hex: record.btcHashLock, serverClaimPkXonly: record.btcServerPk,
        userRefundPkXonly: identity.claimPk, refundLocktime: record.btcRefundLocktime,
        secretKeyHex: identity.secretKeyHex, destinationAddress: btcAddr,
        feeRateSatPerVb: fees?.rate || 5,
      });
    } catch (e) { toast(e.message || String(e)); if (btn) btn.disabled = false; return; }
    toast("Broadcasting your Bitcoin refund…");
    const txid = await broadcastBitcoinTx(built.txHex);
    record.refundTxId = txid;
    record.refundedAt = Date.now();
    record.updatedAt = Date.now();
    saveSatoraSwapRecord(localStorage, record);
    paintSatoraSwaps();
    toast(`Refunded ${Number(built.refundAmountSats).toLocaleString()} sats to your Bitcoin address ✓`);
  }
  // Refund a funded EVM-source swap collaboratively (2026-11-14):
  // core refreshes the swap's state, pins Satora's refund terms
  // to the creation record before anything is signed, and runs
  // the path the server names — the coordinator path (Fluid
  // signs the CollabRefund authorisation; Satora co-signs and
  // broadcasts, gasless) or the direct path (the server's Refund
  // signature, broadcast as refundBySig from the user's own
  // wallet after the dry run accepts it). The refund returns
  // the locked WBTC/tBTC to the user's own address on the
  // funding chain — the record is only marked refunded on the
  // broadcast's tx hash.
  async function satoraRefundEvmCollab(id, btn) {
    const record = loadSatoraSwapRecords(localStorage).find((r) => r.id === id);
    if (!record || record.sourceKey || !record.fundTxHash) return;
    if (btn) btn.disabled = true;
    try {
      const updated = await executeSatoraCollabRefundEvmSwap(wallet, record, localStorage, (t) => toast(t));
      paintSatoraSwaps();
      toast(updated.refundPathUsed === "coordinator"
        ? "Refund complete ✓ — Satora broadcast it, and the locked WBTC/tBTC is back at your own address."
        : "Refund broadcast ✓ — the locked WBTC/tBTC returns to your own address on the funding chain.");
    } catch (e) { toast(e.message || String(e)); if (btn) btn.disabled = false; }
  }
  // Refund a funded EVM-source swap UNILATERALLY (2026-11-14):
  // after the refund timelock, the depositor's own refund() call
  // on the swap's HTLC — no Satora cooperation at all. Core
  // gates eligibility on BOTH the fresh refund-available phase
  // and the lock chain's own clock at/past the timelock, pins
  // every term to the creation record, takes the amount from
  // the swap object's recorded lock amount, dry-runs the exact
  // call against the HTLC, and only then broadcasts it from
  // the user's own wallet — which pays the funding chain's gas
  // (the toast says so up front via the progress line). The
  // refund returns the locked WBTC/tBTC to the user's own
  // address; the record is marked refunded only on the
  // broadcast's tx hash.
  async function satoraRefundEvmUnilateral(id, btn) {
    const record = loadSatoraSwapRecords(localStorage).find((r) => r.id === id);
    if (!record || record.sourceKey || !record.fundTxHash) return;
    if (btn) btn.disabled = true;
    try {
      await executeSatoraUnilateralRefundEvmSwap(wallet, record, localStorage, (t) => toast(t));
      paintSatoraSwaps();
      toast(record.htlcKind === "native"
        ? "Refund broadcast ✓ — the locked RBTC returns to your own Rootstock account; you paid Rootstock's gas for the call."
        : "Refund broadcast ✓ — the locked WBTC/tBTC returns to your own address on the funding chain; you paid that chain's gas for the call.");
    } catch (e) { toast(e.message || String(e)); if (btn) btn.disabled = false; }
  }
  // Claim an Arkade -> EVM swap's payout under the user's own
  // claim signature (core verifies the claim key against the
  // creation record and bounds-checks the redeem calldata
  // before signing).
  async function satoraClaimArkadeEvm(id, btn) {
    const record = loadSatoraSwapRecords(localStorage).find((r) => r.id === id);
    if (!record) return;
    if (btn) btn.disabled = true;
    toast("Claiming your payout…");
    const res = await claimSatoraArkadeEvmSwap(record, { phrase: wallet.mnemonic.phrase });
    record.claimTxId = res.txHash || null;
    record.claimedAt = Date.now();
    if (res.status) record.status = res.status;
    record.updatedAt = Date.now();
    saveSatoraSwapRecord(localStorage, record);
    paintSatoraSwaps();
    toast(record.htlcKind === "native"
      ? "Payout claimed ✓ — the RBTC sits in your RIF Relay smart wallet on Rootstock, the contract wallet your own Fluid key controls there."
      : "Payout claimed ✓ — it lands at your own address on the destination chain.");
  }
  paintSatoraSwaps();
  pollSatoraSwapStatuses(localStorage).then(() => paintSatoraSwaps()).catch(() => {});
  // Mayan swaps in flight / history, same conventions: the
  // source transaction hash is the recovery key; statuses are
  // polled from Mayan's explorer and rendered as text only.
  function paintMayanSwaps() {
    const host = $("wMayanSwaps"); if (!host) return;
    const records = loadMayanSwapRecords(localStorage);
    if (!records.length) { host.innerHTML = ""; return; }
    host.innerHTML = `<h4>Mayan swaps</h4>` + records.map(r => `<p class="tag" data-mayan-line="${esc(r.id)}"></p>`).join("");
    host.querySelectorAll("[data-mayan-line]").forEach((el, i) => { el.textContent = mayanSwapHistoryLine(records[i]); });
  }
  paintMayanSwaps();
  pollMayanSwapStatuses(localStorage).then(() => paintMayanSwaps()).catch(() => {});
  // 1Click swaps in flight / history, same conventions: the
  // deposit address is the recovery key; statuses are polled
  // from 1Click and rendered as text only. After the deposit
  // there is nothing for the user to sign — the rows are
  // informational, and a refunded swap says so plainly.
  function paintOneClickSwaps() {
    const host = $("wOneClickSwaps"); if (!host) return;
    const records = loadOneClickSwapRecords(localStorage);
    if (!records.length) { host.innerHTML = ""; return; }
    host.innerHTML = `<h4>1Click swaps</h4>` + records.map(r => `<p class="tag" data-oneclick-line="${esc(r.id)}"></p>`).join("");
    host.querySelectorAll("[data-oneclick-line]").forEach((el, i) => { el.textContent = oneClickSwapHistoryLine(records[i]); });
  }
  paintOneClickSwaps();
  pollOneClickSwapStatuses(localStorage).then(() => paintOneClickSwaps()).catch(() => {});
  // Canonical-bridge moves in flight / ready, same conventions:
  // the persisted record is the whole state (the wait is the
  // protocol's clock), rendered as text only.
  function paintBridgeMoves() {
    const host = $("wMoves"); if (!host) return;
    const records = loadBridgeMoveRecords(localStorage);
    if (!records.length) { host.innerHTML = ""; return; }
    host.innerHTML = `<h4>Bridge moves</h4>` + records.map(r => `<p class="tag" data-move-line="${esc(r.id)}"></p>`).join("");
    host.querySelectorAll("[data-move-line]").forEach((el, i) => { el.textContent = bridgeMoveHistoryLine(records[i]); attachMoveClaimUi(el, records[i]); });
    refreshMoveClaimStates(() => paintBridgeMoves());
  }
  paintBridgeMoves();
  // CCTP-Aptos crossings in flight, same conventions: the
  // persisted record is the whole state (the wait is Circle's
  // attestation clock), rendered as text only. The driver
  // advances them while the sheet is open; the unlock driver
  // advances them otherwise.
  function paintCctpAptosSwaps() {
    const host = $("wCctpAptos"); if (!host) return;
    const records = loadCctpAptosRecords(localStorage);
    if (!records.length) { host.innerHTML = ""; return; }
    host.innerHTML = `<h4>CCTP moves to and from Aptos</h4>` + records.map(r => `<p class="tag" data-cctpaptos-line="${esc(r.id)}"></p>`).join("");
    host.querySelectorAll("[data-cctpaptos-line]").forEach((el, i) => { el.textContent = cctpAptosHistoryLine(records[i]); });
  }
  paintCctpAptosSwaps();
  advanceCctpAptosRecords(wallet, { storage: localStorage, onRecord: (rec) => syncPendingSwapHistory("cctp-aptos", rec) }).then(() => paintCctpAptosSwaps()).catch(() => {});
  // sBTC peg moves in flight, same conventions: the persisted
  // record is the whole state (the wait is the peg's own clock
  // — Bitcoin confirmations in, the signers' payout out),
  // rendered as text only. Phases advance from protocol
  // evidence alone (see core's driver).
  function paintSbtcPegMoves() {
    const host = $("wSbtcPeg"); if (!host) return;
    const records = loadSbtcPegRecords(localStorage);
    if (!records.length) { host.innerHTML = ""; return; }
    host.innerHTML = `<h4>sBTC peg moves</h4>` + records.map(r => `<p class="tag" data-sbtcpeg-line="${esc(r.id)}"></p>`).join("");
    host.querySelectorAll("[data-sbtcpeg-line]").forEach((el, i) => { el.textContent = sbtcPegHistoryLine(records[i]); });
  }
  paintSbtcPegMoves();
  advanceSbtcPegRecords(wallet, { storage: localStorage, onRecord: (rec) => syncPendingSwapHistory("sbtc-peg", rec) }).then(() => paintSbtcPegMoves()).catch(() => {});
  // Gas-fallback two-step swaps, same conventions: the persisted
  // record is the recovery key; a record whose first leg landed
  // surfaces its line plus the one-tap "Complete the swap"
  // button (the user holds the native token throughout — the
  // completion is a fresh same-chain swap, signed on tap).
  // recordEvmApprovalGfb lives at app scope (lifted in the
  // DOT-walk repair, 2026-11-14) — the home pending-swap
  // card's resume path records approvals through it too.
  function paintGasFallbackSwaps() {
    const host = $("wGasFallback"); if (!host) return;
    const records = loadGasFallbackRecords(localStorage);
    if (!records.length) { host.innerHTML = ""; return; }
    host.innerHTML = `<h4>Two-step swaps</h4>` + records.map(r => `<p class="tag" data-gfb-line="${esc(r.id)}"></p>`).join("");
    host.querySelectorAll("[data-gfb-line]").forEach((el, i) => {
      const r = records[i];
      el.textContent = gasFallbackHistoryLine(r);
      if (gasFallbackNeedsAction(r)) {
        const b = document.createElement("button");
        b.className = "btn";
        b.textContent = "Complete the swap";
        b.onclick = async () => {
          if (swapRunsByRecord.has("gasfallback:" + r.id)) return;
          b.disabled = true;
          holdSwapRun("gasfallback:" + r.id);
          try {
            await completeGasFallbackSwap(wallet, r.id, (t) => msg("wMsg", t, true), { storage: localStorage, onApprove: recordEvmApprovalGfb, tabId: TAB_ID });
            msg("wMsg", "Swap complete ✓");
            rescanAfterActivity();
          } catch (e) { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the sheet */ } msg("wMsg", humanizeTxError(e)); rescanAfterActivity(); }
          try { const fresh = loadGasFallbackRecords(localStorage).find(x => x.id === r.id); if (fresh) syncPendingSwapHistory("gasfallback", fresh); } catch { /* history never blocks the sheet */ }
          releaseSwapRun("gasfallback:" + r.id);
          paintGasFallbackSwaps();
        };
        el.appendChild(document.createTextNode(" "));
        el.appendChild(b);
      }
    });
  }
  paintGasFallbackSwaps();
  advanceGasFallbackRecords(localStorage).then(() => paintGasFallbackSwaps()).catch(() => {});
  // Milestone composed swaps (Stage 1, 2026-11-13), same
  // conventions: the persisted record is the recovery key; a
  // record whose last leg landed surfaces its line plus the
  // one-tap "Complete the swap" button (the user holds the
  // previous leg's asset throughout — the completion is a
  // fresh quote of the next leg, signed on tap).
  function paintMilestoneSwaps() {
    const host = $("wMilestone"); if (!host) return;
    const records = loadMilestoneRecords(localStorage);
    if (!records.length) { host.innerHTML = ""; return; }
    host.innerHTML = `<h4>Milestone swaps</h4>` + records.map(r => `<p class="tag" data-ms-line="${esc(r.id || "")}"></p>`).join("");
    host.querySelectorAll("[data-ms-line]").forEach((el, i) => {
      const r = records[i];
      el.textContent = milestoneHistoryLine(r);
      if (milestoneNeedsAction(r)) {
        const b = document.createElement("button");
        b.className = "btn";
        b.textContent = "Complete the swap";
        b.onclick = async () => {
          if (swapRunsByRecord.has("milestone:" + r.id)) return;
          b.disabled = true;
          holdSwapRun("milestone:" + r.id);
          try {
            // A record passing through Arkade (cheapest-entry,
            // 2026-11-14) resumes through the Arkade
            // injections, with the session loaded first so the
            // runner can re-resolve the legs' Arkade address —
            // this tap is the user action that loads it.
            const touchesArkade = (r.legs || []).some(l => l.fromChainKey === "arkade" || l.toChainKey === "arkade");
            if (touchesArkade) { try { await arkEnsureSession(); } catch { /* the runner parks the Arkade leg with the reason */ } }
            const epoch = lockEpoch; // pause-on-lock (audit WS2 F6): a lock mid-run parks the composition before its next signature
            await completeMilestoneSwap(wallet, r.id, (t) => msg("wMsg", t, true), { storage: localStorage, onApprove: recordEvmApprovalGfb, payInvoice: payLnSwapInvoice, ...milestoneArkadeInjections(), arkadeAddress: arkSession?.address || null, onLegBroadcast: (rec) => syncPendingSwapHistory("milestone", rec), shouldStop: () => lockEpoch !== epoch, tabId: TAB_ID });
            msg("wMsg", "Swap complete ✓");
            rescanAfterActivity();
          } catch (e) { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the sheet */ } msg("wMsg", humanizeTxError(e)); rescanAfterActivity(); }
          try { const fresh = loadMilestoneRecords(localStorage).find(x => x.id === r.id); if (fresh) syncPendingSwapHistory("milestone", fresh); } catch { /* history never blocks the sheet */ }
          releaseSwapRun("milestone:" + r.id);
          paintMilestoneSwaps();
        };
        el.appendChild(document.createTextNode(" "));
        el.appendChild(b);
      }
    });
  }
  paintMilestoneSwaps();
  advanceMilestoneRecords(localStorage, { arkadeClaimPayout: milestoneArkadeInjections().arkadeClaimPayout }).then(() => paintMilestoneSwaps()).catch(() => {});
  function renderPickList(side) {
    const netKey = netSel[side];
    const q = $(P[side].search).value.trim().toLowerCase();
    const toks = swapTokensFor(netKey);
    // Relevance-ranked by core (walk D2-minor): an exact symbol
    // match always lists first — "BTCB" must never sit below
    // BTCBAM. Blank query keeps the curated-first list order.
    const list = rankPickerTokens(toks, q).slice(0, 80);
    const entry = swapLists.get(netKey);
    // If this chain's list was never fetched and no fetch is
    // running or failed, start one now: an open picker showing
    // "still loading" always has a live fetch behind it, and the
    // settle listener below repaints the moment it lands (walk
    // D1). In-flight fetches are deduped inside ensureSwapList,
    // so re-renders cost nothing; a FAILED entry is never
    // auto-retried — the user taps Retry.
    if (!entry || (!entry.full && !entry.failed)) ensureSwapList(netKey).catch(() => {});
    const rowHtml = list.map(t => `<button class="netitem" data-pick="${side}" data-addr="${esc(t.address)}">
          <span>${t.verified === false ? "⚠ " : ""}${esc(t.symbol)}${t.address ? trustChipHtml(netKey, t.address) : ""}<br><small style="color:var(--dim)">${esc(t.name || "")}</small></span>
          <span>${t.priceUSD != null ? usd(t.priceUSD) : ""}</span></button>`).join("");
    const state = pickerListState(entry, list.length);
    $(P[side].list).innerHTML =
      state === "rows" ? rowHtml
      : state === "rows-stale" ? rowHtml + `<p class="tag">That's the built-in list — the full token list couldn't load.</p><button class="btn ghost" data-retry-list="${side}">Retry the full list</button>`
      : state === "failed" ? `<p class="tag">The full token list couldn't load — check your connection and try again.</p><button class="btn ghost" data-retry-list="${side}">Retry</button>`
      : state === "nomatch" ? `<p class="tag">No tokens match.</p>`
      : `<p class="tag">No tokens match — the full token list is still loading.</p>`;
    document.querySelectorAll(`[data-pick="${side}"]`).forEach(b => b.onclick = () => {
      const t = swapTokensFor(netKey).find(x => x.address === b.dataset.addr);
      if (t) setPick(side, t);
      show(P[side].panel, false);
    });
    document.querySelectorAll(`[data-retry-list="${side}"]`).forEach(b => b.onclick = () => {
      // Back to the honest loading state at once; the settle
      // listener repaints with whatever the retry brings.
      const cur = swapLists.get(netKey);
      if (cur) swapLists.set(netKey, { tokens: cur.tokens, full: false, failed: false });
      renderPickList(side);
      ensureSwapList(netKey).catch(() => {});
    });
  }
  // Walk D1 (2026-11-13): when a chain's full token list settles —
  // lands OR fails — while a picker for that chain is open,
  // repaint the picker with what arrived. No further typing is
  // needed, and a failure replaces "still loading" with the
  // failure + retry state instead of hanging forever. DISPLAY
  // ONLY: this re-renders the picker's own list from the settled
  // token universe; it never reads or writes balances, so a late
  // arrival can never resurrect a spent balance.
  const offSwapListSettled = onSwapListSettled((key) => {
    for (const side of ["from", "to"]) {
      if (netSel[side] !== key) continue;
      const panel = $(P[side].panel);
      if (!panel) { offSwapListSettled(); return; } // this sheet's DOM is gone — stop listening
      if (!panel.classList.contains("hidden")) renderPickList(side);
    }
  });
  const prevSheetCloseHook = sheetCloseHook;
  sheetCloseHook = () => { offSwapListSettled(); if (prevSheetCloseHook) { try { prevSheetCloseHook(); } catch { /* chained hooks stay isolated */ } } };
  for (const side of ["from", "to"]) {
    $(P[side].btn).onclick = () => {
      const opening = $(P[side].panel).classList.contains("hidden");
      show(P.from.panel, false); show(P.to.panel, false);
      show(P.from.netPanel, false); show(P.to.netPanel, false);
      if (opening) { show(P[side].panel, true); renderPickList(side); }
    };
    $(P[side].search).addEventListener("input", () => renderPickList(side));
    $(P[side].netBtn).onclick = () => {
      const opening = $(P[side].netPanel).classList.contains("hidden");
      show(P.from.panel, false); show(P.to.panel, false);
      show(P.from.netPanel, false); show(P.to.netPanel, false);
      if (opening) { show(P[side].netPanel, true); renderNetList(side); }
    };
    $(P[side].netSearch).addEventListener("input", () => renderNetList(side));
  }
  setPick("from", defaultTok("from", fromKey0));
  setPick("to", defaultTok("to", toKey0));
  syncDestRow();
  syncArkadeWarn();
  syncOneWayWarn();
  // Detail preselect (item F): apply the tapped token as the From
  // pick — instantly when the picker's base list already carries
  // it, else once the chain's full list lands. A token the picker
  // never learns leaves the default pick standing.
  if (swapPre && swapPre.netKey === fromKey0) {
    // The deferred apply (once the full list lands) carries
    // the same identity guard as the flip handler's: it may
    // only land while the From pick is still the sheet's own
    // initial default — a pick the user made in the meantime
    // is never yanked back to the preselect.
    const initialFromPick = pick.from;
    const applyPre = () => {
      const t = swapPre.address == null
        ? swapTokensFor(fromKey0).find(x => x.native)
        : findTok(fromKey0, swapPre);
      if (t) { setPick("from", t); return true; }
      return false;
    };
    if (!applyPre()) ensureSwapList(fromKey0).then(() => { if (pick.from === initialFromPick) applyPre(); });
  }
  ensureStableTokens(fromKey0).then(() => ensureSwapList(fromKey0));
  ensureStableTokens(toKey0).then(() => ensureSwapList(toKey0));
  $("wFlip").onclick = async () => {
    const fn = netSel.from, tn = netSel.to;
    // Every family flips freely (2026-11-14): Bitcoin and
    // Lightning are sources AND destinations since Part B /
    // the Lightning-source build — no receive-only family
    // remains in the sheet.
    const fTok = pick.from, tTok = pick.to;
    setNetValue("from", tn); setNetValue("to", fn);
    show(P.from.panel, false); show(P.to.panel, false);
    show(P.from.netPanel, false); show(P.to.netPanel, false);
    await ensureStableTokens(tn); await ensureStableTokens(fn);
    setPick("from", findTok(tn, tTok) || defaultTok("from", tn));
    setPick("to", findTok(fn, fTok) || defaultTok("to", fn));
    // Deferred full-list upgrade of the picks THIS flip just
    // set: when a chain's full token list lands, the base
    // entry is swapped for the full-list entry of the SAME
    // token. Guarded by identity — network AND pick object
    // must still be exactly what this flip left. Unguarded,
    // the late completion overwrote a From pick the user had
    // already changed: flip out of Base/USDC, set Bitcoin/BTC,
    // and when the Base list landed the sheet silently
    // re-picked USDC under the Bitcoin network button, so the
    // From row read "Bitcoin / USDC" once routes loaded
    // (Stellar demo defect, 2026-12-01).
    const flipFromPick = pick.from, flipToPick = pick.to;
    ensureSwapList(tn).then(() => { const nt = findTok(tn, tTok); if (nt && netSel.from === tn && pick.from === flipFromPick) setPick("from", nt); });
    ensureSwapList(fn).then(() => { const nt = findTok(fn, fTok); if (nt && netSel.to === fn && pick.to === flipToPick) setPick("to", nt); });
    syncDestRow();
    syncArkadeWarn();
    syncOneWayWarn();
    msg("wMsg", "");
  };
  // Refusal-diagnosis cadence (repair batch, 2026-11-15): the
  // standing refusal for THIS sheet's last diagnosed search —
  // { key, failures, lastAt, message }. The diagnosis cascade
  // (floor ladder + market probes) re-ran on every re-search of
  // a refused pair — the sheet re-searches on a short cadence
  // while it sits open — and the 2026-11-14 walk measured the
  // cascade re-firing about every 20 s, hot enough on a
  // degraded network to starve the page. A repeat search of
  // the SAME pair + amount inside the driver's lengthening
  // backoff (refusalRecheckDue: 60 s, 120 s, then a 300 s cap,
  // counted in consecutive refusals) now re-shows the standing
  // text and runs no probes at all; a search that FINDS routes
  // clears the state (the driver's progress-clears-it rule).
  let refusalDiagState = null;
  const searchRoutes = async () => {
    const mySearch = ++routeSearchSeq;
    const stale = () => mySearch !== routeSearchSeq;
    // A route search is user activity (DOT-walk repair,
    // 2026-11-14): stamping the clock here — and in the
    // unlock handler — keeps the auto-lock from firing
    // inside a search the user is actively waiting on.
    lastActivity = Date.now();
    await ensureStableTokens(netSel.from);
    await ensureStableTokens(netSel.to);
    if (stale()) return;
    // The pre-flight above awaits the network; a lock that
    // landed inside it owns the screen now (the sheet is
    // already closed) — abandon silently instead of reading
    // the nulled session wallet below, which threw
    // "Cannot read properties of null (reading 'address')"
    // as a raw "Route search failed" on the walked build.
    if (!wallet) return;
    const fromKey = netSel.from, toKey = netSel.to;
    const fromTok = pick.from, toTok = pick.to;
    const amount = $("wAmt").value.trim();
    show("wConfirm", false); pendingSwap = null;
    // A fresh search replaces the previous search's results
    // outright (re-walk FIX-B, 2026-11-14): the route list
    // and its Arkade warning clear HERE, at search start,
    // so no settle path — success, no-route, or error — can
    // leave a stale executable card standing above the new
    // search's own answer (the walked build left a $10
    // "Swap now" card above the $5 no-route note in the
    // same sheet). The success path rebuilds the list.
    $("wList").innerHTML = "";
    syncArkadeWarn([]);
    if (!fromTok || !toTok || !amount || Number(amount) <= 0) return msg("wMsg", "Pick both tokens and enter an amount to swap.");
    if (fromKey === toKey && fromTok.address.toLowerCase() === toTok.address.toLowerCase())
      return msg("wMsg", "Pick two different tokens — swapping a token for itself does nothing.");
    // Canonical-bridge Move (2026-11-15): for an exact
    // bridged-form pair the pair's true 1:1 is the canonical
    // bridge, and a market swap — which prices the two forms
    // differently — is the loss, not a route. The sheet
    // presents the Move INSTEAD of searching market quotes.
    // No pair is listed today (the table emptied 2026-11-17
    // when the LADYS pair proved invalid), so every route —
    // LADYS Arbitrum → Ethereum included — falls through to
    // the market quote search below.
    const mvPair = movePairForRoute(fromKey, fromTok.address, toKey, toTok.address);
    if (mvPair) {
      msg("wMsg", "");
      $("wList").innerHTML = `<div class="netitem" style="cursor:default">
          <span><b>Move to ${esc(NETWORKS[mvPair.toChainKey]?.name || "Ethereum")} — 1:1</b><br>
          <small style="color:var(--dim)">${esc(mvPair.symbol)} on ${esc(NETWORKS[mvPair.fromChainKey]?.name || "")} is the canonical bridged form of ${esc(mvPair.symbol)} on ${esc(NETWORKS[mvPair.toChainKey]?.name || "")}: the bridge redeems it 1:1, so a market swap (which prices the two forms differently) is never the right tool here. The move takes about 7 days — Arbitrum's challenge period — and costs only the Arbitrum network fee. Fluid adds no fee.</small></span>
        </div>
        <button class="btn" id="wMoveBtn" style="margin:8px 0">Move to ${esc(NETWORKS[mvPair.toChainKey]?.name || "Ethereum")}</button>`;
      $("wMoveBtn").onclick = () => openMoveSheet(mvPair, null, amount);
      return;
    }
    // The sBTC peg (gap #11, 2026-11-15): BTC ↔ sBTC is the
    // same canonical-bridge shape — the peg redeems 1:1, so
    // the sheet presents the Move INSTEAD of any market quote
    // (a market price for sBTC against BTC would be the loss,
    // not a route). No Fluid fee: the peg has no fee surface.
    const pegPair = sbtcPegPairForRoute(fromKey, fromTok.address, toKey, toTok.address);
    if (pegPair) {
      msg("wMsg", "");
      const pegIn = pegPair.direction === "in";
      $("wList").innerHTML = `<div class="netitem" style="cursor:default">
          <span><b>${pegIn ? "Move BTC to sBTC on Stacks" : "Move sBTC back to Bitcoin"} — 1:1</b><br>
          <small style="color:var(--dim)">${pegIn
            ? "sBTC is Bitcoin's canonical form on Stacks: the sBTC peg mints it 1:1 against your BTC deposit and redeems it 1:1 on the way back, so a market swap is never the right tool here. The move takes about 10–30 minutes (the signers sweep within ~3 Bitcoin blocks) and Fluid adds no fee. The peg is held by a threshold of Stacks signers — the move sheet states the current threshold, read live."
            : "The sBTC peg redeems sBTC for BTC at exactly 1:1, so a market swap is never the right tool here. The move takes about an hour (the signers pay out after ~6 Bitcoin blocks) and Fluid adds no fee. The peg is held by a threshold of Stacks signers — the move sheet states the current threshold, read live."}</small></span>
        </div>
        <button class="btn" id="wPegBtn" style="margin:8px 0">${pegIn ? "Move to Stacks (sBTC)" : "Move to Bitcoin"}</button>`;
      $("wPegBtn").onclick = () => openSbtcPegSheet(pegPair.direction, amount);
      return;
    }
    try {
      // Route-preview decision (2026-11-14, walk defect D2): the
      // search is balance-free discovery — no balance pre-flight
      // stands in front of it, so an unfunded wallet previews the
      // same routes, cards and prices a funded one sees. Balance
      // is enforced only at execution (swapExecutionGate, at the
      // review step and again in the Confirm handler).
      msg("wMsg", "Searching routes across chains…", true);
      // addrOf is the sheet-scope resolver defined beside
      // netSel above (swapOwnAddressFor — see its comment).
      // Address book for milestone composition (address-book
      // lift, 2026-11-14, universal-composability §7.1): an
      // intermediate chain of a composed route settles to the
      // user's OWN address on that chain, so the search carries
      // every family's address alongside the endpoints. EVERY
      // entry below is derived from THIS wallet's seed — the
      // EVM address, tronAddr / solAddr / suiAddr (derived at
      // unlock), the wallet's own SegWit address (quantum
      // Phase 1: composed routes settle BTC to the pubkey-hiding
      // account by default, not Taproot), and the
      // Arkade session's address when that session has already
      // booted this session (the book never boots Arkade as a
      // side effect of a search, and carries no entry for it
      // until then). No external, provider or Fluid address
      // can be in this book by construction — it is assembled
      // only from these derived values.
      const addressBook = { tron: tronAddr, solana: solAddr, sui: suiAddr, polkadot: dotAddr, ton: tonAddr, near: nearAddr, xrpl: xrpAddr, litecoin: ltcAddr, dogecoin: dogeAddr, bitcoincash: bchAddr, cardano: adaAddr, zcash: zecAddr, dash: dashAddr, algorand: algoAddr, tezos: tezAddr, hedera: hbaAddr, stellar: stellarAddr, aptos: aptosAddr, stacks: stacksAddr, cosmoshub: cosmosAddrs.cosmoshub, osmosis: cosmosAddrs.osmosis, noble: cosmosAddrs.noble, celestia: cosmosAddrs.celestia, injective: cosmosAddrs.injective, dydx: cosmosAddrs.dydx };
      for (const k of Object.keys(NETWORKS)) addressBook[k] = wallet.address;
      if (btcAddr) addressBook.bitcoin = btcAddr;
      if (arkSession && arkSession.address) addressBook.arkade = arkSession.address;
      // Satora destinations take their destination from the input
      // row: the Bitcoin address (defaulted to the user's SegWit
      // address), the pasted Lightning invoice / address / LNURL,
      // or the Arkade address (defaulted to the user's own Arkade
      // wallet once its session has booted — the search itself
      // never boots it or waits on it).
      let destInput = "";
      if (toKey === "bitcoin" || toKey === "lightning" || toKey === "arkade") {
        destInput = ($("wDestAddr").value || "").trim();
        if (toKey === "bitcoin" && !destInput) { try { destInput = bitcoinAddress(wallet.mnemonic.phrase); } catch { /* handled below */ } }
        if (toKey === "arkade" && !destInput && arkSession && arkSession.address) destInput = arkSession.address;
        if (!destInput) return msg("wMsg", toKey === "bitcoin" ? "Enter the Bitcoin address to receive at." : toKey === "arkade" ? "Enter the Arkade address to receive at — your own Arkade address fills in here once the Arkade wallet loads." : "Paste the Lightning invoice, Lightning address or LNURL to pay first.");
        if (toKey === "lightning" && classifyLightningTarget(destInput).kind === "fluid-name") {
          // Completion audit §5.6.3 — Satora as a name consumer: a
          // registered Lightning ADDRESS passes through as the swap
          // destination; a registered node OFFER gets a plain refusal
          // (Satora pays invoices, addresses and LNURLs — it cannot
          // pay a raw BOLT 12 offer).
          const hit = await resolveFluidName(destInput).catch(() => null);
          const t = hit ? lightningTargetForNameEntry(hit) : null;
          if (!t) return msg("wMsg", "That Fluid name has no Lightning address or node offer in the registry.");
          if (t.kind === "offer") return msg("wMsg", "That name receives through its own Fluid node's offer — this swap pays Lightning invoices, addresses and LNURLs, and can't pay a raw offer. Pay the offer directly from the Lightning panel instead (Wallet tab → Lightning).");
          destInput = t.value;
        }
      }
      // Cheapest-entry wallet-state input (2026-11-14): the
      // one-time Lightning first-receive channel cost counts
      // in route ranking only when this wallet's OWN Lightning
      // node is live and reports no channel yet. An unknown
      // state (node not started) never charges it — the flag
      // is a fact about the node, not a guess.
      let lnFirstReceive = false;
      if (toKey === "lightning" && lnSession) { try { lnFirstReceive = lnSession.channels().length === 0; } catch { lnFirstReceive = false; } }
      const swapArgs = {
        fromChainKey: fromKey, toChainKey: toKey,
        fromTokenAddress: fromTok.address, toTokenAddress: toTok.address,
        fromAmount: swapAmountToRaw(amount, fromTok.decimals),
        fromAddress: addrOf(fromKey),
        toAddress: (toKey === "bitcoin" || toKey === "lightning" || toKey === "arkade") ? destInput : addrOf(toKey),
        addresses: addressBook,
        lightningFirstReceive: lnFirstReceive,
      };
      let routes = null, routeErr = null;
      try { routes = await getSwapRoutes(swapArgs); } catch (e) { routeErr = e; }
      if (stale()) return; // a newer search owns the sheet now
      if (!routes || !routes.length) {
        // A no-quote failure gets a diagnosed answer, not the bare
        // router error: core probes the pair at climbing sizes and,
        // for a non-hub token, probes whether the token has any
        // market at all (diagnoseNoRouteSwap), so the sheet states
        // WHICH honest case this is — below the pair's minimum, no
        // market for the token, or no route for the pair yet. A
        // transport failure (rate limit, network) keeps its own
        // error below: probing it would burn quota and mislabel it.
        // Bitcoin/Lightning destinations keep their Satora copy.
        if (toKey !== "bitcoin" && toKey !== "lightning" && toKey !== "arkade" && fromKey !== "arkade" && fromKey !== "lightning" && fromKey !== "bitcoin" && (!routeErr || isNoQuoteSwapError(routeErr))) {
          // Cadence gate (repair batch, 2026-11-15): the same
          // pair + amount refused moments ago re-shows its
          // standing diagnosis — the cascade does not re-run
          // inside the backoff window.
          const refusalKey = [fromKey, toKey, fromTok.address, toTok.address, amount].join("|");
          if (!refusalRecheckDue(refusalDiagState, refusalKey)) return msg("wMsg", refusalDiagState.message);
          try {
            msg("wMsg", "No route at that size — checking what would work…", true);
            const verdict = await diagnoseNoRouteSwap(swapArgs, {
              fromDecimals: fromTok.decimals,
              fromPriceUsd: Number(prices[fromTok.symbol]) || fromTok.priceUSD || null,
              // The search's own error rides in (FIX-B,
              // 2026-11-14): a rail-confirmed floor it
              // carries (Chainflip's sub-minimum refusal)
              // is the refusal's floor — no probe or price
              // needed to state what the rail itself said.
              searchError: routeErr,
            });
            if (stale()) return;
            // A composed-leg floor is stated by the message
            // itself, in the LEG's own asset — it is never
            // re-rendered here in the swap's FROM token.
            const floorText = verdict.floor?.found && !verdict.composedLeg ? `${fmt(verdict.floor.amountHuman)} ${fromTok.symbol}${Number(verdict.floor.usd) > 0 ? ` (≈ $${Number(verdict.floor.usd).toFixed(0)})` : ""}` : "";
            const nativeSymbol = (swapTokensFor(fromKey).find(t => t.native) || {}).symbol || "";
            const refusalText = formatSwapNoRouteMessage({
              fromSymbol: fromTok.symbol, toSymbol: toTok.symbol,
              amountText: `${amount} ${fromTok.symbol}`,
              verdict, floorText, nativeSymbol,
              destName: swapChainName(toKey),
            });
            refusalDiagState = {
              key: refusalKey,
              failures: refusalDiagState && refusalDiagState.key === refusalKey ? refusalDiagState.failures + 1 : 1,
              lastAt: Date.now(),
              message: refusalText,
            };
            return msg("wMsg", refusalText);
          } catch { /* diagnosis is best-effort — the plain messages below still apply */ }
        }
        if (routeErr) throw routeErr;
        return msg("wMsg", "No route found for that pair and amount. Try a different pair or a larger amount.");
      }
      refusalDiagState = null; // progress clears the refusal cadence (repair batch, 2026-11-15)
      const ranked = rankSwapRoutes(routes, Number(toTok.priceUSD) || null).slice(0, 3);
      msg("wMsg", "");
      // Honest badging (2026-11-13 global repair): CHEAPEST /
      // FASTEST are claims about a route the user can actually
      // take. When at least one listed route is executable, the
      // pills are computed over the EXECUTABLE rows only — a
      // non-executable route (no signable steps) never wears a
      // pill while a usable route sits unbadged below it (the
      // Milestone screenshot defect). When nothing listed is
      // executable, every row is disabled with its reason and no
      // pills render at all: since the 2026-11-14 core ranking
      // fix (matrix sweep Family A), rankSwapRoutes itself
      // assigns cheapest/fastest among executable routes only,
      // so core's flags are simply absent in that case.
      const execResults = ranked.map(r => swapRouteExecutable(r));
      const execFlags = execResults.map(e => e.ok);
      const anyExec = execFlags.some(Boolean);
      let cheapestExec = -1, fastestExec = -1;
      if (anyExec) {
        for (let i = 0; i < ranked.length; i++) {
          if (!execFlags[i]) continue;
          if (cheapestExec < 0 || ranked[i].netUsd > ranked[cheapestExec].netUsd) cheapestExec = i;
          // FASTEST is a speed claim, gated by the staged-swap
          // speed standard (2026-11-13): only an executable route
          // estimated at ≤90s may wear it. A slower route — e.g.
          // an ~8-minute composition — never presents as fast;
          // if nothing qualifies, no FASTEST pill is shown.
          if ((Number(ranked[i].durationSec) || Infinity) <= 90 && (fastestExec < 0 || ranked[i].durationSec < ranked[fastestExec].durationSec)) fastestExec = i;
        }
      }
      $("wList").innerHTML = ranked.map((r, i) => {
        const ex = execResults[i];
        const badges = anyExec
          ? `${i === cheapestExec ? '<span class="pill">CHEAPEST</span> ' : ""}${i === fastestExec ? '<span class="pill">FASTEST</span> ' : ""}`
          : `${r.cheapest ? '<span class="pill">CHEAPEST</span> ' : ""}${r.fastest ? '<span class="pill">FASTEST</span> ' : ""}`;
        const recv = fmt(swapRawToAmount(r.toAmount, toTok.decimals));
        return `<button class="${ex.ok ? "netitem routecard" : "netitem"}" data-route="${i}" ${ex.ok ? "" : "disabled style=\"opacity:.45\""}>
            <span>${badges}${recv} ${esc(toTok.symbol)}<br><small style="color:var(--dim)">${esc(swapRouteName(r))} · ${swapDurationText(r.durationSec)} · ${esc(routeCardCostLine(r))}${r.usdMismatch ? " · ⚠ quoted value disagrees with the market price" : ""}</small>${r.entryCost ? `<br><small style="color:var(--warn)">Includes the one-time ${Number(r.entryCost.sats).toLocaleString()} sats Lightning channel opening — counted because your Lightning wallet has no channel yet; after it, receives cost no opening.</small>` : ""}${r.provider === "skip" && r.skip?.relayFee ? `<br><small style="color:var(--warn)">Includes the CCTP relay fee for this quote: ${fmt(swapRawToAmount(r.skip.relayFee.raw, 6))} USDC${r.skip.relayFee.usd ? ` (≈ ${usd(r.skip.relayFee.usd)})` : ""} — charged by the relay network, not by Fluid; it is already inside the amount you receive above.</small>` : ""}${(r.provider === "milestone" || r.provider === "oneclick") && (Number(r.durationSec) || 0) > 90 ? `<br><small style="color:var(--warn)">Slow route — about ${swapDurationText(r.durationSec)} in total${r.provider === "oneclick" ? " after your deposit confirms on its own network" : ""}, above the 1–1.5 minute staged-swap standard. No faster ${r.provider === "oneclick" ? "route" : "composition"} was found for this pair.</small>` : ""}${r.provider === "satora" && satoraRifDisclosureLines(r).length ? `<br><small style="color:var(--warn)">${esc(satoraRifDisclosureLines(r).join(" "))}</small>` : ""}${r.provider === "cctp-aptos" ? `<br><small style="color:var(--warn)">${esc(cctpAptosDisclosureLines(r).join(" "))}</small>` : ""}${r.provider === "bitflow" ? `<br><small style="color:var(--warn)">${esc(bitflowDisclosureLines(r).join(" "))}</small>` : ""}${(r.provider === "tinyman" || r.provider === "pact") ? `<br><small style="color:var(--warn)">${esc(algoDisclosureLines(r).join(" "))}</small>` : ""}</span>
            <span style="text-align:right"><b>${esc(routeCardReceiveLine(r))}</b>${ex.ok ? '<br><span class="swapcta">Swap now ›</span>' : ""}</span></button>
          ${ex.ok ? "" : `<p class="tag" style="margin:2px 0 8px">${esc(ex.reason)}</p>`}`;
      }).join("");
      syncArkadeWarn(ranked);
      document.querySelectorAll("[data-route]").forEach(b => b.onclick = async () => {
        if (b.disabled) return;
        const r = ranked[Number(b.dataset.route)];
        pendingSwap = { route: r, fromKey, toKey, fromTok, toTok, amount, offeredCount: ranked.length };
        // Token-trust re-check (§146, 2026-11-17): the search
        // gate ran at quote time; a token flagged SINCE the
        // quote is stopped here, before the review and before
        // anything can sign. Only the scam refusal is handled
        // — the check otherwise fails open by design.
        try { await assertSwapTokensNotScam({ fromChainKey: fromKey, toChainKey: toKey, fromTokenAddress: fromTok.address, toTokenAddress: toTok.address }); }
        catch (e) { if (e && e.scamBlocked) { pendingSwap = null; return msg("wMsg", e.message); } throw e; }
        // Execution balance gate (2026-11-14): preview ends here.
        // A fresh read decides whether Confirm may arm — a short
        // or unreadable balance leaves the review on screen with
        // the plain line and Confirm disabled, and no provider
        // branch below runs, so nothing on this path can sign.
        msg("wMsg", "Checking your balance…", true);
        const gate0 = await swapExecutionGate(fromKey, fromTok, amount);
        if (!gate0.ok) {
          $("wIntentText").textContent = gate0.line;
          $("wDo").disabled = true;
          show("wConfirm"); msg("wMsg", "");
          return;
        }
        msg("wMsg", "");
        // THATGUY01 WAVE 3 (2026-11-30): the balance this
        // gate just read is the freshest in-session figure
        // there is — keep it as the snapshot core's Solana
        // affordability gates may judge by when their own
        // execution-time reads all fail on a slow connection
        // (his phone: the review read the balance fine, the
        // gate's fresh read died, and the swap refused).
        // Native SOL sources only: the gates judge the
        // NATIVE balance, and gate0's figure for a token
        // input is the token's balance, not SOL's.
        pendingSwap.solSnapshot = (fromKey === "solana" && fromTok.native && gate0.have != null && Number.isFinite(gate0.have))
          ? { address: solAddr, lamports: String(Math.round(gate0.have * 1e9)), atMs: Date.now() }
          : null;
        if (r.provider === "satora") {
          // Receivability gate first (Lightning): an invoice paying
          // the user's own channel-less Lightning wallet is blocked
          // before any review is offered.
          if (toKey === "lightning") {
            // Completion audit §5.6/Phase 0.5: if the node has never
            // been booted this session, boot it now so the gate
            // judges with the real node id + receivable (and can
            // recognise a JIT invoice through its local record). A
            // failed boot doesn't block the swap — the gate then
            // runs exactly as it did before this build.
            if (!lnSession) { try { await lnEnsureSession("bitcoin"); } catch { /* gate falls back */ } }
            let jit = null;
            try { jit = lnJitGateContext(parseBolt11(destInput)); } catch { jit = null; }
            const gate = checkSatoraLightningReceivability({
              destInput,
              ownNodeId: lnSession ? lnSession.nodeId : null,
              ownReceivableMsat: lnSession ? lnSession.balance().receivableMsat : null,
              jit,
            });
            if (!gate.ok) { pendingSwap = null; show("wConfirm", false); return msg("wMsg", gate.reason); }
          }
          // The Satora review sentence is self-contained (full fee
          // stack + destination + refund truth in core's words), so
          // it replaces the generic disclosure below; Confirm is
          // live — confirming runs the executor, which re-verifies
          // the creation record, the funding payload and the
          // Permit2 witness field by field before signing.
          // Arkade-source routes carry their own sentence (the
          // VHTLC recompute + refund + layer-2 framing).
          $("wIntentText").textContent = r.satora?.sourceKey === "arkade"
            ? formatSatoraArkadeSourceIntent({ route: r })
            : r.satora?.sourceKey === "lightning"
              ? formatSatoraLnSourceIntent({ route: r })
              : r.satora?.sourceKey === "bitcoin"
                ? formatSatoraBtcSourceIntent({ route: r })
                : formatSatoraSwapIntent({ route: r, destInput });
          $("wDo").disabled = false;
          show("wConfirm"); msg("wMsg", "");
          return;
        }
        $("wDo").disabled = false;
        // Fluid's own fee, disclosed as its own clause in the confirm
        // sentence, priced by the fee model (a markup on the route's
        // own cost, capped at 0.5% — core's two-pass search set the
        // rate) and recomputed from THIS final quote's own numbers —
        // never a typed-in number. Every rail states the fee it will
        // actually take on the route itself (platformFeeUsd, with
        // platformFeeCollecting saying whether it collects at all —
        // Relay, for instance, may skip dust-sized fees and says
        // so), and each provider branch below discloses exactly that
        // figure. No fee is disclosed on a route that will not
        // charge it.
        let platformFeeUsd = null, platformFeePct = null;
        if (r.provider === "relay" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if (r.provider === "across" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // Across states the fee it will actually take in its
          // quote (platformFeeUsd, parsed from fees.total's app
          // component) and collects it inside the fill — disclose
          // exactly that figure, like Relay's.
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if (r.provider === "jupiter" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // Jupiter deducts the fee from the swap's OUTPUT inside
          // the aggregator program; core derived the charged figure
          // from the final build's own gross-vs-net output
          // (platformFeeUsd) — disclose exactly that figure, like
          // Across's.
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if (r.provider === "milestone" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // Milestone composite: core summed EVERY leg's fee
          // (each leg collects its own through its own rail —
          // Relay App Fees, Mayan referrer, and the like)
          // into platformFeeUsd at quote time — disclose
          // exactly that figure, like the gas-fallback's.
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if (r.provider === "gasfallback" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // Gas-fallback composite: core summed BOTH legs' fees
          // under the law into platformFeeUsd at quote time —
          // disclose exactly that figure, like Mayan's.
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if (r.provider === "mayan" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // Mayan states the fee it will actually take in the
          // final quote's own referrerFeeUsd (paid in the source
          // asset on a Swift, in destination USDC on a Fast
          // MCTP) — disclose exactly that figure, like Across's.
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if (r.provider === "satora" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // Satora states the fee it takes in the quote itself
          // (core computed platformFeeUsd from the quote's own
          // fluidFeeSats at the fetched BTC price) — disclose
          // exactly that figure, like Across's.
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if (r.provider === "sunswap" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // SunSwap states the fee it will take as the
          // output-side skim (core computed platformFeeUsd from
          // the router quote's own gross output at the law's
          // bps) — disclose exactly that figure, like
          // Jupiter's (its fee also comes out of the output).
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if (r.provider === "cetus" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // Cetus takes the fee as an overlay skimmed from the
          // swap's OUTPUT by the aggregator (core computed
          // platformFeeUsd from the final quote's own
          // overlayFee at the quote's own output price, the
          // overlay itself pinned to the law's arithmetic in
          // parseCetusRoute) — disclose exactly that figure,
          // like Jupiter's (its fee also comes out of the
          // output).
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if (r.provider === "oneclick" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // 1Click states the fee it will take inside the
          // charged quote itself (the echoed appFees), and core
          // verified that echo field-by-field against the fee
          // law before this route could be picked — disclose
          // exactly that figure, like Across's.
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if (r.provider === "skip" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // Skip states the fee it will take inside the swap
          // hook's affiliate memo (its measured 75/25 split,
          // inverted by core's transform), and core
          // echo-verified that memo field-by-field against
          // the fee law before this route could be picked —
          // disclose exactly that figure, like 1Click's.
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if (r.provider === "openocean" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // OpenOcean takes the fee out of the swap's OUTPUT
          // inside the built transaction; core measured the
          // exact delta between the fee-free and fee builds
          // and echo-verified it against the dialled rate
          // before this route could be picked (platformFeeUsd
          // is that measured delta) — disclose exactly that
          // figure, like Jupiter's (its fee also comes out of
          // the output).
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if (r.provider === "soroswap" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // Soroswap takes the partner fee out of the swap's
          // INPUT, stated in the quote's own platformFee echo;
          // core verified that echo against the account's
          // configured rate before this route could be picked
          // (gap #9 — the route ships collecting=false until
          // Soroswap activates the account and a live echo is
          // proven, so this branch is dormant until then) —
          // disclose exactly that figure, like 1Click's.
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if ((r.provider === "tinyman" || r.provider === "pact") && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // Tinyman/Pact take Fluid's fee as a skim leg inside
          // the swap's own atomic group (core priced it under
          // the fee law and the executability gate re-derived
          // it from the route's own amounts, gap #12) —
          // disclose exactly that figure, like SunSwap's.
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        } else if (r.provider === "cctp-aptos" && r.platformFeeCollecting === true && Number(r.platformFeeUsd) > 0) {
          // CCTP-Aptos takes Fluid's fee as an explicit skim
          // transfer on the EVM side of the crossing (the
          // crossing itself is exactly 1:1 and deducts
          // nothing); core priced it under the fee law on a
          // zero-cost route and the executability gate
          // re-derived it from the route's own amounts —
          // disclose exactly that figure (gap #10).
          platformFeeUsd = Number(r.platformFeeUsd);
          const amtUsd = Number(r.fromAmountUSD);
          if (amtUsd > 0) platformFeePct = (platformFeeUsd / amtUsd) * 100;
        }
        $("wIntentText").textContent = formatSwapIntent({
          fromAmount: amount, fromSymbol: fromTok.symbol, fromNetKey: fromKey,
          toAmount: fmt(swapRawToAmount(r.toAmount, toTok.decimals)), toSymbol: toTok.symbol, toNetKey: toKey,
          toolName: swapRouteName(r), feeUsd: r.gasCostUSD, durationSec: r.durationSec,
          ...(platformFeeUsd != null ? { platformFeeUsd, platformFeePct } : {}),
        }) + ((fromTok.verified === false || toTok.verified === false) ? " ⚠ " + UNVERIFIED_CAUTION : "");
        if (r.provider === "across") $("wIntentText").textContent += " If the bridge does not fill, your deposit is refunded automatically to this same wallet — refunds take several hours, never seconds.";
        if (r.provider === "mayan") $("wIntentText").textContent += formatMayanRefundNote(r);
        if (r.provider === "oneclick") $("wIntentText").textContent += " You send the deposit yourself to 1Click's address for this quote — it is a plain transfer of the exact amount above. If 1Click cannot complete the swap, it refunds your deposit to this same wallet minus the refund fee the quote stated up front.";
        if (r.provider === "skip" && r.skip?.rail === "cctp-noble") $("wIntentText").textContent += ` This exit burns your Noble USDC and mints it on ${swapChainName(toKey)} through Circle's CCTP. The relay fee for this quote is ${fmt(swapRawToAmount(r.skip.relayFee.raw, 6))} USDC${r.skip.relayFee.usd ? ` (≈ ${usd(r.skip.relayFee.usd)})` : ""} — charged by the relay network, not by Fluid, and already inside the amount you receive above. The minted USDC lands at your own ${swapChainName(toKey)} address.`;
        if (r.provider === "skip" && r.skip?.rail !== "cctp-noble") $("wIntentText").textContent += " One signature on the chain you're sending from runs the whole swap. If the transfer ever times out, the network refunds it automatically to this same wallet — there is nothing to claim.";
        if (r.provider === "soroswap") $("wIntentText").textContent += " One signature runs the swap inside your own Stellar account. If your account first needs a trustline to hold an asset on the route, you'll sign that as its own separate step before the swap — each trustline locks 0.5 XLM as reserve, and it is never bundled into the swap itself.";
        if (r.provider === "cctp-aptos") $("wIntentText").textContent += " " + cctpAptosDisclosureLines(r).join(" ");
        if (r.provider === "bitflow") $("wIntentText").textContent += " " + bitflowDisclosureLines(r).join(" ");
        if (r.provider === "nodebridge") $("wIntentText").textContent += " " + nodeBridgeDisclosureLine(r);
        if (r.provider === "tinyman" || r.provider === "pact") $("wIntentText").textContent += " " + algoDisclosureLines(r).join(" ");
        // Destination gas (2026-11-11): the plan's one plain line —
        // the drop alongside, the two-step fallback, or the honest
        // warning — appended to the review before the user confirms.
        // It is the user's own swap slice, never the fee (the fee
        // clause above stays separate and unchanged).
        const gasLine = formatDestGasLine(r);
        if (gasLine) $("wIntentText").textContent += " " + gasLine;
        show("wConfirm"); msg("wMsg", "");
        // RELAY SLOW-CONNECTION REPAIR (2026-11-29): start
        // preparing the execution NOW, while the review is open —
        // the first step's simulation and population run against
        // the fleet in the background, so the confirm tap mostly
        // signs and broadcasts instead of starting every phase
        // cold on the user's connection. Preparation never gates:
        // a soft failure (timeouts) is ignored and execution
        // redoes the work; a DETERMINISTIC failure (the step
        // would revert, or the account cannot pay the gas) is
        // stated on the review itself and disarms the confirm
        // button, instead of surfacing after a long stall.
        if (r.provider === "relay" && NETWORKS[fromKey]?.family === "evm" && pendingSwap && pendingSwap.route === r) {
          const prepFor = pendingSwap;
          $("wDo").disabled = false;
          prepFor.prepared = prepareRelaySwapExecution(wallet, r).then((prep) => {
            if (pendingSwap === prepFor && prep && prep.failure && prep.failure.deterministic) {
              msg("wMsg", "This swap can't run as shown: " + prep.failure.message);
              $("wDo").disabled = true;
            } else if (pendingSwap === prepFor && prep && prep.note) {
              // Gas-cover honesty (2026-11-30): a step with no
              // fee figure means the route's total cost isn't
              // certain — the review says so instead of letting
              // a partial sum pass silently as the price.
              $("wIntentText").textContent += " " + prep.note;
            }
            return prep;
          }).catch(() => null);
        }
        // THATGUY01 REPAIR (2026-11-30): the same review-time
        // honesty for Jupiter routes — the affordability
        // verdict runs while the review is open. A swap the
        // wallet provably cannot pay for (the full-balance
        // trap: the amount leaves nothing for the network
        // fee and the token accounts the swap opens) is
        // stated on the review and disarms Confirm instead
        // of being discovered at the tap; a full-balance
        // swap that CAN run at a reduced amount says so on
        // the review, so the executed amount is never a
        // surprise. Preparation never gates on a soft
        // failure — the executor redoes the check at the tap.
        if (r.provider === "jupiter" && pendingSwap && pendingSwap.route === r) {
          const prepFor = pendingSwap;
          $("wDo").disabled = false;
          prepFor.preparedJupiter = prepareJupiterSwapExecution(r, { balanceSnapshot: prepFor.solSnapshot || null }).then((prep) => {
            if (pendingSwap === prepFor && prep) {
              if (prep.failure && prep.failure.deterministic) {
                msg("wMsg", "This swap can't run as shown: " + prep.failure.message);
                $("wDo").disabled = true;
              } else if (prep.note) {
                $("wIntentText").textContent += " " + prep.note;
              }
            }
            return prep;
          }).catch(() => null);
        }
      });
    } catch (e) {
      if (stale()) return; // a newer search owns the sheet now
      if (e && e.scamBlocked) {
        // Token trust (§146): the refusal IS the message — no
        // "route search failed" framing, no diagnosis. Fluid
        // won't swap this token, in either direction, by rule.
        msg("wMsg", e.message);
      } else if (e && e.satoraBelowFloor && e.satoraBelowFloor.destKey === "bitcoin" && netSel.to === "bitcoin") {
        paintBtcFloorWayThrough(e.satoraBelowFloor);
        msg("wMsg", "");
      } else if (e && e.lnBtcBelowFloor && netSel.from === "lightning" && netSel.to === "bitcoin") {
        paintLnBtcFloorWayThrough(e.lnBtcBelowFloor);
        msg("wMsg", "");
      } else { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the sheet */ } msg("wMsg", "Route search failed: " + humanizeTxError({ message: String((e && (e.shortMessage || e.message)) || e || "").replace(/^Route search failed:\s*/, ""), code: e && e.code, data: e && e.data })); }
    }
  };
  $("wRoutes").onclick = searchRoutes;
  $("wDo").onclick = async () => {
    if (!pendingSwap) return;
    const { route, fromKey, toKey, fromTok, toTok, amount, offeredCount } = pendingSwap;
    // Execution gate, re-run at the Confirm tap (2026-11-14 hard
    // stop): the review-step check is not trusted on its own — the
    // balance is re-read NOW, and a short or unreadable balance
    // refuses here, before any executor is called, so nothing can
    // be signed. This is what keeps a preview-only route
    // un-signable even if the review was armed some other way.
    const gate1 = await swapExecutionGate(fromKey, fromTok, amount);
    if (!gate1.ok) {
      $("wDo").disabled = true;
      $("wIntentText").textContent = gate1.line;
      return msg("wMsg", gate1.line);
    }
    // Cross-tab lease (2026-12-03): the Confirm tap signs —
    // it refuses in a tab without the lease, before any
    // executor is called, and the refusal is recorded in the
    // intent journal so the attempt is visible in Activity.
    const lease = canSignMoney();
    if (!lease.ok) {
      recordLeaseRefusal(localStorage, { kind: "swap", dest: route.toAddress || null, amount: amount || null, label: "Swap", note: lease.reason });
      $("wDo").disabled = true;
      return msg("wMsg", lease.reason);
    }
    // The Confirm gate's own read is fresher than the
    // review's — it becomes the snapshot the executors'
    // Solana affordability gates fall back on when their
    // live reads all fail (wave 3; see the gate0 snapshot).
    const solSnapshot = (fromKey === "solana" && fromTok.native && gate1.have != null && Number.isFinite(gate1.have))
      ? { address: solAddr, lamports: String(Math.round(gate1.have * 1e9)), atMs: Date.now() }
      : (pendingSwap.solSnapshot || null);
    const btn = $("wDo"); setSendBusy(btn, true);
    try {
      // Auto-continuation registry (2026-11-14): while a
      // fresh swap runs from the sheet, the auto-driver
      // stands down; the finally below releases the hold
      // on every exit path.
      holdSwapRun(null);
      let hashes, srcExplorer, srcLink;
      // Keep a device record of every approval Fluid makes, so the user
      // can review and revoke them later (More → Token approvals).
      // Shared by the EVM executors (Relay, Across, Mayan, Satora).
      const recordEvmApproval = (rec) => {
        const list = JSON.parse(localStorage.getItem(APPROVALS_KEY) || "[]");
        list.unshift({ chainKey: rec.chainKey, token: rec.token, tokenSymbol: sanitizePersistedSymbol(rec.tokenSymbol), spender: rec.spender, amount: rec.decimals != null ? swapRawToAmount(rec.amount, rec.decimals) : rec.amount, at: rec.at });
        localStorage.setItem(APPROVALS_KEY, JSON.stringify(list.slice(0, 50)));
      };
      if (route.provider === "gasfallback") {
        // Destination-gas fallback (2026-11-11): two legs, ONE
        // confirmation — leg 1 lands the destination's native
        // token, leg 2 swaps into the target leaving the gas
        // reserve behind. Core orchestrates both legs and
        // persists the record; if leg 2 cannot complete, its
        // error says exactly where the money is (the native
        // token, in the user's wallet, movable) and the sheet's
        // "Complete the swap" button finishes it later.
        const out = await executeGasFallbackRoute(wallet, route, (t) => msg("wMsg", t, true), { storage: localStorage, balanceSnapshot: solSnapshot, onApprove: recordEvmApproval, onLegBroadcast: (rec) => syncPendingSwapHistory("gasfallback", rec, { amount, fromSymbol: fromTok.symbol, toSymbol: toTok.symbol, explorer: swapSrcExplorerFor(fromKey) }) });
        hashes = out.hashes;
        srcExplorer = fromKey === "solana" ? SOLANA_EXPLORER : fromKey === "tron" ? TRON_EXPLORER : fromKey === "sui" ? SUI_EXPLORER : NETWORKS[fromKey].explorer;
        if (fromKey === "solana") srcLink = `${SOLANA_EXPLORER}/tx/${hashes[0]}`;
        else if (fromKey === "tron") srcLink = `${TRON_EXPLORER}/#/transaction/${hashes[0]}`;
        else if (fromKey === "sui") srcLink = `${SUI_EXPLORER}/mainnet/tx/${hashes[0]}`;
        if (out.record) syncPendingSwapHistory("gasfallback", out.record, { amount, fromSymbol: fromTok.symbol, toSymbol: toTok.symbol, explorer: swapSrcExplorerFor(fromKey) });
        try { paintGasFallbackSwaps(); } catch { /* the list repaints on sheet open regardless */ }
      } else if (route.provider === "milestone") {
        // Milestone composed route (Stage 1, 2026-11-13):
        // several legs, ONE confirmation — each leg lands in
        // the user's own wallet and the next is quoted fresh
        // from what actually arrived. Core orchestrates the
        // legs and persists the record; if a later leg cannot
        // complete, its error says exactly where the money is
        // and the sheet's "Complete the swap" button finishes
        // it later.
        // A via-Arkade composition (cheapest-entry, 2026-11-14)
        // executes through the Arkade injections, with the
        // session loaded first so the runner can re-resolve
        // the legs' Arkade address — confirming the swap is
        // the user action that loads it.
        const dupPending = milestoneDuplicatePending(loadMilestoneRecords(localStorage), route.milestone?.legs || []);
        if (dupPending) throw new Error(`This exact swap is already in progress (${pendingSwapStepText("milestone", dupPending) || "in progress"}) — Fluid will finish it by itself while the app is open. Sending it again would spend the same money twice, so nothing was sent.`);
        if ((route.milestone?.legs || []).some(l => l.fromChainKey === "arkade" || l.toChainKey === "arkade")) {
          try { await arkEnsureSession(); } catch { /* the runner parks the Arkade leg with the reason */ }
        }
        const epoch = lockEpoch; // pause-on-lock (audit WS2 F6)
        const out = await executeMilestoneRoute(wallet, route, (t) => msg("wMsg", t, true), { storage: localStorage, balanceSnapshot: solSnapshot, onApprove: recordEvmApproval, payInvoice: payLnSwapInvoice, ...milestoneArkadeInjections(), arkadeAddress: arkSession?.address || null, onLegBroadcast: (rec) => syncPendingSwapHistory("milestone", rec, { explorer: swapSrcExplorerFor(fromKey) }), shouldStop: () => lockEpoch !== epoch, tabId: TAB_ID });
        hashes = out.hashes;
        srcExplorer = fromKey === "lightning" ? "" : fromKey === "bitcoin" ? "https://mempool.space" : fromKey === "solana" ? SOLANA_EXPLORER : fromKey === "tron" ? TRON_EXPLORER : fromKey === "sui" ? SUI_EXPLORER : NETWORKS[fromKey].explorer;
        if (fromKey === "solana") srcLink = `${SOLANA_EXPLORER}/tx/${hashes[0]}`;
        else if (fromKey === "tron") srcLink = `${TRON_EXPLORER}/#/transaction/${hashes[0]}`;
        else if (fromKey === "sui") srcLink = `${SUI_EXPLORER}/mainnet/tx/${hashes[0]}`;
        if (out.record) syncPendingSwapHistory("milestone", out.record, { explorer: swapSrcExplorerFor(fromKey) });
        try { paintMilestoneSwaps(); } catch { /* the list repaints on sheet open regardless */ }
        paintHomeMilestoneSwaps();
      } else if (route.provider === "satora") {
        // Satora route (Bitcoin / Lightning destinations): the
        // executor creates the swap, persists its id, verifies
        // the funding payload + the Permit2 witness field by
        // field, signs with the wallet's EVM key and submits to
        // the gasless relay — the returned hash is the relay's
        // funding transaction on the SOURCE chain. For Base /
        // Solana USDC sources it first drives the CCTP crossing
        // (burn id persisted before broadcast) and the returned
        // hashes lead with the burn; resume completes a crossing
        // still in flight. The persisted record joins the Satora
        // swaps list in this sheet, whose polling tracks it.
        if (route.satora?.sourceKey === "bitcoin") {
          // Bitcoin-source route (Part B, 2026-11-14): core
          // creates the swap, runs the funding inspection
          // (the HTLC address recomputed from the creation's
          // own parameters — any mismatch refuses before
          // funding), persists the record, and only then funds
          // it with an ordinary Bitcoin send of the exact
          // reviewed sats. An EVM payout is claimed in-flow;
          // the returned handle is the funding transaction.
          hashes = await executeSatoraBtcSourceRoute({
            phrase: wallet.mnemonic.phrase, route, storage: localStorage,
            onProgress: (t) => msg("wMsg", t, true),
          });
          srcExplorer = "https://mempool.space";
        } else if (route.satora?.sourceKey === "lightning") {
          // Lightning-source route (2026-11-14): core creates
          // the swap (bounds-checked — amounts, fees, the
          // invoice's lock = the swap's payment hash, and for a
          // Bitcoin payout the HTLC address recomputed from its
          // own lock parameters — record persisted first), then
          // pays the CREATION's invoice from the user's own
          // Lightning node through payLnSwapInvoice, and claims
          // an EVM payout in-flow once Satora funds its side.
          // The returned handle is the swap record id (a
          // Lightning payment has no chain hash or web explorer
          // — the swaps list below tracks the swap).
          hashes = await executeSatoraLnSourceRoute({
            phrase: wallet.mnemonic.phrase, route, storage: localStorage,
            onProgress: (t) => msg("wMsg", t, true),
            payInvoice: payLnSwapInvoice,
          });
          srcExplorer = "";
        } else if (route.satora?.sourceKey === "arkade") {
          // Arkade-source route (2026-11-14): core creates the
          // swap (bounds-checked, record persisted first), then
          // the lazy chunk funds the VHTLC — recomputing the lock
          // address from the record's own parameters and refusing
          // on any mismatch before a single VTXO moves. The
          // returned hash is the Arkade funding transaction (no
          // web explorer — the swaps list below tracks the swap).
          const mod = await arkLoadChunk();
          const session = await arkEnsureSession();
          hashes = await executeSatoraArkadeSourceRoute({
            phrase: wallet.mnemonic.phrase, route, storage: localStorage,
            onProgress: (t) => msg("wMsg", t, true),
            fundVhtlc: ({ vhtlc, hashLock, amountSats }) => mod.fundArkadeVhtlc({
              session, record: { ...vhtlc, vhtlcAddress: vhtlc.address }, hashLock, amountSats,
            }),
          });
          srcExplorer = "";
        } else {
          hashes = await executeSatoraSwapRoute(wallet, route, (t) => msg("wMsg", t, true), { storage: localStorage, onApprove: recordEvmApproval });
          // Bridge sources: the source chain may be Solana (no
          // NETWORKS entry) — its explorer is the Solana one.
          srcExplorer = fromKey === "solana" ? SOLANA_EXPLORER : NETWORKS[fromKey].explorer;
        }
        try { paintSatoraSwaps(); } catch { /* the list repaints on sheet open regardless */ }
      } else if (route.provider === "relay") {
        // Relay route (primary router): EVM sources sign Relay's
        // complete transactions, bounds-checked in core; a Tron
        // source goes through the Relay-from-Tron executor, which
        // builds the Tron transaction locally from Relay's call
        // parameters and inspects the built bytes before signing.
        if (fromKey === "tron") {
          hashes = await executeRelayTronSwapRoute(wallet, route, (t) => msg("wMsg", t, true), (rec) => {
            const list = JSON.parse(localStorage.getItem(APPROVALS_KEY) || "[]");
            list.unshift({ chainKey: rec.chainKey, token: rec.token, tokenSymbol: sanitizePersistedSymbol(rec.tokenSymbol), spender: rec.spender, amount: rec.decimals != null ? swapRawToAmount(rec.amount, rec.decimals) : rec.amount, at: rec.at });
            localStorage.setItem(APPROVALS_KEY, JSON.stringify(list.slice(0, 50)));
          });
          srcExplorer = TRON_EXPLORER;
          srcLink = `${TRON_EXPLORER}/#/transaction/${hashes[0]}`;
        } else if (fromKey === "ton") {
          // Relay route from a TON source: core rebuilds the
          // deposit body cell locally, verifies the rebuild's
          // hash against Relay's, bounds-checks the whole
          // message envelope, and signs only its own rebuild
          // (executeRelayTonSwapRoute). NETWORKS has no TON
          // entry — the explorer is the family's own.
          hashes = await executeRelayTonSwapRoute(wallet, route, (t) => msg("wMsg", t, true));
          srcExplorer = TON_EXPLORER;
          srcLink = `${TON_EXPLORER}/transaction/${hashes[0]}`;
        } else {
          // Consume the review-time preparation if it landed
          // (a short grace only — execution never waits long on
          // preparation; its own hedged phases redo the work).
          const prep = pendingSwap.prepared
            ? await Promise.race([pendingSwap.prepared, new Promise((res) => setTimeout(() => res(null), 3000))])
            : null;
          hashes = await executeRelaySwapRoute(wallet, route, (t) => msg("wMsg", t, true), recordEvmApproval,
            { preparedFor: prep && prep.preparedFor ? prep.preparedFor : null });
          srcExplorer = NETWORKS[fromKey].explorer;
        }
      } else if (route.provider === "across") {
        // Across route (same-asset EVM majors): one SpokePool
        // deposit, bounds-checked in core; Fluid composes its own
        // exact-amount approval — the API's is unlimited and is
        // never used.
        hashes = await executeAcrossSwapRoute(wallet, route, (t) => msg("wMsg", t, true), recordEvmApproval);
        srcExplorer = NETWORKS[fromKey].explorer;
      } else if (route.provider === "jupiter") {
        // Jupiter route (Solana same-chain primary): Fluid
        // assembled the transaction itself from the decomposed
        // instructions and signs with the wallet's Solana key.
        hashes = await executeJupiterSwapRoute(wallet.mnemonic.phrase, route, (t) => msg("wMsg", t, true), { balanceSnapshot: solSnapshot });
        srcExplorer = SOLANA_EXPLORER;
        srcLink = `${SOLANA_EXPLORER}/tx/${hashes[0]}`;
      } else if (route.provider === "cetus") {
        // Cetus route (Sui same-chain, the aggregator port):
        // core re-quotes fresh, composes the PTB locally,
        // inspects every command (checkCetusPtbSafety) and only
        // then signs with the wallet's Sui key.
        hashes = await executeCetusSwapRoute(wallet, route, (t) => msg("wMsg", t, true));
        srcExplorer = SUI_EXPLORER;
        srcLink = `${SUI_EXPLORER}/mainnet/tx/${hashes[0]}`;
      } else if (route.provider === "sunswap") {
        // SunSwap route (Tron same-chain, the direct V2 port):
        // core re-quotes the path fresh, takes its own
        // exact-amount approval when a token goes in, composes
        // the router call locally, bounds-checks the built
        // bytes (checkSunswapSwapBounds) and only then signs
        // with the wallet's Tron key; Fluid's fee is skimmed
        // from the output to the DripBot Tron wallet inside
        // the same flow (a second hash, when a fee was taken).
        hashes = await executeSunswapSwapRoute(wallet, route, (t) => msg("wMsg", t, true), (rec) => {
          const list = JSON.parse(localStorage.getItem(APPROVALS_KEY) || "[]");
          list.unshift({ chainKey: rec.chainKey, token: rec.token, tokenSymbol: sanitizePersistedSymbol(rec.tokenSymbol), spender: rec.spender, amount: rec.decimals != null ? swapRawToAmount(rec.amount, rec.decimals) : rec.amount, at: rec.at });
          localStorage.setItem(APPROVALS_KEY, JSON.stringify(list.slice(0, 50)));
        });
        srcExplorer = TRON_EXPLORER;
        srcLink = `${TRON_EXPLORER}/#/transaction/${hashes[0]}`;
      } else if (route.provider === "chainflip") {
        // Chainflip route (Polkadot rail): core re-encodes
        // the vault deposit at execution time and verifies
        // every field against the quote — vault address,
        // token, amount, the user's own Polkadot destination
        // bytes, and the fill-or-kill terms — before the
        // user's BSC wallet signs anything.
        hashes = await executeChainflipSwapRoute(wallet, route, (t) => msg("wMsg", t, true), recordEvmApproval);
        srcExplorer = NETWORKS[fromKey].explorer;
      } else if (route.provider === "mayan") {
        // Mayan route (ranked candidate — it is here because it
        // quoted cheapest): EVM sources sign the bounds-checked
        // Forwarder payload in core; Solana sources sign the
        // locally assembled instruction set with the wallet's
        // Solana key. The swap is then tracked by its source hash
        // in the Mayan history (statuses polled from Mayan's
        // explorer).
        hashes = await executeMayanSwapRoute(wallet, route, (t) => msg("wMsg", t, true), (rec) => {
          const list = JSON.parse(localStorage.getItem(APPROVALS_KEY) || "[]");
          list.unshift({ chainKey: fromKey, token: fromTok.address, tokenSymbol: sanitizePersistedSymbol(fromTok.symbol), spender: rec.spender, amount: rec.amount, at: Date.now() });
          localStorage.setItem(APPROVALS_KEY, JSON.stringify(list.slice(0, 50)));
        }, { balanceSnapshot: solSnapshot });
        saveMayanSwapRecord(localStorage, {
          id: hashes[0], status: "INPROGRESS",
          routeType: route.mayan.routeType, fromChainKey: fromKey, toChainKey: toKey,
          deadline64: route.mayan.deadline64, at: Date.now(), updatedAt: Date.now(),
        });
        if (fromKey === "solana") { srcExplorer = SOLANA_EXPLORER; srcLink = `${SOLANA_EXPLORER}/tx/${hashes[0]}`; }
        else if (fromKey === "sui") { srcExplorer = SUI_EXPLORER; srcLink = `${SUI_EXPLORER}/mainnet/tx/${hashes[0]}`; }
        else srcExplorer = NETWORKS[fromKey].explorer;
      } else if (route.provider === "oneclick") {
        // 1Click route (NEAR / XRPL / LTC / DOGE / BCH / Aptos
        // and the hub families it serves): core re-verifies
        // the deposit address, amount and asset against the
        // quote, saves the tracking record, then makes the
        // plain-transfer deposit with the family's own send.
        // The record is keyed by the deposit address, so the
        // status polls in the sheet and the home card track it
        // from here; the Activity entry is written at deposit
        // broadcast through the onDeposit hook.
        const ocOut = await executeOneClickSwapRoute(wallet, route, (t) => msg("wMsg", t, true), { storage: localStorage, onDeposit: (rec) => syncPendingSwapHistory("oneclick", rec, { amount, fromSymbol: fromTok.symbol, toSymbol: toTok.symbol, explorer: swapSrcExplorerFor(fromKey) }) });
        hashes = ocOut.hashes;
        srcExplorer = swapSrcExplorerFor(fromKey);
        if (fromKey === "near") srcLink = `${NEAR_EXPLORER}/txns/${hashes[0]}`;
        else if (fromKey === "aptos") srcLink = `${APTOS_EXPLORER}/transaction/${hashes[0]}`;
        else if (fromKey === "dogecoin") srcLink = `https://blockchair.com/dogecoin/transaction/${hashes[0]}`;
        else if (fromKey === "bitcoincash") srcLink = `https://blockchair.com/bitcoin-cash/transaction/${hashes[0]}`;
        else if (fromKey === "cardano") srcLink = `${CARDANO_EXPLORER}/transaction/${hashes[0]}`;
        else if (fromKey === "zcash") srcLink = `https://blockchair.com/zcash/transaction/${hashes[0]}`;
        else if (fromKey === "dash") srcLink = `https://blockchair.com/dash/transaction/${hashes[0]}`;
        else if (fromKey === "tron") srcLink = `${TRON_EXPLORER}/#/transaction/${hashes[0]}`;
        else if (fromKey === "sui") srcLink = `${SUI_EXPLORER}/mainnet/tx/${hashes[0]}`;
        try { paintOneClickSwaps(); } catch { /* the list repaints on sheet open regardless */ }
      } else if (route.provider === "skip") {
        // Skip route (Cosmos programme, 2026-11-15): ONE
        // signature on the source chain — core re-verifies
        // the exact messages (the fee echo, or the CCTP
        // shape) before signing, and writes the milestone
        // record at broadcast, so the sheet and the home card
        // track the settlement (or the timed-out refund) from
        // here; the Activity entry is written at broadcast
        // through the onBroadcast hook, like the composed
        // routes'.
        const skOut = await executeSkipSwapRoute(wallet, route, (t) => msg("wMsg", t, true), { storage: localStorage, sourcePreRaw: gate1.have != null ? swapAmountToRaw(gate1.have, fromTok.decimals) : null, onBroadcast: (rec) => syncPendingSwapHistory("milestone", rec, { explorer: swapSrcExplorerFor(fromKey) }) });
        hashes = [skOut.hash];
        srcExplorer = swapSrcExplorerFor(fromKey);
        srcLink = `${srcExplorer}/tx/${hashes[0]}`;
        try { paintMilestoneSwaps(); } catch { /* the list repaints on sheet open regardless */ }
      } else if (route.provider === "openocean") {
        // OpenOcean route (Sei EVM / Injective EVM same-chain,
        // gap #5): core bounds-checks the quoted build (pinned
        // exchange, exact value, this wallet's build, the
        // verified fee echo), takes its own exact-amount
        // approval when a token goes in, simulates, then signs
        // with the wallet's EVM key.
        hashes = await executeOpenOceanSwapRoute(wallet, route, (t) => msg("wMsg", t, true), recordEvmApproval);
        srcExplorer = NETWORKS[fromKey].explorer;
      } else if (route.provider === "nodebridge") {
        // NodeOps NODE bridge (LayerZero OFT, 2026-11-28): core
        // re-verifies the token's bridge on chain, re-quotes the
        // LayerZero messaging fee under its band, bounds-checks
        // the exact send() it builds (contract, recipient,
        // amount, minimum, fee, refund), simulates, then signs
        // with the wallet's EVM key. One transaction, no
        // approval; delivery on the destination chain follows
        // in about 15 minutes and the success screen says so.
        hashes = await executeNodeBridgeSwapRoute(wallet, route, (t) => msg("wMsg", t, true));
        srcExplorer = NETWORKS[fromKey].explorer;
      } else if (route.provider === "wrap") {
        // Direct wrap/unwrap (2026-11-28): core re-verifies the
        // wrapped-native contract on chain, simulates, and
        // broadcasts through the rotated fleet. This branch was
        // missing when the route shipped — a standalone wrap
        // route picked in the sheet fell through to the refusal
        // below; milestone legs already executed it through
        // core's dispatch. One transaction, one hash.
        hashes = await executeWrapSwapRoute(wallet, route, (t) => msg("wMsg", t, true));
        srcExplorer = NETWORKS[fromKey].explorer;
      } else if (route.provider === "soroswap") {
        // Soroswap route (Stellar same-chain, gap #9): core
        // builds the swap with the aggregator API, runs the
        // 428 trustline step as its own bounds-checked
        // signing when one is needed, bounds-checks the swap
        // envelope (pinned aggregator contract, own address,
        // quoted amounts), then signs the envelope with the
        // wallet's Stellar key and submits through the API.
        // hashes[0] is the trustline's hash when that step
        // ran — the swap's own hash is the LAST one, and the
        // history/success link points at the swap.
        hashes = await executeSoroswapSwapRoute(wallet, route, (t) => msg("wMsg", t, true));
        srcExplorer = STELLAR_EXPLORER;
        srcLink = `${STELLAR_EXPLORER}/tx/${hashes[hashes.length - 1]}`;
        hashes = [hashes[hashes.length - 1]];
      } else if (route.provider === "cctp-aptos") {
        // CCTP-Aptos route (gap #10): core burns on the source
        // family (EVM depositForBurn, bounds-checked, or
        // Circle's pinned Aptos script), writes the crossing
        // record at broadcast — the Activity entry is written
        // through the onBroadcast hook, like the composed
        // routes' — takes the inbound skim, and hands the
        // attestation wait to the record + driver, which
        // submit the mint with the user's own keys. The burn
        // hash is hashes[0] for the record — an approval may
        // precede the burn and a skim may follow it in the
        // returned list, so history links the record's own
        // burn hash, not a list position.
        const caOut = await executeCctpAptosSwapRoute(wallet, route, (t) => msg("wMsg", t, true), { storage: localStorage, onApprove: recordEvmApproval, onBroadcast: (rec) => syncPendingSwapHistory("cctp-aptos", rec, { amount, fromSymbol: fromTok.symbol, toSymbol: toTok.symbol, explorer: swapSrcExplorerFor(fromKey) }) });
        hashes = [caOut.record.burnTxHash || caOut.hashes[0]];
        srcExplorer = swapSrcExplorerFor(fromKey);
        if (fromKey === "aptos") srcLink = `${APTOS_EXPLORER}/transaction/${hashes[0]}`;
        try { paintCctpAptosSwaps(); } catch { /* the list repaints on sheet open regardless */ }
      } else if (route.provider === "bitflow") {
        // Bitflow route (Stacks same-chain, gap #11): core
        // rebuilds the swap call from the route's own stored
        // parameters, attaches Fluid's guard post-conditions
        // (exact input out, minimum output in), bounds-checks
        // the decoded transaction, then broadcasts via Hiro.
        // One transaction, one hash; the shared history write
        // below records it like every one-leg route.
        hashes = await executeBitflowSwapRoute(wallet, route, (t) => msg("wMsg", t, true));
        srcExplorer = STACKS_EXPLORER;
        srcLink = stacksExplorerTxUrl(hashes[0]);
      } else if (route.provider === "tinyman" || route.provider === "pact") {
        // Algorand intra-chain route (gap #12): core runs the
        // destination opt-in first when one is needed (its own
        // separate transaction), re-quotes the pool fresh, then
        // assembles the atomic group itself — deposit, the
        // venue's pinned app call, and Fluid's skim leg when
        // the route collects — bounds-checking the spec and
        // the decoded built transactions before signing. One
        // group, one hash (the group's first transaction).
        hashes = await executeAlgoSwapRoute(wallet, route, (t) => msg("wMsg", t, true));
        srcExplorer = ALGO_EXPLORER;
        srcLink = `${ALGO_EXPLORER}/tx/${hashes[0]}`;
      } else {
        // Every route the search can produce carries a provider
        // handled above (milestone, satora, relay, across,
        // jupiter, cetus, mayan, gasfallback, oneclick, skip,
        // openocean). Anything
        // else is a shape Fluid cannot sign — refuse plainly
        // rather than guess.
        throw new Error("That route can't be executed — search again and pick another route.");
      }
      // The recorded/shown destination resolves through the
      // same addrOf as the search (DOT-walk repair): the
      // ternary this replaces fell through to the EVM address
      // for every other family, so a completed DOT swap would
      // have recorded the EVM address as its destination.
      const destAddr = route.provider === "satora" ? (route.satora.destInput || wallet.address) : (addrOf(toKey) || (route.chainflip && route.chainflip.destAddress) || (NETWORKS[toKey] ? wallet.address : ""));
      // Composed routes (milestone, gas-fallback) keep ONE
      // history entry, written at first-leg broadcast by the
      // executors' onLegBroadcast hook and updated in place
      // by syncPendingSwapHistory — the shared write below
      // would duplicate it (auto-continuation addendum,
      // 2026-11-14). One-leg routes keep this write. 1Click
      // routes keep one entry the same way: written at
      // deposit broadcast through the executor's onDeposit
      // hook and updated in place as the polls land.
      if (route.provider !== "milestone" && route.provider !== "gasfallback" && route.provider !== "oneclick" && route.provider !== "skip" && route.provider !== "cctp-aptos") {
        const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
        h.unshift({ hash: hashes[0], amount, symbol: `${sanitizePersistedSymbol(fromTok.symbol)}→${sanitizePersistedSymbol(toTok.symbol)}`, to: destAddr, ...(srcLink ? { link: srcLink } : {}), explorer: srcExplorer, at: Date.now() });
        localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
      }
      pendingSwap = null;
      showTxSuccess({ verb: "Swapped", amount, symbol: `${fromTok.symbol}→${toTok.symbol}`,
        logoHtml: `<span class="swaplogos">${tokenLogoHtml(fromTok, fromKey)}${tokenLogoHtml(toTok, toKey)}</span>`,
        to: destAddr, familyName: swapChainName(toKey),
        feeText: route.gasCostUSD != null ? `≈ ${usd(route.gasCostUSD)} network fees` : null,
        explorerUrl: srcLink ? historyTxUrl({ link: srcLink }) : historyTxUrl({ hash: hashes[0], explorer: srcExplorer }),
        txid: hashes[0], pending: fromKey !== toKey });
      rescanAfterActivity();
    } catch (e) {
      if (e && e.outcomeUnknown) {
        // Broadcast but unconfirmed (defect A): NEVER labelled
        // "failed" — the chain hasn't given a verdict. Disarm the
        // sheet so a re-tap cannot rebroadcast blindly, show the
        // honest pending state, and rescan (defect B).
        pendingSwap = null;
        setSendBusy(btn, false);
        try { console.warn("[fluid] swap outcome unconfirmed:", e); } catch { /* never break the sheet */ }
        msg("wMsg", "Your swap was sent — the network hasn't confirmed it yet, so it isn't marked failed. Your balances are refreshing now; the result will show in your activity. Please don't send it again yet.");
        rescanAfterActivity();
      } else {
        // §155 D5: a rail's bounds refusal ends with "Pick
        // another route." — claim that only when another route
        // was actually on offer; when the refused route was the
        // only one served for the pair, the copy says so.
        let err = e;
        if (err && typeof err.message === "string" && /Pick another route\./.test(err.message) && Number(offeredCount) <= 1)
          err = new Error(err.message.replace(/Pick another route\./, "No other route serves this pair."));
        sendFailed(btn, "wMsg", err, "Swap failed: ");
      }
    } finally {
      releaseSwapRun(null);
    }
  };
};

// ---------- activity ----------
// SECURITY (audit C1): history entries persist token symbols from ERC-20 /
// token-list metadata — attacker-controlled. They render ONLY through
// formatHistoryEntry (wallet-core), which escapes every value and rebuilds
// the explorer link from a validated hash / clean https URL. Never
// interpolate a stored history field into innerHTML directly here.
function relTime(at) {
  const s = Math.max(0, (Date.now() - Number(at || 0)) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 86400 * 7) return `${Math.floor(s / 86400)}d ago`;
  return new Date(at).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}
function historyDayLabel(at) {
  const d = new Date(at), now = new Date();
  const dayStart = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diff = Math.round((dayStart(now) - dayStart(d)) / 86400000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}
const HISTORY_FAMILY_BY_HOST = [
  ["litecoinspace.org", "Litecoin"], ["blockchair.com/dogecoin", "Dogecoin"],
  ["blockchair.com/bitcoin-cash", "Bitcoin Cash"], ["cardanoscan.io", "Cardano"], ["blockchair.com/zcash", "Zcash"], ["blockchair.com/dash", "Dash"], ["mempool.space", "Bitcoin"],
  ["blockstream.info", "Bitcoin"], ["tronscan.org", "Tron"], ["solscan.io", "Solana"],
  ["suiscan.xyz", "Sui"], ["stellar.expert", "Stellar"], ["tonviewer.io", "TON"],
  ["nearblocks.io", "NEAR"], ["perawallet", "Algorand"], ["xrpscan.com", "XRP Ledger"],
  ["subscan.io", "Polkadot Asset Hub"], ["aptoscan.com", "Aptos"], ["explorer.hiro.so", "Stacks"],
  ["mintscan.io/cosmos", "Cosmos Hub"], ["mintscan.io/osmosis", "Osmosis"],
  ["mintscan.io/noble", "Noble"], ["mintscan.io/celestia", "Celestia"],
  ["mintscan.io/injective", "Injective"], ["mintscan.io/sei", "Sei"], ["mintscan.io/dydx", "dYdX"],
];
/** Family name for an Activity row's sub-line, derived from the
 *  entry's own explorer (presentation only — entries keep their
 *  original shape; nothing is re-stored). */
function historyFamilyLabel(x) {
  if (x && x.explorer) for (const k of Object.keys(NETWORKS)) if (NETWORKS[k].explorer === x.explorer) return NETWORKS[k].name;
  const src = String((x && (x.link || x.explorer)) || "");
  for (const [frag, label] of HISTORY_FAMILY_BY_HOST) if (src.includes(frag)) return label;
  return "";
}
// Activity usernames (Ethuram, 2026-12-21): a destination that is
// a registered Fluid username reads as the username in Activity,
// not only as an address. The registry is read once and cached;
// rows paint immediately with addresses and repaint with names
// when the read lands. Render-only — stored entries never change.
let historyNameRegistry = null, historyNameRegistryAt = 0, historyNameRegistryPending = false;
function renderHistory() {
  let h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  // Record-store consistency (auto-continuation addendum,
  // 2026-11-14): an unfinished composition whose history
  // entry was never written (records from before the
  // first-broadcast write, or an entry evicted from the
  // capped list) still shows here — synthesised from the
  // milestone / gas-fallback record stores, render-only,
  // never persisted, and never duplicated alongside a real
  // entry for the same record (matched by record id or by
  // any of the record's hashes). Activity and the swap
  // sheet can no longer tell different stories.
  try {
    const represented = new Set();
    for (const x of h) { if (x?.msId) represented.add("id:" + x.msId); if (x?.hash) represented.add("hash:" + x.hash); }
    const synth = [];
    const synthFor = (kind, r) => {
      if (!r?.id || represented.has("id:" + r.id)) return;
      if ((r.hashes || []).some(hx => represented.has("hash:" + hx))) return;
      synth.push({
        msId: r.id, msKind: kind, msState: "in-progress",
        msStep: pendingSwapStepText(kind, r),
        hash: (r.hashes && r.hashes[0]) || r.id,
        amount: kind === "milestone" ? milestoneRecordFromAmountHuman(r)
          : kind === "sbtc-peg" && r.amountSats != null ? swapRawToAmount(r.amountSats, 8)
          : null,
        symbol: `${sanitizePersistedSymbol(r.fromSymbol || r.legs?.[0]?.fromSymbol || "")}→${sanitizePersistedSymbol(r.toSymbol || r.legs?.[r.legs.length - 1]?.toSymbol || "")}`,
        to: r.legs?.[r.legs.length - 1]?.toAddress || r.destAddress || r.recipientBtcAddress || r.stacksAddress || "",
        at: r.at || r.createdAt || Date.now(),
      });
    };
    for (const r of loadMilestoneRecords(localStorage)) if (r.state !== "done") synthFor("milestone", r);
    for (const r of loadGasFallbackRecords(localStorage)) if (r.state === "awaiting-credit" || r.state === "leg2-due") synthFor("gasfallback", r);
    for (const r of loadCctpAptosRecords(localStorage)) if (r.state !== "done") synthFor("cctp-aptos", r);
    for (const r of loadSbtcPegRecords(localStorage)) if (r.state !== "done" && r.state !== "rejected") synthFor("sbtc-peg", r);
    // 1Click records (2026-11-14): a record whose deposit
    // broadcast but whose Activity entry is missing (an entry
    // evicted from the capped list, or a build that predates
    // the write) still shows here — synthesised from the
    // record store, with its protocol status carried the same
    // way syncPendingSwapHistory writes it. A record with no
    // deposit hash never moved money and gets no row.
    for (const r of loadOneClickSwapRecords(localStorage)) {
      if (!r?.id || !r.depositTxHash || represented.has("id:" + r.id) || represented.has("hash:" + r.depositTxHash)) continue;
      const ocState = r.status === "REFUNDED" ? "refunded"
        : (r.status === "FAILED" || r.status === "INCOMPLETE_DEPOSIT") ? "failed"
        : r.status === "SUCCESS" ? "done" : "in-progress";
      synth.push({
        msId: r.id, msKind: "oneclick", msState: ocState,
        msStep: ocState === "in-progress" ? pendingSwapStepText("oneclick", r) : "",
        hash: r.depositTxHash,
        amount: r.amountIn != null && r.fromDecimals != null ? swapRawToAmount(r.amountIn, r.fromDecimals) : null,
        symbol: `${sanitizePersistedSymbol(r.fromSymbol || "")}→${sanitizePersistedSymbol(r.toSymbol || "")}`,
        to: r.recipient || "",
        at: r.createdAt || Date.now(),
      });
    }
    // Bridge moves (2026-11-15): the stored entry's state is
    // refreshed HERE from the record store — a wait that has
    // matured reads "ready-to-claim" without the stored entry
    // ever being rewritten — and a record whose entry was
    // evicted from the capped list is synthesised like the
    // other record stores above.
    const moveById = new Map(loadBridgeMoveRecords(localStorage).map(r => [r.id, r]));
    const moveStateOf = (r) => {
      if (r.status === "claimed") return "claimed";
      const st = moveProbeStates.get(r.id)?.state;
      if (st === "claimed") return "claimed";
      if (st === "ready") return "ready-to-claim";
      const ph = bridgeMovePhase(r);
      // The probe is the authority: a clock-matured move the
      // probe hasn't confirmed stays in progress here too.
      if (st === "waiting" && ph.phase === "ready") return "in-progress";
      return ph.phase === "ready" ? "ready-to-claim" : ph.phase;
    };
    for (const x of h) {
      if (x?.msKind === "move" && moveById.has(x.msId)) x.msState = moveStateOf(moveById.get(x.msId));
    }
    for (const r of moveById.values()) {
      if (represented.has("id:" + r.id) || represented.has("hash:" + r.txHash)) continue;
      synth.push({
        msId: r.id, msKind: "move", msState: moveStateOf(r),
        claimableAt: r.claimableAt || moveClaimableAt(r),
        hash: r.txHash, amount: r.amount != null ? r.amount : null,
        symbol: sanitizePersistedSymbol(r.symbol || ""),
        to: r.to || "", explorer: NETWORKS[r.fromChainKey]?.explorer || NETWORKS.arbitrum.explorer,
        at: r.initiatedAt || Date.now(),
      });
    }
    // Arkade auto-exits (2026-12-01 directive): the stored
    // entry's state is refreshed HERE from the auto-exit
    // record store — an exit that settled after its entry was
    // written (or was reconciled after a reload) reads
    // correctly without the entry being rewritten — and a
    // settled record whose entry was never written (the app
    // died between the record and the write) is synthesised
    // like the other stores. Dust records earn no Activity
    // row: their surface is the Arkade view, per the dust
    // rule — Activity is for moves and failures.
    const aeById = new Map(loadArkadeAutoExitRecords(localStorage).map(r => [r.id, r]));
    for (const x of h) {
      if (x?.msKind === "arkade-auto-exit" && aeById.has(x.msId)) {
        const r = aeById.get(x.msId);
        x.msState = r.state; x.aeFailure = r.failure || null; x.aeReason = r.reason || null;
      }
    }
    for (const r of aeById.values()) {
      if (r.state === "dust" || represented.has("id:" + r.id)) continue;
      if (r.txids?.[0] && represented.has("hash:" + r.txids[0])) continue;
      synth.push({
        msId: r.id, msKind: "arkade-auto-exit", msState: r.state,
        hash: (r.txids && r.txids[0]) || r.id,
        amount: r.amountSats != null ? String(r.amountSats / 1e8) : null, symbol: "BTC",
        to: r.dest || "", aeRoute: r.route, aeAmountSats: r.amountSats,
        aeFailure: r.failure || null, aeReason: r.reason || null,
        at: r.createdAt || Date.now(),
      });
    }
    // Intent journal (cross-tab lease, 2026-12-03): every
    // entry reads here — unfinished attempts, failures, and
    // lease refusals included. A settled entry whose move
    // already has a history row (same tx hash, or the same
    // source record) is skipped, so Activity never doubles
    // a row; a refused or failed attempt has no other row
    // and is exactly what must show.
    for (const e of loadIntentJournal(localStorage)) {
      if (represented.has("id:" + e.id)) continue;
      if (e.recordId && represented.has("id:" + e.recordId)) continue;
      if ((e.txids || []).some(tx => represented.has("hash:" + tx))) continue;
      synth.push({
        msId: e.id, msKind: "intent", msState: e.state,
        hash: (e.txids && e.txids[0]) || e.id,
        amount: e.amount != null ? String(e.amount) : null, symbol: "",
        to: e.dest || "", ijKind: e.kind, ijLabel: e.label,
        ijFailure: e.failure || null, ijNote: e.note || null,
        at: e.createdAt || Date.now(),
      });
    }
    if (synth.length) h = [...synth, ...h].sort((a, b) => (Number(b?.at) || 0) - (Number(a?.at) || 0));
  } catch { /* Activity falls back to the stored list alone */ }
  if (historyNameRegistry) h = annotateHistoryNames(h, historyNameRegistry);
  else if (!historyNameRegistryPending && Date.now() - historyNameRegistryAt > 60000) {
    historyNameRegistryPending = true;
    fetchNameRegistry().then(reg => {
      historyNameRegistryPending = false;
      historyNameRegistryAt = Date.now();
      if (reg) { historyNameRegistry = reg; renderHistory(); }
    }).catch(() => { historyNameRegistryPending = false; historyNameRegistryAt = Date.now(); });
  }
  const host = $("history");
  if (!h.length) {
    host.innerHTML = `<div class="actempty">${icon("activity", "ic ic-xl")}<p class="t-title" style="margin:10px 0 4px">Nothing here yet</p><p class="tag">Sends, swaps and Lightning payments will show up here.</p><button class="btn" id="actFirstSend">Make your first send</button></div>`;
    const b = $("actFirstSend"); if (b) b.onclick = () => $("actSend").click();
    return;
  }
  // Sentences render ONLY through formatHistoryEntry (audit C1); the
  // row chrome (icon well, day groups, relative time, amount column)
  // is filled via textContent below — no stored field is interpolated
  // into markup here.
  const rendered = h.map(formatHistoryEntry);
  const groups = new Map();
  h.forEach((x, i) => {
    const label = historyDayLabel(x && x.at);
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(i);
  });
  let html = "";
  for (const [label, idxs] of groups) {
    html += `<p class="tag actday">${esc(label)}</p>`;
    for (const i of idxs) {
      const x = h[i];
      const isSwap = String((x && x.symbol) || "").includes("→");
      const well = isSwap ? icon("swap") : (x && x.symbol ? tokenLogoHtml({ symbol: x.symbol }, null) : icon("send"));
      html += `<div class="actrow" data-actrow="${i}"><span class="actwell">${well}</span><span class="actmain">${rendered[i]}<small class="actsub"></small></span><span class="actamt"></span></div>`;
    }
  }
  host.innerHTML = html;
  host.querySelectorAll("[data-actrow]").forEach(row => {
    const x = h[Number(row.dataset.actrow)];
    if (!x) return;
    const sub = row.querySelector(".actsub");
    if (sub) sub.textContent = [relTime(x.at), historyFamilyLabel(x), x.toName && x.to ? shortAddr(x.to) : ""].filter(Boolean).join(" · ");
    const amt = row.querySelector(".actamt");
    if (amt) amt.textContent = x.amount != null ? String(x.amount) + " " + String(x.symbol || "") : "";
    const url = historyTxUrl(x);
    if (url) row.onclick = (e) => { if (e.target.closest("a")) return; window.open(url, "_blank", "noopener"); };
  });
  // Move records near maturity get their probe-backed state
  // refreshed (and a claim made elsewhere reconciled) — the
  // refresh repaints only when a state actually changed.
  refreshMoveClaimStates(() => renderHistory());
}

// ---------- scan ----------
// Fluid Scan: the in-wallet explorer. All chain reads and every row's
// HTML live in wallet-core (formatScanFeedEntry is the only render
// path for chain-supplied strings — audit C1); this controller only
// resolves the input, paints the chrome (badges, balance headers,
// honest per-chain notes) and wires clicks. A search that finds
// nothing, or a chain that fails, says so in words — never a silent
// blank, never a dead button.
let scanSeq = 0;
function scanMsg(text, isErr) {
  const el = $("scanMsg");
  el.textContent = text || "";
  el.className = "msg" + (isErr ? " err" : "");
}
function renderScanResults(heading, sub, results) {
  const host = $("scanResults");
  const feed = mergeScanRows(results.map(r => r.rows));
  let html = `<div class="card" style="padding:6px 16px"><p class="t-title" style="margin:8px 0 2px">${esc(heading)}</p>`;
  if (sub) html += `<p class="tag" style="margin:0 0 6px">${esc(sub)}</p>`;
  for (const r of results) {
    const t = r.target;
    const amt = r.balanceText != null ? `${esc(r.balanceText)} ${esc(r.balanceSymbol || "")}`
      : (r.ok ? `<span style="color:var(--dim)">balance unavailable</span>` : `<span style="color:var(--bad)">couldn't load</span>`);
    html += `<div class="scanbal"><span class="scanbadge">${esc(t.badge)}</span><span class="grow"><b>${esc(t.label)}</b><small class="mono">${esc(shortAddr(t.address))}</small></span><span class="amt">${amt}</span></div>`;
    const note = scanChainStatusText(r);
    if (note) {
      const addrUrl = r.note === "no-history-index" ? scanAddressUrl(t.chainKey, t.address) : null;
      html += `<p class="scannote">${esc(note)}${addrUrl ? ` <a href="${esc(addrUrl)}" target="_blank" rel="noopener">View on the explorer ↗</a>` : ""}</p>`;
    }
  }
  html += `</div>`;
  if (feed.length) {
    html += `<div class="card" style="padding:4px 16px">`;
    feed.forEach((row, i) => {
      const well = row.direction === "in" ? icon("receive") : icon("send");
      html += `<div class="actrow" data-scanrow="${i}"><span class="actwell">${well}</span><span class="actmain">${formatScanFeedEntry(row, row.pending || !row.time ? "pending" : relTime(row.time))}</span><span class="scanbadge">${esc(scanChainBadge(row.chainKey))}</span></div>`;
    });
    html += `</div>`;
  } else if (results.length && results.every(r => !r.ok)) {
    html += `<div class="actempty">${icon("alert", "ic ic-xl")}<p class="t-title" style="margin:10px 0 4px">Couldn't load any chain</p><p class="tag">Check your connection and search again.</p></div>`;
  } else {
    html += `<div class="actempty">${icon("search", "ic ic-xl")}<p class="t-title" style="margin:10px 0 4px">No activity found</p><p class="tag">Nothing public on-chain for this lookup yet — the per-chain notes above say what each chain reported.</p></div>`;
  }
  host.innerHTML = html;
  host.querySelectorAll("[data-scanrow]").forEach(el => {
    const row = feed[Number(el.dataset.scanrow)];
    if (!row) return;
    const url = scanTxUrl(row.chainKey, row.txid);
    if (url) el.onclick = () => window.open(url, "_blank", "noopener");
  });
}
const shortAddr = (a) => a && a.length > 14 ? a.slice(0, 8) + "…" + a.slice(-6) : String(a || "");
/** A found transaction's result card (audit P1-16). */
function renderScanTxid(r) {
  $("scanResults").innerHTML = `<div class="card"><b>${esc(r.label)}</b>
    <p class="tag" style="margin:6px 0 0">${esc(r.detail || "")}</p>
    ${r.url ? `<p style="margin:10px 0 0"><a href="${esc(r.url)}" target="_blank" rel="noopener">View in explorer ↗</a></p>` : ""}</div>`;
}
async function runScan() {
  const input = $("scanInput").value.trim();
  if (!input) { scanMsg("Type a Fluid name or paste a wallet address first.", true); return; }
  const seq = ++scanSeq;
  const btn = $("scanBtn");
  btn.disabled = true;
  btn.innerHTML = `<span class="spinner"></span>Scanning`;
  scanMsg("");
  $("scanResults").innerHTML = "";
  let targets = [], heading = "", sub = "";
  // Transaction ids route to a transaction lookup, never to an
  // address page (audit P1-16: a pasted Base tx hash used to land
  // on an empty SUI address result, and a Solana signature got no
  // lookup at all). The 0x-hash case is ambiguous with a Sui
  // address, so its lookup runs first and only a miss falls
  // through to the address scan below.
  const txid = detectScanTxid(input);
  if (txid) {
    const r = await fetchScanTxid(txid).catch(() => ({ found: false, unknown: true }));
    if (seq !== scanSeq) return;
    if (r.found) { btn.disabled = false; btn.textContent = "Search"; renderScanTxid(r); return; }
    if (txid.kind !== "evm") {
      btn.disabled = false; btn.textContent = "Search";
      scanMsg(r.unknown
        ? "Couldn't check that transaction ID just now — check your connection and try again."
        : txid.kind === "solana"
          ? "No Solana transaction has that signature."
          : "No transaction with that ID was found on Bitcoin or Tron — check the ID and try again.", true);
      return;
    }
  }
  const detected = detectScanFamily(input);
  if (detected) {
    targets = scanTargetsForAddress(detected);
    heading = shortAddr(detected.address);
    sub = detected.family === "evm" ? "This address, swept across Fluid's main EVM networks" : `${scanChainBadge(detected.family)} address`;
  } else {
    const entry = await resolveFluidName(input).catch(() => null);
    if (seq !== scanSeq) return;
    if (!entry) {
      btn.disabled = false; btn.textContent = "Search";
      const name = normalizeFluidName(input);
      scanMsg(validateFluidName(name)
        ? `No Fluid name "${name}" is registered — check the spelling, or paste a wallet address instead.`
        : "That doesn't look like a Fluid name or a wallet address.", true);
      return;
    }
    targets = scanTargetsForName(entry);
    heading = `${entry.name}.${FLUID_DOMAIN}`;
    sub = "Registered addresses only — what this name has published";
  }
  if (!targets.length) {
    btn.disabled = false; btn.textContent = "Search";
    scanMsg("Nothing scannable was found for that input.", true);
    return;
  }
  $("scanResults").innerHTML = `<div class="card"><b>${esc(heading)}</b><p class="tag" style="margin:6px 0 0">Scanning ${targets.length} chain${targets.length === 1 ? "" : "s"}…</p></div>`;
  const results = await fetchScan(targets).catch(() => []);
  if (seq !== scanSeq) return;
  btn.disabled = false; btn.textContent = "Search";
  renderScanResults(heading, sub, results);
}
$("scanBtn").onclick = () => runScan();
$("scanInput").addEventListener("keydown", (e) => { if (e.key === "Enter") runScan(); });

// ---------- seed backup quiz (audit P1-1) ----------
/** The phrase as a numbered grid — position is what the quiz
 *  challenges, so the words are never shown as one unnumbered line. */
function seedGridHtml(phrase) {
  return String(phrase || "").trim().split(/\s+/).map((w, i) => `<span class="seedword"><b>${i + 1}</b> ${esc(w)}</span>`).join("");
}
/** Mount the backup word quiz into a container. The user PICKS
 *  the correct word for each challenged position from decoy
 *  options (MetaMask pattern — selection, never typing). Retries
 *  are unlimited; a failed check keeps the correct picks and
 *  clears only the wrong ones. The quiz never locks anything:
 *  onLater always proceeds with the backup honestly unconfirmed,
 *  and onWords returns to the phrase (the caller re-mounts a
 *  fresh quiz when the user comes back to the check). */
function mountSeedQuiz(container, phrase, { onPass, onLater, onWords }) {
  const quiz = buildSeedQuiz(phrase);
  const picks = new Array(quiz.challenges.length).fill(null);
  container.innerHTML = `
    <p><b>Prove the backup works.</b> Pick the word that belongs at each position — the words from the paper you just wrote. If the words on paper are wrong, this is the only moment that can still be fixed.</p>
    ${quiz.challenges.map((c, ci) => `
      <p class="tag" style="margin:12px 0 4px">Word #${c.position}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${c.options.map(w => `<button class="btn ghost" data-quiz-opt="${ci}" data-word="${esc(w)}" style="width:auto;padding:8px 14px">${esc(w)}</button>`).join("")}
      </div>`).join("")}
    <p class="msg err" data-quiz-msg></p>
    <button class="btn" data-quiz-go disabled>Check my words</button>
    <div style="display:flex;gap:8px;margin-top:8px">
      <button class="btn ghost" data-quiz-words style="flex:1">See the words again</button>
      <button class="btn ghost" data-quiz-later style="flex:1">I'll confirm later</button>
    </div>`;
  const msgEl = container.querySelector("[data-quiz-msg]");
  const goBtn = container.querySelector("[data-quiz-go]");
  const paintPicks = () => {
    container.querySelectorAll("[data-quiz-opt]").forEach(b => {
      const sel = picks[Number(b.dataset.quizOpt)] === b.dataset.word;
      b.style.borderColor = sel ? "var(--brand-1)" : "";
      b.style.background = sel ? "var(--brand-1)" : "";
      b.style.color = sel ? "#000" : "";
    });
    goBtn.disabled = picks.some(p => p == null);
  };
  container.querySelectorAll("[data-quiz-opt]").forEach(b => b.onclick = () => {
    picks[Number(b.dataset.quizOpt)] = b.dataset.word;
    msgEl.textContent = "";
    paintPicks();
  });
  goBtn.onclick = () => {
    if (seedQuizPassed(quiz, picks)) { onPass(); return; }
    seedQuizResults(quiz, picks).forEach((okPick, ci) => { if (!okPick) picks[ci] = null; });
    msgEl.textContent = "Not quite — the rows left empty aren't the words from your phrase. Try again, or look at the words again. There's no limit, and nothing is locked.";
    paintPicks();
  };
  container.querySelector("[data-quiz-words]").onclick = () => onWords();
  container.querySelector("[data-quiz-later]").onclick = () => onLater();
  paintPicks();
}

// ---------- onboarding ----------
let pendingName = null;
$("createName").addEventListener("input", () => {
  const n = normalizeFluidName($("createName").value);
  $("createNamePreview").textContent = (n || "you") + "." + FLUID_DOMAIN;
  const hint = $("createNameHint");
  if (hint) hint.textContent = fluidNamePreviewHint($("createName").value);
});
// A password error must not outlive the fix (cosmetic, QA
// 2026-11-07): as soon as the typed password is valid (and the
// confirmation matches, once typed), the stale error clears.
for (const id of ["createPw", "createPw2"]) {
  $(id).addEventListener("input", () => {
    const m = $("onboardMsg").textContent || "";
    if (!/at least 12 characters|12\+ characters|Passwords do not match/.test(m)) return;
    const pw = $("createPw").value, pw2 = $("createPw2").value;
    if (validatePassword(pw) && (pw2 === "" || pw === pw2)) msg("onboardMsg", "");
  });
}
let createCeremonyInFlight = false; // re-entry guard (seed-card fix, 2026-11-17): a second Create tap mid-ceremony must not rewrite the vault or the backup state under the first ceremony
$("createBtn").onclick = async () => {
  if (createCeremonyInFlight) return;
  const pw = $("createPw").value;
  if (!validatePassword(pw)) return msg("onboardMsg", "Password needs at least 12 characters.");
  if (pw !== $("createPw2").value) return msg("onboardMsg", "Passwords do not match.");
  // Username is chosen FIRST, at creation (set by design): validate it and
  // check the public registry before any wallet exists.
  const wantName = normalizeFluidName($("createName").value);
  if (!wantName) return msg("onboardMsg", "Pick your Fluid username first — it's your name on every chain.");
  if (!validateFluidName(wantName)) return msg("onboardMsg", "Username must be 3-20 chars: letters, numbers, underscore; start with a letter.");
  msg("onboardMsg", "Checking your username…", true);
  const taken = await resolveFluidName(wantName).catch(() => null);
  // A new wallet has no addresses yet, so a registered name can never be
  // verified as this wallet's here — the hard block stands. But if the
  // name belongs to a wallet the user already HAS, importing/unlocking
  // that wallet adopts it automatically by reverse lookup (see
  // adoptRegistryNameIfMine) — say so instead of a dead end.
  if (taken) return msg("onboardMsg", "That username is already claimed. If it's yours from a wallet you already have, import or unlock that wallet instead — Fluid will attach the name to it automatically.");
  pendingName = wantName;
  createCeremonyInFlight = true;
  $("createBtn").disabled = true;
  msg("onboardMsg", "Creating your wallet… (encrypting takes a few seconds)", true);
  const v = await createVault(pw);
  localStorage.setItem(VAULT_KEY, v.keystore);
  // Claim durability (agent kit, 2026-11-09): bind the chosen name to
  // this wallet and persist the pending-claim intent AT THE CREATE
  // CLICK — before the seed ceremony. If the session dies on the seed
  // screen (the cold-start F3/F4 hole: vault existed, but no name, no
  // record, no notice), the wallet reopens knowing the claim is still
  // owed: the record paints "saved" until submitNameClaim replaces it
  // with the signed claim — at ceremony finish, or at the next
  // unlock's resumePendingClaim(). The address is not known until the
  // vault is unlocked, so the intent record carries evm: null; the
  // signed claim record supersedes it wholesale.
  localStorage.setItem("fluid_name", wantName);
  savePendingClaim({ name: wantName, evm: null, published: false, submittedAt: Date.now(), awaitingSubmit: true });
  // Backup state (audit P1-1), persisted at the same moment for the
  // same reason: this wallet's seed backup starts UNCONFIRMED and
  // only the word quiz below turns it "confirmed". If the session
  // dies on the seed screen, the wallet reopens with the state
  // honestly "pending" and the home reminder standing.
  try { localStorage.setItem(BACKUP_STATE_KEY, "pending"); } catch { /* storage unavailable */ }
  $("seedOut").innerHTML = seedGridHtml(v.phrase);
  show("seedBox");
  show("seedWordsView", true);
  show("seedQuizBox", false);
  msg("onboardMsg", "Wallet created. Write the seed down, tick the box, then continue.", true);
  // Entering the wallet happens exactly once, by either quiz path:
  // passed (backup confirmed) or deferred (backup honestly
  // unconfirmed, home reminder standing). The name claim below is
  // part of creation either way — deferring the backup check never
  // defers the name, and the quiz never bricks the wallet.
  let finishCreateStarted = false;
  const finishCreate = async (backupConfirmed) => {
    if (finishCreateStarted) return; // the ceremony enters the wallet exactly once, whichever quiz path fires
    finishCreateStarted = true;
    if (backupConfirmed) { try { localStorage.setItem(BACKUP_STATE_KEY, "confirmed"); } catch { /* storage unavailable */ } }
    wallet = await unlockVault(v.keystore, pw);
    // Seed-card fix (2026-11-17): re-assert "confirmed" AFTER the
    // unlock as well. The walk's wallet had passed the quiz yet
    // reopened with the state still "pending" — the single early
    // write was lost with the wedged session, and the card then
    // accused a user who HAD confirmed. The pass is now written
    // at the quiz click itself, here before the unlock, and here
    // again after it; any one surviving write ends the matter.
    if (backupConfirmed) { try { localStorage.setItem(BACKUP_STATE_KEY, "confirmed"); } catch { /* storage unavailable */ } }
    // H-A (2026-11-15): the ceremony is complete — the seed
    // words, the quiz's word options and the create passwords
    // leave the page now, not at some later lock.
    clearSensitiveFields();
    if (pendingName) {
      const claimed = pendingName; pendingName = null;
      localStorage.setItem("fluid_name", claimed);
      // No savePendingClaim(null) clear here: the create-click intent
      // record stands until submitNameClaim's own persist-first write
      // supersedes it — clearing first would reopen the interruption
      // hole if the submit throws before its write.
      // The claim is submitted automatically now that the keys exist
      // (NAMES RESOLUTION RULE, 2026-11-09): creation is not complete
      // until the name verifies as resolving from the published
      // registry — the wait sheet polls for exactly that. The only
      // bypass is the explicit continue-without-a-name choice on it.
      let accepted = 0;
      try { accepted = await submitNameClaim(claimed, null); } catch { accepted = 0; }
      showNameCreationWait(claimed, accepted);
      return;
    }
    refreshGate();
  };
  $("seedDoneBtn").onclick = () => {
    if (!$("seedCheck").checked) return msg("onboardMsg", "Tick the box confirming you wrote the seed down.");
    // The checkbox alone was attestation, not a check (audit
    // P1-1): run the word quiz. Passing confirms the backup;
    // "I'll confirm later" enters anyway, unconfirmed; "See the
    // words again" returns here and this button re-mounts a FRESH
    // quiz — retries are unlimited and nothing is ever locked.
    msg("onboardMsg", "");
    show("seedWordsView", false);
    show("seedQuizBox", true);
    mountSeedQuiz($("seedQuizBox"), v.phrase, {
      // The "confirmed" write happens HERE, in the pass click's
      // own task — before finishCreate's awaits — so a session
      // that dies anywhere later in the ceremony can no longer
      // strand a passed quiz as "pending" (seed-card fix).
      onPass: () => { try { localStorage.setItem(BACKUP_STATE_KEY, "confirmed"); } catch { /* storage unavailable */ } finishCreate(true); },
      onLater: () => finishCreate(false),
      onWords: () => { show("seedQuizBox", false); show("seedWordsView", true); },
    });
  };
};
$("importBtn").onclick = async () => {
  const pw = $("createPw").value;
  if (!validatePassword(pw)) return msg("onboardMsg", "Set a password (12+ characters) above first.");
  // Import-with-new-name: a username typed in the box above is part
  // of this onboarding (NAMES RESOLUTION RULE) — validate its format
  // BEFORE importing, so a bad name fails here, not after the wallet
  // has already been replaced.
  const wantName = normalizeFluidName($("createName").value);
  if ($("createName").value.trim() && !validateFluidName(wantName)) return msg("onboardMsg", "Username must be 3-20 chars: letters, numbers, underscore; start with a letter — or clear the username field to import without claiming a name.");
  try {
    msg("onboardMsg", "Importing…", true);
    const v = await importVault($("importPhrase").value, pw);
    localStorage.setItem(VAULT_KEY, v.keystore);
    // The device-saved name belonged to the wallet being replaced —
    // unbind it (QA F11 round 2): a name is scoped to the wallet it
    // was claimed/adopted with, never carried across an import. The
    // imported wallet starts nameless here; renderMain's reverse
    // lookup re-attaches its own published name if it has one.
    localStorage.removeItem("fluid_name");
    localStorage.removeItem(NAME_CLAIM_KEY);
    // Same scoping for the backup state (audit P1-1): it belonged
    // to the replaced wallet. Import itself has no backup step —
    // the imported phrase is the user's existing backup — so the
    // imported wallet starts with no state and no reminder.
    localStorage.removeItem(BACKUP_STATE_KEY);
    nameAdoptTried = false;
    wallet = await unlockVault(v.keystore, pw);
    // H-A (2026-11-15): the imported phrase and the password
    // have been consumed — neither stays in the form.
    clearSensitiveFields();
    if (wantName) {
      // Claim durability (agent kit, 2026-11-09): record the owed
      // claim BEFORE any await that could be interrupted — the same
      // rule as the create click. submitNameClaim supersedes the
      // record when it runs; the adopt path clears it; the conflict
      // path leaves it for the name section's conflict paint.
      localStorage.setItem("fluid_name", wantName);
      savePendingClaim({ name: wantName, evm: wallet.address, published: false, submittedAt: Date.now(), awaitingSubmit: true });
      const hit = await resolveFluidName(wantName).catch(() => null);
      if (hit && hit.evm && String(hit.evm).toLowerCase() === String(wallet.address).toLowerCase()) {
        // Already published to THIS wallet — resolvable as-is, no
        // wait needed: adopt it and finish.
        localStorage.setItem("fluid_name", wantName);
        savePendingClaim(null);
        refreshGate();
        return;
      }
      if (hit) {
        // Registered to a DIFFERENT wallet: creation must not
        // complete under this name — the wait sheet opens in its
        // conflict state (pick a different name, or continue
        // without a username).
        localStorage.setItem("fluid_name", wantName);
        showNameCreationWait(wantName, 0, { startConflict: true });
        return;
      }
      // New name for this wallet: submit the signed claim and wait
      // on the registry read, exactly like a fresh creation.
      let accepted = 0;
      try { accepted = await submitNameClaim(wantName, null); } catch { accepted = 0; }
      showNameCreationWait(wantName, accepted);
      return;
    }
    refreshGate();
  } catch (e) { msg("onboardMsg", e.message); }
};
$("unlockBtn").onclick = async () => {
  try {
    wallet = await unlockVault(localStorage.getItem(VAULT_KEY), $("unlockPw").value);
    // Unlocking is activity (DOT-walk repair, 2026-11-14):
    // without this stamp the idle clock still measures from
    // before the lock, so the auto-lock could re-fire within
    // seconds of the unlock — inside the next search's
    // pre-flight — and brick it the way the walk hit.
    lastActivity = Date.now();
    // Opportunistic KDF upgrade (audit H2): a vault written at the old
    // scrypt strength is re-encrypted at the current strength with the
    // password the user just proved — silently, and a failure here must
    // never block an otherwise-good unlock.
    try {
      const stored = localStorage.getItem(VAULT_KEY);
      if (stored && needsKdfUpgrade(stored)) {
        // The re-encryption rebuilds the keystore from scratch, so
        // the verification records (x-fluid) are carried across
        // explicitly — losing one would re-ask a verified user at
        // the next use of that verifier's cell.
        let upgraded = await reencryptVault(wallet, $("unlockPw").value);
        for (const rec of readKycRecords(stored)) upgraded = withKycRecord(upgraded, rec);
        localStorage.setItem(VAULT_KEY, upgraded);
      }
    } catch { /* the old vault still works; the upgrade retries next unlock */ }
    // H-A (2026-11-15): the password has been consumed (and
    // reused for the KDF upgrade above) — it leaves the field.
    $("unlockPw").value = "";
    refreshGate();
    gameBootSequence();
    // Satora swap polling resumes on unlock: persisted swap ids are
    // the recovery key, so any swap left in flight by a reload or a
    // locked session picks its status back up here, then keeps
    // polling while the wallet stays unlocked.
    pollSatoraSwapStatuses(localStorage).catch(() => {});
    resumeSatoraBridgedSwaps(wallet, localStorage).catch(() => {});
    if (!satoraPollTimer) satoraPollTimer = setInterval(() => { if (wallet) { pollSatoraSwapStatuses(localStorage).catch(() => {}); resumeSatoraBridgedSwaps(wallet, localStorage).catch(() => {}); advanceCctpAptosRecords(wallet, { storage: localStorage, onRecord: (rec) => syncPendingSwapHistory("cctp-aptos", rec) }).catch(() => {}); advanceSbtcPegRecords(wallet, { storage: localStorage, onRecord: (rec) => syncPendingSwapHistory("sbtc-peg", rec) }).catch(() => {}); } }, 60000);
    // Mayan swap polling resumes on unlock on the same terms
    // (source hashes are the recovery key).
    pollMayanSwapStatuses(localStorage).catch(() => {});
    if (!mayanPollTimer) mayanPollTimer = setInterval(() => { if (wallet) pollMayanSwapStatuses(localStorage).catch(() => {}); }, 60000);
    // Gas-fallback records advance on the same cadence: a landed
    // first leg becomes the sheet's "Complete the swap" action.
    advanceGasFallbackRecords(localStorage).catch(() => {});
    if (!gfbPollTimer) gfbPollTimer = setInterval(() => { if (wallet) advanceGasFallbackRecords(localStorage).catch(() => {}); }, 60000);
    // CCTP-Aptos crossings advance on unlock + the same
    // cadence: a landed attestation becomes the mint, claimed
    // by the user's own keys (gap #10).
    advanceCctpAptosRecords(wallet, { storage: localStorage, onRecord: (rec) => syncPendingSwapHistory("cctp-aptos", rec) }).catch(() => {});
    advanceSbtcPegRecords(wallet, { storage: localStorage, onRecord: (rec) => syncPendingSwapHistory("sbtc-peg", rec) }).catch(() => {});
    // One-move order (2026-11-14): unfinished compositions
    // resume BY THEMSELVES on unlock — the auto-driver
    // advances, verifies and signs their remaining legs
    // with no further tap.
    kickPendingSwapDriver();
  }
  catch (e) { msg("onboardMsg", e.message); }
};

// ---------- lock-screen recovery ----------
// The destructive step is not taken here: this only opens the door
// to the existing create/import box (restoreMode), and only after
// the user confirms — in writing, via the checkbox — that the
// stored wallet will be replaced and its seed phrase is the only
// way back to it. The replace itself happens inside the shared
// createBtn/importBtn handlers above when they overwrite VAULT_KEY.
$("lockRestoreBtn").onclick = () => {
  openSheet(`<h3>Forgot your password?</h3>
    <p class="tag">Fluid can't reset it — your seed phrase is the reset. Continuing takes you to the create / import screen, where importing a seed phrase (or creating a new wallet) <b>replaces the wallet currently stored on this device</b>.</p>
    <p class="tag">The <b>only</b> way back to the wallet stored here now is <b>its own seed phrase</b>. If you don't have that seed phrase written down, stop: once replaced, that wallet is gone from this device for good. Funds on-chain are never deleted — only this device's copy.</p>
    <label style="display:block;margin:12px 0"><input type="checkbox" id="restoreCheck" style="width:auto"> I understand restoring replaces the wallet stored on this device, and its seed phrase is the only way back to it.</label>
    <button class="btn" id="restoreGo" style="background:#b3261e">Replace wallet &amp; continue</button>
    <button class="btn ghost" id="restoreCancel">Keep my wallet</button>`);
  $("restoreCancel").onclick = () => closeSheet();
  $("restoreGo").onclick = () => {
    if (!$("restoreCheck").checked) return showSheetError("Tick the box confirming you understand this replaces the wallet stored on this device.");
    restoreMode = true;
    closeSheet();
    refreshGate();
  };
};
$("restoreBackBtn").onclick = () => {
  // Backing out abandons the detour; never leave a typed seed phrase
  // or password sitting in the hidden form.
  restoreMode = false;
  for (const id of ["importPhrase", "createPw", "createPw2"]) { const el = $(id); if (el) el.value = ""; }
  refreshGate();
};

// ---------- Fluid name: owned state + claim ----------
// The name card has two states. OWNED: the wallet has a name (claimed on
// this device, or adopted from the public registry by reverse lookup) —
// show the name and the addresses it resolves to, with copy buttons.
// UNCLAIMED: show the claim form. Owning a name must never look like not
// owning one: a restored wallet whose name was published from another
// browser previously saw an empty form, and claiming its own name back
// was hard-blocked as "already claimed" — by itself.
let nameAdoptTried = false;
// Render generation for the name section (QA F11 round 2): the
// registry refine below is async, and a wallet switch (create /
// import / remove / unlock) can land while it is in flight. Every
// render bumps the generation; a refine that resolves against a
// stale generation — or a different name/wallet than it started
// with — is dropped instead of painting the old wallet's data into
// the new wallet's section.
let nameSectionGen = 0;
// ---------- signed name claims: publish from inside the app ----------
// The device-held claim record (fluid_name_claim) is the signed claim
// JSON plus its publish state. It is written BEFORE anything is sent
// (persist-first), so a claim that fails to reach any relay stays in
// the saved state with its Publish button — never silently lost, and
// never presented as live.
function loadPendingClaim() {
  try { const p = JSON.parse(localStorage.getItem(NAME_CLAIM_KEY) || "null"); return p && typeof p === "object" ? p : null; }
  catch { return null; }
}
function savePendingClaim(p) {
  try { if (p) localStorage.setItem(NAME_CLAIM_KEY, JSON.stringify(p)); else localStorage.removeItem(NAME_CLAIM_KEY); } catch { /* storage unavailable */ }
}
/** Sign this wallet's claim for `name` and publish it to the relays.
 *  Resolves the number of relays that accepted (≥1 = publishing).
 *  Throws only when the claim cannot be built or verified locally.
 *  `lnOffer` carries the wallet's own BOLT 12 node offer (the
 *  Fluid-native Lightning registration); the processor merges it
 *  into an already-live entry as a same-owner update.
 *  `lnBridge` is the external-payments opt-in flag: pass true/false
 *  to state it outright; when omitted, the claim states THIS
 *  device's bridge state (registered here = on) — every claim the
 *  app signs says where the flag stands, because the processor
 *  takes a verified same-owner claim's word for the flag (that is
 *  what lets an opt-out republish clear it). */
async function submitNameClaim(name, ln, lnOffer = null, lnBridge = undefined) {
  if (!wallet) throw new Error("Unlock your wallet first.");
  const phrase = wallet.mnemonic.phrase;
  const bridgeFlag = lnBridge !== undefined ? lnBridge : (loadLnBridgeState(wallet.address) ? true : null);
  const { claim, event } = await buildSignedNameClaim({
    name, evm: wallet.address,
    btc: bitcoinAddress(phrase), ln: ln || null, lnOffer: lnOffer || null, lnBridge: bridgeFlag || null,
    algo: algoAddressFromPhrase(phrase), sol: solanaAddressFromPhrase(phrase),
    tron: tronAddressFromPhrase(phrase), sui: suiAddressFromPhrase(phrase),
    phrase, signerWallet: wallet,
  });
  savePendingClaim({ ...claim, eventId: event.id, published: false, submittedAt: Date.now() });
  localStorage.setItem("fluid_name", claim.name);
  let accepted = 0, detail = null;
  try { detail = await publishNameClaimEventDetailed(event); accepted = detail.accepted; } catch { accepted = 0; }
  const held = loadPendingClaim();
  if (held && held.eventId === event.id) {
    held.published = accepted > 0;
    held.relaysAccepted = accepted;
    // Durable record (audit P0-1): WHICH relays accepted + when —
    // the repair truth check keys off publishedAt, and the record
    // is what lets a later session tell "in flight" from "lost".
    if (detail) held.acceptedRelays = detail.acceptedRelays;
    if (accepted > 0) held.publishedAt = Date.now();
    savePendingClaim(held);
  }
  return accepted;
}
let namePollTimer = null;
function stopNamePoll() { if (namePollTimer) { clearInterval(namePollTimer); namePollTimer = null; } }
function ensureNamePoll() {
  if (namePollTimer) return;
  namePollTimer = setInterval(() => {
    if (!wallet) { stopNamePoll(); return; }
    const p = loadPendingClaim();
    if (!p || !p.published) { stopNamePoll(); return; }
    renderNameSection();
  }, 20000);
}
// ---------- claim durability: resume + Home surface (agent kit, 2026-11-09) ----------
// The create/import click persists a pending-claim intent record
// BEFORE the seed ceremony (see createBtn). These two functions are
// the reopening half of that promise: an interrupted creation must
// reopen to a wallet that KNOWS it has a claim in flight.
let claimResumeTried = false;
/** Finish a claim that was recorded but never submitted (the session
 *  died before the ceremony completed). Once the wallet is unlocked
 *  the keys exist, so submit exactly as the ceremony would have.
 *  Once per session; a failed submit leaves the record in the saved
 *  state, whose Publish button (More → Your Fluid name) finishes it. */
async function resumePendingClaim() {
  if (claimResumeTried || !wallet) return;
  const p = loadPendingClaim();
  if (!p || p.published || p.eventId || !p.name) return;
  if (localStorage.getItem("fluid_name") !== p.name) return;
  claimResumeTried = true;
  try { await submitNameClaim(p.name, p.ln || null, p.lnOffer || null); } catch { /* the saved state + Publish button remain */ }
  renderNameSection();
  refreshHomeClaimBanner();
}
/** Home surface for an in-flight claim: until the name verifies LIVE
 *  in the registry, Home says so — the same nameClaimState +
 *  NAME_STATE_COPY the More card paints, registry-refined. The
 *  button leads to the More-tab name card, whose state paint owns
 *  the existing one-tap Publish / Publish again actions. A record
 *  whose claim belongs to a different wallet is never surfaced. */
async function refreshHomeClaimBanner() {
  const card = $("homeClaimCard"); if (!card) return;
  const p = loadPendingClaim();
  const stored = localStorage.getItem("fluid_name");
  if (!wallet || !p || !stored || p.name !== stored) { card.classList.add("hidden"); return; }
  if (p.evm && String(p.evm).toLowerCase() !== String(wallet.address).toLowerCase()) { card.classList.add("hidden"); return; }
  let hit = null;
  try { hit = await resolveFluidName(stored); } catch { hit = null; }
  if (!wallet) return;
  const st = nameClaimState({ stored, pending: p, registryHit: hit, myEvm: wallet.address });
  if (st === "live") { savePendingClaim(null); card.classList.add("hidden"); renderNameSection(); return; }
  if (st === "none") { card.classList.add("hidden"); return; }
  $("homeClaimText").textContent = NAME_STATE_COPY[st] || "";
  $("homeClaimBtn").textContent = st === "repair" ? "Publish again" : st === "publishing" ? "View name status" : st === "conflict" ? "Pick a different name" : "Publish my name";
  card.classList.remove("hidden");
}
$("homeClaimBtn").onclick = () => {
  goTab("more");
  const owned = $("ownedNameBox"), form = $("claimForm");
  const el = owned && !owned.classList.contains("hidden") ? owned : form;
  if (el) setTimeout(() => { try { el.scrollIntoView({ block: "start" }); } catch { /* older engines */ } }, 60);
};
/** Home reminder for an unconfirmed seed backup (audit P1-1):
 *  shown while THIS wallet's backup state is "pending" — written
 *  at creation, turned "confirmed" only by passing the word quiz.
 *  Dismissal is per-session (sessionStorage); the card returns
 *  next session until the quiz passes. Wallets created before the
 *  state existed, and imported wallets, carry no state and are
 *  never nagged. */
/** Record an EVM approval in the persisted approvals list —
 *  shared by the swap sheet's completion paths and the home
 *  pending-swap card's resume path. */
const recordEvmApprovalGfb = (rec) => {
  try {
    const list = JSON.parse(localStorage.getItem(APPROVALS_KEY) || "[]");
    list.unshift({ chainKey: rec.chainKey, token: rec.token, tokenSymbol: sanitizePersistedSymbol(rec.tokenSymbol), spender: rec.spender, amount: rec.decimals != null ? swapRawToAmount(rec.amount, rec.decimals) : rec.amount, at: rec.at });
    localStorage.setItem(APPROVALS_KEY, JSON.stringify(list.slice(0, 50)));
  } catch { /* the approvals list is a nicety, never a blocker */ }
};

/** Explorer base for a swap's source family (the swap
 *  sheet's own mapping, shared by the history writer). */
const swapSrcExplorerFor = (k) => k === "solana" ? SOLANA_EXPLORER : k === "tron" ? TRON_EXPLORER : k === "sui" ? SUI_EXPLORER : k === "bitcoin" ? "https://mempool.space" : k === "near" ? NEAR_EXPLORER : k === "xrpl" ? XRPL_EXPLORER : k === "aptos" ? APTOS_EXPLORER : k === "stacks" ? STACKS_EXPLORER : k === "litecoin" ? "https://litecoinspace.org" : k === "dogecoin" ? "https://blockchair.com/dogecoin" : k === "bitcoincash" ? "https://blockchair.com/bitcoin-cash" : k === "cardano" ? "https://cardanoscan.io" : k === "zcash" ? "https://blockchair.com/zcash" : k === "dash" ? "https://blockchair.com/dash" : k === "stellar" ? STELLAR_EXPLORER : k === "tezos" ? TEZOS_EXPLORER : k === "hedera" ? HEDERA_EXPLORER : k === "lightning" || k === "arkade" ? "" : (COSMOS_CHAINS.find(c => c.key === k)?.explorer || NETWORKS[k]?.explorer || "");

/** Swap-run registry (auto-continuation, 2026-11-14): a
 *  pending record is completed by exactly ONE runner at a
 *  time — the swap sheet's button, the home card's button,
 *  or the auto-driver — and the auto-driver never starts
 *  while any swap run (including a fresh sheet execution)
 *  is in flight on this wallet. User-initiated runs always
 *  proceed; the registry's job is to keep the DRIVER from
 *  racing them, and to keep two completions of the SAME
 *  record from ever overlapping. */
let swapRunsInFlight = 0;
const swapRunsByRecord = new Set();
function holdSwapRun(key) { swapRunsInFlight++; if (key) swapRunsByRecord.add(key); }
function releaseSwapRun(key) { swapRunsInFlight = Math.max(0, swapRunsInFlight - 1); if (key) swapRunsByRecord.delete(key); }

/** The live step label a pending record's Activity entry
 *  carries ("step 2 of 3") — derived from the record alone,
 *  so the sheet, the home card and Activity never disagree
 *  about where a composition stands. */
function pendingSwapStepText(kind, record) {
  if (!record) return "";
  if (kind === "sbtc-peg") {
    // sBTC peg records carry their evidence-derived phase —
    // the step text is the phase in plain words.
    const ph = sbtcPegPhase(record);
    return ph === "sent" ? "deposit sent"
      : ph === "confirming" ? "deposit confirmed — signers minting"
      : ph === "reclaimable" ? "reclaimable by your key"
      : ph === "requested" ? "withdrawal requested"
      : ph === "accepted" ? "signers accepted — payout on its way"
      : "";
  }
  if (kind === "cctp-aptos") {
    // CCTP-Aptos records carry their phase, not a leg index —
    // the step text is the phase in plain words.
    const ph = cctpAptosPhase(record);
    return ph === "attesting" ? "waiting for Circle's attestation"
      : ph === "ready" ? "ready to claim"
      : ph === "burning" ? "burning"
      : "";
  }
  if (kind === "gasfallback") {
    if (record.state === "done") return "";
    return (record.state === "leg2-due" || record.receivedRaw != null) ? "step 2 of 2" : "step 1 of 2";
  }
  if (kind === "oneclick") {
    // 1Click records carry the protocol's own status, not a
    // leg index — the step text is the status in plain words.
    switch (record.status) {
      case "PENDING_DEPOSIT": return record.depositTxHash ? "deposit sent" : "sending deposit";
      case "KNOWN_DEPOSIT_TX": return "deposit seen";
      case "PROCESSING": return "processing";
      default: return "";
    }
  }
  const legs = record.legs || [];
  if (!legs.length || record.state === "done") return "";
  const idx = record.state === "awaiting-credit" && record.pendingLeg != null
    ? record.pendingLeg + 1
    : Math.min(record.currentLeg + 1, legs.length);
  return `step ${idx} of ${legs.length}`;
}

/** Activity truth (auto-continuation addendum, 2026-11-14):
 *  a composed swap's history entry is written at FIRST-LEG
 *  BROADCAST (the executors' onLegBroadcast hook) in an
 *  in-progress state and updated IN PLACE as legs land and
 *  when the destination settles — keyed by the record id,
 *  so it is never duplicated. Before this, the single write
 *  sat after the executor returned: an unfinished
 *  composition (a later leg refused, the tab closed) wrote
 *  nothing, and money that had moved was invisible in
 *  Activity. The seed supplies what only the sheet knows at
 *  execution time (the confirmed human amount for a
 *  gas-fallback record, the source explorer); updates after
 *  creation touch only the state fields. */
function syncPendingSwapHistory(kind, record, seed = null) {
  if (!record?.id) return;
  try {
    const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    // 1Click records carry the protocol's status rather than
    // a leg state: SUCCESS is the completed state, REFUNDED
    // and FAILED / INCOMPLETE_DEPOSIT are terminal outcomes
    // Activity must name plainly (never a silent "done").
    const ocState = kind === "oneclick"
      ? record.status === "REFUNDED" ? "refunded"
        : (record.status === "FAILED" || record.status === "INCOMPLETE_DEPOSIT" || record.status === "expired" || record.status === "send-failed") ? "failed"
        : null
      : null;
    // A rejected peg-out is terminal with the user's sBTC
    // unlocked back — Activity names it like a refund, never
    // an eternal "in progress".
    const pegState = kind === "sbtc-peg" && record.state === "rejected" ? "refunded" : null;
    const done = kind === "oneclick" ? record.status === "SUCCESS" : record.state === "done";
    const fields = {
      msId: record.id, msKind: kind,
      msState: pegState || ocState || (done ? "done" : "in-progress"),
      msStep: (done || ocState || pegState) ? "" : pendingSwapStepText(kind, record),
      ...(Number(record.platformFeeUsd) > 0 ? { msFeeUsd: Number(record.platformFeeUsd) } : {}),
    };
    const i = h.findIndex(x => x && x.msId === record.id);
    if (i >= 0) { h[i] = { ...h[i], ...fields }; }
    else {
      const legs = record.legs || [];
      h.unshift({
        ...fields,
        hash: (record.hashes && record.hashes[0]) || record.depositTxHash || record.id,
        amount: seed?.amount ?? (kind === "milestone" ? milestoneRecordFromAmountHuman(record)
          : kind === "oneclick" && record.amountIn != null && record.fromDecimals != null ? swapRawToAmount(record.amountIn, record.fromDecimals)
          : null),
        symbol: `${sanitizePersistedSymbol(seed?.fromSymbol || record.fromSymbol || legs[0]?.fromSymbol || "")}→${sanitizePersistedSymbol(seed?.toSymbol || record.toSymbol || legs[legs.length - 1]?.toSymbol || "")}`,
        to: seed?.to || legs[legs.length - 1]?.toAddress || record.destAddress || record.recipient || "",
        ...(seed?.explorer ? { explorer: seed.explorer } : {}),
        at: kind === "oneclick" && record.createdAt ? record.createdAt : Date.now(),
      });
    }
    localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
    markActivityDot();
    gameOnSwapSync(kind, record, done);
  } catch { /* history is a record, never a blocker */ }
}

/** The last auto-drive / home completion outcome per
 *  gas-fallback record, rendered by every card repaint —
 *  the gas-fallback twin of homeMilestoneNotes below. */
const homeGfbNotes = new Map();

/** THE AUTO-DRIVER (Ethuram's one-move order, 2026-11-14):
 *  while the app is open and the wallet unlocked, unfinished
 *  compositions drive THEMSELVES home. Each pass advances
 *  landed credits, refreshes every pending record's
 *  Activity entry, then completes every due record through
 *  the same verified runner the manual button uses
 *  (completeMilestoneSwap / completeGasFallbackSwap — fresh
 *  quote from what actually arrived, plan verification,
 *  sign, broadcast, next leg). A record that cannot proceed
 *  keeps its plain reason on the home card and is retried
 *  on the next pass — never a silent stop, never a dead
 *  "processing". Via-Arkade records drive here too (2026-12-24
 *  repair): the Arkade injections live at app scope and the
 *  session boots lazily when such a record is due. Tab close stays a safe
 *  pause by design — nothing signs while the wallet is
 *  locked or closed; reopening + unlocking resumes here. */
let pendingDriveTimer = null;
let pendingDriveBusy = false;
const pendingDriveLastTry = new Map();
/** Consecutive no-progress attempts per record — the
 *  backoff input for milestoneRetryDelayMs (driver
 *  contention fix, 2026-11-14). An attempt counts as
 *  progress only when the record's state changed across it
 *  (or the record left the store); anything else grows the
 *  count, and any progress clears it. */
const pendingDriveFailures = new Map();
/** End-stamp one settled drive attempt and update its
 *  failure count (driver contention fix, 2026-11-14): the
 *  retry gate is stamped NOW — when the attempt settled,
 *  never when it started. The old start-stamp let an attempt
 *  that itself ran past the retry delay (a full route
 *  cascade under a degraded network, measured at 80–135 s)
 *  satisfy the gate the moment it ended, and the finally
 *  repaint's kick chained the next cascade immediately —
 *  back-to-back cascades starved the swap sheet on any
 *  profile carrying a leg-due record. */
function settleDriveAttempt(kind, before, fresh) {
  const key = kind + ":" + before.id;
  pendingDriveLastTry.set(key, Date.now());
  if (!fresh || fresh.state !== before.state) pendingDriveFailures.delete(key);
  else pendingDriveFailures.set(key, (pendingDriveFailures.get(key) || 0) + 1);
}
/** True while the swap sheet is the mounted sheet (its
 *  message element exists only in that sheet's markup, and
 *  the sheet root is shown). Background drives defer to it
 *  (driver contention fix, 2026-11-14) — the same courtesy
 *  swapRunsInFlight already gets: a drive must not compete
 *  with the searches of the sheet the user is actively
 *  using. The record stays visible on the home card, its
 *  in-sheet completion button remains the manual path, and
 *  the driver resumes on the next pass after the sheet
 *  closes. */
function swapSheetIsOpen() {
  const r = $("sheetRoot");
  return !!(r && !r.classList.contains("hidden") && document.getElementById("wMsg"));
}
/** The unlocked wallet's own per-chain address set, in the
 *  shape core's swapOwnAddressFor resolves — the auto-driver's
 *  destination binding (audit WS2 F2 = WS3 F-2.1, 2026-11-15)
 *  re-derives every due record's destinations against exactly
 *  this set before signing anything. Derived fresh from the
 *  phrase on each pass that has due records; never persisted.
 *  A family whose derivation throws resolves null, and a null
 *  family cannot convict a leg (the core check's doctrine). */
function driverOwnAddresses() {
  const phrase = wallet?.mnemonic?.phrase;
  if (!phrase) return {};
  const safe = (fn) => { try { return fn(); } catch { return null; } };
  return {
    evm: wallet.address,
    tron: safe(() => tronAddressFromPhrase(phrase)),
    solana: safe(() => solanaAddressFromPhrase(phrase)),
    sui: safe(() => suiAddressFromPhrase(phrase)),
    bitcoin: safe(() => bitcoinAddress(phrase)),
    polkadot: safe(() => dotAddressFromPhrase(phrase)),
    ton: safe(() => tonAddressFromPhrase(phrase)),
    near: safe(() => nearAddressFromPhrase(phrase)),
    xrpl: safe(() => xrplAddressFromPhrase(phrase)),
    litecoin: safe(() => litecoinAddress(phrase)),
    dogecoin: safe(() => dogecoinAddress(phrase)),
    bitcoincash: safe(() => bitcoinCashAddress(phrase)),
    cardano: safe(() => cardanoAddress(phrase)),
    zcash: safe(() => zcashAddress(phrase)),
    dash: safe(() => dashAddress(phrase)),
    aptos: safe(() => aptosAddressFromPhrase(phrase)),
    arkade: arkSession?.address || null,
    cosmoshub: cosmosAddrs.cosmoshub || null, osmosis: cosmosAddrs.osmosis || null, noble: cosmosAddrs.noble || null,
    celestia: cosmosAddrs.celestia || null, injective: cosmosAddrs.injective || null, dydx: cosmosAddrs.dydx || null,
  };
}
async function drivePendingSwaps() {
  if (!wallet || pendingDriveBusy || swapRunsInFlight > 0 || swapSheetIsOpen()) return;
  // Cross-tab lease (2026-12-03): the driver signs
  // unattended — it runs only in the tab that holds the
  // lease. A tab without it stands by (the home banner says
  // why); the per-intent claim would refuse a single leg
  // anyway, but the driver never starts a run it cannot
  // finish.
  if (!canSignMoney().ok) return;
  pendingDriveBusy = true;
  let droveAny = false;
  try {
    try { await advanceMilestoneRecords(localStorage, { arkadeClaimPayout: milestoneArkadeInjections().arkadeClaimPayout }); } catch { /* advancing never blocks driving */ }
    try { await advanceGasFallbackRecords(localStorage); } catch { /* as above */ }
    // 1Click swaps (2026-11-14): poll-only — after the deposit
    // there is nothing to sign, so a pass just refreshes the
    // protocol statuses and mirrors them into Activity in
    // place. A status change counts as a drive for the repaint
    // below, so a swap that settles or refunds while the app
    // sits open updates on screen without a rescan.
    try {
      const ocChanged = await pollOneClickSwapStatuses(localStorage);
      if (ocChanged > 0) {
        droveAny = true;
        for (const r of loadOneClickSwapRecords(localStorage)) syncPendingSwapHistory("oneclick", r);
      }
    } catch { /* polling never blocks driving */ }
    if (!wallet) return;
    const now = Date.now();
    const msAll = loadMilestoneRecords(localStorage).filter(r => r.state === "leg-due" || r.state === "awaiting-credit");
    const gfAll = loadGasFallbackRecords(localStorage).filter(r => r.state === "leg2-due" || r.state === "awaiting-credit");
    for (const r of msAll) syncPendingSwapHistory("milestone", r);
    for (const r of gfAll) syncPendingSwapHistory("gasfallback", r);
    const due = (kind, r) => now - (pendingDriveLastTry.get(kind + ":" + r.id) || 0) >= milestoneRetryDelayMs(pendingDriveFailures.get(kind + ":" + r.id) || 0) && !swapRunsByRecord.has(kind + ":" + r.id);
    let msDue = msAll.filter(r => milestoneNeedsAction(r) && due("milestone", r));
    let gfDue = gfAll.filter(r => gasFallbackNeedsAction(r) && due("gasfallback", r));
    if (!msDue.length && !gfDue.length) return;
    // Driver destination binding (security audit WS2 F2 =
    // WS3 F-2.1, 2026-11-15): a stored record is only a claim
    // about where its legs send — before this unattended
    // driver signs any leg, every due record's destinations
    // are re-derived against the unlocked wallet's OWN
    // addresses. A record with a leg addressed anywhere else
    // is never driven: it stays for the user's own tap on
    // "Complete the swap" (a human checkpoint), with the
    // reason on its home row.
    if (msDue.some(r => milestoneTouchesArkade(r)) && !arkSession) {
      try { await arkEnsureSession(); } catch { /* resume parks the leg with the reason; binding below cannot convict an unbooted Arkade leg */ }
    }
    {
      const own = driverOwnAddresses();
      const msOk = [], gfOk = [];
      for (const r of msDue) {
        if (milestoneRecordDestinationCheck(r, own).ok) msOk.push(r);
        else { droveAny = true; homeMilestoneNotes.set(r.id, "Fluid won't finish this swap unattended — a step in it isn't addressed to this wallet. Tap “Complete the swap” to review and finish it yourself."); }
      }
      for (const r of gfDue) {
        if (gasFallbackRecordDestinationCheck(r, own).ok) gfOk.push(r);
        else { droveAny = true; homeGfbNotes.set(r.id, "Fluid won't finish this swap unattended — its destination isn't this wallet's address. Tap “Complete the swap” to review and finish it yourself."); }
      }
      msDue = msOk; gfDue = gfOk;
      if (!msDue.length && !gfDue.length) return;
    }
    droveAny = true;
    homeMilestoneBusy = true;
    try {
      for (const r of msDue) {
        if (!wallet) break;
        holdSwapRun("milestone:" + r.id);
        homeMilestoneNotes.set(r.id, "Finishing your swap…");
        try {
          const out = await resumeMilestoneRecord(r, () => {});
          if (out?.pending) homeMilestoneNotes.set(r.id, "Still finishing — it stays here until it lands.");
          else { homeMilestoneNotes.delete(r.id); toast("Swap complete ✓"); rescanAfterActivity(); }
        } catch (e) { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the driver */ } homeMilestoneNotes.set(r.id, humanizeTxError(e)); }
        let fresh = null;
        try { fresh = loadMilestoneRecords(localStorage).find(x => x.id === r.id) || null; if (fresh) syncPendingSwapHistory("milestone", fresh); } catch { /* as above */ }
        releaseSwapRun("milestone:" + r.id);
        settleDriveAttempt("milestone", r, fresh);
      }
      for (const r of gfDue) {
        if (!wallet) break;
        holdSwapRun("gasfallback:" + r.id);
        homeGfbNotes.set(r.id, "Finishing your swap…");
        try {
          const out = await completeGasFallbackSwap(wallet, r.id, () => {}, { storage: localStorage, onApprove: recordEvmApprovalGfb, tabId: TAB_ID });
          if (out?.holdsNative) homeGfbNotes.set(r.id, "Landed as gas money — nothing more to swap.");
          else { homeGfbNotes.delete(r.id); toast("Swap complete ✓"); rescanAfterActivity(); }
        } catch (e) { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the driver */ } homeGfbNotes.set(r.id, humanizeTxError(e)); }
        let fresh = null;
        try { fresh = loadGasFallbackRecords(localStorage).find(x => x.id === r.id) || null; if (fresh) syncPendingSwapHistory("gasfallback", fresh); } catch { /* as above */ }
        releaseSwapRun("gasfallback:" + r.id);
        settleDriveAttempt("gasfallback", r, fresh);
      }
    } finally { homeMilestoneBusy = false; }
  } finally {
    pendingDriveBusy = false;
    // Repaint only when a drive actually ran — the paint
    // kicks the driver again, and a pass that drove nothing
    // must not chain into another paint/kick cycle.
    if (droveAny && wallet) {
      paintHomeMilestoneSwaps();
      // The drive wrote/updated history entries; Activity
      // re-renders on scan renders only, so without this a
      // failed drive's in-progress row stays invisible
      // behind the tab's stale paint until the next scan
      // (found in this build's acceptance walk). The repaint
      // is spent only when Activity is the visible tab
      // (driver contention fix, 2026-11-14): rebuilding a
      // hidden list at the end of every drive was pure
      // contention, and the rows re-render on the next scan
      // render regardless.
      const actPane = $("tab-activity");
      if (actPane && !actPane.classList.contains("hidden")) {
        try { renderHistory(); } catch { /* Activity repaints on the next scan regardless */ }
      }
    }
  }
}
/** Arm the auto-driver: an immediate pass plus the 60 s
 *  tick (the other resume pollers' cadence). Called on
 *  unlock and from the home card's paint, so a wallet that
 *  opens unlocked (create/import) is covered too. */
function kickPendingSwapDriver() {
  if (!wallet) return;
  if (!pendingDriveTimer) pendingDriveTimer = setInterval(() => { drivePendingSwaps().catch(() => {}); }, 60000);
  drivePendingSwaps().catch(() => {});
}

/** THE milestone resume entry point (incident I1, 2026-11-14;
 *  built for the follow-on auto-continue build to drive):
 *  given a pending milestone record (a row of
 *  fluid_milestone_swaps_v1, e.g. from loadMilestoneRecords),
 *  arm and run its completion. State it needs: the unlocked
 *  module `wallet`, localStorage, the booted Arkade session
 *  if any. It advances the record first when a step is still
 *  landing (completeMilestoneSwap does), then runs the
 *  remaining legs from what actually arrived. Via-Arkade
 *  records carry the app-scope Arkade injections, so the
 *  driver and the home button finish them without the sheet. */
async function resumeMilestoneRecord(record, status = () => {}) {
  if (milestoneTouchesArkade(record)) { try { await arkEnsureSession(); } catch { /* the runner parks the Arkade leg with the reason */ } }
  // Cross-tab lease (2026-12-03): a manual completion is
  // still a signing run — it refuses in a tab without the
  // lease, with the refusal recorded in the journal, and the
  // other tab's driver carries the leg.
  const lease = canSignMoney();
  if (!lease.ok) {
    recordLeaseRefusal(localStorage, { kind: "milestone-leg", dest: record.legs?.[record.currentLeg]?.toAddress || null, amount: record.legs?.[record.currentLeg]?.fromAmount || null, label: record.label || "Multi-step swap", note: lease.reason });
    throw new Error(lease.reason);
  }
  // Pause-on-lock (audit WS2 F6): the run captures the lock
  // generation; if the wallet locks mid-composition, the
  // runner parks before its next signature.
  const epoch = lockEpoch;
  return completeMilestoneSwap(wallet, record.id, status, { storage: localStorage, onApprove: recordEvmApprovalGfb, payInvoice: payLnSwapInvoice, ...milestoneArkadeInjections(), arkadeAddress: arkSession?.address || null, onLegBroadcast: (rec) => syncPendingSwapHistory("milestone", rec), shouldStop: () => lockEpoch !== epoch, tabId: TAB_ID });
}

let homeMilestonePaintSeq = 0;
let homeMilestoneBusy = false;
/** The last completion outcome per record (error / pending
 *  note), rendered by every repaint — an outcome must survive
 *  the repaint that follows the attempt, or a failed
 *  completion reads as silence (found in the I1 walk). */
const homeMilestoneNotes = new Map();
/** Home pending-swap surfacing (incident I1, 2026-11-14;
 *  extended to the whole pending class by the
 *  auto-continuation build): after unlock, a wallet holding
 *  ANY unfinished swap sees it on the HOME screen — never
 *  buried in the swap sheet. Milestone and gas-fallback
 *  records show their line with the one-tap completion (the
 *  auto-driver also finishes them by itself while the app
 *  is open — the button is the manual alternative, not the
 *  only path); Satora and Mayan swaps in flight show their
 *  line and open the swap sheet on tap, where their claims
 *  and refunds live (their next steps are the operator's
 *  settlement or a deliberate user claim/refund — nothing
 *  for a driver to sign). Called from renderMain, so reopen
 *  + unlock surfaces it; every paint also kicks the
 *  auto-driver. */
async function paintHomeMilestoneSwaps() {
  const card = $("homeMilestoneCard"); if (!card) return;
  if (!wallet) { card.classList.add("hidden"); return; }
  // While a completion runs from this card, its row carries
  // the live status — a scan-driven repaint must not rebuild
  // the list under it and eat the outcome (found in the I1
  // verification walk, 2026-11-14).
  if (homeMilestoneBusy) { card.classList.remove("hidden"); return; }
  const seq = ++homeMilestonePaintSeq;
  try { await advanceMilestoneRecords(localStorage, { arkadeClaimPayout: milestoneArkadeInjections().arkadeClaimPayout }); } catch { /* surfacing never fails on the advancer */ }
  try { await advanceGasFallbackRecords(localStorage); } catch { /* as above */ }
  if (seq !== homeMilestonePaintSeq || !wallet) return;
  const host = $("homeMilestoneList"); if (!host) return;
  const records = loadMilestoneRecords(localStorage).filter(r => r.state === "leg-due" || r.state === "awaiting-credit");
  const gfRecords = loadGasFallbackRecords(localStorage).filter(r => r.state === "leg2-due" || r.state === "awaiting-credit");
  const satRecords = loadSatoraSwapRecords(localStorage).filter(r => !satoraSwapPhase(r.status).terminal);
  const mayRecords = loadMayanSwapRecords(localStorage).filter(r => !mayanSwapPhase(r.status).terminal);
  // 1Click swaps in flight show their line and open the swap
  // sheet on tap, like Satora's and Mayan's: after the deposit
  // there is nothing to sign — the protocol settles or refunds.
  const ocRecords = loadOneClickSwapRecords(localStorage).filter(r => !oneClickSwapPhase(r.status).terminal);
  if (!records.length && !gfRecords.length && !satRecords.length && !mayRecords.length && !ocRecords.length) { host.innerHTML = ""; card.classList.add("hidden"); kickPendingSwapDriver(); return; }
  card.classList.remove("hidden");
  const totalFinishing = records.length + gfRecords.length + satRecords.length + mayRecords.length + ocRecords.length;
  const titleEl = $("homeMilestoneTitle");
  if (titleEl) titleEl.textContent = homeFinishingTitle(totalFinishing);
  // Identical awaiting lines are ONE summarised row, never
  // duplicated identical paragraphs (§164): two identical
  // swaps finishing the same way read once, counted.
  // Records needing action keep their own row and button.
  const msEntries = [];
  for (const r of records) {
    const line = milestoneHistoryLine(r);
    const dup = !milestoneNeedsAction(r) && msEntries.find(e => e.line === line && !milestoneNeedsAction(e.r));
    if (dup) dup.count++;
    else msEntries.push({ r, line, count: 1 });
  }
  const row = (attr, id) => `<p class="tag" ${attr}="${esc(id || "")}" style="margin:6px 0 2px"></p>`;
  host.innerHTML = msEntries.map(e => row("data-home-ms", e.r.id)).join("")
    + gfRecords.map(r => row("data-home-gfb", r.id)).join("")
    + satRecords.map(r => row("data-home-sat", r.id)).join("")
    + mayRecords.map(r => row("data-home-may", r.id)).join("")
    + ocRecords.map(r => row("data-home-oc", r.id)).join("");
  host.querySelectorAll("[data-home-ms]").forEach((el, i) => {
    const r = msEntries[i].r;
    el.textContent = msEntries[i].count > 1 ? `${msEntries[i].count} swaps — ${msEntries[i].line}` : msEntries[i].line;
    if (milestoneNeedsAction(r)) {
      const b = document.createElement("button");
      b.className = "btn ghost";
      b.textContent = "Complete the swap";
      b.style.cssText = "width:auto;padding:8px 14px;margin:6px 0 4px";
      const st = document.createElement("span");
      st.className = "tag";
      st.style.marginLeft = "8px";
      if (homeMilestoneNotes.has(r.id)) st.textContent = homeMilestoneNotes.get(r.id);
      b.onclick = async () => {
        if (swapRunsByRecord.has("milestone:" + r.id)) return;
        b.disabled = true;
        holdSwapRun("milestone:" + r.id);
        homeMilestoneBusy = true;
        st.textContent = "Finishing your swap…";
        try {
          const out = await resumeMilestoneRecord(r, (t) => { st.textContent = t; });
          if (out?.pending) { homeMilestoneNotes.set(r.id, "Still finishing — it stays here until it lands."); st.textContent = homeMilestoneNotes.get(r.id); }
          else { homeMilestoneNotes.delete(r.id); toast("Swap complete ✓"); rescanAfterActivity(); }
        } catch (e) { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the home screen */ } homeMilestoneNotes.set(r.id, humanizeTxError(e)); st.textContent = homeMilestoneNotes.get(r.id); }
        try { const fresh = loadMilestoneRecords(localStorage).find(x => x.id === r.id); if (fresh) syncPendingSwapHistory("milestone", fresh); } catch { /* history never blocks the card */ }
        releaseSwapRun("milestone:" + r.id);
        homeMilestoneBusy = false;
        paintHomeMilestoneSwaps();
      };
      el.appendChild(document.createElement("br"));
      el.appendChild(b);
      el.appendChild(st);
    }
  });
  host.querySelectorAll("[data-home-gfb]").forEach((el, i) => {
    const r = gfRecords[i];
    el.textContent = gasFallbackHistoryLine(r);
    if (gasFallbackNeedsAction(r)) {
      const b = document.createElement("button");
      b.className = "btn ghost";
      b.textContent = "Complete the swap";
      b.style.cssText = "width:auto;padding:8px 14px;margin:6px 0 4px";
      const st = document.createElement("span");
      st.className = "tag";
      st.style.marginLeft = "8px";
      if (homeGfbNotes.has(r.id)) st.textContent = homeGfbNotes.get(r.id);
      b.onclick = async () => {
        if (swapRunsByRecord.has("gasfallback:" + r.id)) return;
        b.disabled = true;
        holdSwapRun("gasfallback:" + r.id);
        homeMilestoneBusy = true;
        st.textContent = "Finishing your swap…";
        try {
          const out = await completeGasFallbackSwap(wallet, r.id, (t) => { st.textContent = t; }, { storage: localStorage, onApprove: recordEvmApprovalGfb, tabId: TAB_ID });
          if (out?.holdsNative) { homeGfbNotes.set(r.id, "Landed as gas money — nothing more to swap."); st.textContent = homeGfbNotes.get(r.id); }
          else { homeGfbNotes.delete(r.id); toast("Swap complete ✓"); rescanAfterActivity(); }
        } catch (e) { try { console.warn("[fluid] raw failure:", e); } catch { /* never break the home screen */ } homeGfbNotes.set(r.id, humanizeTxError(e)); st.textContent = homeGfbNotes.get(r.id); }
        try { const fresh = loadGasFallbackRecords(localStorage).find(x => x.id === r.id); if (fresh) syncPendingSwapHistory("gasfallback", fresh); } catch { /* as above */ }
        releaseSwapRun("gasfallback:" + r.id);
        homeMilestoneBusy = false;
        paintHomeMilestoneSwaps();
      };
      el.appendChild(document.createElement("br"));
      el.appendChild(b);
      el.appendChild(st);
    }
  });
  host.querySelectorAll("[data-home-sat]").forEach((el, i) => {
    el.textContent = satoraSwapHistoryLine(satRecords[i]);
    el.style.cursor = "pointer";
    el.title = "Open in the swap sheet";
    el.onclick = () => $("actSwap").click();
  });
  host.querySelectorAll("[data-home-may]").forEach((el, i) => {
    el.textContent = mayanSwapHistoryLine(mayRecords[i]);
    el.style.cursor = "pointer";
    el.title = "Open in the swap sheet";
    el.onclick = () => $("actSwap").click();
  });
  host.querySelectorAll("[data-home-oc]").forEach((el, i) => {
    el.textContent = oneClickSwapHistoryLine(ocRecords[i]);
    el.style.cursor = "pointer";
    el.title = "Open in the swap sheet";
    el.onclick = () => $("actSwap").click();
  });
  kickPendingSwapDriver();
}

function refreshHomeBackupCard() {
  const card = $("homeBackupCard"); if (!card) return;
  let showCard = false;
  try {
    showCard = !!wallet
      && localStorage.getItem(BACKUP_STATE_KEY) === "pending"
      && sessionStorage.getItem(BACKUP_DISMISS_KEY) !== "1";
  } catch { showCard = false; }
  card.classList.toggle("hidden", !showCard);
}
$("homeBackupDismiss").onclick = () => {
  try { sessionStorage.setItem(BACKUP_DISMISS_KEY, "1"); } catch { /* session storage unavailable — the card simply stays */ }
  refreshHomeBackupCard();
};
$("homeBackupBtn").onclick = () => {
  if (!wallet) return;
  openSheet(`<h3>Confirm your backup</h3><div id="backupQuizBox"></div>`);
  const mount = () => mountSeedQuiz($("backupQuizBox"), wallet.mnemonic.phrase, {
    onPass: () => {
      try { localStorage.setItem(BACKUP_STATE_KEY, "confirmed"); } catch { /* storage unavailable */ }
      refreshHomeBackupCard();
      closeSheet();
      toast("Backup confirmed — your words are right");
    },
    onLater: () => closeSheet(),
    onWords: () => {
      const box = $("backupQuizBox"); if (!box) return;
      box.innerHTML = `<p>Your ${wallet.mnemonic.phrase.trim().split(/\s+/).length} words, in order — check them against your paper, then take the check again.</p>
        <div class="seed">${seedGridHtml(wallet.mnemonic.phrase)}</div>
        <button class="btn" data-quiz-retry style="margin-top:10px">Back to the check</button>`;
      box.querySelector("[data-quiz-retry]").onclick = mount;
    },
  });
  mount();
};
/** Creation-time wait (NAMES RESOLUTION RULE, strengthened
 *  2026-11-09): after a wallet claims its name during onboarding
 *  (create, or import with a new name), creation is NOT complete
 *  until an actual registry read shows the name resolving to THIS
 *  wallet. The sheet shows what was submitted, what it is waiting
 *  for, and the elapsed time; it polls the published registry every
 *  10 seconds. It NEVER auto-completes on a timeout: past ~15
 *  minutes it offers keep waiting / retry the claim submission /
 *  continue without a username. The ONLY bypass is that explicit
 *  continue-without-a-username tap (dismissing the sheet is the
 *  same deliberate bypass, via the sheet-close hook). A registry
 *  read showing DIFFERENT addresses is a lost race: creation does
 *  not complete under that name — the sheet loops back to a name
 *  step (claim a different name) or the same bypass. */
function showNameCreationWait(name, accepted, { startConflict = false } = {}) {
  let currentName = name;
  let entryText = "";
  const rebuildEntryText = () => {
    const entry = buildNameEntry(currentName, wallet.address, bitcoinAddress(wallet.mnemonic.phrase), null, algoAddressFromPhrase(wallet.mnemonic.phrase), solanaAddressFromPhrase(wallet.mnemonic.phrase), tronAddressFromPhrase(wallet.mnemonic.phrase), suiAddressFromPhrase(wallet.mnemonic.phrase));
    entryText = JSON.stringify(entry).slice(1, -1) + ",";
  };
  rebuildEntryText();
  let settled = false;
  let poll = null, tick = null;
  let startedAt = Date.now();
  let longWaitDismissed = false;
  const stopTimers = () => { if (poll) { clearInterval(poll); poll = null; } if (tick) { clearInterval(tick); tick = null; } };
  const finish = () => { settled = true; stopTimers(); sheetCloseHook = null; closeSheet(); refreshGate(); };
  openSheet(`<h3 style="margin:4px 0" id="ncWaitTitle">Your name: ${esc(currentName)}.${FLUID_DOMAIN}</h3>
    <p class="tag" id="ncWaitStatus">${startConflict ? esc(NAME_STATE_COPY.conflict) : (accepted > 0 ? esc(NAME_STATE_COPY.publishing) : esc(NAME_STATE_COPY.saved))}</p>
    <p class="tag" id="ncSubmitted">Claim submitted for ${esc(currentName)}.${FLUID_DOMAIN} — signed with your wallet's key and sent to the public relays.</p>
    <p class="tag" id="ncWaiting">Waiting for ${esc(currentName)} to appear in the public registry, resolving to your wallet… elapsed <span id="ncElapsed">0:00</span></p>
    <button class="btn ${startConflict || accepted > 0 ? "hidden" : ""}" id="ncPublishBtn">Publish my name</button>
    <div id="ncLongWait" class="hidden">
      <p class="tag" style="margin-top:10px">This is taking longer than usual. Your claim is still publishing — nothing is wrong with your wallet, and this screen will never finish on its own without your name live.</p>
      <button class="btn ghost" id="ncKeepWaiting">Keep waiting</button>
      <button class="btn ghost" id="ncRetryBtn">Retry the claim submission</button>
    </div>
    <div id="ncConflictBox" class="${startConflict ? "" : "hidden"}">
      <input id="ncNewName" spellcheck="false" autocomplete="off" autocorrect="off" data-autofocus placeholder="Pick a different name" autocapitalize="none" style="margin-top:10px">
      <button class="btn" id="ncClaimOtherBtn">Claim this name instead</button>
      <p class="msg err" id="ncSheetMsg"></p>
    </div>
    <button class="btn hidden" id="ncEnterBtn">Enter Fluid →</button>
    <button class="btn ghost" id="ncSkipBtn" style="margin-top:10px">Continue without a username — you can claim one later; until then nobody can send to you by name</button>
    <p class="tag" style="margin-top:12px"><b>Publish it yourself instead (fallback):</b> copy your entry, then add it into <b>names.json</b> in the GitHub repo:</p>
    <div class="seed" style="font-size:12px" id="ncEntryText">${entryText}</div>
    <button class="btn ghost" id="ncCopyEntry">Copy entry</button>
    <a class="btn ghost" style="display:block;text-align:center;text-decoration:none;margin-top:8px" href="https://codeberg.org/Townsvilledh/fluid-wallet/src/branch/main/names.json" target="_blank" rel="noopener">Open names.json on Codeberg ↗</a>`);
  sheetCloseHook = () => { if (!settled) { settled = true; stopTimers(); refreshGate(); } };
  if (startConflict) {
    // Import-conflict: this device submitted nothing — the name was
    // already registered elsewhere. Say exactly that, and hide the
    // waiting line until a loop-back claim starts a real wait.
    $("ncSubmitted").textContent = "This name is already registered to a different wallet — nothing was submitted for it from this device.";
    $("ncWaiting").style.display = "none";
  }
  $("ncCopyEntry").onclick = () => copyText(entryText, $("ncCopyEntry"));
  $("ncSkipBtn").onclick = finish;
  $("ncEnterBtn").onclick = finish;
  const paintElapsed = () => {
    const el = $("ncElapsed"); if (!el) return;
    const s = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
    el.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    if (s >= 900 && !longWaitDismissed) { const lw = $("ncLongWait"); if (lw) lw.classList.remove("hidden"); }
  };
  tick = setInterval(paintElapsed, 1000); paintElapsed();
  $("ncKeepWaiting").onclick = () => { longWaitDismissed = true; $("ncLongWait").classList.add("hidden"); };
  const resubmit = async (btn) => {
    if (btn) btn.disabled = true;
    try {
      // Resubmit the claim THE USER MADE — including any Lightning
      // fields folded into it — never a stripped variant.
      const held = loadPendingClaim();
      const same = held && held.name === currentName;
      const n = await submitNameClaim(currentName, same ? (held.ln || null) : null, same ? (held.lnOffer || null) : null);
      const st = $("ncWaitStatus"); if (st) st.textContent = n > 0 ? NAME_STATE_COPY.publishing : NAME_STATE_COPY.saved;
      const pb = $("ncPublishBtn"); if (pb) pb.classList.toggle("hidden", n > 0);
      if (n === 0 && btn) btn.disabled = false;
    } catch { if (btn) btn.disabled = false; }
  };
  $("ncPublishBtn").onclick = (e) => resubmit(e.currentTarget);
  $("ncRetryBtn").onclick = (e) => resubmit(e.currentTarget);
  $("ncClaimOtherBtn").onclick = async () => {
    const want = normalizeFluidName($("ncNewName").value);
    if (!validateFluidName(want)) return msg("ncSheetMsg", "Name must be 3-20 chars: letters, numbers, underscore; start with a letter.");
    msg("ncSheetMsg", "Checking the registry…", true);
    const hit = await resolveFluidName(want).catch(() => null);
    if (hit) return msg("ncSheetMsg", "That name is already claimed. Try another.");
    try { await submitNameClaim(want, null); } catch (e) { return msg("ncSheetMsg", "Claim failed: " + (e.message || e)); }
    currentName = want;
    rebuildEntryText();
    startedAt = Date.now(); longWaitDismissed = false;
    $("ncWaitTitle").textContent = "Your name: " + want + "." + FLUID_DOMAIN;
    $("ncSubmitted").textContent = "Claim submitted for " + want + "." + FLUID_DOMAIN + " — signed with your wallet's key and sent to the public relays.";
    $("ncWaiting").style.display = "";
    $("ncWaiting").innerHTML = "";
    $("ncWaiting").textContent = "Waiting for " + want + " to appear in the public registry, resolving to your wallet… elapsed ";
    const el = document.createElement("span"); el.id = "ncElapsed"; el.textContent = "0:00"; $("ncWaiting").appendChild(el);
    $("ncWaitStatus").textContent = NAME_STATE_COPY.publishing;
    $("ncConflictBox").classList.add("hidden");
    msg("ncSheetMsg", "");
    const et = $("ncEntryText"); if (et) et.textContent = entryText;
    if (!poll) poll = setInterval(check, 10000);
    check();
  };
  let repairTried = false, repairBusy = false;
  const check = async () => {
    if (settled || !wallet) return;
    const hit = await resolveFluidName(currentName).catch(() => null);
    if (settled) return;
    if (!hit) {
      // Repair inheritance (audit P0-1): past the repair window
      // with still no registry entry, ask the relays for the claim
      // EVENT itself. Findable = the pipeline is merely behind —
      // keep waiting. Unfindable = the claim is lost: show the
      // REPAIR wording and re-send the claim ONCE, right here in
      // the wait, instead of leaving the sheet at "Publishing…"
      // forever. (The manual Retry button stays available.)
      const p = loadPendingClaim();
      if (p && p.published && p.eventId && !repairTried && !repairBusy
        && Date.now() - (p.publishedAt || p.submittedAt || startedAt) >= NAME_CLAIM_REPAIR_AFTER_MS) {
        repairBusy = true;
        try {
          const q = await queryNameClaimEvent(p.eventId).catch(() => ({ found: false }));
          if (!settled && !q.found && wallet) {
            repairTried = true;
            const st = $("ncWaitStatus"); if (st) st.textContent = NAME_STATE_COPY.repair;
            await resubmit(null);
            startedAt = Date.now();
          }
        } finally { repairBusy = false; }
      }
      return;
    }
    const statusEl = $("ncWaitStatus"), enterBtn = $("ncEnterBtn"), skipBtn = $("ncSkipBtn");
    if (!statusEl || !enterBtn) return;
    if (String(hit.evm || "").toLowerCase() === String(wallet.address).toLowerCase()) {
      statusEl.textContent = NAME_STATE_COPY.live;
      enterBtn.classList.remove("hidden");
      if (skipBtn) skipBtn.classList.add("hidden");
      const lw = $("ncLongWait"); if (lw) lw.classList.add("hidden");
      const cb = $("ncConflictBox"); if (cb) cb.classList.add("hidden");
      stopTimers();
    } else {
      statusEl.textContent = NAME_STATE_COPY.conflict;
      const cb = $("ncConflictBox"); if (cb) cb.classList.remove("hidden");
      if (poll) { clearInterval(poll); poll = null; }
    }
  };
  if (!startConflict) { poll = setInterval(check, 10000); check(); }
}
function renderNameSection() {
  const gen = ++nameSectionGen;
  const stored = localStorage.getItem("fluid_name");
  const myAddr = wallet ? wallet.address : null;
  // Held-claim hygiene: a pending claim belongs to ONE name and ONE
  // wallet. A record left by a replaced wallet, or for a name this
  // device no longer holds, is stale — drop it rather than let it
  // paint another wallet's state.
  {
    const held = loadPendingClaim();
    if (held && (held.name !== stored || (myAddr && held.evm && String(held.evm).toLowerCase() !== String(myAddr).toLowerCase()))) savePendingClaim(null);
  }
  const stillCurrent = () => gen === nameSectionGen
    && localStorage.getItem("fluid_name") === stored
    && (wallet ? wallet.address : null) === myAddr;
  // The home header greets by Fluid name (Ethuram's requirement): set it
  // here because every name-state change (claim, adoption, removal)
  // flows through this function, and renderMain calls it on unlock.
  // BUT the greeting is earned only by a LIVE name (audit P0-1:
  // auditwalk26 was greeted for over an hour by a name that had
  // never landed in the registry). A held pending claim means "not
  // proven live yet" — suppress the name until the registry refine
  // below clears the claim (the live paint restores the greeting).
  const greetName = stored && !loadPendingClaim() ? stored : null;
  $("welcomeText").textContent = formatWelcomeHeader(greetName);
  // The section DESCRIPTION names the current wallet's name or the
  // generic placeholder — painted HERE, unconditionally, on every
  // render and in both states (QA round 3): it used to be written
  // only on the owned branch below (and set-only in renderMain), so
  // the claim state never repainted it — after remove + import in
  // one session it kept the REMOVED wallet's name until a page
  // reload reset the DOM to the static placeholder. This function
  // is now the description's ONLY writer.
  $("namePreview").textContent = stored ? stored + "." + FLUID_DOMAIN : "you." + FLUID_DOMAIN;
  if (!stored) { stopNamePoll(); show("ownedNameBox", false); show("claimForm", true); return; }
  show("claimForm", false);
  show("ownedNameBox", true);
  $("ownedNameText").textContent = stored + "." + FLUID_DOMAIN;
  // Truthfulness (QA 2026-11-07): the note under the name states the
  // LOCAL state by default. The public-registry wording is earned
  // only when the registry lookup below resolves the name to THIS
  // wallet — a name claimed on-device but never published must not
  // be described as registered.
  const noteEl = $("ownedNameNote");
  if (noteEl) noteEl.textContent = "This name is saved on this device — publish its entry so other Fluid wallets can resolve it.";
  // The five-state paint (nameClaimState + NAME_STATE_COPY): the note
  // and the one finishing action for the state — Publish my name
  // (saved), Publish again (publishing), Pick a different name
  // (conflict), nothing (live). Painted immediately from the local
  // claim state, then refined by the registry lookup below: a name
  // pending from THIS device shows as PUBLISHING, never as free,
  // taken, or done.
  const paintNameState = (state) => {
    if (!stillCurrent()) return;
    if (noteEl && NAME_STATE_COPY[state]) noteEl.textContent = NAME_STATE_COPY[state];
    const box = $("ownedNameState");
    if (!box) return;
    if (state === "publishing" || state === "repair") {
      box.innerHTML = `<button class="btn ghost" id="nsRepublishBtn" style="width:auto;padding:6px 12px">Publish again</button>`;
      $("nsRepublishBtn").onclick = async () => {
        const p = loadPendingClaim(); if (!p || !wallet) return;
        try { await submitNameClaim(p.name, p.ln || null, p.lnOffer || null); } catch { /* the state repaint reports the outcome */ }
        renderNameSection();
      };
      ensureNamePoll();
    } else if (state === "saved") {
      stopNamePoll();
      box.innerHTML = `<button class="btn" id="nsPublishBtn">Publish my name</button>`;
      $("nsPublishBtn").onclick = async () => {
        const btn = $("nsPublishBtn"); if (btn) btn.disabled = true;
        try {
          const p = loadPendingClaim();
          const n = await submitNameClaim(stored, p ? (p.ln || null) : null, p ? (p.lnOffer || null) : null);
          msg("nameMsg", n > 0 ? NAME_STATE_COPY.publishing : NAME_STATE_COPY.saved, true);
        } catch (e) { msg("nameMsg", "Publish failed: " + (e.message || e)); }
        renderNameSection();
      };
    } else if (state === "conflict") {
      stopNamePoll();
      box.innerHTML = `<button class="btn ghost" id="nsPickOtherBtn" style="width:auto;padding:6px 12px">Pick a different name</button>`;
      $("nsPickOtherBtn").onclick = () => {
        localStorage.removeItem("fluid_name");
        savePendingClaim(null);
        msg("nameMsg", "");
        renderNameSection();
        renderMain();
      };
    } else {
      if (state === "live" && loadPendingClaim()) savePendingClaim(null);
      if (state === "live") $("welcomeText").textContent = formatWelcomeHeader(stored);
      stopNamePoll();
      box.innerHTML = "";
    }
  };
  paintNameState(nameClaimState({ stored, pending: loadPendingClaim(), registryHit: null, myEvm: myAddr }));
  // REPAIR truth check (audit P0-1): a claim stuck at PUBLISHING
  // past the repair window gets asked the hard question — is its
  // event still findable on ANY relay (by id — the only read shape
  // that proved reliable)? If yes, the pipeline is merely behind
  // and the state stays PUBLISHING. If no, the claim is LOST:
  // paint REPAIR and re-publish ONCE per unlock session, telling
  // the user on the name message line. Triggered from the registry
  // refine below (unlock render and every More-tab render flow
  // through it, and the 20s name poll re-renders while pending).
  let truthBusy = false;
  const maybeRepair = async (registryHit) => {
    if (truthBusy || !stillCurrent() || !wallet) return;
    const p = loadPendingClaim();
    if (!p || !p.published || !p.eventId) return;
    if (nameClaimState({ stored, pending: p, registryHit, myEvm: myAddr }) !== "publishing") return;
    if (Date.now() - (p.publishedAt || p.submittedAt || 0) < NAME_CLAIM_REPAIR_AFTER_MS) return;
    truthBusy = true;
    try {
      const q = await queryNameClaimEvent(p.eventId).catch(() => ({ found: false }));
      if (!stillCurrent()) return;
      const st = nameClaimState({ stored, pending: loadPendingClaim(), registryHit, myEvm: myAddr, eventFound: q.found, now: Date.now() });
      if (st !== "repair") return;
      paintNameState("repair");
      const key = "fluid_name_autorepair_" + p.eventId;
      let done = false;
      try { done = sessionStorage.getItem(key) === "1"; if (!done) sessionStorage.setItem(key, "1"); } catch { /* no sessionStorage — the manual button remains */ }
      if (!done) {
        msg("nameMsg", "Your earlier claim for " + stored + " never reached the public registry — sending it again now.", true);
        try { await submitNameClaim(p.name, p.ln || null, p.lnOffer || null); } catch { /* the repaint reports the outcome */ }
        if (stillCurrent()) renderNameSection();
      }
    } finally { truthBusy = false; }
  };
  // Prefill from THIS wallet's own keys right away; the registry
  // entry (what senders actually resolve) refines the fields when
  // it loads. The addresses are derived from the current wallet's
  // phrase at render time — never read from the family globals
  // (btcAddr / algoAddr), which are populated for whichever wallet
  // the balance loaders last ran against and can still hold the
  // PREVIOUS wallet's addresses right after a switch (QA F11
  // round 2: a fresh wallet's section showed the replaced wallet's
  // Algorand address until a page reload).
  if (wallet) {
    $("ownedEvm").textContent = wallet.address;
    $("ownedBtc").textContent = bitcoinAddress(wallet.mnemonic.phrase);
    $("ownedAlgo").textContent = algoAddressFromPhrase(wallet.mnemonic.phrase);
  }
  $("copyOwnedEvm").onclick = () => copyText($("ownedEvm").textContent, $("copyOwnedEvm"));
  $("copyOwnedBtc").onclick = () => copyText($("ownedBtc").textContent, $("copyOwnedBtc"));
  $("copyOwnedAlgo").onclick = () => copyText($("ownedAlgo").textContent, $("copyOwnedAlgo"));
  // The value the Lightning row's Copy button copies. A registered
  // node offer is long and the row shows a shortened form — copying
  // the DISPLAY text would hand out a broken offer, so paintOwnedLn
  // keeps the full value here.
  let ownedLnCopyValue = "";
  $("copyOwnedLn").onclick = () => copyText(ownedLnCopyValue || $("ownedLn").textContent, $("copyOwnedLn"));
  // The owned box shows the SAME fields the claim form takes (QA
  // F11): EVM, Bitcoin, Algorand, and Lightning in both states. The
  // Lightning row is always present. Round 3 (native Lightning,
  // 2026-11-09): the row is painted from the registry ENTRY, not a
  // bare address — a registered lnOffer (the wallet's own node) is
  // the headline state and hides the add form; a hosted address
  // alone still shows the form, because the native option remains
  // addable on top of it; neither shows "Not registered yet" with
  // the form. The form ALSO renders when the registry couldn't be
  // checked — the entry is built locally from the user's own keys,
  // so a failed registry read must never suppress it; the honest
  // note and the form appear together.
  const paintOwnedLn = (entry, unknown = false) => {
    const note = $("ownedLnNote");
    const paintNote = (text) => { if (note) { note.textContent = text || ""; note.classList.toggle("hidden", !text); } };
    const offer = entry && entry.lnOffer ? String(entry.lnOffer) : "";
    const hosted = entry && entry.ln ? String(entry.ln) : "";
    if (offer) {
      ownedLnCopyValue = offer;
      $("ownedLn").textContent = "Your Fluid node: " + (offer.length > 42 ? offer.slice(0, 24) + "…" + offer.slice(-8) : offer);
      show("copyOwnedLn", true); show("ownedLnAdd", false);
      // Capacity truth (Lightning completion audit §5.6.2): a
      // registered offer is money-in only when the node has a
      // channel with room in it. Read the LIVE session when one is
      // running on mainnet; without a session, never assert
      // capacity — point at the panel instead. The offer is bound
      // to the node, not the channel: gaining a channel later makes
      // this same registration payable with no re-registration.
      let noteText;
      if (lnSession && lnSession.network === "bitcoin") {
        let recvMsat = 0;
        try { recvMsat = Number(lnSession.balance().receivableMsat || 0); } catch { recvMsat = 0; }
        noteText = recvMsat > 0
          ? "Registered — pays your own node, no outside service. Your node can receive up to ~" + Math.floor(recvMsat / 1000).toLocaleString("en-GB") + " sats right now; Fluid must be open on this device when you're paid."
          : "Registered but not yet payable — your node can't receive yet: it has no channel with room in it. A channel with room is what lets sats arrive. Open the Lightning panel (Wallet tab → Lightning) to get a channel; this same registration becomes payable the moment a channel has room — no need to register again.";
      } else {
        noteText = "Registered — pays your own node, no outside service. Open the Lightning panel once to start your node and see whether it can receive yet: payments to your name need a channel with room in the node, and Fluid open on this device when you're paid.";
      }
      if (hosted) noteText += " A hosted address (" + hosted + ") is also registered to this name.";
      paintNote(noteText);
    } else if (hosted) {
      ownedLnCopyValue = hosted;
      $("ownedLn").textContent = hosted;
      show("copyOwnedLn", true); show("ownedLnAdd", true);
      paintNote("This name receives Lightning at the hosted address above. Your own Fluid node is the first choice — register it below and payments come straight to this app instead.");
    } else if (unknown) {
      ownedLnCopyValue = "";
      $("ownedLn").textContent = "Couldn't check the registry just now";
      show("copyOwnedLn", false); show("ownedLnAdd", true);
      paintNote("");
    } else {
      ownedLnCopyValue = "";
      $("ownedLn").textContent = "Not registered yet";
      show("copyOwnedLn", false); show("ownedLnAdd", true);
      paintNote("");
    }
  };
  paintOwnedLn(null);
  lnNativeTermsPainted = false; // a fresh section render has no terms painted (the label hold survives by design)
  paintLnNodeStatus();
  $("ownedLn").textContent = "Checking the registry…";
  show("copyOwnedLn", false); show("ownedLnAdd", false);
  // --- Native Lightning registration: "Use my Fluid node" ---
  // First choice on the card (owner directive 2026-11-09: Lightning
  // is Fluid-native — no external wallet creation, Lightning or
  // not). Step 1 starts the wallet's own node on mainnet if it
  // isn't running, takes its amountless BOLT 12 offer, and paints
  // the honest terms — the live receivable decides whether the
  // copy says "can receive" or "registered but not yet payable"
  // (completion audit §5.6.2; the receivable-0 sentence is the
  // audit's lnReceivePlan wording). Step 2 registers that offer to
  // the name through the signed-claim pipeline: folded into the
  // held claim while the name isn't live, merged into the
  // published entry by the processor as a same-owner update once
  // it is. A hosted address already registered or held is carried
  // along untouched.
  let lnNativeState = null;
  // A registration that was sent but not yet SEEN in the registry:
  // the button becomes a one-tap re-check that reads the registry
  // and reports its live state — "on its way" is never the final
  // word (field evidence 2026-11-10: the owner couldn't tell
  // whether registration had worked, and it had not).
  let lnPendingVerify = null;
  const paintNativeTerms = () => {
    const terms = $("ownedLnNativeTerms"), copy = $("ownedLnNativeCopy"), btn = $("ownedLnNativeBtn");
    if (!terms || !copy || !btn) return;
    if (!lnNativeState) { terms.classList.add("hidden"); lnNativeTermsPainted = false; btn.textContent = lnStatusSnapshot().nativeBtnLabel; return; }
    terms.classList.remove("hidden");
    lnNativeTermsPainted = true;
    // Explicit success state (owner directive, 2026-11-10): step 1
    // ends by SAYING the node is created and ready, in the terms
    // themselves — the flow never just reverts to the start button.
    const readyLead = "✓ Your Fluid node is ready — set up and running on this device. ";
    const recvSats = Math.floor((lnNativeState.receivableMsat || 0) / 1000);
    if (recvSats > 0) {
      copy.textContent = readyLead + "Your node can receive up to ~" + recvSats.toLocaleString("en-GB") + " sats right now. Payments to your name will come to this node — Fluid must be open on this device when you're paid.";
      btn.textContent = "Register my node";
    } else {
      copy.textContent = readyLead + "Registered but not yet payable: your node can't receive yet — it has no channel with room in it. A channel with room is what lets sats arrive. You can register now and get a channel later (Wallet tab → Lightning → Channels) — this registration becomes payable the moment a channel has room; you won't need to register again. Until then, payments to your name will fail.";
      btn.textContent = "Register anyway — I'll get a channel";
    }
  };
  $("ownedLnNativeBtn").onclick = async () => {
    if (!wallet) return msg("nameMsg", "Unlock your wallet first.");
    const btn = $("ownedLnNativeBtn");
    // Re-check path: a sent registration that the registry hadn't
    // shown yet gets one fresh registry read and a plain answer.
    if (lnPendingVerify && !lnNativeState) {
      lnNativeLabelHold = false;
      if (btn) btn.disabled = true;
      try {
        const hit = await resolveFluidName(lnPendingVerify.name).catch(() => null);
        if (hit && hit.lnOffer === lnPendingVerify.offer) {
          lnPendingVerify = null;
          msg("nameMsg", "Registered ✓ — the registry now shows your node's offer for " + lnPendingVerifyName() + ".", true);
          renderNameSection();
        } else {
          msg("nameMsg", "Still not in the registry — your signed registration was sent, but the registry doesn't show your node's offer yet. Give it a few more minutes and check again.");
          if (btn) btn.textContent = "Check the registry again";
          lnNativeLabelHold = true;
        }
      } finally { if (btn) btn.disabled = false; }
      return;
    }
    if (!lnNativeState) {
      lnNativeLabelHold = false;
      lnNativeOfferError = null;
      paintLnNodeStatus();
      if (lnSession && lnSession.network !== "bitcoin") return msg("nameMsg", "Your Lightning node is on a test network right now — switch it to Bitcoin (mainnet) in the Lightning panel first, so the offer you register can receive real payments.");
      if (btn) btn.disabled = true;
      // The busy label ("Starting your node…") is restored on
      // EVERY exit path of this branch (audit batch 4, F1): the
      // finally below puts the resting label back unless the
      // success path ran, where paintNativeTerms() takes over the
      // label with the registration step's own wording, or the
      // connecting-failure path ended in its own deliberate state
      // (held), which owns the button until the next tap.
      let painted = false;
      let held = false;
      try {
        if (!lnSession) {
          if (btn) btn.textContent = "Starting your node…";
          // The shared boot (completion build): resumable verified
          // download + stage-identified failures. A boot failure
          // here says exactly that and registers NOTHING — it never
          // degrades into a fallback.
          await lnEnsureSession("bitcoin");
        }
        let offer = lnAddrOfferNow();
        if (!offer) {
          // The node is running but has no offer yet: building one
          // needs a peer connection, and connecting is the APP's
          // job — lnEnsureSession dialled the default peer on its
          // own when the node booted. State the ONE true state
          // beside the button (running, connecting, automatic —
          // never "ready" before an offer exists, and never a
          // pointer into Advanced), keep the button disabled for
          // the whole wait so it can never sit live-looking but
          // dead, and let the wait finish this step when the offer
          // lands. Before this fix, this branch returned at once
          // with the label restored to "Register my node — it's
          // ready": the next tap re-ran the same instant failure
          // and nothing on screen changed — a dead button (owner
          // field evidence, 2026-11-10).
          lnNativeOfferError = "Your Fluid node is running on this device. It's connecting to the Lightning network so it can build its offer — that happens on its own and takes a few seconds. You don't need to do anything, and you don't need to connect anything yourself.";
          if (btn) btn.textContent = "Connecting your node…";
          paintLnNodeStatus();
          offer = await lnAwaitOffer(60000);
        }
        if (!offer) {
          // A full minute with no connection: say so plainly, in
          // the same persistent place, and leave an honest working
          // control — Try again — never the register promise.
          lnNativeOfferError = "Your Fluid node is running, but it couldn't connect to the Lightning network just now — check your internet connection, then tap Try again. Nothing was registered.";
          paintLnNodeStatus();
          if (btn) { btn.disabled = false; btn.textContent = "Try again"; lnNativeLabelHold = true; }
          held = true;
          return msg("nameMsg", "Your node is running, but it couldn't connect to the Lightning network just now — check your internet connection, then tap Try again. Nothing was registered.");
        }
        lnNativeOfferError = null;
        let recv = 0;
        try { recv = Number(lnSession.balance().receivableMsat || 0); } catch { recv = 0; }
        lnNativeState = { offer, receivableMsat: recv };
        paintNativeTerms();
        painted = true;
      } catch (e) {
        const stage = e && e.stage;
        if (stage === "download") msg("nameMsg", "Your node couldn't load — the node program didn't finish downloading (a slow or dropped connection?). Any part that arrived is kept on your phone, so retrying continues from there. Nothing was registered.");
        else if (stage === "integrity") msg("nameMsg", "Your node couldn't load — the downloaded code didn't match this app's fingerprint, so it wasn't run. Nothing was registered.");
        else if (stage === "chain") msg("nameMsg", "Your node couldn't load — it couldn't read the Bitcoin chain tip to start. Nothing was registered.");
        else msg("nameMsg", "Your node couldn't start just now: " + lnErrorText(e) + " Nothing was registered.");
      } finally {
        if (btn && !held) {
          btn.disabled = false;
          // The resting label is state-derived, never a blind
          // revert: with a node running it offers registration,
          // with none it offers the start — the label itself tells
          // the user which world they're in.
          if (!painted) btn.textContent = lnStatusSnapshot().nativeBtnLabel;
        }
        paintLnNodeStatus();
      }
      return;
    }
    const offer = lnNativeState.offer;
    if (btn) btn.disabled = true;
    try {
      const hit = await resolveFluidName(stored).catch(() => null);
      const mine = !!(hit && hit.evm && String(hit.evm).toLowerCase() === String(wallet.address).toLowerCase());
      const held = loadPendingClaim();
      const keepLn = (mine && hit.ln) || (held && held.name === stored ? (held.ln || null) : null) || null;
      const n = await submitNameClaim(stored, keepLn, offer);
      lnNativeState = null;
      paintNativeTerms();
      if (n === 0) {
        // Held claim: a defined state, NOT a registration.
        msg("nameMsg", "Your offer was folded into the claim saved on this device — it publishes together with your name when the name goes live. It is not in the registry yet.", true);
        if (btn) btn.disabled = false;
        renderNameSection();
        return;
      }
      // Sent is not registered: verify against the registry itself
      // and say which one it is.
      msg("nameMsg", "Registration sent — checking the registry…", true);
      let verified = false;
      for (let i = 0; i < 9 && !verified; i++) {
        await new Promise((r) => setTimeout(r, 8000));
        const check = await resolveFluidName(stored).catch(() => null);
        verified = !!(check && check.lnOffer === offer);
      }
      if (verified) {
        msg("nameMsg", "Registered ✓ — the registry now shows your node's offer for " + stored + ".fluid.", true);
      } else {
        lnPendingVerify = { offer, name: stored };
        msg("nameMsg", "Your signed registration was sent, but the registry doesn't show it yet — claims usually appear within a few minutes.");
        if (btn) btn.textContent = "Check the registry again";
        lnNativeLabelHold = true;
      }
    } catch (e) { msg("nameMsg", "Could not register your node: " + (e.message || e)); }
    if (btn) btn.disabled = false;
    renderNameSection();
  };
  const lnPendingVerifyName = () => (lnPendingVerify ? lnPendingVerify.name : stored) + ".fluid";
  $("ownedLnAddBtn").onclick = async () => {
    if (!wallet) return msg("nameMsg", "Unlock your wallet first.");
    const ln = $("ownedLnInput").value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ln)) return msg("nameMsg", "That doesn't look like a Lightning address (name@domain).");
    // The hosted address rides the signed-claim pipeline in both
    // states: folded into the held claim while the name isn't live
    // yet, and merged into the published entry by the processor as
    // a same-owner update once it is — the processor verifies the
    // signature recovers this wallet's EVM before the entry moves.
    // A native offer already registered or held is carried along.
    const hit = await resolveFluidName(stored).catch(() => null);
    const held = loadPendingClaim();
    const keepOffer = (hit && hit.lnOffer) || (held && held.name === stored ? (held.lnOffer || null) : null) || null;
    try {
      const n = await submitNameClaim(stored, ln, keepOffer);
      msg("nameMsg", n > 0 ? "Lightning address on its way into the registry — " + NAME_STATE_COPY.publishing : "Lightning address added to your claim — " + NAME_STATE_COPY.saved, true);
    } catch (e) { msg("nameMsg", "Could not update your claim: " + (e.message || e)); }
    renderNameSection();
  };
  $("copyOwnedEntryBtn").onclick = () => copyText($("ownedEntry").textContent, $("copyOwnedEntryBtn"));
  resolveFluidName(stored).then(async (hit) => {
    if (!stillCurrent()) return;
    if (!hit) {
      // No entry resolved — two different truths hide behind it:
      // the registry couldn't be read at all, or this name simply
      // isn't published yet (the normal state of a freshly created
      // wallet). Round 1 collapsed both into "couldn't check" and
      // hid the Lightning add form (QA F11 round 2). Tell them
      // apart with the canonical registry read; either way the
      // form renders — only the note differs.
      const reg = await fetchNameRegistry().catch(() => null);
      if (!stillCurrent()) return;
      paintOwnedLn(null, !reg);
      paintNameState(nameClaimState({ stored, pending: loadPendingClaim(), registryHit: null, myEvm: myAddr }));
      maybeRepair(null);
      return;
    }
    if (hit.evm) $("ownedEvm").textContent = hit.evm;
    if (hit.btc) $("ownedBtc").textContent = hit.btc;
    if (hit.algo) $("ownedAlgo").textContent = hit.algo;
    paintOwnedLn(hit);
    paintNameState(nameClaimState({ stored, pending: loadPendingClaim(), registryHit: hit, myEvm: myAddr }));
  }).catch(() => { if (stillCurrent()) { paintOwnedLn(null, true); paintNameState(nameClaimState({ stored, pending: loadPendingClaim(), registryHit: null, myEvm: myAddr })); maybeRepair(null); } });
}
/** Reverse lookup, once per unlock session: if the public registry holds
 *  a name whose EVM, BTC, Algorand, Solana, Tron or Sui address is THIS
 *  wallet's, adopt it — store it locally and paint the owned state.
 *  Never touches names that resolve to anyone else's addresses. */
async function adoptRegistryNameIfMine() {
  if (!wallet || nameAdoptTried || localStorage.getItem("fluid_name")) return;
  nameAdoptTried = true;
  try {
    const reg = await fetchNameRegistry();
    const hit = findNameForAddresses(reg, { evm: wallet.address, btc: btcAddr || bitcoinAddress(wallet.mnemonic.phrase), algo: algoAddr || algoAddressFromPhrase(wallet.mnemonic.phrase), sol: solAddr || solanaAddressFromPhrase(wallet.mnemonic.phrase), tron: tronAddr || tronAddressFromPhrase(wallet.mnemonic.phrase), sui: suiAddr || suiAddressFromPhrase(wallet.mnemonic.phrase) });
    if (hit) {
      localStorage.setItem("fluid_name", hit.name);
      renderNameSection();
      paintHeader();
    }
  } catch { /* registry unreachable — the claim form stays, nothing breaks */ }
}
// Top level on purpose: this wiring used to live inside the seedDoneBtn
// click handler, so the Claim button was dead for anyone who unlocked an
// existing wallet instead of creating a fresh one in the same session.
$("claimNameBtn").onclick = async () => {
  if (!wallet) return msg("nameMsg", "Unlock your wallet first.");
  const name = normalizeFluidName($("nameInput").value);
  if (!validateFluidName(name)) return msg("nameMsg", "Name must be 3-20 chars: letters, numbers, underscore; start with a letter.");
  // A claim already held by THIS device for THIS name is neither
  // free nor taken-by-another — it is this wallet's own publish in
  // flight (or waiting on its Publish button).
  const heldClaim = loadPendingClaim();
  if (heldClaim && heldClaim.name === name && heldClaim.evm && String(heldClaim.evm).toLowerCase() === String(wallet.address).toLowerCase()) {
    localStorage.setItem("fluid_name", name);
    msg("nameMsg", heldClaim.published ? NAME_STATE_COPY.publishing : NAME_STATE_COPY.saved, true);
    renderNameSection();
    renderMain();
    return;
  }
  msg("nameMsg", "Checking the registry…", true);
  const existing = await resolveFluidName(name).catch(() => null);
  if (existing) {
    // Registered already — but to THIS wallet? Then it's not a conflict,
    // it's a homecoming: adopt it instead of blocking the owner.
    const mine = findNameForAddresses({ [existing.name]: existing },
      { evm: wallet.address, btc: btcAddr || bitcoinAddress(wallet.mnemonic.phrase), algo: algoAddr || algoAddressFromPhrase(wallet.mnemonic.phrase), sol: solAddr || solanaAddressFromPhrase(wallet.mnemonic.phrase), tron: tronAddr || tronAddressFromPhrase(wallet.mnemonic.phrase), sui: suiAddr || suiAddressFromPhrase(wallet.mnemonic.phrase) });
    if (mine) {
      localStorage.setItem("fluid_name", name);
      msg("nameMsg", "That name is already yours — added to this wallet.", true);
      renderNameSection();
      renderMain();
      return;
    }
    return msg("nameMsg", "That name is already claimed. Try another.");
  }
  // Sign + publish from inside the app — the claim completes here;
  // the GitHub entry below is now only the labelled fallback.
  msg("nameMsg", "Signing your claim…", true);
  let accepted = 0;
  try { accepted = await submitNameClaim(name, $("lnInput").value.trim() || null); }
  catch (e) { return msg("nameMsg", "Claim failed: " + (e.message || e)); }
  const entry = buildNameEntry(name, wallet.address, btcAddr || bitcoinAddress(wallet.mnemonic.phrase), $("lnInput").value.trim() || null, algoAddr || algoAddressFromPhrase(wallet.mnemonic.phrase), solAddr || solanaAddressFromPhrase(wallet.mnemonic.phrase), tronAddr || tronAddressFromPhrase(wallet.mnemonic.phrase), suiAddr || suiAddressFromPhrase(wallet.mnemonic.phrase));
  $("nameEntry").textContent = JSON.stringify(entry).slice(1, -1) + ",";
  show("claimBox");
  msg("nameMsg", accepted > 0 ? NAME_STATE_COPY.publishing : NAME_STATE_COPY.saved, true);
  renderNameSection();
  renderMain();
};
$("copyEntryBtn").onclick = () => copyText($("nameEntry").textContent, $("copyEntryBtn"));
renderNameSection();

// ---------- more tab ----------
// Refresh with visible feedback (cosmetic, QA 2026-11-07): the row
// shows its working state and a completion toast — never a tap that
// looks like nothing happened.
$("refreshBtn").onclick = async () => {
  const btn = $("refreshBtn");
  if (btn.dataset.busy) return;
  btn.dataset.busy = "1";
  const label = btn.querySelector(".grow");
  const old = label ? label.textContent : "";
  if (label) label.innerHTML = `<span class="spinner"></span> Refreshing…`;
  try {
    await renderMain();
    await new Promise(r => setTimeout(r, 900));
    // The old toast claimed success even when the EVM load had just
    // failed again — the refresh looked like it worked while nothing
    // had loaded. Report the load outcome, not the tap. (Caveat: the
    // Bitcoin loads are fire-and-forget, so the toast can only
    // reflect a BTC failure that has already landed when it fires —
    // a slow timeout still surfaces on the row + alert, not here.)
    toast((evmLoadFailed || btcLoadFailed) ? "Balances couldn't load — check your connection and try again" : "Balances refreshed");
  } finally {
    if (label) label.textContent = old || "Refresh balances";
    delete btn.dataset.busy;
  }
};
/** Lock hygiene (security audit H-A, 2026-11-15): the seed
 *  phrase and every password/phrase field must leave the PAGE
 *  when the wallet locks — and after the ceremonies that put
 *  them there finish. Before this, lockWallet nulled only the
 *  in-memory wallet: a created wallet's seed stayed rendered in
 *  #seedOut and the typed unlock password stayed in #unlockPw
 *  behind the lock screen, readable by anything that can read
 *  the DOM. lockWallet owns this cleanup so EVERY lock path —
 *  the lock buttons, the idle auto-lock, the hidden-tab
 *  auto-lock — gets it. The ceremony completions call it too
 *  (finishCreate / import / unlock below). */
function clearSensitiveFields() {
  const seedOut = $("seedOut"); if (seedOut) seedOut.textContent = "";
  show("seedBox", false);
  const quizBox = $("seedQuizBox"); if (quizBox) { quizBox.innerHTML = ""; show("seedQuizBox", false); }
  const reveal = $("seedRevealOut"); if (reveal) reveal.textContent = "";
  for (const id of ["unlockPw", "createPw", "createPw2", "importPhrase", "seedPw"]) {
    const el = $(id); if (el) el.value = "";
  }
}
/** Lock generation (security audit WS2 F6, 2026-11-15): bumped
 *  by every lockWallet() call. The milestone runner captures
 *  the generation when a completion starts and refuses to sign
 *  the NEXT leg once it has moved — a composition in flight
 *  pauses at the lock instead of signing on behind it. */
let lockEpoch = 0;
function lockWallet() {
  lockEpoch++;
  releaseTabLeaseNow(); // the lease dies with the session: another tab may take it, and this tab re-acquires on unlock
  // A lock must never leave a composed sheet painted over the
  // lock screen (audit P1-14): the sheet overlay outlives the
  // gate paint, so a recipient + amount stayed legible above the
  // dimmed unlock card. Dismiss it — forced, because privacy
  // outranks the broadcast-busy refusal (the broadcast itself
  // holds its own state and is unaffected) — and explain the
  // closed sheet once, after the next unlock.
  const sheetRoot = $("sheetRoot");
  if (sheetRoot && !sheetRoot.classList.contains("hidden")) { lockClosedSheet = true; closeSheet(true); }
  lnBridgeStopResponder(); // a locked wallet answers no bridge invoice requests
  // Lightning teardown on lock (security audit M1, 2026-11-15):
  // the LDK node and its session must not stay live while the
  // wallet is locked — stop the loops, drop the app session,
  // and shut the node module down (peer sockets closed, the
  // storage key and node dropped). It re-boots from the phrase
  // on the next unlock, like the network-switch path above.
  if (lnSession) { lnSession.stopLoops(); lnSession = null; }
  try { lnChunk?.shutdownLightning?.(); } catch { /* teardown must never block a lock */ }
  clearSensitiveFields(); // H-A: seed + password fields leave the page on every lock
  wallet = null; pendingSend = null; restoreMode = false; nameAdoptTried = false; arkSession = null; arkBootPromise = null; bridgeQuote = null; gameOnLock(); msg("onboardMsg", ""); refreshGate();
}
$("lockBtn").onclick = lockWallet;
$("gameModeBtn").onclick = () => gameSetMode(!gameModeOn);
const hdrLockBtn = $("hdrLockBtn"); // §4.1 header lock — same handler as More's lock row
if (hdrLockBtn) hdrLockBtn.onclick = lockWallet;

// ---------- cross-tab lease (Manasseh audit, 2026-11-23) ----------
// Exactly ONE tab holds "the active wallet" at a time. The id is
// minted once per page load — every tab gets its own, so two tabs
// can never share an owner. The lease is acquired on entering the
// app (refreshGate), heartbeated while unlocked, and released on
// lock and on page hide. A tab that does NOT hold it does not
// sign or broadcast: the drivers and the confirm handlers refuse
// before signing (canSignMoney), and the refusal is recorded in
// the intent journal. The lease is a coarse gate — the per-intent
// journal claim in wallet-core is the hard guard — so a lease
// that cannot be read (degraded storage) falls back to
// single-tab behaviour with the reason shown, never to a
// locked-out wallet. A lone tab always holds the lease.
const TAB_ID = (() => {
  try { if (typeof crypto?.randomUUID === "function") return crypto.randomUUID(); } catch { /* fall through */ }
  return "tab-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e9).toString(36);
})();
let tabLeaseHeld = false, tabLeaseDegraded = false, tabLeaseHolder = null, tabLeaseAcquirePending = false, tabLeaseTimer = null;
function tabLeaseNoteText() {
  if (tabLeaseDegraded) return tabLeaseSentence({ degraded: true });
  if (tabLeaseHolder && tabLeaseHolder !== TAB_ID) return tabLeaseSentence({ heldByOther: true });
  return "";
}
function paintTabLeaseNote() {
  const el = $("tabLeaseNote");
  if (!el) return;
  const text = tabLeaseNoteText();
  el.textContent = text;
  show("tabLeaseNote", !!text);
  // Money-moving controls present as disabled while another
  // tab is active — the note above says why, and the click
  // handlers refuse anyway (defence in depth, not the gate).
  const held = canSignMoney().ok;
  for (const id of ["actSend", "actSwap", "actBuy", "actCash"]) {
    const b = $(id);
    if (b) { b.disabled = !held; b.title = held ? "" : "Another Fluid tab is active — money moves happen there."; }
  }
}
/** Whether this tab may sign or broadcast right now. False
 *  ONLY when another live tab is known to hold the lease.
 *  A lease still being acquired, a degraded store, and a lone
 *  tab all read as allowed — the per-intent journal claim is
 *  the guard that catches the race the lease cannot see. */
function canSignMoney() {
  if (tabLeaseDegraded) return { ok: true, degraded: true };
  if (tabLeaseHolder && tabLeaseHolder !== TAB_ID) return { ok: false, reason: "Another Fluid tab is active — money moves happen there. Close it or finish the move there." };
  return { ok: true };
}
async function acquireTabLeaseNow() {
  if (tabLeaseHeld || tabLeaseAcquirePending || !wallet) return;
  tabLeaseAcquirePending = true;
  try {
    const res = await acquireTabLease(localStorage, TAB_ID);
    tabLeaseDegraded = !!res.degraded;
    tabLeaseHeld = !!res.held;
    tabLeaseHolder = res.held ? TAB_ID : (res.holder || tabLeaseHolder);
    if (res.degraded) {
      // Recorded, not just shown: a degraded lease means this
      // tab is acting alone on a guess, and the user should be
      // able to see that it happened.
      try {
        const entry = createIntentJournalEntry(localStorage, {
          kind: "system", label: "Tab lease check",
          note: "Fluid couldn't check whether another tab is active (" + (res.reason || "storage unavailable") + ") — this tab is acting alone.",
        });
        transitionIntentJournalEntry(localStorage, entry.id, "fail", { failure: "The tab-lease store was unavailable — this tab acted alone." });
      } catch { /* the journal is a record, never a blocker */ }
    }
  } catch { tabLeaseDegraded = true; }
  finally { tabLeaseAcquirePending = false; }
  if (!tabLeaseTimer) {
    tabLeaseTimer = setInterval(() => {
      if (!wallet) return;
      if (tabLeaseHeld && !heartbeatTabLease(localStorage, TAB_ID)) { tabLeaseHeld = false; tabLeaseHolder = null; acquireTabLeaseNow().catch(() => {}); }
      // A tab without the lease retries on the same tick:
      // when the holder closes, locks, or goes idle, the
      // lease frees and an open tab takes it within ~10s —
      // otherwise a tab that opened second would stay a
      // bystander forever. The acquire refuses while a live
      // lease exists, so the retry never steals.
      else if (!tabLeaseHeld) acquireTabLeaseNow().catch(() => {});
      paintTabLeaseNote();
    }, TAB_LEASE_HEARTBEAT_MS);
  }
  paintTabLeaseNote();
}
function releaseTabLeaseNow() {
  try { releaseTabLease(localStorage, TAB_ID); } catch { /* release is best-effort */ }
  tabLeaseHeld = false; tabLeaseHolder = null;
  paintTabLeaseNote();
}
addEventListener("pagehide", () => releaseTabLeaseNow());

/** Journal a send attempt: the entry is written BEFORE the
 *  executor runs (the reviewed amount and destination),
 *  claimed under this tab, and settled by the caller with the
 *  broadcast hash — or failed with the plain reason. A
 *  journal failure never blocks a send (the history entry
 *  remains the fallback record); it only means the attempt
 *  is invisible in the journal. */
function journalSendStart(pending) {
  try {
    const entry = createIntentJournalEntry(localStorage, {
      kind: "send", sourceId: null,
      dest: pending?.to || null, amount: pending?.amount || null,
      route: pending?.ramp ? "ramp" : "send",
      label: `Send ${pending?.symbol || ""}`.trim() || "Send",
    });
    transitionIntentJournalEntry(localStorage, entry.id, "claim");
    return entry;
  } catch { return null; }
}
function journalSendBroadcast(entry, tx) {
  if (!entry) return;
  try { transitionIntentJournalEntry(localStorage, entry.id, "broadcast", { txids: tx?.hash ? [tx.hash] : [] }); } catch { /* the journal never blocks a send */ }
}
function journalSendFailed(entry, e) {
  if (!entry) return;
  try { transitionIntentJournalEntry(localStorage, entry.id, "fail", { failure: humanizeTxError(e) }); } catch { /* as above */ }
}

// ---------- auto-lock ----------
// Keys live only in memory while unlocked. After 5 minutes without
// interaction — or 5 minutes spent hidden — Fluid locks itself, so an
// unattended, unlocked wallet is never left sitting open.
const AUTOLOCK_MS = 5 * 60 * 1000;
let lastActivity = Date.now(), hiddenAt = null;
addEventListener("pointerdown", () => { lastActivity = Date.now(); }, { passive: true });
addEventListener("keydown", () => { lastActivity = Date.now(); });
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { hiddenAt = Date.now(); return; }
  if (hiddenAt != null && Date.now() - hiddenAt > AUTOLOCK_MS && wallet) lockWallet();
  hiddenAt = null;
});
setInterval(() => { if (wallet && Date.now() - lastActivity > AUTOLOCK_MS) lockWallet(); }, 30 * 1000);

// ---------- key exposure (quantum Phase 1) ----------
// A plain-language inventory of which of this wallet's public keys
// are already public. The threat is years out and this view says so
// — it exists so long-term holders can see, per address, whether
// the key is still hidden behind its hash, was revealed by a spend,
// is public by the chain's own design, or could not be checked.
// Classification is wallet-core's classifyKeyExposure over the
// per-family exposure probes; a failed probe renders "couldn't
// check" and assumes nothing. The view only informs — moving funds
// is the user's own send, and automatic migration is Phase 3.
$("exposureBtn").onclick = () => {
  const stateLine = (state) => ({
    "hidden": `<b style="color:var(--ok,#2e9e5b)">Key hidden</b> — only a hash of the public key is public.`,
    "exposed-spent": `<b>Key public</b> — this address has sent before, which published its public key.`,
    "exposed-design": `<b>Key public by design</b> — this address itself reveals the public key.`,
    "unknown": `<b>Couldn't check</b> — the network read didn't answer, so nothing about this address is assumed.`,
  })[state] || "";
  const rows = [
    { id: "btcSegwit", name: "Bitcoin · SegWit (bc1q…)", addr: btcAddr, symbol: "BTC", design: "hash", probe: () => getBitcoinExposure(btcAddr) },
    { id: "btcTaproot", name: "Bitcoin · Taproot (bc1p…)", addr: btcTrAddr, symbol: "BTC", design: "carried", probe: () => getBitcoinExposure(btcTrAddr) },
    { id: "ltc", name: "Litecoin", addr: ltcAddr, symbol: "LTC", design: "hash", probe: () => getLitecoinExposure(ltcAddr) },
    { id: "doge", name: "Dogecoin", addr: dogeAddr, symbol: "DOGE", design: "hash", probe: () => getDogecoinExposure(dogeAddr) },
    { id: "bch", name: "Bitcoin Cash", addr: bchAddr, symbol: "BCH", design: "hash", probe: () => getBitcoinCashExposure(bchAddr) },
    { id: "zec", name: "Zcash (transparent)", addr: zecAddr, symbol: "ZEC", design: "hash", probe: () => getZcashExposure(zecAddr) },
    { id: "dash", name: "Dash", addr: dashAddr, symbol: "DASH", design: "hash", probe: () => getDashExposure(dashAddr) },
  ];
  const byDesign = [
    ["Solana", solAddr], ["Stellar", stellarAddr], ["Algorand", algoAddr], ["NEAR", nearAddr], ["Polkadot", dotAddr],
  ];
  openSheet(`<h3>Key exposure</h3>
    <p class="tag">A quantum computer strong enough to work a private key out of a public one is years away — this is hygiene, not an emergency. What matters until then is simple: an address that has only ever published a <i>hash</i> of its public key gives such a machine nothing to work on. The key itself becomes public when an address sends, and on a few chains the address <i>is</i> the key from the start. Here is where each of yours stands.</p>
    <div id="expRows">${rows.map(r => `<div class="hist" style="display:block"><b>${esc(r.name)}</b><br><small class="mono" style="word-break:break-all">${esc(r.addr || "")}</small><br><span data-exp="${r.id}"><small style="color:var(--dim)">Checking…</small></span></div>`).join("")}</div>
    <h4 style="margin:14px 0 4px">Public by the chain's design</h4>
    ${byDesign.map(([n, a]) => `<div class="hist" style="display:block"><b>${esc(n)}</b><br><small class="mono" style="word-break:break-all">${esc(a || "")}</small><br><small style="color:var(--dim)">The address itself carries the public key — that is how this chain works, for every wallet, not something Fluid chose.</small></div>`).join("")}
    <h4 style="margin:14px 0 4px">Hidden until you send</h4>
    <p class="tag">Your EVM networks, Tron, Cosmos, Cardano, Tezos, XRP Ledger, Stacks, TON, Sui, Aptos and Hedera addresses are hashes of your public key. The key itself only becomes public the first time an address signs a send — which is normal, and the same for every wallet on those chains.</p>
    <h4 style="margin:14px 0 4px">Holding for the long term?</h4>
    <p class="tag">For Bitcoin savings, receive to your SegWit address — Fluid already puts it first everywhere, and it stays hidden only while it has never sent. If your Taproot address holds money you mean to keep for years, the tidy move is a plain Bitcoin send of that balance to your SegWit address (while that one still shows hidden), from the Bitcoin screen. A key that is already public can't be made private again — the point of this page is knowing, and there is no deadline: the machines that make any of this matter do not exist yet. Fluid won't move funds for you.</p>
    <button class="btn ghost" id="expReceiveBtn">See your addresses</button>`);
  $("expReceiveBtn").onclick = () => { closeSheet(); $("actReceive").click(); };
  for (const r of rows) {
    const paint = (html) => { const el = document.querySelector(`[data-exp="${r.id}"]`); if (el) el.innerHTML = html; };
    r.probe().then(({ balance, spent }) => {
      const state = classifyKeyExposure({ design: r.design, spent });
      paint(`<small style="color:var(--dim)">${stateLine(state)}</small><br><small style="color:var(--dim)">Balance ${fmt(balance, 8)} ${r.symbol}</small>`);
    }).catch(() => {
      // A failed probe proves nothing about the key — except for
      // by-design addresses, whose exposure needs no network.
      if (r.design === "carried") paint(`<small style="color:var(--dim)">${stateLine("exposed-design")}</small><br><small style="color:var(--dim)">Balance couldn't load</small>`);
      else paint(`<small style="color:var(--dim)">${stateLine("unknown")}</small>`);
    });
  }
};

// ---------- token approvals ----------
// Every approval Fluid makes for a swap is recorded on this device; this
// screen lists them for the current network and can revoke each one
// (an on-chain approve(spender, 0)).
function loadApprovals() { try { return JSON.parse(localStorage.getItem(APPROVALS_KEY) || "[]"); } catch { return []; } }
$("approvalsBtn").onclick = () => {
  let pendingRevoke = null;
  let chainFound = null; // on-chain scan result for the current network
  let pendingChainRevoke = null;
  openSheet(`<h3>Token approvals</h3>
    <p class="tag">Two views below: approvals found <b>on-chain</b> for this wallet on the current network — including any made from other apps — and Fluid's own records from this device. Revoking sets the permission back to zero.</p>
    <h4 style="margin:14px 0 4px">On-chain · ${esc(NETWORKS[networkKey].name)}</h4>
    <div id="apChainList"><p class="tag">Checking the chain for approvals…</p></div>
    <h4 style="margin:14px 0 4px">Fluid's records · this device</h4>
    <div id="apList"></div>
    <div id="apConfirm"></div>
    <p class="msg err" id="apMsg"></p>`);
  const emptyNote = `<p class="tag">No approvals recorded — swaps approve the exact amount needed, and they'll appear here.</p>`;
  const paint = () => {
    const mine = loadApprovals().map((a, i) => ({ ...a, _i: i })).filter(a => a.chainKey === networkKey || a.chainKey === "tron");
    // SECURITY (audit C1): approval records persist token symbols from
    // token metadata — attacker-controlled. Rows render ONLY through formatApprovalRow /
    // formatRevokePrompt (wallet-core), which escape every stored value.
    $("apList").innerHTML = mine.length ? mine.map(a => `
      <div class="hist" style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        ${formatApprovalRow(a, fmt(a.amount), new Date(a.at).toLocaleDateString())}${a.chainKey === "tron" ? ' <span class="pill">TRON</span>' : ""}
        <button class="btn ghost" data-revoke="${a._i}" style="width:auto;padding:6px 12px">Revoke</button>
      </div>`).join("") : emptyNote;
    document.querySelectorAll("[data-revoke]").forEach(b => b.onclick = () => {
      const list = loadApprovals(); const a = list[Number(b.dataset.revoke)]; if (!a) return;
      pendingRevoke = Number(b.dataset.revoke);
      pendingChainRevoke = null;
      $("apConfirm").innerHTML = `<p class="seed" style="margin-top:10px">${formatRevokePrompt(a, (NETWORKS[a.chainKey] || (a.chainKey === "tron" ? { name: "Tron" } : {})).name)}</p>
        <button class="btn" id="apRevokeGo">Revoke approval</button>`;
      msg("apMsg", "");
      $("apRevokeGo").onclick = async () => {
        const cur = loadApprovals(); const rec = cur[pendingRevoke]; if (!rec) return;
        const btn = $("apRevokeGo"); btn.disabled = true;
        try {
          msg("apMsg", "Sending revoke transaction…", true);
          if (rec.chainKey === "tron") await revokeTronApproval(wallet, rec.token, rec.spender);
          else await revokeApproval(wallet, rec.chainKey, rec.token, rec.spender);
          cur.splice(pendingRevoke, 1);
          localStorage.setItem(APPROVALS_KEY, JSON.stringify(cur));
          pendingRevoke = null; $("apConfirm").innerHTML = "";
          msg("apMsg", "Revoked ✓ — that spender can no longer move this token.", true);
          paint();
        } catch (e) { msg("apMsg", "Revoke failed: " + (e.shortMessage || e.message)); btn.disabled = false; }
      };
    });
  };
  // On-chain section (audit M5): Fluid's records alone can give false
  // assurance — approvals granted by other apps on this address are the
  // dangerous set. Scan allowance() for the wallet's known tokens ×
  // (spenders from Fluid's records on this chain + the legacy router
  // diamond, kept in the scan so approvals granted to the removed
  // aggregator by earlier builds stay visible and revocable).
  const paintChain = () => {
    const el = $("apChainList"); if (!el) return;
    if (!chainFound) return; // still loading or failed — the placeholder/error text stands
    el.innerHTML = chainFound.length ? chainFound.map((r, i) => `
      <div class="hist" style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <span><b>${esc(r.tokenSymbol || "Token")}</b> · ${r.unlimited ? "Unlimited ∞" : esc(formatTokenAmount(r.allowance, r.decimals))}<br><small style="color:var(--dim)">spender ${esc(String(r.spender).slice(0, 6))}…${esc(String(r.spender).slice(-4))} · found on-chain</small></span>
        <button class="btn ghost" data-chain-revoke="${i}" style="width:auto;padding:6px 12px">Revoke</button>
      </div>`).join("") : `<p class="tag">No live approvals found on-chain for your known tokens and the spenders checked (Fluid's swap spenders + the legacy router).</p>`;
    document.querySelectorAll("[data-chain-revoke]").forEach(b => b.onclick = () => {
      const r = chainFound[Number(b.dataset.chainRevoke)]; if (!r) return;
      pendingChainRevoke = Number(b.dataset.chainRevoke);
      pendingRevoke = null;
      const rec = { tokenSymbol: r.tokenSymbol, spender: r.spender, chainKey: networkKey };
      $("apConfirm").innerHTML = `<p class="seed" style="margin-top:10px">${formatRevokePrompt(rec, NETWORKS[networkKey].name)}</p>
        <button class="btn" id="apChainRevokeGo">Revoke approval</button>`;
      msg("apMsg", "");
      $("apChainRevokeGo").onclick = async () => {
        const cur2 = chainFound[pendingChainRevoke]; if (!cur2) return;
        const btn = $("apChainRevokeGo"); btn.disabled = true;
        try {
          msg("apMsg", "Sending revoke transaction…", true);
          await revokeApproval(wallet, networkKey, cur2.token, cur2.spender);
          chainFound.splice(pendingChainRevoke, 1);
          pendingChainRevoke = null; $("apConfirm").innerHTML = "";
          msg("apMsg", "Revoked ✓ — that spender can no longer move this token.", true);
          paintChain();
        } catch (e) { msg("apMsg", "Revoke failed: " + (e.shortMessage || e.message)); btn.disabled = false; }
      };
    });
  };
  paint();
  (async () => {
    try {
      const records = loadApprovals().filter(a => a.chainKey === networkKey);
      const spenders = [...new Set([...records.map(a => a.spender), LEGACY_ROUTER_DIAMOND])];
      const toks = new Map();
      const addTok = (address, symbol, decimals) => {
        if (address && ethersIsAddress(address) && !/^0x0{40}$/i.test(address)) {
          toks.set(address.toLowerCase(), { address, symbol: symbol || "Token", decimals: decimals ?? 18 });
        }
      };
      for (const b of balances) if (b.address) addTok(b.address, b.symbol, b.decimals);
      for (const t of NETWORKS[networkKey].tokens || []) addTok(t.address, t.symbol, t.decimals);
      for (const a of records) addTok(a.token, a.tokenSymbol, a.decimals);
      for (const ct of loadCustomTokens(NETWORKS[networkKey].chainId)) addTok(ct.address, ct.symbol, ct.decimals);
      chainFound = await scanOnChainAllowances(networkKey, wallet.address, [...toks.values()], spenders);
      paintChain();
    } catch (e) {
      const el = $("apChainList");
      if (el) el.innerHTML = `<p class="tag">Couldn't read on-chain approvals right now (${esc(e.message || e)}). The list below only covers approvals Fluid itself made — for a full check from another device, revoke.cash also works.</p>`;
    }
  })();
};

// ---------- About (§4.9/§4.11): the essay, for humans, in More ----------
$("aboutBtn").onclick = () => {
  openSheet(`<h3>What is Fluid?</h3>
    <p class="tag">Fluid is a free, open-source (MIT), non-custodial wallet for every blockchain. One seed phrase derives your accounts on EVM chains and L2s (15 built in, more auto-discovered), Bitcoin and Lightning, Stacks (the Bitcoin L2), Litecoin, Dogecoin, Bitcoin Cash, Cardano, Tron, Solana, Sui, seven Cosmos chains, Stellar, TON, NEAR, Algorand, the XRP Ledger, Polkadot Asset Hub and Aptos — and every chain both sends and receives.</p>
    <p class="tag">Fluid never holds your keys or your funds: your keys stay encrypted on your own device, there is no account and no sign-up — where a route's own provider legally requires a one-time ID check, the number goes straight to that provider and Fluid never stores it — and if Fluid disappeared tomorrow your seed phrase would restore everything in any standard wallet.</p>
    <p class="tag">Buy and cash out worldwide at the cheapest available route, swap between chains, and send to a simple name — like you.fluid.is-a.dev — instead of a long address.</p>
    <p class="tag">Source code: <a href="https://codeberg.org/Townsvilledh/fluid-wallet" target="_blank" rel="noopener">codeberg.org/Townsvilledh/fluid-wallet</a></p>`);
};

// ---------- build stamp ----------
// dist pages carry <meta name="fluid-build"> with the bundle hash; showing
// it lets anyone verify the running code matches the open-source build.
// Two placements (2026-11-28 drawing-board repair): the About card
// (as before) AND the top of the More tab, readable at a glance —
// the stale-cache question ("is my phone even running the fix?")
// burned two repair rounds before this was findable in one tap.
const buildMeta = document.querySelector('meta[name="fluid-build"]');
if (buildMeta && buildMeta.content) {
  for (const id of ["buildStamp", "buildStampTop"]) {
    const el = $(id);
    if (el) el.textContent = buildMeta.content;
  }
}
$("backupBtn").onclick = () => {
  const blob = new Blob([localStorage.getItem(VAULT_KEY)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "fluid-keystore-backup.json"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
};
$("showSeedBtn").onclick = () => {
  openSheet(`<h3>Reveal seed phrase</h3>
    <p class="tag">Your seed phrase controls everything. Never share it, never type it into a website, and make sure nobody is looking at your screen.</p>
    <input id="seedPw" type="password" placeholder="Wallet password" autocomplete="current-password">
    <button class="btn" id="seedRevealGo">Reveal</button>
    <div id="seedRevealOut"></div>
    <p class="msg err" id="seedRevealMsg"></p>`);
  $("seedRevealGo").onclick = async () => {
    const pw = $("seedPw").value;
    if (!pw) return msg("seedRevealMsg", "Enter your password.");
    try {
      const w = await unlockVault(localStorage.getItem(VAULT_KEY), pw);
      $("seedRevealOut").innerHTML = `<p class="seed" style="margin-top:10px">${w.mnemonic.phrase}</p>`;
      msg("seedRevealMsg", "");
    } catch { msg("seedRevealMsg", "Wrong password."); }
  };
};
$("wipeBtn").onclick = () => {
  openSheet(`<h3>Remove wallet from this browser?</h3>
    <p class="tag">You can only get it back with your seed phrase or keystore backup. Funds on-chain are NOT deleted — this only removes the wallet from this device.</p>
    <button class="btn" id="wipeGo" style="background:#b3261e">Remove wallet</button>
    <button class="btn ghost" id="wipeCancel">Keep my wallet</button>`);
  $("wipeCancel").onclick = () => closeSheet();
  $("wipeGo").onclick = () => {
    // Stop the Lightning node FIRST (audit M1/M2, 2026-11-15):
    // a live node would re-write its encrypted KV as fast as
    // the wipe removes it.
    if (lnSession) { lnSession.stopLoops(); lnSession = null; }
    try { lnChunk?.shutdownLightning?.(); } catch { /* the wipe proceeds regardless */ }
    lnBridgeStopResponder();
    // Full wipe (audit L3): EVERY fluid_* key goes — vault, name,
    // history, approval records, agents + spend log, chain cache,
    // custom tokens, caches. Nothing of the removed wallet survives.
    const allKeys = [];
    for (let i = 0; i < localStorage.length; i++) allKeys.push(localStorage.key(i));
    for (const k of fluidStorageKeysToWipe(allKeys)) localStorage.removeItem(k);
    wallet = null; pendingSend = null; nameAdoptTried = false;
    // Repaint the name section for the no-wallet state NOW (QA
    // round 3): its description is only repainted by
    // renderNameSection, and the next wallet's renderMain is not
    // guaranteed to be the first thing the user sees — the section
    // must not describe the removed wallet in the meantime.
    renderNameSection();
    // Leave no trace of the removed wallet on the onboarding screen:
    // a seed phrase or password must never linger in the form after removal.
    $("seedOut").textContent = ""; show("seedBox", false);
    // Reset the seed ceremony to its first step (audit P1-1): no
    // mounted quiz (it renders the phrase as options) may linger,
    // and the next creation starts on the words view.
    const quizBox = $("seedQuizBox"); if (quizBox) { quizBox.innerHTML = ""; show("seedQuizBox", false); }
    show("seedWordsView", true);
    $("seedCheck").checked = false;
    for (const id of ["createPw", "createPw2", "importPhrase", "unlockPw", "createName"]) { const el = $(id); if (el) el.value = ""; }
    // The gate's username preview is only repainted on input events,
    // so reset it explicitly — it must not keep showing the removed
    // wallet's name (cosmetic, QA 2026-11-07).
    $("createNamePreview").textContent = "you." + FLUID_DOMAIN;
    const nameHint = $("createNameHint"); if (nameHint) nameHint.textContent = "";
    msg("onboardMsg", "");
    closeSheet(); refreshGate();
  };
};

refreshGate();

// ---------- Agentic wallets ----------
// Agents are stored as PUBLIC descriptors only (name, index, addresses,
// policy). Keys are derived from the seed in memory, only while unlocked,
// and never leave the wallet. Agent access is chain-only: no KYC, no ramps.
const AGENTS_KEY = "fluid_agents_v1";
const AGENT_SPEND_KEY = "fluid_agent_spend_v1";
const loadAgents = () => { try { return JSON.parse(localStorage.getItem(AGENTS_KEY) || "[]"); } catch { return []; } };
const saveAgents = (a) => localStorage.setItem(AGENTS_KEY, JSON.stringify(a));
function agentSpentToday(index) {
  try { const s = JSON.parse(localStorage.getItem(AGENT_SPEND_KEY) || "{}"); const t = new Date().toISOString().slice(0, 10); return s[t + ":" + index] || 0; } catch { return 0; }
}
function recordAgentSpend(index, usdAmt) {
  const s = (() => { try { return JSON.parse(localStorage.getItem(AGENT_SPEND_KEY) || "{}"); } catch { return {}; } })();
  const k = new Date().toISOString().slice(0, 10) + ":" + index; s[k] = (s[k] || 0) + usdAmt;
  localStorage.setItem(AGENT_SPEND_KEY, JSON.stringify(s));
}
function renderAgents() {
  const list = loadAgents().filter(a => !a.owner || !wallet || a.owner === wallet.address);
  $("agentList").innerHTML = list.map(a =>
    `<div style="border-top:1px solid #26314d;padding:8px 0"><b>${esc(a.name)}</b> <span class="tag">caps $${a.policy.perTxCapUsd}/tx · $${a.policy.dailyCapUsd}/day · no ramps · no KYC</span><br>` +
    `<span class="mono" style="font-size:11px">EVM ${esc(a.keys.evm)}</span><br><span class="mono" style="font-size:11px">BTC ${esc(a.keys.btc)}</span></div>`).join("");
}
$("createAgentBtn").onclick = () => {
  if (!wallet) return msg("agentMsg", "Unlock your wallet first.");
  const name = $("agentNameInput").value.trim();
  if (name.length < 2) return msg("agentMsg", "Give the agent a name (2+ characters).");
  const agents = loadAgents();
  if (agents.some(a => a.name.toLowerCase() === name.toLowerCase())) return msg("agentMsg", "You already have an agent with that name.");
  const index = agents.length;
  const keys = agentAddresses(wallet.mnemonic.phrase, index);
  const descriptor = buildAgentDescriptor({ name, index, evm: keys.evm, btc: keys.btc });
  agents.push({ name, index, keys, policy: descriptor.policy, owner: wallet.address });
  saveAgents(agents); renderAgents();
  $("agentDescriptor").textContent = JSON.stringify(descriptor, null, 1);
  show("agentBox");
  msg("agentMsg", `Agent wallet created for ${name} — separate account, full chain access, no KYC, no ramps.`, true);
};
$("copyAgentBtn").onclick = () => copyText($("agentDescriptor").textContent, $("copyAgentBtn"));
renderAgents();

// Owner approval for an agent transfer, as an in-app sheet — never a native
// dialog: those get swallowed in some phone webviews, which for a security
// approval both looks broken and trains blind tapping elsewhere. The full
// intent is on screen BEFORE any button: agent, amount, the destination
// address in full (never truncated — this is a security surface), network,
// and the policy check result. Resolves true ONLY on an explicit Approve
// tap; Reject, the X, the scrim, or the sheet being replaced by another
// sheet all resolve false, so the agent's promise never hangs.
function askAgentApproval({ a, net, to, amt, usdAmt, price, spentToday }) {
  return new Promise((resolve) => {
    const settle = (v) => { sheetCloseHook = null; closeSheet(); resolve(v); };
    // The price is guaranteed present here (requestTransfer
    // fails closed without one, audit M3) — the caps were
    // genuinely checked before this sheet opened.
    const policyLine = `✅ <b>Policy check passed</b> — value ≈ ${usd(usdAmt)}; caps $${a.policy.perTxCapUsd} per transfer and $${a.policy.dailyCapUsd} per day (this agent has spent ${usd(spentToday)} today).`;
    openSheet(`<h3>Agent transfer request</h3>
      <p class="tag">An agent is asking to spend from its own agent wallet. Nothing moves unless you tap Approve.</p>
      <p><b>Agent:</b> ${esc(a.name)} <span class="tag">(agent #${a.index})</span></p>
      <p><b>Send:</b> ${amt} ${esc(net.symbol)} on ${esc(net.name)}</p>
      <p><b>To — full destination address:</b></p>
      <p class="mono" style="word-break:break-all">${esc(to)}</p>
      <p><b>From — the agent's wallet:</b></p>
      <p class="mono" style="word-break:break-all">${esc(a.keys.evm)}</p>
      <p>${policyLine}</p>
      <button class="btn" id="agentApprove">Approve &amp; sign with the AGENT wallet</button>
      <button class="btn ghost" id="agentReject">Reject</button>`);
    sheetCloseHook = () => resolve(false); // dismissed without a decision = rejected
    $("agentApprove").onclick = () => settle(true);
    $("agentReject").onclick = () => settle(false);
  });
}

// The agent-facing API. An agent (script, bot, another app on this device)
// can READ public info and REQUEST a transfer. It can never sign: every
// request pops a human-readable approval to the owner, policy caps are
// enforced first, and the transfer is signed by the agent account's key
// inside the wallet only after the owner taps Approve.
window.FluidAgent = {
  list: () => loadAgents().map(a => ({ name: a.name, keys: a.keys, policy: a.policy })),
  async requestTransfer({ agent, to, amount, network } = {}) {
    if (!wallet) throw new Error("Fluid is locked — the owner must unlock first.");
    const agents = loadAgents();
    // RED-TEAM 2026-11-06 (Finding J): never fall back to the first agent
    // when the named one doesn't exist — a caller asking for a specific
    // agent must fail loudly, not silently spend a different agent's
    // allowance (the approval sheet named the real agent, but a fatigued
    // owner could approve without noticing the substitution).
    const a = agents.find(x => x.name === agent);
    if (!a) throw new Error(agents.length
      ? `No agent named "${String(agent)}" exists.`
      : "No agent wallet exists yet — the owner creates one in More → Agentic wallet.");
    const netKey = network || networkKey;
    const net = NETWORKS[netKey];
    if (!net) throw new Error("Unknown network: " + netKey);
    const amt = Number(amount);
    if (!ethersIsAddress(to)) throw new Error("Invalid destination address.");
    const price = prices[net.symbol] || 0;
    // Caps fail CLOSED (security audit M3, 2026-11-15): the
    // policy is denominated in dollars, so when the price feed
    // has no price for the asset the caps cannot be checked at
    // all — the request is refused outright. Before this, the
    // gate was called with a dummy $0.0001 (which passes any
    // cap), the sheet merely disclosed "price unknown", and
    // the spend was never recorded — a price outage silently
    // disabled both the caps and the daily ledger.
    if (!price) throw new Error("Price unavailable — Fluid can't check this transfer against the agent's dollar caps right now, so it won't proceed. Try again once prices are loading.");
    const usdAmt = amt * price;
    const gate = checkAgentPolicy(a.policy, usdAmt, agentSpentToday(a.index));
    if (!gate.ok) throw new Error("Policy blocked: " + gate.reason);
    const ok = await askAgentApproval({ a, net, to, amt, usdAmt, price, spentToday: agentSpentToday(a.index) });
    if (!ok) throw new Error("Owner declined.");
    const tx = await sendFromAgent(wallet.mnemonic.phrase, a.index, netKey, to, amt);
    recordAgentSpend(a.index, usdAmt);
    const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    h.unshift({ hash: tx.hash, amount: String(amt), symbol: net.symbol, to, explorer: net.explorer, at: Date.now(), agent: a.name });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, HISTORY_MAX)));
    return { hash: tx.hash, from: a.keys.evm, network: netKey };
  },
};
function ethersIsAddress(x) { return /^0x[0-9a-fA-F]{40}$/.test(String(x || "")); }
