# R01. Fed Policy Plumbing & Balance Sheet

**Module**: R01 US Rates – Funding ｜ **Est. Time**: 40 min ｜ **Source**: BofA Global Research (Mark Cabana, CFA; Katie Craig), *"Fed plumbing & balance sheet"*, Rates Teach-in Series 2025, 4 July 2025 ｜ **Source File**: sources/BofA 全球利率手册（报告）/US Rates/BofA Funding--Fed plumbing & balance sheet.pdf

---

## ① Learning Objectives

- Understand the Fed's legal mandate, governance structure, and why FOMC votes split along a hawk/dove spectrum.
- Name the five key policy rates in the Fed's toolkit (IORB, ON RRP, SRF, EFFR, SOFR, OBFR) and explain how each pins the effective fed funds rate inside its 25bp target range.
- Read a Fed balance sheet snapshot (assets vs. liabilities) and explain what reserves, the ON RRP, and the TGA represent economically.
- Understand quantitative tightening (QT) mechanically — why it drains reserves, and why the Fed stops it before reserves become "scarce."
- Be able to map every concept in this unit onto its PBOC/CFETS analogue in the Chinese money market.

---

## ② Key Concepts

【Primer Core Content】

**Why the Fed exists.** Established by the Federal Reserve Act of 1913 to provide an "elastic currency" (a money supply that could flexibly expand and contract), the Fed's mandate was rewritten by the 1978 Humphrey-Hawkins Act into the modern **dual mandate**: maximum employment (Fed estimates the longer-run rate at 3.5–4.5%) and stable prices (2% PCE inflation), with "moderate long-term interest rates" treated as a natural consequence of achieving the first two. The Fed is also the primary supervisor of US bank holding companies, foreign banking organizations operating in the US, and state-chartered member banks, and it monitors system-wide financial stability. Critically, the Fed is **not funded by Congressional appropriation** — its income comes from interest on the securities it owns and fees for priced services (e.g., check clearing). Net income after costs is remitted to the US Treasury; when the Fed's interest expense on reserves exceeds its interest income (as happened as rates rose in 2022–23), remittances go negative and the shortfall accumulates on the Fed's balance sheet as a **deferred asset**, to be repaid out of future profits before ordinary remittances resume.

**Governance.** The system has 12 regional Federal Reserve Banks plus a 7-member Board of Governors in Washington (presidential appointees, 14-year terms) that reports to Congress and oversees the regional banks. Monetary policy itself is set by the **FOMC**: all 7 governors + the New York Fed president (a permanent voter, since NY executes open market operations) + 4 of the other 11 regional presidents on a rotating annual basis. Governors tend to vote more centrist; regional presidents skew more toward the "hawk" (inflation-focused, prefers tighter policy) or "dove" (growth-focused, prefers looser policy) extremes — in 2025 the primer notes the rotating regional cohort skews slightly more hawkish than in 2024, which is a genuinely useful "read" on how contested a given meeting's dissents are likely to be.

**The corridor system — five rates, one 25bp range.** Since the 2008 shift to "ample reserves" policy implementation, the Fed no longer targets fed funds by scarce-reserve open-market operations; instead it sets a 25bp **target range** and uses administered rates to keep market rates inside it:

| Rate | What it is | Who uses it | Where it typically sits |
|---|---|---|---|
| **IORB** (Interest on Reserve Balances) | Rate the Fed pays banks on reserves parked at the Fed | Depository institutions | Interior of the range (main "anchor") |
| **ON RRP** (Overnight Reverse Repo Facility) | Fed borrows cash overnight from a *broad* counterparty list (money market funds, GSEs, banks, primary dealers), posting Treasuries as collateral | MMFs mainly | **Floor** of the range |
| **SRF** (Standing Repo Facility) | Fed lends cash overnight against UST/agency/agency-MBS collateral to primary dealers and select banks | Primary dealers, select banks | **Ceiling** of the range (currently set at the top) |
| **EFFR** (Effective Fed Funds Rate) | Volume-weighted median rate on *unsecured* overnight interbank USD loans | GSEs (mainly FHLBs) lend, banks borrow | Just above IORB in ample reserves; the Fed's actual operating target |
| **OBFR** (Overnight Bank Funding Rate) | EFFR plus Eurodollar transactions | MMFs, corporates, foreign central banks lend; banks borrow | Very close to EFFR |
| **SOFR** (Secured Overnight Financing Rate) | Volume-weighted median of *secured* (repo) overnight UST borrowing: tri-party, GCF, and cleared bilateral repo | MMFs/dealers lend, hedge funds/dealers borrow (~$2.5tn daily volume) | Usually below IORB, with spikes around large UST settlement dates (month-end, quarter-end, coupon/bill settlement) |

![Fed reserve balances and the EFFR/IORB corridor](assets/r01/r01_fig1_iorb_corridor.png)

*Figure R01-1. Left: Fed reserve balances, hovering around $3.4tn. Right: EFFR trades below IORB in the "ample reserves" regime, with the IORB−EFFR spread (grey) compressing as reserves tightened. Source: BofA Global Research, Bloomberg — reproduced from the source primer, p.11.*

The economic logic of why EFFR sits *above* IORB even though "no bank should lend below IORB in theory": **GSEs (mainly Federal Home Loan Banks) are not depository institutions and cannot earn IORB.** They therefore have every incentive to lend their overnight cash into the fed funds market at any rate above zero, which is exactly what makes FHLBs the dominant *lender* in the fed funds market — while foreign banks (which face different reserve-requirement/deposit-insurance-fee treatment than domestic banks) are the dominant *borrower*, often engaging in a low-risk "IORB arbitrage" (borrow fed funds below IORB, deposit as reserves, earn IORB). Domestic banks borrow fed funds mainly when they have a genuine same-day liquidity need. The primer's own summary table (reproduced in Fabric below) makes this cash-flow map explicit.

**The Fed's balance sheet.** Quantitative easing (QE) rounds (2008–2014, 2020–2022) expanded the balance sheet through large-scale purchases of Treasuries and agency MBS. As of the primer's snapshot (2 Jul 2025): **total assets ≈ \$6.71tn** — \$4.21tn UST, \$2.14tn agency MBS, a token \$8bn CMBS, near-zero repo (SRF + FIMA repo), \$5.5bn discount window, \$6.9bn other lending facilities. On the liability side, every dollar of securities the Fed buys shows up as a **reserve balance** credited to the seller's bank — reserves stood at ≈\$3.35tn. The **ON RRP** balance (money funds parking cash at the Fed instead of lending it into private markets) collapsed from a \$2.4tn peak in March 2023 to \$211bn by July 2025 as bill supply absorbed that cash instead. The **Treasury General Account (TGA)** — Treasury's own operating cash balance, which also sits as a liability on the Fed's balance sheet — was \$335bn; TGA swings (especially around debt-ceiling episodes) are a major, non-monetary-policy source of reserve volatility. Currency in circulation, the largest "structural" liability, was $2.40tn and grows mechanically at roughly 6.5%/year regardless of monetary policy.

**Quantitative tightening (QT).** The mirror image of QE: the Fed lets maturing UST and MBS roll off the balance sheet (up to a monthly cap) instead of reinvesting, which mechanically drains reserves (since the Fed's liabilities must shrink in lockstep with its assets). Since QT started in May 2022, total assets have fallen \$2.25tn (USTs −\$1.56tn, agency MBS −\$0.57tn), while on the liability side ON RRP has absorbed the *majority* of that drain (−\$1.79tn) with reserves actually **rising slightly** (+$32bn) — i.e., QT has so far drained "excess" cash sitting idle in the ON RRP facility rather than bank reserves themselves. This is precisely why the Fed can keep running QT for a long time without reserves becoming officially "scarce": ON RRP acts as a buffer that absorbs the first phase of drain.

![Fed QT breakdown: assets and liabilities since May 2022](assets/r01/r01_fig3_qt_reserves.png)

*Figure R01-2. Balance-sheet identity in practice: since QT began (5/25/2022 → 7/2/2025), assets fell \$2,250bn while ON RRP absorbed \$1,785bn of the drain and reserves rose $32bn — the "elastic liability absorbs first" logic from ③(1). Source: BofA Global Research estimates — reproduced from the source primer, p.21.*

---

## ③ Formulas & Mechanics

【Primer Core Content】

This primer is a plumbing/mechanics deck rather than a formula-driven one, but three quantitative relationships anchor everything above and are worth writing out explicitly.

**(1) Balance sheet identity (why QT drains reserves 1-for-1 in the absence of other liability changes)**
$$
\underbrace{\text{UST} + \text{Agency MBS} + \text{Other Assets}}_{\text{Fed Assets}} \;=\; \underbrace{\text{Reserves} + \text{ON RRP} + \text{TGA} + \text{Currency} + \text{Other}}_{\text{Fed Liabilities + Capital}}
$$
If assets shrink by $\Delta A$ (QT roll-off) and currency/TGA are unchanged, then $\text{Reserves} + \text{ON RRP}$ must shrink by the same $\Delta A$. **Whichever liability is "more elastic" absorbs the drain first** — this is why ON RRP (a facility banks/MMFs use only when they have nowhere better to put cash) fell so much faster than reserves during 2022–25: it was the least "sticky" liability in the identity.

**(2) The corridor as a system of inequalities**
$$
r_{\text{ON RRP}} \;\le\; r_{\text{EFFR}} \;\le\; r_{\text{IORB}} \;\lesssim\; r_{\text{SRF}}
$$
with SOFR usually satisfying $r_{\text{ON RRP}} < r_{\text{SOFR}} < r_{\text{IORB}}$ except around settlement spikes, when $r_{\text{SOFR}}$ can briefly jump *above* $r_{\text{IORB}}$ or even $r_{\text{SRF}}$ (at which point SRF usage should mechanically rise, since no dealer should pay more to borrow in the repo market than the Fed's own standing offer). Watching for violations of this ordering (e.g., EFFR printing *at* IORB rather than below it) is itself a market signal of tightening reserve conditions — this is the same logic market participants use to call the "ample vs. scarce reserves" debate in real time.

**(3) FHLB arbitrage condition (why EFFR sits where it does)**
An FHLB is willing to lend fed funds at any rate $r_{FF}$ such that
$$
r_{FF} > 0 \quad (\text{since FHLBs earn no IORB and cash is otherwise idle})
$$
while a domestic bank borrowing fed funds to redeposit as reserves is only willing to borrow while
$$
r_{FF} < r_{\text{IORB}}
$$
The observed equilibrium $r_{FF} \approx r_{\text{IORB}} - 7\text{bp}$ (the primer notes this spread has held fairly consistently since the hiking cycle began) is the outcome of this two-sided arbitrage — not a policy setting, but a market-clearing price between two structurally different classes of participant.

| Symbol | Meaning |
|---|---|
| $r_{\text{IORB}}$ | Interest on reserve balances |
| $r_{\text{ON RRP}}$ | Overnight reverse repo award rate |
| $r_{\text{SRF}}$ | Standing Repo Facility rate |
| $r_{\text{EFFR}} / r_{FF}$ | Effective fed funds rate |
| $r_{\text{SOFR}}$ | Secured Overnight Financing Rate |
| $\Delta A$ | Change in total Fed balance sheet assets (negative during QT) |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- **"Ample" vs. "scarce" vs. "abundant" reserves** is a three-regime framework widely used by the Fed itself (see FOMC minutes and NY Fed research) that this primer implicitly assumes: in the *abundant* regime reserves are so large that money-market rates barely react to reserve changes; in the *ample* regime (the Fed's stated target since 2019) reserves are large enough that rates stay well-behaved but do respond somewhat to reserve scarcity at the margin; in the *scarce* regime (September 2019 repo spike, briefly) money-market rates become highly sensitive to reserve levels and can spike well above the target range, forcing emergency intervention. The SRF's 2021 permanence was explicitly designed as insurance against ever needing another emergency repo operation like September 2019.
- **SOFR replaced LIBOR** as the US dollar reference rate following the 2012 LIBOR-rigging scandal and the subsequent Alternative Reference Rates Committee (ARRC) transition process (2017–2023), because SOFR is transaction-based (real repo trades) rather than submission-based (bank estimates), making it far harder to manipulate — this is the single most important post-2008 rates-market structural change and is a direct complement to the Jha/Fabozzi textbook track (M02/U06–U07), which predates the SOFR transition entirely.
- **This unit is the mechanical prerequisite for R02 (Treasury repo primer) and R03 (SOFR rate & spreads)** — both of those units assume fluency with the IORB/ON RRP/SRF corridor and the balance-sheet identity introduced here.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】
- Every morning, a rates desk checks where EFFR/SOFR printed relative to IORB — persistent upward drift toward or through IORB is read as an early tightening-liquidity signal well before headlines about "reserve scarcity" appear, and it directly informs repo-desk funding decisions and month-end/quarter-end positioning (dealers reduce balance-sheet-intensive repo books ahead of known settlement-driven SOFR spikes).
- The TGA is watched as closely as QT itself: a rapid TGA rebuild after a debt-ceiling resolution mechanically drains reserves just like QT does, and desks that conflate "the Fed is draining reserves" with "Treasury cash management is draining reserves" will misdiagnose the cause of a funding squeeze and put on the wrong trade.
- SRF take-up (normally ~$0, with small quarter-end blips) is one of the cleanest real-time "canary" indicators of reserve scarcity available to the market — a sustained, non-quarter-end rise in SRF usage is a stronger signal than any survey-based reserve-scarcity indicator, precisely because it is dealers voting with actual cash.

![SRF take-up and rate history](assets/r01/r01_fig2_srf_takeup.png)

*Figure R01-3. SRF usage is normally ~$0 with small quarter-end blips (left); the SRF rate has sat at the top of the target range since its 2021 introduction (right). Source: Bloomberg — reproduced from the source primer, p.13.*

---

## ⑥ China Market Comparison

- **PBOC's own corridor is structurally similar in spirit, different in mechanics.** China's money-market corridor uses the **7-day reverse repo rate (OMO rate)** as the main policy anchor (analogous to IORB/EFFR as the "operating target"), the **Standing Lending Facility (SLF)** as the *ceiling* (functionally similar to the Fed's SRF/discount window — a backstop lending rate available to qualifying institutions), and **interest on excess reserves (IOER, 利率0.35%)** as an effective *floor*, though in practice DR/R repo rates trade above IOER by a wide margin most of the time (China's system runs with far less "reserve abundance" than the post-2008 US system, so the analogy to ON RRP as a hard floor is weaker).
- **No PBOC analogue to SOFR's transaction-based construction, but DR007 plays a similar signaling role.** DR007 (银行间存款类机构7天质押式回购利率), computed only from interbank deposit-taking institutions using interest-rate bonds as collateral, is the PBOC's preferred "clean" gauge of funding conditions — much as the Fed and market watch SOFR as the clean, manipulation-resistant successor to LIBOR/EFFR. R007 (broader collateral, non-bank participants included) is the noisier, "headline" number quoted in Chinese financial media, analogous to the EFFR/OBFR distinction (narrow bank-only vs. broader-participant rates).
- **China has no ON RRP-style facility, and its balance sheet dynamics are the mirror image of the Fed's.** The PBOC's balance sheet has *not* undergone anything resembling US-style QE/QT — its main liquidity tools are MLF (Medium-term Lending Facility), PSL (Pledged Supplementary Lending), and RRR (reserve requirement ratio) cuts, which inject/withdraw liquidity through bank reserve requirements rather than outright asset purchases/sales. A domestic reader's most useful takeaway is that "reserves," in the Fed-plumbing sense of this unit, do not map cleanly onto any single PBOC line item — the closest analogue is excess reserves held by depository institutions at the PBOC, but China's system does not publish a real-time reserves series with anything like the transparency of the Fed's weekly H.4.1 release.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| IORB vs. EFFR | IORB is an *administered* rate the Fed sets by policy; EFFR is a *market-clearing* rate that results from the FHLB/foreign-bank arbitrage described in ③ — EFFR normally sits just below IORB, not equal to it |
| ON RRP vs. SRF | ON RRP is the Fed *borrowing* cash (draining liquidity, floor of the range); SRF is the Fed *lending* cash (adding liquidity, ceiling of the range) — opposite sides of the same corridor |
| Reserves vs. ON RRP balance | Both are Fed liabilities and both are "cash parked at the Fed," but only reserves are held by *banks*; ON RRP balances are held mostly by *money market funds* and other non-bank counterparties, and the two respond differently to QT (see the 2022–25 QT breakdown in ②) |
| QE vs. QT | QE = Fed buys securities, balance sheet grows, reserves rise; QT = Fed lets securities roll off without reinvesting, balance sheet shrinks, reserves (or, first, ON RRP) fall — QT is not "QE run backwards" in market impact because the Fed does not actively sell, it simply declines to reinvest maturities |
| SOFR vs. EFFR | SOFR is *secured* (collateralized by Treasuries) and normally trades below IORB; EFFR is *unsecured* interbank lending — the secured/unsecured distinction is why SOFR spikes around settlement dates (collateral-specific supply/demand) in a way EFFR does not |

---

## ⑧ Discussion Questions

1. If the Fed's balance sheet shrinks by \$200bn in a given month purely through UST roll-off, and the TGA and currency in circulation are both unchanged, what happens to the combined total of reserves + ON RRP, and why can't you determine from this alone how that \$200bn splits between the two?
2. Explain, using the FHLB arbitrage logic in ③, why a foreign bank borrowing fed funds *below* IORB and depositing the proceeds as reserves is a genuine arbitrage, while a domestic bank doing the same trade generally is not.
3. SRF usage jumps from ~\$0 to \$40bn on a non-quarter-end day. What are the two competing explanations (temporary technical/settlement issue vs. genuine reserve scarcity), and what follow-up data would you check to distinguish them?
4. A colleague argues "PBOC's RRR cuts are basically the same as Fed QE." Using the balance-sheet-identity framework from ③, explain precisely what is analogous and what is not.

---

## ⑨ Unit Summary

This unit builds the mechanical vocabulary — IORB, ON RRP, SRF, EFFR, SOFR, OBFR, TGA, reserves, QT — that every other unit in the US Rates module assumes as background knowledge. The single most important idea is the balance-sheet identity: every dollar the Fed's assets shrink by (via QT) must show up as a dollar less in reserves, ON RRP, TGA, or currency, and *which* liability absorbs the drain first (currently: ON RRP, not bank reserves) determines whether money markets stay calm or start showing stress. The five-rate corridor system (floor/ceiling/anchor) is the operational machinery by which the Fed's 25bp target range is actually enforced day to day, and understanding *why* EFFR sits where it does (the FHLB/foreign-bank arbitrage) is a genuinely transferable piece of market structure knowledge, not just trivia.

---

## ⑩ Next Unit Preview

R02 zooms in on one specific corner of this plumbing — the **US Treasury repo market** — covering GC vs. specials, tri-party vs. bilateral vs. cleared/sponsored repo, and how dealer balance-sheet constraints (SLR, G-SIB surcharges) drive the funding dynamics that were only briefly gestured at here.
