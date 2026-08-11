# R05. UST Relative Value Primer

**Module**: R01 US Rates ｜ **Est. Time**: 35 min ｜ **Source**: BofA Global Research (Anna (Caiyi) Zhang; Bruno Braizinha, CFA; Ralph Axel), *"A hitchhikers guide to RV on the Treasury curve"*, 02 May 2022 ｜ **Source File**: sources/BofA 全球利率手册（报告）/US Rates/BofA RV--UST RV Primer_A hitchhikers guide to RV on the UST curve.pdf

---

## ① Learning Objectives

- Distinguish model-independent RV metrics (Z-scores, curve spreads, futures basis) from model-dependent metrics (splines, PCA, macro models, DFM) and explain what each is designed to reveal.
- Compute and interpret a Z-score on a yield series, and explain why Z-scores on yield *changes* are statistically more defensible than Z-scores on yield *levels*.
- Explain how swap spreads, asset swap spreads, Z-spreads, and OAS differ, and why each is appropriate for a different comparison.
- Explain carry-and-rolldown (R+C) analysis and why positive vs. negative R+C positions require different degrees of conviction and holding-period tolerance.
- Map the four modes of yield-curve movement (bull/bear × steepen/flatten) onto stages of the economic cycle, and connect this to how RV signals should be interpreted differently at different cycle stages.

---

## ② Key Concepts

【Primer Core Content】

**RV is about mispricing, not direction.** Relative value (RV) strategies aim not to take an outright directional view but to exploit pricing anomalies — dislocations on the yield curve, or between the curve and other reference curves — that are expected to mean-revert, and RV signals are often most useful precisely in **low-vol, range-bound markets**, though they also help identify when the market is trading ahead of fundamentals even in higher-momentum regimes.

**Model-independent metrics: Z-scores.** The **Z-score** of a yield series measures how many standard deviations the current yield sits from its recent (commonly 3-month) mean: $Z = (y_{\text{current}} - \bar{y}) / \sigma_y$. A Z-score of +2 flags a bond as cheap (only ~2.5% of recent observations were cheaper). The important statistical caveat: **yield *levels* are not close to normally distributed** over a 3-month window, making Z-scores on levels a fairly imprecise fair-value gauge; Z-scores computed on **5-day yield *changes*** are statistically better-behaved and a more defensible RV signal, even though level Z-scores remain the more commonly quoted convention in practice.

![3-month yield-level and 5-day yield-change distributions vs. the normal curve](assets/r01/r05_fig1_zscore_distribution.png)

*Figure R05-1. Left: the 3-month distribution of 10y Treasury yield levels visibly departs from the overlaid Gaussian (blue line) — clustered, skewed, not bell-shaped. Right: the distribution of 5-day yield *changes* tracks the Gaussian far more closely, which is exactly why change-based Z-scores are the statistically better-behaved metric. Source: BofA Global Research, Bloomberg; levels used for illustration only — reproduced from the source primer, p.3.*

**Curve spreads — four distinct measures, four distinct purposes:**

| Metric | Definition | Best used for |
|---|---|---|
| **Matched-maturity swap spread (MMSS)** | Treasury yield minus same-maturity swap rate | Broad sector richness/cheapness vs. swaps; historically driven by corporate hedging flows and negatively-convex-account (MBS servicer) hedging |
| **Asset swap spread (ASW)** | Spread that PVs a package of {cash bond + offsetting swap} to zero at inception (par/par or proceeds convention) | Hedging out rate risk on a specific bond while isolating its credit/liquidity premium |
| **Z-spread** | Constant spread added to the Treasury zero curve that discounts a bond's cash flows to its market price | CUSIP-specific granular RV (more granular than MMSS/ASW, which read broad sectors) |
| **Option-adjusted spread (OAS)** | Z-spread further adjusted for the value of any embedded option (callable bonds, MBS) | Comparing bonds with different redemption structures; OAS = Z-spread − embedded option value |

**Swap spreads went structurally negative after 2008 and stayed there.** Treasury spreads to LIBOR/OIS swaps underwent a **regime shift in late 2008**, flipping 30-year swap spreads negative on a persistent basis — attributed to a long list of interacting factors: central clearing removing counterparty credit risk from swap curves, growing Treasury supply/average maturity, reduced Treasury holdings in global reserve portfolios, tight IG corporate spreads and cross-currency basis, Dodd-Frank-driven balance-sheet costs for financing Treasuries, declining GSE mortgage portfolios (reducing natural pay-fixed demand), and pension/insurance demand to *receive* long-end swaps with no natural long-end payer to offset it. The single factor most credited with explaining the *magnitude and cross-country correlation* of the initial 2008 move, though, was the sudden shift in unsecured interbank funding supply/demand caused by central banks' creation of large excess reserves.

**Treasury futures basis.** The **gross basis** is cash price minus (futures price × conversion factor) — the conversion factor standardizing each deliverable bond to what it would be worth at a 6% yield. Gross basis decomposes into **carry** (from settlement to delivery date) plus **net basis** (the value of the futures seller's embedded delivery option — the right to choose which basket bond to deliver). The richer (lower) the net basis, the more likely a bond is the **cheapest-to-deliver (CTD)**; as rates fall, lower-duration bonds become more likely to be CTD (and vice versa on a selloff), so a curve steepening or flattening move can trigger a **CTD switch** mid-contract-life, with real RV consequences for anyone hedging or trading the basis.

**Micro-switches and TIPS seasonality.** A **micro-switch** is a long/short pair of bonds with a small duration gap (typically <6 months) identified as rich/cheap on several of the metrics above simultaneously — designed to harvest mean reversion to fair value while staying largely uncorrelated to broad curve moves. **TIPS** complicate RV analysis further: principal is inflation-indexed (with a deflation floor more valuable for bonds closer to par, i.e., newer issues), and TIPS carry a genuine **seasonal component** tied to the CPI index construction, concentrated around the Jan/Feb, April, and July new-issuance cycles — in practice this means fitting three separate splines (one per issuance-seasonality type) rather than one, and even then the already-smaller TIPS universe leaves few tradeable pairs per spline, so practitioners often fall back on seasonality-adjusted Z-spread comparisons instead.

**Model-dependent metrics: splines, PCA, macro models, DFM.** A **spline** (parametric, e.g., **Nelson-Siegel** / Nelson-Siegel-Svensson, or non-parametric, e.g., **LOESS**) is a smooth curve fit to observed yields; the history of a bond's residual to the spline, Z-scored, is a cleaner RV signal than a raw yield Z-score because it nets out the broad curve shape. **PCA** on benchmark Treasury yields typically finds the first three components explain ~99% of variance, cleanly interpretable as **level** (PC1), **slope** (PC2), and **curvature/convexity** (PC3) — the third component's orthogonality to level and slope makes **PCA-weighted flies** a natural mean-reversion trade, though such flies are frequently *not* duration-neutral, unlike naive 50/50 flies.

![NSS/LOESS curve fitting and the PCA eigenvector transformation for the US yield curve](assets/r01/r05_fig2_pca_curve_fitting.png)

*Figure R05-2. Left: a parametric NSS curve (orange) and non-parametric LOESS spline (blue) fit to observed market yields (dots) — the two curve-fitting philosophies described above, side by side. Right: the PCA eigenvector table showing the first three components (level/slope/convexity) explaining 90%/98%/99% of cumulative variance — the empirical basis for treating PC1-PC3 as the whole curve's effective degrees of freedom. Source: BofA Global Research, Bloomberg; levels used for illustration only — reproduced from the source primer, p.9.* **Macro-driven models** regress the first two curve PCs on fed-funds and on PCs of growth/inflation/employment variable groups, calibrated over long (7–15 year) windows — but these models systematically break down during periods of significant **non-economic buying** (the Greenspan "conundrum" of 2004–06 driven by foreign central bank buying; QE periods, where the Fed itself is a non-economic buyer; and periods of intense global yield-differential-driven demand), which the primer's own framework addresses by producing both an *unadjusted* (pure US fundamentals) and *adjusted* (incorporating Fed balance-sheet size and global DM rate PC1) fair-value estimate side by side. **Dynamic factor modeling (DFM)** is offered as an alternative to PCA that explicitly models the time-varying dynamic of hidden factors (rather than PCA's static, trend-blind eigenvector decomposition) — useful for decomposing, e.g., how much of a Treasury move is a "global yield factor" effect versus a "DM-specific" effect.

**Curve dynamics and curve directionality.** The yield curve has exactly **four modes**: bull-flattening & bear-steepening (backend/macro-fundamentals-led) and bear-flattening & bull-steepening (frontend/monetary-policy-led). Overlaying 2s10s-vs-fed-funds paths from multiple historical tightening cycles reveals they are "self-similar when shifted along the x-axis" — i.e., each cycle's curve-flattening path looks like the same template curve, just anchored at a different assumed **neutral rate**, where the curve's inversion point on the fed-funds axis is itself a read on the market's prevailing neutral-rate view. A related **curve directionality index** partitions historical 2s10s moves into the four modes and aggregates them into "frontend-driven" (bear-flattening + bull-steepening) versus "backend-driven" (bull-flattening + bear-steepening) buckets, revealing structural regime shifts — e.g., markedly reduced frontend degrees of freedom after the 2008 GFC (the near-zero-rate era constraining the short end), and the unusually aggressive 2y un-anchoring seen in the 2021-22 tightening cycle.

**Carry and rolldown (R+C).** **Carry** is the spread between a bond's spot yield and its forward yield at a given horizon — economically, the difference between coupon income and financing cost. **Rolldown** is the yield gain (for a long position, in an upward-sloping curve) from the bond "sliding down" the curve as it ages, under the assumption that the curve's shape stays constant over time. **R+C matters because it measures a position's staying power**: positive-R+C positions let an investor's view unfold patiently; negative-R+C positions demand higher conviction that the view will play out quickly, since time itself works against the position. UST-specific R+C calculations require a **repo-rate assumption** (and are CUSIP-specific, since some bonds trade special — see R02) and typically need spline interpolation (the discrete UST curve rarely has a bond of exactly the needed residual maturity); swap-curve R+C avoids both complications, needing no repo assumption and benefiting from an effectively continuous curve. Because a long-carry position is inherently **short volatility** (high-vol regimes reduce the odds of actually realizing the carry — the same logic behind carry-funding-currency unwind dynamics in FX), the primer recommends **vol-adjusted carry** (expected carry ÷ historical vol over the same horizon) as the more decision-useful metric. **FX-hedged global yield pickup** is framed explicitly as a carry trade: a foreign investor buying and FX-hedging USTs is not exposed to currency risk but remains fully exposed to duration risk, so a selloff large enough to exceed the hedged pickup wipes out the carry advantage — and this overseas, carry-motivated demand is precisely the channel through which the "adjusted" (vs. unadjusted) macro fair-value estimate diverges from pure US fundamentals.

**RV around Treasury auctions and supply.** Dealers typically create balance-sheet room ahead of new supply, producing some cheapening into the auction event — but the specific curve/fly bias this produces varies over time and depends on auction-specific factors (tail-vs-stop-through expectations, anticipated dealer takedown). The primer's own backtests (as of 2022) found a recent bias toward **2s10s flattening** around 10-year auctions and being **short the belly** in 2s3s10s flies in the days before auction, with meaningfully higher hit ratios when entering the position 4–10 days ahead of the auction and exiting a few days after — underscoring that supply-driven RV patterns are empirically time-varying and must be re-estimated on a rolling basis rather than treated as a fixed rule.

**Mapping the economic cycle to curve and asset-class dynamics.** Demand for Treasuries is not constant across the cycle: it **wanes in early/mid-expansion** as portfolios rotate into higher-beta assets (HY, EM) to leverage growth, producing a *cheap* bias for Treasuries versus fundamental fair-value metrics; and it **picks up in late-expansion/recession** as portfolios de-risk, producing a *rich* bias. Mapped onto curve dynamics specifically: **early expansion** = bear-steepening (better fundamentals push 10y/30y higher while the Fed anchors the front end); the transition to **mid-cycle** shows the belly un-anchoring first (5s30s moving sideways as 5y leads bearish moves) before the whole curve shifts to **bear-flattening** as hike probability rises; **late-cycle** brings **bull-flattening** as policy rates near their peak and the curve inverts, with the 2s10s term-premium curve hitting a floor that defines a "hockey stick" inflection versus the nominal curve, and a collapse in the dispersion of 1-year forward rates as a tell that the late-cycle transition is underway; and the **recession/easing phase** brings **bull-steepening**, with the ultimate degree of steepening set by the market's terminal/neutral-rate consensus.

![The rotation of relative asset performance across the economic cycle](assets/r01/r05_fig3_asset_cycle.png)

*Figure R05-3. A stylized full-cycle map of which asset classes (USTs, equities, commodities) outperform at each stage — the schematic version of the cash/duration-demand rotation described in the paragraph above, moving from left (early expansion, USTs cheap) through the trough (recession, USTs rich) and back. Source: BofA Global Research — reproduced from the source primer, p.21.*

---

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) Yield-series Z-score:**
$$
Z = \frac{y_{\text{current}} - \bar{y}}{\sigma_y}
$$
computed over a rolling window (commonly 3 months); $Z = +2$ implies the current yield is cheaper than roughly 97.5% of the recent observation history under a normality assumption that, as noted in ②, does not hold well for yield *levels* (better behaved for 5-day yield *changes*).

**(2) Z-spread** — the constant spread $Z$ that discounts a bond's coupon cash flows $C_i$ to its observed dirty price $P$ using the Treasury zero curve $r_i$:
$$
P = \sum_{i=1}^{n} \frac{C_i}{\left(1 + \frac{r_i + Z}{2}\right)^{2t_i}}
$$

**(3) OAS as Z-spread net of embedded option value:**
$$
\text{OAS} = \text{Z-spread} - (\text{value of embedded option})
$$
Higher rate volatility lowers a callable bond's value (raising its OAS relative to Z-spread) because higher vol raises the probability the call is exercised against the holder.

**(4) Treasury futures gross and net basis:**
$$
\text{Gross basis} = P_{\text{cash}} - P_{\text{futures}} \times CF
$$
$$
\text{Net basis} = (P_{\text{cash}} - \text{carry}) - P_{\text{futures}} \times CF
$$
where $CF$ is the conversion factor (the price at which $1 of a bond would trade at a 6% YTM). Net basis isolates the value of the futures short's delivery option; the CTD bond is the one with the smallest (richest) net basis.

**(5) Par yield from the discount function** (used to construct a par curve from a zero/discount curve $d(\cdot)$):
$$
1 = \sum_{i=1}^{2n} \frac{y^{par}(n)}{2} d\left(\frac{i}{2}\right) + d(n) \quad\Longrightarrow\quad y^{par}(n) = \frac{2\left(1 - d(n)\right)}{\sum_{i=1}^{2n} d\left(\frac{i}{2}\right)}
$$

**(6) Nelson-Siegel instantaneous forward curve** (4-parameter parametric spline):
$$
f_t(n,0) = \beta_0 + \beta_1 \exp\left(-\frac{n}{\tau_1}\right) + \beta_2 \left(\frac{n}{\tau_1}\right)\exp\left(-\frac{n}{\tau_1}\right)
$$
$\beta_0$ is the long-run level the forward curve converges to; $\beta_0+\beta_1$ the instantaneous short rate; $\beta_2$ and $\tau_1$ govern the size/location of the curve's hump. The **Nelson-Siegel-Svensson** extension adds a second hump term with $\beta_3, \tau_2$ for extra flexibility, at the cost of two more parameters to estimate (typically by OLS minimizing sum of squared errors).

**(7) Curve-cap correlation formula** (bridges directly to R04's identical formula for curve vol):
$$
\sigma_{2s10s} = \sqrt{\sigma_{2y}^2 + \sigma_{10y}^2 + 2\rho\,\sigma_{2y}\sigma_{10y}}
$$

**(8) Bayesian VAR (BVAR), general form** — used to decompose a yield's dynamic into monetary-policy, demand, inflation, and risk shocks via sign-restriction priors:
$$
y_t = a_0 + A_1 y_{t-1} + \cdots + A_p y_{t-p} + \epsilon_t, \quad \epsilon_t \sim N(0,\Sigma)
$$

**(9) Dynamic Factor Model (DFM), state-space form:**
$$
x(t) = Bx(t-1) + w(t), \qquad y(t) = Zx(t) + v(t)
$$
$$
w(t)\sim MVN(0,Q),\quad v(t)\sim MVN(0,R),\quad x(0)\sim MVN(X_0,V_0)
$$
where $x(t)$ are the (unobserved) hidden factors and $y(t)$ the observed yield series, linked through the projection matrix $Z$ — DFM's key advantage over PCA is explicitly modeling the *dynamic* (state-transition) behavior of the factors rather than treating the dataset as a static covariance snapshot.

**(10) Carry and rolldown, conceptually:**
$$
\text{Carry} = y_{\text{spot}} - y_{\text{forward}}(\text{horizon } t)
$$
$$
\text{Rolldown} = y(\text{maturity } T) - y(\text{maturity } T-t) \quad \text{(today's curve, assumed static)}
$$
$$
\text{Vol-adjusted carry} = \frac{\text{Carry (bp, over horizon } t\text{)}}{\text{historical vol over horizon } t}
$$

| Symbol | Meaning |
|---|---|
| $y_{\text{current}}, \bar y, \sigma_y$ | Current yield, rolling mean, rolling std. dev. |
| $Z$ | Z-spread (constant spread to the zero curve) |
| $CF$ | Futures conversion factor |
| $d(n)$ | Discount factor for maturity $n$ |
| $\beta_0,\beta_1,\beta_2,\beta_3,\tau_1,\tau_2$ | Nelson-Siegel(-Svensson) parameters |
| $\rho$ | Correlation between two curve legs |
| \$x(t), y(t), Z\$ | DFM hidden factors, observed series, projection matrix |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- This unit's **PCA-on-yields** (level/slope/curvature) is the direct analytical sibling of R04's **HPCA-on-the-vol-grid**; a practitioner should recognize that R04's third rotation (left/right vol) and this unit's PC2 (slope) are frequently telling the same macro-cycle story from two different markets, and cross-checking one against the other is a standard sanity check on either signal.
- The **carry-is-short-volatility framework** here (a long-carry position is structurally short vol, hence the recommendation to vol-adjust carry) is the cash-market mirror of R04's discussion of short-gamma yield-enhancement strategies — both are variations on the same underlying idea that positive carry is compensation for bearing a tail risk, whether that risk is expressed via cash bond duration or via an options structure.
- The **swap-spread regime shift of 2008** described here is the single clearest illustration of how post-crisis bank balance-sheet regulation (Dodd-Frank, leverage-ratio rules) reshaped Treasury-market pricing structurally rather than temporarily — directly complementing R02's discussion of how the same regulatory regime (SLR, GSIB surcharge) constrains dealer repo intermediation capacity; the two units describe two different visible symptoms of the same underlying capital-cost shock.
- The **Fed-balance-sheet-as-non-economic-buyer** caveat on macro models here is the RV-market-facing consequence of the QE/QT mechanics introduced in R01 — when the Fed is actively expanding or shrinking its SOMA portfolio, standard macro-fundamentals-based fair-value models for Treasuries should be expected to break down, exactly as this unit describes for the 2008-14 and 2020-22 QE episodes.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- RV desks run **spline-residual Z-scores across the whole curve daily** as a first-pass screen for candidate rich/cheap bonds, then cross-check candidates against Z-spread, ASW, and futures-basis metrics before sizing a micro-switch — no single metric is treated as sufficient on its own, exactly as the primer stresses.
- **Vol-adjusted carry**, not raw carry, is the number portfolio managers actually compare across curve positions when deciding where to put on a steepener or flattener — a position with high raw carry but also high recent realized vol may screen worse than a lower-carry, lower-vol alternative once adjusted.
- Desks explicitly plan **auction-window trades** (entering a curve or fly position 4-10 days ahead of a benchmark auction, exiting a few days after) as a distinct, re-estimated-on-a-rolling-basis strategy, tracking dealer takedown and bid/cover statistics alongside the historical curve-bias backtest to judge whether the recent pattern is still holding.
- Portfolio managers use the **cycle-stage-to-curve-mode mapping** (②) as a top-down filter before acting on any bottom-up RV signal — a Z-spread screen flagging a bond as "cheap" is treated very differently depending on whether the market is in an early-expansion bear-steepening regime (where curve dynamics are policy-anchored and more predictable) versus a late-cycle bull-flattening regime (where term-premium dynamics and recession risk dominate and mean-reversion assumptions are less reliable).

---

## ⑥ China Market Comparison

- **China's swap-spread dynamic has no equivalent "went negative and stayed there" 2008-style regime shift**, largely because the drivers cited for the US move — central clearing removing counterparty risk from swaps, Dodd-Frank balance-sheet costs, deep pension/insurance receive-fixed demand with no natural long-end payer — either don't exist in the same form or are much less developed in China's CGB-vs-FR007-swap market; CGB-swap spreads are driven more by onshore liquidity conditions and regulatory bond-supply management than by the structural post-crisis factors this primer catalogues for the US.
- **PCA on the CGB curve works in principle exactly as described here** (level/slope/curvature explaining the vast majority of variance) and is a standard technique used by Chinese institutional investors, but China lacks anything resembling this primer's **macro-fundamentals regression framework calibrated against a 7-15 year window with QE/foreign-buying adjustment terms** — PBOC's more administratively-guided rate-setting and the absence of large-scale, market-priced QE/QT make an equivalent "adjusted vs. unadjusted fair value" framework much harder to specify cleanly for CGBs.
- **TIPS-style seasonality has a rough analogue in CGB new-issuance patterns** (China's Treasury issuance calendar has its own seasonal concentration, and inflation-linked bonds are a minor asset class onshore compared to the deep US TIPS market), but the specific index-seasonality mechanism driving TIPS carry dynamics is a US-specific artifact of how CPI-U is seasonally adjusted and accrued into TIPS principal — this is a case where the analogy is structurally weak and should not be pushed too far.
- **The auction-supply RV pattern (dealer balance-sheet-driven cheapening into auctions) has a clearer Chinese parallel**, since CGB primary dealers face similar (though differently regulated) balance-sheet constraints around large auctions, and cheapening-into-supply / richening-after-settlement patterns are commonly observed and tracked by onshore desks — this is one of the primer's frameworks that transfers with relatively little modification.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| MMSS vs. ASW | MMSS is a simple spread between a bond yield and a matched-maturity swap rate (broad sector signal); ASW is the PV-zero spread on an actual hedged package of {bond + swap} (used to isolate credit/liquidity premium while hedging out rate risk) |
| Z-spread vs. OAS | Z-spread assumes a single (current spot) rate path; OAS simulates multiple rate paths via a binomial tree to value any embedded option, making OAS sensitive to assumed rate volatility in a way Z-spread is not |
| Gross basis vs. net basis (futures) | Gross basis = cash price − converted futures price; net basis subtracts carry from gross basis, isolating the value of the delivery option and identifying the CTD bond |
| PCA vs. DFM | PCA captures the largest share of variance in a static covariance snapshot and disregards trend; DFM explicitly models the time-varying dynamic of hidden factors via a state-space specification |
| Carry vs. rolldown | Carry is the spot-to-forward yield spread (financing-cost-vs-coupon economics); rolldown is the yield change from a bond aging down a static curve shape — both are commonly combined into a single "R+C" figure but reflect economically distinct sources of return |

---

## ⑧ Discussion Questions

1. A 10-year Treasury shows a +2.2 Z-score on its yield *level* over the past 3 months but only a +0.4 Z-score on its 5-day yield *changes*. Using the statistical caveat in ②, explain which signal you would weight more heavily and why.
2. Using the gross-basis/net-basis decomposition in ③, explain what happens to which bond is CTD in a Treasury futures delivery basket during a sharp bull-flattening move, and why a futures-basis trader needs to actively monitor this rather than assuming a static CTD.
3. A macro fair-value model for the 10-year Treasury shows a residual of +80bp (10yT cheap to model) during a period when the Fed is running active QT. Using the "non-economic buyer" caveat in ②, explain why this residual might not represent a genuine trading opportunity, and what adjustment the primer's framework makes to address exactly this problem.
4. An investor is comparing two flattening trades: a 2s10s flattener with strongly positive carry-and-rolldown, and a 5s30s flattener with slightly negative R+C but a larger Z-score dislocation. Using the R+C-as-staying-power framework in ②, explain what additional information you would need about each investor's conviction and time horizon before recommending one over the other.

---

## ⑨ Unit Summary

The single most important idea in this unit is that no individual RV metric is sufficient on its own — Z-scores on levels are statistically weak, curve spreads (MMSS/ASW/Z-spread/OAS) each answer a different question at a different level of granularity, model-dependent methods (splines, PCA, macro models, DFM) each make different simplifying assumptions that break down under different conditions (non-normal yield distributions, non-economic Fed/foreign buying, static-curve-shape assumptions in rolldown) — and that a rigorous RV process cross-checks multiple metrics against each other and, critically, filters every signal through an understanding of where the market currently sits in the economic cycle, since the same "cheap" reading means something very different in an early-cycle bear-steepening regime than in a late-cycle bull-flattening one.

---

## ⑩ Next Unit Preview

This unit completes the core US Rates funding/vol/RV sequence begun in R01. Subsequent units in this module extend into related BofA "General" primers on Treasury auctions, the fixed-vs-floating and spot-vs-forward building blocks, MBS convexity hedging, and the broader curve/neutral-rate dynamic, each building further on the funding (R01-R02), benchmark (R03), volatility (R04), and relative-value (R05) foundations established here.
