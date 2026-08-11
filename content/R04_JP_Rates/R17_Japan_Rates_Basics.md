# R17. Japan Rates Basics

**Module**: R04 JP Rates ｜ **Est. Time**: 25 min ｜ **Source**: BofA Global Research (Tomonobu Yamashita; Shusuke Yamada, CFA), *"Japan Rates Basics"*, Japan Rates Viewpoint, 24 April 2023 ｜ **Source File**: sources/BofA 全球利率手册（报告）/JP Rates/BofA Japan Rates Basics.pdf

---

## ① Learning Objectives

- Describe the Bank of Japan's three main market-operation tools as of the primer's date — rinban outright purchases, fixed-rate purchase operations, and the securities lending facility — and explain what each is designed to do.
- Explain the mechanics of a rinban competitive-auction operation, including how to read bid-to-cover ratios and tails as demand signals.
- Explain how fixed-rate purchase operations implement yield-curve control (YCC), including how the BOJ sets its daily purchase yield.
- Describe the Ministry of Finance's JGB issuance framework — auction formats, maturities, when-issued trading, and liquidity enhancement auctions — and how it interacts with BOJ operations.
- Compare the BOJ's rinban/YCC toolkit to the PBOC's own government-bond operations, and identify the genuine similarities and differences.

---

## ② Key Concepts

【Primer Core Content】

**The BOJ's three operational tools (as of April 2023).** The primer identifies three tools the Bank of Japan was actively deploying: **(1) outright JGB purchases via rinban operations**, **(2) fixed-rate purchase operations**, and **(3) a securities lending facility**. All three sit alongside a separate Funds-Supplying Operation against Pooled Collateral (covered in a companion BofA note, not detailed here). Understanding the interplay of these three tools — one for ordinary balance-sheet expansion, one for enforcing the yield-curve-control (YCC) ceiling, and one for fixing localized bond scarcity — is the organizing idea of the whole primer.

**Rinban operations — the BOJ's core outright purchase tool.** Rinban (輪番) operations are the BOJ's method of supplying funds to the market through **outright purchases of JGBs with no obligation to resell** — a genuine, permanent addition to its balance sheet, as distinct from the fixed-rate purchases described below. The BOJ executes these via **competitive auction**: eligible financial institutions (only those holding BOJ current-account deposits — which in practice excludes overseas investors from direct participation) submit **desired yield spreads**, calculated by subtracting the previous day's JSDA reference yield (the "benchmark yield") from the yield at which they wish to sell to the Bank. The BOJ accepts bids starting from the highest yield spread (i.e., the lowest price) downward, filling pro rata at the marginal accepted spread if the total bid volume there exceeds the remaining offer amount. Purchases exclude JGBi (inflation-linked) and floating-rate JGBs from the competitive-auction bucket (these have separate, smaller allocations).

The BOJ publishes its **quarterly purchase amount ranges and operation frequency by residual-maturity bucket** at quarter-end, and refines the exact monthly operation schedule at month-end; it retains discretion to run additional, unscheduled operations if it judges there is meaningful upward pressure on yields, and purchases within an operation can exceed the pre-announced planned range. The 1Q/2Q 2023 schedule the primer reproduces illustrates the scale: total monthly JGB purchases across all maturity buckets ranged roughly **¥7.25–10.65tn in 1Q2023**, widening to **¥5.7–12.2tn in 2Q2023** — a genuinely large, recurring flow relative to MOF's own monthly gross issuance.

![Monthly JGB issuance vs BOJ rinban and fixed-rate purchase operations](assets/r04/r17_fig1_jgb_issuance_boj_purchases.png)

*Figure R17-1. The dark line (monthly JGB issuance) has stayed fairly flat around ¥10-13tn since 2020, while BOJ purchases (blue rinban bars + orange fixed-rate bars) surged well past that line from March 2022 onward — most dramatically in January 2023, when combined purchases spiked to roughly ¥24tn against ~¥12tn of issuance, visible evidence of the BOJ defending the YCC ceiling under acute market pressure. Source: MOF, BOJ, Bloomberg, BofA Global Research — reproduced from the source primer, p.3.*

**Reading rinban auction outcomes.** The primer highlights two diagnostics used to interpret every operation: the **bid-to-cover ratio** (total bids submitted divided by the amount offered — high means strong selling demand from the market's perspective, i.e., strong appetite to sell to the BOJ; low means weak demand) and the **tail** (the spread between the pro-rata cutoff yield spread and the average accepted yield spread — since the BOJ accepts from the lowest price first, a **fat tail signals weak selling demand**, mirroring how a fat tail in an ordinary government-bond auction signals weak buying demand — the sign is simply reversed because the BOJ is the buyer, not the issuer).

**Notification timeline for rinban operations:** offers announced 10:10 JST; bid-submission cutoff 11:40; results notified around 12:00.

**Fixed-rate purchase operations — the YCC enforcement tool.** Introduced alongside yield-curve control at the **September 2016 monetary policy meeting**, fixed-rate purchase operations are a *separate* purchase mechanism from rinban: instead of a competitive auction, the BOJ simply commits to buy a specified JGB issue at a **fixed yield it sets each day**, in unlimited size, for institutions that choose to sell at that yield. This is the direct mechanical enforcement of the YCC ceiling — if market yields threaten to rise through the BOJ's target, the fixed-rate operation offers an unlimited bid at the target yield, capping how far yields can rise. The BOJ extended this to **consecutive-day fixed-rate operations** (i.e., standing daily offers for a pre-set period) at the **March 2021 MPM**. As of April 2023, the BOJ was running daily fixed-rate operations in the **on-the-run 10-year and cheapest-to-deliver 7-year** issues with **unlimited purchase size**; historically it has also used the tool on 2y, 5y, and 20y on-the-run issues. The fixed purchase yield itself is calculated as the day's BOJ-determined yield spread added to the benchmark (previous-day JSDA reference) yield — as of April 2023 the purchasing yield for the on-the-run/CTD 10-year issues stood at **0.500%**, consistent with the then-prevailing ±0.50% YCC band around a 0% 10-year target. Offers are made at 10:10 (bid cutoff 15:30, notified ~15:50), with occasional additional 14:00 offers using the same afternoon cutoff/notification times.

**Securities lending facility — fixing localized scarcity, not policy transmission.** The third tool addresses a narrower problem: when a specific JGB issue becomes hard to source in the market (creating delivery-failure risk), the BOJ can **temporarily lend that issue back out** via a sale-with-repurchase-agreement structure, stabilizing the specific-issue market without altering its overall policy stance. The BOJ uses this **only as needed** — triggered either by a specific counterparty request per issue, or following natural disasters/system outages — rather than as a standing daily facility. Mechanically, counterparties bid **selling yields** (i.e., the yield they're willing to accept while temporarily holding the security), and the BOJ accepts from the **lowest desired selling yield upward** until the offered amount is exhausted; there is a ceiling on acceptable selling yields set at the **overnight Tokyo Repo Rate minus a 0.25% minimum fee**. Institutions that draw JGBs from this facility can **roll over up to 21 times per issue**, and can pay a fee to reduce (by up to 100%) the amount they must repurchase if they cannot source the bonds to return — a release valve against squeezes turning into cascading fails. Offer/bid/notification timing runs in two windows: a morning window (requests 9:00–11:15, offer 11:50, bid cutoff 12:15, results ~12:30) and an afternoon window (requests 12:30–13:15, offer 13:50, bid cutoff 14:15, results ~14:30).

**MOF's JGB issuance framework.** The Ministry of Finance issues coupon JGBs (2y, 5y, 10y, 20y, 30y monthly; 40y bimonthly), 10-year inflation-linked JGBi, and T-bills, publishing the coming fiscal year's issuance plan (frequency and size by maturity) typically in **late December**. Only domestic deposit-taking institutions and securities brokerages can participate directly in MOF auctions — like BOJ operations, **overseas investors are excluded from direct participation** in coupon-JGB auctions (though not, notably, from the secondary or T-bill market, discussed below). MOF uses the **conventional (English) auction format** for 2y/5y/10y/20y/30y JGBs (bids filled in descending price order until the issuance amount is reached, each winner paying their own bid price) and the **Dutch (uniform-price) format** for 40y JGBs and JGBi (all winning bids fill at the single lowest accepted price). New issues carry a coupon MOF sets close to the prevailing **when-issued (WI) market yield** — WI trading runs from the auction announcement (roughly a week ahead) through the day before issuance, with the JSDA publishing daily WI data — while reopenings of existing issues are simply added to the already-trading line. Auction outcomes are judged on the same bid-to-cover-ratio and tail logic as rinban operations (here, a fat tail signals weak *buying* demand, since MOF fills from the highest price down), plus a third diagnostic specific to MOF auctions: the **lowest accepted price versus the market consensus estimate** (Bloomberg publishes participant forecasts) — a lowest accepted price below consensus signals weaker-than-expected demand.

**Liquidity enhancement auctions** are a distinct MOF tool: additional reopenings of existing, off-the-run issues (roughly ¥500bn per auction) targeted at maturity bands with structurally thin liquidity or temporary demand/supply imbalances, split into three buckets (1–5y, 5–15.5y, 15.5–39y), held monthly for the 5–15.5y bucket and bimonthly for the other two — a MOF-side complement to the BOJ's own market-functioning tools.

**JGBi mechanics.** MOF halted 10-year JGBi issuance in October 2008 and restarted it in October 2013; as of April 2023 it issues JGBi quarterly (Feb/May/Aug/Nov) at ¥250bn per auction. JGBi principal is indexed daily to the CPI (headline ex.-fresh-food, published by MIC) via an **indexation coefficient** — the day's reference CPI index divided by the index value as of the 10th day of the issue month — with a critical **deflation floor**: if the coefficient falls below 1, principal is still redeemed at full face value, i.e., holders cannot be repaid *less* than par purely because of deflation. As of the primer's date, MOF itself was buying back roughly ¥20bn of JGBi per month to keep supply/demand tight, and combined with the BOJ's ¥60bn/month of JGBi purchases, the two official buyers together absorbed **¥240bn of the ¥250bn quarterly JGBi supply** — leaving very little float for private investors and helping explain persistently tight JGBi valuations.

![JGBi deflation floor payoff diagram and MOF/BOJ/market ownership by issue year](assets/r04/r17_fig2_jgbi_deflation_floor_ownership.png)

*Figure R17-2. Left: the inflation-adjusted principal (dark bars) tracks cumulative inflation one-for-one above 100, but the deflation floor (light blue "value of deflation protection") kicks in below 100, keeping redemption at face value even at -0.5% cumulative deflation — the $\max(F \times C_t, F)$ identity from ③(3) drawn out. Right: for most outstanding JGBi issues (17-27), combined MOF (dark) + BOJ (light blue) holdings make up the large majority of each issue, leaving only a thin "Market" (orange) slice for private investors — the tight-float dynamic behind the 96% absorption figure in ③(5). Source: Bloomberg, BofA Global Research — reproduced from the source primer, p.6.*

**T-bills and the overseas-ownership contrast.** MOF issues **financing bills (FB)**, for short-term Treasury/special-account cash management, and **treasury bills (TB)**, for fiscal financing, both via the conventional price-competitive format, across 3/6/12-month maturities (3-month bills issued weekly, hence dominating total issuance).

![T-bill issuance by maturity bucket and JGB issuance by maturity, monthly](assets/r04/r17_fig3_tbill_jgb_issuance_by_maturity.png)

*Figure R17-3. Left: 3-month T-bills (dark navy) dominate monthly T-bill issuance throughout, with total issuance stepping up sharply from ~¥20tn to ~¥30-40tn/month starting mid-2020 (the COVID-19 funding surge the primer flags). Right: coupon JGB issuance by maturity bucket shows a similar step-up around the same period, with 10y (orange) and 5y (light blue) the largest ongoing components. Source: MOF, Bloomberg, BofA Global Research — reproduced from the source primer, p.7.*

Unlike coupon JGBs, **T-bills see very heavy overseas ownership** — around 67% as of end-2022 per BOJ Flow of Funds data — versus just 6% overseas ownership of coupon JGBs excluding bills at the same date. The primer attributes this stark contrast to currency-basis economics: elevated USD funding demand lets overseas investors earn both the US-Japan rate differential *and* a cross-currency basis premium when lending USD to Japanese banks to raise JPY, making even negative-yielding T-bills an attractive diversification vehicle once the basis is included — a reminder that T-bill demand in Japan is often driven by funding-market technicals rather than outright JGB-market views.

![Overseas T-bill ownership share over time, and JGB ownership by investor type pie chart](assets/r04/r17_fig4_overseas_ownership.png)

*Figure R17-4. Left: overseas ownership of T-bills climbed from ~25% (2012) to a peak near 72% (2018), dipped in 2020-21, and has since recovered toward ~67% by end-2022 — the "heavy overseas T-bill ownership" figure quoted in the text is not a static number but the current level of a highly cyclical series tied to cross-currency basis conditions. Right: by contrast, coupon JGB ownership (excluding T-bills) is dominated by the BOJ itself (Central Bank, 52%), with overseas investors holding just 6% — the starkest single number in this unit illustrating how official-sector-dominated the JGB market has become. Source: BOJ, BofA Global Research — reproduced from the source primer, p.7.*

---

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) Desired yield spread — the bidding variable in both rinban and MOF-adjacent operations.** In a rinban auction, a participating institution's bid is expressed as a spread to a benchmark, not an outright yield:
$$
\Delta y_{\text{bid}} = y_{\text{desired sale}} - y_{\text{benchmark}}
$$
where $y_{\text{benchmark}}$ is the previous trading day's JSDA reference yield for that issue. The BOJ accepts bids starting from the **highest** $\Delta y_{\text{bid}}$ (equivalently, the lowest price) and works down until the offer amount is filled, applying pro-rata allocation at the marginal accepted spread.

**(2) The fixed-rate (YCC) purchase yield.** The BOJ's daily fixed purchase yield for a targeted issue is:
$$
y_{\text{fixed}} = y_{\text{benchmark}} + \Delta y_{\text{BOJ, daily}}
$$
where $\Delta y_{\text{BOJ, daily}}$ is a spread the BOJ itself determines each day (not bid competitively). As of April 2023, for the on-the-run/CTD 10-year issues this resolved to $y_{\text{fixed}} = 0.500\%$, consistent with the then-current ±0.50% YCC band. Because the purchase size at this fixed yield is **unlimited**, $y_{\text{fixed}}$ functions as a hard ceiling: no rational seller would accept a lower (more expensive-to-them) market yield when an unlimited BOJ bid exists at $y_{\text{fixed}}$, so in equilibrium market 10-year yields cannot trade above $y_{\text{fixed}}$ for any sustained period without triggering large fixed-rate-operation take-up.

**(3) JGBi indexation coefficient and the deflation floor.**
$$
C_t = \frac{I_t}{I_{10th\text{ of issue month}}}, \qquad \text{Adjusted Principal}_t = \max\big(F \times C_t,\; F\big)
$$
where $I_t$ is the reference CPI index on date $t$ and $F$ is face value. The $\max(\cdot, F)$ term is the principal guarantee: even if $C_t < 1$ (cumulative deflation since issuance), redemption proceeds cannot fall below face value $F$ — this floor option is a real, quantifiable value component of JGBi versus a hypothetical uncapped inflation-linked structure, and is exactly analogous in spirit to the deflation floor in US TIPS.

**(4) Securities lending facility selling-yield ceiling.**
$$
y_{\text{selling, max}} = r_{\text{Tokyo Repo, O/N}} - 0.25\%
$$
The BOJ accepts counterparty bids from the **lowest** selling yield upward (cheapest for the borrower first) until the offered amount is filled, but will not lend at any implied yield above this ceiling — capping how expensive it can become for a market participant to fix a specific-issue squeeze via this facility, in the same spirit as the DMO SRF's penal-but-bounded pricing covered in R16.

**(5) JGBi supply/demand identity (April 2023 snapshot).** Quarterly JGBi issuance $Q = \text{¥}250\text{bn}$; monthly official absorption = MOF buybacks (¥20bn/month) + BOJ purchases (¥60bn/month) = ¥80bn/month, or **¥240bn per quarter**, i.e.
$$
\frac{\text{Official absorption}}{Q} = \frac{240}{250} = 96\%
$$
leaving only ~4% of new quarterly JGBi supply for net absorption by private investors — a concrete illustration of how tight official-sector buying can make float in a specific product line.

| Symbol | Meaning |
|---|---|
| $\Delta y_{\text{bid}}$ | Desired yield spread bid in a rinban competitive auction |
| $y_{\text{benchmark}}$ | Previous day's JSDA reference (benchmark) yield for an issue |
| $y_{\text{fixed}}$ | BOJ's daily fixed purchase yield (YCC enforcement level) |
| $\Delta y_{\text{BOJ, daily}}$ | BOJ-determined daily spread added to benchmark for fixed-rate operations |
| $C_t$ | JGBi indexation coefficient on date $t$ |
| $I_t$ | CPI reference index value on date $t$ |
| $F$ | JGBi face value |
| $y_{\text{selling, max}}$ | Ceiling selling yield in BOJ securities lending facility auctions |
| $r_{\text{Tokyo Repo, O/N}}$ | Overnight Tokyo Repo Rate |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- **Fixed-rate purchase operations are YCC's literal enforcement mechanism**, and the unlimited-size feature is what makes the BOJ's yield target credible in a way a mere "intention" or forward-guidance statement could never be — this is a genuinely distinct policy-implementation architecture from the Fed's IORB/ON RRP/SRF corridor (R01) or the Fed's forward-guidance-driven approach to long rates: the BOJ directly caps a specific point on the yield curve via an unlimited, standing bid, rather than influencing long rates indirectly through short-rate expectations.
- **The BOJ securities lending facility and the UK DMO's Standing Repo Facility (R16) solve structurally the same problem** — localized bond scarcity threatening settlement — using near-identical logic (temporary lending, penal-but-bounded pricing referenced off a market repo rate, rollover/fee-based release valves for a squeeze that can't otherwise be resolved). Comparing the two facilities side by side is one of the cleanest cross-market illustrations in this whole primer library that "collateral-scarcity backstop" is a convergent solution independently arrived at by very different debt-management/central-bank institutional structures.
- **The exclusion of overseas investors from direct participation in both BOJ operations and MOF auctions** is a structural feature with no clean analogue in the more internationally open US Treasury or UK Gilt primary markets, and it partly explains why the T-bill market (where overseas ownership is ~67%) behaves so differently from the coupon JGB market (~6% overseas ownership) — overseas participation in JGBs happens almost entirely via secondary-market purchase or FX-hedged funding trades, not direct auction access.
- **This unit's rinban/fixed-rate distinction is the direct JGB-market analogue of "QE via competitive auction" versus "yield-targeting via unlimited standing bid,"** a distinction worth carrying forward to any future unit on the BOJ's broader monetary-policy framework or its eventual YCC exit mechanics.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- A JGB desk reads every rinban and MOF auction result mechanically the same way: bid-to-cover ratio for headline demand strength, and tail size for the *quality* of that demand — a strong headline cover ratio with a fat tail is read as shallow, price-insensitive demand rather than genuine conviction buying, and desks position differently around the two signals even when the cover ratio alone looks reassuring.
- Fixed-rate purchase-operation take-up is monitored daily as the cleanest real-time gauge of how much pressure the YCC ceiling is actually under — a jump in take-up at the 10-year fixed-rate operation is the JGB-market equivalent of watching SRF usage in the US or UK: it is market participants voting with actual bonds that the policy ceiling is binding, not just a theoretical level.
- Desks trading JGBi specifically watch the MOF-buyback-plus-BOJ-purchase absorption rate (here, 96% of quarterly supply) as a direct driver of relative-value richness versus nominal JGBs — a product with this little available float trades on technical scarcity as much as on breakeven-inflation views, and RV traders size positions accordingly.
- The overseas-ownership gap between T-bills (~67%) and coupon JGBs (~6%) is a standing input to any cross-currency basis or FX-hedged-JGB-carry trade construction — a desk pricing hedged JGB purchases for an offshore client needs to know that the liquidity and ownership dynamics of the coupon curve are structurally different from the bill curve it may be more familiar with from funding-market activity.

---

## ⑥ China Market Comparison

- **The PBOC's 2024-launched outright government bond trading operations (公开市场国债买卖) are the closest emerging analogue to rinban, but with important differences.** Both are outright (not repo) purchases/sales of sovereign bonds conducted as a monetary-policy/liquidity tool by the central bank, both are announced with some forward transparency, and both are explicitly framed as supplementing (not replacing) the central bank's existing toolkit. The key difference is stated purpose and stage of development: rinban has run continuously since long before YCC (originally simply BOJ balance-sheet expansion, later folded into YCC support), executed via a mature, high-frequency competitive-auction infrastructure with decades of track record; PBOC's government bond operations are new, currently used more for liquidity management and yield-curve steepening/shape objectives than for outright balance-sheet expansion, and do not yet have anything resembling rinban's quarterly-schedule/monthly-refinement operational cadence or its bid-to-cover/tail-based market-reading conventions.
- **China has no direct analogue to fixed-rate purchase operations or YCC**, and the structural reason is important: YCC requires the central bank to commit to an *unlimited* bid at a specific yield on a specific maturity point, which only makes sense as a policy tool once short rates are already pinned near a lower bound and the central bank needs a separate mechanism to cap long rates (Japan's situation from 2016 onward). The PBOC has historically had more conventional room in its policy rate (the 7-day OMO rate) and has not needed — nor signalled any intent to build — an unlimited-purchase yield ceiling on any specific point of the CGB curve; its yield-curve-shape management, where it happens, runs through the newer outright buy/sell operations, RRR, MLF, and moral suasion (窗口指导) on primary dealers rather than a standing fixed-price bid.
- **The BOJ securities lending facility maps reasonably well onto PBOC's own bond-lending-for-market-making operations**, though China's version is less standardized and less publicly documented in terms of published pricing ceilings, rollover limits, or fee schedules — a genuine institutional-transparency gap rather than a mechanics gap, since the underlying problem (specific-bond scarcity threatening delivery) is identical in both markets.
- **Overseas-investor exclusion from direct JGB/T-bill auction participation has no clean parallel in China's current bond-market-opening trajectory** — China has instead been progressively *widening* direct and indirect overseas access (Bond Connect, CIBM Direct, index inclusion), moving in the opposite structural direction from Japan's auction-access model; this is a case where forcing the comparison would be misleading, since the two markets' policy trajectories on foreign participation are heading opposite ways for different reasons (Japan's exclusion is a longstanding administrative/operational legacy, not an active capital-control stance; China's opening is an active, ongoing policy choice).

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| Rinban vs. fixed-rate purchase operations | Rinban is a **competitive auction** (BOJ accepts the cheapest offers, size effectively capped by the announced range); fixed-rate operations are an **unlimited standing bid at a BOJ-set yield**, used specifically to enforce the YCC ceiling — different auction mechanism, different policy purpose |
| Bid-to-cover ratio vs. tail | Bid-to-cover measures **how much** demand there was relative to size offered; the tail measures **how uniform/price-insensitive** that demand was — a high cover ratio with a fat tail is a materially weaker signal than a high cover ratio with a thin tail |
| Conventional (English) auction vs. Dutch (uniform-price) auction | In the conventional format, each winning bidder pays **their own bid price**; in the Dutch format, all winners pay the **single lowest accepted price** — MOF uses conventional for 2y–30y JGBs and Dutch for 40y and JGBi |
| BOJ securities lending facility vs. DMO Standing Repo Facility (R16) | Both solve specific-bond scarcity via temporary lending at a penal, repo-rate-referenced price; the BOJ ceiling is set off the **Tokyo Repo Rate minus 25bp**, the DMO's is a **discretionary spread below Bank Rate** — mechanically parallel, administratively distinct |
| T-bill overseas ownership vs. coupon JGB overseas ownership | ~67% vs. ~6% at end-2022 — the gap reflects **cross-currency basis-driven funding demand** for bills, not a difference in views on JGB yields or Japan risk per se |

---

## ⑧ Discussion Questions

1. A rinban auction prints a bid-to-cover ratio of 4.0x (very high) alongside a notably fat tail. Using the primer's logic, explain why this combination should not automatically be read as "very strong demand," and what it might instead indicate about the composition of that demand.
2. Explain mechanically why an unlimited-size fixed-rate purchase operation, rather than a large-but-finite rinban-style competitive auction, is necessary to make a YCC yield ceiling credible to the market.
3. Using the JGBi absorption identity in ③ (96% of quarterly supply absorbed by MOF buybacks plus BOJ purchases), explain why JGBi relative value might decouple from realized/breakeven inflation expectations, and what happens to that decoupling risk if the BOJ or MOF were to reduce their respective purchase amounts.
4. A colleague argues that PBOC's 2024 outright government bond buy/sell operations mean China now has "its own version of YCC." Using the distinction between rinban and fixed-rate operations from ②, explain precisely why this claim is inaccurate, and what specific tool China would need to introduce for the analogy to hold.

---

## ⑨ Unit Summary

The single most important idea in this unit is that the Bank of Japan runs **two operationally distinct outright-purchase tools with two different purposes** — rinban competitive auctions for ordinary balance-sheet-building purchases, and unlimited-size fixed-rate operations specifically to enforce the yield-curve-control ceiling — alongside a narrower securities lending facility that fixes localized bond scarcity without touching overall policy stance. Layered on top of MOF's own issuance framework (conventional vs. Dutch auctions, liquidity enhancement auctions, and a JGBi market kept structurally tight by combined MOF/BOJ absorption), the result is a market where official-sector activity — not just private supply and demand — is the dominant force shaping liquidity and pricing at almost every point on the curve, making fluency in exactly which BOJ or MOF tool is active at any given moment essential to reading JGB market signals correctly.

---

## ⑩ Next Unit Preview

The next module moves to Global Funding & Inflation primers, broadening the lens from single-market operating frameworks (US, UK, Japan) to cross-market funding conditions and inflation-market structure.
