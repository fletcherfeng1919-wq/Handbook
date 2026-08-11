# U7. Agency Debt, TIPS & Money-Market Instruments

**Module**：M2 Rates Market Structure & Cash Products ｜ **Est. Time**：45 min ｜ **Source**：Jha Ch.3 *Fixed Income Markets* (excerpts: TIPS / Mortgages overview / Agency Debt) + Fabozzi Ch.10 *Agency Debt Securities* + Ch.18 *Inflation-Linked Bonds* + Ch.16/17 (excerpts: repo, floating-rate notes)

---

## ① Prerequisites & Learning Objectives

After this unit, you should be able to distinguish a federal agency from a GSE and trace the arc from implicit guarantee to conservatorship, master agency debt's callable structures, compute and interpret TIPS's three core measures, apply the formal repo-interest formula, and know at a high level what drives MBS negative convexity.

【译】学完本单元，你应能区分联邦机构与GSE、梳理从隐性担保到接管的演变脉络，掌握机构债的可赎回结构，计算并解读TIPS的三大核心度量，运用正式的回购利息公式，并从宏观层面了解MBS负凸性的成因。

- Understand the legal distinction between a federal agency and a government-sponsored enterprise (GSE), and the historical arc from "implicit guarantee" to "conservatorship" to "de facto guarantee"
【译】理解联邦机构与政府支持企业(GSE)之间的法律区别，梳理从"隐性担保"到"接管"再到"事实担保"的历史演变
- Master agency debt's callable structures (European/Bermudan/American exercise styles, lockout periods) and how they fundamentally differ from Treasuries
【译】掌握机构债的可赎回结构（欧式/百慕大式/美式行权方式、锁定期），理解其与国债的本质区别
- Master TIPS's three measures — real yield, breakeven inflation rate, real duration — and understand how real duration converts to nominal (effective) duration, and its limits
【译】掌握TIPS的三大度量——实际收益率、盈亏平衡通胀率、实际久期——理解实际久期如何换算为名义（有效）久期及其局限
- Know the formal formula for repo interest, and understand how the repo market and fed funds market interact
【译】了解回购利息的正式计算公式，理解回购市场与联邦基金市场之间的互动关系
- Know what drives negative convexity/negative duration in mortgage-backed securities (MBS), while recognizing this sits explicitly outside this system's interest-rate core scope, noted here only as a map pointer
【译】了解按揭抵押证券(MBS)负凸性/负久期的成因，同时认识到这明确不在本系统利率核心范围内，此处仅作为知识地图的提示

---

## ② Core Textbook Conclusions

【Core Textbook Conclusion】
【译】原文核心结论

**Federal agency vs. government-sponsored enterprise (Fabozzi's precise legal distinction, not drawn by Jha)**: a **federal agency** is literally part of the federal government itself (e.g. the Tennessee Valley Authority, TVA); a **government-sponsored enterprise (GSE)** is a congressionally chartered but privately-held and privately-run entity (Fannie Mae, Freddie Mac, the Federal Home Loan Banks, etc.). Neither carries the Treasury's "full faith and credit" guarantee, but the market long assumed they carried an "implicit guarantee." In the 2008 crisis, Fannie Mae and Freddie Mac were placed into conservatorship by the Federal Housing Finance Agency (FHFA), and the Treasury signed Preferred Stock Purchase Agreements (PSPAs) with them guaranteeing their net worth wouldn't go negative — this step effectively turned the once-ambiguous "implicit guarantee" into a "de facto guarantee," but to this day there is still **no** explicit, complete statutory government guarantee on agency debt.
【译】联邦机构 vs 政府支持企业（Fabozzi的精确法律区分，Jha未做此区分）：联邦机构(federal agency)是联邦政府本身的组成部分（如田纳西河流域管理局TVA），政府支持企业(GSE)则是国会特许、私人持股运营的实体（房利美Fannie Mae、房地美Freddie Mac、联邦住房贷款银行FHLB等）。两者都不像国债那样受"完全信任与信用"担保，但市场长期认为其享有"隐性担保"。2008年危机中，房利美、房地美被联邦住房金融局(FHFA)接管(conservatorship)，财政部与其签订优先股购买协议(PSPA)确保其净值不为负——这一步把原本暧昧的"隐性担保"实质上转化为"事实担保"，但法律上至今仍没有对机构债的明确、完全的政府担保条款。

**Agency debt's callable structures (Jha's intuition + Fabozzi's classification)**: agency debt spans everything from a plain **bullet** (non-callable) structure to a **callable** one. Callable agency debt carries the same asymmetry as mortgage bonds — the issuer (not the homeowner) holds the early-call option, and investors demand a higher yield as compensation. Three elements of a callable structure: the maturity date, the **lockout period** (the initial non-callable window — e.g. "3NC1" means a 3-year bond, non-callable for 1 year), and the exercise style — **European** (callable only once, on the day the lockout ends), **Bermudan** (callable on any coupon date after the lockout ends), or **American** (callable at any time after the lockout ends). Agency debt is significantly less liquid than Treasuries, in large part because so much of it is issued via **reverse inquiry** — an investor asking the agency to "custom-build" a bond of a specific tenor/structure — which is inherently less standardized.
【译】机构债的可赎回结构（Jha直觉 + Fabozzi分类）：机构债从简单的bullet（不可赎回）到callable（可赎回）结构都有。可赎回机构债本质与按揭债券相同的不对称性——发行人（而非购房者）持有提前赎回权，投资者因此要求更高收益率补偿。可赎回结构三要素：到期日、锁定期(lockout period)（不可赎回的初始阶段，如"3NC1"表示3年期、1年不可赎回）、行权方式——European（仅锁定期结束当天可赎回一次）、Bermudan（锁定期后每个付息日均可赎回）、American（锁定期后任何时点均可赎回）。机构债流动性显著低于国债，一大原因是大量结构通过反向询价(reverse inquiry)——投资者向机构"定制"特定期限/结构的债券——发行，标准化程度天然更低。

**TIPS's core measurement system (systematized by Fabozzi, simplified by Jha)**: a TIPS's principal adjusts daily with CPI (linearly interpolating the most recent two months of CPI, with roughly a 3-month index lag); the coupon rate is fixed, but the **coupon amount** varies with the adjusted principal. Core measures: **real yield** — the yield to maturity measured in terms of purchasing-power growth, computable directly from a TIPS quote (price, coupon) with a standard bond calculator, no extra adjustment required; **nominal yield** — must be estimated by compounding the real yield with expected inflation; **breakeven inflation rate** — the inflation rate that would make a TIPS's nominal return equal to a comparable Treasury's, for which Jha gives a simplified approximation (Treasury yield minus TIPS yield) while Fabozzi gives a more precise compounded formula (see ③). **Real duration** measures a TIPS's price sensitivity to changes in the real yield — structurally identical to ordinary duration, just with "yield" replaced by "real yield."
【译】TIPS的核心度量体系（Fabozzi系统化，Jha给出简化版本）：TIPS本金按CPI逐日调整（用最近两个月CPI线性插值，存在约3个月的指数滞后），票息率固定但票息金额随调整后本金变化。核心度量：真实收益率(real yield)——按购买力增长衡量的到期收益率，可直接用标准债券计算器对TIPS报价（价格、票息）计算得出，无需额外调整；名义收益率——需要真实收益率与通胀预期复合估算；盈亏平衡通胀率(break-even inflation rate)——使TIPS与可比国债名义收益率相等所需的通胀率，Jha给出简化近似（国债收益率-TIPS收益率），Fabozzi给出更精确的复合公式（见③）。真实久期(real duration)衡量TIPS价格对真实收益率变动的敏感度，公式结构与普通久期完全相同，只是把"收益率"替换成"真实收益率"。

**Real duration is not the same as nominal-rate exposure (Fabozzi's key warning, absent from Jha)**: the historical correlation between real yields and nominal yields is imperfect, so real duration **cannot** be used directly as a proxy for sensitivity to nominal-rate moves. Estimating a TIPS's sensitivity to nominal-rate changes requires introducing the concept of **effective duration** — multiplying real duration by a "yield beta" (the regression slope of real-yield changes on nominal-yield changes, with a rough rule-of-thumb value around 75%, though the empirically estimated coefficient varies by sample period — 2010 data showed a slope of only about 56%). This is, at its core, U1's regression/β toolkit applied directly to TIPS risk management.
【译】真实久期不等于名义利率敞口（Fabozzi的关键警示，Jha未涉及）：真实收益率与名义收益率历史相关性并不完美，因此真实久期不能直接当作对名义利率变动的敏感度使用。要估计TIPS对名义利率变动的敏感度，需要引入有效久期概念——用真实久期乘以一个"收益率贝塔"（真实收益率变动对名义收益率变动的回归斜率，粗略经验值约75%，但实证回归结果因样本期而异，2010年数据显示斜率约56%）。这本质上是把U1（回归、β系数）的工具直接应用在TIPS风险管理上。

**A quick tour of money-market instruments (Fabozzi Ch.16/17, brief supplement)**: the formal repo-interest calculation is in ③; the fed funds market and the repo market are highly interlinked, and their rates typically track each other closely, since for a bank the two are substitutable channels for short-term funding/investment. A floating-rate note's (floater's) **discount margin** was already introduced in U2 — one addition here: if a floater carries an interest-rate cap, once the reference rate plus spread hits the cap, the floater starts behaving like a fixed-rate bond from that point on (its price sensitivity to rate changes reappears); an **inverse floater**, split off from a fixed-rate bond, has a duration several times that of the original collateral (a leveraged rate exposure), and together with its companion regular floater forms a pair where "combined duration = the original bond's duration."
【译】货币市场工具速览（Fabozzi Ch.16/17，简要补充）：回购利率的正式计算见③；联邦基金市场与回购市场高度联动，两者利率走势通常紧密跟随，因为对银行而言两者是可互相替代的短期融资/投资渠道。浮息券(floater)的贴现边际(discount margin)已在U2介绍，此处补充：浮息券若设有利率上限(cap)，一旦参考利率+加点触及cap，浮息券在这之后的表现开始类似固定利率债券（价格对利率变化的敏感度重新出现）；反向浮息券(inverse floater)由固定利率债券拆分而来，其久期是原始抵押品久期的数倍（杠杆化的利率敞口），与正向浮息券共同构成"总久期=原始债券久期"的一对互补品种。

---

## ③ Formula Reference

**TIPS nominal-yield approximation**
$$
\text{TIPS nominal yield}\approx(1+\text{real yield})\times(1+\text{inflation rate})-1
$$

【译】TIPS名义收益率近似公式。

**Breakeven inflation rate (the precise formula, Fabozzi)**
$$
\text{Breakeven inflation rate}=\frac{1+\text{comparable Treasury nominal yield}}{1+\text{TIPS real yield}}-1
$$
The simplified approximation (which Jha also uses): **breakeven inflation ≈ Treasury nominal yield − TIPS real yield**. Example: a 7% Treasury nominal yield and a 4% TIPS real yield give 2.88% under the precise formula and 3% under the simplified approximation — close enough that day-to-day practice generally just uses the simplified version.

【译】盈亏平衡通胀率（Fabozzi精确公式）：简化近似（Jha同样采用）为盈亏平衡通胀率≈国债名义收益率－TIPS真实收益率。例：国债名义收益率7%、TIPS真实收益率4%，精确公式给出2.88%，简化近似给出3%——两者足够接近，日常实务通常直接使用简化版本。

**TIPS real duration**
$$
\text{Real duration}=100\times\frac{MV(\text{real yield}-0.5\%)-MV(\text{real yield}+0.5\%)}{MV(\text{real yield})}
$$
Structurally identical to Fabozzi's general-purpose duration formula (7-1) from U3, just with "yield shock" replaced by "real-yield shock."

【译】TIPS真实久期：公式结构与U3中Fabozzi通用久期公式(7-1)完全相同，只是把"利率冲击"替换成"真实利率冲击"。

**TIPS effective duration (sensitivity to nominal rates, an empirical estimate)**
$$
\text{Effective duration}\approx\text{Real duration}\times\text{Yield beta}
$$
The rule of thumb takes the yield beta ≈ 75%, but Fabozzi explicitly warns this coefficient isn't stable — a 2010 regression of 10-year TIPS real yields on nominal yields gave a slope of only about 56% ($R^2=0.47$), and the coefficient itself moves materially with the sample period and market conditions.

【译】TIPS有效久期（对名义利率的敏感度，一个经验估计）：经验法则取收益率贝塔≈75%，但Fabozzi明确警示该系数并不稳定——2010年用10年期TIPS真实收益率对名义收益率回归，斜率仅约56%（$R^2=0.47$），且该系数本身会随样本期与市场条件显著变动。

**Repo interest (Fabozzi's formal version, completing Jha's narrative treatment in U5)**
$$
\text{Repo interest (\$)}=\text{Principal}\times\text{Repo rate}\times\frac{\text{Repo term (days)}}{360}
$$
Example: principal of \$1,025,672.55, repo rate 5.15%, 1-day term, repo interest $=\$1{,}025{,}672.55\times0.0515\times(1/360)=\$146.73$ — using the same 360-day convention as Jha's repo-carry example in U5; the two books are in full agreement on this point.

【译】回购利息（Fabozzi的正式版本，补全Jha在U5中的叙述性处理）：案例：本金$1,025,672.55、回购利率5.15%、期限1天，回购利息=$1,025,672.55×0.0515×(1/360)=$146.73——采用与Jha在U5中回购carry案例相同的360天惯例；两书在这一点上完全一致。

---

## ④ Extended Content

【Extended Content】
【译】拓展补充内容
- **The CPI index-lag mechanism**: the CPI used to adjust a TIPS's principal runs roughly 3 months behind — for example, the CPI reference that applies on August 1 actually uses May's CPI data (May CPI is typically published in mid-June, with roughly another 2 weeks of buffer, taking formal effect on July 1 and completing its final daily accrual for the month on July 31); principal on a settlement date other than the start of the month is linearly interpolated between two adjacent months' CPI. This specific "3-month lag plus linear interpolation" mechanism goes beyond Jha's simplified introduction, and is an indispensable detail for computing TIPS cash flows precisely.
【译】CPI指数滞后机制：用于调整TIPS本金的CPI大约滞后3个月——例如，8月1日适用的CPI基准实际使用的是5月的CPI数据（5月CPI通常在6月中旬公布，再留约2周缓冲，于7月1日正式生效，并在7月31日完成当月最后一次每日累计）；非月初结算日的本金按相邻两个月CPI线性插值计算。这一"滞后3个月+线性插值"的具体机制超出了Jha的简化介绍，是精确计算TIPS现金流不可或缺的细节。
- **Does an inflation risk premium exist?**: Fabozzi cites academic research showing that ordinary nominal Treasury yields embed roughly a 0.5%–1.0% "inflation risk premium" (since nominal-bond holders bear unhedged inflation uncertainty) — which means that market inflation expectations measured naively via the "breakeven inflation rate" are actually **systematically overstated**; the breakeven rate needs to have this risk premium stripped out to get closer to true expected inflation. This is a classic case of a book simplification that needs correcting in the real world.
【译】通胀风险溢价是否存在？：Fabozzi引用学术研究指出，普通名义国债收益率中大约隐含0.5%-1.0%的"通胀风险溢价"（因为名义债券持有者承担了未对冲的通胀不确定性）——这意味着，简单地用"盈亏平衡通胀率"衡量的市场通胀预期实际上系统性偏高；需要剔除这部分风险溢价才能更接近真实的预期通胀。这是书本简化说法需要在现实中修正的典型案例。
- **A numerical demonstration of the deflation-protection clause**: Fabozzi gives a concrete example — even after 10 years of 1%-per-year deflation (a cumulative roughly 10% price decline), a \$1,000 face-value TIPS's semiannual coupon still only falls from about \$20 to about \$18 (rather than to zero), and **the principal repaid at maturity has a government-guaranteed floor** that will not fall below the original issued principal — this "floor at maturity" clause only protects the principal repaid at maturity, not the level of coupon cash flows along the way.
【译】通缩保护条款的数值演示：Fabozzi给出一个具体例子——即便经历10年、每年1%的通缩（累计价格下跌约10%），一只面值1000美元的TIPS半年票息也仅从约20美元降至约18美元（而非降为零），且到期偿还的本金有政府担保的下限，不会低于最初发行时的本金。这一"到期保底"条款只保护到期偿还的本金，不保护中途票息现金流的水平。

---

## ⑤ Market Practice Notes (Trading Desk / Portfolio Management View)

【Market Practice Note】
【译】市场实务注释
- **Break-even structuring** is one of the core strategies for dedicated TIPS investors: buy a TIPS while simultaneously selling a same-tenor Treasury / shorting Treasury futures / paying fixed in an interest-rate swap, offsetting the TIPS's own real-duration exposure and keeping only the pure inflation-indexed cash flow — the resulting position is essentially a pure long-inflation bet on whether inflation exceeds the current breakeven rate, which is the same logic as U5's carry-trade hedging approach (strip out the risk dimension you don't want, keep only the one you do) applied to a different asset.
【译】盈亏平衡结构化(break-even structuring)是专注型TIPS投资者的核心策略之一：买入TIPS的同时卖出同期限国债/做空国债期货/在利率互换中支付固定端，抵消TIPS自身的实际久期敞口，只保留纯粹的通胀挂钩现金流——最终头寸本质上是对通胀是否超过当前盈亏平衡通胀率的纯多头押注，这与U5中carry交易对冲思路（剥离不想要的风险维度，只保留想要的那一个）在不同资产上的应用逻辑相同。
- Agency debt's **reverse-inquiry** issuance mechanism means the primary market carries information that isn't fully symmetric with secondary-market investors — large, custom-structured agency bonds are often inherently less liquid, and before buying such an issue in the secondary market you need to pay extra attention to how tradeable it will actually be over your intended holding period, rather than looking only at the headline yield's appeal.
【译】机构债的反向询价(reverse-inquiry)发行机制意味着一级市场信息与二级市场投资者并不完全对称——大额定制结构化的机构债往往天然流动性较差，在二级市场买入此类券种前，需格外关注其在你预期持有期内的实际可交易性，而非只看表面收益率的吸引力。
- The gap between real duration and effective duration (an unstable yield beta) is where TIPS portfolio managers most commonly fall into a "beginner's trap": simply treating a TIPS as "a low-duration Treasury substitute" for nominal-rate hedging can badly break down in a market environment where the real/nominal correlation weakens (as in the book's 1998 MBS-basis-risk analogy) — another instance of the theme from U3 that "modified duration can be misleading for optioned/complex products."
【译】实际久期与有效久期（不稳定的收益率beta）之间的差距，是TIPS组合经理最常掉入的"新手陷阱"：简单地把TIPS当作"低久期国债替代品"用于名义利率对冲，在实际/名义利率相关性走弱的市场环境下（如书中1998年MBS基差风险的类比）可能严重失效——这再次印证了U3"修正久期对含权/复杂产品可能产生误导"这一主题。

---

## ⑥ China Market Comparison

This section covers three areas: policy-bank bonds as agency debt's domestic counterpart, the current state (and real gap) in China's inflation-protected bond market, and how repo/money-market linkage maps onto the domestic interbank system.

【译】本节涵盖三方面：政策性金融债作为机构债的境内对应品种、中国通胀保护债券市场的现状（及真实空白），以及回购/货币市场联动关系如何对应到境内银行间体系。

- **Policy-bank bonds as the domestic counterpart to agency debt**: bonds issued by China Development Bank, the Export-Import Bank of China, and the Agricultural Development Bank of China closely resemble U.S. agency debt in their credit character — not sovereign credit itself, but widely treated by the market as quasi-sovereign risk, with the same ongoing debate over "how strong is the implicit support" (U4 already noted that CDB bonds, thanks to their liquidity edge, are often used as the benchmark curve for credit-bond pricing; this unit adds that this "implicit guarantee" debate closely mirrors how the market perceived U.S. agency debt before 2008 — except China's policy banks have never gone through a formal conservatorship event like Fannie Mae/Freddie Mac's).
【译】政策性金融债作为机构债的境内对应：国家开发银行、中国进出口银行、中国农业发展银行发行的债券，其信用属性与美国机构债高度相似——并非主权信用本身，但市场普遍将其视为准主权风险，同样存在"隐性支持力度有多强"的持续讨论（U4已指出，国开债因流动性优势常被用作信用债定价的基准曲线；本单元补充：这一"隐性担保"讨论与2008年前市场对美国机构债的认知高度相似——只是中国政策性银行从未经历过类似房利美/房地美那样的正式接管事件）。
- **China's inflation-protected bond market**: as of this system's writing, China has not established an actively, continuously issued sovereign inflation-linked bond market comparable to U.S. TIPS or UK linkers (there have been scattered historical research efforts and pilot discussions). That means this unit's TIPS framework should currently be treated mainly as a **methodological reference** (the calculation logic behind real yield and breakeven inflation is generally applicable, and could be used to analyze offshore China-related USD TIPS exposure, or a domestic product that may emerge in the future), rather than something with a directly comparable existing domestic market — one of the few cases in this system where there's genuinely no direct domestic counterpart yet, worth stating plainly rather than forcing an analogy.
【译】中国通胀保护债券市场：截至本系统撰写时，中国尚未建立与美国TIPS或英国linkers相当的主权通胀挂钩债券的常态化持续发行市场（历史上有零星的研究探索与试点讨论）。这意味着本单元的TIPS框架目前主要应作为方法论参考（实际收益率与盈亏平衡通胀的计算逻辑具有普适性，可用于分析离岸中国相关美元TIPS敞口，或未来可能出现的境内产品），而非有直接可比的现存境内市场——这是本系统中少数几个目前确实没有直接境内对应品种的案例之一，宜直言说明，而非强行类比。
- **Repo and money-market linkage**: the repo-interest formula in ③ matches the calculation logic of China's interbank pledged repo (principal × rate × days/360 or /365 — check the actual day-count convention for the specific instrument); the linkage between R-series/DR-series repo rates and SHIBOR/the interbank deposit-institution lending rate roughly mirrors this unit's "the repo market and fed funds market are tightly interlinked" pattern from the U.S.
【译】回购与货币市场联动：③中的回购利息公式与中国银行间质押式回购的计算逻辑一致（本金×利率×天数/360或/365——具体品种请核实实际计息惯例）；R系列/DR系列回购利率与SHIBOR/存款类机构同业拆借利率之间的联动关系，大致对应本单元美国"回购市场与联邦基金市场紧密联动"的模式。

---

## ⑦ Key Distinctions

| Concept pair | Key distinction |
|---|---|
| Federal agency vs. GSE | a federal agency is literally part of the government; a GSE is congressionally chartered but privately held and run. Neither carries a Treasury-style full guarantee, but their legal status differs |
| Implicit guarantee vs. de facto guarantee vs. explicit statutory guarantee | before 2008, agency debt carried a purely market-perceived implicit guarantee; after conservatorship + the PSPA agreements, it became a de facto guarantee (the Treasury commits to backstopping net worth); only Treasuries carry the statutorily explicit "full faith and credit" guarantee — the three represent increasing guarantee strength, with Treasuries alone at the top tier |
| TIPS real yield vs. nominal yield vs. breakeven inflation rate | real yield is computed directly from a TIPS quote; nominal yield must be estimated by compounding real yield with expected inflation; breakeven inflation is the inflation rate that equalizes the two — all three are different cuts of the same underlying cash flows |
| TIPS real duration vs. effective duration | real duration measures sensitivity to real-yield changes (directly computable from the formula); effective duration measures sensitivity to **nominal**-rate changes (requires the unstable yield-beta estimate) — the latter is more relevant but less precise when aggregating risk across a mixed TIPS/nominal-Treasury portfolio |
| Agency Discount Notes vs. Medium-Term Notes | Discount Notes are short-dated (under 1 year) discount instruments priced similarly to Treasury bills; Medium-Term Notes span 1–30 years with richer structures (callable/putable/floating, etc.), priced similarly to Treasury notes |

---

## ⑧ Discussion Questions / Practice Problems

1. Agency debt moved from "implicit guarantee" to "de facto guarantee" after 2008, but is still not a statutory "full faith and credit" guarantee today. How should this shape the way you think about agency debt's credit spread relative to Treasuries?
2. A TIPS has a real yield of 1%, and a comparable-tenor Treasury has a nominal yield of 3.5%. Estimate the breakeven inflation rate using both the precise formula and the simplified approximation — is the gap between them large?
3. If a TIPS portfolio manager uses "real duration" directly as the hedge ratio for nominal-rate exposure, what risk would they face if the real/nominal yield correlation suddenly weakens?
4. Chinese policy-bank bonds and U.S. agency debt are highly similar in credit logic, but have their "guarantee evolution paths" been the same? Has CDB debt ever gone through a formal conservatorship event like Fannie Mae/Freddie Mac's? What does this difference suggest about how much confidence to place in an "implicit guarantee"?

---

## ⑨ Unit Summary

This unit fills in three important "neighboring" product families beyond Treasuries: agency debt's evolving credit character and callable structures; TIPS's complete real/nominal yield-duration conversion framework; and supplementary pricing detail for repo and floating-rate notes. The TIPS section in particular shows how U1's regression toolkit (the yield beta) gets applied directly to a real portfolio-risk-management problem — a nice example of "tools" and "application" echoing each other. The "negative convexity" gene shared by agency debt and MBS gets formally priced when U20–U22 cover options and the valuation of optioned bonds.
【译】本单元补齐了国债之外三类重要的"邻居"产品：机构债的信用属性演变与可赎回结构，TIPS完整的真实/名义收益率-久期换算体系，以及回购/浮息券的补充定价细节。TIPS部分尤其展示了U1的回归工具（收益率贝塔）如何被直接应用到真实的组合风险管理问题上——这是"工具"与"应用"前后呼应的一个好例子。机构债与MBS共享的"负凸性"基因，会在U20-U22讨论期权与含权债券估值时被正式定价。

---

## ⑩ Next Unit Preview

M2 ends here. M3 consists of a single unit (U8) that shifts the lens from "what the products are" to "why rates are where they are" — systematically working through the supply side of the U.S. Treasury market (the budget deficit, issuance structure) and the demand side (pension funds, foreign central banks, bank regulatory-capital requirements) to explain what drives short- and long-end rates, setting up the macro backdrop for the term-structure theory M4 develops next.
【译】M2到此结束。M3将只有一个单元（U8），把视角从"产品是什么"切换到"利率为什么会这样"——从美国国债的供给端（财政赤字、发债结构）到需求端（养老金、外国央行、银行监管资本要求）系统梳理短端和长端利率的驱动逻辑，为M4即将展开的期限结构理论提供宏观背景。
