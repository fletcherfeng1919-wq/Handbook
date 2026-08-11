# R15. Dutch Pension Funds, in 10 Questions

**Module**: R02 EU Rates ｜ **Est. Time**: 25 min ｜ **Source**: BofA Global Research (Sphia Salim, Adarsh Sinha, Janice Xue), *"Dutch pension funds, in 10 questions"*, Liquid Insight, 22 July 2024 ｜ **Source File**: sources/BofA 全球利率手册（报告）/EU Rates/BofA Dutch pension funds, in 10 questions.pdf

---

## ① Learning Objectives

- Explain why Dutch pension funds (PFs) are a structurally important participant in the EUR long-end swap curve, and quantify their scale relative to peer European pension/insurance systems.
- Understand the Dutch funding-ratio regulatory framework (FTK), the discount-curve methodology used to value liabilities, and how conditional indexation ties pension increases to funding-ratio thresholds.
- Describe how Dutch PFs hedge interest rate risk (bonds vs. swaps), what "dynamic hedging" means mechanically, and why it produces a bear-flattening flow pattern in EUR rates selloffs.
- Trace the mechanics and near-term market implications of the Dutch DB→DC pension reform (Wtp), including why the transition period creates *additional* near-term hedging demand even though the long-run structural implication is bearish for the long end.
- Compare this liability-driven-investment dynamic to China's own long-duration asset-liability matching challenges in its pension and insurance sectors.

---

## ② Key Concepts

【Primer Core Content】

**Scale: the largest pension pool in the Eurozone.** Dutch pension funds held roughly **€1.6tn** in assets at end-2023 — about **70% of all Eurozone occupational pension assets** (EIOPA data), exceeding the assets of either German or French life insurers, the natural comparison group. This scale is the entire reason Dutch PFs matter disproportionately for EUR fixed income: their asset allocation and hedging decisions are large enough to move the very-long end of the EUR swap curve, a segment with otherwise limited structural investor demand from other participant types.

**Asset composition.** Fixed income makes up roughly 50% of Dutch PF assets (~€800bn), of which just over half is government bonds and ~27% corporate bonds; inflation-linked bonds are a small and shrinking share (2% currently, down from 10% pre-2019-20) — a fact directly connected to the conditional (non-guaranteed) nature of Dutch pension indexation discussed below.

**Regulatory health metric: the funding ratio.** Under the current **Financial Assessment Framework (FTK)**, a pension fund's health is measured by its **funding ratio** — assets divided by the discounted present value of liabilities (and a "policy funding ratio," the 12-month trailing average). Two regulatory thresholds matter: the **Minimum Required Equity Capital (MVEV)**, set around **104.3%** (a fund can run below this for at most five years before being required to submit a recovery plan), and the **Required Equity Capital (VEV)**, a fund-specific level based on the fund's actual portfolio/risk exposures (breach requires a recovery plan with up to a 10-year horizon). Corrective measures for a fund that cannot recover include reducing pension entitlements, raising contributions, and/or reducing new accrual. For most of 2015–2020, funding ratios for industry-wide funds (≈80% of total PF assets) sat *below* the 104.3% minimum, driven by ultra-low rates inflating the discounted value of liabilities combined with only partial interest rate hedges — a combination that, among other consequences, accelerated political momentum for the pension reform covered later in this unit.

**The discount curve — a genuine, quantifiable liability-valuation mechanic.** Dutch PF liabilities are discounted using what's informally called the **FTK or UFR curve**: the **Euribor swap curve** up to a **Last Liquid Point (LLP)**, beyond which an extrapolation methodology toward an **Ultimate Forward Rate (UFR)** historically applied. This curve has been simplified over time and the LLP extended — from 20y, to 30y, and (per a November 2022 methodology change) to **50y**, beyond which the curve is now simply held flat at the 30y20y forward market rate, eliminating the older UFR extrapolation complexity entirely. When the €str benchmark replaced Eonia (see R12), the DNB considered — but rejected — switching the discount curve itself from Euribor swaps to €str swaps, because €str swap market liquidity was judged insufficient at the time.

**Conditional indexation.** Unlike a fully inflation-indexed liability, Dutch pension increases ("indexation") are **conditional on funding-ratio health**, not automatic. Under FTK, funds could not raise pensions at all with a policy funding ratio below 110%, with full indexation only permitted near 125% — meaning pensions were effectively frozen for most of 2011–2022. A July 2022 rule change lowered the threshold for *partial* indexation to 105% specifically for funds committing to switch to the new pension system (see below). Indexation decisions are made annually by pension boards (typically Oct–Nov, for the following January), referencing measures of Dutch inflation or wage growth chosen at each fund's discretion — and indexation is directly relevant to rates markets because granting it **raises the DV01 of PF liabilities**, which funds typically offset by adding duration (buying bonds or receiving swaps).

**Hedging mechanics.** Dutch PFs hedge liability duration using both government bonds and interest rate swaps, but **only partially** — ABP (the largest fund) had a liability duration of 17 years at end-2023 against an asset-side duration of just 9 years including swaps (and only 4 years excluding swaps). Because the discount curve is itself a swap curve, **swaps are the natural, first-choice hedging instrument**, though funds also use bonds — often via "duration switches" (moving a fixed cash allocation from a shorter to a longer bond) rather than always adding fresh cash allocation. Aggregate PF interest rate hedge ratios rose materially after 2020, driven by the 2020 bond rally weakening funding positions (forcing risk reduction) and by **dynamic hedging** during the subsequent selloff. Dynamic hedging means PF boards set target hedge ratios for different rate *ranges*, so as rates rise through pre-set trigger levels, funds must receive additional swaps to bring the hedge back up to the new target — a flow pattern that is explicitly rate-level-triggered (assuming mean reversion over the long run) and has provided real, observable support to the long end of the EUR curve during selloffs, contributing to bear-flattening dynamics. The IMF estimated Dutch PFs' aggregate IRS notional at **€442bn** at end-2022, up from €171bn just two years earlier. The DNB estimates the system-wide DV01 of PF swap positions at roughly **€600mn/01**; regressing the change in the value of PF derivative books against 30y swap rate moves gives a similar (somewhat higher, ~€550–740mn/01) estimate, with the higher post-2020 beta reflecting the hedge-ratio increases just described.

**Reform: from Defined Benefit to Defined Contribution.** In 2020, Dutch social partners agreed a new pension system (the **Future Pensions Act / Wtp**, in force since July 2023) shifting the system from **Defined Benefit (DB)** — 98% of Dutch occupational pension assets currently run under DB — to **Defined Contribution (DC)**, where payouts depend directly on investment performance rather than a promised benefit. The switch is not compulsory per fund, but as of the primer's most recent DNB/AFM survey, funds representing the large majority of industry assets (85%+) intended to convert, choosing between a **solidarity DC scheme** (collective investment, individually-allocated returns by age cohort, with a shared solidarity reserve) or a **flexible DC scheme**. All funds must switch by **January 2028**, with most targeting **January 2026**; a **Transition-FTK** regime applies in the interim, temporarily *lowering* the minimum funding ratio to 90% and setting a 95% target funding ratio *at* the point of switch (versus the standing 104.3%/110% thresholds).

**Near-term vs. long-term market implications — a genuine, non-obvious tension.** The long-run structural implication of full DC conversion is **bearish for the very-long end of the EUR swap curve**: a pure DC system requires no actuarial interest-rate hedging, so once funds fully convert, their structural role as long-end receivers should diminish (though the primer is careful not to overstate this — funds may retain meaningful fixed-income exposure to deliver risk-free-like returns to members, and the exact profile depends on age-cohort risk appetite). But in the **near term**, ahead of the switch, funds want to convert from a position of funding-ratio strength (targeting ~105–110% funding at the switch date to preserve entitlement value and seed the solidarity reserve) — meaning a large rally in rates between now and the switch date is a genuine risk to that objective, and several funds have indicated willingness to deviate from their strategic investment policy specifically to protect the funding ratio during the transition. This creates **additional receiving demand** in the interim: the primer estimates that moving the top-10 funds to a 60% minimum hedge ratio alone would generate roughly €75mn/01 of receiving needs from 1Q24 levels, on top of ~€15–20mn/01 of receiving needs if funds index pensions by 2% in January 2025.

---

![Dutch pension fund strategic asset allocation composition (BofA)](assets/r02/r15_fig1_asset_composition.png)

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) The funding ratio — the central health metric.**
$$
\text{Funding ratio} = \frac{\text{Assets}}{\text{PV(Liabilities)}}, \qquad \text{PV(Liabilities)} = \sum_t \frac{L_t}{(1+d_t)^t}
$$
where $d_t$ is the FTK/UFR discount curve rate at maturity $t$ (Euribor swap rate out to the Last Liquid Point, currently 50y, flat beyond). Regulatory thresholds are set directly on this ratio: MVEV ≈ 104.3% (minimum), fund-specific VEV (required), and — during the Wtp transition — a temporarily relaxed 90% minimum / 95% target-at-switch under Transition-FTK.

**(2) The liability-asset duration/hedge-ratio gap (ABP worked example).**
$$
\text{Hedge ratio} \approx \frac{D_{\text{assets, incl. swaps}}}{D_{\text{liabilities}}} = \frac{9}{17} \approx 53\%, \qquad \text{(vs. } \frac{4}{17} \approx 24\%\text{ excluding swaps)}
$$
This makes explicit why swaps are structurally central to Dutch PF hedging: without them, ABP's hedge ratio would be less than half of what it is with them — swaps roughly double the effective duration coverage of the liability book in this example.

**(3) DV01 estimation via regression on 30y swap rate moves.** The DNB and BofA both estimate the aggregate DV01 of PF interest-rate derivative books by regressing the change in portfolio value against changes in the 30y swap rate:
$$
\Delta V_{\text{IR derivatives}} = \beta \cdot \Delta r_{30y} + \varepsilon, \qquad \hat\beta_{\text{2Q12–1Q20}} \approx -0.74\ (R^2 = 0.98), \quad \hat\beta_{\text{since 2Q20}} \approx -0.55\ (R^2 = 0.95)
$$
(scaled so that $|\hat\beta|$ in millions of euros per basis point directly gives the implied DV01: ≈€740mn/01 pre-2020, ≈€550mn/01 since — the higher post-2020 sensitivity reflects the rise in aggregate hedge ratios described in ②). This regression-based DV01 estimate (€550–740mn/01) brackets the DNB's own direct estimate of ≈€600mn/01, giving two independent methods that broadly agree.

**(4) Receiving needs from a hedge-ratio target increase.** If the top-$k$ funds must move their hedge ratio from a current level $h_0$ to a new target $h^*$, the implied incremental receiving need in DV01 terms is approximately:
$$
\Delta \text{DV01 need} \approx (h^* - h_0) \times D_{\text{liabilities}} \times \text{Assets}
$$
summed across funds already below the new target (funds already above $h^*$ are assumed to stay put) — this is exactly the calculation behind the primer's estimate that moving the top-10 funds to a 60% minimum hedge ratio would generate **~€75mn/01** of receiving needs from 1Q24 levels.

| Symbol | Meaning |
|---|---|
| $d_t$ | FTK/UFR discount curve rate (Euribor swap curve to 50y LLP, flat beyond) |
| $D_{\text{liabilities}}$ | Duration of pension liabilities (e.g., 17y for ABP) |
| $D_{\text{assets}}$ | Duration of asset portfolio (with or without swaps overlay) |
| MVEV / VEV | Minimum / (fund-specific) Required Equity Capital funding-ratio thresholds |
| $h_0, h^*$ | Current vs. target interest-rate hedge ratio |

---

![How Dutch pension funds hedge liability duration (BofA)](assets/r02/r15_fig2_liability_hedging.png)

## ④ Extended Theory & Cross-References

【Extended Content】

- **This is a textbook Liability-Driven Investment (LDI) case study**, directly comparable to the UK LDI crisis of September 2022 (referenced explicitly in the primer): both involve pension funds using leveraged/derivative overlays (gilt repo and swaps in the UK case, swaps here) to hedge long-duration liabilities, and both raise the same systemic question — can the fund meet variation-margin calls in a sharp rate selloff without a forced, destabilizing asset sale? The DNB/AFM's own investigation (cited in the primer) concluded Dutch PFs generally *can* meet margin calls without mass asset sales in stress scenarios, but flagged dependence on repo-market and money-market-fund functioning — a more reassuring conclusion than the UK's 2022 experience, though built on the same underlying risk architecture.
- **The discount-curve methodology connects directly to R12's €str/Euribor discussion**: the DNB's decision *not* to switch the FTK discount curve from Euribor swaps to €str swaps (citing insufficient €str swap liquidity) is a direct, practical illustration of why benchmark transitions (Eonia→€str, LIBOR→SOFR) can lag in specific derivative/liability-valuation use cases even after the benchmark itself has fully transitioned in the broader market.
- **The dynamic-hedging-driven bear-flattening flow is a genuine cross-reference point to R14's PCA relative-value tool**: a PCA residual model run on the EUR swap curve (rather than EGB-to-Bund spreads) would need to account for exactly this kind of large, structural, rate-level-triggered flow as a "common factor" driver of long-end swap rate co-movement — it is not idiosyncratic noise, but a predictable, mechanical participant behavior.

---

![Pension-fund interest-rate swap positions and duration (BofA)](assets/r02/r15_fig3_swap_positions.png)

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】
- A EUR long-end swap desk tracks **DNB/AFM quarterly survey publications and individual fund annual reports** (ABP, PFZW, PMT, and other top-10 funds) as primary sources for estimating current hedge ratios and the resulting flow needs — the calculation in ③(4) is exactly the kind of back-of-envelope math a desk runs whenever a new survey round or annual report drops.
- **Pension board indexation decisions (typically announced Oct–Nov for January application) are a scheduled, calendar-driven event** a desk positions around, since granting indexation mechanically raises liability DV01 and creates predictable receiving flow — the primer's own worked estimate (~€15–20mn/01 for a 2% indexation across the system) is the kind of sizing a desk would replicate ahead of each year's announcement.
- **The 10s30s (and 30s50s) EUR swap curve is watched for resilience specifically because of Dutch PF dynamic hedging** — the primer notes this contributes to the curve's resistance to steepening even during a 2s10s steepening move, since PF receiving flow is concentrated at the long end precisely when rates rise through hedge-ratio trigger levels.
- **The 2025–2028 DB→DC transition window is tracked as a two-phase trade**: near-term, watch for *additional* receiving demand as funds shore up funding ratios ahead of individual conversion dates; longer-term (post-2028, once the bulk of the €1.6tn system has converted), watch for the structural reduction in PF receiving flow that the primer flags as bearish for the ultra-long end.

---

![Solidarity vs. flexible DC scheme choices across funds (BofA)](assets/r02/r15_fig4_dc_scheme_choice.png)

## ⑥ China Market Comparison

- **China does not have a Dutch-style, large, funded Defined-Benefit occupational pension system — but it has a genuinely comparable long-duration asset-liability mismatch problem, concentrated instead in life insurers and the national/enterprise annuity system.** China's pension architecture is first-pillar (PAYGO, state-run basic pension) dominant, with the funded second-pillar enterprise annuity and NSSF (National Social Security Fund) pool far smaller relative to GDP than the Dutch system's €1.6tn — so there is no single Chinese entity playing the outsized long-end-swap-market role that Dutch PFs collectively play in EUR rates.
- **The underlying ALM problem is real and widely discussed in China, just concentrated differently: Chinese life insurers face a severe liability-duration-versus-asset-duration gap**, driven by long-duration savings/annuity products sold against a domestic bond market where truly long-dated, liquid instruments (30y/50y CGBs) are comparatively scarce relative to the scale of insurance liabilities — this is a genuine structural parallel to the Dutch PF duration gap (17y liabilities vs. 9y hedged assets for ABP), even though the institutional form (insurers vs. pension funds) differs.
- **China lacks the deep swap-overlay solution Dutch PFs rely on.** The CNY interest rate swap market is comparatively shallow beyond 10 years, so Chinese insurers cannot replicate the Dutch approach of roughly doubling effective hedge coverage via swaps (as in the ABP example in ③) — instead, Chinese insurers pursue duration matching primarily through **direct purchases of ultra-long CGBs and local government bonds** (30y and 50y tenors), which is a structural reason ultra-long Chinese sovereign auctions have recently seen such strong, duration-hungry demand: it is functionally the same asset-liability matching need as the Dutch PFs', solved through direct bond ownership rather than derivative overlay, because the derivative market to do otherwise simply isn't there.
- **China has no equivalent to the DB→DC "Wtp" reform debate**, because Chinese enterprise annuities are generally already DC-like in structure (individual account-based) rather than the DB promise Dutch funds are only now moving away from — meaning China's long-duration-demand story does not carry the same "structural long-end demand will eventually shrink as the system converts" overhang that the primer flags for the EUR curve; if anything, China's insurer-driven long-duration demand is more likely to be a persistent, structurally growing feature as the insurance and annuity systems mature.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| Funding ratio vs. policy funding ratio | The funding ratio is the current, point-in-time assets/PV(liabilities) reading; the policy funding ratio is its 12-month trailing average, used for certain regulatory decisions (like indexation thresholds) specifically to smooth out short-term market noise |
| MVEV vs. VEV | MVEV (~104.3%) is a uniform minimum floor across all funds; VEV is fund-specific, calculated from that particular fund's actual portfolio and risk exposures — a fund can be above MVEV but still below its own (higher) VEV |
| Static hedge ratio vs. dynamic hedging | A static hedge ratio is a fixed target set in the strategic investment policy; dynamic hedging is the practice of adjusting the actual hedge *up* as rates cross pre-set trigger levels, producing the rate-level-triggered receiving flow described in ② |
| Solidarity DC scheme vs. flexible DC scheme | Solidarity DC pools investment collectively with pre-set allocation rules by age cohort and a shared solidarity reserve; flexible DC gives more individual-level investment choice — roughly 70% of converting funds chose solidarity, 28% flexible, per the primer's cited survey |
| DB→DC conversion (Dutch Wtp) vs. Chinese enterprise annuity | Dutch Wtp is an active *conversion* of an existing large DB stock into DC; Chinese enterprise annuities were essentially DC-like from inception — there is no equivalent "stock conversion" flow event to trade around in China |

---

## ⑧ Discussion Questions

1. Using the funding-ratio formula in ③, explain why a period of falling interest rates simultaneously (a) raises the discounted value of a fund's liabilities and (b) raises the value of its fixed-income assets — and why, for a fund with a partial hedge ratio (like ABP's ~53%, ③(2)), the net effect on the funding ratio is still typically negative in a rally.
2. The primer argues the DB→DC reform is "structurally bearish for the long end... over the long-term" but *not* obviously bearish in the near term, and may even generate additional receiving demand through 2028. Reconcile these two claims using the funding-ratio-preservation logic in ② — what specific near-term behavior offsets the long-term structural direction?
3. Compare the Dutch solution to long-duration ALM (swap overlay, per ③(2)-(3)) to the Chinese insurer solution described in ⑥ (direct ultra-long bond purchases). What would have to change in the Chinese fixed-income market for Chinese insurers to plausibly adopt a Dutch-style swap-heavy approach instead?
4. A Dutch pension fund's board is deciding whether to grant full indexation this coming January. Using the conditional-indexation thresholds in ② and the DV01 impact described there, explain the tradeoff the board faces between member welfare (protecting real pension value against inflation) and the fund's own funding-ratio resilience.

---

## ⑨ Unit Summary

This unit uses ten practitioner questions to build a complete picture of why Dutch pension funds — despite being a domestic institutional investor base for a single mid-sized country — are disproportionately important to EUR long-end rates: their €1.6tn scale, partial-but-substantial swap-based hedging (with genuine, quantifiable duration gaps), and dynamic hedging behavior make them a structural source of long-end receiving flow, particularly during selloffs. The single most important idea is the tension between the reform's long-run and near-term market implications: the DB→DC conversion (Wtp) is structurally bearish for the ultra-long end once complete, but the transition period itself — as funds protect funding ratios ahead of their individual 2025–2028 conversion dates — is likely to generate *additional* receiving demand in the interim, making this a genuinely two-sided, time-varying flow story rather than a simple one-directional structural theme.

---

## ⑩ Next Unit Preview

This unit wraps up the R02 EU Rates module. The next module, R03 UK Rates, picks up the thread of pension-driven long-end demand and LDI risk from a different angle — the UK gilt market and the 2022 LDI crisis referenced in this unit's Extended Theory section, where the same swap-overlay hedging architecture produced a genuine systemic liquidity event.
