# R21. Technical Strategy: A Field Guide

**Module**: R06 Technicals ｜ **Est. Time**: 90 min ｜ **Source**: BofA Global Research (Paul Ciana, CMT; Stephen Suttmeier, CFA, CMT), *"Technicals Explained: In 2025, get to know technical strategy"*, Primer, 14 January 2025 ｜ **Source File**: sources/BofA 全球利率手册（报告）/Technicals/BofA In 2025 get to know technical strategy.pdf

---

## ① Learning Objectives

- Define technical analysis in BofA's own terms (market data → objective visualization → mathematics → investor behavior/supply-demand → forecasting) and explain why price, not narrative, is the technician's primary input.
- Recognize and apply the ~11 most commonly used technical tools in rates and cross-asset commentary — trend lines, support/resistance, moving average crosses, RSI, MACD, Bollinger Bands, Fibonacci retracements/extensions, and the head-and-shoulders/double-top-bottom/cup-and-handle chart patterns — out of the ~34 tools and frameworks covered in the full 167-page primer.
- Read a moving-average cross, an RSI/MACD divergence, and a Bollinger Band squeeze/breakout, and state what each is signaling about trend, momentum, and volatility respectively.
- Calculate a Fibonacci retracement level and a measured-move price target from a chart pattern, by hand, given a swing high and swing low.
- Understand why technical signals are used as confirmation/timing overlays on rates desks rather than as standalone forecasting tools, and how to combine multiple indicators into a single "weight of evidence" read.

---

## ② Key Concepts

【Primer Core Content】

**Curation note.** BofA's full primer is a 167-page, ~34-topic survey spanning candlestick patterns, six categories of moving averages, nine momentum/oscillator indicators (RSI, Williams %R, MACD, Stochastics, DMI+ADX, Ichimoku, Average True Range, TD Sequential, Bloomberg's proprietary indicators), Fibonacci tools, Elliott Wave, digital-asset technicals, relative-rotation graphs, market breadth, Dow Theory, and four separate seasonality/cycle studies (macro seasonality, the Presidential Cycle, the "January Barometer," and "Sell in May"). Reproducing all 34 at unit depth would make this single unit unusably bloated for a survey primer. This unit curates the ~11 tools most decision-relevant to a rates/bond desk — the ones actually referenced in day-to-day rates strategy notes — and treats each with genuine definitional and mechanical depth. Readers who want full coverage of the remaining ~23 topics (Ichimoku, DMI+ADX, TD Sequential, Elliott Wave detail, market breadth, Dow Theory, the Presidential Cycle, etc.) should use the "Open source PDF" link on this unit to go to the original.

**What technical analysis is, in BofA's definition.** The primer defines technical analysis as "the extraction of information from market data into objective visualizations primarily through the use of charts and mathematics with an emphasis on investor behavior and supply and demand to explain the current and anticipate the future path of markets." Five components follow from this: **market data** (price first, then volume, open interest, breadth, spreads, ratios, yields, volatility); **objective visualizations** (a clear chart, not an overloaded one — the primer explicitly warns against stacking too many indicators at once); **mathematics** (every indicator has a formula behind it — technical analysis is not chart-gazing); **investor behavior/supply-demand** (patterns and indicators are proxies for aggregate buyer/seller conviction, not mystical shapes); and **forecasting** (the end goal is a risk/reward-defined trade or investment decision, not merely a description of the past).

**Support and resistance — the supply/demand skeleton underneath every other tool.** Support is a price level where buyers overwhelm sellers and a decline halts; resistance is the mirror image on rallies. Price lows/troughs are candidate support, price highs/peaks are candidate resistance, and the sequence of these levels defines the trend: rising lows and highs = uptrend, falling lows and highs = downtrend, level-bound lows and highs = a trading range. A critical mechanical property: **a broken support or resistance level tends to reverse role** — broken resistance becomes new support ("sell the rallies" flips to "buy the dips") and broken support becomes new resistance (the reverse). The primer gives four criteria for how significant a given support/resistance zone is: **time** (longer-duration, higher-timeframe levels matter more than intraday ones), **tests** (more touches without a decisive break = stronger), **depth** (a wider congestion band, e.g. 3–4% of price, is stronger than a 1% band), and **volume** (higher transaction volume within the zone signals greater investor commitment to that level).

**Trend lines.** A trend line is a sloped line connecting successive lows (uptrend support) or successive highs (downtrend resistance), and it serves four purposes: estimating support/resistance for a pullback or relief rally, constructing a parallel channel line, and — when broken — adding to the evidence that the trend has changed (and, like horizontal support/resistance, a broken trend line can flip roles to become resistance). Quality criteria for a trend line: multiple touch points spaced out in time, longer duration/age, a moderate slope (the primer suggests 30–50 degrees — too steep breaks early, too flat gives weak signals), and for very extended trends, cross-checking on both arithmetic and logarithmic price scales. A trend-line break is considered more "qualified" if it satisfies several of: a close ≥1% through the line, above-average volume, consecutive closes beyond the line, a failed retest of the line afterward (ideally on light volume), and a break larger than the security's **Average True Range (ATR)** — a volatility measure defined in ③.

**Moving averages and the golden/death cross.** A **simple moving average (SMA)** is an equal-weighted average of the last *x* closing prices; an **exponential moving average (EMA)** weights recent prices more heavily and therefore reacts faster to new information. The 50-day and 200-day SMAs are the most widely quoted pair: the **golden cross** (50-day SMA crosses above the 200-day) signals a shift toward an uptrend; the **death cross** (50-day crosses below the 200-day) signals the opposite — and the primer notes these crosses are watched across asset classes, including bond futures and FX, as a rough risk-on/risk-off read, not only for equities. Shorter SMA sets (5/10/15/20/30/50-day) are used for faster, more tactical time frames.

**Momentum indicators — RSI, Williams %R, MACD.** The **Relative Strength Index (RSI)** is, per BofA's own indicator-popularity survey, the single most-used technical indicator on the Bloomberg terminal (ahead of MACD and Bollinger Bands), and it measures momentum by comparing the average magnitude of up periods to down periods over a lookback (commonly 14 days), normalized to 0–100. Readings above 70 are conventionally "overbought," below 30 "oversold" — but the primer is explicit that these labels describe how far/fast a move has gone, not necessarily an imminent reversal, and recommends **shifting the overbought/oversold bands with the prevailing trend** (40–80 in an uptrend, 20–60 in a downtrend) rather than using a fixed 30/70 in a trending market. The most valuable RSI signal is **divergence**: price makes a lower low while RSI makes a higher low (bullish divergence), or price makes a higher high while RSI makes a lower high (bearish divergence) — the primer's preferred, higher-conviction version is a **three-troughed** or **three-peaked** divergence (three successive price extremes with progressively less extreme RSI readings). **Williams %R** is a related 0 to −100 oscillator (above −20 overbought, below −80 oversold) measuring where the current close sits within the recent high-low range; BofA prefers a 28-day lookback over the standard 14-day. **MACD** (Moving Average Convergence Divergence) improves on the lag of waiting for a moving-average cross by tracking the *spread* between two EMAs (conventionally 12- and 26-period) against a smoothed average of that spread (the 9-period EMA "signal line") — a cross of the MACD line above/below its signal line, especially when combined with the MACD line crossing zero, generates earlier trend-turn signals than a raw moving-average cross, and MACD/price divergence is read the same way as RSI divergence.

**Bollinger Bands.** The third most popular indicator (after MACD and RSI, per the same BofA usage survey), a Bollinger Band plots a moving average (conventionally 20-period) with an upper and lower band each set two standard deviations away, plus two derived oscillators: **bandwidth** (the distance between the bands, signaling whether volatility is compressed or expanded) and **%B** (where price sits relative to the bands: >1 above the upper band, 0–1 between the average and upper band's midpoint scaling, <0 below the lower band). The bands serve a dual function: in range-bound conditions price oscillates between them (a **mean-reversion** signal, sell near the upper band/buy near the lower band), while a breakout through a band **after a period of unusually narrow bandwidth** signals the start of a new trend that should be traded in the breakout's direction until bands become excessively wide (at which point the trend is often exhausted).

**Chart patterns: head-and-shoulders, double top/bottom, cup-and-handle.** A **head-and-shoulders top** requires a prior uptrend, three peaks (left shoulder, head — always the highest, right shoulder — ideally lower than or similar to the left), a **neckline** drawn through the two intervening troughs (slightly positive-to-flat slope for a top pattern), and a decisive break of the neckline on above-average volume to confirm. Ideal volume behavior mirrors the pattern's supply/demand story: light volume into the head, rising volume into the second trough, light volume into the right shoulder, heavy volume through the neckline break. A **double top** forms when price tests the same high twice and then breaks below the intervening trough; a **double bottom** is the mirror image at a low; in both cases the pattern's height projected from the breakout point gives the initial target, and the primer suggests scaling into a position in thirds (on the second failed test, on the confirmed break, and on a retest of the breakout level). A **cup-and-handle** (introduced by William O'Neil in 1988) is a bullish continuation pattern: a "U"-shaped **cup** correction followed by a smaller "u"-shaped **handle** pullback that should retrace no more than 38.2–50% of the cup's rally, confirmed by a breakout above the cup's starting high, ideally with volume declining through the handle and expanding on the breakout.

---

![Support & resistance as supply and demand (BofA)](assets/r06/r21_fig1_support_resistance.png)

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) Relative Strength Index (RSI).** RSI compares average gains to average losses over a lookback window $n$ (BofA's standard reference is 14 periods):
$$
RS = \frac{\text{Average Gain over } n \text{ periods}}{\text{Average Loss over } n \text{ periods}}, \qquad RSI = 100 - \frac{100}{1+RS}
$$
This normalizes RSI to a 0–100 band; the primer's convention is >70 = overbought, <30 = oversold in a non-trending market, shifted to 40–80 / 20–60 when a clear trend is present.

**(2) MACD (Moving Average Convergence Divergence).**
$$
MACD_t = EMA_{12}(P_t) - EMA_{26}(P_t), \qquad \text{Signal}_t = EMA_9(MACD_t), \qquad \text{Histogram}_t = MACD_t - \text{Signal}_t
$$
A bullish cross occurs when $MACD_t$ crosses above $\text{Signal}_t$ while both are below zero; a bearish cross when $MACD_t$ crosses below $\text{Signal}_t$ while both are above zero. A zero-line cross of $MACD_t$ itself is equivalent to the underlying 12- and 26-period EMAs crossing on the price chart.

**(3) Bollinger Bands.**
$$
\text{Middle Band} = SMA_{20}(P_t), \qquad \text{Upper} = SMA_{20}(P_t) + 2\sigma_{20}, \qquad \text{Lower} = SMA_{20}(P_t) - 2\sigma_{20}
$$
$$
\text{Bandwidth}_t = \frac{\text{Upper}_t - \text{Lower}_t}{\text{Middle}_t}, \qquad \%B_t = \frac{P_t - \text{Lower}_t}{\text{Upper}_t - \text{Lower}_t}
$$
where $\sigma_{20}$ is the 20-period rolling standard deviation of price. $\%B > 1$ means price trades above the upper band; $\%B < 0$ means price trades below the lower band.

**(4) Average True Range (ATR).** True range for period $t$ takes the largest of three measures, then ATR smooths it over $n$ periods (BofA's trend-line-break example uses a 5-period ATR):
$$
TR_t = \max\big(H_t - L_t,\; |H_t - C_{t-1}|,\; |L_t - C_{t-1}|\big), \qquad ATR_n = \frac{1}{n}\sum_{i=0}^{n-1} TR_{t-i}
$$

**(5) Fibonacci retracement and extension.** Ratios derive from the Fibonacci sequence $0,1,1,2,3,5,8,13,21,34,55,89,144,\dots$ (each term the sum of the prior two). Dividing adjacent/near-adjacent terms yields the key ratios: \$89/144 = 0.618\$ (the "golden ratio," most significant), \$55/144 = 0.382\$, plus secondary ratios $0.236$, $0.5$, and $0.764$. For a prior move from low $L$ to high $H$ (or vice versa), the retracement level at ratio $r$ is:
$$
\text{Retracement}(r) = H - r\,(H - L) \quad \text{(retracing an uptrend down)}
$$
$$
\text{Retracement}(r) = L + r\,(H - L) \quad \text{(retracing a downtrend up)}
$$
Worked example from the primer: S&P 500 head-and-shoulders low of 666.79 (2009) to head-and-shoulders high of 1576.09 (2007) gives a decline of 909.30; the $61.8\%$ retracement of that decline is $0.618 \times 909.30 + 666.79 \approx 1228.7$, which the 2010 rally high (1220) approximated closely.

**(6) Measured-move / pattern-height price target.** For a head-and-shoulders (or double top/bottom), take the vertical distance from the pattern's extreme (head, or either of the two equal tops/bottoms) to the neckline/breakout level, then project that distance from the breakout point in the direction of the break:
$$
\text{Target} = \text{Breakout Level} \mp \big(\text{Pattern Extreme} - \text{Neckline}\big)
$$
(subtract for a top pattern breaking down, add for a bottom pattern breaking up). Fibonacci extension ratios (100%, 161.8%, 261.8%) are commonly layered on the same measured-move framework to generate a range of targets rather than a single point estimate.

| Symbol | Meaning |
|---|---|
| $RS$, $RSI$ | Relative strength ratio and normalized 0–100 Relative Strength Index |
| $EMA_n(P_t)$ | Exponential moving average of price over $n$ periods |
| $SMA_n(P_t)$ | Simple moving average of price over $n$ periods |
| $\sigma_{20}$ | 20-period rolling standard deviation of price |
| $\%B$ | Position of price within the Bollinger Band range |
| $TR_t$, $ATR_n$ | True range at time $t$; average true range over $n$ periods |
| $H, L$ | Swing high / swing low anchoring a Fibonacci retracement |
| $r$ | Fibonacci ratio (0.236, 0.382, 0.5, 0.618, 0.764) |

---

![DXY price trend after moving-average golden/death crosses (BofA)](assets/r06/r21_fig2_dxy_crossover.png)

## ④ Extended Theory & Cross-References

【Extended Content】

- **Why technical analysis works better in liquid, momentum-prone markets.** Academic behavioral finance attributes technical patterns' partial persistence to underreaction/overreaction dynamics, herding, and anchoring — effects that are strongest in markets with large, diverse, sentiment-driven participant bases (equities, FX, rates futures) and weakest in markets dominated by mechanical, non-discretionary flows. Rates futures (UST, JGB, Bund futures) are a favorable environment for chartism precisely because they combine deep liquidity, a broad mix of systematic (CTA/trend-following) and discretionary participants, and highly visible round-number/psychological levels (e.g. 4.00% on the UST 10Y) that become self-fulfilling support/resistance simply because many participants watch the same level.
- **Divergence-based momentum signals connect to a broader "exhaustion" literature.** RSI/MACD divergence is a specific case of the general principle that price trends require increasing momentum to sustain themselves; when new price extremes are reached with decreasing momentum, the marginal buyer (or seller) is running out, which is the same underlying logic used in options-market "gamma exhaustion" and in credit-market "spread momentum" indicators used in some rates/credit relative-value work.
- **Fibonacci's appeal is partly aesthetic/numerological and this is a genuine methodological debate.** The 61.8% ratio's ubiquity in nature and art gives it rhetorical appeal, but critics note that with five or six commonly-used retracement levels spanning almost the entire 0–100% range, some level is almost always "near" wherever price ends up — a criticism technicians answer by requiring **confluence** (multiple independent tools — a Fibonacci level, a moving average, a trend line — converging on the same price) before treating a level as high-conviction, exactly as BofA's own head-and-shoulders example layers a 200-week SMA, a trend line, and a Fibonacci retracement together.
- **This unit is the technical-toolkit prerequisite for R22 (Bond Market Seasonality)** — R22 documents calendar-based patterns that rates desks often overlay on top of the trend/momentum/pattern signals introduced here, and some of R22's findings (e.g. the November US curve-flattening tendency) are frequently illustrated with the trend-line and moving-average tools from this unit.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- Technical signals on a rates desk are almost always used as a **timing overlay on top of a fundamental view**, not a substitute for one — a desk that is fundamentally bullish duration will use a Fibonacci retracement or an RSI oversold reading to decide *when* and at *what level* to add risk, rather than letting the indicator generate the directional view itself.
- **Multiple-indicator confluence** is the standard risk-management discipline: BofA's own worked examples repeatedly stack a moving average, a trend line, a momentum divergence, and a Fibonacci level on the same chart before calling a turning point — a single indicator flashing a signal in isolation is treated as low-conviction noise, not a trade trigger.
- A well-known pitfall is **curve-fitting/optimizing indicator parameters to past data** (e.g. tuning RSI to a non-standard lookback until it "would have worked" on the last six months) — parameters like the 14-day RSI, 12/26/9 MACD, and 20-day/2-std-dev Bollinger Band are conventions precisely because they are widely watched by other market participants, which is part of *why* they work as self-fulfilling levels; a bespoke, over-fitted parameter loses that crowd-behavior benefit even if it backtests better.
- Desks typically also **respect the trend-line/support-resistance role-reversal rule** operationally: once a level breaks, the "buy the dips" or "sell the rallies" playbook for that instrument flips immediately, and continuing to fade the old range after a confirmed break (waiting for a retest that never comes, or comes and fails) is one of the most common ways discretionary technical traders give back gains.

---

![US 10-year yield average seasonality (BofA)](assets/r06/r21_fig3_us10y_seasonality.png)

## ⑥ China Market Comparison

- **Chartism is widely if informally used by China interbank bond traders, especially around T-bond futures.** Moving-average crosses, trend-line breaks, and RSI/MACD readings on the 10-year China Government Bond futures (T contract) and the CTD (cheapest-to-deliver) basis are routinely referenced in sell-side morning notes and trader WeChat groups, even though the practice is far less formally documented or academically studied than in developed markets — round-number yield levels (e.g. 10Y CGB at 2.00%, or 2.50%) function very similarly to the psychological levels BofA describes for UST, becoming self-fulfilling because so many desks watch the same number.
- **China's bond market shows genuine, distinct seasonal/calendar patterns analogous to but structurally different from the developed-market seasonality in R22** — most notably a **quarter-end (and especially year-end) regulatory-driven richening in repo and short-end funding**, driven by bank balance-sheet window-dressing for regulatory reporting (loan-to-deposit ratios, MPA broad credit assessment, capital adequacy snapshots), which is mechanically similar to the Germany GC-vs-OIS quarter-end richening described in R22 but driven by Chinese-specific regulatory dates rather than G-SII/leverage-ratio reporting.
- **Chinese New Year creates a liquidity seasonality with no developed-market analogue in this primer**: PBOC typically injects large-scale liquidity (reverse repo, MLF) ahead of the holiday to accommodate a spike in cash demand, and bond yields/repo rates often show a distinctive pre-holiday richening and post-holiday reversal pattern tied to the lunar calendar rather than the fixed Gregorian-calendar months BofA studies (January/February/etc.) — a genuinely useful reminder that "seasonality" in China requires a lunar-adjusted lens that a naive month-by-month replication of BofA's US/EU/UK/CAD/AUD/JPY methodology would miss.
- **The "开门红" (new-year credit-season) effect** — banks front-loading loan and often bond-investment activity in January to hit early-year volume targets — is a China-specific analogue to the primer's observation that US bank buying is strongest in November; both reflect institutional calendar incentives (fiscal year-end positioning in the US case, annual credit-planning cycles in China) driving predictable, non-fundamental flow seasonality that a technical/flow-aware trader should distinguish from genuine information-driven moves.

---

!['Sell in May and go away' monthly SPX seasonality evidence (BofA)](assets/r06/r21_fig4_sell_in_may.png)

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| Support/resistance vs. trend line | Support/resistance are horizontal (or near-horizontal) price zones defined by prior turning points; a trend line is a *sloped* line connecting a sequence of successive lows or highs — both can reverse role once broken, but a trend line additionally encodes the *rate* of the trend, not just a static level |
| SMA vs. EMA | SMA weights every period in the lookback equally; EMA weights recent data more heavily and therefore turns faster — MACD is built from EMAs specifically because the primer wants an *earlier* signal than a slower SMA cross would give |
| RSI vs. MACD | RSI measures the magnitude of momentum on a bounded 0–100 scale (good for spotting overbought/oversold extremes); MACD measures the *spread between two moving averages* and is unbounded, better suited to spotting early trend changes via line crosses rather than extreme readings |
| Fibonacci retracement vs. extension/projection | A retracement estimates how far price pulls back *within* a completed prior move (uses ratios like 38.2%/61.8% applied between the swing high and low); an extension/projection estimates a target *beyond* the pattern using the same ratios but measured from a breakout point, for when price moves into new territory |
| Golden cross vs. bullish MACD cross | Golden cross = 50-day SMA crosses above the 200-day SMA, a slower, higher-conviction trend-following signal; bullish MACD cross = the faster 12/26 EMA spread crosses above its own 9-period signal line — MACD is explicitly designed to fire earlier than a golden/death cross would |

---

## ⑧ Discussion Questions

1. A 10Y government bond yield forms three successive lower lows while RSI forms three successive higher lows, and the third low coincides with a completed double-bottom chart pattern. Using the concepts in ② and ③, explain what signal this confluence represents and how you would set an initial price target.
2. Bollinger Bands on a bond future have been unusually narrow (bandwidth well below its own moving average) for two weeks, and price has just closed outside the upper band. Using the Bollinger Band mechanics in ②/③, explain whether this is more consistent with a mean-reversion trade or a breakout trade, and what would make you change your mind.
3. Explain why the golden cross/death cross (50-day/200-day SMA) and a bullish/bearish MACD cross can, in principle, give conflicting signals on the same chart at the same time, and which one you would weight more heavily for a two-week tactical trade versus a six-month strategic position.
4. A Chinese rates trader argues that round-number CGB yield levels (e.g. 2.50%) act as genuine support/resistance "because everyone watches them," while a skeptical colleague argues this is just confirmation bias. Using the "time/tests/depth/volume" significance criteria from ②, describe what data you would actually check to adjudicate this disagreement.

---

## ⑨ Unit Summary

This unit's single most important idea is that every technical tool — trend lines, moving averages, RSI, MACD, Bollinger Bands, Fibonacci levels, and chart patterns like head-and-shoulders — is ultimately a different mathematical lens on the same underlying supply-and-demand story that support and resistance describe directly: price levels where buyer and seller conviction visibly shift. No single indicator is reliable in isolation (this is why BofA's own worked examples always stack two, three, or four tools before calling a turning point), but a curated core toolkit of ~10-11 tools, applied with discipline around the recurring principles of confluence, role-reversal after a break, and momentum divergence at trend extremes, gives a rates desk a genuinely useful, quantifiable timing overlay on top of whatever fundamental view is driving the trade.

---

## ⑩ Next Unit Preview

R22 turns from tools you apply to any chart toward a specific, statistically documented pattern: bond market seasonality — the calendar-based tendencies (month-of-year, quarter-end, and holiday effects) that BofA has measured across US, EU, UK, Canadian, Australian, and Japanese rates markets, and how they interact with the technical toolkit introduced in this unit.
