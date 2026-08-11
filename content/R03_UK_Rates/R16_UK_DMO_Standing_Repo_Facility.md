# R16. A Primer on the UK DMO Standing Repo Facility

**Module**: R03 UK Rates ｜ **Est. Time**: 25 min ｜ **Source**: BofA Global Research (Agne Stengeryte; Mark Capleton; Ralf Preusser, CFA et al.), *"A primer on the UK DMO Standing Repo Facility"*, European Rates Viewpoint, 20 September 2023 ｜ **Source File**: sources/BofA 全球利率手册（报告）/UK Rates/BofA A primer on the UK DMO Standing Repo Facility.pdf

---

## ① Learning Objectives

- Explain why Gilt market liquidity — especially at the short end — became a structural concern from the early 2000s onward, and identify the supply/demand factors the primer cites.
- Describe the mechanics of the DMO's Standing Repo Facility (SRF): who can use it, what it costs, and how it prevents Gilt delivery failures.
- Trace the evolution of the SRF's pricing regime from a fixed multiple of Bank Rate (2000–2008) to today's fixed 75bp "corridor" below Bank Rate.
- Understand how the Bank of England's Asset Purchase Facility (APF) quietly supplies the collateral that makes SRF lending possible, and why headline SRF usage data understates the facility's true footprint.
- Map the SRF onto its closest PBOC and US Fed analogues, and correctly identify where the analogy breaks down.

---

## ② Key Concepts

【Primer Core Content】

**Why short-dated Gilt liquidity became scarce.** The primer opens with a market-structure puzzle: turnover in 0–3-year Gilts, tracked by the DMO's Gilt-Edged Market Makers (GEMMs) turnover data, has fallen steadily as a share of total Gilt turnover since the early 2000s. Several forces converged on the short end simultaneously — the DMO has historically issued relatively little sub-3-year paper; the Bank of England's own quantitative easing (QE) purchases concentrated heavily in sub-7-year Gilts, further shrinking the free float available to private investors; and overseas buyers were unusually heavy purchasers of short-dated Gilts in 2021–2022. The result was persistent **richness of short-dated Gilts relative to Sonia** (the sterling overnight reference rate) — the primer's Gilt z-spread-to-Sonia data shows short Gilts trading meaningfully through Sonia since 2021, a scarcity signal on the cash-bond side rather than something driven by the swap curve.

![Gilt turnover share in 0-3y maturity band and Gilt z-spreads to Sonia by maturity](assets/r03/r16_fig1_gilt_liquidity.png)

*Figure R16-1. Left: aggregate turnover share of 0-3y Gilts has trended down from ~15-20% in the early 2000s to ~5% by 2022-23. Right: short-dated Gilt z-spreads to Sonia have moved from roughly flat in Jan-21 to as much as -50 to -125bp (rich) by Oct-22, moderating only partially by the "Spot" (2023) snapshot — the scarcity signal the primer's opening section is built around. Source: DMO, Bloomberg, BofA Global Research — reproduced from the source primer, p.2.*

**The autumn 2022 Gilt turmoil as a stress test.** During the September–October 2022 Gilt market dislocation (LDI-driven forced selling following the mini-Budget), the scramble for liquid, short-dated collateral intensified sharply. In the repo market this showed up as **Ronia** (the sterling repo overnight index average) trading as much as **40bp through Bank Rate** — repo cash was so scarce relative to demand for Gilt collateral that borrowers were willing to accept deeply sub-Bank-Rate returns just to source specific bonds. On the cash-bill side, 6-month T-bill auctions cleared as much as **80bp through Sonia** in late 2022, evidence of the same dash-for-liquidity showing up in a completely different instrument. By 2023, conditions eased somewhat — short Gilts traded 50–60bp through Sonia versus ~125bp in late 2022 — but the primer stresses that persistent (if reduced) richness signals that scarcity, not swap-side technicals, remains the driver.

![Ronia vs Bank Rate spread and 6m T-bill auction yield vs Sonia during the 2022 Gilt turmoil](assets/r03/r16_fig2_ronia_tbill_turmoil.png)

*Figure R16-2. Left: Ronia (the sterling repo O/N index) traded as much as 40bp through Bank Rate during the autumn 2022 turmoil (orange spread series, RHS). Right: 6-month T-bill auctions cleared as much as 80bp through Sonia in the same window — two independent instruments showing the same "dash for liquidity." Source: Bloomberg, BofA Global Research — reproduced from the source primer, p.2.*

**What the SRF actually is.** The DMO's **Standing Repo Facility (SRF)** is an automatic, non-discretionary lending mechanism: any eligible GEMM that needs a specific Gilt to cover a delivery obligation (avoid a settlement fail) can request it from the DMO at any time, and the DMO will supply it — **temporarily creating the Gilt out of the National Loans Fund if necessary** — subject to a penal price and the facility's terms and conditions (T&Cs). Mechanically, the transaction is a **back-to-back, cash-neutral reverse repo**: the DMO delivers the requested Gilt to the GEMM under a repo priced at the SRF rate, while simultaneously taking in cash collateral under an overnight GC (general collateral) repo priced at the prevailing **Bank Rate**. The net effect is that a GEMM pays the SRF rate to borrow a specific bond it cannot otherwise source, while the DMO earns Bank Rate on the cash leg — the spread between the two (currently 75bp) is the facility's built-in penalty pricing, designed to make the SRF a last-resort backstop rather than a routine funding source.

Key current T&Cs (as of 3 August 2023, per the primer's summary table):

| Term | Detail |
|---|---|
| Eligible Gilts | Any conventional or index-linked Gilt, excluding principal/coupon STRIPS |
| Eligible counterparties | Any GEMM with signed legal documentation with the DMO |
| Repo maturity | One day at a time, rollable; DMO does not expect to accommodate a continuous roll beyond ~2 weeks |
| SRF rate | 4.5% (vs. Bank Rate of 5.25% — a 75bp spread) |
| Cash leg | Overnight, back-to-back, cash-neutral GC reverse repo at Bank Rate |
| Haircut | 5%, confirmed at point of trade |
| Source of Gilts | DMO may create the Gilt temporarily from the National Loans Fund, or borrow it from the BoE's APF |
| Minimum size | £5mn nominal; DMO reserves discretion to limit calls |
| Timing | Requests accepted 12:30pm (T-1) to 11:30am (settlement day, London time) |

**The SRF pricing regime has changed several times.** From the facility's launch in June 2000 until April 2008, the SRF rate was set at **one-tenth of Bank Rate**, which — with Bank Rate as high as 6% — produced a wide, rate-dependent corridor (315bp to 540bp). From April 2008 the DMO switched to a **fixed 300bp discount to Bank Rate**, with a floor added in November 2008 so Gilts would never be lent below 0.25% — a change that, as Bank Rate collapsed toward zero in the financial crisis, mechanically compressed the corridor from 300bp to just 40bp by March 2009. From March 2009 onward the DMO has kept the SRF rate under discretionary review, and the corridor narrowed further to as little as **25bp in 2016–17 and 2020–21** (i.e., near-zero-rate periods when a fixed-bp spread naturally becomes a small proportion of a very low base rate). Following the May 2022 Bank Rate hike to 1%, the DMO widened the floor-based corridor back out to **75bp**, and as of the primer's August 2023 update has signalled its intent to hold that 75bp differential under ongoing review — it explicitly reserves the right to revise it at any time given prevailing rates, market conditions, or market practice.

![SRF floor rate vs BoE Bank Rate, and the SRF-Bank Rate spread since 2000](assets/r03/r16_fig3_srf_corridor_history.png)

*Figure R16-3. Left: SRF floor rate has tracked Bank Rate loosely since 2000, with the corridor visibly narrowing after 2008. Right: the SRF-Bank Rate spread collapsed from ~500-540bp (2000-2008, the one-tenth-of-Bank-Rate regime) to as little as 25-40bp during the low-rate 2009-2021 period, before widening back out to today's 75bp once Bank Rate rose in 2022 — the three pricing regimes from ③(1) made visible. Source: DMO, Bloomberg, BofA Global Research — reproduced from the source primer, p.5.*

**The APF connection — and why headline SRF usage data is misleading.** Since August 2009, the Bank of England has made Gilts purchased for monetary-policy purposes via its **Asset Purchase Facility (APF)** available for on-lending to the market through the DMO's ordinary repo operations, on the same legal terms as any other DMO repo. The amount of any given stock the BoE will lend out is **at least 10% of APF holdings of that stock**, rising further where APF ownership exceeds 50% of the free float — a rule designed to prevent QE-driven bond scarcity from choking off secondary-market liquidity entirely. Crucially, the BoE also makes APF-held Gilts available specifically for use *within* the DMO's SRF. Because SRF lending activity is, per the primer, "almost exclusively" sourced from BoE/APF holdings rather than freshly created National Loans Fund stock, it does not show up in the DMO's own published SRF usage statistics — creating a **misleading impression that the SRF is seldom used**, when in fact BoE data on daily average Gilts lent to the DMO (published quarterly, second Wednesday after quarter-end) shows meaningful and persistent activity, e.g., averaging roughly £12bn in Q4 2022 before falling to £3.1bn (Q1 2023) and £1.7bn (Q2 2023) as post-turmoil scarcity eased.

![DMO SRF/Special Repo Facility quarterly usage vs BoE APF daily average Gilts lent to the DMO](assets/r03/r16_fig4_srf_apf_usage.png)

*Figure R16-4. Left: DMO's own published SRF/Special Repo usage data shows large spikes only around 2008-09 and 2017, looking "seldom used" most quarters. Right: the BoE's separately-published APF-lending series shows persistent, materially larger activity throughout 2018-2023 (peaking near £12-13bn/day in 2021-22) — exactly the discrepancy the primer's "misleading impression" warning is about. Source: DMO, Bank of England, BofA Global Research — reproduced from the source primer, p.6.*

**BoE and government Gilt ownership.** The primer's snapshot tables (face-value and market-value terms) break down every Gilt line by total outstanding, BoE holdings (legacy plus QE), government/DMO-repo holdings, resulting free float, and BoE ownership as a percentage of that free float. As of the snapshot date, aggregate BoE holdings across all Gilts were **£652.8bn face value** against total outstanding of **£1,776.0bn**, with BoE ownership concentrated much more heavily (and closer to a de facto 70% ownership ceiling per stock) in specific "scarce" issues than the ~40% average across the whole curve would suggest — the 70%-of-free-float threshold column in the exhibit is exactly the trigger level at which the enhanced 50%+-of-holdings on-lending rule kicks in.

---

## ③ Formulas & Mechanics

【Primer Core Content】

This is an institutional/mechanics primer rather than a formula-derivation one, but the SRF's pricing and collateral logic can be expressed precisely as a set of identities and a worked historical example.

**(1) The SRF spread identity.** At any point in time the SRF rate is defined relative to Bank Rate by a DMO-set spread $s$:
$$
r_{\text{SRF}} = r_{\text{Bank}} - s
$$
Historically $s$ has taken three distinct regimes:
$$
s =
\begin{cases}
0.9 \times r_{\text{Bank}} & \text{June 2000–April 2008 (one-tenth of Bank Rate lending rate, i.e. } r_{\text{SRF}}=0.1\,r_{\text{Bank}}\text{)} \\
300\text{bp}, \text{ floored so } r_{\text{SRF}} \ge 0.25\% & \text{April 2008–2009} \\
\text{discretionary, currently } 75\text{bp} & \text{2009–present}
\end{cases}
$$

**(2) Worked example — the current corridor.** As of 3 August 2023: Bank Rate = 5.25%, SRF rate = 4.50%, so $s = 75\text{bp}$ exactly as the DMO has signalled. The back-to-back trade structure means a GEMM borrowing a specific Gilt via SRF simultaneously repos cash out at Bank Rate — so the GEMM's **net cost of accessing a scarce bond is the 75bp spread itself**, not the full Bank Rate, since the cash leg nets out. This is the "penal but bounded" pricing design: expensive enough to discourage routine use, but capped so that no GEMM is ever unable to source a bond at *some* knowable price.

**(3) The 70%-of-free-float / 50%-of-holdings on-lending trigger.** Denote BoE holdings of a given stock as $H$, total outstanding as $O$, and government (DMO repo) holdings as $G$. Free float is \$F = O - G\$. The APF's minimum on-lending commitment $L$ is:
$$
L = \max\left(0.10 \times H,\; \text{additional amount if } \frac{H}{F} > 0.50\right)
$$
i.e., a flat 10%-of-holdings floor, stepping up further once BoE ownership exceeds half the free float — precisely the mechanism that keeps scarce, QE-heavy stocks repo-able even as BoE ownership of them approaches the informal 70%-of-free-float ceiling shown in the primer's holdings exhibits.

| Symbol | Meaning |
|---|---|
| $r_{\text{SRF}}$ | DMO Standing Repo Facility lending rate |
| $r_{\text{Bank}}$ | Bank of England Bank Rate |
| $s$ | SRF-to-Bank-Rate spread ("corridor") |
| $H$ | BoE holdings (legacy + QE) of a given Gilt stock |
| $O$ | Total outstanding of a given Gilt stock |
| $G$ | Government/DMO-repo holdings of that stock |
| $F$ | Free float ($=O-G$) |
| $L$ | APF minimum on-lending commitment for that stock |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- **The SRF is a Gilt-lending backstop, not a cash-funding backstop** — this is the key structural contrast with the US Fed's Standing Repo Facility covered in R01 (Fed Policy Plumbing & Balance Sheet): the Fed's SRF lends *cash* to dealers against Treasury collateral (a ceiling on secured cash-borrowing cost), whereas the DMO's SRF lends *specific bonds* to GEMMs against cash (solving a collateral-scarcity problem, not a cash-scarcity problem). Both are "automatic, penal-priced, last-resort" facilities in spirit, but they sit on opposite sides of the repo transaction.
- **Ronia trading through Bank Rate during the 2022 turmoil is the sterling-market analogue of SOFR spiking around US Treasury settlement dates** (see R01's corridor discussion) — both are cases where a specific-collateral scarcity premium temporarily overwhelms the general-collateral policy rate, and both are read by desks as canary signals of market dysfunction rather than genuine changes in the cost of money.
- **QE-driven collateral scarcity recurring as a live policy design problem** connects directly to the Fed's post-2020 experience with Treasury "specialness" in repo — central banks running large asset-purchase programs consistently have to build explicit securities-lending backstops (APF on-lending here, the Fed's own securities lending program for SOMA holdings in the US) to prevent their own QE from breaking the repo market for the bonds they hold.
- **This unit is a natural companion to a future BoE operating-framework unit** (analogous to R01 for the Fed) — the SRF sits alongside the Bank Rate corridor, the Sterling Monetary Framework's own reserve-facility tools, and APF unwind (QT) mechanics as the sterling-market plumbing that a UK rates desk needs fluently.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- A Gilt repo desk treats a rising DMO SRF spread announcement (or signalled review) as a direct read on how tightly the BoE/DMO expect short-collateral scarcity to persist — a wider corridor is effectively a policy statement that "specialness" in the front end is expected to remain elevated, which feeds directly into GC/specials repo desk pricing and inventory decisions.
- Because SRF usage data alone understates true DMO/APF lending activity (most of it flows through APF-sourced stock and never appears in DMO usage statistics), desks that want an accurate read on Gilt-lending activity must combine the DMO's own usage series with the BoE's quarterly APF-lending disclosure — relying on DMO data alone will make the facility look nearly unused when it is, in practice, actively supporting market functioning.
- Ronia-to-Bank-Rate and T-bill-auction-to-Sonia spreads are both monitored as real-time, market-based scarcity gauges — a desk seeing Ronia print materially through Bank Rate treats it the same way a US repo desk treats SOFR spiking through IORB: an early, high-conviction signal to reduce balance-sheet-intensive short-collateral exposure ahead of a possible squeeze.
- Portfolio managers holding short-dated Gilts use the BoE/DMO holdings-concentration tables (Exhibit 12/13 in the primer) to identify which specific stocks are approaching the 70%-of-free-float or 50%-of-BoE-holdings thresholds, since those stocks are the most likely candidates for genuine repo specialness and outsized richness to Sonia.

---

## ⑥ China Market Comparison

- **The closest PBOC structural analogue is the Standing Lending Facility (SLF)**, but the analogy is partial: the SLF is a *cash*-lending backstop (PBOC lends RMB cash against bond collateral to qualifying institutions at a penal rate above the 7-day OMO rate), functionally closer to the US Fed's SRF than to the DMO's SRF. China has no dedicated, automatic *bond*-lending facility open to all primary dealers on demand in the way the DMO's SRF supplies specific scarce Gilts — the PBOC's own securities-lending activity (债券借入) has historically been used more narrowly and discretionarily (e.g., the 2024 government-bond lending operations conducted alongside outright buying/selling, discussed further in R17) rather than as a standing, rules-based, GEMM-facing facility.
- **China's bond market-maker support mechanism runs through primary dealers (公开市场业务一级交易商) and the interbank repo/lending market more broadly, not through a dedicated backstop facility.** When a specific China Government Bond becomes hard to borrow (e.g., a newly-issued active/on-the-run CGB in high demand for hedging or delivery), the market relies on ordinary bilateral securities lending (债券出借) among primary dealers and custodians rather than an automatic DMO-style facility with published, penal, rules-based pricing — meaning Chinese desks facing a specific-bond squeeze have less institutional certainty about resolving it than a UK GEMM does with guaranteed SRF access.
- **The structural reason for the difference is instructive rather than a gap to be "fixed":** the UK's SRF exists specifically because GEMMs have an affirmative obligation to make continuous two-way markets in every Gilt, so the DMO needs a mechanism to guarantee they can always deliver. China's primary dealer system does not impose an equivalent hard two-way-quoting obligation across the full curve with the same delivery-guarantee backstop, so the market has not needed to build an SRF-equivalent — this is a genuine difference in market-maker obligations, not merely a difference in market development stage.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| DMO SRF vs. US Fed SRF | UK's SRF lends **specific Gilts** to solve collateral scarcity; the Fed's SRF lends **cash** to solve secured-funding scarcity — same acronym, opposite sides of the repo trade |
| SRF rate vs. Bank Rate | Bank Rate is the BoE's policy rate, set by the MPC; the SRF rate is a **DMO-administered spread below Bank Rate**, not an independent policy instrument — it moves only when the DMO revises the corridor |
| DMO SRF usage data vs. BoE APF-lending data | DMO usage statistics capture only Gilts newly created via the National Loans Fund; the far larger flow of APF-sourced SRF lending shows up only in the BoE's separate quarterly disclosure — conflating the two understates true facility usage |
| Ronia vs. Bank Rate | Bank Rate is the BoE's administered policy rate; Ronia is the **market-clearing overnight repo rate**, which can trade meaningfully through Bank Rate during acute collateral scarcity (as in autumn 2022) — the gap is a market stress signal, not a policy setting |
| Free float vs. total outstanding | Total outstanding includes both government/DMO-repo holdings and BoE holdings; free float nets out government holdings only — BoE holdings are then expressed as a percentage *of* that free float, which is why BoE ownership ratios can look higher than a naive holdings/outstanding calculation would suggest |

---

## ⑧ Discussion Questions

1. A GEMM cannot source a specific off-the-run Gilt to cover a settlement obligation. Walk through the two legs of the SRF transaction it would use, and explain why its net cost of borrowing that bond is 75bp rather than the full Bank Rate of 5.25%.
2. The primer notes that DMO SRF usage data alone creates a "misleading impression" that the facility is seldom used. Explain the specific data-reporting reason for this and what additional data series a desk would need to get an accurate picture.
3. Using the pricing-regime history in ③, explain why a fixed 300bp-below-Bank-Rate SRF spread became untenable once Bank Rate approached zero in 2008–09, and why a floor was a necessary fix rather than the DMO simply picking a new fixed spread.
4. A colleague argues that China's PBOC SLF is "basically the same thing" as the UK's DMO SRF. Identify the one structural feature of the SRF that the SLF does not replicate, and explain why that feature exists in the UK market specifically.

---

## ⑨ Unit Summary

The single most important idea in this unit is that the DMO's Standing Repo Facility exists to solve a **collateral scarcity problem, not a cash scarcity problem** — it is the mechanism that lets Gilt-Edged Market Makers honor their two-way-quoting obligations even when a specific bond has become hard to borrow, whether because of thin issuance, heavy BoE/QE ownership, or an acute liquidity scramble like autumn 2022. Its pricing (a discretionary, currently 75bp, spread below Bank Rate) is deliberately penal but bounded, and its true scale is easy to underestimate because most of the Gilts it lends flow quietly through the Bank of England's APF on-lending arrangement rather than the DMO's own headline usage statistics — a reader who only checks the DMO's published numbers will materially underestimate how actively this facility supports Gilt market functioning.

---

## ⑩ Next Unit Preview

The next module (R04, JP Rates) shifts from the Gilt market's collateral-scarcity backstop to the Bank of Japan's own operating framework — its rinban outright purchase operations, fixed-rate yield-curve-control purchases, and securities lending facility.
