# U30. Carry Trades and Relative Value Trades

**Module**：M9 Comprehensive Trading Strategies ｜ **Est. Time**：60 min ｜ **Source**：Jha Ch.7 *Carry and Relative Value Trades*

---

## ① Prerequisites & Learning Objectives

After this unit, you should understand the P/L decomposition framework for carry trades and the carry-to-risk ratio, be able to work through a weighted-curve carry trade example, understand how crowded trades form using the 2009 2-year Treasury case, understand carry-efficient trade construction, master the mean-reversion premise behind relative value trades with a full regression-weighted butterfly example, understand why relative value breaks down during regime change using the 2007 failure case, and be familiar with duration-curve fitting and the STRIPS/coupon-switch specialty trades.

【译】学完本单元，你应理解carry交易的损益分解框架与carry-to-risk比率、能完成一笔加权曲线carry交易的完整算例、通过2009年2年期国债案例理解拥挤交易如何形成、理解carry-efficient交易的构建逻辑、掌握相对价值交易背后的均值回归前提并完成一笔回归加权2s5s10s蝶式交易的完整算例、通过2007年蝶式交易失败案例理解相对价值为何在市场机制转变期失效，并熟悉久期曲线拟合方法论以及STRIPS对比现券、coupon switch两类专项相对价值交易。

- Understand the P/L decomposition framework for carry trades, and master the calculation and application of the carry-to-risk ratio
【译】理解carry交易的损益分解框架，掌握carry-to-risk比率的计算与应用
- Be able to independently work through a complete worked example of a weighted-curve carry trade
【译】能独立完成一笔加权曲线carry交易的完整算例
- Understand how crowded trades form, and be able to recount the real-world 2009 2-year Treasury carry-trade collapse
【译】理解拥挤交易如何形成，能复述2009年2年期国债carry交易崩盘的真实案例
- Understand the construction logic behind carry-efficient trades
【译】理解carry-efficient交易的构建逻辑
- Master the mean-reversion premise behind relative value trades, and be able to independently work through a complete regression-weighted 2s5s10s butterfly trade
【译】掌握相对价值交易背后的均值回归前提，能独立完成一笔回归加权2s5s10s蝶式交易的完整算例
- Understand why relative value trades break down during periods of market-regime change, and be able to recount the 2007 butterfly-trade failure case
【译】理解相对价值交易为何在市场机制转变期失效，能复述2007年蝶式交易失败案例
- Be familiar with Treasury duration-curve fitting methodology and two specialized relative value trades: STRIPS vs. cash bonds, and the coupon switch
【译】熟悉国债久期曲线拟合方法论，以及两类专项相对价值交易：STRIPS对比现券、coupon switch

---

## ② Core Textbook Conclusions

【Core Textbook Conclusion】
【译】原文核心结论

**The P/L decomposition of a carry trade**: any asset's P/L can be decomposed into two parts — "carry" (the income earned from holding the position) plus "mark-to-market P/L" (the change in price). A carry trade's core objective is to maximize the first term (carry) while keeping the second term's volatility as low as possible — which means carry trades work best when rates are "anchored" by the central bank (e.g., held at low levels for an extended period) or when market volatility is generally low, since in that environment MTM P/L swings are unlikely to erode the steady carry income. The key metric for gauging a carry trade's attractiveness is the **carry-to-risk ratio** (carry + rolldown divided by the volatility of yield changes) — the higher this ratio, the more attractive the trade's risk-adjusted return. For a futures/forward-starting trade there's no carry in the true cash-flow sense, so "carry" there is entirely equivalent to **rolldown** (the price/yield change that comes from an asset "aging" as it approaches maturity).
【译】Carry交易的P/L分解：任何资产的P/L可分解为"持有收益(carry)＋盯市价格变动(MTM P/L)"两部分。Carry交易的核心目标是最大化第一项（持有收益），并尽量压低第二项的波动——这意味着carry交易在利率被央行"锚定"（如长期维持在低位）或市场波动率较低的环境中最为有效，因为此时MTM P/L的波动不太可能侵蚀稳定的持有收益。衡量carry交易吸引力的核心指标是carry-to-risk比率（carry+rolldown除以收益率变动的波动率），该比率越高，交易的风险调整后收益越有吸引力。对于期货/远期起息交易，并无真实现金流意义上的carry，此时"carry"完全等同于rolldown（资产随到期日临近而"老化"带来的价格/收益率变化）。

**Case study: the Eurodollar carry table and the 2-year Treasury carry trade (the book's own figures)** — see ③ for the full detail. The trade of buying 2-year Treasuries in late 2009 carried roughly 20bp of 3-month carry + rolldown (80bp annualized) against a daily volatility of 5.3bp (84bp annualized), making it one of the market's widely recognized "best carry trades" of that period.
【译】案例：Eurodollar Carry表与2年期国债carry交易（书中原始数值）——见③详细展开。2009年后期买入2年期国债的carry交易，3个月carry+rolldown约20bp（年化80bp），日度波动率5.3bp（年化84bp），是当时市场公认的"最佳carry交易"之一。

**Weighted curve carry trades**: an outright carry trade's MTM volatility can be quite significant; constructing a curve or butterfly combination (achievable across the Eurodollar, Treasury, or swaps markets alike) can retain most of the carry while significantly lowering volatility, thereby raising the carry-to-risk ratio. See ③ for the case study.
【译】加权曲线Carry交易：outright carry交易的MTM波动可能相当可观，通过构造曲线或蝶式组合（在Eurodollar、国债、互换市场间均可操作），可以在保留大部分carry的同时显著压低波动率，从而提升carry-to-risk比率。案例见③。

**Crowded trades and the carry-trade trap**: a carry trade that looks attractive in a low-volatility environment draws in more and more investors following the same positioning; as the "carry-trade consensus" keeps building, even a mild negative catalyst (surprise news, forced unwinds by hedgers, etc.) can trigger a rush of investors trying to exit all at once, inflicting sharp MTM losses on what was previously a smooth-running carry trade within a short span of time — a self-reinforcing "stampede" cycle. Volatility therefore spikes sharply during the exit phase, in stark contrast to the low-volatility, high-carry-to-risk-ratio appearance the trade had when it was first put on.
【译】拥挤交易与carry交易的陷阱：低波动环境下有吸引力的carry交易会吸引越来越多投资者跟随建仓，随着"carry交易共识"持续累积，一旦出现哪怕轻微的负面催化剂（意外新闻、被迫平仓的对冲盘等），大量投资者会同时争相退出，导致原本平稳的carry交易在短时间内遭受剧烈的MTM亏损，形成自我强化的"踩踏"循环，波动率因此在退出阶段急剧攀升，与交易建仓初期低波动、高carry-to-risk比率的表象形成鲜明反差。

**The 2009 2-year Treasury carry-trade collapse (the book's own data)**: in January 2009 the Fed cut its policy rate to near zero and signaled it would stay there for an extended period, and the market promptly piled into the carry trade of "buy 2-year Treasuries, fund at close to zero." From February to May, speculative net-long positioning in 2-year Treasury futures climbed steadily (the book's Figure 7.2), and as long as 2-year yields stayed range-bound during that stretch, the carry trade kept generating profits. From late May into early June, as economic data turned marginally better and the market grew uneasy about the Fed's policy path — compounded by mortgage duration-extension risk that had built up under the prolonged low-rate environment — 2-year yields began rising and quickly broke out of their range: **during the stampede, yields briefly spiked to roughly 1.50%** (having traded near 1% for an extended period before that), forcing large numbers of carry trades to unwind; yields then fell back afterward as economic data softened again. This case is a textbook illustration of the warning that "historical volatility is a backward-looking measure, and a calm market can suddenly turn violent" — and it's also a reminder that once a trade becomes widely regarded as an "obvious" carry opportunity, that's often itself a sign that crowding has already grown severe.
【译】2009年2年期国债carry交易崩塌案例（书中原始数据）：2009年1月美联储将基准利率降至接近零并预期将维持较长时间，市场随即涌入"买2年期国债、以接近零成本融资"这一carry交易。2月至5月，2年期国债期货投机性净多头持仓持续攀升（书中Figure 7.2），期间只要2年期收益率维持区间震荡，carry交易持续获利。5月末至6月初，随着经济数据边际转好、市场对Fed政策路径产生疑虑，加上长期低利率环境下累积的按揭久期延展风险，2年期收益率开始上行并迅速突破区间——踩踏中收益率一度升至约1.50%（此前长期在1%附近震荡），大量carry交易被迫平仓，此后收益率又因经济数据重新转弱而回落。这一案例是"历史波动率是回顾性指标、平静市场可能骤然转为剧烈波动"这一警示的典型例证，也提醒交易者：一旦某笔交易被广泛视为"显而易见"的carry机会，往往意味着拥挤度已经很高。

**Two tells for tracking crowding**: ① positioning data (the CFTC's weekly Commitment of Traders report, published by U.S. futures exchanges, can be used to monitor rapid position build-up); ② cross-market correlation (if trades that were previously uncorrelated start showing unusually high correlation because the same pool of global capital is chasing carry across all of them — the book cites the 2009 AUD/JPY carry trade's co-movement with other seemingly unrelated markets as a possible signal of this pattern). Crowded trades also tend to show an **asymmetric response**: good news brings only a mild rally (since longs are already "full"), while bad news triggers a sharp sell-off (as investors rush for the exits) — this behavioral pattern is itself a supporting signal for gauging crowding.
【译】跟踪拥挤度的两个线索：①持仓数据（美国期货交易所每周公布CFTC持仓报告，可用于监测头寸的快速堆积）；②跨市场相关性（若原本不相关的交易开始因同一批全球资金追逐carry而表现出异常高的相关性——书中举例2009年澳元/日元carry交易与其他看似无关市场的联动，可能是同一批资金在全球范围寻找carry的信号）；此外，拥挤交易还常表现出不对称反应——利好消息只带来温和上涨（因为多头已经"满仓"），利空消息却引发剧烈下跌（因为投资者争相退出），这一行为模式本身也是判断拥挤度的辅助信号。

**Carry-efficient trades**: when the direct trade expressing a particular directional view carries significant negative carry (e.g., shorting 2-year Treasuries in 2009 to bet on rising rates, at a cost of roughly 20bp of negative carry per quarter), you can look for an alternative trade that's highly correlated with that view but carries smaller negative carry. See ③ for the case study (a weighted 2s/5s flattener that, relative to outright shorting 2-year Treasuries, takes on only 60% of the risk exposure and scales down the negative carry proportionally).
【译】Carry-Efficient交易：当某个方向性观点对应的直接交易存在显著负carry（如2009年做空2年期国债以博弈利率上行，每季度净亏约20bp的carry），可以寻找与该观点高度相关、但负carry更小的替代交易。案例见③（加权2s/5s平坦化交易，相对直接做空2年期国债，仅承担60%的风险敞口比例、按比例降低负carry）。

**The core premise of relative value trades**: relative value trades aim to capture a relationship between two or more market variables that has deviated from its historical mean, on the premise that this relationship behaves approximately like white noise fluctuating around a long-run mean rather than drifting persistently away from it. The key to judging attractiveness is **the size of the current deviation relative to that spread's own historical volatility** — a 30bp deviation isn't extreme if the spread's historical volatility runs as high as 100bp, but is highly significant if that historical volatility is only 5bp. If a structural change occurs in the underlying fundamentals (e.g., an issuer's credit rating gets downgraded), the original long-run mean itself may no longer be valid — this should be treated as an exit signal, not as "the more it deviates, the more attractive it becomes" license to add to the position.
【译】相对价值交易的核心前提：相对价值交易旨在捕捉两个或多个市场变量之间偏离历史均值的关系，前提假设该关系近似白噪声、围绕长期均值波动而非持续趋势性偏离。判断吸引力的关键是当前偏离幅度相对该利差自身历史波动率的比值——同样30bp的偏离，若利差历史波动率高达100bp则并不算极端，若历史波动率仅5bp则意义重大。若基本面发生结构性变化（如某发行体信用评级被下调），原有的长期均值本身可能失效，此时应视为退出信号而非"越偏离越有吸引力"的加仓信号。

**Building a complete 2s5s10s butterfly relative value trade (the book's own figures)** — see ③ for the full detail. A naive 50:50 equal-weighted butterfly implicitly assumes the two wings have equal volatility, an assumption that usually doesn't hold; the curve-and-level-neutral weights (0.60/0.48) obtained by using multiple regression to strip out the 5-year rate level and the 2s/10s curve factors are what actually construct a "pure" relationship reflecting the 5-year sector's relative performance against the two wings.
【译】2s5s10s蝶式相对价值交易的完整构建（书中原始数值）——见③详细展开。简单50:50等权重蝶式隐含地假设两翼波动率相等，这一假设通常不成立；用多元回归剥离5年期利率水平与2s/10s曲线因子后得到的曲线/水平中性权重（0.60/0.48）才是真正反映"5年期板块相对两翼的相对表现"这一纯粹关系的构造方式。

**The breakdown of relative value trades during regime shifts (the book's own data, the 2007 case)** — see ③ for the full detail. In the summer-to-autumn transition of 2007, as the credit crisis erupted and the Federal Reserve pivoted from steady rates to rapid easing, the "fair value" reversion relationship underlying the 2s5s10s weighted butterfly trade itself underwent a structural drift — a fixed-weight butterfly trade lost money on a persistent trending basis for months rather than mean-reverting. This is the single most important risk warning in relative-value methodology: **any relative value framework based on historical regression can break down during a policy regime shift, and the right response is to proactively step aside rather than mechanically apply fixed weights.**
【译】相对价值交易在机制转变期的失效（书中原始数据，2007年案例）——见③详细展开。2007年夏秋之交，随着信贷危机爆发、美联储从维持不变转向快速降息，2s5s10s加权蝶式交易的"公允价值"回归关系本身发生了结构性漂移，一笔固定权重的蝶式交易在数月内持续趋势性亏损而非均值回归——这是相对价值交易方法论中最重要的风险提示：任何基于历史回归的相对价值框架，在政策机制转变期都可能失效，此时应主动规避而非机械套用固定权重。

**Cash Treasury relative value — fitting the par-yield curve**: the cash Treasury market isn't a perfectly smooth curve; individual bonds deviate from the "fair" curve due to repo specialness, time since issuance, market liquidity preferences, and other factors. The standard method for constructing a **par-yield curve** (a fitted curve representing the theoretical par-bond yield) is: set a series of model zero-coupon rates, use them to back out a model price for each bond in the market, and iteratively minimize the sum of squared errors between model prices and actual market prices to solve for the model's zero-coupon curve. When fitting, hot-run new issues, TIPS, STRIPS, and other securities with distinctive trading patterns are typically excluded, to avoid distorting the fit. Each bond's **yield residual** (actual yield minus the model's fair yield) needs to be judged against that bond's own historical residual series, rather than compared directly against other bonds' residuals — because some securities (such as hot-run new issues, on account of their high liquidity) deviate from the fair curve **systematically** and persistently, and that systematic deviation is not itself a trading signal; only an "anomaly" relative to that bond's own historical residual is.
【译】国债现券相对价值——平价收益率曲线拟合：国债现券市场并非完美平滑曲线，个券会因回购特殊性、发行年限、市场流动性偏好等因素偏离"公允"曲线。构造平价收益率曲线（拟合出的、代表理论平价债券收益率的曲线）的常用方法是：设定一组模型零息利率，据此推算市场中各券的模型价格，通过迭代最小化模型价格与实际市场价格误差平方和来求解模型零息曲线；拟合时通常剔除热门新发券(hot run)、TIPS、STRIPS等具有特殊交易模式的品种，以避免扭曲拟合结果。每支债券的收益率残差（实际收益率减模型公允收益率）需要结合该券自身的历史残差序列判断，而非直接与其他券的残差比较——因为部分品种（如热门新发券因高流动性）会系统性地长期偏离公允曲线，这一系统性偏离本身不构成交易信号，只有相对该券自身历史残差的"异常"才是。

**Other specialized Treasury relative value trades**: ① **STRIPS vs. the cash bond** — a zero-coupon STRIP and a coupon bond have different theoretical durations, so comparisons should use **duration matching** rather than maturity matching; in addition, coupon STRIPS (C-STRIPS) are fungible while principal STRIPS are not, and stripping a newly issued long bond simultaneously adds to the C-STRIPS supply across the entire curve — both are real-world factors that push STRIPS away from pure mathematical fair value. ② **The coupon switch** — the spread between a high-coupon bond (typically an older, seasoned issue carrying a higher coupon from when it was originally issued) and a low-coupon new issue is driven mainly by **liquidity** rather than any mathematical effect of the coupon itself; during the credit crisis, this liquidity spread widened from its normal narrow range to **more than 50bp**, and selling the high-coupon bond while buying the low-coupon bond (put on as the spread narrows) can construct a position with an asymmetrically favorable payoff during periods of deteriorating liquidity.
【译】其他专项国债相对价值交易：①STRIPS对现券——零息STRIPS与附息债的理论久期不同，比较时应采用久期匹配而非到期日匹配；此外，息票STRIPS(C-STRIPS)可互换(fungible)、本金STRIPS不可互换，加上剥离新发长债会同时增加整条曲线的C-STRIPS供给，均是导致STRIPS偏离纯数学公允价值的现实因素。②息票切换(coupon switch)——高息券（通常是发行时利率更高、已老化多年的存量券）与低息新发券之间的利差，主要由流动性而非票息本身的数学效应驱动；信贷危机期间，这类流动性利差可从正常时期的窄幅一度走阔至50bp以上，卖出高息券、买入低息券（在利差收窄时建仓）可以构造出在流动性恶化时期具有非对称有利payoff的头寸。

---

## ③ Formula Reference

**Carry-to-Risk Ratio**
$$
\text{Carry-to-Risk ratio}=\frac{\text{Annualized carry}+\text{rolldown}}{\text{Annualized yield volatility}}
$$

【译】Carry-to-Risk比率公式。

**Worked example ①: the 2-year Treasury carry trade (the book's own figures, late 2009)**

【译】工作案例①：2年期国债carry交易（书中数字，2009年末）。

3-month carry + rolldown of roughly 20bp, annualized: $20\times4=80\text{bp}$; daily yield volatility of 5.3bp, annualized: $5.3\times\sqrt{251}=5.3\times15.84\approx84\text{bp}$.

【译】3个月carry+rolldown约20bp，年化：20×4=80bp；日收益率波动率5.3bp，年化：5.3×√251=5.3×15.84≈84bp。

**Worked example ②: the weighted Eurodollar curve carry trade (the book's own figures)**

【译】工作案例②：加权欧洲美元曲线carry交易（书中数字）。

The EDM1 contract has a daily volatility of 4.9bp/day, and the EDZ2 contract 7.3bp/day; regressing EDZ2's daily changes against EDM1's gives a beta of 0.94 ($R^2=0.77$). Constructing a 0.94:1 DV01-weighted curve trade (buy 1 unit of EDZ2, sell 0.94 units of EDM1 — since both contracts carry a DV01 of \$25/contract, the risk weight equals the contract weight):
【译】EDM1合约日波动率4.9bp/天，EDZ2合约7.3bp/天；用EDZ2的日变动对EDM1回归得贝塔0.94（R²=0.77）。构建0.94:1的DV01加权曲线交易（买入1单位EDZ2、卖出0.94单位EDM1——因两合约DV01均为每张$25，风险权重即合约权重）：

- Weighted portfolio daily volatility: **2.7bp/day** (significantly below either leg's standalone 4.9bp/7.3bp per day);
【译】加权组合日波动率：2.7bp/天（显著低于任一腿单独的4.9bp/7.3bp每天）；
- Weighted carry: $1\times18.5\text{bp}-0.94\times10.5\text{bp}=8.6\text{bp}$ (EDZ2's and EDM1's raw rolldowns are 18.5bp and 10.5bp respectively);
【译】加权carry：1×18.5bp-0.94×10.5bp=8.6bp（EDZ2与EDM1原始rolldown分别为18.5bp与10.5bp）；
- Annualized carry-to-risk ratio:
$$
\frac{8.6\times4}{2.7\times15.84}\approx0.82
$$
This is higher than either leg's standalone ratio (0.54 for EDM1, 0.67 for EDZ2), confirming the efficiency gain of the weighted combination over an outright trade.
【译】年化carry-to-risk比率：8.6×4/(2.7×15.84)≈0.82。高于任一腿单独的比率（EDM1为0.54，EDZ2为0.67），印证了加权组合相对outright交易的效率提升。

**Worked example ③: the carry-efficient trade (the book's own figures)**

【译】工作案例③：Carry-efficient交易（书中数字）。

Shorting 2-year Treasuries outright to bet on rising rates costs roughly 20bp of negative carry per quarter; restructuring this as a 30%-weighted 5-year-vs-2-year weighted flattener (sell 2-year, buy the 5-year at a 30% risk weight) gives a regression beta of 0.6 ($R^2=1.0$) for that combination against the 2-year yield — meaning it takes on only 60% of the risk exposure. To compare the carry of the two trades fairly, the outright trade's negative carry first needs to be scaled down proportionally to 60% before the comparison is apples-to-apples.

【译】直接做空2年期国债押注利率上行，每季度成本约20bp负carry；将其重构为30%权重的5年-2年加权平坦化交易（卖2年、以30%风险权重买5年），该组合对2年期收益率回归得贝塔0.6（R²=1.0）——即只承担60%的风险敞口。要公平比较两笔交易的carry，需先把outright交易的负carry按60%等比例缩减，才是同口径比较。

**Worked example ④: deriving the weights for the 2s5s10s butterfly relative value trade (the book's own figures)**

【译】工作案例④：推导2s5s10s蝶式相对价值交易的权重（书中数字）。

The naive 50:50 butterfly: $5Y-0.5\times2Y-0.5\times10Y$. After using multiple regression to strip out the 5-year rate level (beta1) and the 2s/10s curve (beta2):
$$
(5Y-0.5\times2Y-0.5\times10Y)=\beta_1\times(5Y)+\beta_2\times(10Y-2Y)+\text{intercept}+\text{residual}
$$
The regression gives $\beta_1=0.06$, $\beta_2=0.05$; substituting into the transformation formula:
$$
5Y-\frac{0.5+\beta_2}{1-\beta_1}\times2Y-\frac{0.5-\beta_2}{1-\beta_1}\times10Y=\text{intercept}+\text{error}
$$
gives the curve-and-level-neutral weights:
$$
5Y-0.60\times2Y-0.48\times10Y
$$
(relative to the naive 50:50 weights, the 2-year leg gets a higher weight and the 10-year leg a lower one, reflecting the reality that the two wings' volatilities aren't actually equal).

【译】朴素50:50蝶式：5Y-0.5×2Y-0.5×10Y。用多元回归剥离5年利率水平（beta1）与2s/10s曲线（beta2）后代入回归方程，得β1=0.06，β2=0.05；代入变换公式，得出曲线/水平中性权重：5Y-0.60×2Y-0.48×10Y（相较朴素的50:50权重，2年端权重更高、10年端权重更低，反映两翼波动率实际并不相等的现实）。

**Converting risk weights into notional (the book's own figures)**: given a 2-year DV01 of \$190/million, a 5-year DV01 of \$450/million, and a 10-year DV01 of \$850/million, using \$100mm notional on the 5-year leg as the base (DV01 = \$45,000/bp):
【译】把风险权重换算为名义本金（书中数字）：已知2年期DV01为每百万$190，5年期为每百万$450，10年期为每百万$850，以5年端1亿美元名义本金为基准（DV01=$45,000/bp）：
- 2-year leg: weight 0.60 → target DV01 $0.60\times\$45{,}000=\$27{,}000$ → notional $\$27{,}000/\$190\approx\$142$ million;
【译】2年端：权重0.60→目标DV01 0.60×$45,000=$27,000→名义本金约$27,000/$190≈1.42亿美元；
- 10-year leg: weight 0.48 → target DV01 $0.48\times\$45{,}000=\$21{,}600$ → notional $\$21{,}600/\$850\approx\$25$ million.
【译】10年端：权重0.48→目标DV01 0.48×$45,000=$21,600→名义本金约$21,600/$850≈2500万美元。

**Worked example ⑤: comparing a relative value trade's success against its failure (the book's own data)**

【译】工作案例⑤：相对价值交易成功与失败的对比（书中数据）。

A curve-and-level-neutral 2s5s10s butterfly trade put on in early 2006 reverted to its long-run mean within a few weeks, earning roughly 7bp. A butterfly trade built with the identical methodology but entered in July 2007 (with a 2-year weight of 47% and a 10-year weight of 71%, derived from a 3-month regression) failed to converge — instead, against the backdrop of the credit crisis erupting and the Fed pivoting from standing pat to rapid easing, it weakened on a persistent trending basis for months. Short-end volatility rose sharply on Fed-easing expectations while intermediate-tenor volatility fell back by comparison, so the true curve-and-level-neutral beta had long since drifted away from the estimate at the time the trade was put on — leaving the fixed-weight position continuously exposed to un-hedged curve/level factor risk.

【译】2006年初建仓的曲线/水平中性2s5s10s蝶式交易在数周内回归长期均值，获利约7bp。用完全相同方法论、但在2007年7月建仓的蝶式交易（3个月回归得出2年端权重47%、10年端权重71%）未能收敛——反而在信用危机爆发、Fed从按兵不动转向快速降息的背景下，持续数月趋势性走弱。短端波动率因Fed降息预期急升，中段期限波动率相对回落，真实的曲线/水平中性贝塔早已偏离建仓时的估计值——使这笔固定权重头寸持续暴露于未对冲的曲线/水平因子风险。

---

## ④ Extended Content

【Extended Content】
【译】拓展补充内容
- **The deep structural parallel between the butterfly trade's regression-weighting methodology and U27's PCA hedging**: this unit's method of using multiple regression to strip out the level/curve factors and solve for curve-and-level-neutral weights is, at its core, the same methodology as U27's use of principal component analysis (Fabozzi) to solve for multi-factor-neutral hedge ratios — "use regression/statistical decomposition to strip out unwanted risk factors and keep only the pure signal you want to express" — applied in different settings. U27 uses it for risk management (eliminating exposure); this unit uses it for trade construction (eliminating unwanted exposure while retaining a specific relative value signal) — the same tool used symmetrically in a "defensive" direction and an "offensive" direction.
【译】蝶式交易回归加权方法论与U27 PCA对冲的深层结构对应：本单元用多元回归剥离水平/曲线因子、求解曲线/水平中性权重的方法，本质上与U27用主成分分析（Fabozzi）求解多因子中性对冲比例是同一套方法论——"用回归/统计分解剥离不想要的风险因子、只保留你想表达的纯粹信号"——只是应用于不同场景。U27用于风险管理（消除敞口）；本单元用于交易构建（消除不想要的敞口、保留特定相对价值信号）——同一工具在"防御性"方向与"进攻性"方向上的对称应用。
- **Unifying carry trades with U11's forward-rate framework**: a carry trade is, at its core, a direct bet on whether a forward rate will actually be realized — positive carry means the currently implied forward rate sits above the actual rate path the investor expects (the carry = spot-to-forward relationship already established in U11), so a carry trader is fundamentally taking the view that "the forward rate is overstated, and the actual rate path will come in below the level the forwards imply" — the most direct real-world application of the U11 theoretical framework.
【译】把carry交易与U11远期利率框架统一起来：carry交易本质上是对远期利率是否会真正实现的直接押注——正carry意味着当前隐含的远期利率高于投资者预期的实际利率路径（carry=即期-远期关系，已在U11中建立），因此carry交易者本质上是在判断"远期利率被高估，实际利率路径将低于远期隐含的水平"——这是U11理论框架最直接的现实应用。

---

## ⑤ Market Practice Notes (Trading Desk / Portfolio Management View)

【Market Practice Note】
【译】市场实务注释
- **An "obvious" carry trade is itself a risk signal**: the book repeatedly stresses that once a class of carry trade becomes widely discussed in the market and seen as a "sure thing," that's often precisely the sign that crowding has already grown severe and stampede risk is building — the 2009 2-year Treasury case is a textbook-grade illustration, and a trading desk should treat an "overly comfortable" position with suspicion rather than reassurance.
【译】"显而易见"的carry交易本身就是一个风险信号：书中反复强调，一旦某类carry交易在市场上被广泛讨论、被视为"稳赚"，往往恰恰说明拥挤程度已经很严重、踩踏风险正在累积——2009年2年期国债案例是教科书级的例证，交易台应对"过于舒适"的头寸保持怀疑，而非因此安心。
- **Regression weights need active monitoring and a formal breakdown early-warning process**: the contrast between the successful 2006 case and the failed 2007 case shows that no relative-value trade weight derived from historical regression is a fixed constant; the recommended practice is to keep re-estimating weights on a rolling window and, when the weights drift significantly or the macro regime shows signs of shifting (such as a turn in central-bank policy path), to proactively cut position size or exit the trade — rather than mechanically holding a fixed weight and waiting for "it'll mean-revert eventually."
【译】回归权重需要主动监控与正式的失效预警机制：2006年成功案例与2007年失败案例的对比表明，任何由历史回归得出的相对价值交易权重都不是固定常数；建议的做法是在滚动窗口上持续重新估计权重，当权重出现明显漂移、或宏观机制显现转变迹象（如央行政策路径转向）时，主动削减仓位规模或退出交易——而非机械持有固定权重、坐等"迟早会均值回归"。
- **Choosing between a carry trade and a relative value trade is essentially two sides of the same coin**: both favor a low-volatility, range-bound market environment (especially a period when the Fed is standing pat), and both face similar breakdown risk around a policy pivot or the outbreak of a crisis — when a trading desk assesses whether the macro environment favors "static-income strategies," carry and relative value tools should generally be scaled up or down together rather than evaluated in isolation.
【译】在carry交易与相对价值交易之间做选择，本质上是同一枚硬币的两面：两者都偏好低波动、区间震荡的市场环境（尤其是Fed按兵不动的时期），也都面临类似的失效风险——政策转向或危机爆发时。交易台在评估宏观环境是否有利于"静态收益策略"时，carry与相对价值工具通常应同步放大或缩小仓位，而非割裂评估。

---

## ⑥ China Market Comparison

This section covers four areas: the fertile domestic ground for carry trades, the increasingly complete domestic toolkit for butterfly/relative value trades, why crowding risk deserves the same vigilance domestically, and the limited domestic counterpart to coupon-switch/STRIPS specialty trades.

【译】本节涵盖四方面：境内carry交易的肥沃土壤、蝶式/相对价值交易境内工具箱的日益完善、拥挤交易风险为何在境内同样值得警惕，以及coupon switch/STRIPS专项交易在境内的有限对应。

- **Fertile domestic ground for carry trades**: China's government-bond and policy-bank-bond yield curves have long sloped upward, and combined with the positive carry available from bank repo-funding rates relative to bond yields, "riding the yield curve" is an extremely common strategy among domestic fixed-income institutions, with a P/L decomposition framework identical to this unit's carry + rolldown definition; the PBOC's open-market operations anchoring short-end rates plays a role highly analogous to how a Fed on-hold period supports carry trades.
【译】境内carry交易的肥沃土壤：中国国债与政策性金融债收益率曲线长期向上倾斜，叠加银行回购融资利率相对债券收益率的正carry，"骑乘收益率曲线"是境内固定收益机构极为常见的策略，其损益分解框架与本单元carry+rolldown的定义完全一致；央行公开市场操作锚定短端利率的作用，与Fed按兵不动期间支撑carry交易的角色高度类似。
- **The domestic toolkit for butterfly/relative value trades is increasingly complete**: with the successive listing of 2-, 5-, 10-, and 30-year Treasury futures, domestic quant and relative-value teams now have the basic tools needed to construct 2s5s10s-style butterfly trades, and this unit's regression-weighting methodology (stripping out level/curve factors to solve for curve-neutral weights) transplants directly. But the maturity of publicly available, systematic par-yield-curve-fitting and residual-monitoring infrastructure domestically, and the breadth of bond coverage, still lag the U.S. Treasury market.
【译】蝶式/相对价值交易的境内工具箱日益完善：随着2年、5年、10年、30年期国债期货相继上市，境内量化与相对价值团队已具备构建2s5s10s式蝶式交易的基本工具，本单元的回归加权方法论（剥离水平/曲线因子求解曲线中性权重）可直接移植。但境内公开可得的、系统性的平价收益率曲线拟合与残差监控基础设施的成熟度，以及债券覆盖广度，仍落后于美国国债市场。
- **Crowding risk in domestic carry trades deserves the same vigilance**: the domestic bond market likewise sees periodic "asset shortage"-driven consensus long positioning / curve-riding behavior, and once funding conditions tighten or regulatory policy pivots, a similarly concentrated unwind can trigger a rapid rise in yields — the crowded-trade stampede mechanism revealed by the 2009 U.S. 2-year Treasury case has direct reference value for the sharp, sentiment-driven sell-offs the domestic bond market has periodically experienced.
【译】境内carry交易的拥挤风险同样值得警惕：境内债市同样周期性出现"资产荒"驱动的一致性做多/骑乘曲线行为，一旦资金面收紧或监管政策转向，类似的集中平仓可能引发收益率快速上行——2009年美国2年期国债案例所揭示的拥挤交易踩踏机制，对境内债市周期性出现的、由情绪驱动的急剧抛售具有直接参考价值。
- **Coupon-switch/STRIPS specialty trades have limited domestic counterparts**: China has no highly liquid, tradable zero-coupon bond market that fully corresponds to U.S. STRIPS, and the scale and liquidity of principal/interest stripping fall well short of the U.S. market; a domestic old-issue/new-issue liquidity spread phenomenon does exist (such as the liquidity premium on newly issued Treasuries relative to seasoned issues), but it hasn't yet developed into the systematic, coupon-driven "coupon switch" specialty-trade ecosystem this unit describes.
【译】Coupon switch/STRIPS专项交易的境内对应有限：中国没有与美国STRIPS完全对应的高流动性、可交易零息债券市场，本金/利息剥离的规模与流动性远不及美国市场；境内确实存在新券/旧券流动性利差现象（如新发国债相对存量券的流动性溢价），但尚未发展成本单元所描述的、由票息驱动的系统性"coupon switch"专项交易生态。

---

## ⑦ Key Distinctions

| Concept pair | Key distinction |
|---|---|
| Carry vs. rolldown | Carry refers to the true cash-flow income earned from holding an asset (e.g., a bond's coupon minus its financing cost); rolldown refers to the price/yield change that comes from an asset "sliding down" the yield curve as it approaches maturity — futures/forward trades have no true carry, only rolldown |
| Carry trade vs. relative value trade | The former bets that "the asset's price won't move much, so the holding income can be realized reliably"; the latter bets that "the relationship between two correlated market variables will revert to its historical mean." Both favor a low-volatility environment and face similar breakdown risk during a regime shift, but the specific mechanism generating the profit differs |
| Naive 50:50 butterfly weights vs. regression-weighted curve-and-level-neutral weights | The former implicitly assumes the two wings have equal volatility — an incorrect assumption that easily lets in unwanted level/curve factor exposure; the latter uses multiple regression to precisely strip out those factors, yielding a genuinely pure relative value signal |
| Outright carry trade vs. carry-efficient trade | The former holds the target asset directly and bears its full carry (which may be negative); the latter expresses an approximately equivalent directional view through a highly correlated but carry-superior substitute combination, lowering the holding cost incurred while waiting for the view to play out |
| Systematic yield residual vs. anomalous yield residual | The former is a stable, persistent deviation from the fair curve that some class of bond (such as hot-run new issues) shows for structural reasons, and does not constitute a trading signal; the latter is that bond's anomalous deviation relative to its own historical residual — the genuine relative value trading signal |

---

## ⑧ Discussion Questions / Practice Problems

1. Why does the book say that "futures/forward-starting trades have no carry in the true sense — it's all expressed as rolldown"? What practical effect does this have on judging whether this kind of trade is worth holding?
2. In the 2009 2-year Treasury carry-trade collapse, what two factors acted together to ultimately trigger the months-long concentrated unwind of positions that had piled in? If only one of the two factors had occurred, would the stampede's intensity have been different?
3. Given a 2-year Treasury DV01 of \$210/million, a 5-year Treasury DV01 of \$470/million, and a 10-year Treasury DV01 of \$880/million, and a regression giving beta1=0.08 and beta2=0.04, find the curve-and-level-neutral weights (the 2Y and 10Y ratios relative to 5Y), and, using \$80,000,000 notional on the 5-year leg as the base, calculate the notional required for the 2-year and 10-year legs.
4. Why did the 2s5s10s butterfly trade in the second half of 2007 fail to converge the way the 2006 case did? If a trader had noticed in the first month after putting on the trade that the weights had already drifted noticeably from expectations, how should the trading strategy have been adjusted?

---

## ⑨ Unit Summary

This unit built a complete evaluation and construction framework for carry trades and relative value trades, the two major "static-income" strategies: a carry trade's P/L decomposition (carry + MTM) and its carry-to-risk ratio provide a unified, quantitative yardstick for comparing different carry opportunities, and the weighted-curve carry-trade case study showed how to lower volatility while retaining most of the carry; the 2009 2-year Treasury collapse is an irreplaceable empirical illustration for understanding "crowded trade" risk; the mean-reversion premise behind relative value trades, the complete regression-weighted construction process for the 2s5s10s butterfly trade (from naive 50:50 weights to the curve-and-level-neutral 0.60/0.48 weights), and the stark contrast between the successful 2006 case and the failed 2007 case together demonstrate the core risk-control principle that "any historically estimated statistical relationship can break down during a regime shift." Specialized relative value tools — Treasury par-curve fitting, STRIPS vs. cash bonds, and the coupon switch — further extend this methodology's concrete applications in the cash Treasury market.
【译】本单元建立了carry交易与相对价值交易两大"存量收益"策略的完整评估与构建框架：carry交易的P/L分解（carry+MTM）与carry-to-risk比率提供了量化比较不同carry机会的统一标尺，加权曲线carry交易案例展示了如何在保留大部分carry的同时压低波动率；2009年2年期国债崩塌案例是理解"拥挤交易"风险不可替代的实证；相对价值交易的均值回归前提、2s5s10s蝶式交易的完整回归加权构建流程（从50:50朴素权重到曲线/水平中性的0.60/0.48权重），以及2006年成功案例与2007年失效案例的鲜明对比，共同证明了"任何历史统计关系都可能在机制转变期失效"这一核心风控原则。国债平价曲线拟合、STRIPS对现券、息票切换等专项相对价值工具，进一步拓展了这一方法论在国债现券市场的具体应用场景。

---

## ⑩ Next Unit Preview

U31 formally combines the option-pricing language built in M7 with this unit's curve/spread trading framework — laying out the complete construction process for conditional curve trades and conditional spread trades: how to use a payer/receiver swaption combination to build a curve-steepener position that "only activates under a specific rate scenario," how to judge whether a trade is "better/worse than forwards" using implied volatility, and how to construct a conditional swap-spread trade using a combination of Treasury futures options and swaptions — the final, most integrated practical application of this book's theoretical toolkit.
【译】U31将把M7建立的期权定价语言与本单元的曲线/利差交易框架正式结合——展开条件曲线交易(conditional curve trade)与条件利差交易(conditional spread trade)的完整构建流程：如何用payer/receiver swaption组合构造"只在特定利率情景下才生效"的曲线陡峭化头寸，如何通过隐含波动率判断交易是否"优于/劣于forwards"，以及如何用Treasury futures期权与swaption组合构造条件互换利差交易——是本书理论工具最终的综合实操落点。
