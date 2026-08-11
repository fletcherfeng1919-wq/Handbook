# U17. SOFR Futures & the Modern Short-End Complex

**Module**：M5 Interest Rate Futures ｜ **Est. Time**：45 min ｜ **Source**：Jha Ch.4 *Interest Rate Futures* (extended) + Fabozzi Ch.60 (excerpts) + market documentation on the LIBOR-to-SOFR transition

---

## ① Prerequisites & Learning Objectives

After this unit, you should understand why SOFR futures displaced Eurodollar futures as the USD short-end's liquidity center, master the design differences between 3-month and 1-month SOFR futures, be able to compute the compounded-average settlement, understand how futures/swaps/repo interlock in the modern front end, and see how the same short-term-rate-futures design maps onto other currencies.

【译】学完本单元，你应理解为何SOFR期货取代欧洲美元期货成为美元短端的流动性中心、掌握3个月与1个月SOFR期货的设计差异、能计算复利平均结算方式、理解期货/互换/回购在现代短端如何相互联动，并了解同一短期利率期货设计如何映射到其他货币市场。

- Understand why the SOFR futures market has replaced Eurodollar futures as the liquidity center of the USD short-end
【译】理解为何SOFR期货市场已取代欧洲美元期货成为美元短端的流动性中心
- Master the design differences between CME's three-month SOFR futures (3M-STIR-style) and one-month SOFR futures
【译】掌握CME三个月SOFR期货（3M-STIR式）与一个月SOFR期货的设计差异
- Be able to compute the "compounded average" settlement that distinguishes SOFR futures from the point-in-time LIBOR futures that preceded them
【译】能计算"复利平均"结算方式，理解其与此前时点式LIBOR期货的区别
- Understand how futures, swaps, and repo interlock in the modern front end, including the SOFR basis and the futures-swap basis
【译】理解期货、互换与回购在现代短端如何相互联动，包括SOFR基差与期货-互换基差
- See how the short-sterling and EURIBOR futures map the same STIR design onto other currency markets
【译】了解短期英镑利率期货与EURIBOR期货如何把同一套STIR设计映射到其他货币市场

---

## ② Core Textbook Conclusions

【Core Textbook Conclusion】Where Eurodollar futures bet on a single future LIBOR fixing, SOFR futures settle to the *compounded average* of realized SOFR over the reference period — a structural change that turned the short-end futures market from a bet on a bank-filling rate into a bet on the actual risk-free rate path.

【译】与欧洲美元期货押注单一未来LIBOR定盘不同，SOFR期货结算于参考期内已实现SOFR的复利均值——这一结构性变化把短端期货市场从"押注银行报价利率"变为"押注真实无风险利率路径"。

- **The termination of LIBOR closed the Eurodollar chapter.** LIBOR was phased out after the manipulation scandals (see U1/R). Three-month SOFR futures (introduced by CME in May 2018, with one-month contracts later) became the successor, and today the liquidity in 3M SOFR futures rivals — and in many months exceeds — what Eurodollar futures once had.
【译】LIBOR的终结关闭了欧洲美元这一章：LIBOR在操纵丑闻后被逐步淘汰（见U1/R）。3个月SOFR期货（CME于2018年5月推出，1个月合约随后跟进）成为其继任者，如今3个月SOFR期货的流动性已可比肩、甚至在许多月份超过了欧洲美元期货当年的水平。
- **Two contracts, two settlement logics.** The **3-month SOFR futures** is the STIR (short-term interest-rate futures) successor to Eurodollar: notional $1 million, 3-month underlying, quarterly expiries, price = 100 − rate, and roughly $25 per bp. The **1-month SOFR futures** (the "SR1" contract) settles to the arithmetic average of daily SOFR over a single calendar month (not a compounded average), is available out to around 24 months, and is the cleaner instrument for trading a near-term Fed path. "3M SOFR" vs. "1M SOFR" is the single biggest terminology distinction a desk has to internalize after the transition.
【译】两个合约，两种结算逻辑：3个月SOFR期货是欧洲美元的STIR（短期利率期货）继任者：名义本金100万美元、标的期限3个月、季度到期、价格=100-利率，每个基点约合25美元。1个月SOFR期货（"SR1"合约）结算于单个自然月内SOFR的算术平均值（而非复利平均），可交易期限约24个月，是交易近期Fed路径更干净的工具。"3M SOFR"与"1M SOFR"是转换后交易台必须内化的最重要术语区分。
- **Compounded averaging changes the settlement.** The 3M contract settles to the *compounded* average of daily SOFR over the reference quarter (the daily principal/360 compounding convention), whereas 1M settles to the *simple* arithmetic average. This distinction matters for exact hedge ratios and basis trades, and it is precisely the detail that the market's back-testing of "SOFR-swap versus futures" arbitrage has to get right.
【译】复利平均改变了结算方式：3个月合约结算于参考季度内SOFR的复利平均（按日、以本金/360的复利惯例计算），而1个月合约结算于单利算术平均。这一区别对精确对冲比例与基差交易至关重要，也正是市场在回测"SOFR互换对期货"套利时必须精确把握的细节。
- **The futures strip is the raw material of the whole front end.** Chaining 3M SOFR futures (or 1M contracts) recovers the forward curve, and the difference between consecutive contracts is the market-implied projection of a one-quarter-ahead rate. This is what lets a desk read the expected Fed path, decompose it into "hike/cut × timing," and hedge it.
【译】期货串是整个短端的原始素材：把3个月SOFR期货（或1个月合约）串联起来即可还原远期曲线，相邻合约之间的差值就是市场对未来一个季度利率的隐含预测。这正是交易台借以解读预期Fed路径、将其拆解为"加/降息×时点"并加以对冲的方式。

---

## ③ Formula Reference

**1-month SOFR futures settlement (simple average)**
$$
R_{\text{SR1}}=\frac{1}{d}\sum_{i=1}^{d}r_{i}^{\text{SOFR}}
$$

【译】1个月期SOFR期货结算方式（简单平均）。

| Variable | Meaning |
|---|---|
| $d$ | number of calendar days in the reference month |
| $r_{i}^{\text{SOFR}}$ | the daily SOFR for business day $i$ |

**3-month SOFR futures settlement (compounded average over a quarter)**
$$
R_{\text{SR3}}=\Big[\prod_{i}\Big(1+\frac{r_{i}^{\text{SOFR}}\times d_{i}}{360}\Big)-1\Big]\times\frac{360}{\sum d_{i}}
$$
where $d_i$ is the day count between SOFR business days. This is the rate the contract settles to — the compounded, annualized average of the realised overnight rate.

【译】3个月期SOFR期货结算方式（一个季度内的复利平均）：其中$d_i$为SOFR营业日之间的天数。这正是合约结算所依据的利率——已实现隔夜利率的复利年化平均值。

**Futures strip → implied forward policy outlook**
$$
\text{Implied 1Q-ahead rate}~\approx~\text{SR1/3 for the next quarter}~-\text{SR1/3 for the current quarter}
$$
When read across consecutive contracts, the *difference* between adjacent SR1 contracts is the market's compounding-consistent projection of the next quarter's average rate relative to this one.

【译】期货strip→隐含远期政策展望：逐份连续合约对比，相邻SR1合约之间的差值，即市场对下一季度平均利率相对本季度的复利一致预测。

---

## ④ Extended Content

【Extended Content】
【译】拓展补充内容。

- **The basis between futures-implied and swap-implied forward rates.** Because SOFR futures are margined daily (and hence carry a small convexity/financing bias, exactly as U15 described for Eurodollar), the futures-implied forward rate is not perfectly identical to the swap-implied forward rate. The difference — the "futures-swap basis" — is a traded, information-rich spread that reflects dealer capacity and supply/demand for hedging flows. Zeroing this basis is essentially what a SOFR-basis trade does.
【译】期货隐含与互换隐含远期利率之间的基差：由于SOFR期货每日盯市（因而带有和U15描述欧洲美元期货时相同的小幅凸性/融资偏差），期货隐含远期利率与互换隐含远期利率并不完全相同。两者之差——"期货-互换基差"——是一个可交易的、信息丰富的利差，反映交易商容量与对冲流的供需状况。抹平这一基差本质上正是SOFR基差交易在做的事。
- **The "SOFR in arrears" compounding convention and its hedge implications.** The compounded average embedded in the 3M contract is a look-back over the reference period, whereas the corresponding OIS/index-float leg of a swap can use a different averaging convention. The resulting "convexity/compounding adjustment" between futures and swaps is small but not zero, and is the sort of fine print that distinguishes a desk that merely "knows the contract" from one that can actually trade the basis.
【译】"SOFR后置"复利惯例及其对冲含义：3个月合约内嵌的复利平均是对参考期的回顾式计算，而互换对应的OIS/浮动端可能使用不同的平均惯例。由此产生的期货与互换之间的"凸性/复利调整"虽小但并非为零，正是区分"只是了解合约"与"真正能交易基差"的交易台的细节所在。
- **One-month vs. three-month is not just a duration choice.** The 1M contract settles to a simple average and is the purest expression of the near-term policy path; the 3M contract embeds a quarter of compounded days and is the building block for term structure. Hedging a 3M instrument with a chain of 1M contracts (and vice versa) requires a careful day-count and compounding reconciliation, not just a notional ratio.
【译】1个月与3个月不仅仅是期限选择：1个月合约结算于简单平均，是近期政策路径最纯粹的表达；3个月合约内嵌一个季度的复利天数，是期限结构的构建模块。用一串1个月合约对冲3个月工具（反之亦然），需要仔细核对计息天数与复利惯例，而不只是名义本金比例。

---

## ⑤ Market Practice Notes (Trading Desk / Portfolio Management View)

【Market Practice Note】
【译】市场实务注释。

- When a desk says "trade the Fed path," in practice it is almost always marking a position in SOFR futures (1M for the near meetings, 3M or a strip for the back end), and the most liquid "curve trade" on the short end is the 1M-vs-3M or the front strip versus the first FOMC meeting date.
【译】当交易台说"交易Fed路径"时，实务中几乎总是指在SOFR期货上建立头寸（近期会议用1个月合约，远端用3个月合约或期货串），短端最具流动性的"曲线交易"是1个月对3个月，或近月期货串对第一次FOMC会议日期的交易。
- The SOFR-swap versus SOFR-futures basis is monitored daily as a barometer of hedging pressure: systematically cheap futures versus swaps signal dealers/asset managers structurally selling futures to hedge (typically duration/mortgage hedging), and that signal is itself a trade.
【译】SOFR互换对SOFR期货的基差被每日监控，作为对冲压力的晴雨表：期货相对互换系统性偏便宜，标志着交易商/资管机构正结构性地卖出期货进行对冲（通常是久期/按揭对冲），这一信号本身就是一笔交易。
- The "compounding convention" is not trivia — getting the day-count rule wrong in a large 3M-futures-chain hedge is exactly the kind of small-per-contract error that compounds into a material P&L miss at the portfolio scale, which is why every serious short-end desk has a reconciliation module for it.
【译】"复利惯例"绝非无关紧要的细节——在大规模3个月期货串对冲中把计息天数规则搞错，正是那种单张合约误差很小、但在组合规模上会累积成重大损益偏差的错误，这正是每个认真的短端交易台都设有专门核对模块的原因。

---

## ⑥ China Market Comparison

This section covers three areas: how China's interbank complex plays SOFR futures' role without an equivalent listed contract, the domestic analogue to compounded-vs-simple averaging conventions, and what China's own benchmark reform can learn from the USD LIBOR-to-SOFR transition.

【译】本节涵盖三方面：中国银行间体系在没有对应挂牌合约的情况下如何承担SOFR期货的角色、复利与简单平均惯例的境内对照，以及中国自身基准利率改革可以从美元LIBOR转SOFR中借鉴什么。

- **China has no direct SOFR-style futures**, but the interbank complex plays the same role: as U15; noted, short-end exposure is expressed via repo (DR007), NCDs, and FR007/Shibor3M swaps, not standardized exchange-traded STIR contracts. The conceptual map transplants cleanly — "read the expected PBoC path by chaining the forward FR007" — even if the instrument doesn't exist.
【译】中国没有直接对应SOFR式的期货，但银行间体系承担着相同的角色：如U15所述，短端敞口通过回购(DR007)、同业存单与FR007/Shibor3M互换表达，而非标准化的交易所STIR合约。概念框架可以干净地迁移——"通过串联FR007远期利率解读央行预期路径"——即便对应工具并不存在。
- **The compounded-vs-simple averaging issue has a Chinese analogue** in the difference between how a 7-day DR reference settles versus how a term swap chooses its averaging window — the need to reconcile day counts and compounding conventions is universal across markets, and getting it wrong in a domestic FR007-strip hedge carries the same risk it does in the USD complex.
【译】复利与简单平均的问题在境内也有对应——体现在7天DR基准的结算方式与期限互换所选平均窗口之间的差异——核对计息天数与复利惯例的必要性是跨市场通用的，在境内FR007串对冲中把这一点搞错，风险与美元体系中完全相同。
- **The USD transition to SOFR is a case study China can learn from**: the lesson that "a transaction-based, manipulation-resistant reference (SOFR) replaced a submission-based one (LIBOR)" is directly relevant to China's ongoing efforts to strengthen the robustness of its own reference-rate benchmarks (the evolution from SHIBOR to a more transaction-weighted DR007-based framework), even though the specific instruments differ.
【译】美元转向SOFR是中国可以借鉴的案例研究："基于真实交易、抗操纵的基准(SOFR)取代基于报价submission的基准(LIBOR)"这一教训，与中国持续推进自身基准利率稳健性的努力（从SHIBOR向更多基于真实交易、以DR007为基础的框架演变）直接相关，尽管具体工具有所不同。

---

## ⑦ Key Distinctions

| Concept pair | Key distinction |
|---|---|
| 1-month vs. 3-month SOFR futures | 1M settles to a simple arithmetic average of daily SOFR over the month and is the purest near-path instrument; 3M settles to the compounded average over a quarter and is the term-structure building block |
| SOFR futures vs. Eurodollar futures | SOFR futures settle to the compounded average of a transaction-based overnight rate; Eurodollar futures settled to a point-in-time, submission-based 3M LIBOR fixing — a structural difference born of the post-LIBOR regime |
| Futures-implied vs. swap-implied forward | differ by a small convexity/financing bias and hedging-supply effects; the distinct is the traded futures-swap basis |
| "100 − price" STIR convention vs. Treasury-futures quote convention | STIR futures quote as 100 minus a percentage rate and move $25 per bp; Treasury futures quote in price terms against a delivery basket. They are different animals despite both "being interest-rate futures" |

---

## ⑧ Discussion Questions / Practice Problems

1. A 3-month SOFR futures contract is quoted at 97.00. What is its implied compounded-annualised rate? If you expected the Fed to hold, what does a reading of 97.00 versus a 95.50 print one quarter later imply about the Fed path?
2. Explain why the 1M contract settles to a simple average while the 3M contract settles to a compounded average, and why this difference would matter to someone hedging a 3M instrument with a chain of 1M contracts.
3. If the futures-swap basis on 3M SOFR is trading unusually wide and structurally one-directional (futures cheap), what hedging flow would you first suspect, and what does that signal about dealer capacity?
4. In China, what domestic instrument or combination of instruments plays the role that the SOFR futures strip plays in the USD market, and what is one step of the LIBOR→SOFR transition that China's benchmark-reform effort could be seen as echoing?

---

## ⑨ Unit Summary

This unit carried the short-end futures story from the Eurodollar era into the SOFR era. The key structural change is the settlement convention: SOFR futures settle to a compounded or simple average of realised transaction-based overnight rates, in place of a point-in-time submission-based fixing. Alongside that, the 1-month-versus-3-month contract distinction, the futures-swap basis, and the overnight-indexed construction all show how the modern front end is a tight web of repo, swaps, and futures that can be traded against one another. With this, M5 concludes the futures track; the natural continuation is the swaps track begun in M6.

【译】本单元把短端期货的故事从欧洲美元时代带入了SOFR时代。核心结构性变化在于结算惯例：SOFR期货结算于已实现的、基于真实交易的隔夜利率的复利或简单平均值，取代了时点性、基于报价的定盘利率。与此同时，1个月与3个月合约的区分、期货-互换基差、隔夜指数化的构建方式，共同展现了现代短端如何是一张回购、互换、期货紧密交织、可互相交易的网络。至此，M5完成了期货这一分支；自然的延续是M6开启的互换分支。

---

## ⑩ Next Unit Preview

M6 opens the swaps module with U18, the fundamentals and mechanics of the interest-rate swap — the fixed/floating exchange, the floating leg referencing SOFR, the role of the swap dealer, and the payments framework — which, together with the futures machinery developed across M5, gives the desk its two principal tools for expressing short-end views. Note the renumbering: the swaps material you may have seen referenced elsewhere as "U15–U16 — basics and pricing" now lives in U18–U19, consistent with the restructured module sequence.

【译】M6将以U18开启互换模块：利率互换的基础与机制——固定/浮动交换、挂钩SOFR的浮动端、互换做市商的角色、支付框架——这与M5建立的期货机制一起，构成了交易台表达短端观点的两大主要工具。请注意编号变化：你可能在其他地方看到过引用为"U15-U16——基础与定价"的互换内容，现已改列为U18-U19，与重构后的模块顺序保持一致。
