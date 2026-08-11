# R18. FX-SOFR Primer

**Module**: R05 Global Funding and Inflation ｜ **Est. Time**: 30 min ｜ **Source**: BofA Global Research (Ronald Man; Mark Cabana, CFA; Katie Craig; Oliver Levingston; Agne Stengeryte; Tomonobu Yamashita), *"FX-Sofr primer"*, Global Rates Viewpoint, 31 October 2023 ｜ **Source File**: sources/BofA 全球利率手册（报告）/Global Funding/FX-Sofr primer.pdf

---

## ① Learning Objectives

- Derive the covered interest rate parity (CIRP) relationship for FX swaps and explain precisely what the FX-SOFR basis measures when CIRP fails to hold in practice.
- Read an FX swap flow diagram (buy/sell vs. sell/buy conventions) and determine whether a given real-world flow widens or tightens a currency's FX-SOFR basis.
- Identify the six structural drivers of the FX-SOFR basis (institutional investors, regulatory year-end effects, US bank reserves, bank treasury/dealer arbitrage, reserve manager deposits, central bank swap lines) and the typical tenor and directionality of each.
- Explain why the basis is persistently negative for major non-USD currencies and why it widens sharply at quarter-end and year-end.
- Map the FX-SOFR basis framework onto the CNY/CNH offshore funding market, and articulate why CNY is not part of the G10 cross-currency basis complex in the same way EUR, JPY, or GBP are.

---

## ② Key Concepts

【Primer Core Content】

**What an FX swap is.** An FX swap bundles two transactions: a spot-leg exchange of currencies at the current spot rate, and a forward-leg reversal of that exchange at a predetermined future date and forward rate. Economically, this lets a market participant borrow one currency while simultaneously lending another for the same period — it is the single most important tool by which non-USD banks, asset managers, and central banks source or place US dollars without touching the cash bond or unsecured deposit markets directly.

![FX swap two-transaction structure: spot leg and forward leg](assets/r05/r18_fig1_fx_swap_mechanics.png)

*Figure R18-1. An FX swap bundles a spot-leg exchange (A gives counterparty B currency X for X·S) with a forward-leg reversal (X back for X·F) at a predetermined future date and forward rate. Source: BofA Global Research — reproduced from the source primer, p.2.* The FX swap market is enormous: OTC turnover on a net-net basis (BIS triennial survey convention, stripping out double-counted inter-dealer legs) hit a record **USD 3.8 trillion/day in April 2022**, with USD-containing swaps alone averaging USD 3.5tn/day and EUR the distant second-largest currency at roughly USD 1.3tn/day. Turnover is heavily concentrated at the very front end — 71% of April 2022 volume had an original maturity of seven days or less — and is dominated by banks and dealers (77% of turnover), with "other financial institutions" such as real-money institutional investors (USD 298bn/day) and hedge funds/proprietary trading firms (USD 130bn/day) making up most of the rest. Roughly 64% of turnover is cross-border.

**Covered interest rate parity (CIRP) and why it breaks.** In a frictionless world, the forward FX rate should be pinned down entirely by the interest-rate differential between the two currencies (see ③ for the exact formula) — a USD investor should earn the same return investing directly at the USD rate as they would converting to EUR, earning the EUR rate, and converting back at the pre-agreed forward rate. In practice this no-arbitrage condition fails persistently, and the gap is captured by the **FX-SOFR basis** (formerly the FX-OIS or FX-Libor basis, before the post-2008 risk-free-rate (RFR) reform replaced Libor/OIS with the transaction-based SOFR, €str, SONIA, TONAR, BBSW, BKBM, and CORRA curves across USD, EUR, GBP, JPY, AUD, NZD, and CAD respectively). By convention the basis is quoted against the non-dollar leg: a **negative** basis on, say, EUR FX-SOFR means the market is charging a premium for USD relative to EUR — i.e., there is more (marginal) demand for dollars than for euros at that tenor. Since the introduction of these RFR benchmarks the basis for major currencies has been persistently negative, confirming a structural, not transient, USD funding premium.

![12M FX-SOFR and FX-OIS basis history for EUR and JPY, 2013-2024](assets/r05/r18_fig2_fx_sofr_basis_history.png)

*Figure R18-2. The 12M EUR and JPY basis (both FX-OIS pre-reform and FX-SOFR post-reform) has stayed below zero across the full 2013-2024 sample, with the deepest widening around the March 2020 dash-for-cash. Source: BofA Global Research, Bloomberg — reproduced from the source primer, p.3.*

**Terminology (worth memorizing precisely, since the two flow conventions are easy to confuse):** "Sell/buy EURUSD" means sell EUR and buy USD on the spot leg, then buy EUR and sell USD back on the forward leg — this is a USD-*borrowing*, EUR-*lending* flow that puts **widening** pressure on the EUR FX-SOFR basis (more negative). "Buy/sell EURUSD" is the reverse — a EUR-borrowing, USD-lending flow that puts **tightening** pressure (more positive/less negative) on the basis.

**The six drivers.** The primer organizes real-world basis pressure into six distinct channels, summarized below (directionality assumes "all else equal"):

| Driver | Motivation | Typical pressure | Typical tenor |
|---|---|---|---|
| Institutional investors | FX-hedging non-domestic bond holdings | Widening or tightening (direction dependent) | 1–3 months |
| Regulatory requirements | Banks shrink balance sheets around reporting dates (leverage ratio, G-SIB score) | Widening | Mainly ≤3 months, spikes at quarter/year-end |
| US bank reserves | TGA, SOMA/QT, and ON RRP dynamics affect USD funding availability | Widening or tightening | Across the curve |
| Bank treasuries & dealers | Short-term liquidity management and cross-repo-market arbitrage | Widening or tightening | Very short-term to varied |
| Reserve managers' cash deposits | FX-hedged yield-seeking and diversification by official-sector cash managers | Widening or tightening | Varies |
| Central bank USD swap lines | Backstop USD liquidity in stress | Tightening (reduces widening pressure) | 7 and 84 days |

**Institutional investors.** Asset managers and pension funds that FX-hedge foreign bond holdings (typically 1–3 month rolling hedges) generate flows whose direction depends on the direction of the underlying cross-border investment. A euro-area investor buying a USD asset FX-hedged sells/buys EURUSD (widening EUR FX-SOFR pressure); the reverse flow (non-EA investor buying EA debt) tightens it.

![Mechanics of a euro-area institutional investor FX-hedging a USD asset purchase](assets/r05/r18_fig3_institutional_hedge_flow.png)

*Figure R18-3. A euro-area investor buying a USD asset on an FX-hedged basis raises USD cash via the FX swap market (sell/buy EURUSD), then uses it to buy the USD asset in the capital market — a flow that puts widening pressure on the EUR FX-SOFR basis. Source: BofA Global Research — reproduced from the source primer, p.7.* Regional behavior varies markedly: euro-area investment funds' non-EA bond holdings fell from over €3tn (end-2021) to ~€2.7tn (mid-2023), with US holdings holding roughly steady; Japanese pension funds mostly invest in foreign bonds *unhedged* (treating FX-hedged foreign bonds as quasi-domestic), while Japanese banks — despite negative FX-hedged UST-over-JGB pickup — have kept buying foreign bonds anyway, an unusual trend-defying pattern that has helped sustain long-duration UST positioning even during 2023's UST sell-off, in part because Japanese banks prefer to source USD via repo rather than FX swaps. UK insurance/pension funds have been net sellers of foreign long bonds since Q1 2022, largely LDI-related collateral-call liquidation. Australian superannuation-driven outward investment has grown structurally (compulsory super contributions rising toward 12% of salary by 2025), though FX hedging costs and flatter US/European curves have recently capped the share held in core hedged markets.

**Regulatory requirements.** Post-GFC Basel III capital rules — the leverage ratio and the G-SIB surcharge — are functions of a bank's *total balance-sheet exposure*, creating a strong incentive to shrink FX-swap intermediation around key reporting dates. US banks report the supplementary leverage ratio (SLR) on a **daily average** basis, but the G-SIB score is measured only at **year-end**, so US banks concentrate their balance-sheet-shrinking specifically around 31 December, widening the basis sharply into year-end turns (e.g., JPY and EUR FX-SOFR pricing for the 2022 year-end turn briefly implied basis levels of over -1000bp on an annualized turn basis).

![FX-SOFR basis priced for the 2022 year-end turn, JPY and EUR](assets/r05/r18_fig4_yearend_turn_widening.png)

*Figure R18-4. Both JPY and EUR FX-SOFR basis priced for the 2022 year-end turn widened past -1000bp by September-October 2022 before snapping back sharply once the turn date passed. Source: BofA Global Research — reproduced from the source primer, p.10.* Euro-area banks report leverage ratio on both a quarter-end snapshot *and* a daily-average basis, giving them an incentive to window-dress specifically at quarter-ends — visible in sharp, repeating pullbacks of French and German MMF-facing USD repo lending around each quarter-end. Japanese banks, whose leverage ratios sit comfortably above requirement, show little of this window-dressing behavior. UK rules (PRA) explicitly prohibit temporary leverage-ratio boosting. Australian banks face a different regulatory constraint entirely: APRA restricts eligible HQLA to ACGBs, semis, and central bank balances, meaning Australian banks hold few offshore assets to hedge — so in global stress episodes, AUD/NZD basis often moves in the *opposite* direction to EUR/JPY basis, as Australian/NZ banks tap deep US money markets for term funding rather than pulling back (visible in the March 2023 banking-stress episode).

**US bank reserves.** Bank reserves are a Fed liability, and (holding other Fed liabilities constant) a reserve surplus tightens the basis while a shortage widens it. The primer highlights three specific reserve-moving mechanisms: the **Treasury General Account (TGA)** — a TGA inflow (e.g., around the mid-April tax date, quarterly corporate tax dates, or large UST settlements) drains reserves one-for-one and widens the basis; the **System Open Market Account (SOMA)** — Fed asset purchases raise reserves and tighten the basis, while ongoing **quantitative tightening (QT)** shrinks SOMA and widens the basis over time; and the **overnight reverse repo facility (ON RRP)** — a buffer that absorbs the first phase of QT-driven drain, so that a high ON RRP balance signals ample system liquidity (tighter basis) while a falling ON RRP toward zero foreshadows the widening pressure that shows up more directly once reserves themselves start to be squeezed.

**Bank treasuries and dealers.** Two distinct flows: (1) **liquidity management** — banks needing short-term USD via the FX swap market run a sell/buy EURUSD-type flow widening the basis; foreign banks in the US unable to raise USD easily via CP issuance turn to FX swaps instead, and declines in foreign financial CP outstanding have historically coincided with basis widening; and (2) **cross-repo arbitrage** — dealers may borrow EUR collateral in the EUR repo market, swap it for USD collateral, lend that USD collateral for cash in the US repo market, then use a buy/sell EURUSD FX swap to fund the EUR leg — a strategy that exploits both the USD FX-swap premium and any EUR-vs-USD repo rate gap, tightening the basis when placed (and reversing, widening the basis, when US repo rates are relatively rich to EUR repo).

**Reserve managers' cash deposits.** Foreign central banks may accept cash deposits from other central banks/reserve managers, and the FX-swap flows needed to fund such deposits push the basis depending on relative remuneration. A very negative FX-SOFR basis (high USD swap-implied premium) makes it *more* attractive for a USD-based reserve manager to swap into local currency and deposit it at a foreign central bank than to hold comparable USD assets — tightening the basis further. Facilities vary by jurisdiction: the Fed's foreign reverse repo facility pays roughly the ON RRP rate; the BoJ's banking/custody service pays the prevailing JGB repo rate less 5bp (or 0% on request); the RBA and RBNZ do not offer such deposit facilities to foreign official-sector counterparties at all.

**Central bank USD swap lines.** The Fed maintains **standing, unlimited-size** USD liquidity swap lines with the BoC, BoE, BoJ, ECB, and SNB at OIS+25bp (plus a local-central-bank-set collateral haircut), and established **temporary** swap lines with nine additional central banks in March 2020 (capped at USD 30bn or 60bn depending on counterparty). Usage runs near zero outside crises (2008 GFC, European sovereign debt crisis, Covid-19) because of cost, short tenor, and stigma, but when drawn, swap-line usage directly reduces widening pressure on the basis by providing an alternative USD funding source that bypasses the private FX-swap market — the ECB and BoJ have historically been the largest drawers.

---

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) Covered interest rate parity (CIRP).** For a USD-based investor choosing between investing directly at the USD rate versus converting to EUR, earning the EUR rate, and converting back at the forward rate:

$$
1 + r_{USD} = \frac{(1 + r_{EUR}) \times \text{EURUSD}_{forward}}{\text{EURUSD}_{spot}}
$$

Rearranged, the forward points are pinned down by the rate differential:

$$
\frac{\text{EURUSD}_{forward}}{\text{EURUSD}_{spot}} = \frac{1 + r_{USD}}{1 + r_{EUR}}
$$

Both $r_{USD}$ and $r_{EUR}$ are the respective annualized risk-free reference rates (SOFR and €str post-reform), using ACT/360 day-count convention inherited from the RFR swap market.

**(2) The FX-SOFR basis, $b$.** CIRP does not hold exactly in practice; the wedge is captured by adding a basis spread $b$ to the *non-dollar* interest rate:

$$
\frac{\text{EURUSD}_{forward}}{\text{EURUSD}_{spot}} = \frac{1 + \frac{ACT}{360}\, r_{USD}}{1 + \frac{ACT}{360}\,(r_{EUR} + b)}
$$

A **negative** $b$ means the market-implied forward rate embeds a higher effective EUR funding cost than €str alone would justify — i.e., USD commands a premium (more demand for, or less supply of, USD relative to EUR). By convention this is described as "wider" (more negative) or "tighter" (more positive/less negative).

**(3) Reading net cash-flow direction from the basis sign.** Since the basis is always applied to the non-USD leg, the sign convention lets a desk read directionality directly: any flow that involves the market *borrowing USD by lending non-USD currency* (sell/buy EURUSD) increases USD scarcity at the margin and pushes $b$ more negative (widening); any flow in the opposite direction (buy/sell EURUSD) does the reverse (tightening). This single sign rule is what allows the six drivers in ② to each be mapped onto a directional prediction.

| Symbol | Meaning |
|---|---|
| $r_{USD}$ | Annualized USD reference rate (SOFR) |
| $r_{EUR}$ | Annualized EUR reference rate (€str) |
| $b$ | FX-SOFR basis (applied to the non-dollar leg) |
| $\text{EURUSD}_{spot}$ | Spot EURUSD exchange rate |
| $\text{EURUSD}_{forward}$ | Forward EURUSD exchange rate at contract maturity |
| $ACT/360$ | Day-count fraction (actual days / 360), the RFR-market convention |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- The FX-SOFR basis is the direct international analogue of the balance-sheet plumbing covered in R01 — US bank reserves, the TGA, SOMA/QT, and ON RRP all reappear here as *drivers of a cross-currency price*, not just domestic money-market mechanics. A reader fluent in R01's balance-sheet identity ($\Delta$Assets = $\Delta$Reserves + $\Delta$ON RRP + $\Delta$TGA + $\Delta$Currency) can immediately see why QT and TGA rebuilds widen the FX-SOFR basis: both drain the same US bank reserves that anchor onshore USD funding costs, and that scarcity transmits abroad through the FX swap market.
- The historical migration from FX-Libor/FX-OIS basis to FX-SOFR basis mirrors the broader RFR transition (SOFR, €str, SONIA, TONAR, etc.) that defines the post-2012 rates market structure — this primer is, in effect, a worked example of "what changes and what doesn't" when a reference-rate regime shift occurs: the underlying USD funding premium phenomenon persisted across the Libor-to-SOFR transition; only the specific benchmark used to measure it changed.
- The next unit (R19, Global Policy Implementation) explains the deposit/lending-facility toolkits (IORB, ON RRP, standing repo facilities, etc.) across multiple central banks in a single comparative table — useful background for understanding *why* reserve dynamics differ so much by jurisdiction, which in turn feeds directly into cross-currency basis behavior for currencies beyond USD/EUR.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- FX-swap and cross-currency desks watch quarter-end and year-end basis levels as a standalone trade: European and US bank balance-sheet-shrinking is calendar-predictable (leverage ratio reporting dates, annual G-SIB scoring), so desks systematically position for the seasonal widening and its reversal in the days immediately following the reporting date — a well-known "turn" trade.
- Real-money portfolio managers doing cross-border, FX-hedged bond investing (e.g., a euro-area manager buying USTs FX-hedged into EUR) must treat the FX-SOFR basis as a direct, first-order component of expected carry — a deeply negative basis can turn an otherwise attractive FX-hedged yield pickup (UST over Bund, for example) into a losing trade, and the primer's own historical exhibits show hedged UST-over-Bund pickup swinging from over +100bp (2014, 2016) to negative (2018–2020) purely on basis moves, without any change in the underlying nominal yield spread.
- Desks monitoring US reserve conditions (TGA balance, ON RRP balance, SOMA size/QT pace) use those series as leading indicators for FX-SOFR direction days or weeks in advance — e.g., an accelerating TGA rebuild after a debt-ceiling resolution is read as a signal to expect basis widening, independent of any FX-market-specific news.
- Where a genuine cross-repo arbitrage opportunity opens up (EUR repo rates rich to US repo rates, USD swap premium not fully offsetting it), dealer treasury desks will actively arbitrage it via the collateral-swap-plus-FX-swap chain described in ②, which is itself a basis-tightening force — meaning persistent divergences tend to be self-correcting unless a structural driver (regulatory, reserve-scarcity) is holding the basis open.

---

## ⑥ China Market Comparison

- **CNY sits outside the G10 cross-currency basis complex this primer describes**, because CNY is not fully convertible, RMB capital-account flows remain administratively managed, and there is no deep, freely-tradable CNY FX swap curve referencing a transaction-based RFR the way EUR/€str or GBP/SONIA does. The primer's six-driver framework — institutional FX hedging, Basel-style regulatory window-dressing, reserve dynamics, dealer arbitrage, reserve-manager deposits, and central bank swap lines — was built for fully convertible, freely tradable G10 currencies and does not transplant cleanly onto a currency with capital controls.
- **The genuinely close analogue is the offshore CNH funding market and the CNH-USD (or onshore CNY-USD) cross-currency basis**, which is real, actively traded, and driven by many structurally similar forces: offshore RMB liquidity conditions in Hong Kong (heavily influenced by PBOC/HKMA CNH liquidity facilities and swap-line-style backstops), USD demand from Chinese corporates and banks for trade finance and debt service, and regulatory balance-sheet pressures on the offshore-participating banks around their own reporting dates. The CNH-USD basis is watched by onshore desks as a genuine barometer of offshore RMB funding stress, particularly during episodes of capital outflow pressure or CNY depreciation expectations, much as the EUR/JPY FX-SOFR basis is watched as a USD funding-stress barometer onshore.
- **PBOC does not operate anything resembling the Fed's central bank USD swap lines with the same near-automatic, crisis-backstop character** for CNY internationally, though the PBOC has established bilateral local-currency swap lines with dozens of central banks (mostly for trade-settlement and RMB-internationalization purposes rather than as a USD-funding-stress backstop), and it does maintain its own CNH liquidity facility in Hong Kong to support offshore RMB market functioning — a narrower, RMB-internationalization-oriented tool rather than a USD-crisis-backstop tool.
- **A Chinese fixed-income analyst's practical takeaway**: because CNY capital flows are administratively managed rather than market-cleared, the CNH-USD basis reflects policy and capital-control friction as much as (or more than) the pure supply/demand USD-premium dynamics this primer describes for G10 currencies — meaning the same analytical framework (six drivers, basis-widening/tightening logic) is directionally useful but the "regulatory requirements" and "reserve manager" drivers in particular need to be reinterpreted through a capital-controls lens rather than a Basel-III lens.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| CIRP vs. FX-SOFR basis | CIRP is the theoretical no-arbitrage benchmark (forward points determined purely by rate differential); the FX-SOFR basis is the *observed deviation* from that benchmark, capturing real-world USD funding premium |
| Sell/buy EURUSD vs. buy/sell EURUSD | Sell/buy = sell EUR & buy USD spot, reverse forward (a USD-borrowing flow, widens EUR basis); buy/sell = the opposite (a EUR-borrowing flow, tightens EUR basis) — easy to reverse by mistake, always trace the *spot leg* first |
| Widening vs. tightening basis | "Wider" = more negative basis (higher USD premium); "tighter" = more positive/less negative basis (lower USD premium) — these are relative-direction terms, not absolute-value terms |
| SLR (daily average) vs. EU leverage ratio (quarter-end + daily average) | US banks' SLR is reported daily-average only, so US window-dressing concentrates at year-end (G-SIB scoring date); EU banks face both a quarter-end snapshot and a daily average, so EU window-dressing recurs every quarter-end |
| Basis widening from reserve scarcity vs. from regulatory year-end effects | Both widen the basis, but reserve-driven widening is a slower-moving, TGA/QT/ON RRP-linked phenomenon persisting across weeks, while regulatory widening is sharp, calendar-predictable, and mean-reverts within days of the reporting date |

---

## ⑧ Discussion Questions

1. A euro-area pension fund increases its FX-hedged holdings of US corporate bonds by €10bn, executing the hedge via 3-month EURUSD FX swaps. Using the sell/buy vs. buy/sell terminology from ②, which flow do they execute, and what is the expected directional pressure on the EUR FX-SOFR basis?
2. The Fed's ON RRP balance is falling rapidly toward zero even as QT continues. Using the reserve-driver logic in ②, explain why this specific stage of QT should be expected to produce more visible FX-SOFR widening than the earlier stage, when ON RRP was still absorbing most of the drain.
3. Why do US banks concentrate their FX-swap balance-sheet-shrinking specifically at year-end, while euro-area banks do so at every quarter-end? Trace this back to the specific regulatory reporting requirement (SLR vs. EU leverage ratio) that generates each behavior.
4. A colleague argues "the CNH-USD basis is basically China's version of the EUR FX-SOFR basis — just apply the same six-driver framework." Identify the one structural feature of the CNY market that makes this an incomplete analogy, and explain which of the six drivers would need to be most substantially reinterpreted.

---

## ⑨ Unit Summary

This unit builds the vocabulary and mechanics of the FX-SOFR basis — the market's real-time gauge of the dollar funding premium embedded in the world's single most liquid OTC market, FX swaps. The single most important idea is that CIRP is a theoretical benchmark that fails systematically in practice, and the basis is simply the priced measure of that failure; understanding *why* it fails — via the six structural drivers (institutional hedging flows, regulatory balance-sheet constraints, US reserve dynamics, dealer arbitrage, reserve-manager deposit behavior, and central bank swap-line backstops) — turns a single number on a screen into a genuinely diagnostic tool for reading global USD funding stress, regulatory calendar effects, and even cross-border portfolio positioning shifts well before they show up elsewhere.

---

## ⑩ Next Unit Preview

R19 turns from a single cross-currency price (the FX-SOFR basis) to the broader machinery that produces it in each jurisdiction: a systematic comparative guide to how the Fed, ECB, BoE, BoC, RBA, and BoJ each implement monetary policy through their own floor/corridor systems, lending facilities, and deposit tools.
