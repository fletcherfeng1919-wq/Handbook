# U32. Macro & Cross-Asset Relative Value

**Module**：M9 Comprehensive Trading Strategies ｜ **Est. Time**：50 min ｜ **Source**：Jha Ch.9-10 (excerpts: macro trading) + Fabozzi Ch.49 (excerpts: asset allocation & cross-market) + BofA RV frameworks (synthesized)

---

## ① Prerequisites & Learning Objectives

After this unit, you should understand how relative value extends from a single curve to a cross-asset, cross-market comparison, be able to decompose a relative-value idea into its component risk factors, understand the macro map linking inflation/growth/policy/term premium to curve level and slope, apply the U26/U28 risk toolbox to size a cross-asset book, and compare how the U.S., EU, and China express the same macro story.

【译】学完本单元，你应理解相对价值如何从单一曲线交易延伸为跨资产、跨市场比较、能把一个相对价值想法拆解为其构成风险因子、理解通胀+增长+政策+期限溢价共同决定曲线水平与斜率的宏观地图、运用U26/U28风险工具箱来度量跨资产组合规模，并比较美国、欧洲与中国如何表达同一宏观叙事。

- Understand how "relative value" extends from a single-curve trade (U30) to a cross-asset, cross-market comparison
【译】理解"相对价值"如何从单一曲线交易(U30)延伸为跨资产、跨市场比较
- Be able to break a relative-value idea into its component risk factors (rate, term premium, credit, FX, inflation) and identify which one the trade is actually expressing
【译】能把一个相对价值想法拆解为其构成风险因子（利率、期限溢价、信用、汇率、通胀），识别该交易实际表达的是哪一个
- Understand the "macro map": how inflation + growth + policy + term premium jointly determine the level and slope of curves across markets
【译】理解"宏观地图"：通胀+增长+政策+期限溢价如何共同决定各市场曲线的水平与斜率
- Apply the U26/U28 risk toolbox (factor decomposition, VaR/ES) to size and manage a cross-asset book
【译】运用U26/U28风险工具箱（因子分解、VaR/ES）来度量与管理跨资产组合规模
- Compare how U.S., EU, and Chinese rate markets express the same macro story, and where cross-border convergence works
【译】比较美国、欧洲与中国利率市场如何表达同一宏观叙事，理解跨境收敛在哪些地方有效

---

## ② Core Textbook Conclusions

【Core Textbook Conclusion】Relative value is not a single formula but a discipline: before you can say one asset is "cheap" you must first decide *relative to what*, *along which factor*, and *after which adjustment to risk* — and it is in those three decisions, not in the cheapness number, that most of the alpha lives.

【译】相对价值不是一个单一公式，而是一种纪律：在你能说某资产"便宜"之前，必须先确定相对于什么、沿哪个因子、经过怎样的风险调整——alpha的大部分（而非便宜数字本身）恰恰藏在这三个决策里。

- **Relative to what — the benchmark question.** A cross-asset RV trade always embeds a choice of numeraire: a 10y UST "cheap" relative to EGBs, or to TIPS, or to swap, or to cash, means different trades. Jha stresses the discipline of making the benchmark explicit, because every implicit benchmark smuggles in a hidden view (of credit, of inflation, of currency).
【译】相对于什么——基准的选择：跨资产相对价值交易总是隐含着计价基准(numeraire)的选择：10年期美债相对EGB"便宜"，还是相对TIPS、相对互换、相对现金"便宜"，指向的是不同的交易。Jha强调必须把基准明确化的纪律，因为每一个隐含的基准都夹带着一个隐藏观点（关于信用、通胀或汇率）。
- **Along which factor — the decomposition.** The cleanest way to build a cross-asset trade is to start from the desired *exposure* and assemble the cheapest basket that delivers it: e.g., to be long duration without currency risk, the choice between buying UST, EU Gilt-level EGBs, or a swap/forward all express "duration" but differ in term premium, credit, and liquidity. The trade is only "relative value" if the residual (the part not explained by the factor you wanted) is what you are capturing.
【译】沿哪个因子——分解：构建跨资产交易最干净的方式是从想要的敞口出发、组装出实现该敞口最便宜的组合：例如若想做多久期而不承担汇率风险，买美债、买欧洲国债(EGB)、或用互换/远期都能表达"久期"，但在期限溢价、信用与流动性上各不相同。只有当残差（未被你想要的因子解释的部分）才是你真正捕获的东西时，这笔交易才算是"相对价值"。
- **Cross-market convergence trades.** When two markets share a macro driver (e.g., global growth and common inflation), the *spread* between their curves can drift from fair value; an RV trade bets on mean-reversion of that spread (e.g., U.S.–Germany 10y spread, or U.S.–UK), disciplined by a fair-value model that controls for the different term premia and policy anchors. This is where the macro map meets the single-curve framework of U30.
【译】跨市场收敛交易：当两个市场共享同一宏观驱动因素（如全球增长与共同通胀）时，两条曲线之间的利差可能偏离公允价值；相对价值交易押注该利差向均值回归（如美德10年利差、或美英利差），并以一个能控制不同期限溢价与政策锚差异的公允价值模型作为纪律约束。这正是宏观地图与U30单一曲线框架相交汇之处。
- **Term premium is the one factor most traders misload.** Two same-maturity curves can have identical expected policy paths yet trade apart purely because of *term premium* (duration supply, pension demand, term-risk aversion — see U11/U12). Misreading a term-premium gap as a policy view is the most common way a cross-market RV trade loses.
【译】期限溢价是交易员最常误判的因子：两条到期日相同的曲线可能有完全相同的预期政策路径，却仅因期限溢价（久期供给、养老金需求、期限风险厌恶——见U11/U12）而走势分化。把期限溢价的差异误读为政策观点，是跨市场相对价值交易最常见的亏损方式。

---

## ③ Formula Reference

**Cross-market spread decomposition**
$$
y^{A}_{t}-y^{B}_{t}\;=\;(E[\tilde{r}^{A}]-E[\tilde{r}^{B}])\;+\;(\text{TP}^{A}-\text{TP}^{B})\;+\;(\text{credit/liquidity}^{A}-\text{credit/liquidity}^{B})
$$

【译】跨市场利差分解公式。

| Variable | Meaning |
|---|---|
| $y^{A}_{t}-y^{B}_{t}$ | the observed cross-market yield spread at maturity $t$ |
| $E[\tilde{r}^{A}]-E[\tilde{r}^{B}]$ | the expected-average short-rate differential over the horizon |
| $\text{TP}^{A}-\text{TP}^{B}$ | the term-premium differential |
| credit/liquidity terms | residual sovereign-credit and market-liquidity differences |

The RV signal is the *residual* after modeling/removing the first two (macro-convergent) terms — it isolates what is genuinely mispriced rather than what the macro says should be there.

【译】RV信号是在建模/剔除前两项（宏观趋同项）之后的残差——它分离出的是真正被错误定价的部分，而非宏观逻辑本应导致的部分。

**Cross-asset "express a factor" construction**
$$
\text{Exposure}_{\text{wanted}}\;=\;w_{1}\cdot\text{Asset}_{1}+w_{2}\cdot\text{Asset}_{2}+\dots
$$
where the weights $w_i$ are chosen so the basket's *covariance with the target factor* equals the desired bet while its exposure to other factors is minimized (a regression-type loading, echoing U1). The RV profit is the part of the basket's performance not attributable to the target factor.

【译】跨资产"表达单一因子"的构建方式：权重$w_i$的选取使篮子对目标因子的协方差等于所需押注，同时最小化对其他因子的暴露（一种回归式加权，呼应U1）。RV利润即篮子表现中不能归因于目标因子的那部分。

**Carry and roll across markets (extending U30 to FX-adjusted terms)**
$$
\text{Cross-market carry}_{\text{USD~vs~EUR}}\;=\;\underbrace{(y_{US}-y_{EU})}_{\text{rate differential}}\;-\;\underbrace{E[\Delta FX]}_{\approx\,rt{,}~uncovered}}
$$
A U.S.-EUR tenor carry trade earns the rate differential but must be compensated for expected currency depreciation — which is why cross-currency trades are inseparable from an FX view.

【译】跨市场carry与rolldown（把U30扩展到经汇率调整的语境）：一笔美元-欧元期限carry交易赚取利率差，但必须为预期货币贬值获得补偿——这正是为何跨币种交易与汇率观点密不可分。

---

## ④ Extended Content

【Extended Content】
【译】拓展补充内容。

- **The "great duration" demand shift.** Pension and sovereign-wealth demand for long-end duration has, in some regimes, compressed term premia and steepened the cross-market "convexity" of certain curves — an RV manager must decide whether an observed U.S.–EU spread gap reflects a *structural* demand shift (persistent) or a *cyclical* deviation (mean-reverting). Getting that diagnosis right is what separates a one-off RV trade from a persistent carry book.
【译】"大久期"需求转移：养老金与主权财富基金对长端久期的需求，在某些机制下压低了期限溢价、使部分曲线的跨市场"凸性"更陡——RV经理必须判断观察到的美欧利差缺口，反映的是结构性需求转移（持续性的），还是周期性偏离（会均值回归）。诊断正确与否，正是区分一次性RV交易与持续性carry组合的关键。
- **FX as the sixth factor most often folded into rates.** Every cross-currency rates trade embeds an FX exposure; the hidden-FX view is a frequent source of "RV drawdowns that shouldn't have happened." Professional books hedge the FX leg (or deliberately keep it) and report the split as part of their risk decomposition — the discipline is to *name* the FX bet even when not taking it.
【译】汇率是最常被并入利率交易的"第六因子"：每一笔跨币种利率交易都隐含汇率敞口；隐藏的汇率观点常是"本不该发生的RV回撤"的来源。专业组合会对冲汇率端（或有意保留），并把这一拆分作为风险分解的一部分汇报——纪律在于即便不承担汇率押注，也要明确点名它。
- **Convergence is a regime-dependent claim.** Spreads like U.S.–Germany converge toward fair value in some periods and diverge structurally (different policy stances, different supply) in others. A pure "long-short both curves" RV without a regime filter has a weak base rate — the best RV books pair the spread signal with a regime/trend filter on the macro driver.
【译】收敛是一个依赖具体机制的判断：美德利差这类利差在某些时期向公允价值收敛，在另一些时期则因政策立场不同、供给不同而结构性发散。没有机制过滤器、单纯"两条曲线做多做空"的RV交易胜率不高——最好的RV组合会把利差信号与宏观驱动因素的机制/趋势过滤器结合使用。

---

## ⑤ Market Practice Notes (Trading Desk / Portfolio Management View)

【Market Practice Note】
【译】市场实务注释。

- On the desk, "relative value" is a shorthand for "I can explain the cheapness with a model but not with the obvious macro" — the pitch always names the benchmark, the factor, and the risk adjustment, because that is what distinguishes a trade from a hunch.
【译】在交易台，"相对价值"是"我能用模型解释这一便宜、而非用显而易见的宏观逻辑解释"的简称——提案总要点名基准、因子与风险调整，因为这正是区分一笔交易与一个直觉的关键。
- Cross-market books are sized off the *residual* risk (the factor you don't want), not the headline spread: if your U.S.–EU trade carries unwanted EU duration risk, your hedge notional is set by the EU duration beta, not by the spread notional — a direct reuse of U26/U27 hedge-ratio math.
【译】跨市场组合的规模是按残余风险（你不想要的那个因子）而非表面利差来确定的：若你的美欧交易带有不想要的欧洲久期风险，对冲名义本金应由欧洲久期beta决定，而非利差名义本金——这是U26/U27对冲比例数学的直接复用。
- Reporting discipline: a good RV book tags every position with (benchmark, factor, risk-adjusted residual). When the trade works, the residual explains itself; when it breaks, the same tag tells you whether the macro view was wrong or the factor misjudged.
【译】汇报纪律：一个好的RV组合会给每个头寸标注（基准、因子、风险调整后残差）三项标签。交易奏效时，残差本身就是解释；交易失效时，同样的标签能告诉你究竟是宏观观点错了，还是因子判断错了。

---

## ⑥ China Market Comparison

This section covers three areas: how cross-asset RV is rich domestically even though it rarely crosses borders, the policy-bank-vs-sovereign spread as China's closest analogue to a cross-market spread, and how the macro map transplants with a different, more dispersed policy anchor.

【译】本节涵盖三方面：跨资产RV在境内虽鲜少跨境却依然丰富、国开-国债利差作为跨市场利差在中国最接近的对应，以及宏观地图如何在更分散的政策锚下套用。

- **Cross-market RV in China rarely crosses borders, but "cross-asset RV" is rich domestically.** Domestic desks run RV across the benchmark complex — 国债 vs 国开债 vs 地方债 vs 信用债 vs 存单 — each pair carrying its own credit/liquidity premium and a "spread-to-benchmark" framework identical in spirit to the cross-market decomposition in ③. Because foreign-currency balance-sheet access is limited, the FX-adjusted cross-currency term is largely absent from domestic RV, replaced by a rich *domestic* spread menu.
【译】境内跨市场RV鲜少跨境，但"跨资产RV"在境内依然丰富：境内交易台在整个基准品种谱系——国债 vs 国开债 vs 地方债 vs 信用债 vs 存单——之间做RV，每一对都带有各自的信用/流动性溢价，"相对基准利差"框架与③中的跨市场分解在精神上完全一致。由于外币资产负债表准入有限，境内RV中基本不存在经汇率调整的跨币种项，取而代之的是丰富的境内利差菜单。
- **Policy-bank vs. sovereign spread plays the "cross-market" role.** The 国开 vs 国债 spread (and its tax/liquidity components) is China's closest analogue to the U.S.–EU sovereign spread: it is tradeable, mean-reverting, and driven by supply/regulatory/tax factors rather than a policy-rate differential — a good domestic illustration of the "residual after policy view" discipline.
【译】政策性金融债对主权利差扮演着"跨市场"的角色：国开对国债利差（及其税收/流动性构成）是中国最接近美欧主权利差的对应品种：可交易、会均值回归，由供给/监管/税收因素而非政策利率差驱动——是"剔除政策观点后的残差"这一纪律的良好境内例证。
- **The macro map transplants with a different policy anchor.** U.S. RV decomposes spreads against a single Fed anchor; China's is anchored on a more dispersed PBoC-operations anchor (U10;) and a larger fiscal/credit-impulse weighting, so the "expected-policy-path differential" term carries more growth/credit signal and less pure-inflation signal than in the U.S.
【译】宏观地图在不同的政策锚下移植：美国的RV把利差相对单一的Fed锚做分解；中国则锚定在更分散的央行操作锚上（见U10），且财政/信用脉冲的权重更大，因此"预期政策路径差"这一项承载的增长/信用信号更多、纯通胀信号相对更少，与美国不同。

---

## ⑦ Key Distinctions

| Concept pair | Key distinction |
|---|---|
| Single-curve RV vs. cross-asset RV | single-curve RV (U30) compares tenors/points within one curve; cross-asset RV compares across curves or assets, adding benchmark, credit, currency and term-premium dimensions |
| Level vs. term-premium explanation | two same-maturity curves can differ due to expected-policy-path or term-premium; only the former reflects a policy view, and mixing them up mis-loads the trade |
| Rate differential vs. carry trade | the differential is an exposure; the carry trade is the financed position that earns that differential — carry must be adjusted for expected FX move in cross-currency form |
| Residual (RV signal) vs. headline spread | the headline spread mixes policy, term-premium, credit, liquidity; the RV signal is the residual after removing the modeled/macro terms — only the residual is the alpha |

---

## ⑧ Discussion Questions / Practice Problems

1. A 10y U.S.–Germany spread is unwinding. Without any other information, list three "factors" that could explain the move (expected policy differential, term-premium differential, credit/liquidity differential) and describe a test that would help you tell which one is actually driving it.
2. You want to be long global duration but not carry FX risk. Compare buying U.S. Treasuries versus buying EU EGBs and hedging the EUR/USD leg: what residual risks remain after the FX hedge, and which one is now your "real" position?
3. Use the cross-market carry formula to explain why a U.S.–EU carry trade can lose money even if the yield differential is large — what does the FX expected-move term do, and when does it dominate?
4. In China, is 国开债vs国债 spread a "policy view" or a "credit/liquidity view" trade? Under what conditions would it behave like a policy-expectation spread and under what conditions like a credit/liquidity spread?

---

## ⑨ Unit Summary

This unit generalized relative value from a single curve to a cross-asset, cross-market discipline. The core transferable habit is the three-question frame — *relative to what, along which factor, after which risk adjustment* — because most of the alpha (and most of the drawdowns) live in the answers, not in the cheapness number. The cross-market spread decomposition (policy-path + term-premium + credit/liquidity + residual) and the cross-currency carry formula are the two workhorse tools. Managing the *residual* risk, not the headline, is the same hedge-ratio discipline established in U26/U27. This positions the desk to layer in volatility and correlation views — the subject of the next unit.

【译】本单元把相对价值从单一曲线推广为跨资产、跨市场的纪律。最核心、最具迁移价值的习惯是三问框架——相对于什么、沿哪个因子、经过怎样的风险调整——因为大部分alpha（也是大部分回撤）都藏在这些答案里，而非便宜数字本身。跨市场利差分解（政策路径+期限溢价+信用/流动性+残差）与跨币种carry公式是两个主力工具。管理残差风险而非表面利差，与U26/U27确立的对冲比例纪律完全一致。这为交易台叠加波动率与相关性观点铺平了道路——这正是下一单元的主题。

---

## ⑩ Next Unit Preview

U33 completes M9 by adding the *second* dimension a cross-asset book must manage: correlation and dispersion. Where U30-U32 trade *direction* and *relative value* in the level/slope of rates, U33 trades the *breadth and co-movement* of outcomes — dispersion trades, correlation as an asset class, and the options/volatility toolkit (with U22-U24) that lets a portfolio monetize a view on whether markets move together or apart. This closes the loop from single-curve carry, through cross-market RV, to the full two-dimensional risk surface.

【译】U33将为M9补上跨资产组合必须管理的第二个维度：相关性与离散度。U30-U32交易的是利率水平/斜率的方向与相对价值，U33交易的则是结果的广度与共同运动——离散度交易、作为独立资产类别的相关性，以及（结合U22-U24）能让组合把"市场是共振还是分化"这一观点变现的期权/波动率工具箱。这就把单一曲线carry、跨市场RV，一路闭合到完整的二维风险曲面。
