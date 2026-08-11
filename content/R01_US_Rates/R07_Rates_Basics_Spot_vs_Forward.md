# R07. Rates Basics: Spot vs. Forward

**Module**: R01 US Rates ｜ **Est. Time**: 20 min ｜ **Source**: BofA Global Research (Ralph Axel), *"Rates basics: spot vs forward"*, US Rates Watch, 15 February 2024 ｜ **Source File**: sources/BofA 全球利率手册（报告）/US Rates/BofA General--Rates basics_spot vs forward.pdf

---

## ① Learning Objectives

- Decompose total return on a financed bond position into its carry and price-change components.
- Derive the forward price/yield as the breakeven level at which a financed position earns exactly zero total return.
- Apply the forward-breakeven framework to single-bond trades and duration-weighted curve trades (e.g., a 5s30s steepener).
- Explain why forward rates are the building blocks of the entire term structure, and when trading a specific forward (e.g., 5y5y) is preferable to trading a spot rate.
- Distinguish forward breakeven from rolldown, and identify when the rolldown scenario is a reasonable base case.

---

## ② Key Concepts

【Primer Core Content】

**Total return has two parts.** Any financed long bond position generates a return equal to **carry** (the yield on the bond minus the financing rate paid to hold it) plus the **price change** driven by yield moves over the holding period. If financing is done in the overnight repo market, carry is only known in retrospect, since it accumulates at whatever the overnight repo/Fed-policy rate path turns out to be. If financing is instead locked in as a fixed **term repo rate** for the full holding period, carry becomes known and fixed at trade inception — only the price-change component remains uncertain.

**The forward price/yield is a breakeven, not a forecast.** Once carry is locked in via term financing, one can solve for the specific price change that would make total return exactly zero over the horizon — this breakeven price (or yield) is, by definition, today's forward price (or yield) for that bond at that horizon. If carry is negative (the bond's yield is below the financing rate, as was the case for the 5-year Treasury in the primer's February 2024 snapshot), the bond must **rally** to offset the carry drag before breaking even, so the forward yield sits *below* the spot yield. If carry is positive, the forward yield sits *above* spot. In the primer's example: 5y spot yield 4.15% vs. 1y forward yield 3.93% (a 22bp rally needed to break even, given 1y financing at 4.91% against a 4.15% coupon yield), while the 30y needed only a 3bp rally to break even given its much smaller yield/financing gap. **Higher-duration bonds generically show smaller forward breakevens relative to their return volatility** — the 22bp 5y breakeven was about 30% of a one-standard-deviation annual yield move, while the 3bp 30y breakeven was only about 6% of its comparable standard deviation, meaning the 30y forward is a "smaller ask" relative to typical volatility.

![Spot and forward yield levels for 5y/30y Treasuries with o/n and 1y financing rates](assets/r01/r07_fig1_spot_forward_table.png)

*Figure R07-1. The primer's worked snapshot (9 Feb 2024): 5y spot 4.15% vs. 1y forward 3.93% (needs to rally 22bp to break even), 30y spot 4.38% vs. forward 4.35% (needs only 3bp), with the 5-30 slope itself forward-priced to steepen from 23bp spot to 42bp forward — the source numbers behind every example in this unit. Source: BofA Global Research — reproduced from the source primer, p.2.*

**Curve trades have forward breakevens too.** A duration-weighted 5s30s steepener (long 5y, short 30y) has its own combined breakeven: if the 5y needs to rally more than 22bp and the 30y must not rally by more than 3bp to each individually break even, the *curve* must steepen by at least 19bp (22bp − 3bp) over the horizon to be profitable — this is a negative-carry trade with a defined threshold. Crucially, if the position is duration-weighted, the P&L depends only on the *change in slope*, not on which leg of the curve moves; if it is not duration-weighted, the two legs' individual yield changes matter separately.

**Forwards are the literal building blocks of the term structure.** Because of compounding and no-arbitrage, a 2-year rate must equal the compounded value of the spot 1-year rate and the 1-year-forward 1-year rate (the "1y1y"); a 10-year rate must equal the spot 1-year compounded with nine sequential 1-year forwards (1y1y, 2y1y, …, 9y1y); and ultimately the entire curve decomposes into a chain of forward *overnight* rates. This means the observed term structure is not an independent object — it is mechanically pinned down by the market's forward-rate expectations (whether those forwards represent pure rate expectations or embed a term premium does not change the arithmetic identity). Because term repo financing for Treasuries realistically only extends out to a few months in practice (rarely beyond ~3 months, occasionally to 5 years), the **swaps market** is the natural venue for expressing views on forwards further out the curve — a 5y5y swap rate or a 10y20y swap rate can be traded directly, in a way a genuinely term-financed 5y-forward Treasury position cannot.

**Isolating a forward view from a spot view.** Because forwards are building blocks, trading the spot 10-year rate is *simultaneously* a bet on the spot 5-year rate (heavily influenced by near-term Fed-cut timing) and the 5y5y forward rate (more closely tied to the eventual terminal/neutral rate). An investor with a strong view only on the terminal-rate-driven 5y5y forward, but no particular view on the near-term 5-year, is better served trading the 5y5y forward directly than trading the spot 10y, which bundles both views together.

**Rolldown is a distinct, separate concept.** Rolldown describes the scenario where the *spot curve itself does not change* as time passes — under this assumption, today's 3-year yield becomes tomorrow's (one year hence) 2-year yield, mechanically generating a price gain (if the curve is upward-sloping) purely from time passing with an unchanged curve shape. This is a different scenario from the forward-breakeven scenario (which assumes the market's forward curve is realized) — the two coincide only when the forward curve happens to imply an unchanged spot curve, which is generally not the case when the Fed is actively repricing. Rolldown is considered a more reasonable base-case assumption specifically when the Fed is firmly on hold and near-term policy uncertainty is low.

---

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) Total return decomposition**
$$
\text{Total Return} = \text{Carry} + \text{Price Return}, \qquad \text{Carry} = y_{\text{bond}} - r_{\text{financing}}
$$

**(2) Forward yield as the zero-total-return breakeven**
Solving Total Return $=0$ for the required price/yield change over horizon $h$ defines the forward yield $f_h$:
$$
f_h \;=\; y_{\text{spot}} \;-\; \underbrace{(y_{\text{spot}} - r_h)}_{\text{carry over } h} \times D^{-1}_{\text{approx.}}
$$
More simply and as used in the primer: if carry over the horizon is negative, $f_h < y_{\text{spot}}$ (needs to rally to break even); if carry is positive, $f_h > y_{\text{spot}}$.

**(3) Curve-trade breakeven**
For a duration-weighted steepener between two bonds \$A\$ (long) and $B$ (short) financed at the same term rate $r_h$:
$$
\text{Breakeven steepening} = (y_{A,\text{spot}} - f_{A,h}) - (y_{B,\text{spot}} - f_{B,h})
$$
Using the primer's 5s30s numbers: $22\text{bp} - 3\text{bp} = 19\text{bp}$ of required steepening over the 1-year horizon to break even — consistent with the observed spot 5-30 slope of 23bp widening to a forward 5-30 slope of 42bp (i.e., the curve is priced to steepen 19bp over the year under the no-arbitrage forward path itself).

**(4) The three rolldown/carry identities (worked for a 5-year note)**

| Quantity | Formula |
|---|---|
| 1y rolldown | $y_{5y,\text{spot}} - y_{4y,\text{spot}}$ |
| 1y carry breakeven | $y_{5y,\text{spot}} - f_{1y4y}$ |
| 1y carry + rolldown | $y_{4y,\text{spot}} - f_{1y4y}$ |

The same three identities apply at any horizon — the primer gives the 3-month analogues for a 5y note as $y_{5y} - y_{4.75y}$ (3m rolldown), $y_{5y} - f_{3m,4.75y}$ (3m carry breakeven), and $y_{4.75y} - f_{3m,4.75y}$ (3m carry + rolldown).

| Symbol | Meaning |
|---|---|
| $y_{n\text{y},\text{spot}}$ | Spot yield of the $n$-year bond today |
| $f_{h,n\text{y}}$ / $f_{n\text{y}n'\text{y}}$ | Forward yield of the $n$-year (or $n'$-year) bond, $h$ (or $n$) years forward |
| $r_h$ | Term financing rate over horizon $h$ |
| $D$ | Approximate duration (used loosely to convert yield breakeven to price breakeven) |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- The forward-as-building-block identity here is the identical no-arbitrage relationship used in **R06 (Fixed vs. Float)** to argue that a fixed swap rate equals the average of expected floating rates — R06 applies the identity to a financing/hedging *decision*, R07 applies it to *pricing* a specific trade's breakeven.
- The negative-carry environment described here (5y yield below 1y financing cost) is a direct consequence of an inverted-to-flat front end driven by Fed policy — understanding the IORB/SOFR corridor from **R01 (Fed Policy Plumbing & Balance Sheet)** clarifies exactly why term repo financing (tied to expected SOFR) was priced at 4.91% against a lower 5y coupon yield of 4.15% in this snapshot.
- The distinction between "trading the forward" and "trading the spot" (the 5y5y vs. 10y example) is a foundational relative-value concept that recurs throughout curve and butterfly trading — it is the rationale behind decomposing any spot curve position into its embedded forward exposures before sizing a trade.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- Relative-value desks routinely check whether a term financing rate (e.g., 1y SOFR) looks "too high" or "too low" relative to their own Fed-path view before choosing between rolling overnight repo and locking in term financing — this is the practical, day-to-day version of the spot-vs-forward decision described in ②.
- For curve trades, desks explicitly quote and monitor the **duration-weighted breakeven steepening/flattening** threshold (as in the 5s30s example) rather than just the spot slope, because a curve trade's true cost of carry is invisible if one looks only at the spot curve — the position can be underwater on carry even while the spot curve looks attractively wide.
- Desks isolating a single-factor rate view (e.g., "I think the eventual Fed terminal rate is too low") deliberately trade the specific forward that isolates that view (a 5y5y or a 10y10y) rather than the corresponding spot rate, precisely to avoid taking on an unwanted, bundled near-term-path exposure.

---

## ⑥ China Market Comparison

- **China's repo-financing market lacks a genuine term structure at the length needed for forward-breakeven analysis.** Onshore bond-financing (回购) is heavily concentrated in overnight and 7-day tenors (R001/R007, DR001/DR007); a liquid multi-year term repo market comparable to US term-repo financing (which itself is described here as rarely extending beyond a few months) simply does not exist onshore in the form needed to lock in genuine multi-year carry the way this primer's framework assumes.
- **CGB futures substitute for some of what forwards do in the US market.** Because a deep swaps or term-repo market for expressing multi-year forward views is underdeveloped onshore, Chinese fixed-income desks more often use **China Government Bond futures** (2Y/5Y/10Y/30Y contracts on CFFEX) to express curve and duration views — the futures' implied repo/basis mechanics play a partially analogous role to Treasury forwards, though the underlying no-arbitrage machinery (cheapest-to-deliver, conversion factors) is materially different from the clean carry/forward identity in this primer.
- **The FR007 swap curve is the closest onshore analogue to the US swaps-market forward extension** described in ② (using swaps to reach forwards further out than term repo allows) — FR007 IRS liquidity extends the practical forward-view horizon somewhat, but tenor depth and two-way liquidity remain far shallower than the US swap curve, particularly beyond 5 years.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| Carry vs. price return | Carry is the yield-minus-financing income earned by holding the position; price return is the mark-to-market gain/loss from yield changes — total return is the sum, and only carry can be locked in ex-ante via term financing |
| Forward rate vs. rate forecast | The forward rate is a mechanical breakeven derived from spot yields and term financing costs, not a market prediction of where rates will actually be — a forward can be "wrong" as a forecast while still being the correct breakeven for trade evaluation |
| Forward breakeven vs. rolldown | Forward breakeven assumes the market's forward path is realized; rolldown assumes the spot curve itself stays unchanged over time — these are different scenarios that only coincide when the forward curve happens to imply no change in the spot curve |
| Duration-weighted vs. non-duration-weighted curve trade | A duration-weighted trade's P&L depends only on the *change in slope*; a non-duration-weighted trade's P&L depends on each leg's yield change separately, even if the slope is unchanged |
| Trading the spot rate vs. trading the specific forward | Trading a spot $n$-year rate bundles every shorter-horizon forward embedded in it; trading a specific forward (e.g., 5y5y) isolates only that segment of the curve, avoiding unwanted exposure to nearer-term forwards |

---

## ⑧ Discussion Questions

1. A 5-year Treasury yields 4.15% and 1-year term financing costs 4.91%. Using the carry/forward relationship in ③, explain precisely why the 1-year forward yield on this note must be *below* 4.15%, and what would have to be true of the term financing rate for the forward yield to instead sit *above* spot.
2. You have a strong view that the Fed's ultimate terminal rate is too low in current market pricing, but no particular view on the timing of the first cut. Using the building-blocks logic in ②, explain why trading the 5y5y forward is a cleaner expression of this view than trading the spot 10-year Treasury.
3. A 5-30 duration-weighted steepener requires 19bp of steepening to break even over 1 year (per the worked example in ③). If the curve does not move at all over the year, does the trade lose money, make money, or break even — and why?
4. Explain why China's shallower term-repo and swap markets make the clean spot-vs-forward breakeven framework in this unit harder to apply directly to onshore CGB relative-value trades, and what onshore instrument comes closest to filling that gap.

---

## ⑨ Unit Summary

The single most important idea in this unit is that the forward rate is not a forecast but a mechanically derived **breakeven**: it is the exact price or yield level at which a term-financed position earns zero total return, obtained by netting the bond's carry against the term financing cost, and this same no-arbitrage logic — applied recursively — is what pins the entire term structure together as a chain of forward overnight rates. Whether evaluating a single bond trade, a duration-weighted curve trade, or deciding whether to express a view via the spot rate or an isolated forward, the practitioner's task is always the same: identify the carry, solve for the breakeven, and only then judge whether one's own view on rates clears that specific hurdle.

---

## ⑩ Next Unit Preview

The next unit continues the US Rates general-topics sequence, turning from the mechanics of pricing bond trades to the primary market: how US Treasury auctions are structured, priced, and read for signals of demand strength.
