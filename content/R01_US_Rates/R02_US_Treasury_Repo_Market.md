# R02. US Treasury Repo Market

**Module**: R01 US Rates ｜ **Est. Time**: 40 min ｜ **Source**: BofA Global Research (Mark Cabana, CFA; Katie Craig), *"US Treasury repo primer: 2025 edition"*, 07 July 2025 ｜ **Source File**: sources/BofA 全球利率手册（报告）/US Rates/BofA Funding--US Treasury repo primer_2025 edition.pdf

---

## ① Learning Objectives

- Explain the mechanics of a repurchase agreement (repo), including haircuts, interest calculation, and why repo receives special treatment under US bankruptcy law.
- Distinguish the three segments of the UST repo market — tri-party, GCF, and bilateral — by who participates, how they clear/settle, and where each typically prices within the Fed's target range.
- Identify the major cash borrowers and cash lenders in the UST repo market and explain what drives each participant type's behavior (MMFs, broker-dealers, GSEs, foreign banks, hedge funds, the Fed itself).
- Explain how dealer balance-sheet regulation (SLR, GSIB surcharge) constrains repo intermediation capacity, and how FICC sponsored repo works around that constraint.
- Understand repo "specials," the TMPG fails charge, and the Fed's suite of repo-related liquidity facilities (SRF, FIMA repo, ON RRP, foreign RRP).

---

## ② Key Concepts

【Primer Core Content】

**What a repo is.** A repurchase agreement is the sale of a security with a commitment by the seller to buy it back at a specified price on a pre-determined date — economically a collateralized loan, though it receives different (favorable) treatment in bankruptcy: a repo can be terminated and liquidated even through the cash borrower's bankruptcy filing, which is precisely why repo functions as such a reliable pillar of short-term market funding. In a repo, the **cash borrower** posts collateral and pays interest (wants a low rate); the counterparty engaging in the mirror-image **reverse repo** lends cash and receives collateral (wants a high rate). A **haircut** — collateral value minus cash proceeds, expressed as a percentage — protects the cash lender against collateral-value decline or costly liquidation; the median tri-party UST haircut runs around 2%. Interest is calculated as $\text{dirty price} \times \text{repo rate} \times (\text{days}/360)$. Beyond the "classic" repo, the primer also distinguishes **sell/buy-back** (two separate outright transactions instead of one) and **securities lending** (borrowing a specific security, often against other securities as collateral, typically for settlement/delivery purposes).

**Three market segments.** The UST repo market is not one market but three, distinguished by who trades and how they clear:

| Segment | Cash lenders | Cash borrowers | Clearing | Avg. volume '18–'25 | Avg. spread to SOFR |
|---|---|---|---|---|---|
| **Tri-party** | MMFs, securities lenders, asset managers | Broker-dealers | BNY custodian, not centrally cleared | $488bn | −2bp |
| **Bilateral** | Broker-dealers, asset managers, hedge funds | Leveraged/hedge funds | FICC DVP (cleared) or uncleared | $752bn | +1bp |
| **GCF** | — (inter-dealer) | Broker-dealers | FICC central counterparty, anonymized via IDBs | $20bn | +4bp |

Tri-party settles all trades on a third-party (BNY, the sole tri-party custodian since JPMorgan exited in 2016) account and is always **general collateral (GC)** — the cash investor cares only about asset class (e.g., "US Treasuries"), not a specific CUSIP. GCF is technically a subset of tri-party — an anonymous, blind-brokered inter-dealer market with FICC as central counterparty and no haircuts (FICC instead sets eligibility thresholds and permitted collateral) — and it is the most volatile of the three segments, historically trading highest in the Fed's target range, because its smaller size makes it more sensitive to any single dealer's cash/collateral need. Bilateral repo is used to acquire specific securities (hence its connection to "specials," discussed below); roughly 65% of it is uncleared and 35% cleared through FICC DVP, though the SEC's move toward mandatory central clearing (originally June 2026, extended to June 2027) is pushing volumes toward the cleared bucket. Ordered by where they typically sit inside the Fed's target range: **tri-party trades lowest, bilateral in the middle, GCF highest** — with bilateral capable of dropping below tri-party when elevated "specials" demand pulls it down.

**SOFR's construction.** The NY Fed has published **SOFR** (Secured Overnight Financing Rate) daily since April 2018, defined as a volume-weighted median of tri-party, GCF, and cleared bilateral repo transactions (roughly $2.7–3tn/day currently, with bilateral supplying about two-thirds of the volume). SOFR explicitly **excludes** Fed repo activity (not competitively priced) and uncleared bilateral repo, but **includes** FICC-sponsored repo (which is competitively priced). To limit distortion from specials, the Fed trims the calculation — historically excluding trades priced below the 25th volume-weighted percentile, more recently switched to a technical rule removing the lowest-rate 20% of cleared DVP trades. The NY Fed also publishes two narrower cousins: **TGCR** (Tri-Party General Collateral Rate, tri-party UST GC only) and **BGCR** (Broad General Collateral Rate, TGCR plus GCF).

**Cash vs. collateral drives the rate.** The primer's central organizing idea: repo/SOFR pricing is a function of the relative balance of cash available to invest versus collateral needing financing. When cash > collateral, rates trade low in the target range (anchored near the Fed's **ON RRP** award rate, since MMFs will not lend below what the Fed itself offers plus a few bp); when collateral > cash, rates trade higher. This produces two distinct regimes: with **large ON RRP balances (>\$500bn)**, tri-party/SOFR stay tightly anchored to ON RRP (SOFR-to-tri-party spread limited to 4–5bp) and there is room for fed funds to trade *above* SOFR (via the FHLB/foreign-bank arbitrage mechanics covered in R01); with **low ON RRP use (<\$500bn)** — the regime prevailing by mid-2025 as ON RRP fell toward $211bn — SOFR faces upward pressure and becomes more volatile, and the SOFR/FF spread tends to tighten or invert.

![SOFR relative to the Fed's target range and breakdown of SOFR volumes by segment](assets/r01/r02_fig1_sofr_segments.png)

*Figure R02-1. Left: SOFR (dark blue) trades inside the Fed's target range (grey band), tracking closer to ON RRP than to IORB when cash is abundant. Right: bilateral repo (orange) supplies roughly two-thirds of the volume behind the SOFR calculation, with tri-party (navy) and GCF (light blue) making up the rest — the "three segments" from the table above, stacked. Source: BofA Global Research, Haver Analytics, Bloomberg; Federal Reserve — reproduced from the source primer, p.7.*

**Market participants.** On the cash-borrowing side, the Fed (via ON RRP, when balances are elevated), broker-dealers, and "rest of the world" (ROTW — largely hedge funds and other non-US entities) together made up 78% of cash borrowing as of 1Q25. Dealers are net cash borrowers on balance (funding \$3.2tn in repo vs. \$2.6tn in reverse repo, a ~$655bn net position) and act as intermediaries between customers. REITs use repo as their core financing tool for mortgage securities; foreign banks borrow aggressively in repo because — lacking retail deposit access — it is their primary channel for raising USD, and they operate under lighter liquidity/FDIC-premium constraints than domestic banks. On the cash-lending side, **MMFs are now the single largest lender (36% of the market, up from ~10% in 2006)**, driven by growth in government MMF AUM (required to hold 99.5% of assets in cash, govt securities, or repo collateralized by those) and by front-end richness displacing MMF cash out of bills into repo/ON RRP. US depository institutions generally will not lend cash in repo below IORB (why lend below what the Fed itself pays on reserves?) — bank cash lending activity picks up only once GC repo trades roughly 5–10bp above IORB, making large domestic banks a natural rate-containing mechanism at the margin.

![ON RRP balance and the SOFR-IORB spread since 2018](assets/r01/r02_fig2_onrrp_sofr_iorb.png)

*Figure R02-2. As ON RRP use (light blue) swelled toward $2.4tn in 2022–23 and then collapsed toward zero by 2025, the SOFR-IORB spread (dark blue) moved from persistently negative (large-ON RRP regime, SOFR anchored below IORB) toward flat-to-positive and more volatile (low-ON RRP regime) — the two-regime framework described in the paragraph above, visualized. Source: Bloomberg — reproduced from the source primer, p.8.*

**Dealer balance sheets are the binding constraint.** The **leverage ratio** and **supplementary leverage ratio (SLR)** — a non-risk-weighted capital requirement (US minimum 5% for the largest banks vs. Basel's 3% floor) — bite hardest on UST repo precisely because UST collateral is so low-risk that it generates little risk-weighted capital charge but still inflates the leverage-ratio denominator dollar-for-dollar. Repo transactions therefore grow a dealer's balance sheet (funding a \$100 UST addition via repo grows both sides of the balance sheet by \$100, absent netting) and feed into the annual **GSIB surcharge** (via the size and short-term-wholesale-funding inputs). Historical consequence: dealer/broker repo activity fell from \$3.1tn (Q1 2008) to a \$1.3tn trough post-Basel III, recovering to ~$2.7tn since, while dealers' share of the total repo market fell from 60% to 42%.

![Broker-dealer repo activity and dealer share of the total repo market since 2000](assets/r01/r02_fig3_dealer_repo_activity.png)

*Figure R02-3. Left: broker-dealer repo activity peaked near \$3.1tn before the 2008 crisis, troughed around \$1.3tn post-Basel III, and has since recovered to roughly $2.7tn as UST issuance grew. Right: dealers' share of the total repo market nonetheless fell from ~60% to ~42% over the same period, as non-dealer intermediation (MMFs, FICC sponsored repo) filled the gap — direct evidence of the balance-sheet-constraint story above. Source: BofA Global Research, Fed Z1 — reproduced from the source primer, p.16.*

**Quarter/year-end "window dressing"** — dealers shrinking balance sheets around single-day regulatory snapshots, historically spiking overnight repo rates — has been substantially reduced since Basel's 2019 shift toward daily-average leverage-ratio disclosure, though residual behavior persists around other public reporting dates.

**FICC sponsored repo: the balance-sheet workaround.** Since 2017, FICC sponsored repo lets a sponsoring member (a well-capitalized bank/dealer — "Category 1" requires ≥\$5bn equity capital) bring a client (sponsored member) into FICC's central clearing platform. Because both legs of a sponsor's intermediated trade face the same counterparty (FICC) with matching terms, the sponsor can **net down its balance-sheet footprint to zero**, in exchange for guaranteeing its sponsored members' obligations to FICC (a real drawback: the sponsor bears VaR-charge capital costs and CCLF — Capped Contingency Liquidity Facility — contribution obligations). Sponsored members were historically limited to registered investment companies but expanded in May 2018 to all Qualified Institutional Buyers; today there are 2,500+ sponsored funds, with cash lenders concentrated among Fidelity, BlackRock, and Federated MMF families, and cash borrowers including large hedge funds (Millennium, Capula, Citadel among named participants). Total FICC sponsored activity runs around \$2.4tn, roughly 77% of it DVP (bilateral) rather than GC.

**Specials and the TMPG fails charge.** A security goes "**special**" when high demand for that specific CUSIP (short-covering, futures-delivery need, or a wave of settlement fails) lets the cash borrower (the security lender) accept a below-GC-market repo rate in exchange for delivering that specific bond — specials rates can even trade negative when demand is intense enough. The **TMPG fails charge** (implemented May 2009) was designed to fix a low-rate-environment incentive problem: when GC repo is near zero, a seller who simply fails to deliver forfeits only a trivial opportunity cost, so fails proliferate. The charge is set at $3\% - (\text{bottom of Fed target range})$, meaning it rises automatically as policy rates fall — at a zero bound the fails charge is a full 300bp, sharply penalizing delivery failures precisely when the natural market incentive to avoid them is weakest.

**Fed repo facilities.** Four facilities bookend the Fed's role in repo, two adding liquidity and two draining it: the **Standing Repo Facility (SRF)**, made permanent in July 2021 (successor to overnight repo operations reintroduced after the September 2019 stress episode), lends cash to primary dealers and select banks at the top of the target range and normally sees near-zero usage — it is a backstop, not a regular funding source; the **FIMA repo facility** (2021) lets eligible foreign monetary authorities swap USTs for dollars at the top of the range, reducing the incentive for those authorities to sell USTs outright during stress; the **ON RRP facility** (introduced 2013) is the Fed *borrowing* cash from ~160 eligible counterparties (mostly MMFs), acting as the floor of the target range and an "investment of last resort"; and the **FIMA reverse repo pool** lets foreign official/multilateral accounts that custody USD with the NY Fed invest cash overnight, at a rate close to ON RRP — largely a US-reserve-currency goodwill/safekeeping service rather than a monetary-policy tool.

![Fed reverse repo facility usage and RRP take-up by counterparty type](assets/r01/r02_fig4_fed_rrp_takeup.png)

*Figure R02-4. Left: ON RRP usage swelled from near-zero to a $2.4tn peak in 2022–23 before collapsing back toward zero by 2024–25 as bill supply absorbed the excess cash. Right: money market funds (dark blue) have consistently been the dominant counterparty class in ON RRP take-up, versus banks, primary dealers, and GSEs — consistent with MMFs' role as the largest cash lender across the repo market described above. Source: Federal Reserve; BofA Global Research, Bloomberg — reproduced from the source primer, p.24.*

---

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) Repo interest.** For a classic repo with dirty price $P$, repo rate $r$, and term of $d$ days:
$$
\text{Interest} = P \times r \times \frac{d}{360}
$$
Worked example from the primer: \$100 face value bond, dirty price \$100, 1% haircut (so \$99 cash changes hands), repo rate 2%, 30-day term: interest \$= \$99 \times 0.02 \times (30/360) = \$0.166$.

**(2) Gross vs. net Treasury futures basis** (bridges repo mechanics to the futures market — relevant background for R05's RV discussion):
$$
\text{Gross basis} = \text{cash price} - (\text{futures price} \times \text{conversion factor})
$$
$$
\text{Net basis} = (\text{cash price} - \text{carry}) - (\text{futures price} \times \text{conversion factor})
$$
Net basis isolates the value of the short's embedded delivery option (choice of which basket bond to deliver); the richer (lower) net basis, the more likely that bond is the cheapest-to-deliver (CTD).

**(3) The TMPG fails charge as a function of the policy rate:**
$$
\text{Fails charge} = 3\% - r_{\text{target, lower bound}}
$$
At a zero lower bound this is 300bp; at a 2% lower bound it is 100bp. This inverse relationship is the mechanical reason specials activity and fails-charge relevance both intensify in low-rate environments — the natural opportunity-cost deterrent against failing to deliver collapses exactly when policy rates are lowest.

**(4) Dealer balance-sheet arithmetic under repo (illustrating the leverage-ratio bind):** funding a new $100 UST purchase via repo takes a dealer's stylized balance sheet from {Deposits 100 / Securities 0} vs. {Loans 100 / Repo 0} to {Deposits 100, Securities 125} vs. {Loans 100, Repo 25} — i.e., **total balance sheet grows by the repo-funded security's full notional** unless the trade can be netted against an offsetting position with the same counterparty, settlement location/date, and similar collateral. This is precisely the arithmetic that FICC sponsored repo is engineered to avoid, since sponsor exposures net to zero when both legs face FICC.

**(5) Bank lending threshold condition:** the primer's empirical observation is that bank cash lending into repo/fed-funds increases meaningfully once
$$
r_{\text{GCF}} - r_{\text{IORB}} \gtrsim 5\text{–}10\text{bp}
$$
Below that spread, banks have no economic reason to forgo IORB to lend into repo; this threshold is what makes large domestic banks a rate-containing backstop once repo cheapens relative to reserves.

| Symbol | Meaning |
|---|---|
| $P$ | Dirty price of the collateral bond (including accrued interest) |
| $r$ | Repo rate (annualized) |
| $d$ | Number of days in the repo term |
| $r_{\text{target, lower bound}}$ | Bottom of the Fed's fed funds target range |
| $r_{\text{GCF}}$ | GCF general-collateral repo rate |
| $r_{\text{IORB}}$ | Interest on reserve balances |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- This unit is the direct **mechanical drill-down from R01**: the IORB/ON RRP/SRF corridor introduced there is exactly the set of Fed facilities that bookend this unit's repo-market discussion, and the "reserves vs. ON RRP" balance-sheet identity from R01 is precisely what determines which of the two SOFR regimes (large vs. low ON RRP) prevails at any point in time.
- The **September 2019 repo spike** — where SOFR briefly printed well above the Fed's target range as reserves became scarce and bank internal liquidity stress test (ILST) requirements limited banks' willingness to lend cash — is the historical event that produced the SRF as a permanent facility; R03 (SOFR rate & spreads) covers this episode and its aftermath for benchmark-reliability concerns in more depth.
- The **SEC's mandatory central clearing rule for UST repo** (originally June 2026, extended to June 2027) is the single largest structural change coming to this market — it will compress the "uncleared bilateral" segment and mechanically expand FICC-cleared and FICC-sponsored volumes, with second-order effects on dealer balance-sheet economics that are still being priced by the market.
- Repo market functioning is also the backdrop against which **UST auction dynamics** (a separate BofA "General" primer in this library, not yet built into this module) and dealer's Treasury inventory management play out — dealers' willingness to warehouse newly auctioned Treasuries is itself partly a function of how cheaply they can finance that inventory in repo.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- A repo/funding desk watches the spread between GCF, bilateral, and tri-party rates every morning as a read on where cash and collateral pressures sit; a widening GCF-to-tri-party spread with GCF pushing toward the top of the range is an early signal of collateral scarcity (often around heavy auction settlement) rather than cash scarcity, and calls for a different hedge than a broad-based SOFR rise.
- Around quarter-ends, desks pre-position for **specials-driven bilateral cheapening** and for reduced dealer intermediation capacity; a hedge fund needing repo financing on a quarter-end day should expect to pay up, and a desk managing client relationships plans balance-sheet allocation across clients weeks in advance rather than reactively.
- FICC sponsored repo capacity is treated by dealers as a **balance-sheet release valve** — when a bank's own leverage-ratio or GSIB-surcharge headroom is tight, routing client repo through the sponsored channel (rather than the traditional bilateral book) lets the desk keep serving clients (especially large hedge fund and MMF relationships) without directly consuming scarce balance sheet.
- Desks track **ON RRP balances** as the cleanest real-time gauge of "excess cash" in the system: falling ON RRP (as happened through 2023–25) is read as declining slack and a warning that SOFR volatility (and eventual upward drift toward or through IORB) is likely to increase, directly informing month-end and quarter-end funding cost assumptions used in relative-value and carry calculations.

---

## ⑥ China Market Comparison

- **China's repo market has an analogous tri-party/GCF vs. bilateral split, but no true equivalent to FICC's central-clearing role in cash Treasury repo.** Interbank bond repo (银行间债券回购) is centrally registered and settled through CCDC/SHCH, and exchange-market repo (交易所回购, GC001/GC007 among the most liquid) clears through China Securities Depository and Clearing (中国结算) — providing CCP-style anonymity and netting similar in spirit to FICC DVP/GCF, but the interbank bilateral segment (where most large institutional repo actually happens) remains bilaterally negotiated without a FICC-style sponsored-member netting workaround for balance-sheet-constrained banks.
- **No PBOC analogue to the SLR/GSIB-driven balance-sheet friction that dominates this primer.** Chinese banks' repo capacity is constrained primarily by the **净稳定资金比例 (Net Stable Funding Ratio)** and by regulatory windows on interbank lending concentration, but China has not experienced anything like the post-Basel III collapse in dealer repo market share described here — a reflection of a banking system still dominated by large state banks with ample balance sheet, rather than broker-dealers operating under US-style leverage-ratio constraints.
- **DR007 vs. R007 mirrors the SOFR-vs.-broader-repo distinction, but for different structural reasons.** As introduced in R01, DR007 (bank-only, interest-rate-bond collateral) is the "clean" institutional rate; R007 (all institutions, all qualifying collateral) is noisier and more prone to being pulled around by non-bank leverage — a genuine structural parallel to SOFR's exclusion of Fed repo and uncleared bilateral trades to avoid contamination by non-competitively-priced flows, even though the specific contamination sources differ (China: non-bank leverage cycles; US: specials and Fed operations).
- **China has nothing resembling US-style "specials" trading or the TMPG fails charge.** The absence of an active, liquid short-selling market for individual Chinese government bond CUSIPS at anywhere near US depth means collateral-specific repo pricing dislocations (specials) are far less economically significant in China — bond borrowing/lending (债券借贷) exists but at much lower volume, so this entire subsection of the primer has no meaningful domestic analogue for a Chinese fixed-income analyst to benchmark against.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| Tri-party vs. GCF | Tri-party is customer-to-dealer (MMF lends to broker-dealer); GCF is dealer-to-dealer (inter-dealer, anonymized via IDB, FICC as CCP) — GCF is technically a *subset* of tri-party settlement infrastructure but a functionally distinct market |
| Gross basis vs. net basis | Gross basis = cash price − converted futures price; net basis subtracts carry from gross basis, isolating the value of the futures seller's embedded delivery option |
| Repo vs. reverse repo | Same transaction, opposite perspective: the cash borrower (posts collateral, pays interest) calls it a "repo"; the cash lender (receives collateral, earns interest) calls the identical trade a "reverse repo" |
| SRF vs. FIMA repo | Both are Fed *lending* facilities (assets on the Fed's balance sheet) priced at the top of the range; SRF serves US primary dealers/banks against UST/agency/MBS collateral, FIMA repo serves foreign official institutions against UST collateral specifically |
| ON RRP vs. FICC sponsored repo | ON RRP is the Fed borrowing cash directly from eligible counterparties (a monetary-policy floor); FICC sponsored repo is a private-market clearing mechanism that lets dealers net down balance sheet while intermediating between private cash lenders and borrowers — no Fed balance-sheet involvement at all |

---

## ⑧ Discussion Questions

1. Suppose ON RRP balances fall from \$500bn to \$100bn over several months while UST issuance stays constant. Using the cash-vs-collateral framework in ②, explain what should happen to SOFR's position within the Fed's target range and to the SOFR-fed funds basis, and why.
2. A hedge fund wants to short a specific 10-year Treasury CUSIP that has gone deeply "special." Explain, from the perspective of both the short seller and the cash lender in the resulting repo trade, why the cash lender might accept a negative repo rate, and under what TMPG-related condition this becomes more or less likely.
3. Explain why funding a \$100 Treasury purchase through traditional bilateral repo increases a dealer's balance sheet by \$100, while the same economic transaction routed through FICC sponsored repo can leave the sponsor's balance sheet unchanged. What does the sponsor give up in exchange for this netting benefit?
4. A colleague argues that China's DR007 is "basically SOFR for China." Using the construction methodology of each rate described in ② and ⑥, identify one genuine structural similarity and one meaningful difference in what each rate actually measures.

---

## ⑨ Unit Summary

This unit dissects the plumbing beneath the SOFR rate introduced conceptually in R01: the tri-party, GCF, and bilateral segments that combine to produce it, the cash-vs-collateral balance that drives its level within the Fed's target range, and the dealer balance-sheet constraints (leverage ratio, SLR, GSIB surcharge) that determine how much of that cash-collateral matching capacity the market actually has on any given day. The single most important idea is that repo market functioning is not a free-floating price discovery process but one bounded on one side by regulatory capital constraints on dealer intermediation (which FICC sponsored repo partially works around) and on the other by the Fed's own facility corridor (ON RRP as floor, SRF as ceiling) — and that as ON RRP balances have fallen toward zero since 2023, the market has shifted from a "large ON RRP" regime where SOFR stays calmly anchored to a "low ON RRP" regime where SOFR volatility and upward drift toward IORB become the norm rather than the exception.

---

## ⑩ Next Unit Preview

R03 zooms in specifically on **SOFR's construction and its derivatives ecosystem** — how SOFR swaps and futures differ structurally from legacy LIBOR products, how SOFR spreads to Treasuries compare to fed funds OIS spreads, and the drivers of the SOFR-fed funds basis that this unit introduced only briefly.
