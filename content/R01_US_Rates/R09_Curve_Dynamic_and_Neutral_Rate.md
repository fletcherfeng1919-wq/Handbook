# R09. The Curve Dynamic & the Neutral Rate

**Module**: R01 US Rates ｜ **Est. Time**: 25 min ｜ **Source**: BofA Global Research (Bruno Braizinha, CFA), *"The curve dynamic & the neutral rate"*, US Rates, 29 August 2023 ｜ **Source File**: sources/BofA 全球利率手册（报告）/US Rates/BofA General--The curve dynamic & the neutral rate.pdf

---

## ① Learning Objectives

- Name and distinguish the four curve-dynamic "modes" (bull steepening, bear flattening, bull flattening, bear steepening) and map each to a stage of the economic/policy cycle.
- Explain the "directionality index" concept and what it reveals about whether the front end or back end is driving curve moves at a point in time.
- Reconstruct the logic of building a "generic" bear-flattening or bull-steepening trajectory normalized to a neutral-rate assumption, and use it to back out an implied market view of the neutral rate.
- Interpret the post-2021 regime shift in the 2s10s curve's degree of freedom and connect it to shifting neutral-rate and inflation-expectation views.
- Use curve forwards to infer the market-implied neutral rate from the horizon at which an inverted curve is priced to re-steepen.

---

## ② Key Concepts

【Primer Core Content】

**Four modes, mapped to the cycle.** Every 2s10s curve move can be classified into one of four modes by combining direction (bull = yields falling, bear = yields rising) with shape (steepening = long end outperforms/curve widens, flattening = short end outperforms/curve narrows or inverts): **bull steepening**, **bear flattening**, **bull flattening**, **bear steepening**. The first pair (bull steepening / bear flattening) tends to dominate when monetary policy action is the primary driver of the curve; the second pair (bull flattening / bear steepening) tends to reflect shifting macro-fundamental expectations instead. These four modes map cleanly onto the four stages of a policy cycle:

| Cycle stage | Dominant curve mode | Mechanism |
|---|---|---|
| **Early cycle** | Bear steepening | Improving fundamentals push long yields up; inflation lags, so the Fed can credibly stay on hold |
| **Mid cycle** | Bear flattening | Fed guidance loses credibility, first at the 3–5y "belly" (un-anchoring), later at the front end near liftoff |
| **Late cycle** | Increasing bull flattening within an overall flattening trend | Fed overshoots neutral, curve inverts, financial conditions tighten, backend yields come under downward pressure even as the Fed still hikes at the front |
| **Recession / turn** | Bull steepening | Belly outperforms wings first (5s30s steepens), extending to 2s10s closer to the first actual cut |

**A "directionality index"** aggregates how much of the curve's move is being driven by the front end (2y) vs. the back end (10y): 0% reflects a fully anchored front end with the curve driven by the 10y (typically under credible forward guidance, e.g., the Fed at the zero lower bound); readings above 50% reflect the 2y actively driving the broader curve, typically during active tightening or easing. This index visibly **collapsed** around the Global Financial Crisis (GFC) — the front end became mechanically anchored at the zero lower bound for years — before **unanchoring sharply in 4Q21** as the Fed began signaling liftoff, a shift the primer reads as evidence of a genuine regime change, not just cyclical noise.

![2s10s curve decomposed into four modes, and the directionality index](assets/r01/r09_fig1_curve_dynamic_modes.png)

*Figure R09-1. Left: the 2s10s curve's daily moves decomposed into bull-steepening / bear-flattening / bull-flattening / bear-steepening frequency (%) over time. Right: the directionality index — near 0% (fully anchored front end) for most of the post-GFC decade, then unanchoring sharply from late 2021 onward. Source: BofA Global Research — reproduced from the source primer, p.2.*

**The neutral rate governs where bear flattening turns into inversion.** As the Fed hikes toward and through the **neutral rate** ($r^*$), the 2s10s curve mechanically flattens toward zero and then inverts — the *degree* of inversion observed in a cycle is a direct readout of how far the Fed has overshot neutral. Comparing tightening cycles since the late 1980s shows this bear-flattening dynamic has secularly shifted to reach flat curve levels at progressively **lower** fed funds levels: the 2004–06 cycle saw the curve go flat around 4.25–4.50% fed funds (consistent with a ~4.5% nominal neutral, matching pre-GFC Laubach-Williams estimates), while the 2022–23 cycle saw the curve flatten around just 1.75% fed funds — implying the market was pricing a *much lower* neutral rate than the 2.5–3% range suggested by contemporaneous Laubach-Williams (LW) / Holston-Laubach-Williams (HLW) academic estimates (themselves discontinued during COVID given estimation uncertainty).

![2s10s vs. fed funds across six tightening cycles, and academic real-neutral-rate estimates](assets/r01/r09_fig2_bear_flattening_neutral_rate.png)

*Figure R09-2. Left: the 2s10s-vs-fed-funds bear-flattening path for every tightening cycle since 1988 — each successive cycle (04, 15, 22) flattens/inverts at a progressively lower fed funds level, the secular downtrend in neutral-rate expectations made visible. Right: the Laubach-Williams / Holston-Laubach-Williams real neutral-rate estimates collapsing from ~2.5% pre-GFC to ~0.5% post-GFC. Source: BofA Global Research; Bloomberg — reproduced from the source primer, p.4.*

**A "generic" trajectory can be built by normalizing across cycles.** Because bear-flattening curves across different historical tightening cycles are largely **self-similar** in shape (differing mainly by where along the fed-funds axis they sit), one can normalize every historical cycle to a common assumed neutral-rate level, average them into a single generic bear-flattening curve, and then shift that generic curve left or right for any *alternative* neutral-rate assumption — providing a reusable template for reading any given cycle's curve behavior against a chosen neutral-rate hypothesis. The same technique applied to easing cycles produces a generic **bull-steepening** trajectory, similarly shifting left over time (lower ZLB steepening potential) as neutral-rate expectations have trended down secularly.

**Reading the 2022–23 cycle against the generic template.** The primer finds the observed bear-flattening path in 2022–23 broadly consistent with a neutral-rate assumption around **1.75–2%**, slightly lower early in the cycle and converging upward as the cycle progressed. The unusual **bear steepening** seen in August 2023 (curve moving from roughly −75bp back toward less-inverted levels even as the Fed kept hiking) is read, in this framework, not as noise but as a genuine **upgrade to the market's neutral-rate view** — from ~1.75–2% to ~2.25–2.5% using the August average curve level, or as high as ~3.1% using the month's single steepest print.

**Curve forwards independently corroborate the neutral-rate estimate.** By looking at the horizon at which the 2s10s *forward* curve is priced to re-steepen back above zero (i.e., the point at which the market expects the curve to stop being inverted), and reading off the corresponding level of 3-month OIS forwards at that horizon, the primer arrives at a **~4.15%** level — which, mapped through the same generic-bull-steepening framework, is again consistent with a market-implied neutral rate in the **2.5–3%** range. Getting a similar neutral-rate estimate from two independent methods (the historical-cycle-normalization approach and the forward-curve-re-steepening approach) is treated as meaningful corroboration.

**What the regime shift might mean.** The primer frames the post-4Q21 increase in front-end "degree of freedom" as potentially reflecting a reversion — either partial or full — from the post-GFC low-neutral-rate regime back toward something closer to the pre-GFC regime, noting that the median of the Fed's own long-run policy-rate ("dot plot") projections has been slow to catch up to the faster-moving repricing of long-term inflation expectations (proxied by 5y5y inflation swaps) over the same period.

![Fed longer-run dots vs. 5y5y inflation swaps](assets/r01/r09_fig3_5y5y_inflation_dots.png)

*Figure R09-3. The median of the Fed's longer-run dot-plot projections (light blue, a proxy for the Fed's own neutral-rate view) has stayed anchored near 2.5% even as 5y5y inflation swaps (dark blue) repriced meaningfully higher — the "Fed dots lagging market-implied views" observation described above. Source: BofA Global Research — reproduced from the source primer, p.3.*

---

## ③ Formulas & Mechanics

【Primer Core Content】

This primer is empirically and diagrammatically driven (curve-normalization and regression-style analysis) rather than closed-form, but its core logic rests on a small set of precise conceptual relationships worth stating explicitly.

**(1) The flat-curve / neutral-rate identity**
$$
2s10s \approx 0 \quad \text{when} \quad \text{Fed Funds} \approx r^{*}
$$
$$
2s10s < 0 \quad (\text{inverted}) \quad \text{when} \quad \text{Fed Funds} > r^{*}, \quad \text{with degree of inversion increasing in the overshoot } (\text{Fed Funds} - r^{*})
$$

**(2) Normalization technique for building a generic trajectory**
Given $N$ historical cycles each with an observed curve-vs-fed-funds path $C_i(\text{FF})$ and an assumed neutral rate $r^*_i$ for cycle $i$, shift each path onto a common reference neutral $r^*_{\text{ref}}$:
$$
\tilde{C}_i(\text{FF}) = C_i\big(\text{FF} - (r^*_{\text{ref}} - r^*_i)\big)
$$
then average (or spline-fit) across $\{\tilde{C}_i\}$ to obtain the generic trajectory $\bar{C}(\text{FF})$. To apply the generic trajectory to a *new* neutral-rate hypothesis $r^*_{\text{new}}$, shift again:
$$
C_{\text{implied}}(\text{FF}) = \bar{C}\big(\text{FF} - (r^*_{\text{new}} - r^*_{\text{ref}})\big)
$$
This is exactly the mechanism used to produce Exhibits 8/11/12 in the primer — the same generic spline, shifted left or right, generates the "if neutral is X%" curve family shown for multiple candidate neutral-rate assumptions side by side.

**(3) Backing out neutral from the forward re-steepening horizon**
If $\tau^*$ is the forward horizon at which the 2s10s forward curve is priced to cross back above zero, and $g(\tau)$ is the 3m OIS forward curve, then the primer's implied-neutral estimate is obtained by reading
$$
r^*_{\text{implied}} \approx \Phi\big(g(\tau^*)\big)
$$
where $\Phi(\cdot)$ is the generic bull-steepening mapping from ③(2) — i.e., whatever fed-funds level the generic trajectory says corresponds to a just-re-steepening curve, translated into a neutral-rate range via the same normalization logic.

| Symbol | Meaning |
|---|---|
| $2s10s$ | 10-year Treasury yield minus 2-year Treasury yield |
| $r^*$ | Neutral (natural) real or nominal policy rate |
| $\text{FF}$ | Fed funds rate level |
| $\tau^*$ | Forward horizon at which 2s10s is priced to re-steepen above zero |
| LW / HLW | Laubach-Williams / Holston-Laubach-Williams academic $r^*$ estimation models |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- The Laubach-Williams and Holston-Laubach-Williams models referenced here are the standard academic macro-finance approach to estimating $r^*$ from a structural macro model (typically a Kalman-filtered IS-curve/Phillips-curve system); this primer's market-based approach — inferring $r^*$ from curve *shape* rather than from macro data — is a genuinely distinct, complementary estimation method, and the two often disagree meaningfully (as they did in 2022–23), which is itself informative about whether markets or macro models are "ahead" of the true neutral rate.
- The front-end "un-anchoring" discussed here connects directly to the **IORB/EFFR/SOFR corridor mechanics in R01 (Fed Policy Plumbing & Balance Sheet)** — a front end anchored at the zero lower bound (as in the post-GFC decade) is mechanically a front end where the corridor's floor and ceiling converge near zero, while a front end actively repricing (post-2021) is one where forward Fed-path expectations, not the corridor mechanics themselves, are doing the work.
- The bear-flattening/bull-steepening self-similarity finding is conceptually related to the broader idea of **scale-invariance in yield-curve dynamics** studied in term-structure factor models (level/slope/curvature decompositions) — the primer's finding that curves normalize cleanly onto each other after a neutral-rate shift is a specific, curve-shape version of that more general regularity.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- Curve desks use the four-mode framework as a fast diagnostic overlay on any given day's price action: is today's move bull or bear, steepening or flattening — and does that combination match what the current stage of the cycle would predict? A mismatch (e.g., bear steepening late in a tightening cycle, as in August 2023) is treated as a signal worth investigating rather than dismissing as noise.
- Portfolio managers holding a curve view translate a neutral-rate thesis directly into a curve-positioning thesis using the generic-trajectory logic: "I think neutral is X%, the market is pricing Y%" becomes a specific, quantified steepener or flattener sizing exercise rather than a vague directional view.
- Desks cross-check a market-implied neutral-rate read from historical-cycle normalization (backward-looking) against a read from the forward-curve re-steepening horizon (forward-looking) — convergence between the two methods increases conviction in a curve trade; divergence is itself a signal that the curve's current shape may not be a reliable one-model read.

---

## ⑥ China Market Comparison

- **PBOC has no publicly disclosed, market-consensus neutral-rate framework analogous to the Fed's dot plot or LW/HLW.** The Fed publishes its own FOMC participants' long-run rate projections and Laubach-Williams-style academic estimates are widely tracked; PBOC does not publish an equivalent official "neutral rate" figure, and the concept of $r^*$ is discussed far less centrally in PBOC communication — Chinese rates analysts more often reason in terms of the **7-day OMO/MLF rate trajectory** and credit-growth targets than an explicit neutral-rate anchor.
- **China's yield curve dynamics are driven by a different mix of forces than the US policy-cycle framework here.** The CGB curve's shape has historically been shaped more by **credit-cycle conditions, LPR reform mechanics, and government bond supply/local-government financing dynamics** than by a clean Fed-style hiking/cutting cycle — meaning the four-mode (bull/bear-steepening/flattening) cycle-mapping framework in ② does not transfer cleanly onto CGB curve history without significant reinterpretation.
- **The absence of a China analogue is a structural point worth stating plainly, not glossing over**: without a liquid, continuously-quoted OIS-style forward curve referencing PBOC policy rates (the FR007 swap curve is the closest analogue but thinner and shorter-tenor, as noted in R07), the specific technique in ③(3) — backing out an implied neutral rate from the horizon at which the curve re-steepens — cannot be replicated with comparable precision using onshore CGB and swap data today.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| Bear flattening vs. bear steepening | Both involve rising yields (bear), but flattening means the front end rises faster (mid-cycle, Fed credibility eroding at the belly first); steepening means the back end rises faster (early cycle, improving fundamentals with a still-credible Fed) |
| Bull flattening vs. bull steepening | Both involve falling yields (bull), but flattening means the back end falls faster (late cycle, financial conditions tightening); steepening means the front end falls faster (recession/turn, Fed actively cutting) |
| Directionality index level vs. curve level | The index measures *which end is driving* the move, not the curve's absolute level or slope — a curve can be flat or inverted while the index still reads near 0% if the move to get there was primarily backend-driven |
| Historical-cycle neutral-rate estimate vs. forward-curve neutral-rate estimate | The first infers $r^*$ by normalizing observed bear-flattening paths across past cycles; the second infers $r^*$ from where the *forward* curve is priced to re-steepen — independent methods that can be cross-checked against each other |
| Academic $r^*$ (LW/HLW) vs. market-implied $r^*$ (this primer's method) | Academic estimates come from structural macro models fit to output-gap/inflation data; market-implied estimates come from reading the shape of the traded yield curve — the two can and did diverge materially in 2022–23 |

---

## ⑧ Discussion Questions

1. In August 2023 the 2s10s curve bear-steepened even as the Fed was still perceived to be near the end of a hiking cycle. Using the four-mode framework in ②, explain why this combination is "unorthodox" this late in a cycle, and what the primer concludes it signals about the market's neutral-rate view.
2. Using the normalization technique in ③(2), explain conceptually why bear-flattening curves from different historical tightening cycles can be treated as "self-similar" and combined into one generic trajectory, and what would have to be true for this approach to break down.
3. The primer derives a neutral-rate estimate two separate ways — from historical-cycle normalization and from the 2s10s forward re-steepening horizon — and gets a similar answer (~2.5–3%) both times. Why does this cross-method agreement matter more than either estimate would on its own?
4. Explain why the absence of a deep, PBOC-referenced OIS forward curve makes it structurally difficult to apply the exact forward-re-steepening technique from ③(3) to estimate an implied neutral rate for the Chinese economy, and suggest what onshore data might serve as an imperfect substitute.

---

## ⑨ Unit Summary

The single most important idea in this unit is that the shape and evolution of the 2s10s curve across a monetary policy cycle is not just a symptom of Fed action but a genuinely usable **instrument for backing out the market's implied view of the neutral rate** — by normalizing historical bear-flattening and bull-steepening trajectories onto a common neutral-rate reference and shifting that generic template to match observed cycle behavior, one converts a qualitative "the curve looks unusually flat/steep" observation into a quantified neutral-rate estimate, which can then be cross-checked against an independent, forward-curve-based method for added conviction — exactly the kind of rigorous translation from curve shape to policy-rate framework that separates a systematic curve view from a purely directional one.

---

## ⑩ Next Unit Preview

The next unit continues the US Rates general-topics sequence, shifting from the government curve itself to a major structural driver of Treasury market flows: agency MBS convexity hedging and how it can amplify rate moves in either direction.
