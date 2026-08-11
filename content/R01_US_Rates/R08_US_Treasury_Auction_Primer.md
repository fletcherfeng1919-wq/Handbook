# R08. US Treasury Auction Primer

**Module**: R01 US Rates ｜ **Est. Time**: 30 min ｜ **Source**: BofA Global Research (Katie Craig; Mark Cabana, CFA; Bruno Braizinha, CFA; Meghan Swiber, CFA; Ralph Axel; Anna (Caiyi) Zhang), *"US Treasury auction primer"*, 8 March 2024 ｜ **Source File**: sources/BofA 全球利率手册（报告）/US Rates/BofA General--US Treasury auction primer.pdf

---

## ① Learning Objectives

- Trace the full Treasury issuance process from the quarterly refunding announcement (QRA) through auction announcement, bidding, and settlement.
- Distinguish the five marketable Treasury security types (bills, notes, bonds, TIPS, FRNs) and their auction frequencies and reopening conventions.
- Explain the single-price ("Dutch") auction mechanism and correctly compute a stop-out yield from a set of competitive bids.
- Read a set of auction results and judge whether it was strong, weak, or neutral using high-yield-vs-when-issued, bidder allocation, and bid-to-cover.
- Explain how Fed SOMA rollovers and Treasury buybacks interact with, but do not directly affect, auction competitiveness.

---

## ② Key Concepts

【Primer Core Content】

**The issuance process starts at the quarterly refunding.** Treasury runs a **Quarterly Refunding Announcement (QRA)** process four times a year (roughly the first week of February, May, August, November), advised — but not controlled — by a private-sector advisory group called the **Treasury Borrowing Advisory Committee (TBAC)**. Each QRA has two legs: updated financing estimates (Monday, 3pm ET) followed by the refunding announcement and issuance decisions (Wednesday, 8:30am ET). The QRA communicates Treasury's projected borrowing need — driven by the deficit and by planned changes to Treasury's own cash buffer, the **Treasury General Account (TGA)** — plus auction sizes by tenor and the tentative auction calendar for the quarter. Treasury's tenor mix decision (bills vs. notes/bonds) is explicitly *not* a rate view; it reflects funding-cost stability, investor demand, and market-functioning considerations, per R06's discussion of the Treasury's own fixed-float tradeoff.

**Auction announcements carry nine specific data points**: security, offering amount, auction date, issue/settlement date, maturity date, interest payment dates, min/max bid amounts, the amount maturing from the Fed's own portfolio (SOMA), and the closing times for competitive vs. non-competitive bidding. Coupon offering sizes are largely pre-telegraphed by the prior QRA; bill sizes are announced closer to auction (Tuesdays/Thursdays, for settlement the following week).

**Bidding: competitive vs. non-competitive, and who can bid.** All auctions are open to the public — individuals, corporations, government entities, and Foreign and International Monetary Authorities (FIMA) may all participate.
- **Non-competitive bids** (capped at $10mn per bidder per auction) simply specify quantity; the bidder agrees in advance to accept whatever rate the competitive auction determines. Non-competitive bids are filled first, smallest to largest.
- **FIMA accounts** (foreign central banks, submitted via the NY Fed) have a \$500mn per-account, \$2bn aggregate cap, and — unlike Fed SOMA reinvestment — are *not* an add-on above the stated offering size.
- **Competitive bids** specify a minimum acceptable yield/discount rate/discount margin for a given quantity, filled from lowest yield to highest until the offering (net of non-competitive bids) is exhausted. The maximum any one bidder can take is 35% of the offering; bidders whose bids plus net long position (NLP) reach that threshold must report their NLP 30 minutes before close.

**The stop-out yield and the single-price ("Dutch") mechanism.** All successful competitive bidders — regardless of the rate they individually bid — receive the same yield: the **highest accepted yield ("the stop")** needed to fill the full offering. A stylized four-bidder example from the primer: with a \$100 offering and bids of 3% on \$30, 3.5% on \$50, 4% on \$20, and 4.5% on \$10, the auction fills the first three bids (\$30+$50+$20=\$100) and the stop is 4% — all three winning bidders pay 4%, and the \$10 bid at 4.5% receives nothing. If multiple bidders tie exactly at the stop and the aggregate bid at that yield exceeds what's left of the offering, awards are **prorated**.

**Bidder-allocation categories reveal the source of demand.** Results are split into **primary dealer** (dealers' own-account bidding — dealers are contractually required to bid their pro-rata share, e.g., 5% each if there are 20 dealers, acting as demand backstop; a *high* dealer share is read as *weaker* real-money demand), **direct bidders** (non-dealer entities bidding via TAAPS for their own accounts — pension funds, hedge funds, insurers, individuals; a high share signals *strong* demand), and **indirect bidders** (bidding via an intermediary, often used as a rough — and for bills, unreliable — proxy for foreign official demand).

**Security types and their issuance cadence.**

| Type | Maturity | Coupon? | Auction frequency notes |
|---|---|---|---|
| **Bills** | ≤1 year (4/8/13/17/26/52-week + CMBs) | No — sold at discount, par at maturity | Weekly for most tenors; 52-week monthly; CMBs ad hoc for short-term funding gaps |
| **Notes** | 2–10 years (2y/3y/5y/7y/10y) | Semi-annual | 2y/5y/7y issued month-end; 3y issued 15th; new 10y at quarterly refunding, reopened 8 other months |
| **Bonds** | >10 years (20y/30y) | Semi-annual | 30y issued 15th of month; 20y issued month-end; reopenings in 8 of 12 months |
| **TIPS** | 5y/10y/30y | Semi-annual, principal inflation-adjusted (CPI) | Narrower cadence — e.g., 10y TIPS original issue Jan/Jul, reopened Mar/May/Sep/Nov |
| **FRNs** | 2y only | Daily-accruing floating (13-week bill discount rate + fixed spread set at first auction) | Original issue quarterly, reopened monthly |

**Reopenings** reissue additional quantity of an *existing* CUSIP (same maturity date, same coupon, same interest-payment dates) — only the issue date and price differ. Treasury reopens 10y notes, 20y/30y bonds, TIPS, and FRNs on a regular published cadence, and occasionally does an **unscheduled reopening** when a new-issue auction happens to print the identical coupon rate as an outstanding CUSIP with the same maturity/payment dates (e.g., a rolled-down 7y note and a new 5y note both printing 4%). Unscheduled reopenings modestly richen the older, now-larger CUSIP (via improved liquidity premium) and reduce its risk of trading "special" in repo — a particularly relevant benefit during Fed QT, when the SOMA portfolio has progressively fewer on-the-run issues available to lend into the securities-lending market.

**Auction market dynamics.** Finding a clean historical relationship between overall issuance/deficit levels and yields is difficult, because higher deficits tend to coincide with slowdowns that themselves attract a risk-off bid for duration — the two effects offset. *Locally* around individual auctions the relationship is somewhat cleaner but still frequently overwhelmed by the macro backdrop; the primer's own systematic study of 12 recent 10-year auctions found a modest, low-conviction bias toward curve steepening *into* auctions and flattening *out of* them, with generally low hit ratios (~50–58%) and Sharpe ratios (20–40%) — evidence that auction-timing curve trades carry real, if modest, edge, but are far from a reliable strategy on their own.

**Fed SOMA rollovers are non-competitive "add-ons," not market demand.** The Fed cannot buy new Treasuries directly at auction except to reinvest its own maturing holdings — quantitative easing purchases must happen in the secondary market. When the Fed reinvests (rolls over) maturing SOMA holdings, the reinvestment amount is added *on top of* the publicly announced offering size, allocated pro-rata by the maturity/offering schedule; because these are non-competitive bids, they should have zero direct impact on auction strength, but they do affect how much of each issue the *public* needs to absorb over time — more Fed rolling-over (versus letting maturities run off under the QT cap) means less for the public to hold, a modest bullish supply/demand effect, all else equal.

![Hypothetical Fed QT reinvestment/redemption flow, split across tenors and auction timing](assets/r01/r08_fig2_fed_qt_reinvestment_flow.png)

*Figure R08-2. A worked example: of \$80bn maturing SOMA holdings, \$20bn is reinvested (split mid-month/end-month, then split further by tenor to track new UST issuance) while $60bn is redeemed under the QT cap — the mechanical add-on process described above, laid out step by step. Source: BofA Global Research — reproduced from the source primer, p.17.*

**Treasury buybacks (restarted in 2024)** let Treasury retire outstanding debt via secondary-market purchases — executed by the NY Fed as agent via FedTrade, mechanically similar to Fed QE operations but funded from Treasury's own cash/other issuance rather than by Fed reserve creation. The 2024 program targets both **liquidity support** (spreading purchases across nine maturity buckets, 1–2x/quarter) and **cash management** (more ad hoc, concentrated under 2 years), with a maximum $30bn/quarter cap and explicit exclusions (cheapest-to-deliver issues, specials, on-the-runs, richest securities).

---

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) Treasury bill pricing (discount basis)**
$$
\text{Price} = \text{Face Value} \times \left(1 - \frac{\text{discount rate} \times \text{days to maturity}}{360}\right)
$$

**(2) Coupon rate vs. current yield**
$$
\text{Coupon rate} = \frac{\text{annual coupon payment}}{\text{face value}}, \qquad \text{Current yield} = \frac{\text{annual coupon payment}}{\text{market value}}
$$
Since face value is fixed but market value moves inversely with yield changes, current yield diverges from the fixed coupon rate as the bond trades away from par — e.g., a \$1,000-face, 5%-coupon bond paying \$50/year annually still pays \$50 if its price falls to \$900, but current yield rises to $50/900 ≈ 5.56%.

**(3) Stop-out (single-price/"Dutch") auction mechanism — worked example**
Offering size $Q = \$100\$; competitive bids (yield, quantity): \$(3\%, \$30)$, $(3.5\%, \$50)$, $(4\%, \$20)$, $(4.5\%, \$10)$.
$$
\sum_{\text{lowest yields}} q_i = 30+50+20 = 100 = Q \;\Rightarrow\; \text{stop } = 4\%
$$
All three filled bidders receive **4%** regardless of their individual bid; the $4.5\%$ bidder receives nothing. Bids exactly at the stop are prorated if their aggregate exceeds the residual offering amount.

**(4) High-yield vs. when-issued: three auction outcomes**

| Outcome | Condition | Interpretation |
|---|---|---|
| **Traded through** | High yield < when-issued (WI) rate | Positive — Treasury paid *less* than the pre-auction market rate; strong demand |
| **Tailed** | High yield > WI rate | Negative — Treasury paid *more* than market; weak demand |
| **On the screws** | High yield = WI rate | Neutral |

**(5) Bid-to-cover ratio**
$$
\text{Bid-to-cover} = \frac{\text{total competitive bids submitted}}{\text{securities awarded (offering amount)}}
$$
Higher-than-average bid-to-cover (relative to the same tenor's recent history) is generally read as stronger demand, though it is distorted upward by dealer bids submitted well above the likely stop, which reflects demand less faithfully than direct/indirect allocations do.

![A real Treasury auction results printout, annotated](assets/r01/r08_fig1_auction_results_example.png)

*Figure R08-1. An actual 10y auction results release (Aug 2023) with the high yield (3.999%), bidder allocation (primary dealer/direct/indirect), and bid-to-cover ratio (2.56×) annotated — the three data points every desk checks within seconds of release. Source: US Treasury — reproduced from the source primer, p.11.*

| Symbol | Meaning |
|---|---|
| Face value | Par (maturity) value of the security |
| Discount rate | Annualized discount used to price bills |
| WI rate | Pre-auction "when-issued" market rate |
| Stop / high yield | Highest accepted competitive yield, paid to all winners |
| NLP | Net long position (bought minus sold, incl. when-issued/futures/forwards) |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- The SOMA add-on mechanics here connect directly to the balance-sheet identity from **R01 (Fed Policy Plumbing & Balance Sheet)**: whether the Fed rolls over or lets maturities run off under the QT cap is precisely the mechanism by which QT drains (or fails to drain) reserves versus simply increasing the *public's* Treasury holdings — this primer supplies the auction-level plumbing that R01's balance-sheet view describes at the aggregate level.
- The "traded through / tailed / on the screws" framework is the primary market's analogue to the secondary-market carry/forward breakeven concept from **R07 (Spot vs. Forward)** — both frameworks are about comparing a realized outcome (stop yield; forward-realized yield) against a pre-committed reference level (when-issued rate; forward breakeven) to judge whether a position or auction "won" or "lost."
- The single-price (Dutch) auction format itself is a well-studied mechanism-design topic in auction theory — it was adopted for all Treasury coupon and bill auctions in the 1990s specifically because it is believed to encourage more aggressive (closer-to-true-value) competitive bidding than a discriminatory (multi-price) format, since bidders no longer need to shade their bid down to avoid overpaying relative to other winners.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- Rates desks watch the high-yield-vs-WI outcome within seconds of auction results release — a meaningful "tail" (high yield above WI) typically triggers an immediate cheapening in that tenor and often spills over into adjacent-tenor futures, making the WI comparison the single fastest, most-quoted auction metric on a trading floor.
- Desks track bidder-allocation trends *relative to the same tenor's trailing average*, not in isolation — a 20% dealer takedown is really only informative once compared against, say, a trailing 12-auction average of 15%, since "normal" allocation levels drift over time with market structure and issuance size changes.
- Ahead of an auction, desks position using the empirically observed (if modest) auction-cycle bias — e.g., a tendency for curve steepeners to outperform into supply and flatteners to outperform after — while treating the edge as thin and secondary to the prevailing macro regime, exactly as the primer's own low Sharpe/hit-ratio statistics caution.

---

## ⑥ China Market Comparison

- **China's primary dealer / underwriting-syndicate system (记账式国债承销团) plays a TBAC-adjacent but structurally different role.** The Ministry of Finance (财政部) consults its underwriting syndicate on issuance planning, similar in spirit to Treasury's TBAC consultation, but China's underwriters are also the primary *distribution* channel (通过承销团分销), a tighter dealer-distribution linkage than the arm's-length advisory role TBAC plays in the US.
- **China uses both Dutch (uniform-price) and hybrid (混合式) auction formats, unlike the US's uniform single-price standard.** Many CGB auctions use a **混合式招标 (hybrid auction)**, which blends competitive multi-price and single-price elements depending on the tranche, rather than the clean single-stop-yield mechanism described in ③ for US Treasuries — meaning the "one stop yield for everyone" simplicity of the US Dutch auction does not translate directly to reading Chinese auction results.
- **The when-issued market that anchors the US "traded through/tailed" framework is far less developed onshore.** US when-issued trading gives a clean pre-auction reference price; China's secondary CGB market and its interbank (CIBM) vs. exchange-traded segments provide price discovery, but a formalized, universally-quoted WI market comparable to the US convention does not exist in the same form, making the "did it trade through WI" diagnostic harder to apply directly to a China auction.
- **The QT/SOMA-rollover dynamic has no PBOC analogue**, because — as discussed in R01 — the PBOC has not conducted anything resembling Fed-style QE/QT; PBOC liquidity management via MLF, PSL, and RRR cuts does not interact with CGB auction supply the way Fed SOMA add-ons interact with Treasury auctions.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| Competitive vs. non-competitive bidding | Competitive bidders specify a minimum acceptable yield and risk receiving nothing; non-competitive bidders specify only quantity and are guaranteed the stop yield, but face a $10mn cap |
| Direct bidder vs. indirect bidder | Direct bidders use TAAPS to bid for their own house/proprietary account; indirect bidders route through an intermediary — indirect share is often (mis)used as a foreign-demand proxy, especially unreliable for bills |
| Traded through vs. tailed | Traded through = high yield below WI (strong, Treasury paid less); tailed = high yield above WI (weak, Treasury paid more) — opposite signs of the same comparison |
| New issue vs. reopening | New issue creates a fresh CUSIP with a coupon set at that auction; a reopening issues more of an *existing* CUSIP at a new price/yield but identical coupon and maturity/payment dates |
| Fed SOMA rollover (add-on) vs. quantitative easing | A SOMA rollover reinvests *already-maturing* Fed holdings as a non-competitive add-on at auction, leaving Fed UST holdings roughly flat; QE is fresh *net* buying in the secondary market, growing Fed holdings and the balance sheet |

---

## ⑧ Discussion Questions

1. A 10-year note auction prints a high yield of 4.05% against a pre-auction when-issued rate of 4.00%, with primary dealers taking down 22% (versus a trailing average of 14%) and a bid-to-cover of 2.3 (versus a trailing average of 2.5). Walk through all three diagnostics and explain whether, on balance, this looks like a strong or weak auction.
2. The Fed is rolling over \$20bn of a \$80bn maturing UST balance in a given month (QT redemption cap absorbing the rest). Using the mechanics in ②, explain why this rollover has zero direct effect on auction competitiveness but still matters for the public's net supply burden.
3. Explain, using the single-price mechanism worked example in ③, why a bidder who submits an aggressive (low) yield bid still benefits from other bidders' higher yield bids being accepted at the same stop rate — and why this feature is argued to encourage more aggressive competitive bidding than a discriminatory (multi-price) auction would.
4. China's hybrid (混合式) CGB auction format blends single-price and multi-price elements. Using the "traded through/tailed" framework from ③–④, explain what practical difficulty this creates for a China rates analyst trying to apply the exact US-style auction-strength diagnostic to a CGB auction result.

---

## ⑨ Unit Summary

Treasury auctions are the operational mechanism through which the US government's entire financing need is converted into tradeable securities, and the single most important idea in this unit is that auction *strength* is a multi-dimensional read — no single metric (high-yield-vs-WI, bidder allocation, or bid-to-cover) alone reliably captures whether demand was genuinely strong, and all three must be read together, ideally against each tenor's own trailing history rather than in isolation. Underneath the headline auction, two structurally separate flows matter for anyone using auction results to infer true market demand: Fed SOMA rollovers are non-competitive add-ons that affect long-run public supply but not auction competitiveness, and Treasury buybacks work in the opposite direction, retiring debt via secondary-market purchases funded by Treasury's own resources rather than by Fed balance-sheet expansion.

---

## ⑩ Next Unit Preview

The next unit continues the US Rates general-topics sequence, moving from the mechanics of Treasury issuance to the broader dynamics of the yield curve itself — how the curve's shape evolves across the monetary policy cycle and what it reveals about the market's view of the neutral rate.
