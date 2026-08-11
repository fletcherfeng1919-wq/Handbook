# R20. Welcome to the Real World: Global Inflation-Linked Primer

**Module**: R05 Global Funding and Inflation ｜ **Est. Time**: 45 min ｜ **Source**: BofA Global Research (Mark Capleton; Meghan Swiber, CFA), *"Welcome to the real world: Global inflation-linked primer"*, Global Rates Viewpoint, 24 July 2023 ｜ **Source File**: sources/BofA 全球利率手册（报告）/Global Inflation/BofA Welcome to the real world_Global inflation-linked primer.pdf

---

## ① Learning Objectives

- Explain the economic rationale for inflation-linked bonds ("linkers") from both the investor's and the sovereign issuer's perspective, and articulate the main arguments against issuing them.
- Describe the "Canadian Model" indexation mechanism precisely — reference value, base value, index ratio, and the standard indexation lag — and compute a settlement cash value from a real price and index ratio.
- Derive the Fisher equation decomposition of nominal yields into real yield and breakeven inflation, and explain the further decomposition into expectations, term premium, and liquidity premium components.
- Explain why carry is a substantially larger and more volatile driver of realized linker/breakeven returns than it is for nominal bonds, and why seasonality in the underlying CPI/HICP/RPI index is the central reason.
- Compare the US TIPS, UK linker (gilt), and Eurozone (French OAT/OATi, German Bundei, Italian BTP€i) markets on index, lag, and convention, and connect linker asset-swap/z-spread mechanics to relative-value analysis.

---

## ② Key Concepts

【Primer Core Content】

**Why inflation-linked bonds exist.** The core rationale is symmetric for both sides of the trade. An investor saves to defer *consumption*, so what ultimately matters is the future purchasing power of savings, not their nominal quantity — a bond whose cash flows are adjusted for changes in a consumer price index protects that purchasing power directly, in a way a nominal bond (or even a short-dated T-bill) cannot fully replicate. On the issuer side, a sovereign's real assets (land, infrastructure) and its tax base (income, consumption, corporate tax revenues) are — at least approximately — *real* rather than nominal, so real liabilities are argued to be the more natural match, a genuine fiscal hedge. Secondary benefits cited for issuers include lower expected debt-servicing cost (if investors pay a premium for inflation certainty), issuance diversification (lowering overall funding cost by serving different buyer clienteles), and a "credibility feedback" effect — issuing inflation-linked debt reduces a government's own temptation to inflate away its liabilities, since it would also inflate away its own bondholders' real claims equally. For investors, secondary benefits include portfolio diversification (linkers have distinct behavioral characteristics versus nominal bonds) and the ability to express explicit views on real rates and prospective inflation separately, rather than only approximately via other instruments.

**Origins and modern market size.** Inflation-indexed instruments trace as far back as 1780 (Massachusetts "depreciation notes" linked to a basket of commodities — corn, beef, wool, sole leather), and Irving Fisher — of the MV=PT quantity-of-money identity and the debt-deflation literature — is often credited as intellectual father of the asset class: he built his own wholesale-price index in the 1920s and had his own company issue an inflation-linked bond referencing it on the day it opened for business. The **modern developed-market linker era** began with the UK in 1981, followed by Australia (1983), Canada (1991), Sweden (1994), the US (1997), and France (1998, ahead of EMU), with the market-standard indexation methodology — the **"Canadian Model"** — devised by Canada for its 1991 Real Return Bond launch and subsequently adopted (with minor variations) by essentially every major developed-market issuer. As of the primer's mid-2023 snapshot, the global inflation-linked market totals roughly **\$4 trillion** (\$3.2tn developed markets, ~\$0.7tn emerging markets — Brazil the largest single EM issuer at \$325bn). Within developed markets, the **US dominates at \$1,675bn (52% of the DM market)**, followed by the Eurozone (~\$641bn, 20%) and the UK (~\$686bn, 21%) — though the UK's much longer average linker duration means it actually carries the *largest* DV01 share of the three (UK \$1,141m/bp vs. US \$1,180m/bp vs. Eurozone \$514m/bp), a reminder that market-value share and duration-risk share can diverge sharply. Within the Eurozone, France issues bonds linked to **both** domestic French CPI-ex-tobacco (OATi) and pan-Eurozone HICP-ex-tobacco (OATei), while Italy, Germany, and Spain all link solely to the Eurozone HICP-ex-tobacco index.

**Indices used, and why not all "inflation" is equal.** A good linking index should be representative, transparent, timely, non-revisable (crucial — cash amounts, once paid, cannot be clawed back), and trusted; in practice only Consumer Price Indices reliably satisfy this checklist (GDP deflators, wholesale-price indices, and wage indices have all been tried or proposed and found wanting). Critically, **different CPI variants of "the same" economy's inflation can diverge materially over time**: US TIPS index to **CPI-U NSA** (not-seasonally-adjusted), which has tended to run hotter than the PCE index the Fed actually targets for policy; UK linkers (the "new-style," post-2005 issues) index to **RPI**, which has persistently and substantially outrun UK CPI; and within the Eurozone, France's own domestic CPI-ex-tobacco has grown slightly *slower* over the long run than the pan-Eurozone HICP-ex-tobacco used for the rest of the currency union's linkers. An investor comparing "real yield" across markets must first check which specific index is being referenced.

| Market | Bond ticker | Linking index | Standard lag | Principal floor? | Quoted price |
|---|---|---|---|---|---|
| US | TII | CPI-U NSA | ~3 months | Yes | Real |
| UK (modern) | UKTI | RPI | ~3 months | **No** | Real |
| UK (legacy, 3 issues remain) | UKTI | RPI | 8 months | No | Adjusted |
| France (EU-linked) | OATei | Euro HICP ex-tobacco | ~3 months | Yes | Real |
| France (domestic) | OATi | French CPI ex-tobacco | ~3 months | Yes | Real |
| Italy | BTP€i | Euro HICP ex-tobacco | ~3 months | Yes | Real |
| Germany | DBRi (Bundei) | Euro HICP ex-tobacco | ~3 months | Yes | Real |
| Japan | JGBi | CPI ex-fresh food | modified standard | Yes | Real |
| Canada | CANRRB | CPI All-Items | ~3 months | **No** | Real |
| Australia | ACGB (CI) | CPI All | 6 months | Yes | Adjusted (coupons also floored) |

Note the **UK and Canadian markets are the notable exceptions on the principal floor** — most linker documentation guarantees redemption at no less than the original par amount even if cumulative deflation would otherwise imply a lower indexed principal; UK and Canadian linkers carry no such floor.

**Indexation mechanics — the Canadian Model in detail.** Every settlement date carries a **Reference Value**; the Reference Value at a bond's launch is its **Base Value**; and the **Index Ratio** for any date is Reference Value ÷ Base Value (an Index Ratio of 1.1000 means 10% cumulative inflation since launch). Trading happens in **"real space"**: quoted prices and yields are computed using ordinary nominal-bond conventions applied to the *real* (un-inflated) price, and cash amounts are obtained only at settlement by multiplying real quantities (price, accrued interest, coupon, redemption value) by the appropriate Index Ratio. Because CPI is published monthly and with a delay, there is an **indexation lag** — typically ~3 months — meaning, e.g., for most markets the Reference Value for 1 August is the CPI print for the preceding May. Within a month, reference values are **linearly interpolated** between the two relevant monthly CPI prints (worked numerically: for August, interpolating between the May and June US CPURNSA prints of 303.294 and 303.841, 1 August's Reference Value is exactly the May print, 303.294, phasing linearly toward the June print by month-end). A worked settlement example from the primer, using the OATei 1.85% 2027 for value 21 July 2023: real price 104.646, Index Ratio 1.31023, giving a cash value of €1m principal of €1,371,103.29, plus cash accrued interest of €23,973.62, for a total settlement value of €1,395,076.91 — illustrating exactly how the real/cash conversion works mechanically at trade settlement (matching the "Invoice" section of a Bloomberg YA screen).

**Carry — a much bigger deal for linkers than for nominal bonds.** Carry (forward yield minus spot yield) is a modest, usually smoothly-evolving consideration for nominal bonds, but for linkers it is a first-order determinant of realized performance, because monthly CPI/HICP/RPI prints are themselves volatile (seasonally and unpredictably), and that volatility feeds directly into the forward Index Ratio. Because reference values are lagged 2–3 months, near-term forward Index Ratios are frequently *already known with certainty* at the time of the carry calculation, with only the beyond-known-print horizon requiring inflation forecasts (sourced either from the inflation swap/derivatives market's implied path or from house economists' published monthly-index forecasts). The primer's UK example is stark: a short-dated UKTI 2024 saw its *quoted* real yield rise by roughly 600bp from January 2021 to mid-2023 (from about -2.87% to +3.11%), yet a long position in the bond would still have **realized close to +1,000bp of positive carry** over the same period — meaning the carry-adjusted real yield ("CARY") behaved completely differently from the naively-charted quoted real yield, and a long-breakeven position built on this bond would have made close to +900bp even though the *quoted* breakeven rate fell over the period. This is the single most important practical warning in the whole primer: **charting quoted real yields or breakevens over time, without adjusting for carry, can give a badly misleading picture of how a position actually performed** — and the effect is largest for short-dated linkers, where a change in the Index Ratio has the largest basis-point impact on price.

**Seasonality.** Because a bond's *final* Reference Value (determining redemption cash flow) depends on whichever months of the CPI cycle happen to determine its maturity-date indexation, a linker's total lifetime return depends materially on whether its maturity lands in a seasonally strong or seasonally weak part of the CPI cycle — not just on cumulative average inflation. In stylized "perfect foresight" toy models, if all annual inflation accretes in a single month (say, April) rather than smoothly, the resulting real-yield curve develops a "sawtooth" pattern by maturity date, and a linker whose final Reference Value lands on a seasonally-strong month will price to a *lower* real yield (all else equal) than one landing on a seasonally-weak month, purely as compensation. In practice, US TIPS with **15 July maturities are seasonally advantaged** (US CPI tends to be seasonally strong mid-year) and trade rich on a fitted real-yield curve as a result, while **15 April maturities are seasonally disadvantaged** (referencing January/February prints, seasonally weak) and trade cheap. The primer formalizes this via **seasonally-adjusted real yields (SARYs)**: constructing a seasonals index (analogous in construction to the CPI reference-value index itself — lagged and interpolated the same way), then computing Seasonally-Adjusted Price = Price × (seasonal index at value date ÷ seasonal index at maturity date), from which a SARY can be computed using ordinary yield math. A key caveat: seasonal patterns are not fixed forever (they evolve as consumption baskets and pricing behavior change), and Easter — whose calendar date moves year to year — is specifically flagged as a recurring complication for seasonal-adjustment models.

**Expanding Fisher — five components of the nominal yield.** Beyond the simple real-yield/breakeven split, each of the real yield and breakeven components can themselves be decomposed into an expectations component and a term-premium component (via models such as the Fed's **DKW — D'Amico, Kim, and Wei — model**), plus a fifth component, **liquidity premium**, reflecting the fact that linkers are generally less liquid than nominal government bonds and trade with a compensating premium (rising liquidity premium widens real yields and compresses breakevens, all else equal). Empirically: market-implied long-run inflation expectations have historically been notably *more stable* than survey-based measures (e.g., University of Michigan 5–10y expected inflation) — since 2022 the survey measure has run persistently elevated relative to the market-implied (DKW) measure, which the primer attributes to the bond market retaining more conviction that the Fed will ultimately deliver 2% inflation than households express in surveys. Inflation term premium has trended down from clearly positive levels in the 1980s–mid-1990s stagflation-fear era toward levels close to zero or even slightly negative more recently, consistent with markets now assigning low probability to a renewed stagflation regime. TIPS liquidity premium has spiked in every major liquidity-stress episode (the 2008 GFC, the 2020 Covid shock) but fell to some of its lowest-ever levels in mid-2021, a period when Fed QE purchases absorbed a disproportionately large share of TIPS issuance (over 80% of gross TIPS issuance across the whole QE period) alongside strong private inflation-protected-fund demand — before repricing back toward longer-run levels as the Fed's balance sheet normalized.

**Inflation derivatives — the Zero Coupon (ZC) inflation swap.** The dominant inflation derivative structure is strikingly simple relative to a standard nominal swap: a single exchange at maturity, where the fixed-rate payer pays a compounded fixed rate (the quoted swap rate at entry) and receives the cumulative realized change in the reference inflation index over the contract's life. Confusingly, the party *receiving* the (uncertain) inflation-linked leg is conventionally called the inflation "receiver" and is said to be "long inflation" — market participants use the long/short inflation language specifically to avoid the ambiguity that would otherwise arise by analogy with nominal-swap "receiver/payer" terminology. Unlike most cash linker markets, ZC inflation swaps generally carry **no deflation floor** (year-on-year inflation swaps, a less common alternative structure paying out accreted inflation annually rather than at a single final maturity, do typically carry a floor). Conventions differ by currency: the US ZC swap market uses the identical 3-month lag and linear interpolation as TIPS; Euro HICP-ex-tobacco and French CPI swaps use the same 3-month lag but do **not** interpolate through the month (a "month-end roll" instead); and UK RPI/CPI swaps use a shorter 2-month lag, also without interpolation.

**The inflation basis.** Market-implied inflation to a given horizon read off cash-bond breakevens and read off inflation swap rates are **not the same number** — the gap is the "inflation basis." Part of the gap is purely mechanical (a swap references a precise whole-year period with a single cashflow, while a bond breakeven compares two instruments with different coupon structures, durations, and possibly non-integer years to maturity), but the larger driver is behavioral: there are structurally more "natural" long-term inflation *receivers* (pension funds with explicit inflation-linked liabilities, especially in the UK) than natural payers, so the market clears either by pushing the inflation swap rate high enough to attract speculative payers, or by cash linkers cheapening enough on an asset-swap basis to attract investors willing to buy the bond and pay away the inflation — the primer's own UK example shows a 4-year inflation swap at 4.05% against a 4-year UKTI breakeven of only 3.64%, a ~41bp basis. A closely related, alternative lens on the same phenomenon is the **"iota"** — the spread between linker and nominal-bond asset-swap (z-)spreads for the same issuer, which should in principle fill the same gap, though the two basis measures do not coincide exactly in practice for the same cash-flow-timing reasons.

**Linker asset swaps and z-spreads.** As with nominal bonds, an inflation-linked asset swap exchanges all bond cash flows for a floating reference rate (SOFR, SONIA, €str, Euribor) plus a spread. Conventions differ across markets: the **US and UK use "proceeds" asset swaps** (notional based on the bond's actual dirty cash price, including accreted inflation), while the **Eurozone typically uses "par/par" asset swaps** (floating leg calculated on the original, non-indexed par amount of 100). The US/UK preference for proceeds-based swaps reflects how far from par an older, heavily-indexed linker's price can be — the primer cites \$100 original par of the TII 3⅞ Apr 2029 trading at a cash price of \$207.33, making a par-based spread calculation badly misleading. Because asset-swap spreads themselves are complicated by these price-level effects, the **z-spread** (a parallel shift applied to the discount curve, using inflation-swap-market-implied projections of future reference index values to project the bond's nominal cash flows) is the primer's preferred, non-tradeable but "truer" relative-value metric across issues and against nominal comparators.

**Macro-cycle positioning.** Linkers outperform nominal bonds in a **stagflation** scenario (elevated, sticky inflation alongside weakening growth — growth weakness compresses real yields while persistent inflation supports breakevens) and underperform in a **hawkish central-bank tightening** scenario (breakevens compress on a worsening growth outlook even as real yields rise faster than nominal yields, driven by realized and expected policy tightening). The primer's own worked 2022 example is instructive precisely because it defies naive intuition: despite CPI inflation running persistently above expectations for most of 2022, **US TIPS delivered negative total returns, and longer-duration TIPS lost more than shorter-duration TIPS** — because the aggressive Fed tightening cycle pushed 10-year real yields up by roughly as much as 10-year nominal yields (both up by hundreds of basis points), and the negative duration-driven price return on the real-yield leg swamped the positive carry from actual CPI accretion. The lesson generalizes: **owning a linker is not the same as owning inflation** — a linker is a real-yield duration instrument first, and an inflation bet only to the extent the real-yield/duration exposure is hedged out (e.g., via a paired short nominal-bond position to isolate the breakeven view).

---

![BofA Global Inflation-Linked Government Index durations (BofA)](assets/r05/r20_fig1_inflation_indices.png)

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) The Fisher equation.** Irving Fisher's foundational decomposition, expressed geometrically:

$$
(1 + n) = (1 + r)(1 + f)
$$

where $n$ is the nominal yield, $r$ the real yield, and $f$ expected inflation. In practice, the market's simplest working version replaces the geometric product with a simple additive approximation and uses two *tradeable* instruments directly:

$$
\text{Breakeven inflation} \;=\; n - r
$$

where $n$ is the yield on a nominal bond and $r$ is the real yield on a matched-maturity linker — i.e., breakeven is simply the yield spread between two observable market prices, requiring no model.

**(2) Index Ratio and the linear interpolation of the Reference Value.** For a given settlement date $t$ within the standard indexation lag window, with the two surrounding published monthly CPI prints $CPI_{m}$ (the earlier month) and $CPI_{m+1}$ (the later month), and $d$ = calendar day of the settlement month, $D$ = total days in that month:

$$
\text{Reference Value}(t) = CPI_m + \frac{d-1}{D}\left(CPI_{m+1} - CPI_m\right)
$$

$$
\text{Index Ratio}(t) = \frac{\text{Reference Value}(t)}{\text{Base Value}}
$$

Cash amounts are obtained from real quantities purely by multiplication:

$$
\text{Cash Value} = \text{Real Price (or Coupon, or Redemption Value)} \times \text{Index Ratio}(t)
$$

**(3) Seasonally-adjusted price/yield.** With $S_v$ the seasonal index value at the pricing (value) date and $S_m$ the seasonal index value at the bond's maturity date (both constructed with the same lag/interpolation convention as the CPI reference index itself):

$$
\text{SAP} = P \times \frac{S_v}{S_m}
$$

The seasonally-adjusted real yield (SARY) is then computed from SAP using ordinary bond-yield math. Note this seasonal index is centered on a convenient base (1 or 100) and must be projected forward for all future years to cover a bond's full remaining life.

**(4) Carry, worked step by step (the primer's TIPS example logic, generalized).** Real yield carry over a holding period is computed by first moving to cash/nominal space, projecting forward, then converting back to real space:

$$
\text{Dirty Price}_{\text{spot}} = (\text{Real Price} + \text{Real Accrued}) \times \text{Index Ratio}_{\text{spot}}
$$
$$
\text{Forward Cash Value} = \text{Dirty Price}_{\text{spot}} \times (1 + r_{\text{repo}})^{\frac{\tau}{12}}
$$
$$
\text{Forward Real Clean Price} = \frac{\text{Forward Cash Value} - \text{Forward Coupon Value}}{\text{Index Ratio}_{\text{horizon}}} - \text{Forward Real Accrued}
$$
$$
\text{Real Yield Carry} = y_{\text{forward}}\big(\text{Forward Real Clean Price}\big) \;-\; y_{\text{spot}}
$$

where $\tau$ is the holding period in months and $\text{Index Ratio}_{\text{horizon}}$ uses the Reference Value applicable at the forward/horizon date (known with certainty if within the lag window, otherwise projected from inflation-swap-implied or economist-forecast CPI prints). Breakeven carry is simply real yield carry on the linker minus yield carry on the matched-maturity nominal comparator.

**(5) The inflation basis.**

$$
\text{Inflation Basis} = \text{Inflation Swap Rate (to horizon }T\text{)} \;-\; \text{Bond Breakeven (to horizon }T\text{)}
$$

A positive basis (as typically observed) means the cash bond breakeven is priced *cheap* relative to the swap-market-implied inflation rate — consistent with the structural excess of natural inflation receivers described in ②.

| Symbol | Meaning |
|---|---|
| $n$, $r$, $f$ | Nominal yield, real yield, expected inflation (Fisher equation) |
| $CPI_m$ | Published CPI/HICP/RPI index value for reference month $m$ |
| Base Value | Reference Value at a bond's launch date |
| Index Ratio$(t)$ | Reference Value$(t)$ ÷ Base Value |
| $S_v$, $S_m$ | Seasonal index at value date and at maturity date |
| $r_{\text{repo}}$ | Financing (repo) rate used to project forward cash value |
| $\tau$ | Holding period, in months |

---

![Inflation shock: contribution of linkers to issuance economics (BofA)](assets/r05/r20_fig2_inflation_shock.png)

## ④ Extended Theory & Cross-References

【Extended Content】

- The breakeven-decomposition framework here (real yield, inflation expectations, term premium, liquidity premium) is the natural inflation-market complement to any nominal-yield-curve decomposition covered elsewhere in this project — a reader who has studied nominal term-premium models will recognize the DKW framework immediately as "the same idea, with an extra real/nominal split."
- The seasonality mechanics developed here for cash linkers (SARY, the seasonal index construction) apply essentially unchanged to valuing aged inflation swap contracts, since both instruments share the identical Canadian-Model-style indexation-lag and interpolation logic — a single seasonality model, once built, serves both the cash and derivatives legs of an inflation book.
- This unit usefully complements any US-Treasury-market-focused content elsewhere in this project (e.g., the R01–R03 US Rates units on Fed plumbing, repo, and SOFR): TIPS sit inside the same UST market microstructure (repo financing, dealer balance sheets, Fed SOMA holdings) as nominal Treasuries, but this primer shows how the *inflation-linking overlay* — indexation lag, seasonality, breakeven/inflation-swap basis — adds a genuinely separate layer of valuation complexity on top of standard duration/curve analysis.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- Inflation desks treat carry as a *primary* daily input, not an afterthought — because near-term forward Index Ratios are frequently known with certainty (within the 2–3 month lag window), a desk can often calculate exact, not merely estimated, carry for the next month or two, making this one of the few fixed-income sub-markets where near-term carry is close to a genuinely riskless calculation rather than a forecast.
- Relative-value desks systematically price in seasonal advantage/disadvantage by maturity month — US TIPS desks routinely quote July-maturity issues rich and April-maturity issues cheap versus a fitted real-yield curve, and a seasoned linker trader treats an "unadjusted" cheap/rich screen with real suspicion until it has been run through a seasonally-adjusted yield (SARY) filter.
- Portfolio managers positioning for a stagflation view go long linkers outright; those with a pure central-bank-hawkishness view go short linkers (or, more precisely, short real-yield duration) rather than assuming a general inflation long automatically benefits from a hawkish-but-inflationary regime — the 2022 TIPS underperformance example in ② is the standard cautionary case study cited internally on desks for exactly this reason.
- Basis desks run explicit "long the basis" (positioning for cash breakeven to cheapen further versus the inflation swap) or "short the basis" (positioning for cash breakeven to richen versus the swap) trades using offsetting cash-bond and inflation-swap positions, treating the structural receiver-side imbalance in the swap market (pension-fund-driven demand to receive inflation) as a quasi-persistent risk premium to harvest, subject to the same behavioral/technical risks as any structural basis trade.

---

![5y5y breakeven vs. survey inflation expectations (z-score) (BofA)](assets/r05/r20_fig3_5y5y_breakeven_survey.png)

## ⑥ China Market Comparison

- **China has no true government inflation-linked bond market.** Unlike essentially every other major economy covered in this primer, the Chinese Ministry of Finance has never issued CPI-linked treasury bonds at scale. CPI-linked savings bonds and index-linked structures have been discussed and occasionally piloted at a small, retail-savings level (and CPI-linked deposit-like retail products have appeared periodically), but there has never been a liquid, benchmark-sized sovereign linker curve comparable to TIPS, gilts, or OATi/OATei.
- **Why not.** Several structural reasons plausibly explain the absence, echoing themes the primer itself raises as *arguments against* linker issuance generally: (1) China's own CPI basket and calculation methodology have historically been viewed by some market participants as less consistently representative of urban cost-of-living changes than DM CPI measures, weakening the "trusted index" prerequisite the primer identifies as essential; (2) the PBOC/MOF have strong policy reasons to avoid institutionalizing inflation expectations into a tradeable, continuously-quoted market signal, given the sensitivity of inflation management to public expectations in China's policy communication approach; (3) China's government debt market is still in a phase of prioritizing benchmark-curve liquidity and depth in **nominal** treasury and policy-bank bond issuance, and fragmenting issuance into a linker product (the primer's own "cannibalization" concern) would work against that priority; and (4) unlike the UK's or US's post-1970s stagflation-driven credibility motivation for linker issuance, China has not experienced a comparable sustained high-inflation/low-credibility episode that historically pushed other sovereigns toward linker issuance as a fiscal-hedge or credibility-signaling device.
- **Closest available alternatives for Chinese investors seeking inflation protection.** In the absence of a genuine linker market, onshore options are narrower and less precise: (1) **short-duration, floating-rate, or frequently-repriced instruments** (e.g., short-tenor NCDs, money-market funds, or floating-coupon bank/corporate bonds) offer partial, indirect inflation protection via faster rate-repricing, similar in spirit to the primer's own observation that Treasury Bills are "loosely inflation-linked" through policy-rate pass-through; (2) **real assets** — property, commodities-linked equities, and gold — are the conventional retail/institutional inflation hedge of choice in China, filling the role linkers play elsewhere; (3) **offshore access to genuine linker markets** (TIPS, JGBi, or other Asian-region linkers) via QDII or other outbound investment channels, for institutions with such access; and (4) for policy-tone-sensitive investors, closely tracking PBOC and CEWC/Politburo inflation-related communications (a natural link to this project's policy-tone-tracking work) as a substitute for a market-priced breakeven signal, since no domestic tradeable breakeven curve exists to read inflation expectations directly off the market the way a TIPS or gilt breakeven does in DM.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| Real yield vs. breakeven inflation | Real yield is the linker's own quoted yield in real-price space; breakeven is the *spread* between a nominal bond's yield and a matched-maturity linker's real yield — breakeven is a derived relative-value number, not a directly quoted rate |
| Quoted (observed) real yield/breakeven vs. carry-adjusted (CARY/CABE) | Quoted series simply chart the market yield/breakeven over time; carry-adjusted series additionally account for the (often large, and often predictable) return contribution from prospective indexation — the two can diverge dramatically, as the UK 2021–23 example in ② shows |
| Inflation swap rate vs. bond breakeven | Both are market readings of expected inflation to a horizon, but they are structurally different instruments (single-cashflow swap vs. yield spread between two coupon-bearing bonds) with different cash-flow timing, liquidity, and — critically — different natural receiver/payer demand imbalances, producing the persistent "inflation basis" gap between them |
| Proceeds asset swap vs. par/par asset swap | Proceeds: floating-leg notional based on the bond's actual (indexed, accrued) dirty cash price — US/UK convention; par/par: floating-leg notional based on the original non-indexed par amount of 100 — Eurozone convention; the choice matters most for older, heavily-indexed issues trading far from par |
| Owning a linker vs. owning "inflation" | A linker is fundamentally a real-yield duration instrument; only a position that isolates the breakeven (e.g., long linker + matched short nominal bond) is a clean bet on realized-vs-priced inflation — this distinction is exactly why TIPS lost money in 2022 despite inflation surprising to the upside |

---

![TIPS and UK-linker returns during the 2022 inflation shock (BofA)](assets/r05/r20_fig4_2022_returns.png)

## ⑧ Discussion Questions

1. A UK linker (UKTI) has a July maturity date, and another has an April maturity date, both otherwise similar in coupon and remaining life. Using the seasonality framework in ②, explain which should trade at the lower real yield on a fitted curve, and why — then explain what a seasonally-adjusted real yield (SARY) comparison would reveal that the raw quoted real yield comparison would not.
2. An investor observes that quoted breakeven inflation on a specific TIPS issue fell by 50bp over six months, and concludes a long-breakeven position in that bond must have lost money. Using the carry framework in ③, explain under what circumstances this conclusion could be wrong, and what additional calculation would be needed to check it.
3. During 2022, US CPI inflation surprised persistently to the upside, yet US TIPS delivered negative total returns, especially at longer duration. Using the Fisher decomposition and the "owning a linker is not owning inflation" distinction from ②, explain the two competing forces at work and why the duration effect dominated.
4. A Chinese fixed-income analyst is asked to build an "inflation breakeven proxy" for the domestic bond market in the absence of a genuine CPI-linked treasury curve. Using the structural reasons for the absence of Chinese linkers discussed in ⑥, propose one plausible proxy approach and identify its main weakness relative to a genuine market-priced breakeven.

---

## ⑨ Unit Summary

This unit's single most important idea is that **a linker is not a clean, direct bet on realized inflation — it is a real-yield duration instrument whose lifetime cash flows happen to be indexed to a lagged, seasonal, and imperfectly representative CPI measure**, and every layer of genuine complexity in this primer (the Canadian Model's indexation lag and interpolation, carry's outsized and often counter-intuitive role, seasonality's effect on both cash valuation and swap-curve construction, the persistent inflation basis between cash breakevens and inflation swaps, and the 2022 case study of TIPS losing money during an inflation surprise) all trace back to that single distinction between owning "a real yield with an inflation overlay" and owning "inflation" itself. Mastering the Fisher decomposition (real yield, expectations, term premium, liquidity premium) and the mechanical Canadian Model indexation math gives a reader the tools to separate genuine inflation views from real-rate views — the single most consequential skill this $4 trillion asset class demands and the one most often skipped by newcomers to the market.

---

## ⑩ Next Unit Preview

The next module shifts to Technicals — technical analysis and seasonality patterns applied more broadly across rates markets, building on the seasonality mechanics introduced in this unit's treatment of linker indexation.
