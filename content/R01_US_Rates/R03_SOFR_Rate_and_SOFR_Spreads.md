# R03. SOFR Rate & SOFR Spreads

**Module**: R01 US Rates ｜ **Est. Time**: 25 min ｜ **Source**: BofA Global Research (Ralph Axel; Mark Cabana, CFA; Katie Craig), *"Primer: SOFR rate & SOFR spreads"*, US Rates Viewpoint, 08 February 2022 ｜ **Source File**: sources/BofA 全球利率手册（报告）/US Rates/BofA Funding--SOFR rate & SOFR spreads.pdf

---

## ① Learning Objectives

- Explain why SOFR and LIBOR are fundamentally different rates ("apples and oranges") despite both functioning as USD reference rates.
- Describe the September 2019 SOFR spike — its causes and the Fed's policy response — and explain why it briefly threatened confidence in SOFR as a benchmark.
- Understand how SOFR-linked OIS swaps differ structurally from legacy LIBOR swaps, and why SOFR term rates (CME 1m/3m) are not the same thing as the overnight SOFR reference rate.
- Explain the SOFR-Treasury spread and the SOFR-fed funds (FF) basis, and identify what economic forces drive each.
- Connect SOFR/FF dynamics to the level of bank reserves, building directly on the reserves framework introduced in R01 and R02.

---

## ② Key Concepts

【Primer Core Content】

**SOFR and LIBOR are structurally different animals.** LIBOR was a **term, unsecured, credit-sensitive** rate (a bank's estimated borrowing cost, prone to spiking during market stress as credit concerns rise). **SOFR** is an **overnight, Treasury-secured, effectively risk-free** rate — defined by the NY Fed as "a broad measure of the cost of borrowing cash overnight collateralized by Treasury securities," constructed (like effective fed funds) as a volume-weighted median of underlying transactions. Because SOFR is collateralized by the safest asset in the system, it tends to *fall* during market stress (a flight to Treasury collateral) exactly when LIBOR would spike — the two rates are not just different levels of the same thing, they can move in opposite directions under stress.

**Repo market composition (recap, with 2022-vintage figures).** SOFR is built from three UST repo segments: **tri-party** (MMFs lending to dealers, ~\$330bn/day at the time of this primer), **GCF** (inter-dealer, ~\$12bn/day), and **bilateral** (dealers lending to hedge funds, ~$540bn/day) — see R02 for full segment mechanics. Two additional construction details matter: (1) the NY Fed **trims specials** from the calculation by removing transactions priced below roughly the 25th volume-weighted percentile, since specials would otherwise drag the rate down; and (2) **Fed repo activity is excluded** (not competitively priced), while **FICC-sponsored repo is included** (it is competitively priced). SOFR has only been published since April 2018, though "indicative" SOFR data was backfilled by the NY Fed from 2014.

**Supply, demand, and regulation drive the level.** The primer frames SOFR as driven by (1) the **supply** of UST collateral needing repo financing — more UST issuance outstanding generally means more collateral in need of financing and upward pressure on rates; (2) **demand** to invest in overnight repo — more reserves/liquidity in the banking system means more cash chasing that collateral, pushing rates down; and (3) **regulatory factors**, particularly dealer balance-sheet reporting dates, which can cause SOFR to spike (if borrowing demand is strong and dealers cannot intermediate) or drop (if cash-investment demand is abundant and dealers are absorbing it).

**The September 2019 spike.** SOFR spiked sharply in mid-September 2019, the result of two compounding factors: (1) a **new post-2008 regulatory/liquidity regime** — specifically, banks' **Internal Liquidity Stress Test (ILST)** requirements forced them to hold a precautionary cash cushion, and the Fed did not fully appreciate how large that minimum cushion was; and (2) a **slow reserve drain** — the Fed had been shrinking its balance sheet (QT) from 2017–2019, and in mid-September 2019 a large inflow to the Treasury General Account (TGA) drained reserves further, right as bank cash was already stretched thin by ILST constraints. The combination left banks unable to backstop the repo market at the moment collateral supply and demand briefly overwhelmed available cash, and SOFR printed well above the Fed's target range. The Fed responded with temporary repo operations and outright bill purchases to re-inject reserves, and — more durably — established what became the **Standing Repo Facility (SRF)**, explicitly designed as an automatic stabilizer against a repeat episode. Since 2019, SOFR derivative liquidity and benchmark confidence have both grown substantially, though the episode remains the canonical case study for why "ample reserves" is a policy stance the Fed actively manages rather than a permanent condition.

![SOFR spiking above 500bp in September 2019](assets/r01/r03_fig1_sofr_spike_2019.png)

*Figure R03-1. SOFR (Secured Overnight Financing Rate, bps) spiked sharply above the Fed's target range in mid-September 2019 — the combination of ILST-constrained bank cash and a TGA-driven reserve drain described above — before the Fed's intervention and the later creation of the SRF brought it back in line. Source: Haver Analytics — reproduced from the source primer, p.4.*

**SOFR derivatives: OIS structure differs meaningfully from LIBOR swaps.** The SOFR-linked derivative product is an **OIS (overnight indexed swap)**. In a legacy LIBOR swap, the floating payer looks at *today's* term LIBOR fixing and pays that rate (de-annualized) on the notional at the end of the period — the payment is known in advance. In an OIS swap, the floating payer instead pays the **compounded average of daily overnight SOFR prints realized over the accrual period** — the payment is not fully known until just before the payment date, though it changes by smaller and smaller amounts as the averaging window nears its end, so there is no late surprise. This OIS structure predates SOFR by decades (fed funds OIS has traded for years, and the LIBOR-OIS spread has long been one of the most-watched financial stress indicators). The primer also notes that because there is little organic demand to convert overnight exposure into term exposure, fed funds OIS volumes have always trailed LIBOR swap volumes — a demand gap SOFR OIS inherits.

![SOFR futures/swap volumes and open interest growth](assets/r01/r03_fig2_futures_swap_growth.png)

*Figure R03-2. SOFR futures volumes and open interest (left, center) grew rapidly through 2021 as the LIBOR transition progressed, while SOFR swap notional outstanding (right) shows the same accelerating adoption curve — direct evidence of the "SOFR derivative liquidity has grown substantially" claim above. Source: Bloomberg; ISDA SwapsInfo data based on DTCC and Bloomberg SDRs — reproduced from the source primer, p.7.*

**Term SOFR ≠ overnight SOFR.** The daily-published SOFR print is an *overnight reference index*, not itself directly tradable — exactly like effective fed funds or (historically) overnight LIBOR. From this index, the market builds other products: **CME 1-month and 3-month Term SOFR Reference Rates** (published daily, reflecting the market's expected average SOFR over that window — conceptually the term-rate cousin of SOFR futures), **SOFR futures** (the natural successor to the outgoing 3-month Eurodollar futures complex), OIS swaps, swaptions, and structured notes. A key pricing identity: the fixed rate ("yield") on an *n*-year swap — OIS or legacy LIBOR — is essentially the average of the market's forward reference-rate expectations over that horizon (ignoring the second-order effect of compounding), which is exactly what makes the swap have zero market value at inception. Because a 3-month LIBOR swap's forwards carry embedded 3-month bank credit/term risk while SOFR/FF swaps' forwards do not, **3-month LIBOR swap rates should structurally sit above SOFR/FF swap rates of the same maturity** — the term-credit-risk premium shows up as a level shift across the entire curve, not just at the front end.

**SOFR-Treasury spreads.** The primer frames the 10-year SOFR swap rate as a proxy for a **credit-risk-free 10-year rate** — the market's expectation of the average path of Fed policy over 10 years, with no credit component. The 10-year Treasury yield trades roughly 20bp *above* 10-year SOFR (at the time of writing), and that gap is attributed to (1) **Treasury issuer/liquidity risk compensation** — not default risk, but compensation for the possibility of market breakdowns (echoes of March 2020) or supply surprises (2004, 2008, 2020) — analogous to an investment-grade corporate spread, which is mostly a liquidity premium; and (2) **balance-sheet/warehousing cost compensation** — post-2008 leverage-ratio rules made holding cash Treasuries capital-intensive in a way holding a derivative is not. Because SOFR and fed funds term swap rates track each other closely, **SOFR-Treasury spreads behave almost identically to fed funds OIS-Treasury spreads** — variation between the two is really about variation in the (usually small) SOFR-FF basis itself, not about anything different in how each relates to Treasuries.

**The SOFR-FF basis: cash vs. collateral again.** The primer's key forecasting framework treats both SOFR and fed funds as driven by the relative balance of total banking-system cash to collateral needing financing, with the strongest empirical relationship running through **total reserves outstanding**. Historically, **SOFR tends to lead fed funds** higher or lower within the target range: lower repo rates encourage FHLBs (recall from R01: the dominant fed-funds lender, since they cannot earn IORB) to lend more aggressively at higher fed funds rates, while higher repo rates reduce fed-funds borrowing activity and shrink the arbitrage opportunity for foreign banks. The primer's two-factor forecasting model — (1) reserves/GDP and (2) marketable Treasury debt ex-Fed holdings/GDP — found a strong log-linear relationship between SOFR/FF spreads to IOER and reserves/GDP; as reserves declined via QT, the model projected SOFR rising faster than FF (given rising UST issuance), eventually narrowing and potentially inverting the SOFR-FF spread as both rates converge on and then exceed IOER from below.

---

## ③ Formulas & Mechanics

【Primer Core Content】

**(1) OIS floating payment (compounded overnight average):** for a floating leg accruing over dates $t_0$ to $t_n$ referencing daily SOFR fixings $r_i$:
$$
\text{Floating payment} \approx \frac{1}{n}\sum_{i=1}^{n} r_i \quad (\text{simplified; actual convention compounds daily})
$$
This is fundamentally different from a LIBOR floating payment, which simply pays the single term-rate fixing observed at the *start* of the period:
$$
\text{LIBOR floating payment} = L(t_0) \quad (\text{fixed and known in advance})
$$

**(2) Par swap rate as average of forwards** (the key swap-pricing identity used throughout the primer):
$$
S_{n} \approx \frac{1}{n}\sum_{i=1}^{n} f_i
$$
where $S_n$ is the $n$-year par swap rate and $f_i$ are the forward reference rates implied for each sub-period — this is what makes the swap's initial market value zero, and it is the reason a 3-month-LIBOR-referenced swap curve sits at a structurally different level than an overnight-referenced (SOFR/FF) swap curve of the same maturity: the forwards embed 3-month term-credit risk in one case and none in the other.

**(3) SOFR/EFFR vs. IOER regression framework:** the primer's empirically fit relationship (log-linear in reserves outstanding) took the general form
$$
\text{Spread to IOER (bp)} = \beta \cdot \ln(\text{Reserves, \$bn}) + \alpha
$$
with $\beta < 0$ for both the SOFR-IOER spread ($R^2 \approx 0.92$ in the primer's 2020–22 sample) and the FF-IOER spread ($R^2 \approx 0.79$) — i.e., **as reserves shrink, both spreads compress and, below some reserve threshold, are projected to invert** (SOFR/FF rising above IOER rather than sitting below it). This is the same reserves-driven logic that underlies R01's ample-vs-scarce-reserves framework, applied here as an explicit forecasting tool rather than a descriptive one.

**(4) SOFR-Treasury spread decomposition (conceptual identity):**
$$
y_{\text{UST}} - y_{\text{SOFR swap}} = \underbrace{(\text{issuer/liquidity risk premium})}_{\text{compensation for breakdown/supply-surprise risk}} + \underbrace{(\text{warehousing/balance-sheet cost})}_{\text{post-2008 leverage-ratio capital cost}}
$$
Empirically ~20bp for 10-year UST vs. 10-year SOFR swaps at the time of writing.

![FF-SOFR and LIBOR-SOFR forward curve spreads by tenor](assets/r01/r03_fig3_forward_spread.png)

*Figure R03-3. Left: the FF-SOFR forward curve spread (ppts) starts positive at the front end and inverts roughly 3 years out — the empirical counterpart to formula (3)'s reserves-driven spread compression. Right: the LIBOR-SOFR forward curve spread holds fairly steady around 26bp across tenors, consistent with formula (2)'s term-credit-risk level shift. Source: BofA Global Research, Bloomberg — reproduced from the source primer, p.9.*

| Symbol | Meaning |
|---|---|
| $S_n$ | $n$-year par swap rate (fixed leg) |
| $f_i$ | Forward reference rate for sub-period $i$ |
| $r_i$ | Daily SOFR fixing |
| $L(t_0)$ | Term LIBOR fixing observed at period start |
| $y_{\text{UST}}$, $y_{\text{SOFR swap}}$ | Treasury yield and matched-maturity SOFR swap rate |

---

## ④ Extended Theory & Cross-References

【Extended Content】

- The September 2019 spike described here is the historical episode that produced the **SRF as a permanent facility** — R01 introduces the SRF as a standing corridor ceiling, R02 covers its day-to-day near-zero usage pattern, and this unit supplies the crisis narrative that explains *why* it exists in the first place.
- This primer predates (Feb 2022) the full SOFR/LIBOR transition endgame and the ARRC's 2023 completion — later developments (the "SOFR methodology tweak" referenced in R02, refining how specials are trimmed from the calculation) show the Fed continuing to fine-tune SOFR's construction even after the transition was largely complete, underscoring that benchmark design is an ongoing governance exercise, not a one-time fix.
- The **BSBY (Bloomberg Short-Term Bank Yield Index)** mentioned as a LIBOR alternative in this primer largely did not survive as a going concern in the way SOFR did — a useful reminder that reference-rate transitions are not foregone conclusions and that transaction-based construction (SOFR's core design principle) proved decisive over credit-sensitive alternatives in the market's revealed preference.
- The reserves/GDP forecasting framework here is the same one Fed-watchers and rates strategists use to debate when QT should stop (R01's "ample vs. scarce reserves" framework) — this unit shows that framework being operationalized into an actual SOFR/FF spread forecast, illustrating how the qualitative plumbing concepts from R01 get turned into tradeable quantitative views.

---

## ⑤ Trading Desk & Portfolio Practice Notes

【Market Practice Note】

- Rates desks track the **SOFR-EFFR (or SOFR-IORB) spread against the reserves/GDP relationship** as a leading indicator: a spread drifting away from what current reserve levels would predict is read as an early signal of a coming regime shift (e.g., the market pricing in faster QT-driven tightening of money-market conditions) well before it shows up as realized funding stress.
- Desks pricing SOFR OIS swaps must account for the **compounded-in-arrears floating structure** operationally — unlike a LIBOR swap, the exact floating cash flow is not locked in until near the payment date, which matters for hedge timing and for structuring cross-currency or forward-starting swaps around known payment dates.
- The **SOFR-Treasury spread** is monitored as a standalone RV signal distinct from the SOFR-FF basis: because the two spreads move together most of the time (both ultimately anchored to reserves and Fed policy), a *divergence* between them is a specific tradeable signal that something idiosyncratic (bill supply, balance-sheet cost changes, a credit event) is affecting one leg but not the other.
- Desks structuring term-SOFR-referenced loans or floating-rate notes must be careful to distinguish the **published overnight SOFR index** from **CME Term SOFR** — the latter is a derivative product built on futures/OIS pricing, not a primary market rate, and confusing the two is a common source of operational and legal-documentation errors during the LIBOR-to-SOFR fallback transition.

---

## ⑥ China Market Comparison

- **China never had a LIBOR-scale benchmark scandal to force a transition, but it has run its own multi-benchmark evolution.** Where the US moved from credit-sensitive LIBOR to risk-free, transaction-based SOFR, China's system has long run multiple parallel money-market benchmarks (SHIBOR, DR007, R007) without ever needing to fully retire a compromised legacy rate — SHIBOR (interbank offered rate, submission-based like LIBOR) still exists alongside the transaction-based DR/R repo rates, rather than one being forced out by regulatory mandate.
- **The DR007-vs-R007 distinction is the closest genuine analogue to the SOFR-construction-methodology discussion in this unit**, in that DR007's exclusion of non-bank participants and non-interest-rate-bond collateral is philosophically similar to SOFR's exclusion of Fed repo and its trimming of specials — both are attempts to produce a "clean" rate insulated from participants or collateral types that would distort the signal.
- **China has no equivalent OIS market of SOFR's depth, and FR007 swaps (based on the 7-day reverse repo rate) play the closest structural role** to fed funds/SOFR OIS — a floating leg referencing an administered short-term policy-adjacent rate rather than a market-determined overnight secured rate, which is itself a meaningful structural difference (FR007 is more "administered," SOFR is more "market-determined") worth flagging for any comparative RV work across the two curves.
- **The March 2020 / September 2019-style repo stress episodes described in this unit have a partial Chinese analogue in periodic year-end and Lunar New Year funding squeezes**, where DR007/R007 spike well above the 7-day OMO rate — but the underlying mechanism differs: China's squeezes are typically driven by seasonal cash demand (bank balance-sheet window-dressing, cash hoarding ahead of holidays) rather than by the specific reserve-scarcity-plus-ILST-constraint interaction described for the US 2019 episode.

---

## ⑦ Concept Clarification

| Concept pair | Key distinction |
|---|---|
| SOFR vs. LIBOR | SOFR = overnight, secured, risk-free, transaction-based; LIBOR = term, unsecured, credit-risk-sensitive, submission-based — they can move in opposite directions under market stress |
| Overnight SOFR index vs. Term SOFR | The published daily SOFR is a backward-looking overnight reference rate, not directly tradable; CME Term SOFR (1m/3m) is a derivative construct built from SOFR futures/OIS pricing that reflects the market's forward expectation |
| SOFR OIS vs. legacy LIBOR swap | OIS floating leg pays the compounded average of realized daily SOFR over the period (known only near the end); LIBOR swap floating leg pays a single term fixing observed at the start of the period (known in advance) |
| SOFR-Treasury spread vs. SOFR-FF basis | The former reflects Treasury issuer/liquidity risk and balance-sheet warehousing costs vs. a risk-free swap rate; the latter reflects the cash-vs-collateral balance between secured (SOFR) and unsecured (FF) short-term markets — the two are correlated but respond to different shocks |
| Gross reserves scarcity vs. regulatory (ILST) constraint | The September 2019 spike was driven by *both*: reserves were genuinely being drained (QT + TGA inflow) *and* banks' own liquidity-stress-test rules prevented them from lending out cash they technically had — conflating the two leads to misdiagnosing whether QT alone, or QT plus a regulatory constraint, caused the stress |

---

## ⑧ Discussion Questions

1. Explain why a 3-month LIBOR-referenced swap rate should structurally trade above a same-maturity SOFR OIS swap rate, using the "par swap rate = average of forwards" identity in ③. What happens to this relationship if the market begins pricing in significant bank credit stress?
2. Walk through the two compounding factors behind the September 2019 SOFR spike. If the Fed had addressed only the reserve-drain factor (via faster balance-sheet growth) but not the ILST regulatory constraint, would the spike likely have recurred in a similar form? Why or why not?
3. A portfolio manager observes that the SOFR-Treasury spread has widened by 15bp over a month while the SOFR-FF basis has stayed flat. Using the framework in ②, what would you investigate first to explain this divergence?
4. Using the reserves/GDP regression logic in ③, explain why SOFR is generally expected to rise *faster* than fed funds as QT proceeds, and connect this to the FHLB/foreign-bank arbitrage mechanics from R01 that determine where EFFR sits relative to IORB.

---

## ⑨ Unit Summary

This unit's single most important idea is that SOFR and fed funds, despite both trading inside the same Fed target range, are driven by the same underlying cash-vs-collateral and reserves-level dynamics but through different transmission channels — SOFR through the secured repo market's supply/demand balance, fed funds through the unsecured FHLB/foreign-bank arbitrage covered in R01 — and that the September 2019 spike is the canonical proof that this system can break down when reserve scarcity and regulatory liquidity constraints (ILST) compound each other. The resulting SRF, the ongoing SOFR derivatives build-out (OIS swaps, CME Term SOFR, futures), and the reserves/GDP forecasting framework for the SOFR-FF basis are all direct institutional and analytical responses to that one episode, making this unit as much a case study in benchmark-transition risk management as it is a primer on rate mechanics.

---

## ⑩ Next Unit Preview

R04 shifts from funding-market mechanics to **rates volatility** — how swaption pricing, the vol grid, and its rotations work, building a fully separate but related toolkit for thinking about uncertainty in the same rates markets this unit and R02 have described in terms of cash and collateral.
