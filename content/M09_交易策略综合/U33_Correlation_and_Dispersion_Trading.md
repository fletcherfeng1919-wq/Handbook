# U33. Correlation & Dispersion Trading

**Module**：M9 Comprehensive Trading Strategies ｜ **Est. Time**：45 min ｜ **Source**：Jha Ch.9 (excerpts) + Fabozzi Ch.49 (option-adjusted & correlation) + options/vol derivatives literature (synthesized)

---

## ① Prerequisites & Learning Objectives

After this unit, you should understand correlation as a tradable quantity in its own right once options exist, distinguish return correlation from default correlation and from volatility co-movement, master dispersion trading, understand how correlation interacts with the U22-U24 options/vol toolkit, and be able to size a correlation view through the U26/U28 risk framework without falling into the diversification illusion.

【译】学完本单元，你应理解一旦期权存在，相关性本身就成为一种可交易的量、区分收益相关性、违约相关性与波动率共振三者的不同、掌握离散度交易、理解相关性如何与U22-U24的期权/波动率工具箱相互作用，并能通过U26/U28风险框架为相关性观点定规模而不陷入分散化幻觉。

- Understand correlation as a *tradable quantity* — not just a statistical input but an asset class in its own right once options exist
【译】理解相关性作为一种可交易的量——一旦期权存在，它不再只是统计输入，而是一个独立的资产类别
- Distinguish correlation of *returns* from correlation of *defaults* and from *volatility co-movement* — three different things often conflated
【译】区分收益相关性、违约相关性与波动率共振——三者常被混淆，实则完全不同
- Master dispersion trading: buying/selling implied correlation versus realized correlation across a basket (index option vs. constituents)
【译】掌握离散度交易：在一篮子成分（指数期权 vs 成分股期权）之间买卖隐含相关性对已实现相关性
- Understand how correlation interacts with the U22–U24 options/vol toolkit (swaption skew, correlation in swaption surfaces)
【译】理解相关性如何与U22-U24的期权/波动率工具箱相互作用（swaption偏度、swaption曲面中的相关性）
- Size the correlation view through the U26/U28 factor and risk framework without falling into "diversification illusion" (U28) the moment correlations spike
【译】通过U26/U28的因子与风险框架为相关性观点定规模，避免在相关性飙升时陷入"分散化幻觉"（U28）

---

## ② Core Textbook Conclusions

【Core Textbook Conclusion】Correlation is the bridge between "I think markets go up or down" and "I think markets move together or apart" — and once options exist, that bridge is tradable: implied correlation becomes a priced quantity that can be bought or sold against realized correlation.

【译】相关性是"我认为市场会涨或跌"与"我认为市场是共振还是分化"之间的桥梁——一旦期权存在，这座桥梁就变得可交易：隐含相关性成为一个可以对已实现相关性买卖的定价量。

- **Correlation becomes tradable through options on the whole vs. its parts.** An index/ETF option embeds an *implied* correlation among its constituents; options on the constituents embed each one's own vol. Dispersion trading monetizes the gap: if you believe *realized* correlation will be higher than the *implied* level the index option prices, you buy the index option (long implied correlation) and sell the constituents; if lower, you take the reverse. The profit comes from the correlation gap, not from direction.
【译】相关性通过"整体 vs 部分"的期权变得可交易：指数/ETF期权隐含着其成分股之间的隐含相关性；成分股期权则各自隐含自身的波动率。离散度交易正是将这一差距变现：若你相信已实现相关性将高于指数期权定价的隐含水平，就买入指数期权（做多隐含相关性）、卖出成分股期权；若相信更低则反向操作。利润来自相关性缺口，而非方向。
- **Correlation is regime-dependent and mean-reverting only weakly.** In calm markets correlation between assets drifts low; in stress it spikes toward 1 (the U28 "diversification illusion"). This asymmetry means short-correlation positions have embedded short-tail risk — they make small steady money in normal times and lose disproportionately in crashes. The discipline is to size positions acknowledging they are, at the tail, short a crash.
【译】相关性依赖具体机制，且均值回归能力较弱：平静市场中资产间相关性会走低；压力时期则飙升至接近1（U28的"分散化幻觉"）。这种不对称性意味着做空相关性的头寸内嵌了尾部空头风险——正常时期小幅稳定获利，崩盘时不成比例地亏损。纪律在于设定仓位规模时要承认，从尾部风险角度看，这类头寸本质上是在做空一场崩盘。
- **Default correlation is a different beast.** In credit, correlation of *defaults* (not returns) drives structured-product tranche pricing: what determines whether losses cluster is the joint default distribution, captured through copulas rather than linear correlations. Conflating return-correlation with default-correlation is a classic source of mispricing in structured credit.
【译】违约相关性是完全不同的东西：在信用领域，违约相关性（而非收益相关性）驱动结构化产品分层定价：决定损失是否会集中出现的是联合违约分布，需要用copula而非线性相关性来刻画。把收益相关性与违约相关性混为一谈，是结构化信用产品错误定价的经典来源。
- **Correlation is not the same as volatility co-movement.** Two assets can be lowly correlated in returns yet have highly correlated *volatilities* — a subtlety that matters for dispersion strategies relying on vol, because it changes the hedge that actually reduces risk.
【译】相关性不等于波动率共振：两个资产的收益可能相关性很低，但波动率却高度相关——这一微妙区别对依赖波动率的离散度策略至关重要，因为它会改变真正能降低风险的对冲方式。

---

## ③ Formula Reference

**Implied correlation recovered from index and constituent vols (the variance-basket identity)**
$$
\sigma_{I}^{2}\;=\;\sum_{i}w_{i}^{2}\sigma_{i}^{2}+2\sum_{i<j}w_{i}w_{j}\rho_{ij}\sigma_{i}\sigma_{j}
$$
Solving for a single-average implied correlation $\bar{\rho}$ when constituent vols known:
$$
\bar{\rho}\;=\;\frac{\sigma_{I}^{2}-\sum_{i}w_{i}^{2}\sigma_{i}^{2}}{2\sum_{i<j}w_{i}w_{j}\sigma_{i}\sigma_{j}}
$$
where $w_i$ are basket weights, $\sigma_i$ the constituent implied vols, $\sigma_I$ the index/ETF implied vol. The *gap* between $\bar{\rho}$ and realized correlation is the dispersion P&L.

【译】从指数与成分波动率反推隐含相关性（方差-篮子恒等式）：其中$w_i$为篮子权重，$\sigma_i$为各成分的隐含波动率，$\sigma_I$为指数/ETF的隐含波动率。$\bar{\rho}$与已实现相关性之间的差距，即离散度损益。

**Dispersion P&L (basket)**
$$
\text{P\&L}_{\text{dispersion}}\;\approx\;\underbrace{\text{long index option (implied corr)}}_{\text{pays if realized corr > implied}}\;+\;\underbrace{\text{short constituents (their own realized)}}_{\text{pays if realized < implied}}
$$

【译】离散度损益（篮子）：做多指数期权（隐含相关性）在已实现相关性高于隐含值时获利；做空各成分期权在已实现相关性低于隐含值时获利。

**Default correlation via a Gaussian copula (stylized)**
$$
\rho^{default}\;=\;\text{parameter tying marginal survival prob. into a joint normal copula to price the joint default}
$$
The same idea that made CDO/tranche valuations depend on a correlation parameter — recoverable from market tranche spreads.

【译】通过高斯copula刻画的违约相关性（简化示例）：与CDO/分层产品估值依赖某个相关性参数的思路相同——该参数可从市场分层利差中反推。

---

## ④ Extended Content

【Extended Content】
【译】拓展补充内容。

- **Forward correlation and vol-of-vol.** Dispersion books can take views on *forward* correlation (where implied correlation will sit in the future), which is optionable through combinations — this adds a third tradable dimension (level, correlation, corr-term-structure) beyond direction-only books.
【译】远期相关性与波动率的波动率：离散度组合可以对远期相关性（隐含相关性未来将处于什么水平）表达观点，这可以通过组合式期权来实现——这为纯方向性组合增加了第三个可交易维度（水平、相关性、相关性期限结构）。
- **Correlation risk in rate markets: swaption surfaces.** In the rates complex, correlation appears in *how jointly* different tenors' swaption vols move — the swaption "correlation surface" links the vol of a mid-curve option to the vols of its two underlying tenors. Buying/selling a mid-curve swaption versus its legs expresses a tenor-correlation view (paraclosely to index-vs-constituent dispersion in equities).
【译】利率市场中的相关性风险：swaption曲面：在利率领域，相关性体现在不同期限的swaption波动率如何联动——swaption"相关性曲面"把一个mid-curve期权的波动率与其两个标的期限的波动率联系起来。买卖mid-curve swaption相对其两条腿的头寸，表达的正是一种期限相关性观点（与权益市场指数对成分股的离散度交易在逻辑上高度类似）。
- **The incentive to over-diversify runs against correlation reality.** Because correlations rise in stress, the naive "diversification arithmetic" of U28-style covariance VaR underprices crash risk exactly when it matters — a correlation-aware manager stress-tests the book at forced ρ→1 rather than assuming calm-market covariance.
【译】过度分散化的激励与相关性的现实相悖：由于压力时期相关性会上升，U28式协方差VaR那种朴素的"分散化算术"恰恰会在最关键的时刻低估崩盘风险——具有相关性意识的经理会以强制ρ→1做压力测试，而非假设平静市场的协方差会一直成立。

---

## ⑤ Market Practice Notes (Trading Desk / Portfolio Management View)

【Market Practice Note】
【译】市场实务注释。

- The most liquid "correlation" trades in rates are structural: long-end vs. belly dispersion, and mid-curve swaption versus leg-straddles. A good desk quotes these not as naked vol but as a *correlation differential* with a stated expected/realized comparison.
【译】利率市场中流动性最好的"相关性"交易是结构性的：长端对腰部离散度、mid-curve swaption对两腿跨式期权。优秀的交易台不会把它们简单报价为裸波动率，而是报价为一个明确对比预期/已实现水平的相关性差。
- Short-correlation positions are the textbook way desks slowly bleed in calm regimes — the carry is reliable, the crash risk is the tail. Every serious book sizes short-correlation (dispersion-short, or selling a straddle with implied corr high) with an explicit tail hedge or a "how long can I bleed" horizon.
【译】做空相关性头寸是交易台在平静时期缓慢失血的教科书式方式——carry可靠，崩盘风险在尾部。每一个认真的组合在配置空头相关性头寸（做空离散度，或在隐含相关性高时卖出跨式期权）时，都会明确设定尾部对冲或"能失血多久"的时间视野。
- Reporting: every dispersion position should log the *implied vs. realized* correlation spread it was put on, so that when P&L moves the desk can attribute it to "correlation re-rated" versus "the constituent vol moved." That decomposition is what converts a vol surprise into a teachable review.
【译】汇报：每一笔离散度头寸都应记录其建仓时的隐含vs已实现相关性利差，以便当损益变动时，交易台能将其归因于"相关性被重新定价"还是"成分波动率变动"。这一拆分正是把一次波动率意外转化为可复盘教训的关键。

---

## ⑥ China Market Comparison

This section covers three areas: the nascent but growing state of China's correlation/dispersion market, how the diversification illusion maps directly onto domestic multi-asset books, and the growing relevance of default correlation to China's structured credit.

【译】本节涵盖三方面：中国相关性/离散度市场尚处萌芽但正在成长、分散化幻觉如何直接适用于境内多资产组合，以及违约相关性对中国结构化信用产品日益凸显的重要性。

- **China's correlation/dispersion market is nascent but growing.** Liquid single-name and index options are still building out, so pure "index-vs-constituents dispersion" in the Western sense has limited depth; the *concept* maps, however, onto domestic cross-asset correlation trades (股债相关、rate vs. credit) that do trade, especially acknowledging that 股债相关性 itself has been unstable and even negative in some regimes.
【译】中国的相关性/离散度市场尚处萌芽但正在成长：流动性充足的个股与指数期权仍在建设中，因此西方意义上纯粹的"指数对成分股离散度"交易深度有限；但这一概念可以映射到确实在交易的境内跨资产相关性交易上（股债相关、利率对信用），尤其要认识到股债相关性本身并不稳定，某些时期甚至为负。
- **The "diversification illusion" maps directly.** Domestic portfolios have at times believed equity and bond exposure to be diversifying, only to see correlations spike (or turn) in stress windows — the U28/U33 warning that "correlations are regime-dependent and jump toward 1" is precisely the risk a China multi-asset book must manage as markets mature.
【译】"分散化幻觉"直接适用：境内组合有时认为股票与债券敞口能够互相分散，却在压力窗口期看到相关性飙升（或反转）——U28/U33"相关性依赖机制、会跳升至1"的警示，正是中国多资产组合随市场成熟而必须管理的风险。
- **Default correlation is increasingly relevant to China's structured credit.** As China's ABS/CLO-type markets deepen, pricing joint-default risk (via copula-style correlation) is becoming a real analytical need — the lesson that "return-correlation ≠ default-correlation" is directly applicable and likely *under-priced* relative to more developed markets.
【译】违约相关性对中国结构化信用产品的重要性日益凸显：随着中国ABS/CLO类市场深化，通过copula式相关性为联合违约风险定价正成为真实的分析需求——"收益相关性≠违约相关性"这一教训直接适用，且相对更成熟市场很可能被低估定价。

---

## ⑦ Key Distinctions

| Concept pair | Key distinction |
|---|---|
| Return correlation vs. default correlation | return correlation describes co-movement of *prices/returns*; default correlation describes co-movement of *default events* (drives structured tranche pricing). They need different models (covariance vs. copula) |
| Return correlation vs. volatility co-movement | two assets can have low return correlation yet highly correlated *vols*; dispersion and hedge decisions must distinguish them |
| Implied correlation vs. realized correlation | implied is what an index/ETF option *prices* (backed out from the identity); realized is what actually happens. The *gap* is the dispersion P&L |
| Long-correlation vs. short-correlation positioning | long-correlation buys insurance-like convexity but pays carry; short-correlation earns steady carry but bleeds—and can lose disproportionately—in crashes. Both are bets on where realized corr sits relative to implied |

---

## ⑧ Discussion Questions / Practice Problems

1. Given an index option with implied vol 18%, and two equally-weighted constituents with implied vols 20% each, back out the implied pairwise correlation ($\rho=1$ at 20% equal // solve for the implied $\bar{\rho}$). What does a $\bar{\rho}$ below zero even mean, and when could it occur?
2. If you believe realized correlation will be *lower* than implied, do you buy or sell the index option, and do you buy or sell the constituents? Sketch the payoff logic in one sentence each.
3. Using the U28 warning, explain why a "diversified" portfolio computed at calm-market covariance is exactly the portfolio that underperforms in stress. What stress test would a correlation-aware manager run?
4. In a rates context, how does a mid-curve swaption versus its two underlying tenor-leg options express a *correlation* view rather than a direction view? When would you pay fixed on the mid-curve leg to express higher tenor correlation?

---

## ⑨ Unit Summary

This unit added correlation as a tradable second dimension to the M9 strategy toolbox. Direction trades (U30-U32) bet on *where* rates go; correlation trades bet on *whether markets move together or apart*. The variance-basket identity connects implied constituent vols, weights, and index vol to an implied correlation, and the gap between implied and realized correlation is the dispersion P&L. The three distinctions — return vs. default correlation, return correlation vs. vol co-movement, implied vs. realized — keep the framework honest, while the U28 "correlations jump to 1 in stress" warning bounds the tail risk of short-correlation books. With direction, relative value, and correlation all in hand, the trading-strategy module is complete.

【译】本单元把相关性作为可交易的第二维度加入了M9的策略工具箱。方向性交易（U30-U32）押注利率*走向何方*；相关性交易押注*市场是共振还是分化*。方差-篮子恒等式把隐含成分波动率、权重与指数波动率联系为一个隐含相关性，隐含相关性与已实现相关性之间的差距即离散度损益。三组区分——收益相关性 vs 违约相关性、收益相关性 vs 波动率共振、隐含 vs 已实现——让这套框架保持严谨，而U28"压力期相关性跃升至1"的警示则界定了做空相关性组合的尾部风险。至此，方向性、相对价值与相关性三者齐备，交易策略模块宣告完成。

---

## ⑩ Next Unit Preview

M10 (U34) now pulls the whole handbook together: a comprehensive review and systematic connection of every module — from the duration and carry toolkit (M1), through the curve structure and term-structure theories (M4), the options/vol machinery (M7), risk and hedging (M8), and the strategy layer (M9) — followed by the master term glossary (U35). This is the final consolidation pass before you apply the entire framework to real markets.

【译】M10（U34）现在把全书汇聚在一起：对每个模块做一次全面回顾与系统性串联——从久期与carry工具箱（M1），到曲线结构与期限结构理论（M4），再到期权/波动率机制（M7）、风险与对冲（M8）、策略层（M9）——随后是术语总表（U35）。这是在你把整套框架应用于真实市场之前的最后一次整合。
