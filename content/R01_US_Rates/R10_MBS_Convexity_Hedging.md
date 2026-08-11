# R10. MBS Convexity Hedging & the Treasury Market

**Module**: R01 US Rates ｜ **Est. Time**: 25 min ｜ **Source**: BofA Global Research (Meghan Swiber, CFA; Ralph Axel; Michael Khankin, CFA; Lan Kuang), *"Primer: MBS convexity hedging and TSY market"*, US Rates Viewpoint, 18 March 2021 ｜ **Source File**: sources/BofA 全球利率手册（报告）/US Rates/BofA General--MBS convexity hedging and TSY market.pdf

---

## ① Learning Objectives

- Explain why agency MBS carry negative convexity while plain Treasuries and swaps carry positive convexity, and connect this to the borrower's embedded prepayment option.
- Identify the three major categories of active MBS duration hedgers (originators, servicers, asset managers/REITs) and describe the distinct mechanism by which each generates Treasury/swap flows.
- Work through a stylized numerical convexity-hedging example relating a rate shock to required duration-hedging notional.
- Explain how the composition of MBS holders has shifted over 20 years and why this has structurally reduced the severity of convexity-driven rate moves.
- Compare the 2003, 2013, and 2021 convexity events and identify what each was primarily driven by.

---

## ② Key Concepts

【Primer Core Content】

**Negative convexity is the defining feature of agency MBS.** Convexity measures how a bond's duration changes as rates change. A plain-vanilla bond with no embedded options is **positively convex**: its duration *lengthens* in a rate rally (amplifying gains) and *shortens* in a selloff (dampening losses) — a favorable asymmetry for the holder. Agency MBS instead embeds a **prepayment option** effectively sold by the investor to the mortgage borrower. When rates fall, borrowers refinance more, principal comes back early, and the bond's duration *shortens* right when reinvestment rates are falling (**contraction/call risk**) — the opposite of what a bondholder wants. When rates rise, borrowers refinance less, principal is returned later than expected, and duration *extends* right when reinvestment rates are rising (**extension risk**) — again the opposite of what's wanted. This double-sided unfavorable duration response — cash flows accelerate into rallies and extend into selloffs — is **negative convexity**, and it typically dwarfs the (positive) convexity of the Treasuries or swaps an MBS investor might otherwise hold.

![Price/yield profile of a non-callable bond vs. an MBS of similar duration](assets/r01/r10_fig1_negative_convexity_profile.png)

*Figure R10-1. Par-priced MBS (light blue) vs. a similar-duration non-callable bond (dark blue) as yields move: the MBS curve bends the "wrong way" — flatter (shorter duration) as yields fall, steeper (longer duration) as yields rise — the textbook visual for negative convexity, with the price-return formula $\Delta P/P = -D\Delta y + \frac{C}{2}\Delta y^2$ annotated directly on the chart. Source: BofA Global Research — reproduced from the source primer, p.2.*

**Because negative convexity moves duration the "wrong way," hedgers must actively rebalance.** An MBS investor hedging duration with Treasuries or swaps must **buy duration** when rates fall (MBS duration has shortened, hedge needs topping up) and **sell duration** when rates rise (MBS duration has extended, hedge needs building) — a mechanically pro-cyclical rebalancing pattern that, if large enough in aggregate, **amplifies** the underlying rate move rather than dampening it. The magnitude of this effect depends on three things: the size/speed of the rate move, the convexity of the outstanding MBS universe, and how much of the MBS universe is actively duration-hedged in the first place.

**Three distinct participant groups generate convexity-related flows, each through a different mechanism.**
- **Mortgage originators** (retail banks/brokers) are long duration between locking a borrower's rate and selling the loan into the secondary market. They hedge by selling MBS forward in the TBA ("to be announced") market, sized to the expected **pull-through rate** — the share of rate locks that actually close (e.g., 70% pull-through means selling \$700mm TBA per \$1bn of locks). Rising rates *raise* the pull-through rate (borrowers who locked become more eager to close before their lock expires), forcing originators to sell *more* TBA than initially planned — a genuinely pro-cyclical, rate-rise-accelerating flow that passes through to dealers, who in turn sell Treasuries or pay fixed in swaps to manage their own resulting duration exposure.
- **Mortgage servicers** hedge the duration of **mortgage servicing rights (MSRs)** — interest-only cash flows whose value is highly sensitive to prepayment speeds. Bank servicers face regulatory hedging requirements; non-bank servicers (about 60% of the market) hedge less consistently, since rising origination fees in a rate rally partially offset falling MSR values organically. MSR convexity is most negative precisely when underlying mortgages are near the money and about to begin refinancing in volume — the March 2019 rally is cited as an example where prepayment speeds picked up sharply into the rally, sharpening MSR negative convexity right as it mattered most.
- **REITs and other asset managers** hold MBS as a leveraged relative-value position and hedge duration by selling Treasuries/paying fixed in swaps as rates rise (extending duration) and adding duration as rates fall. REITs also selectively favor **specified pools** with more favorable (less negative) convexity profiles rather than the generic TBA-eligible universe.

**The composition of MBS holders has shifted dramatically toward non-hedgers, structurally dampening convexity events.** Twenty years ago, roughly half the agency MBS market was held by investors who actively manage duration (money managers, GSEs, REITs); by the time of this primer, that share had fallen to roughly 15%. Money managers' share fell from ~20% to ~10%; GSEs (Fannie/Freddie) went from holding nearly a quarter of the market in 2005 to under 2% by Q3 2020, driven by FHFA conservatorship rules capping their investment portfolios at $250bn each post-2008; REITs, which partially filled the gap from 2010–2013, were themselves forced into deleveraging around the 2013 "taper tantrum" and now hold under 3%. Meanwhile, **banks (~35%) and the Fed (~30% as of Q3 2020) — neither of which hedges duration — together hold over 65% of the market**, and the Fed in particular has systematically absorbed the *riskiest, cheapest* (most negatively convex) bonds onto its own unhedged balance sheet, further reducing the negatively convex exposure sitting with active hedgers.

**Three convexity events compared: 2003, 2013, 2021.** The magnitude of required convexity-driven hedging, measured as 10-year-equivalents needed per 25bp rate move as a share of the total Treasury market, has fallen sharply: **~10.1%** of the Treasury market in June 2003, **~1.7%** in May 2013, and **~0.5%** in February 2021.
- **2003** was the most severe: MBS outstanding was heavily concentrated in a narrow coupon band, creating a sharp "trigger point," and hedging came from both money managers and the origination pipeline — contributing to a ~150bp rate selloff over three months, with meaningfully wider swap spreads (duration hedging via fixed-rate swaps) and wider MBS OAS (pipeline hedging concentrated in MBS).
- **2013** (taper tantrum) was driven primarily by money-manager hedging as the 10-year rose from 1.7% to 3%, with a more evenly distributed coupon stack than 2003 producing a more gradual ("banded" rather than "flashpoint") hedging response, and a smaller swap-spread reaction consistent with money managers' reduced share of the market by then.

![Convexity-driven hedging need by participant type, 2003 vs. 2013 vs. 2021](assets/r01/r10_fig3_convexity_events_history.png)

*Figure R10-3. The primer's headline comparison table: total 10y-equivalent hedging need per 25bp move fell from \$169bn (10.1% of the Treasury market) in Jun-03 to \$105bn (1.7%) in May-13 to just $63bn (0.5%) in Feb-21 — the secular decline in convexity-event severity described above, broken out by pipeline/MSR/REIT/money-manager contribution. Source: BofA Global Research — reproduced from the source primer, p.7.*
- **2021** (February) was driven almost entirely by **pipeline hedging** — money-manager and REIT shares had declined further, and MSR portfolios were not negatively convex at the time — as elevated mortgage originations near the 1.25% mortgage-rate threshold forced heavier-than-usual originator TBA selling.

**A widening primary/secondary (P/S) spread has recently limited convexity risk, but this buffer is not permanent.** A wide gap between the rate borrowers are actually offered (primary mortgage rate) and the underlying MBS/Treasury rate (secondary rate) dampens the sensitivity of the primary rate — and thus of pull-through behavior — to Treasury yield moves. As the P/S spread compresses toward its structural floor (around 105bp per the primer), mortgage-rate sensitivity to Treasury yields rises, and with it the potential for pipeline-driven convexity hedging to become a more significant driver of rate moves again.

---

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) The convexity-adjusted price/yield relationship**
$$
\frac{\Delta P}{P} = -D \cdot \Delta y + \frac{C}{2} \cdot (\Delta y)^2
$$
For a positively convex bond, $C > 0$ adds to returns in both directions (a favorable, if second-order, effect); for MBS, $C < 0$, so the second term *subtracts* from returns regardless of the direction of $\Delta y$ — this is the algebraic statement of "negative convexity hurts you whichever way rates move." (Note the MBS convention: convexity is quoted in percentage points rather than the small-decimal convention typical for Treasuries — e.g., a 30-year Treasury bond convexity of 0.06 is quoted as "6" in MBS terms.)

**(2) Worked hedging-notional example**
Assume an MBS portfolio has current duration 7, a hedged notional of \$100bn (so a "10-year equivalent" exposure of \$70bn), and convexity $C = -2$ (meaning duration extends ~2 years per 100bp rate rise). For a rate move of $\Delta y$ (in 100bp units):
$$
\Delta D = \frac{|C|}{100} \times \Delta y \times 100 = |C| \cdot \Delta y, \qquad D_{\text{new}} = D + \Delta D
$$
$$
\text{New 10y-equivalent} = \frac{\text{USD amount} \times D_{\text{new}}}{10}, \qquad \text{UST hedging need} = \text{Old 10y-equiv.} - \text{New 10y-equiv.}
$$

| Rate move (bp) | $\Delta$ Duration | New duration | New 10y-equiv. (\$bn) | Hedging need (\$bn) |
|---|---|---|---|---|
| 25 | 0.5 | 7.5 | 75 | −5 |
| 50 | 1.0 | 8.0 | 80 | −10 |
| 100 | 2.0 | 9.0 | 90 | −20 |

(Negative hedging need = additional Treasury/swap **selling** required to keep portfolio duration constant as rates rise — this is the mechanical source of convexity-driven Treasury selling described in ②.)

![Stylized worked example of convexity-driven hedging need](assets/r01/r10_fig2_hedging_worked_example.png)

*Figure R10-2. The source primer's own version of the table above — same mechanics, showing how a fixed convexity assumption (−2) and a $100bn hedged position translate a rate shock directly into a dollar hedging need, scaling roughly linearly with the size of the rate move. Source: BofA Global Research estimates — reproduced from the source primer, p.3.*

**(3) Convexity impact scaled to the Treasury market**
$$
\text{\% of TSY market impacted} = \frac{\text{Total 10y-equivalent hedging need across all participants}}{\text{Total marketable Treasury market size}}
$$
This ratio — 10.1% (2003), 1.7% (2013), 0.5% (2021) — is the primer's headline metric for the secular decline in convexity-event severity.

| Symbol | Meaning |
|---|---|
| $D$ | Effective duration |
| $C$ | Convexity (MBS convention: percentage points, e.g., $-2$) |
| $\Delta y$ | Rate shock (in 100bp units for the worked table) |
| Pull-through rate | Share of rate locks that ultimately close into funded loans |
| P/S spread | Primary mortgage rate minus secondary (MBS/Treasury-linked) rate |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- The prepayment-option framing here (borrower holds a call option on their mortgage, effectively "sold" by the MBS investor) is the same options-embedded-bond logic used to analyze callable agency debt and convertible bonds — negative convexity is a general feature of any instrument where the issuer/borrower holds an exercise option that the investor is short.
- The shift in MBS holder composition toward banks and the Fed (both non-hedgers) is directly connected to the Fed balance-sheet mechanics in **R01 (Fed Policy Plumbing & Balance Sheet)**: agency MBS holdings are one of the two major asset categories (alongside USTs) on the Fed's balance sheet, and QT roll-off of MBS (distinct from UST roll-off) is itself a slow-moving redistribution of negatively convex assets back toward a market that, per this primer, has structurally less capacity to hold and hedge them than it did 20 years ago.
- Convexity-driven Treasury/swap selling is a **rate-move amplifier** analogous in spirit (though different in mechanism) to gamma-hedging dynamics in equity options markets — both describe a feedback loop where market participants' *required* hedging activity pushes prices further in the direction they are already moving, rather than providing offsetting liquidity.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- Rates desks track MBS "convexity thresholds" — mortgage-rate levels at which prepayment sensitivity accelerates sharply — as a leading indicator of when hedging-driven Treasury/swap flows are likely to intensify, independent of the macro data calendar.
- Swap-spread desks read swap-spread widening episodes partly through this convexity lens: since much MBS/pipeline hedging is executed via paying fixed in swaps rather than selling cash Treasuries, a widening swap spread alongside a sharp rate move is itself informative about how much of the move is convexity-related versus macro-data-driven.
- MBS desks monitor the P/S spread specifically because of its convexity implications: a compressing P/S spread is watched as an early warning that pipeline-driven convexity hedging could become a larger driver of Treasury flows than it has been in recent, wide-P/S-spread years.

---

## ⑥ China Market Comparison

- **China's MBS/RMBS market is negligible in scale relative to the outstanding mortgage book, so this entire dynamic has essentially no onshore analogue.** Chinese residential mortgages are overwhelmingly originated and **held on bank balance sheets** rather than securitized into tradeable, negatively convex bonds; residential mortgage-backed securities (个人住房抵押贷款证券化, e.g., 建元 series) exist but represent a small fraction of the mortgage stock, in sharp contrast to the US system where agency MBS securitizes the large majority of conforming mortgages into a deep, liquid, and (per this primer) increasingly bank/Fed-held market.
- **The structural reason is the funding model, not a lack of prepayment risk.** Chinese mortgage borrowers do face prepayment behavior (and banks do bear associated interest-income risk), but because the loans mostly sit on bank balance sheets funded by deposits rather than being packaged into securities sold to duration-hedging asset managers, prepayment risk does not generate the kind of **market-wide Treasury/swap hedging flows** described in this primer — there is no equivalent "pipeline hedging" or "MSR hedging" community whose aggregate rebalancing could feed back into CGB yields.
- **This is a case where forcing a comparison would be misleading rather than illuminating**: the interesting China-market takeaway is precisely the *absence* of a comparable feedback channel, which is itself informative about how differently interest-rate risk is distributed across the financial system in a bank-balance-sheet-centric mortgage market (China) versus a securitization-centric one (the US) — a structural point worth understanding on its own terms rather than searching for a forced analogue.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| Positive convexity vs. negative convexity | Positive convexity helps the holder in both rate directions (duration lengthens in rallies, shortens in selloffs — the "good" asymmetry); negative convexity hurts in both directions (duration shortens in rallies, extends in selloffs) |
| Contraction risk vs. extension risk | Contraction (call) risk = principal returned early in a rally, forcing reinvestment at lower rates; extension risk = principal returned late in a selloff, delaying reinvestment at higher rates — both are consequences of the same embedded prepayment option |
| Pipeline hedging vs. MSR hedging | Pipeline hedging manages an originator's short-term exposure between rate lock and loan sale (driven by pull-through rate changes); MSR hedging manages a servicer's long-lived interest-only cash-flow exposure (driven by prepayment-speed sensitivity of servicing fees) |
| MBS convexity quoting convention vs. Treasury convention | MBS convexity is quoted in percentage points (e.g., "−2"); Treasury/swap convexity is quoted in small decimals (e.g., 0.06 for a 30y bond) — the same underlying $C/2 \cdot (\Delta y)^2$ term, different scaling convention |
| Active hedger share vs. total market size | A shrinking active-hedger share (15% by 2021, from ~50% two decades earlier) reduces convexity-event severity even if the total MBS market and its intrinsic (per-dollar) negative convexity are unchanged — severity depends on how much of the negatively convex exposure is actually being dynamically hedged |

---

## ⑧ Discussion Questions

1. Using the worked example in ③(2), explain why a 100bp rate rise generates *four times* the hedging need of a 25bp rate rise (−20bn vs. −5bn) rather than scaling linearly, and connect this to the role of convexity $C$ in the price/yield formula.
2. The 2003 and 2021 convexity events had similar underlying mechanisms (both involved significant pipeline hedging) but vastly different market impact (10.1% vs. 0.5% of the Treasury market). Using the holder-composition data in ②, explain the primary structural reason for this difference.
3. If the primary/secondary mortgage spread continues compressing toward its ~105bp floor, walk through the mechanism by which this would make future rate selloffs more prone to convexity-driven amplification, even without any change in the underlying MBS holder composition.
4. Explain why China's bank-balance-sheet-centric mortgage funding model means the MBS convexity-hedging feedback loop described in this unit has no meaningful onshore parallel, and identify what alternative channel (if any) might transmit Chinese mortgage-rate risk into the broader bond market instead.

---

## ⑨ Unit Summary

The single most important idea in this unit is that MBS negative convexity — the mechanical consequence of the borrower's embedded prepayment option — forces active duration hedgers to buy Treasuries/swaps into rallies and sell them into selloffs, a rebalancing pattern that can *amplify* rather than dampen the underlying rate move; but the *severity* of this amplification has fallen dramatically over the past two decades (from ~10% to ~0.5% of the Treasury market per 25bp move) because the share of the MBS market held by active hedgers (money managers, GSEs, REITs) has shrunk from roughly half to roughly 15%, with banks and the Fed — neither of which hedges duration — now holding the majority of the market instead. This structural shift means today's convexity events are driven overwhelmingly by originator **pipeline hedging** rather than the money-manager-driven dynamics that dominated 2003, and the ongoing compression of the primary/secondary mortgage spread is the key variable to watch for whether pipeline-driven convexity risk intensifies again.

---

## ⑩ Next Unit Preview

The next unit continues the US Rates general-topics sequence, turning to a very different source of rate-market volatility: G10 FX intervention, its mechanics, and its implications for the Treasury market.
