# R06. Rates Basics: Fixed vs. Float

**Module**: R01 US Rates ｜ **Est. Time**: 20 min ｜ **Source**: BofA Global Research (Ralph Axel), *"Rates basics: fixed versus float"*, US Rates Watch, 24 April 2024 ｜ **Source File**: sources/BofA 全球利率手册（报告）/US Rates/BofA General--Rates basics_fixed versus float.pdf

---

## ① Learning Objectives

- Explain why the swap market's no-arbitrage structure makes a fixed rate mechanically equivalent to the market's average expected floating rate path.
- Decompose the fixed-vs-float decision into a near-term component (path/speed of Fed cuts or hikes) and a long-term component (the terminal/neutral rate).
- Work through the bank asset-liability management (ALM) logic of swapping reserves, Treasuries, and MBS between fixed and floating exposure.
- Identify which market participants (corporates, banks, bond portfolios, the Treasury, repo users, households) face a fixed-float decision and what drives each of their choices.
- Assess why the historical bias toward floating being cheaper than fixed (1980–2019) may not be a reliable guide going forward.

---

## ② Key Concepts

【Primer Core Content】

**The swap market as the engine of the fixed-float decision.** At any moment, the "at the money" fixed swap rate for any tenor is set so that a payer and receiver of fixed are exactly indifferent — this is a pure consequence of a no-arbitrage market, and it is what gives an on-market fixed-to-float swap zero value at inception. Practically, this means the fixed rate for any maturity is nothing more than the market's current best estimate of the **average overnight floating rate** the Fed will deliver over that period. Buy a 5-year fixed-rate Treasury and hold it 5 years, and — ignoring price risk from yield changes along the way — you earn today's 5-year average of forward rates; roll overnight floating instead, and you earn whatever path the Fed actually delivers. The entire fixed-vs-float decision, stripped of accounting and liability-management considerations, reduces to one question: **will the realized path of overnight rates end up above or below what's priced in today's forwards?**

![Term rates as averages of short-dated forward rates](assets/r01/r06_fig1_forward_averaging.png)

*Figure R06-1. The 2y/5y/10y term rates are simply the average of the 1-month forward fed funds path over 24/60/120 months — the geometric basis of the no-arbitrage identity in ③(1). Source: BofA Global Research — reproduced from the source primer, p.2.*

**Two horizons, two different questions.** The Fed's expected path can be split into (1) a near-term trajectory of hikes/cuts and (2) a longer-run resting ("terminal") level. For a 2–3 year fixed-float decision, what matters is the *timing and pace* of the near-term cutting or hiking cycle — a 3-year fixed rate "locks in" the market's currently priced cutting cycle, so if you believe the Fed will cut later or less than priced, term rates look "too low" and paying floating (or receiving fixed) becomes attractive. For a 4-year-plus horizon, the terminal rate dominates: the Fed's own long-run "dot" (historically around 2.5% median since 2019, well below a 4%-ish market-priced terminal seen in 2024) versus what the market has priced is the key input. If you think the market's terminal-rate assumption is too high, you'd rather receive long-term fixed (locking in the richer level) than receive floating, and vice versa for paying.

**A concrete scenario framework.** The primer illustrates this by showing how alternative Fed-path assumptions map mechanically into term rates. Holding the Fed at its current level longer (a delayed first cut, or a higher eventual terminal) pushes every point on the curve — 2y, 5y, 10y, 30y — higher, with the long end most sensitive to the terminal-rate assumption and the short end most sensitive to the timing of the first move. This is a direct, mechanical translation exercise: given any Fed-path scenario, one can compute the term rates consistent with it by averaging 1-month forward rates across the relevant window, and use the result to judge whether current market pricing looks rich or cheap relative to one's own view.

**History is not necessarily a guide.** From 1980–2019, the 5-year Treasury fixed rate averaged about 150bp *above* the realized 5-year path of overnight rates — meaning that, historically, borrowing floating (or receiving floating in a swap) would have saved money on average. This reflects roughly four decades of a persistently dovish-relative-to-market-expectations Fed presiding over disinflation. The primer is explicitly skeptical that this bias continues, given a higher-inflation-risk regime and a central bank community now more wary of ever cutting back toward the zero lower bound — meaning the historical "floating wins" pattern may be a relic of a benign-inflation era rather than a durable structural feature of the rates market.

![5y fixed rate minus 5y realized average floating rate, 1975-2019](assets/r01/r06_fig2_fixed_vs_float_history.png)

*Figure R06-2. From 1980-2019 the 5y Treasury fixed rate averaged roughly 150bp above the realized 5y path of overnight rates, meaning floating generally "won" on realized cost — the historical pattern the primer cautions against extrapolating. Source: BofA Global Research — reproduced from the source primer, p.5.*

**Who actually faces this decision, and why.**

| Participant | Core fixed-float tension |
|---|---|
| **Corporations** | Manage debt/asset mix via swaps, caps/floors; most bank borrowing is floating by default, later swapped as needed; issuance flows around swap spreads |
| **Banks / ALM** | Reserves earn a floating rate (IORB); banks choose among holding reserves flat, swapping securities to floating (SOFR + spread), or holding unswapped duration — each choice trades liquidity value, capital risk-weighting, and spread/duration risk |
| **Bond portfolios** | Compare all assets on a floating-equivalent basis (e.g., MBS at SOFR+140bp vs. a 5y Treasury at SOFR+25bp vs. AA CMBS at SOFR+200bp) for apples-to-apples relative value |
| **US Treasury (issuer)** | Chooses bills vs. notes/bonds based on funding-cost stability and market functioning, not a rate view; more bills = more interest-expense volatility tied to Fed policy |
| **Repo/leverage users** | SOFR-financed positions are inherently floating; a term SOFR swap can lock financing cost for a chosen horizon |
| **Households** | Bank deposits are effectively floating (banks reprice with a lag); CDs and fixed-rate mortgages let households lock in fixed — the 30-year fixed mortgage is the dominant US household choice |

Banks illustrate the tradeoff with the most granularity: holding reserves at flat IORB preserves intraday liquidity; swapping a Treasury to floating (e.g., 3y UST swapped to SOFR+15bp when IORB is SOFR+9bp) picks up a modest, quantifiable spread but adds swap-spread risk; and holding an unswapped Treasury locks in a known yield but adds duration risk to the balance sheet. Risk-weighting further complicates the choice — reserves, Treasuries, and Ginnie Mae MBS carry 0% risk weight and Level 1 HQLA status, while Fannie/Freddie MBS and FHLB notes are 20% risk-weighted and provide less liquidity value per dollar.

---

## ③ Formulas & Mechanics

【Primer Core Content】

This is a conceptual primer rather than a formula-heavy one, but the core relationship is a precise no-arbitrage identity, and one worked bank-ALM example is worth writing out in full.

**(1) Term rate as the average of forward floating rates**
$$
r_{n\text{y}} \;\approx\; \frac{1}{12n}\sum_{i=0}^{12n-1} f_{i}
$$
where $f_i$ is the 1-month forward rate starting $i$ months from today. This is exactly why a 2y rate is the average of the spot 1-month rate compounded with 23 subsequent 1-month forwards, a 5y rate averages over 60 months, and a 10y rate over 120 months — the same building-block logic developed further in R07's spot-vs-forward framework.

**(2) The fixed-float breakeven condition**
An investor is indifferent between paying fixed at $r_{n\text{y}}$ and paying the realized floating path $\{o_1, o_2, \ldots, o_{12n}\}$ exactly when
$$
r_{n\text{y}} = \frac{1}{12n}\sum_{i=1}^{12n} o_i
$$
Any deviation between one's own expected floating path and the market-implied $r_{n\text{y}}$ is the entire economic content of a fixed-vs-float view — everything else (accounting, competitor behavior, cash-flow certainty preferences) is a separate consideration layered on top.

**(3) Worked bank ALM arbitrage example**
A bank holding reserves earns $\text{IORB} = \text{SOFR} + 9\text{bp}$ (as of the primer's snapshot). A 3-year Treasury swapped to floating yields $\text{SOFR} + 15\text{bp}$, so swapping and buying the Treasury instead of holding reserves picks up a **4bp** net carry advantage (the quoted spread pickup after accounting for swap execution), i.e.
$$
\Delta_{3y} = (\text{SOFR}+15\text{bp}) - \text{IORB} \approx 4\text{bp}
$$
At the 5-year point, the swapped-Treasury floater richens further to $\text{SOFR}+25\text{bp}$, widening the potential pickup versus IORB — but only if SOFR itself does not compress further relative to IORB in the interim. The bank's decision is a three-way tradeoff between (a) the explicit basis-point carry pickup, (b) swap-spread risk (the swapped Treasury's value moves with swap spreads, not just outright rates), and (c) intraday liquidity value forfeited by not holding flat reserves.

| Symbol | Meaning |
|---|---|
| $r_{n\text{y}}$ | $n$-year fixed (term) rate |
| $f_i$ | 1-month forward rate, $i$ months forward |
| $o_i$ | realized overnight rate in month $i$ |
| IORB | interest on reserve balances (floating rate paid to banks) |
| SOFR | secured overnight financing rate |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- The forward-rate-as-building-block logic here is the same identity explored in depth in **R07 (Spot vs. Forward)** — R06 applies it to the *decision* of whether to be fixed or floating, while R07 applies it to *pricing* breakevens and rolldown for an existing position.
- The bank ALM discussion assumes fluency with the IORB/SOFR corridor mechanics introduced in **R01 (Fed Policy Plumbing & Balance Sheet)** — understanding why IORB sits where it does relative to SOFR is a prerequisite for understanding why the swapped-Treasury carry trade exists at all.
- The historical-bias discussion (floating cheaper than fixed, 1980–2019) is a classic illustration of the **term premium** concept in fixed income: if realized floating rates persistently undershoot what fixed rates priced in, it implies term rates embedded a positive risk premium over pure rate expectations for four decades — a structural feature that itself may be regime-dependent (lower in a credibly anchored low-inflation regime, higher when inflation risk is asymmetric to the upside).

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- A liability manager (corporate treasurer or bank ALM desk) revisits its fixed/floating mix whenever Fed pricing shifts materially — a repricing of the terminal rate changes the attractiveness of locking in long-term fixed debt far more than it changes near-term floating costs, so desks track the *terminal* dot separately from the *near-term* cut path when deciding when to term out debt.
- Relative-value desks routinely convert every credit/duration asset to a **floating-equivalent spread** (e.g., "MBS at SOFR+140bp vs. Treasury at SOFR+25bp") specifically so that assets of different maturities and coupon structures can be compared on a common, duration-neutral basis — this "floater-equivalent" lens is standard practice across bond portfolio management.
- Bank Treasury/ALM desks watch the swapped-Treasury-vs-IORB spread as a live carry trade signal: when the pickup from swapping a short Treasury to floating widens meaningfully versus holding reserves flat, banks increase Treasury holdings and swap them to floating, which is itself a documented driver of front-end (1y–3y) swap spread richening.

---

## ⑥ China Market Comparison

- **China's fixed-float swap market is real but structurally narrower.** The onshore **FR007 (7-day repo rate) interest rate swap** is the dominant CNY IRS reference, analogous in spirit to a SOFR OIS swap, but liquidity and tenor depth are far more concentrated in the front end (out to 5y) than the deep, liquid US swap curve that runs cleanly out to 30y and beyond — Chinese corporates and banks have meaningfully less ability to express a fixed-float view at very long tenors.
- **The starkest contrast is household mortgages.** In the US, the 30-year fixed-rate mortgage is the overwhelmingly dominant product, letting households lock in financing cost for three decades regardless of the future Fed path. In China, mortgages are conventionally **floating-rate, repriced annually off the 5-year LPR (贷款市场报价利率)** plus a fixed spread set at origination — meaning Chinese households bear the interest-rate-path risk directly and continuously that US households can shed via a fixed-rate product. This is a first-order structural difference in how monetary policy transmits to household balance sheets in the two systems.
- **PBOC vs. Fed policy-path pricing is a less mature market signal in China.** The primer's core method — inferring a market view on the central bank's path from term-rate levels — works cleanly in the US because SOFR OIS forwards are liquid and continuous. In China, the absence of an equally deep, continuously-traded OIS-equivalent curve referencing the 7-day OMO or MLF rate means market-implied "PBOC path" signals are noisier and rely more on bond-yield curve shape (CGB 1y/10y) than on a clean forward-rate decomposition.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| Fixed rate vs. average expected floating rate | Not merely correlated — under no-arbitrage they are *definitionally* the same number for an on-market swap; a fixed rate is nothing but a floating-rate forecast packaged as a single number |
| Near-term Fed view vs. terminal-rate view | Near-term view drives the 2–3y fixed-float decision (timing/pace of cuts); terminal-rate view dominates 4y+ decisions — conflating the two horizons leads to mis-sized positions |
| Swapping a security to floating vs. holding it unswapped | Swapping isolates spread risk (Treasury-vs-swap basis) while removing outright duration risk; holding unswapped keeps duration risk but removes swap-spread risk — they are different risk exposures, not degrees of the same risk |
| Carry-driven floating preference vs. cash-flow-certainty preference | A view that floating "wins" on expected cost is a *rates* argument; a preference for fixed cash flows for budgeting/hedge-accounting reasons is a *risk-management* argument — the primer stresses these are separate and can point in opposite directions |
| Historical average outcome vs. current fair pricing | That floating "beat" fixed by 150bp on average from 1980–2019 is a historical realization, not evidence that today's forward curve is mispriced — forwards are already the market's unbiased(-ish) estimate given available information |

---

## ⑧ Discussion Questions

1. A bank currently holds reserves flat at IORB. Using the ALM framework in ②, walk through the three concrete alternatives it has for those reserves and the specific risk each alternative introduces that flat reserves do not carry.
2. If the market currently prices the Fed's terminal rate at 4% but you believe post-disinflation terminal will land at 2.5% (near the historical Fed "dot"), which side of a 10-year fixed-vs-floating swap would you want to be on, and why does this differ from the position you'd take if your disagreement were only about the *timing* of the first cut?
3. Explain why the 1980–2019 pattern of floating being cheaper than fixed is not, by itself, evidence of a repeatable "risk premium" that a floating-rate borrower can count on going forward.
4. A Chinese household with a floating LPR-linked mortgage effectively cannot access the US-style fixed-rate mortgage product. Using the structural comparison in ⑥, explain what this implies about how PBOC policy changes transmit differently to Chinese vs. US household balance sheets.

---

## ⑨ Unit Summary

The fixed-vs-float decision, once financial-engineering complexity is stripped away, is entirely a bet on whether the realized path of overnight rates over a chosen horizon will land above or below what today's forward curve already prices — because a no-arbitrage swap market forces the fixed rate to equal exactly that average forward path. Layered on top of this pure rates view are separate, real-world considerations (near-term cut timing vs. long-run terminal rate, cash-flow certainty, balance-sheet risk-weighting, and each participant's idiosyncratic liability structure), and the historical record that floating has "won" for four decades is a fact about the 1980–2019 disinflationary regime, not a law of markets that should be extrapolated forward without independently interrogating the current forward curve.

---

## ⑩ Next Unit Preview

R07 builds directly on the forward-rate machinery introduced here, developing spot-vs-forward pricing, carry, and rolldown as a formal breakeven framework for evaluating individual Treasury and swap trades.
