# R22. Bond Market Seasonality Explained

**Module**: R06 Technicals ｜ **Est. Time**: 45 min ｜ **Source**: BofA Global Research (Paul Ciana, CMT; Katie Craig; Ronald Man; et al.), *"Global Rates and FX Primer: Bond market seasonality explained"*, Primer, 6 June 2022 ｜ **Source File**: sources/BofA 全球利率手册（报告）/Technicals/BofA Bond market seasonality explained.pdf

---

## ① Learning Objectives

- Explain BofA's methodology for measuring seasonality (20-year monthly "up ratio" study across yields, curves, swap spreads, and cross-asset markets) and what an "up ratio" of 70%+/30%- signifies statistically.
- Name the strongest documented seasonal patterns in US, EU, UK, Canadian, Australian, and Japanese rates markets, and the supply/demand or flow-based mechanism BofA attributes to each.
- Distinguish patterns the primer attributes to issuance/supply seasonality from those attributed to fund-flow, positioning, or fiscal-year-driven demand seasonality.
- Read a monthly "up ratio" table (Exhibit-style, green/red shaded) and correctly state what the shading threshold means and does not mean (a tendency, not a certainty).
- Critically evaluate whether a given seasonal pattern reflects a genuine, persistent risk premium/flow mechanism versus a data-mined coincidence, and connect Chinese bond market calendar effects to the same evaluative framework.

---

## ② Key Concepts

【Primer Core Content】

**Methodology: the "up ratio" study.** BofA reviewed the monthly net change in global bond yields, swap spreads, curve slopes, and select cross-asset markets (equities, commodities, FX) over the trailing 20 years (through 2021) across US, German (proxy for EU), UK, Canadian, Australian, and Japanese government bond markets. For each calendar month, they computed the **"up ratio"**: the percentage of years in that 20-year sample in which the series rose during that specific month. A cell is shaded **green** when the up ratio is ≥70% (a strong, consistent tendency to rise) and **red** when it is ≤30% (a strong, consistent tendency to fall); values in between are treated as low-conviction/no strong seasonal bias. This is explicitly a **descriptive historical tendency**, not a guaranteed forward-looking law — the primer repeatedly ties each pattern back to a plausible structural driver (issuance calendars, fiscal year-ends, fund-flow cycles, regulatory reporting dates) rather than presenting it as an unexplained statistical curiosity, which is what separates it from pure data-mined seasonality.

**US rates seasonality.** The two strongest, most robust US patterns are a **summer rally** (yields tend to decline through the summer months, most reliably in July and August) and an **October sell-off**, with the curve **flattening most notably in November**. BofA attributes the summer rally/fall sell-off pair to **fund flow de-risking**: EPFR data on intermediate/long-tenor government bond funds shows October as the most consistent month for outflows and July showing inflows roughly 70% of the time, consistent with investors de-risking ahead of summer holidays and re-risking into the autumn. The November curve-flattening is attributed to a **supply/demand tug-of-war**: average net Treasury issuance is highest in November and concentrated in the front end (a flattening force from the supply side), while bank demand for the front end is *also* seasonally strongest in November (positive bank buying 83% of the time on average since 2010) — a demand-side force that should, in isolation, push the *other* way, meaning the observed flattening is a genuinely net effect of both forces rather than a simple one-directional story. Treasury **issuance itself** has a highly reliable seasonal pattern, rising 100% of the time (in the 20-year sample) in February, March, August, and November — though the primer stresses this issuance seasonality does *not* line up cleanly with the rate-direction seasonality (e.g. August sees a rate rally *despite* heavy issuance), underscoring that supply alone is a weak predictor of yield direction without a matching demand-side story.

![US average net issuance by month and percentage of months with positive bank buying](assets/r06/r22_fig1_us_issuance_bank_buying.png)

*Figure R22-1. Left: average net issuance of coupons and bills by month since 2000, showing November (alongside March) as the heaviest supply month. Right: average bank buying and the % of months with positive bank buying by month since 2010 — November sees the largest average bank buying, the demand-side force pushing against the supply-driven flattening bias. Source: BofA Global Research, Bloomberg — reproduced from the source primer, p.3.*

The **summer rate rally and fall sell-off** are attributed to fixed-income fund-flow seasonality rather than issuance: EPFR monthly flow data for intermediate/longer-tenor government bond funds show October as the most consistent month for outflows, while July sees inflows roughly 70% of the time — consistent with investors de-risking ahead of summer holidays and re-risking into the autumn.

![Frequency of inflows and outflows from intermediate and longer-tenor government funds by month](assets/r06/r22_fig2_fund_flows_seasonality.png)

*Figure R22-2. Frequency of inflows vs. outflows for intermediate/longer-tenor government bond funds since 2007 (bottom panel) — February, May, and July typically see inflows while March and October see outflows, the fund-flow mechanism BofA attributes to the US summer rally/October sell-off pattern. Source: BofA Global Research, Bloomberg — reproduced from the source primer, p.4.*

**EU (Eurozone) rates seasonality.** The strongest EU patterns cluster around **January–February** (heavy issuance/syndication season, met by offsetting real-money demand, so *outright* yields show weak seasonality even though the **10s30s curve tends to steepen** because syndication activity concentrates in the long end) and the **summer months** (lower rates, tighter spreads), attributed to reduced volatility/fewer risk events encouraging carry trades plus reduced summer liquidity amplifying the residual effect of ECB QE purchases on the curve. A separate, distinct microstructure pattern: **German one-day general collateral (GC) repo consistently richens versus OIS at each quarter-end** (March, June, September, December), most acutely at year-end, because Euro-area banks scale back balance-sheet-intensive activity (including repo) ahead of regulatory reporting dates — G-SII scores, the leverage ratio, and Single Resolution Fund contributions are all computed off quarter-end/year-end snapshots, so banks have a strong incentive to shrink measured exposure right at the reporting date, which mechanically raises the cost of borrowing German collateral from them.

![Distribution of Euro government bond supply and redemptions, and change in average monthly Germany one-day GC volume](assets/r06/r22_fig3_eu_supply_gc_richening.png)

*Figure R22-3. Left: distribution of Euro government bond gross supply and redemptions by month — supply concentrates early in the year (Jan–Feb syndication season) with a large redemption spike in April. Right: the average change in Germany one-day GC repo volume by month — banks scale back repo activity most sharply in December, the mechanical driver of the quarter-end/year-end GC-vs-OIS richening. Source: BofA Global Research, Bloomberg — reproduced from the source primer, p.7.*

**UK (Gilt) seasonality.** Two documented drivers: **overseas investor demand for short-dated Gilts is seasonally strongest in Q4**, partly because GBP supranational/agency (SSA) issuance — a substitute asset for the same overseas buyer base — is seasonally weakest in Q4 (having peaked in Q1), pushing that recurring demand into Gilts instead; and **Gilt yields tend to decline in July and August**, attributed to a seasonal slowdown in Gilt issuance in late summer continuing into year-end, with the 5-year sector the standout outperformer on the curve during this window (2s5s flattens, 5s10s steepens).

**Canada (CAD) rates seasonality.** CAD rates are described as significantly influenced by the US rates cycle and by commodity prices, but two idiosyncratic patterns stand out: yields tend to **decline (curve flattens) in May and August**, and **rise in October** — broadly tracking the equivalent US patterns — while **foreign investor buying of Canadian debt is strongest in May** (aligning with the May rally and a flatter 5s10s curve) despite foreign investors also increasing holdings in October (a month when Canadian yields nonetheless still rise, illustrating that flow direction and yield direction don't always align once other forces dominate).

**Australia (AUD/ACGB) seasonality.** May stands out as the strongest AUD duration month: the **2s5s curve flattens 70–75% of the time** in May, driven by both a step-down in ACGB (Australian government bond) net supply once the fiscal year's funding program is largely complete by the May Budget, and seasonally strong offshore (particularly Japanese) demand for AUD duration. **Kangaroo bond issuance is heavy in Q1 and eases through Q2**, consistent with 3-year/10-year swap spread moves (spreads tighten in March, then widen ~65% of the time in May as issuance eases). **AOFM (Australian Office of Financial Management) government deposit run-down is largest in January and July**, injecting system liquidity as government spending ramps at the start of the new fiscal year (July) and following the mid-year Budget update (December/January) — a genuinely fiscal-calendar-driven liquidity seasonality distinct from monetary-policy-driven liquidity cycles.

**Japan (JGB) seasonality — the single strongest pattern in the whole primer.** The JGB curve reliably **bull-flattens into Japan's March fiscal year-end** (5y30y and 10y30y spreads narrowed in 8 of the prior 10 years in March), which BofA attributes to Japanese **life insurers accelerating purchases of superlong JGBs** ahead of fiscal year-end to narrow asset-liability duration gaps (an incentive sharpened by the pending Insurance Capital Standard) while spending down cash balances before the fiscal close; meanwhile shorter-tenor sectors see relative selling from banks managing fiscal-year-end results, producing the flattening as a genuine two-sided (front-end selling, back-end buying) phenomenon rather than a one-sided move. This reverses into **April**, when JSDA (Japan Securities Dealers Association) trading data show net selling across superlong, long, and intermediate JGB sectors as the new fiscal year begins and investors reallocate into foreign bonds/equities.

![Life and non-life insurers' net superlong JGB investment, and net superlong JGB investment capture in JSDA report](assets/r06/r22_fig4_jgb_superlong_investment.png)

*Figure R22-4. Left: life and non-life insurers' average net superlong JGB investment by month (2017–2021 average) — purchases build steadily through January–March. Right: the JSDA-reported net superlong investment capture over the same period, showing the sharp April reversal (net selling) as the new fiscal year begins — together the clearest illustration of the "strongest pattern in the whole primer." Source: BofA Global Research, Bloomberg — reproduced from the source primer, p.16.*

**Summary table — strongest documented seasonal patterns by market**

| Market | Strongest month(s) | Direction / pattern | Primary mechanism cited |
|---|---|---|---|
| US | Jul–Aug rally, Oct sell-off, Nov curve flattening | Yields down in summer, up in Oct; curve flattens in Nov | Fund de-risking/re-risking (EPFR flows); Nov supply (front-loaded) vs. seasonal bank front-end demand |
| EU (Germany proxy) | Jan–Feb curve steepening; summer rally; quarter-ends | 10s30s steepens Jan–Feb; yields/spreads richen in summer; GC repo richens vs. OIS at quarter-end | Syndication concentrated in long end; low summer liquidity + residual QE impact; bank balance-sheet window-dressing for regulatory ratios |
| UK | Q4 overseas demand; Jul–Aug rally | Short Gilt demand strongest Q4; yields decline Jul–Aug, 5y outperforms | GBP SSA issuance seasonally weak in Q4 (crowds buyers into Gilts); seasonal Gilt issuance slowdown into year-end |
| Canada | May, Aug rally; Oct sell-off | Yields decline/curve flattens May & Aug; yields rise Oct | Foreign buying peaks in May; broadly tracks US rates cycle |
| Australia | May flattening; Aug rally | 2s5s flattens 70–75% of the time in May; yields fall across curve in Aug | ACGB supply eases post-Budget; offshore (Japanese) demand for AUD duration; risk-sentiment-driven Aug rally |
| Japan | March bull-flattening; April reversal | Curve bull-flattens into fiscal year-end; reverses (bear-steepens/sells off) in April | Lifers front-load superlong buying ahead of FYE; new-fiscal-year reallocation away from JGBs in April |

---

## ③ Formulas & Mechanics

【Primer Core Content】

This primer presents seasonality as an empirical **return/change statistics study**, not a closed-form model — there is no formula to "derive" seasonality from first principles, and this unit will not manufacture one. The one genuine piece of quantitative methodology worth making explicit is the **up ratio** itself, which is simply an empirical relative frequency:

$$
\text{Up Ratio}_m = \frac{1}{N}\sum_{y=1}^{N} \mathbb{1}\big[\Delta X_{m,y} > 0\big]
$$

where $m$ indexes the calendar month (Jan–Dec), $y$ indexes each of the $N=20$ sample years, $\Delta X_{m,y}$ is the net change in the series of interest (yield, spread, curve slope, or cross-asset price) during month $m$ of year $y$, and $\mathbb{1}[\cdot]$ is an indicator function equal to 1 if the month's net change was positive and 0 otherwise. A month is shaded green in the primer's exhibits if $\text{Up Ratio}_m \ge 0.70$ and red if $\text{Up Ratio}_m \le 0.30$.

Two statistical caveats worth noting even though the primer itself does not run formal significance tests: with $N=20$ independent yearly observations, a 70% up-ratio is roughly what you'd need to reject a null of a 50/50 coin-flip at conventional confidence levels using a simple binomial test — so the primer's green/red threshold is a reasonable (if informal) proxy for "this looks statistically unusual," not merely an arbitrary round number. Second, because the study tests up ratios across ~10-12 months × many markets × many series (yields, curves, swap spreads, cross-asset), the number of comparisons is large enough that some fraction of "significant-looking" green/red cells would be expected to appear by chance alone (a multiple-comparisons/data-mining concern) — which is exactly why the primer's practice of pairing every statistical pattern with a plausible structural explanation (issuance calendar, fiscal year-end, fund-flow data) is methodologically important: patterns with an identifiable mechanism are far more likely to persist out-of-sample than ones that are merely statistically noticeable.

| Symbol | Meaning |
|---|---|
| $m$ | Calendar month index (Jan–Dec) |
| $y$ | Sample year index, $y = 1, \dots, N$ |
| $N$ | Number of years in the sample (20, through 2021) |
| $\Delta X_{m,y}$ | Net change in the series of interest during month $m$ of year $y$ |
| $\text{Up Ratio}_m$ | Fraction of sample years in which month $m$'s net change was positive |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- **The genuine risk-premium vs. data-mining debate applies directly here.** Academic finance has documented calendar anomalies across many asset classes (the equity "January effect," "sell in May," turn-of-month effects) and the persistent debate is whether they represent compensation for a genuine, recurring risk (e.g. year-end liquidity risk, tax-related selling pressure) or are simply artifacts of testing enough calendar splits that some will look significant by chance. BofA's approach — always pairing a statistical pattern with a specific, verifiable flow/issuance/fiscal-calendar mechanism (EPFR fund flows, Treasury auction calendars, JSDA investor-type data, AOFM issuance schedules) — is the methodologically stronger version of a seasonality claim, because a mechanism gives the pattern a reason to persist even as the specific years in the sample change.
- **Seasonality is a second-order overlay, not a primary forecasting tool**, precisely because it competes with (and is often overwhelmed by) macro and monetary-policy news flow in any given year — the primer itself flags several cases where the *directional* seasonality (e.g. Canadian yields falling in October despite strong foreign buying that month) doesn't line up cleanly with the *flow* seasonality, which is an implicit admission that these are probabilistic tendencies superimposed on a much larger and noisier data-generating process.
- **This unit connects directly to R21's technical toolkit**: several of the strongest patterns here (the US November curve flattening, the JGB March bull-flattening) are the kind of pattern a technician would corroborate using the trend-line, moving-average, and momentum tools from R21 — seasonality tells you *when* a move is more likely, while R21's tools help confirm *whether* it is actually underway in real time.
- **Quarter-end repo richening (the German GC-vs-OIS pattern) is a specific instance of a much broader "regulatory calendar" effect** on funding markets that recurs across jurisdictions wherever balance-sheet metrics are measured at fixed reporting dates — the same underlying mechanism (banks temporarily shrinking measured exposure) shows up in the US repo market around quarter-ends (the SOFR spikes discussed in R01/R02) and, as discussed in ⑥ below, around Chinese regulatory reporting dates as well.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- Rates desks treat documented seasonality as a **probabilistic tilt to size around a fundamental view**, not a standalone trade — e.g., a desk already inclined to fade a rates sell-off might size the trade slightly larger heading into a historically strong seasonal window (like the US summer rally), and trim or hold off heading into a historically weak one (like October), but would not initiate a trade purely on the calendar.
- **Quarter-end/turn-of-month repo effects (the German GC-vs-OIS pattern, and its analogues elsewhere) are actively traded on a much shorter, higher-conviction horizon** than the monthly directional patterns — because the mechanism (regulatory balance-sheet reporting) is calendar-certain rather than merely statistically likely, repo/funding desks position for these turns with far more confidence than a directional rates desk would position for, say, the November curve-flattening tendency.
- A well-known pitfall is **conflating issuance seasonality with yield-direction seasonality** — the primer explicitly shows multiple cases (US August, Canadian May/August) where heavy, seasonally-predictable issuance coincides with a seasonal *rally*, not a sell-off, because demand-side seasonality (fund flows, foreign buying, fiscal year-end positioning) is doing more work than the supply calendar. A desk that assumes "more supply = higher yields" without checking the demand-side seasonal data risks being wrong-footed exactly at the moments this primer highlights.
- Because these patterns are calculated over a ~20-year sample, desks that use them should periodically ask whether the **underlying mechanism still applies** — e.g., the primer itself flags that EU summer-liquidity effects tied to ECB QE "may weaken" as central banks normalize policy and exit QE, which is precisely the kind of structural-break risk that makes blindly extrapolating historical seasonality dangerous.

---

## ⑥ China Market Comparison

- **China's most direct analogue to the German quarter-end GC-vs-OIS richening is the quarter-end/year-end repo tightening driven by bank regulatory reporting** — Chinese banks manage loan-to-deposit ratios, MPA (Macro Prudential Assessment) broad credit metrics, and capital adequacy snapshots around quarter-end (especially year-end), producing a well-documented richening in DR/R repo rates and short-end funding stress around these dates, mechanically parallel to the German pattern even though the specific regulatory metrics differ (MPA/LDR vs. G-SII score/leverage ratio/Single Resolution Fund).
- **Chinese New Year is a China-specific liquidity seasonality with no direct developed-market equivalent in this primer**, because it follows the lunar rather than Gregorian calendar: PBOC typically front-loads large reverse repo and MLF injections in the days ahead of the holiday to meet a seasonal cash-hoarding demand spike, and CGB yields/repo rates often show a distinctive pre-holiday richening followed by a post-holiday reversal — a genuinely useful reminder that applying BofA's fixed-month methodology naively to China (e.g. testing "February" as a fixed calendar month) would blur a pattern that actually moves with the lunar calendar year to year.
- **The "开门红" (new-year "red start") credit and bond-investment season is a loose analogue to the primer's November US-bank-buying seasonality** — Chinese banks and other institutions front-load loan origination and bond investment activity in January (and into Q1) to hit early-year volume targets set by internal planning cycles, which is a similarly calendar-driven (rather than information-driven) flow pattern, though the Chinese version is driven by annual institutional planning cycles rather than the fiscal year-end effects that drive the JGB and Eurozone quarter-end patterns.
- **The March JGB bull-flattening mechanism (life insurers buying superlong duration ahead of fiscal year-end to manage asset-liability duration gaps) has a genuine, if less pronounced, Chinese parallel** in the way Chinese life insurers and pension-adjacent institutional accounts periodically concentrate ultra-long CGB (30Y/50Y) purchases around specific reporting or liability-matching windows — though China's insurance sector duration-gap-driven demand is generally considered less seasonally concentrated and less publicly documented via investor-type flow data than Japan's JSDA reporting, which is one reason Chinese analysts often look to the more mature JGB seasonality literature (like this primer) as a template for what more granular Chinese flow data might eventually reveal.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| Up ratio vs. average return | The up ratio measures the *frequency* of positive months (a 70% up ratio means 14 of 20 years were positive) and says nothing about *magnitude*; a month could have a high up ratio with small typical moves, or a low up ratio with a few large offsetting moves — the primer's green/red shading is a frequency signal, not a magnitude signal |
| Issuance seasonality vs. yield-direction seasonality | Issuance seasonality describes *when* governments sell debt (often highly predictable, e.g. US Feb/Mar/Aug/Nov); yield-direction seasonality describes what yields actually *do* that month — the primer repeatedly shows these can diverge because demand-side seasonality (flows, fiscal year-end positioning) often dominates the supply calendar |
| Quarter-end repo richening vs. monthly rate seasonality | Quarter-end repo effects (German GC vs. OIS, Chinese DR/R funding stress) are driven by *fixed regulatory reporting dates* and are close to calendar-certain; monthly rate-direction seasonality (e.g. US Nov flattening) is a *statistical tendency* over a 20-year sample and carries meaningfully more uncertainty |
| Fiscal year-end effect (Japan, March) vs. calendar year-end effect (US, EU) | Japan's fiscal year ends in March, so JGB seasonality peaks around March/April; most Western sovereign and regulatory reporting follows the *calendar* year, so their strongest year-end effects cluster around December/January — conflating the two produces the wrong month when applying seasonality frameworks across jurisdictions |
| Data-mined pattern vs. mechanism-backed pattern | A data-mined pattern is a statistically unusual calendar effect with no identified cause and a real risk of being a testing artifact; a mechanism-backed pattern (like all six markets' findings in this primer) is paired with a specific, checkable driver (fund flow data, issuance calendars, investor-type flow reports) that gives a structural reason to expect the pattern to persist |

---

## ⑧ Discussion Questions

1. The primer shows that US Treasury issuance rises 100% of the time (in-sample) in August, yet US yields have historically rallied in August. Using the distinction between issuance seasonality and yield-direction seasonality from ⑦, explain what demand-side mechanism would need to be true for this combination to make sense, and how you would verify it with actual flow data.
2. Using the up-ratio formula in ③, suppose a market shows a 65% up ratio in March over a 20-year sample. Is this "green," "red," or neither by BofA's own threshold, and what statistical caveat (from ③'s discussion of multiple comparisons) should make you cautious about treating even a 70%+ reading as certain going forward?
3. Compare the mechanism behind the JGB March bull-flattening (life insurer fiscal-year-end duration buying) to the mechanism behind the German quarter-end GC-vs-OIS richening (bank regulatory balance-sheet management). Both are "fiscal/regulatory calendar" effects — what makes one a curve-shape effect and the other a repo-spread effect?
4. A Chinese trader wants to test whether a "Chinese New Year effect" exists in CGB repo rates using BofA's up-ratio methodology from this primer. What is the one methodological adjustment they must make before applying the framework directly, and why would skipping it produce a misleading result?

---

## ⑨ Unit Summary

The single most important idea in this unit is that bond market seasonality, done well, is not calendar numerology — every strong pattern BofA documents (the US summer rally/October sell-off, the November US curve flattening, the EU quarter-end repo richening, the JGB March bull-flattening) is paired with an identifiable, checkable structural mechanism: fund-flow cycles, issuance calendars, regulatory reporting dates, or fiscal year-ends. That mechanism-first discipline is what separates a genuine, tradeable seasonal tilt from a data-mined coincidence, and it is exactly the lens a Chinese fixed-income analyst should apply when evaluating candidate domestic seasonal patterns — quarter-end funding stress, the lunar-calendar-driven Chinese New Year effect, and the January "开门红" credit season all have plausible mechanisms of their own, but (unlike the JGB and Eurozone patterns here) are generally less rigorously documented with the kind of investor-type flow data BofA uses, which is itself a useful research gap to flag.

---

## ⑩ Next Unit Preview

This concludes the BofA Global Rates Primer Library track (Part B). Readers who want to go deeper on any individual primer covered across these units — including the full ~34-topic technical analysis primer condensed in R21, or the complete regional detail and appendix tables underlying this unit's seasonality findings — can use the "Open source PDF" link provided throughout each unit to access the original BofA Global Research documents in full.
