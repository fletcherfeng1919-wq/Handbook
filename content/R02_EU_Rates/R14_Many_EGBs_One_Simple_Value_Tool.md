# R14. Many EGBs, One Simple Value Tool

**Module**: R02 EU Rates ｜ **Est. Time**: 20 min ｜ **Source**: BofA Merrill Lynch Global Research (Erjon Satko), *"Many EGBs, one simple value tool"*, European Rates Viewpoint, 21 March 2018 (corrected) ｜ **Source File**: sources/BofA 全球利率手册（报告）/EU Rates/BofA Many EGBs, one simple value tool.pdf

---

## ① Learning Objectives

- Describe how a Principal Components Analysis (PCA)-based residual model detects rich/cheap dislocations across a multi-issuer, multi-tenor sovereign bond universe.
- Explain the difference between a raw yield spread and a **PCA residual**, and why the residual — not the spread level — is the model's tradeable signal.
- Interpret a z-score-based "dislocation threshold" and understand why signal quality (hit ratio) improves as the threshold rises.
- Identify the model's key limitations (transaction costs, regime shifts, long/short asymmetry) and use them to judge when the tool's output should — and shouldn't — be trusted.
- Assess whether an analogous cross-issuer relative-value tool could be built for Chinese fixed income, and why the structural preconditions differ.

---

## ② Key Concepts

【Primer Core Content】

**The problem: too many EGB curves to compare by eye.** With seven main Eurozone sovereign issuers (Austria, Netherlands, France, Belgium, Italy, Spain, Portugal) each quoted across six tenor points (2y, 5y, 7y, 10y, 15y, 25y — 25y is used instead of 30y purely for data-availability reasons), a trader faces **42 parallel spread-to-Bund time series**. Simply eyeballing which spreads look "wide" or "tight" versus recent history ignores the fact that EGB spreads co-move strongly — a genuinely idiosyncratic dislocation in, say, the French 5y is only interesting relative to how much of that move is just the *whole EGB complex* moving together. The primer's tool is explicitly modeled on a swap-spread-curve dislocation framework the same team had already built, transplanted to the EGB spread-to-Bund context.

**How the model works.** Every business day since January 2015, the model runs a **Principal Components Analysis** on the 42-series EGB spread-to-Bund matrix (using only backward-looking data, with the first year — 2014 — used purely for initial parameter estimation). It extracts the first $N$ principal components — the small number of uncorrelated common factors that explain most of the day-to-day co-movement across all 42 spread series (conceptually: something like a "core-periphery risk" factor, a "level" factor, etc., though the primer does not label the components explicitly). Each of the 42 country-tenor spreads is then regressed against those $N$ components using an OLS regression estimated on expanding, backward-looking data only. The **residual** of that regression — the part of a given spread's move that the common factors *don't* explain — is the model's core output: a **positive residual means the bond looks cheap** (its spread is wider than the common factors predict), a **negative residual means it looks rich**. The implicit assumption underpinning the whole framework is **mean reversion**: the model has no view on *why* a bond might be rich or cheap (it is entirely price-based, with no fundamental input), so a signal is only actionable where there is no obvious fundamental justification for the dislocation.

**Conditioning the signal on dislocation size.** Not every non-zero residual is meaningful — the model additionally tracks the **cross-sectional standard deviation of all 42 residuals** each day and converts the *current* level of that standard deviation into a **z-score** (an expanding-window z-score of "how dislocated is the whole EGB complex right now, relative to its own history"). The rich/cheap trading signal — go long the cheapest residual, short the richest — is only triggered once this z-score exceeds a chosen **dislocation threshold**. As of the primer's snapshot (19-Mar-2018), the French front-end, the Dutch 10y (attributed to a specific technical driver — a large €5.8bn new 10y Dutch benchmark launch creating a temporary supply overhang), and the Spanish 5y screened as the cheapest points on the grid.

**Backtested model selection.** The team ran a Monte Carlo search over three parameters — number of principal components, holding period, and dislocation threshold — to find the specification that maximizes both the **hit ratio** (did the flagged spread move in the signaled direction over the holding period?) and the **average spread move** following a signal. Four headline findings: (1) the best holding period clusters in the **5–9 trading day** range, plausibly tied to the frequency of supply/demand technical concessions; (2) the best number of principal components clusters in the **9–13** range; (3) hit ratios rise steadily with the dislocation threshold — from an average ~56% at a 0.5x z-score threshold to ~71% at a 3x threshold — supporting the idea that bigger dislocations are more "real" (structural, not noise); and (4) **long signals meaningfully outperform short signals** — short-signal hit ratios rarely deviate far from a coin-flip 50%, while long signals were consistently strong (73% average hit ratio across 2015–2017 for the team's preferred specification: 11 principal components, 1-week holding period, 2x z-score threshold), suggesting it is specifically **cheap** EGBs, not rich ones, that drive most of the tradeable dislocation.

**Model risk and limitations, stated candidly.** The backtested hit ratios do **not** account for transaction costs — a meaningful caveat particularly at lower dislocation thresholds, where trade frequency is high and average spread moves are small enough that costs could erode much of the edge. The model is also **not regime-adaptive**: because the estimation window must include 2014 (the pre-QE era in EGB space, plausibly a structurally different regime from what followed), the parameters only slowly adjust as the rolling window absorbs new post-QE data, and the primer explicitly flags that this issue would likely resurface once the ECB stopped reinvesting QE-held bond redemptions (i.e., exactly the QT transition covered in R12).

---

![The PCA-based EGB rich/cheap value tool architecture (BofA Merrill Lynch Global Research)](assets/r02/r14_fig1_pca_methodology.png)

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) The residual construction.** For each country-tenor spread series $y_{i,t}$ (one of the 42 EGB-to-Bund spreads), the model regresses on the first $N$ principal components $PC_{1,t}, \dots, PC_{N,t}$ extracted from the full 42-series matrix using only data available up to time $t$:
$$
y_{i,t} = \alpha_i + \sum_{k=1}^{N} \beta_{i,k}\, PC_{k,t} + \varepsilon_{i,t}
$$
The residual $\varepsilon_{i,t}$ is the tradeable signal: $\varepsilon_{i,t} > 0 \Rightarrow$ bond $i$ is **cheap** (spread wider than the common factors justify); $\varepsilon_{i,t} < 0 \Rightarrow$ **rich**.

**(2) The dislocation threshold as an expanding-window z-score.** Let $\sigma_t$ be the cross-sectional standard deviation, at time $t$, of the 42 residuals $\{\varepsilon_{i,t}\}$. The dislocation measure is:
$$
z_t = \frac{\sigma_t - \bar{\sigma}}{\text{sd}(\sigma)}
$$
where $\bar\sigma$ and $\text{sd}(\sigma)$ are the expanding-window mean and standard deviation of $\sigma_t$ itself (i.e., a "standard deviation of the standard deviation" measure — how unusually dispersed today's cross-section of residuals is, relative to its own history). A trading signal (long the max-residual bond, short the min-residual bond) is only generated when $z_t$ exceeds the chosen threshold (the primer tests 0.5x through 3.0x).

**(3) Hit ratio.** For a given (holding period, threshold, $N$) specification:
$$
\text{Hit ratio} = \frac{\#\{\text{signals where the spread moved in the signaled direction over the holding period}\}}{\#\{\text{total signals generated}\}}
$$
The primer's key empirical finding is that this ratio is monotonically increasing in the dislocation threshold for long signals (56% → 71% as threshold rises from 0.5x to 3x) but stays close to 50% for short signals across almost all specifications — a genuine, quantified long/short asymmetry rather than a qualitative impression.

| Symbol | Meaning |
|---|---|
| $y_{i,t}$ | Spread of issuer/tenor $i$ to Bund, at time $t$ |
| $PC_{k,t}$ | $k$-th principal component of the 42-series EGB spread matrix at time $t$ |
| $\varepsilon_{i,t}$ | Regression residual — the model's rich/cheap signal for series $i$ |
| $\sigma_t$ | Cross-sectional standard deviation of all residuals at time $t$ |
| $z_t$ | Dislocation threshold (expanding-window z-score of $\sigma_t$) |
| $N$ | Number of principal components used (optimal range: 9–13) |

---

![Holding-period optimisation for the EGB residual signal (BofA)](assets/r02/r14_fig2_holding_period.png)

## ④ Extended Theory & Cross-References

【Extended Content】

- **This tool is a direct application of the general PCA level/slope/curvature framework used across fixed-income relative value** (the same technique used to decompose a single yield curve's movements into level/slope/curvature factors is here applied cross-sectionally across issuers rather than across tenors of one curve) — the primer notes the approach was originally built for swap-spread curve dislocations and simply transplanted to the EGB-to-Bund context, illustrating how portable PCA-residual frameworks are across different fixed-income relative-value problems.
- **This unit directly builds on R13's account of why EGBs trade as a family of related-but-distinct sovereign curves** rather than one risk-free curve: the entire premise of a cross-issuer PCA tool only makes sense in a fragmented multi-sovereign market like the Eurozone's — a US Treasury desk has no comparable "cross-issuer" dimension to run PCA across, since there is only one sovereign issuer.
- **The primer's own candid flag about the 2014 pre-QE regime break is a direct preview of R12's QT discussion**: a model trained across a QE-to-QT regime transition needs continual re-validation, since the co-movement structure (and therefore what counts as a genuine "residual" dislocation) can shift when the dominant marginal buyer of EGBs (the Eurosystem) changes its purchase behavior.

---

![Model selection across principal components and dislocation thresholds (BofA)](assets/r02/r14_fig3_model_selection.png)

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】
- The primer is explicit that this is meant as a **first-pass screening tool for fundamental analysts/PMs**, not a standalone signal generator — a real desk uses the residual/z-score output to *narrow the search space* to a handful of atypically dislocated issuer-tenor points, then applies fundamental judgment (upcoming supply, political risk, redemption calendars) before sizing a trade.
- Because the tool is explicitly **risk-sentiment-neutral by construction** (it strips out the common PCA factors, which absorb most systematic risk-on/risk-off co-movement), it is useful precisely when a desk wants a value read that isn't just re-expressing "am I bullish or bearish EGBs vs. Bunds generally" — the residual isolates the idiosyncratic component specifically.
- Given the long/short hit-ratio asymmetry, a desk applying this framework mechanically should weight conviction toward the **long (cheap) signals** and treat short (rich) signals with more skepticism, or pair a rich signal with independent fundamental confirmation before acting on it alone.
- Supply calendar awareness (see R13, ⑤) directly interacts with this tool: the primer's own example attributes the Dutch 10y's cheap signal to a specific, identifiable new-issue supply overhang — a desk running this model needs the issuance calendar as a companion input to distinguish "genuinely mispriced" dislocations from "temporarily supply-heavy, about to normalize" ones.

---

## ⑥ China Market Comparison

- **China has no direct EGB-style, cross-*sovereign*-issuer relative-value tool, because there is only one sovereign issuer (the Ministry of Finance) — but a structurally similar tool exists one level down.** Chinese fixed-income analysts commonly build PCA/regression-residual relative-value models comparing **policy bank bonds (国开/农发/进出口, i.e., CDB/ADBC/EXIM) to CGBs**, and separately across **local government bonds (LGBs) from different provinces versus CGB** — both are genuinely analogous cross-issuer spread-dislocation problems, just with a policy-bank-agency or provincial-government dimension substituting for the Eurozone's sovereign dimension.
- **The mean-reversion assumption travels reasonably well to the China context, but the fragmentation is far shallower**: EGB spreads span hundreds of basis points across the credit-risk spectrum (Bund to Portugal/Italy/Greece), reflecting genuine sovereign default-risk differentiation within a currency union with no lender-of-last-resort guarantee for individual members; China's policy-bank and LGB spreads to CGB are narrow and tightly management-driven (implicit or explicit central government backing), so the "is this dislocation real or just noise" question this model is built to answer has a structurally smaller and more compressed answer space in China.
- **The absence of a China-specific PCA cross-issuer tool in mainstream use is less about data availability and more about the size of the opportunity**: with LGB-CGB and policy-bank-CGB spreads trading in a narrow, policy-anchored band, the risk-adjusted payoff to running a full PCA/residual/backtested-hit-ratio apparatus (as opposed to simply watching the raw spread against its own trailing range) is considerably smaller than in the EGB market, where genuine multi-hundred-basis-point sovereign credit differentiation exists.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| Raw spread vs. PCA residual | The raw spread (EGB yield minus Bund yield) reflects both common (systematic) and idiosyncratic drivers; the residual strips out the common-factor component, isolating only the issuer/tenor-specific mispricing the model is designed to trade |
| Dislocation threshold vs. hit ratio | The threshold (z-score cutoff) determines *how many* signals are generated and how "real" each one is likely to be; the hit ratio is the *backtested success rate* of signals at a given threshold — raising the threshold trades signal frequency for signal quality |
| Long signal vs. short signal (this model) | Structurally identical in construction (max vs. min residual), but empirically very different in reliability — long (cheap) signals show a genuine, stable edge across years; short (rich) signals hover near a coin-flip and should not be trusted with equal conviction |
| Number of principal components vs. holding period | Both are tunable via the Monte Carlo search, but they answer different questions: $N$ controls how much of the *common* co-movement is stripped out before computing residuals; holding period controls how long a signal is expected to take to resolve |

---

## ⑧ Discussion Questions

1. Why does the model deliberately use only *backward-looking* data to estimate both the principal components and the regression coefficients at each point in time, rather than using the full sample (including future data) to estimate a single fixed model? What would go wrong with a full-sample approach if you wanted to use this as a genuine, point-in-time trading signal?
2. The primer attributes the Dutch 10y's cheap signal to a specific, identifiable new-issue supply event. If a desk sees the model flag a large positive residual with no obvious fundamental/technical explanation available, how should that change their conviction in the signal relative to the Dutch 10y case — and why does the primer's own framing ("if there are no convincing fundamental reasons... the model's signal could support a trade idea") make this distinction explicit?
3. Explain, using the z-score construction in ③, why the model's authors chose to condition trading signals on a *dislocation threshold* rather than simply always trading the single richest and single cheapest residual every day, regardless of how large the cross-sectional dispersion is.
4. If you were adapting this framework to Chinese LGB-vs-CGB spreads instead of EGB-vs-Bund spreads, what would you expect to change about the optimal dislocation threshold and holding period, given the narrower, more policy-anchored nature of Chinese sub-sovereign spreads described in ⑥?

---

## ⑨ Unit Summary

This unit builds a compact, fully quantitative relative-value framework for navigating exactly the multi-issuer EGB fragmentation problem introduced in R13: strip out common co-movement via PCA, treat the regression residual as a mean-reversion-based rich/cheap signal, and condition trading action on how unusually dispersed the cross-section of residuals currently is. The single most important idea is the model's own honesty about its limits — it is a risk-sentiment-neutral, purely price-based screening tool with a clear long/short asymmetry (cheap signals are considerably more reliable than rich signals) and a real regime-stability risk (its calibration window straddles the pre-QE/QE/QT eras), which is exactly why the primer frames it as a first-pass filter for fundamental analysts rather than a standalone strategy.

---

## ⑩ Next Unit Preview

R15 shifts from a quantitative issuer-relative-value tool to a specific, structurally important *demand-side* participant in the EUR long-end rates market: Dutch pension funds, whose liability-hedging behavior — covered through ten practitioner questions — is one of the most important flow drivers in the EUR 10s30s and ultra-long swap curve.
