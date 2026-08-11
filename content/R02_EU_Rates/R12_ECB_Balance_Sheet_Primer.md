# R12. ECB Balance Sheet Primer

**Module**: R02 EU Rates ｜ **Est. Time**: 35 min ｜ **Source**: BofA Global Research (Ronald Man; European Rates Research team), *"ECB balance sheet primer: 2024 edition"*, European Rates Viewpoint, 2 October 2024 ｜ **Source File**: sources/BofA 全球利率手册（报告）/EU Rates/BofA ECB balance sheet primer_2024 edition.pdf

---

## ① Learning Objectives

- Explain the structure of the **Eurosystem** (ECB + 20 national central banks, NCBs) and why NCB balance sheets track the **capital key**.
- Read a Eurosystem balance sheet snapshot and identify the asset side (QE portfolio, lending operations) and liability side (reserves, banknotes, government/non-resident deposits).
- Understand the ECB's 2024 shift from an excess-liquidity-driven system toward a **demand-driven floor system**, and why this changes the balance sheet's expected future composition.
- Trace how the ECB's policy corridor (depo / refi / MLF) transmits into the three key front-end euro rates: **€str, Euribor, and repo**.
- Map every concept in this unit onto its PBOC/China money-market analogue, including a subtle naming collision worth knowing (MLF means two very different things in Frankfurt vs. Beijing).

---

## ② Key Concepts

【Primer Core Content】

**The Eurosystem, not just the ECB.** The Eurosystem is the ECB plus the NCBs of the 20 euro-adopting countries; unless stated otherwise, "the central bank's balance sheet" in euro-area analysis means the *consolidated Eurosystem* balance sheet, not the ECB alone. Decomposing that balance sheet by NCB shows sizes roughly proportional to each country's **capital key** (each member's share of EU population and GDP) — a legacy of QE-era purchases, which were conducted roughly pro-rata to capital key. Deviations arise from three sources: purchases that departed from capital key weights, net TARGET2 deposit flows between countries, and differing usage of central bank lending facilities (OMOs) across national banking systems.

**Four crisis-driven expansions.** The Eurosystem balance sheet has grown in four discrete episodes over the past two decades, each triggered by a shock: the 2008 GFC (+35% to €2trn, via fixed-rate full-allotment lending), the 2011–12 sovereign debt crisis (+50% to €3trn, via two three-year LTROs plus the Securities Market Programme), the 2014–16 low-inflation period (+60% to €3.7trn, the start of QE and TLTRO I), and the 2020–22 Covid shock (+70% to €8.0trn, QE plus TLTRO III). The balance sheet peaked at just under **€9trn in June 2022** — nearly 70% of euro-area GDP — before QT (started April 2023) and TLTRO III maturities began shrinking it. In March 2024 the ECB concluded an operational framework review and committed to a **demand-driven floor system**: as QT drains excess liquidity, open market operations (rather than a large structural QE portfolio) are expected to progressively meet banks' liquidity needs, with the **depo rate** remaining the steering instrument. A further parameter review is slated for 2026 (or earlier if needed).

![Eurosystem balance sheet size and as a share of euro-area GDP, 2006–2024](assets/r02/r12_fig1_eurosystem_balance_sheet.png)

*Figure R12-1. Left: the Eurosystem balance sheet's four crisis-driven expansion episodes, alongside the depo rate (RHS). Right: the same balance sheet expressed as a % of euro-area GDP, peaking near 70% in mid-2022. Source: ECB — reproduced from the source primer, p.2.*

**Assets, side one: the QE portfolio.** As of June 2024 the QE portfolio and (T)LTROs made up 70% of Eurosystem assets. The QE portfolio splits into two programmes. **APP** (Asset Purchase Programme, launched 2014) comprises four sub-programmes — PSPP (public sector), CSPP (corporate), ABSPP (asset-backed), CBPP3 (covered bonds) — with net purchases dominated by PSPP; purchases were meant to track the capital key (temporary deviations allowed), covered maturities of 1–30 years, and were capped by a 33% issue/issuer limit for government bonds. Reinvestment stopped fully in July 2023 (QT start). By June 2024, APP stood at **€2.8trn**, of which PSPP was €2.3trn. **PEPP** (Pandemic Emergency Purchase Programme, 2020, €1,850bn envelope through March 2022) had materially looser rules than APP — it could buy Greek government debt, shorter-maturity commercial paper, and public-sector debt down to 70 days' residual maturity, with more flexibility on capital-key deviations. PEPP reinvestment stopped in stages through 2H 2024. Passive QT mechanically works like this: when a maturing bond held by the NCB (say, a Bund at the Bundesbank) is *not* reinvested, the government must roll the debt over by issuing a new bond to a private investor; the investor's commercial bank pays the government via a **reduction in bank reserves**, matched by a reduction in the investor's deposit — so the net effect of non-reinvestment is a mechanical, one-for-one drain of reserves as maturities occur, with no active central bank selling required.

![Simplified T-account illustration of passive QT: Bund maturity and government re-issuance draining bank reserves](assets/r02/r12_fig2_passive_qt_mechanics.png)

*Figure R12-2. Stage 1: a maturing Bund is settled from the German government's existing central bank deposits. Stage 2: the government rolls the debt over by selling a new Bund to a non-bank investor, whose commercial bank pays via a reduction in reserves — the mechanical, one-for-one passive-QT drain described in the text. Source: BofA Global Research — reproduced from the source primer, p.5.*

**Assets, side two: lending operations.** The Eurosystem lends to banks against collateral via a hierarchy of maturities: **MLF** (marginal lending facility, overnight, standing facility, the *rate ceiling* of the corridor), **MRO/refi** (main refinancing operation, weekly, at the refi rate, the *de-facto* ceiling of front-end market rates because it has historically carried far higher volumes than MLF), **LTRO** (3-month, priced at the average refi rate over the period), and **TLTRO** (targeted longer-term operations, non-regular, offered at attractive conditions — as low as depo minus 50bp in TLTRO III — to incentivize real-economy lending). There have been three TLTRO vintages: TLTRO I (8 operations, 2014–16), TLTRO II (4 operations, 2016–17), TLTRO III (10 operations, 2019–21, last allotment December 2021). Since the March 2024 framework review, the **refi-depo corridor was narrowed to 15bp** (effective September 2024) — the tightest in ECB history — reflecting the intent to keep OMOs closely tethered to the policy stance as the demand-driven floor system takes hold. Collateral eligibility runs through a five-category system (Category I: sovereigns/EU/NCB debt down to Category V: ABS) with haircuts scaled by **Credit Quality Step (CQS)**, residual maturity/WAL, coupon structure, and category — haircuts rise as CQS quality falls, as category number rises (V is riskiest), and as maturity lengthens.

**Liabilities.** Reserves (bank deposits at the Eurosystem) plus liabilities to euro-area governments and non-euro-area residents made up 55% of Eurosystem liabilities in June 2024; banknotes were 24%. Reserves have exceeded banknotes in outstanding size since 2016. Banks hold reserves in two accounts with different remuneration: the **current account** (minimum reserve requirement plus any excess, both remunerated at 0% since September 2023) and the **deposit facility** (remunerated at the depo rate, currently the higher-yielding option). The relative attractiveness of these two accounts has driven visible reserve reallocation historically — e.g., the October 2019 two-tier system (exempting part of the current account from the then-negative depo rate) pulled reserves into the current account; when depo turned positive again in September 2022, reserves flowed back into the deposit facility and the two-tier system was suspended. **Excess reserves** are formally defined as current account balance + deposit facility balance − minimum reserve requirement − MLF outstanding, and serve as the standard euro-area liquidity gauge. Non-euro-area residents (foreign reserve managers, among others) can also place cash at the Eurosystem, remunerated (since December 2024 clarification) at rates tied to €str minus 20bp across several sub-facilities.

**Interaction with front-end rates.** Three market rates sit downstream of the policy corridor: **€str** (unsecured overnight, the euro OIS benchmark, published since October 2019, replacing Eonia which itself was defined as €str + 8.5bp during the 2019–21 transition), **Euribor** (unsecured *term* borrowing, 1w–12m tenors, migrated in 2024 to a two-level hierarchical submission methodology to reduce reliance on expert-judgment "Level 3" submissions), and **repo** (secured, the only rate type with a genuine one-for-one theoretical link to policy rates, since all Eurosystem borrowing is itself collateralized). €str's de-facto corridor is refi (ceiling) to depo (floor); when excess liquidity is very high, banks with abundant reserves have little need to borrow in the wholesale market, pushing €str down toward — and even through — the depo rate, since a bank can profitably borrow at €str below depo and simply redeposit the proceeds at the deposit facility. Historically, €str's sensitivity to changes in excess liquidity fell sharply once excess liquidity exceeded roughly **€1trn**, though post-crisis regulation (raising banks' structural reserve demand) may have shifted that threshold upward. GC (general collateral) repo — a fungible government-bond basket, cash-driven — richened materially versus €str as QE removed collateral from the market and added reserves (Exhibit 27 in the primer shows this co-movement with net EGB+supra supply); SC (specific collateral) repo, driven by demand for a particular scarce bond rather than cash, trades persistently *below* GC. To offset QE-driven collateral scarcity, the Eurosystem lends back securities it holds — against securities collateral at the higher of 5bp or market rate, or against cash collateral at the lower of (depo − 20bp) or market repo, subject to an overall cap (raised over time from €50bn to €250bn).

---

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) The Eurosystem balance sheet identity.** Structurally analogous to the Fed balance sheet identity covered in R01, but with euro-specific liability categories:
$$
\underbrace{\text{QE portfolio} + \text{Lending ops (MRO/LTRO/TLTRO/MLF)} + \text{Gold} + \text{Other}}_{\text{Eurosystem Assets}} \;=\; \underbrace{\text{Reserves} + \text{Banknotes} + \text{Govt. deposits} + \text{Non-resident deposits} + \text{Capital/Other}}_{\text{Eurosystem Liabilities + Capital}}
$$
QT (non-reinvestment of maturing QE holdings) shrinks the left side; since banknotes are structurally sticky and government/non-resident deposits move on largely independent drivers, **reserves absorb most of the resulting adjustment** — this is exactly the passive-QT mechanism worked through in ② (Bund matures → government re-issues → investor's bank pays via reserves → reserves fall, government deposits rise).

**(2) The policy corridor as an inequality system.**
$$
r_{\text{depo}} \;\le\; r_{\text{€str}} \;\le\; r_{\text{refi}} \;\lesssim\; r_{\text{MLF}}
$$
with the refi–depo spread narrowed to **15bp since September 2024** — the tightest in ECB history. Overnight *secured* repo sits close to €str but diverges around specific-collateral scarcity and quarter/year-end turns; overnight *unsecured* wholesale funding (€str) is the rate most sensitive to the level of excess liquidity.

**(3) €str sensitivity to excess liquidity — an explicit empirical ratio.** The primer plots a genuinely quantitative relationship: the position of €str within the depo–refi corridor, normalized as
$$
\text{Corridor position} = \frac{r_{\text{€str}} - r_{\text{depo}}}{r_{\text{refi}} - r_{\text{depo}}}
$$
against the level of aggregate excess liquidity. Empirically this ratio flattens out (loses sensitivity to further increases in excess liquidity) once excess liquidity exceeds roughly €1trn — i.e., the corridor-position measure is close to 0 (pinned near the depo floor) across a wide range of high-liquidity states, but becomes much more sensitive as liquidity is drained toward scarcity. This is the euro-area analogue of watching where SOFR/EFFR sit relative to IORB in the US system.

![€str volumes, ECB policy rates vs OIS, MLF/refi volumes, and €str corridor position vs excess liquidity](assets/r02/r12_fig3_str_corridor_position.png)

*Figure R12-3. Bottom right: the empirical scatter behind the corridor-position formula above — (€str−depo)/(refi−depo) flattens near zero once excess liquidity exceeds roughly €1trn, and rises sharply as liquidity is drained toward scarcity. Source: BofA Global Research, ECB — reproduced from the source primer, p.14.*

**(4) Deposit remuneration formulas (selected).** Several euro-area deposit categories are remunerated at explicit formulas rather than flat administered rates:

| Deposit category | Remuneration |
|---|---|
| Minimum reserve requirement (current account) | 0% (since Sep 2023) |
| Deposit facility | Depo rate |
| Government deposits (NCBs ex-Bundesbank) | Capped at €str − 20bp |
| Non-euro-area residents, Tier 1 / excess cash facility | €str − 20bp |
| Non-euro-area residents, fixed-term (<7 days) | €str (matched tenor) − 20bp |

| Symbol | Meaning |
|---|---|
| $r_{\text{depo}}$ | ECB deposit facility rate (floor of corridor) |
| $r_{\text{refi}}$ | Main refinancing operations rate (de-facto ceiling for front-end market rates) |
| $r_{\text{MLF}}$ | Marginal lending facility rate (theoretical ceiling) |
| $r_{\text{€str}}$ | Euro short-term rate (unsecured overnight OIS benchmark) |
| CQS | Credit Quality Step (1 = highest quality, used in Eurosystem haircut schedule) |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- **Direct structural parallel to R01's Fed corridor**, with an important difference in emphasis: the Fed's ON RRP is a liability-side *floor* facility open to a broad non-bank counterparty list (money funds, GSEs), whereas the ECB's floor (the depo rate) is simply the remuneration on bank reserves themselves — the euro area has no ON RRP-equivalent facility open to non-banks, so "excess liquidity" in the euro area is a purer bank-reserves concept than the Fed's reserves-plus-ON-RRP aggregate.
- **The Eonia→€str transition (2019–21) is the direct euro-area analogue of the LIBOR→SOFR transition** covered in R01's extended theory: both replaced a survey/interbank-estimate rate with a transaction-based, harder-to-manipulate benchmark, and both transitions ran on multi-year overlap periods with a fixed spread adjustment (Eonia = €str + 8.5bp) bridging old and new conventions.
- **TARGET2 imbalances** — the running claims/liabilities between NCBs generated by cross-border payment flows within the Eurosystem — are a balance-sheet feature with **no analogue whatsoever** in a single-sovereign central bank system (Fed or PBOC): they exist only because the Eurosystem is a monetary union of otherwise-independent NCBs, and they are the mechanism through which NCB balance sheet size can deviate from capital key.
- This unit is the mechanical foundation for **R13** (which covers the government-bond supply side that APP/PEPP purchases interact with) and **R14** (the EGB relative-value tool, where the primer explicitly notes 2014 — the start of QE — as a regime break that complicates model calibration).

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】
- A euro rates desk tracks **excess liquidity levels** the way a US desk tracks reserves-plus-ON-RRP: as QT drains it, desks watch for the corridor-position ratio in ③ to start rising off its near-zero floor, since that is the earliest tradeable signal that funding conditions are normalizing away from the ultra-abundant regime of 2015–2022.
- **GC-€str richening/cheapening is a standard collateral-scarcity trade**: desks track net EGB and supranational supply against the size of the Eurosystem's QE portfolio, since periods of QE-driven collateral scarcity (falling net supply relative to reserve creation) reliably richen GC repo versus €str, while QT unwinds that richening as net free-float supply of bonds rises.

![Average one-day GC/SC repo volumes by country, and the 30-day moving average GC-€str spread versus net EGB+supra supply](assets/r02/r12_fig4_gc_repo_net_supply.png)

*Figure R12-4. Right: Germany and France one-day GC-€str spreads (bp) plotted against net EGB + supranational supply (RHS, inverted scale) — the co-movement showing GC repo richening as QE reduced net free-float supply after 2014, and cheapening as QT reverses it. Source: BofA Global Research, CME Group — reproduced from the source primer, p.16.*
- **TLTRO repayment schedules and refi/MLF corridor changes are calendar events a desk pre-positions for**: because TLTRO borrowing costs were explicitly linked to the depo rate (as low as depo − 50bp), large voluntary early-repayment waves in a given quarter are a mechanical, forecastable driver of reserve levels independent of QT roll-off, much like TGA swings are for the Fed.
- **Securities lending utilization (against cash or securities collateral) is watched as a real-time scarcity gauge**, particularly around quarter-end and year-end turns, analogous to how SRF usage functions as a reserve-scarcity canary in the US system (R01, ⑤).

---

## ⑥ China Market Comparison

- **PBOC's corridor maps reasonably well onto the ECB's, with one important naming trap.** The PBOC's **7-day reverse repo (OMO) rate** functions like the ECB's refi rate as the primary steering rate; the **Standing Lending Facility (SLF)** functions like the ECB's **MLF** as the overnight ceiling backstop. But note carefully: the ECB's "MLF" (Marginal Lending Facility, an overnight ceiling rate) and the PBOC's "MLF" (Medium-term Lending Facility, a 1-year-ish term liquidity tool used to inject collateralized funding to banks, historically an anchor for LPR) are **completely different instruments that happen to share an acronym** — this is a genuine trap for a bilingual analyst moving between the two systems and is called out explicitly in ⑦ below.
- **China has no capital-key/TARGET2-style multi-issuer balance sheet architecture, because the PBOC is a unified sovereign central bank.** The Eurosystem's NCB-level balance sheet fragmentation, capital-key allocation rules, and TARGET2 claims/liabilities exist only because the euro area is a monetary union of nominally separate national central banks; the PBOC has no equivalent internal fragmentation, and RRR (reserve requirement ratio) cuts or MLF/PSL injections apply uniformly (or regionally, via differentiated RRR) without any cross-"NCB" claims accounting.
- **The ECB's 2024 shift to a demand-driven floor system has a loose parallel in the PBOC's own multi-year effort to make the 7-day OMO rate the "anchor" policy rate** (as opposed to a broader basket of MLF/RRR-driven quantity tools), but the PBOC has not run anything resembling QE/QT — it has never held a large outright bond portfolio comparable to APP/PEPP, so there is no PBOC analogue to "QE portfolio share of assets" as a balance-sheet metric, and correspondingly no PBOC bond-lending-against-collateral facility comparable to the Eurosystem's securities-lending programme for QE-scarcity relief.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| MLF (ECB) vs. MLF (PBOC) | ECB's MLF = Marginal Lending Facility, an overnight collateralized standing facility that forms the corridor's *ceiling*; PBOC's MLF = Medium-term Lending Facility, a ~1-year term liquidity/collateral tool historically linked to LPR setting — same acronym, unrelated instruments |
| APP vs. PEPP | APP is the "regular," rules-bound QE programme (strict capital-key adherence, 33% issue/issuer limit, 1–30y maturity); PEPP was the Covid-era programme with materially more flexibility (looser capital-key deviation, Greek debt eligible, shorter minimum maturities) |
| Refi rate vs. MLF rate | Refi is the *de-facto* ceiling for most front-end market rates because MRO volumes have historically dwarfed MLF volumes; MLF is the *theoretical* ceiling but is rarely binding since banks rarely need genuinely urgent overnight liquidity at a punitive rate |
| Reserves (current account) vs. deposit facility | Both are bank deposits at the Eurosystem and both count toward "excess reserves," but only the deposit facility earns the depo rate — the current account (beyond the 0%-remunerated minimum requirement) also earns 0%, so remuneration-driven reallocation between the two accounts is a real, observable phenomenon |
| GC repo vs. SC repo | GC collateral is a substitutable basket (driven by cash demand, richens with QE); SC collateral is a specific, scarce bond (driven by security-specific demand, typically trades below GC) |

---

## ⑧ Discussion Questions

1. The Eurosystem balance sheet shrinks by €50bn in a month purely through APP roll-off, with banknotes and government deposits unchanged. Using the balance-sheet identity in ③, what must happen to reserves, and under what condition (analogous to the Fed's ON RRP buffer in R01) could reserves *not* be the liability that absorbs the drain?
2. Explain why GC repo richened versus €str during the QE era (Exhibit 27 in the primer) but SC repo did not experience the same richening pattern — what is the mechanical difference in how QE affects each?
3. A colleague, familiar only with PBOC terminology, assumes "the ECB's MLF" refers to the same kind of tool as "the PBOC's MLF." Using ⑦, explain precisely why this assumption would lead them to badly mischaracterize which end of the corridor (ceiling vs. steering-rate/term-funding) each MLF actually represents.
4. If the €str-to-corridor-position ratio in ③ starts rising noticeably off its near-zero floor as QT continues, what does that imply about where the euro area sits in the "ample vs. scarce reserves" spectrum (see R01, ④), and what follow-up ECB and market data would you check to confirm it's not just a temporary technical effect?

---

## ⑨ Unit Summary

This unit builds the mechanical vocabulary of Eurosystem plumbing — the capital key, the QE portfolio (APP/PEPP), the lending-operation ladder (MLF/refi/LTRO/TLTRO), reserves and their two remunerated accounts, and the depo–refi–MLF corridor — that anchors how the three key front-end euro rates (€str, Euribor, repo) actually behave. The single most important idea is that, just as in the Fed system covered in R01, the balance-sheet identity dictates that QT-driven asset shrinkage must show up somewhere on the liability side, and in the euro area's case that "somewhere" is overwhelmingly bank reserves, since there is no ON RRP-style buffer to absorb the drain first. The 2024 operational framework review's shift toward a demand-driven floor system is the euro area's live experiment in managing exactly this transition as excess liquidity normalizes down from its 2022 peak.

---

## ⑩ Next Unit Preview

R13 moves from the central bank's balance sheet to the **supply side** it interacts with: the structure, issuance mechanics, and legal/fiscal framework of the Eurozone sovereign debt market itself — the EGBs whose scarcity or abundance was driven, in large part, by the APP/PEPP purchases and reinvestment decisions covered in this unit.
