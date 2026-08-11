# R04. US Volatility Primer: A Guide for the Perplexed

**Module**: R01 US Rates ｜ **Est. Time**: 45 min ｜ **Source**: BofA Global Research (Bruno Braizinha, CFA), *"US Rates Volatility – A Guide for the Perplexed"*, 11 March 2024 ｜ **Source File**: sources/BofA 全球利率手册（报告）/US Rates/BofA Volatility--US Vol Primer_A Guide for the Perplexed.pdf

---

## ① Learning Objectives

- Define a swaption (payer/receiver), explain the relationship between an option's price and the implied volatility of its underlying, and convert between basis-point (normal) vol and dollar/cents pricing.
- Explain why rates volatility is quoted as normal (bp) vol rather than lognormal (%) vol like equities, and correctly compare rates vol to equity vol using PV01 scaling.
- Describe the swaption grid's four main "rotations" (level, gamma/vega, left/right, skew) and identify which market participants and trade structures drive each.
- Distinguish limited-downside structures (spreads, flies) from unlimited-downside structures (1x2s, ladders) and compute their net delta/vega exposures.
- Explain how short-gamma yield-enhancement strategies, long-vega macro hedges, and Formosa-linked issuance interact to shape the observed shape of the volatility grid.

---

## ② Key Concepts

【Primer Core Content】

**What a swaption is and why its price equals a volatility.** An **interest rate swap** exchanges a floating reference-rate leg (SOFR, OIS, formerly LIBOR) for a fixed leg, with the fixed rate set so the swap has zero value at inception. A **swaption** is an option on that swap: a **payer swaption** gives the right to pay fixed (enter the swap paying fixed) at a pre-set strike and expiry — a bet on rates rising; a **receiver swaption** gives the right to receive fixed — a bet on rates falling. The terminal payoff of a long payer position, in present-value terms, is
$$
PV01(T_x; x,y) \cdot N \cdot \{w \cdot (S_{xy}(T_x) - K)\}^+
$$
(notation defined in ③). The key conceptual result: because the terminal payoff expressed in basis points is *unchanged over time*, the option's dollar value is driven almost entirely by **the shape of the probability distribution assigned to the underlying at expiry** — a wider distribution (more uncertainty) means a more valuable option. Since a normal distribution's width is fully characterized by its standard deviation $\sigma$, and by definition **that $\sigma$ is exactly what the market calls "volatility,"** the price of an option and the volatility of its underlying are two expressions of the same information — one in dollars, one in basis points, connected by a continuous, monotonic (bijective) function.

**Normal (bp) vol vs. lognormal (%) vol — the key equity/rates distinction.** Equity volatility is conventionally quoted lognormal (% vol) because equity prices cannot go negative; rates volatility is conventionally quoted **normal (bp vol)** because rate levels historically could and occasionally do approach or cross zero, and because a bp move has a stable, level-independent economic meaning. **The volatility of the underlying, expressed in bp per unit time, is literally the price of the option** — a 1y10y ATM swaption trading at 110bp annualized vol means the market expects the 10y rate in 1y to fall within roughly ATM ± 110bp with 68.2% probability (1 standard deviation). Comparing rates and equity vol requires **scaling rates vol by the position's PV01** to convert it into dollar-return-volatility terms; naively computing a "lognormal equivalent" for rates vol (bp vol ÷ strike level) produces a number that looks comparable to equity vol but is economically meaningless.

**Annualized vs. daily vol.** Volatility scales with $\sqrt{\text{time}}$; with ~252 business days per year, daily vol $\approx$ annualized vol $/ \sqrt{252} \approx$ annualized vol $/16$. A 110bp annualized 1y10y vol therefore implies the market expects roughly a 6.9bp/day move in the underlying.

**Listed vs. OTC, vanilla vs. exotic.** The rates vol market splits into **listed** (exchange-traded, standardized, liquid mainly out to ~6 months — e.g., options on Treasury futures or fed funds futures) and **OTC** (broker-dealer intermediated, far more flexible on expiry/strike, where most swaption activity lives). Within OTC, structures range from vanilla **European** swaptions (exercise only at expiry — the primer's main focus) to **American** (exercise any time, trading at a premium for the extra optionality), **Bermudan** (exercise at discrete dates — relevant to callable bond issuance), **Asian** (path-dependent, payoff based on an average), and **binary** options.

**Buyers and sellers are structurally asymmetric — unlike a normal supply/demand market.** Unlike the Treasury market, where the US Treasury supplies duration in a predictable, regular pattern, **there are no regular, predictable sellers of rates volatility** — sellers are opportunistic, acting on a mispricing view. And unlike Treasuries, where being long duration is generally *positive carry* in an upward-sloping curve, **being long rates vol is generally negative carry** — investors buy vol because they believe something mispriced might happen, not because they expect forwards to be realized. This structural asymmetry elevates the role of dealers as the primary liquidity providers and shapers of the grid. Four corners of the vol grid have identifiable, persistent participant flows: the **upper-left corner (ULC)** — short-expiry, front-tail options — is driven by fast-money accounts expressing Fed-policy views (collapses to cycle lows when the Fed is firmly on hold); the **upper-right corner (URC)** sees programmatic gamma-selling (asset managers harvesting yield via short-dated straddles/strangles on 10y tails), MBS servicer hedging (mortgage portfolios are structurally short the prepayment option and rebalance duration/vol on rate moves), and curve/calendar positioning; the **lower-left corner (LLC)** reflects callable GSE debt issuance (agencies buying long-dated vol to match mortgage portfolio characteristics) and corporate cap demand; and the **lower-right corner (LRC)** is shaped by **Formosa issuance** (discussed below) and Bermudan portfolio hedging.

**The Greeks of a long option position.** **Delta** (sensitivity to the underlying forward) is 50% for an ATM option, approaching ±1 deep in-the-money and 0 deep out-of-the-money. **Vega** (sensitivity to implied vol) rises as expiry lengthens and as the underlying forward approaches the strike, and falls as expiry approaches. **Gamma** (rate of change of delta) is highest for ATM, shorter-expiry options — as expiry nears, an option loses extrinsic value and its delta swings more violently between 0 and ±1. Because longer-dated options carry more vega and shorter-dated options carry more gamma, **market convention splits the grid at the 1-year mark**: expiries up to 1y are the "gamma sector," beyond 1y is the "vega sector." **Theta** (time decay) is highest for ATM, short-expiry options, mirroring gamma.

![Delta, vega, gamma, and theta profiles for swaptions with shorter vs. longer expiries](assets/r01/r04_fig1_greeks_profiles.png)

*Figure R04-1. Textbook Greek profiles across the ATM strike (orange vertical line): delta is S-shaped (0→50%→100%), vega and gamma both peak at ATM with shorter expiries (dark blue) showing higher gamma / lower vega than longer expiries (light blue), and theta mirrors gamma's shape but inverted (most negative at ATM). Source: BofA Global Research — reproduced from the source primer, p.11.*

**The swaption grid and its four "rotations."** The full ATM European swaption grid — expiries (rows) crossed with underlying tenors/tails (columns) — has on the order of 70–80 individually tradable points, far too many degrees of freedom to analyze directly. **Principal Components Analysis (PCA)**, and specifically a **Hierarchical PCA (HPCA)** that groups the grid into five correlation clusters (ULC, URC, LLC, intermediate vega, LRC), reduces this to a small number of interpretable "rotations":

- **1st rotation (HPC1) — broad directionality/level.** A roughly parallel up/down move across the whole grid (with the ULC lagging when the Fed is on hold). HPC1 is strongly *directional with the level of rates* — partly a mechanical artifact, since normal vol $\sigma_N \approx F \cdot \sigma_B$ (forward level times lognormal vol), meaning even a constant lognormal vol would make normal vol move with the forward. This directionality is a genuine analytical problem: naive mean-reversion trades on PCA residuals risk trading a *rates* view disguised as a *vol* view, which is why practitioners regress vol-grid PCs on rate-curve PCs first, then trade the residual of *that* regression as a purer vol signal.
- **2nd rotation (HPC2) — gamma vs. vega (intermediate/longer expiries).** Best expressed through **calendar spreads** (e.g., short 1m10y vol vs. long 1y10y vol, vega-weighted to be insensitive to parallel grid moves). A large driver is **delivered (realized) volatility**: the ratio of implied to delivered vol measures whether the market is over- or under-paying for future realized moves relative to the recent past, and ratios above 100% create scope to harvest vol premium by systematically selling gamma.
- **3rd rotation (HPC3) — left side vs. right side of the grid.** Corresponds to a view on the **curve dynamic**: the curve can only move in one of four ways (bull-steepen, bear-flatten — policy-driven; bull-flatten, bear-steepen — macro/backend-driven), and left-vs-right vol dynamics track this closely across the cycle (early cycle: bear steepening, right side outperforms; mid-cycle: bear flattening as the belly un-anchors, left side outperforms; late cycle: bull-flattening frequency rises as data dispersion increases vol broadly; recession: bull steepening, left side underperforms).
- **4th rotation — skew and the volatility cube.** Around the ATM surface, out-of-the-money strikes trade at different implied vols than ATM — the **volatility cube**. Comparing raw skew magnitudes across tenors is not meaningful (a 100bp payer skew means something very different for 1m1y than for 1y10y vol given each tenor's very different overall vol level), so practitioners instead compare the **25-delta and 75-delta strike levels** across the grid, or — more robustly — track the **breakeven width of a costless payer/receiver ladder** as a directionality-adjusted skew metric.

![The volatility cube and the volatility smile across tenors](assets/r01/r04_fig2_vol_cube_smile.png)

*Figure R04-2. Left: the vol cube is the skew dimension wrapped around the ATM vol surface — payer skew, ATM, and receiver skew form three faces of a cube across expiries and underlyings. Right: the smile (a cross-section of the cube for one tenor) is far steeper for 1m10y (dark blue) than for 1y1y (orange) or 1y10y (light blue) — shorter-dated, longer-tail options show much more pronounced skew. Source: BofA Global Research — reproduced from the source primer, p.18.*

**Event pricing and delivered/walk vol.** Implied vol effectively prices the expected number and magnitude of "event days" within an expiry window, not calendar days — weekdays outweigh weekends, and known high-impact releases (NFP, elections) carry outsized weight; the primer shows how comparing 1-week vs. 2-week option prices lets you back out the market-implied "event weight" the market assigns to a specific known release. **Delivered (realized) vol** is the annualized standard deviation of the underlying's daily changes over a historical window; for shorter expiries this is a reasonable proxy for what an option holder actually experiences, but for longer expiries the relevant comparison is **"walk" vol** — a time-weighted blend across the term structure of delivered vol the position will actually walk through as it ages toward expiry (e.g., a 1y10y position becomes a 9m10y position in 3 months, then 6m10y, etc.), since the position is never exposed to a single constant-maturity vol throughout its life.

**Formosa issuance and the long-vega positive-carry anomaly.** Ordinarily, being long vol (a desirable hedge against macro uncertainty) is negative carry, and positive carry (selling vol) is short vega — the two exposures are nearly contradictory. A partial exception exists on the US grid: **Formosa-linked supply** — US corporates issuing long-dated (often 30y, 5y-lockout) callable bonds to meet demand from Taiwanese life insurers, who accept a lower coupon in exchange for the call feature (i.e., the insurer is effectively long a Bermudan call the issuer is short) — leaves issuers long Bermudan vol, which they hedge by selling longer-dated **European** swaption vol. This structurally depresses long-dated (10y/30y tail) vega relative to intermediate expiries, creating a persistent "vol rollup" (e.g., 5y30y vol trading below 1y30y vol) that lets long-vega positions be built with less negative carry than they would otherwise have — and, because Bermudan vol collapses faster than European vol on rallies (bonds become more likely to be called), this hedging flow generates a mildly *positive convexity* profile between vol and the underlying, making long-dated vega an unusually attractive macro hedge relative to shorter tails.

---

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) Swaption terminal payoff (present value):**
$$
V = PV01(T_x; x,y) \cdot N \cdot \{w \cdot (S_{xy}(T_x) - K)\}^+
$$
where $T_x$ is option expiry, $S_{xy}(T_x)$ the observed spot swap rate at expiry with fixed payment dates $T_{x+1}\ldots T_y$, $N$ the notional, $K$ the strike, $w = +1$ for payers / $-1$ for receivers, and $\{\cdot\}^+$ the positive-part (max-with-zero) operator. $PV01$ is the present value of a $1 annuity paid on the fixed dates.

**(2) Annualized-to-daily vol conversion:**
$$
\sigma_{\text{daily}} = \frac{\sigma_{\text{annual}}}{\sqrt{252}} \approx \frac{\sigma_{\text{annual}}}{16}
$$
Example: 110bp annualized 1y10y vol $\Rightarrow$ 6.93bp/day expected move.

**(3) Normal vol as approximately proportional to the forward level (why HPC1 is directional with rates):**
$$
\sigma_N \approx F \cdot \sigma_B
$$
where $\sigma_N$ is normal (bp) vol, $F$ the forward level, and $\sigma_B$ the lognormal (Black) vol — this single approximation is why the level of rates and the level of normal vol are mechanically linked even absent any change in the market's "true" (lognormal) uncertainty.

**(4) Correlation-adjusted vol for a curve option (e.g., a 2s10s curve cap):**
$$
\sigma_{2s10s} = \sqrt{\sigma_{2y}^2 + \sigma_{10y}^2 + 2\rho \, \sigma_{2y}\sigma_{10y}}
$$
Pricing a curve cap therefore implicitly expresses a view on the **correlation** $\rho$ between the two legs' dynamics, in addition to a view on the curve's level.

**(5) Structure payoffs and net Greeks (from the primer's worked 1y10y examples, 23 Feb '24 pricing, ATM fwd 3.727%, ATM vol 110bp):**

| Structure | Legs | Max upside | Net Greeks at inception |
|---|---|---|---|
| Payer spread (1,−1), Δ=30bp | Long ATM payer, short ATM+30bp payer | Δ × PV01 (≈$2.33m) | Short delta (−7.5k), long vega (+1.1k) |
| Payer fly (1,−2,1), Δ=30bp | + long ATM+60bp payer | Δ × PV01, capped at ATM+2Δ | Slightly short delta (−0.8k), **short vega** (−1.7k) |
| Payer 1x2 (1,−2), costless | Long ATM, short 2x ATM+Δ | Δ × PV01, unlimited downside beyond | Long delta (+8k), **short vega** (−23.5k) |
| Payer ladder (1,−1,−1), costless | Long ATM, short ATM+Δ, short ATM+2Δ | Δ × PV01, unlimited downside beyond | Long delta (+7.5k), short vega (−22k) |

The qualitative lesson: **limited-downside structures (spreads, flies) preserve a directional long-vol tilt**, while **unlimited-downside, costless structures (1x2, ladders) flip the position to net long delta / short vega** — the opposite of what a simple long payer achieves, because the investor is financing the long option entirely by selling more vega than they buy.

**(6) Breakeven width as a skew metric:** for a costless payer ladder with strike gap $\Delta$, the breakeven width is $3\Delta$ (the point beyond which the position turns net negative). As OTM (skew) vol richens relative to ATM, the strike gap needed to keep the structure costless widens from $\Delta$ to $\Delta+\delta$ — so **the time-series of costless-ladder breakeven widths is itself a clean, comparable skew-richness signal across every tenor on the grid.**

| Symbol | Meaning |
|---|---|
| $PV01(T_x;x,y)$ | PV of $1 annuity on the underlying swap's fixed dates |
| $N$ | Notional |
| $K$ | Strike |
| $w$ | +1 payer / −1 receiver |
| $S_{xy}(T_x)$ | Spot swap rate observed at expiry $T_x$ |
| $\sigma_N$, $\sigma_B$ | Normal (bp) vol, Black/lognormal (%) vol |
| $F$ | Forward rate level |
| $\rho$ | Correlation between two curve legs (e.g., 2y and 10y) |
| $\Delta$ | Strike gap in a spread/fly/1x2/ladder structure |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- The **PCA methodology** used here to decompose the vol grid into level/gamma-vega/left-right rotations is the *same technique* R05 (UST RV primer) applies directly to the yield curve itself (level/slope/curvature) — this unit's HPCA is best understood as PCA-on-PCA: first reduce the curve to level/slope, then reduce the vol grid to rotations that are partly explained by, and partly orthogonal to, that curve dynamic.
- The **cycle-stage mapping of curve dynamics to vol grid rotations** (early cycle bear-steepening → right side outperforms; mid-cycle bear-flattening → left side outperforms; etc.) is directly complementary to R05's Section 5 "Dynamic of UST around the cycle," which maps the same cycle stages to RV signals on the cash curve rather than the vol grid — a portfolio manager fluent in both should be able to translate a single cycle-stage view into positions on either surface.
- The **long-vega-as-macro-hedge / Formosa-issuance** discussion connects to broader corporate-issuance-driven vol supply dynamics that echo the GSE callable-debt supply mentioned in the LLC discussion — both are cases where an issuer's need to match a liability profile (mortgage servicing risk for GSEs, coupon cost-reduction for Formosa issuers) becomes a persistent, structural supplier of volatility to the market, distinct from the "opportunistic" seller behavior the primer otherwise emphasizes as the market's norm.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- Vol desks price essentially everything off **Bloomberg's SWPM screen** (swaption pricing/Greeks) and monitor the grid via **NSV** (ATM grid) and **VCUB** (volatility cube) screens; RV signals on skew, calendar spreads, and forward vol are tracked through in-house z-score dashboards analogous to the primer's Exhibits, refreshed daily.
![Average vol grid levels: easing-cycle vs. tightening-cycle regimes](assets/r01/r04_fig3_left_right_vol_cycle.png)

*Figure R04-3. Average grid levels from Apr '20–Sep '21 (Fed easing, left side cheap vs. right) vs. Oct '21–Jul '22 (Fed tightening, left side rich vs. right) — direct empirical evidence for the 3rd-rotation left/right-side cycle-stage mapping described above. Source: BofA Global Research — reproduced from the source primer, p.34.*

- **Programmatic short-gamma yield enhancement** (selling 1-3m strangles in 10y tails) is a real, systematically run overlay strategy at many asset managers — but the primer stresses that managers must de-allocate around known event risk and, critically, that periods of high uncertainty (when gamma trades *richest* relative to intermediates) are precisely when the strategy's realized risk is highest, so richness alone is not a sufficient signal to lean in.
- Desks structuring **conditional curve trades** (e.g., a 1y-forward 2s10s bear steepener via long 1y10y payers financed by short 1y2y payers) explicitly compute the "pickup to the forwards" the structure offers — a genuine, quotable number that reflects whether the desk is selling rich vol to buy cheap vol, and this pickup (or giveup) is treated as important standalone information distinct from the directional curve view itself.
- **Formosa issuance volumes** and **swaption flow data (SDR)** are monitored as standing indicators of grid supply/demand — a slowdown in Formosa issuance (as seen in recent years per the primer) is watched for its effect on the long-dated vega "rollup," since that rollup is a structural, not purely market-driven, feature of the grid that can fade if the underlying issuance flow dries up.

---

## ⑥ China Market Comparison

- **China has no OTC swaption market of remotely comparable depth or product range.** Onshore RMB interest rate options exist (mostly caps/floors and some swaptions referencing FR007 or SHIBOR swaps) but liquidity, tenor range, and the OTC/listed ecosystem described in this primer (SWPM-style pricing infrastructure, a liquid vol cube, systematic gamma-selling overlays) simply do not exist at anywhere near US scale — this is a genuine structural gap, not a difference in convention, reflecting both capital-account constraints on foreign participation and the immaturity of China's domestic derivatives market relative to cash bonds.
- **CGB (China Government Bond) futures options exist but are a much thinner, more exchange-concentrated analogue to the listed side of this primer's "listed vs. OTC" distinction** — CFFEX-listed options on 2/5/10-year Treasury futures provide some exchange-traded rates-vol exposure, functionally similar to the primer's mention of options on Treasury futures, but without the deep OTC swaption complement that gives the US market its full grid.
- **The Formosa-bond dynamic has no domestic parallel because China does not have an analogous cross-border, insurer-driven callable-bond issuance channel** — Chinese insurers are subject to different asset-allocation and capital rules, and there is no equivalent of Taiwanese lifers' well-documented appetite for long-dated USD callable paper; this is a case where forcing a China comparison would be misleading rather than illuminating, since the structural conditions (a large USD-funded life insurance sector seeking yield pickup via embedded optionality) simply do not exist onshore.
- **The cycle-stage curve-dynamic framework (bear-steepen/bear-flatten/bull-flatten/bull-steepen) is directly transferable in concept** to the CGB curve, even without a vol-grid overlay to test it against — a Chinese analyst can apply the same "which part of the curve is un-anchoring, and why" logic to CGB 2s10s or 5s30s dynamics around PBOC easing/tightening cycles, even though there is no liquid China vol grid to cross-check the view against, unlike in the US where vol-grid rotations offer an independent confirmation signal.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| Normal (bp) vol vs. lognormal (%) vol | Normal vol is the standard deviation of *level changes* (used for rates, which can approach zero); lognormal vol is the standard deviation of *returns* (used for equities, which cannot go negative) — converting between them requires $\sigma_N \approx F \cdot \sigma_B$ |
| Gamma sector vs. vega sector | Market-convention split at the 1-year expiry mark: expiries ≤1y are the "gamma sector" (higher gamma, lower vega); expiries >1y are the "vega sector" (higher vega, lower gamma) |
| Delivered vol vs. walk vol | Delivered vol is the realized std. dev. of the underlying at a *constant* maturity over history; walk vol time-weights the term structure of delivered vol the position will actually experience as it ages toward expiry — more accurate for longer-dated positions |
| Limited downside (spreads/flies) vs. unlimited downside (1x2/ladders) | Spreads/flies cap max loss at the premium paid, staying net long vega; costless 1x2s/ladders have unlimited downside beyond a point and flip the position to net long delta / short vega |
| Skew (raw) vs. breakeven-width skew metric | Comparing raw OTM-vs-ATM vol spreads across tenors is not meaningful (different tenors have very different vol levels); the costless-ladder breakeven-width approach normalizes for level and forward directionality, producing a comparable RV signal across the grid |

---

## ⑧ Discussion Questions

1. A colleague says "rates vol at 150bp is way higher than equity vol at 15%, so rates markets must be riskier right now." Using the PV01-scaling method in ②, explain why this comparison is invalid as stated and how you would make it valid.
2. Explain, using the HPC1 directionality problem in ②, why naively trading the residual between the actual vol grid and a PCA-reconstructed model of it risks being a disguised rates trade rather than a genuine vol trade. What is the primer's proposed fix?
3. An investor believes near-term (3-month) yields are likely to rise but is close to neutral on the 1-year horizon. Using the calendar-spread logic in ②/③ (buy 3m10y payers financed by selling 1y10y payers), explain the resulting position's net delta, gamma, and vega, and why the position is described as having "unfavorable carry" if the term structure of vol is upward sloping.
4. Using the correlation formula for a 2s10s curve cap in ③, explain why an investor choosing between a conditional bear-steepener (buy 1y10y payers, sell 1y2y payers) and an outright curve cap is implicitly taking two different views — one that requires a correlation assumption and one that does not.

---

## ⑨ Unit Summary

The single most important idea in this unit is that an option's price *is* a statement about the assumed width of the probability distribution of its underlying — volatility and option value are two expressions of the same information — and that the observed swaption grid, despite having 70-80 individually tradable points, is governed by a small number of interpretable "rotations" (level, gamma/vega, left/right curve, skew) that map cleanly onto identifiable participant flows (fast-money Fed views, programmatic gamma selling, MBS/GSE hedging, Formosa issuance) and onto the same macro cycle stages that drive the cash yield curve itself. Understanding these rotations — and the structural asymmetry between negative-carry vol buying and positive-carry vol selling that makes dealers the market's central liquidity providers — is what lets a rates professional translate a directional or curve view into a properly-Greeked options structure rather than simply buying or selling outright duration.

---

## ⑩ Next Unit Preview

R05 returns to the cash Treasury curve with a full **relative-value (RV) toolkit** — Z-scores, curve spreads, spline methods, PCA on yields (rather than vol), and carry-and-rolldown analysis — providing the cash-market complement to this unit's volatility-market framework and completing the US Rates funding/vol/RV sequence.
