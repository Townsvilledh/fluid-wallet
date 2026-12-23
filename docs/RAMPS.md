# Buy & sell (fiat ramps)

Fluid never touches fiat and holds no user funds: a ramp is a
transact-page flow with a provider who settles directly with the user's
own bank or wallet. Fluid wires a route only when it passes three bars:

- **Price bar** — never more than ~4% (₦60-equivalent) above the local
  P2P/parallel-market benchmark for that corridor.
- **Capture gate** — the route must carry Fluid's fee natively
  (referral/affiliate/split) or through a non-custodial charge mechanism
  of Fluid's own. A route that can never pay is removed, not subsidised.
- **Seamlessness** — no platform-account life. If using a route means
  joining an exchange or P2P marketplace, it is out, however cheap.

Buy and sell are judged **independently per side**: a platform's strong
side never excuses wiring its weak side.

**The standing target is $1 in and out, worldwide** (the one exception:
US citizens *buying* have a $5 floor; US selling stays $1). Where no
route meets the bars at $1, the sheet shows the real floor — or an
honest empty state — rather than a bad route.

## What is wired today

- **Linq — Nigeria only.** Buy (Stellar: XLM or USDC) and sell
  (deposits on eight chains), completed in Linq's own app. The
  buy carries Linq's own one-time NIN check (the number goes
  straight to Linq; Fluid never holds it); the sell is gated on
  that buy-side confirmation.
- **Mt Pelerin was CUT in full on 2026-12-09** under the
  minimal-KYC standard: its buy row was cut 2026-12-03 (no
  provider-side buyer check at the served tier), and its sell
  leg followed when the gating scan found no number-only check
  on any Mt Pelerin leg to gate it with. **Peer (ZKP2P) was CUT
  in full the same day** — buy (no taker attribution, no buyer
  identity check) and sell (the protocol verifies payments,
  never identities; not gatable, and independently too slow).
  The Paychant and Flipeet embedded adapters were removed the
  same day; neither was ever wired live.
## Honest empty states today

- **Every country except Nigeria, both sides** — after the
  2026-12-09 cuts, no route outside Linq's NG corridors passes
  the bars. All 60 non-NG buy sessions and all 60 non-NG sell
  sessions show the honest empty state.
- **Kenya, Ghana, Uganda, Tanzania, Cameroon, Senegal, Côte d'Ivoire
  and Zambia sell** — their only sell route was removed in the
  2026-11-10 removal; honestly empty until a qualifying route exists.
- **US buy and sell** — no wired route.
- **India, Brazil, Philippines, Indonesia** — no route passes the bars
  yet; honestly empty.

## Live infrastructure

- **Cash-out fee composition (shipped 2026-11-10)** — the send
  sheets (EVM, Solana, Tron) carry a "cash-out" declaration: a user
  who completed any provider's own sale steps and holds its deposit
  address and exact quoted amount can declare the send, and Fluid
  composes its fee-law fee into the sale — atomically where the
  chain allows it, sequentially after the provider confirms where
  it does not, and at $0 (printed as $0) whenever the law or the
  collection cost says no fee. It is route-agnostic: any
  deposit-address sell can use it, and a future approved partner sheet would carry its fee only
  through that partner's own native mechanism.
  See FEES.md §4 for the full mechanism. No Paycrest/Fonbnk/Bitnob/
  Mt Pelerin partner flow is wired today; any such corridor is claimed
  live only after CAC/KYB partner approval, integration, and a tested
  delivery with our own funds. CAC (₦18,500) is an identity document
  for partner applications, not a financial licence.

## Not wired — partner applications only (NOT live)

- **Paycrest / Fonbnk / Bitnob / Mt Pelerin** — no partner flow is live
  in Fluid. Wider hosted corridors depend on partner KYB approval
  (CAC registration is the identity document for those applications,
  not a licence), then integration and an own-funds delivery test.
  Until then those sheets show the honest empty state.
- **Peer Cash (ZKP2P protocol)** — CUT in full 2026-12-09 (see
  "What is wired today"); it no longer ships in any form.
- **P2P-as-a-service, own escrow, exchange operation** — cut from the
  roadmap (2026-12-16). Fluid is wallet, swaps and hosted ramps only;
  it never operates a market, holds user money, holds an escrow key,
  or judges disputes.

Until a build lands and passes live QA, it is not part of the product —
this page will be updated when it ships.
