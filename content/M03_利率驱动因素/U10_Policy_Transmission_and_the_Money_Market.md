# U10. Policy Transmission & the Money Market

**Module**：M3 Rate Drivers ｜ **Est. Time**：40 min ｜ **Source**：Jha, *Interest Rate Markets*, Ch.5 *The Federal Reserve* (excerpts) + Fabozzi Ch.17 *The Money Market Instruments* (excerpts)

---

## ① Prerequisites & Learning Objectives

After this unit, you should understand how a policy-rate decision mechanically transmits into money-market rates, be able to distinguish the overnight rate from the term rate and explain how the expected path gets priced into the front end, explain why the short end can trade through the policy corridor in either direction, connect the policy path to short-term instrument pricing via no-arbitrage, and place this unit within the broader M3/M4 curve-shaping map.

【译】学完本单元，你应理解政策利率决定如何机械传导至货币市场利率、能区分隔夜利率与期限利率并解释预期路径如何被定价进短端、解释短端为何会在政策走廊两侧任一方向穿透、通过无套利把政策路径与短期工具定价联系起来，并把本单元放入M3/M4曲线塑造的整体版图中定位。

- Understand how a central-bank policy-rate decision is mechanically transmitted into money-market rates such as SOFR, repo, and commercial paper
【译】理解央行政策利率决策如何机械传导至SOFR、回购、商业票据等货币市场利率
- Be able to distinguish the overnight rate from the term rate, and understand how the "expected path" of policy is priced into the front end
【译】能区分隔夜利率与期限利率，理解政策"预期路径"如何被定价进短端
- Explain why the short end can, at times, trade *below* the policy rate (funding glut) or *above* it (funding squeeze)
【译】解释短端为何有时会低于政策利率交易（资金过剩）或高于政策利率交易（资金紧张）
- Connect the policy-rate path to the price of short-term instruments (bills, commercial paper, term SOFR) through no-arbitrage
【译】通过无套利把政策利率路径与短期工具（短期国库券、商业票据、期限SOFR）定价联系起来
- Know where this unit sits in the curve-shaping map developed across M3 and M4
【译】了解本单元在M3与M4所构建的曲线塑造版图中的位置

---

## ② Core Textbook Conclusions

【Core Textbook Conclusion】The money market is where monetary policy becomes a physical price: a policy-rate change is only "real" once it moves the overnight and term rates at which the private sector actually borrows and lends.

【译】货币市场是货币政策变成实际价格的地方：一次政策利率变动，只有在真正影响私人部门实际借贷所依据的隔夜与期限利率之后，才算"落地生效"。

- **The overnight rate is the operational anchor.** The central bank sets a target (a single rate — e.g., the Fed's target range and the PBoC's 7-day reverse repo / OMO rate), and the corridor-administered rate structure from R1 keeps the traded overnight rate (EFFR/DR007/SOFR) inside the range. Policy transmission is the process by which a change in that administered anchor flows through to every other money-market tenor.
【译】隔夜利率是操作性锚点：央行设定一个目标（单一利率——如美联储目标区间与央行7天逆回购/OMO利率），R1中介绍的走廊管理利率结构使实际交易的隔夜利率（EFFR/DR007/SOFR）保持在区间内。政策传导正是这一管理性锚点的变动流经其他所有货币市场期限的过程。
- **The expected policy path is what the front end discounts.** Because overnight rates open and close every day, a term money-market rate is *not* just today's policy rate — it is the discounted average of the expected path of the policy rate over the horizon, plus a small term premium. This is the money-market version of "the front end prices the path, not the point."
【译】短端贴现的是预期政策路径：由于隔夜利率每天开盘收盘，期限货币市场利率并非仅仅是当天的政策利率——而是对该期限内预期政策利率路径的贴现平均值，再加上一个小的期限溢价。这是"短端定价路径而非单点"这一原则在货币市场中的体现。
- **Term rates = expected average of overnight, not a projection of today.** The no-arbitrage link: lending for a month must be indifferent to rolling overnight money for a month, so a one-month term rate reflects the market's expectation of where overnight rates will sit over that month plus a liquidity/convenience premium.
【译】期限利率＝隔夜利率的预期平均值，而非当天数值的简单投射：无套利联系在于——借出一个月资金必须与滚动隔夜资金一个月无差异，因此一个月期限利率反映的是市场对该月内隔夜利率所处水平的预期，再加上一个流动性/便利性溢价。
- **Decoupling is the exception that proves the rule.** When reserves are ample and money plentiful, the front end can drift below the floor; when reserves are scarce (a funding stress), short rates can spike *above* the ceiling. Both are violations of the "clean" neutral expectation and are read as stress signals (this echoes U7's and R1's corridor discussion).
【译】脱钩现象恰恰印证了规则本身：当准备金充裕、资金宽松时，短端可能跌破区间下限；当准备金稀缺（资金紧张）时，短端利率可能突破区间上限。两种情形都是对"干净"中性预期的偏离，会被解读为压力信号（这呼应了U7与R1中关于利率走廊的讨论）。

---

## ③ Formula Reference

**Term money-market rate as an expected average of the policy path (simplified)**
$$
r^{term}_{0,T}\;\approx\;\frac{1}{T}\sum_{t=1}^{T}E[r_{t}^{overnight}]+rp
$$

【译】期限货币市场利率作为政策路径的预期均值（简化版）。

| Variable | Meaning |
|---|---|
| $r^{term}_{0,T}$ | the term rate for maturity $T$ observed today |
| $E[r_{t}^{overnight}]$ | the expected overnight/policy rate at each future date |
| $rp$ | the term/liquidity premium over the horizon |

**Mapping a policy meeting into the front end — the "expected change"**
$$
\Delta r_{term}\;\approx\;\beta\times E[\Delta i_{\text{policy}}]+(\text{roll})\quad,~\beta<1~\text{for}~T<\text{policy horizon}
$$
where the shorter the tenor, the larger the influence of the *next* meeting versus the distant path.

【译】把一次议息会议映射到短端——"预期变化"：期限越短，*下一次*会议相对于更远路径的影响权重就越大。

**Carry in the money market (recap of U5/US)**
$$
\text{Carry}_{\text{money market}}\;=\;\text{roll yield} + \text{cash carry}\quad
$$

【译】货币市场中的Carry（回顾U5/美国利率初篇）。

---

## ④ Extended Content

【Extended Content】
【译】拓展补充内容。

- **The "effective lower bound" and rate floors.** When policy rates hit the effective lower bound (ELB), conventional transmission short-circuits: the overnight rate cannot fall far enough, and central banks turn to forward guidance and quantitative easing to push the *term* premium and the *path* expectations instead. This is why ELB episodes show up as an unusually compressed front end and an active debate over the "neutral" real rate.
【译】"有效下限"与利率下限：当政策利率触及有效下限(ELB)时，常规传导机制会短路——隔夜利率无法进一步下降，央行转而利用前瞻指引与量化宽松来推动期限溢价与路径预期。这正是ELB时期短端异常压缩、"中性"实际利率成为热议话题的原因。
- **Basis and the sundry money-market residuals.** The gap between the secured (repo/SOFR) and unsecured (EFFR/DR) rates, and the Treasury-bill versus term-SOFR spread, embed a financing basis that carries information about dealer balance-sheet capacity — the "scarcity premium." Watching the basis is how a desk reads money-market stress before it shows up in the headline cash rate.
【译】基差与货币市场的各类残余量：担保利率（回购/SOFR）与无担保利率（EFFR/DR）之间的差距，以及短期国库券与期限SOFR之间的利差，都隐含着一种反映交易商资产负债表容量的融资基差——即"稀缺性溢价"。观察基差是交易台在压力显现于表面现金利率之前提前读出货币市场压力的方式。
- **Futures as a pure expression of the path.** Short-sterling, Eurodollar, and now SOFR futures are essentially levered bets on where the average overnight rate lands over the reference period — which is why futures-implied probabilities of a hike/cut at the next meeting are computed by differencing consecutive futures. (This is a prelude to M5's futures units.)
【译】期货是路径的纯粹表达：短期英镑利率期货、欧洲美元期货，以及现在的SOFR期货，本质上都是对参考期内隔夜利率均值落点的杠杆化押注——这正是为何下次会议加/降息的期货隐含概率是通过相邻期货合约的差值计算得出的。（这是M5期货单元的铺垫。）

---

## ⑤ Market Practice Notes (Trading Desk / Portfolio Management View)

【Market Practice Note】
【译】市场实务注释。

- Every rate desk "trades the path": OIS and SOFR futures let a trader express a view on a *sequence* of meetings, and the standard risk measure is the "slope of the path" — how many bp the market has priced in total over the next year, and how quickly it is priced (the "front-loading").
【译】每个利率交易台都在"交易路径"：OIS与SOFR期货让交易员可以对一系列会议表达观点，标准的风险度量是"路径的斜率"——未来一年市场总共定价了多少基点，以及这些定价被"前置"的速度有多快。
- The overnight-indexed swap (OIS) is the cleanest instrument for isolating the policy path from the liquidity premium, which is why OIS is used to price the "risk-free" curve that every other instrument is measured against.
【译】隔夜指数互换(OIS)是从流动性溢价中分离出政策路径的最干净工具，这正是为何OIS被用来定价"无风险"曲线、并作为衡量其他所有工具的基准。
- Around central-bank meetings and data prints, the *volatility of the short end* is the most traded thing of all: option markets price whether next week's meeting will produce a surprise, and a desk that has missed "the path" rarely survives by position-sizing alone.
【译】在央行会议与数据发布前后，短端的波动率是交易最活跃的标的之一：期权市场对下周会议是否会带来意外进行定价，而一个错判"路径"的交易台，很少能仅靠仓位管理挺过去。

---

## ⑥ China Market Comparison

This section covers three areas: the PBoC's transmission chain and its more dispersed policy anchor, the LPR as a transmission step with no exact Fed counterpart, and how China's funding-squeeze episodes mirror the corridor framework's predictions.

【译】本节涵盖三方面：央行传导链条及其更分散的政策锚、作为Fed体系中无直接对应环节的LPR传导，以及境内资金面紧张时期如何印证走廊框架的预测。

- **The PBoC's transmission chain is analogous but with a dispersed anchor.** The PBoC sets a 7-day reverse-repo/OMO rate (and historically the 1-year MLF rate) that functions as the operational anchor for interbank rates (DR007/R007/SHIBOR). Transmission runs: OMO → the DR/R repo complex → short-end bond yields → the broader credit curve (a looser, more layered chain than the Fed's single fed-funds target).
【译】央行的传导链条与Fed类似，但锚点更分散：央行设定7天逆回购/OMO利率（历史上还包括1年期MLF利率）作为银行间利率（DR007/R007/SHIBOR）的操作性锚点。传导路径为：OMO→DR/R回购体系→短端债券收益率→更广泛的信用曲线（相比Fed单一联邦基金目标利率，这是一条更松散、更多层次的传导链条）。
- **LPR as a policy-transmitted benchmark.** Since the 2019 LPR reform, the Loan Prime Rate has been tied to the MLF rate, providing a channel through which the PBoC's money-market stance is transmitted to *lending* rates — a transmission step that has no exact Fed counterpart (the Fed does not mechanically index loan rates to a policy anchor).
【译】LPR作为政策传导的基准：自2019年LPR改革以来，贷款市场报价利率(LPR)与MLF利率挂钩，为央行货币市场立场向贷款利率传导提供了一个渠道——这一传导环节在Fed体系中没有直接对应物（Fed并不会把贷款利率机械地与某个政策锚点挂钩）。
- **China runs an abundant-reserves style money market most of the time**, so DR007 generally trades close to the OMO rate; but around half-year / year-end and the cash-intense tax-and-settlement windows, DR/R rates can briefly spike above the OMO corridor — the China-market analogue of the U.S. "funding squeeze" the corridor framework predicts.
【译】中国大多数时候运行的是"准备金充裕"式的货币市场，因此DR007通常贴近OMO利率交易；但在半年末/年末以及缴税缴款等资金消耗密集的窗口期，DR/R利率可能短暂突破OMO走廊上限——这正是走廊框架所预测的美国式"资金紧张"在中国市场的对应表现。

---

## ⑦ Key Distinctions

| Concept pair | Key distinction |
|---|---|
| Overnight rate vs. term rate | the overnight rate is set by the operational anchor; the term rate discounts the *expected path* of overnight over the horizon. They diverge whenever the market expects policy to move |
| Secured vs. unsecured money-market rate | repo/SOFR is collateralized; EFFR/DR is unsecured. The basis between them reflects credit worthiness and balance-sheet capacity, not the policy stance |
| Policy path vs. policy point | the "point" is today's target; the "path" is the expected sequence. Markets trade the path; the point only moves when the meeting does |
| Funding glut vs. funding squeeze | a glut pushes short rates below the floor; a squeeze pushes them above the ceiling. Both are corridor violations read as stress/market-neutrality signals |

---

## ⑧ Discussion Questions / Practice Problems

1. If the market expects the policy rate to rise by 50bp at the next meeting in six weeks, about where should the one-month and three-month term rates sit relative to today's overnight rate, and why are they likely ordered the way they are?
2. Under what conditions would the front end trade *below* today's policy rate even though no easing is expected? What does that signal about the market structure?
3. Explain why a one-month term rate is not simply "today's overnight rate" but an average of the expected weekly overnight path. What premium attaches to the term rate, and what does it compensate?
4. In China, why is the transmission from the OMO rate to the lending rate more dispersed than the Fed's transmission to fed funds? What does the LPR add or change versus the U.S. mechanism?

---

## ⑨ Unit Summary

This unit completed the transmission story begun in U9: realized inflation shapes expectations and credibility, which set the expected policy path; the policy path is then transmitted into the money market as term rates that price the discounted average of expected overnight rates plus a term premium. The two most transferable concepts are (1) the front end trades the *path* not the *point*, and (2) the corridor-administered structure keeps the traded rates inside a range except during funding gluts/squeezes, which are read as stress signals. With the front end explained, M4 now takes up the more subtle question of why the *whole* curve — not just the short end — has the shape it does.

【译】本单元完成了U9开启的传导故事：已实现通胀塑造预期与可信度，进而设定政策利率的预期路径；该路径再传导至货币市场，体现为对预期隔夜利率加权均值（外加期限溢价）定价的期限利率。两个最具迁移价值的概念是：(1)短端交易的是路径而非某个点；(2)走廊管理机制使已交易利率保持在区间内，除非出现资金过剩/紧张——这类偏离会被解读为压力信号。短端解释清楚后，M4将处理一个更微妙的问题：为什么整条曲线、而不只是短端，会呈现出如此形态。

---

## ⑩ Next Unit Preview

M4 opens with the formal machinery of the term structure: how the entire curve is built from forward rates (U11), how those forwards are traded as curve strategies (U12), what the empirical dynamics of the curve actually look like (U13), and finally the no-arbitrage models that price the whole curve as an internally consistent object (U14). The money-market and transmission backdrop you have now is the necessary jumping-off point for all of it.

【译】M4将以期限结构的正式机制开篇：整条曲线如何由远期利率构建（U11）、这些远期利率如何被交易为曲线策略（U12）、曲线的实证动态实际是什么样子（U13），最后是把整条曲线定价为内部一致对象的无套利模型（U14）。你目前掌握的货币市场与传导背景，正是理解这一切的必要起点。
