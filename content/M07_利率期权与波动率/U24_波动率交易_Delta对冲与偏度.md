# U24. Volatility Trading: Delta Hedging, Skew & Spread Trades

**Module**：M7 Interest Rate Options & Volatility ｜ **Est. Time**：60 min ｜ **Source**：Jha Ch.10 *Interest Rate Options and Trading Volatility* (excerpts: Implied and Realized Volatility / Delta Hedging / Interest Rate Skew / Volatility Spread Trades)

---

## ① Learning Objectives

This unit turns option theory into practice: how delta hedging isolates volatility trading, how hedging frequency depends on the market's trend/mean-reversion character, how structural supply and demand shape the skew, and how volatility spread trades (expiry switches and tail switches) express views on volatility differences.

【译】本单元把期权理论转化为实操：delta对冲如何隔离波动率交易、对冲频率如何随市场趋势/均值回归特征调整、结构与供需如何塑造偏度、以及波动率利差交易(expiry switch/tail switch)如何表达波动率之差的观点。

- Understand the option P/L approximation proportional to the difference between realized and implied volatility.
【译】理解期权损益与已实现波动率和隐含波动率之差成正比的近似关系。
- Master the full delta-hedging workflow and be able to read a multi-scenario P/L simulation.
【译】掌握delta对冲的完整流程，能解读多情景损益模拟。
- Understand how delta-hedging frequency should adjust to a market's trend/mean-reversion character.
【译】理解delta对冲频率应如何随市场趋势/均值回归特征调整。
- Master the three real complexities of volatility trading: discontinuous hedging, skew feedback, and path dependence.
【译】掌握波动率交易的三大现实复杂性：离散对冲、偏度反馈与路径依赖。
- Understand the structural forces driving demand/supply of interest-rate volatility: GSE and mortgage-servicer hedging, callable issuance, exotic-structure hedging desks.
【译】理解驱动利率波动率供需的结构性力量：两房与按揭服务机构的对冲、可赎回债券发行、奇异结构对冲交易台。
- Understand what drives interest-rate skew and the concept of a risk reversal.
【译】理解驱动利率偏度的因素，理解风险逆转(risk reversal)的概念。
- Master the two weighting conventions (vega-neutral vs. gamma-neutral) in volatility spread trades (expiry/tail switches), and complete a worked case.
【译】掌握波动率利差交易(expiry/tail switch)中的两种加权惯例（vega中性 vs gamma中性），完成一个工作案例。

---

## ② Core Textbook Conclusions

【Core Textbook Conclusion】
【译】原文核心结论——本单元汇总delta对冲、波动率供需、利率偏度与波动率利差交易四块内容。

**Option P/L and the realized/implied volatility gap.** If implied volatility is unchanged, a long option's P/L comes from the net of Gamma and Theta. Gamma P/L is proportional to the *square* of the underlying's moves (producing positive P/L in either direction) but must overcome persistent Theta decay. Combining the Gamma and Theta P/L expressions shows that an option's net P/L (excluding Delta and Vega) is approximately proportional to **realized volatility minus implied volatility**. So a long needs realized volatility to exceed implied to profit, and the short the reverse; implied volatility is thus the market's **breakeven** — how far the underlying must move so Gamma P/L covers Theta decay on a long position.

【译】期权P/L与已实现/隐含波动率之差：若隐含波动率不变，期权多头的P/L来自Gamma与Theta的净额；Gamma P/L与标的变动幅度的平方成正比(无论涨跌均产生正P/L)，但需克服持续的Theta损耗。合并Gamma与Theta的P/L表达式可证明，期权(剔除Delta与Vega后)的净P/L近似正比于已实现波动率与隐含波动率之差——多头需已实现波动率超过隐含波动率才能盈利，空头则相反；隐含波动率因此可理解为"标的需要移动多大才能让Gamma P/L覆盖Theta损耗"的盈亏平衡点。

**How delta hedging works.** Delta hedging removes the option's directional exposure by trading the underlying, leaving only volatility exposure. A long underlying position has delta 1, a short has delta −1, so the hedge ratio is straightforward: 100 Eurodollar call contracts with delta 0.5 carry long exposure to 50 Eurodollar contracts and therefore require selling 50 Eurodollar futures. This underlying position is the **delta hedge**. Because option deltas keep changing through gamma, the hedge is never static and must be adjusted dynamically — daily or when the delta moves by a threshold. The logic is directly analogous to U8's duration hedging of mortgages, since mortgages themselves embed option exposure. (For puts the sign reverses: 100 put contracts with delta −0.5 require buying 50 underlying contracts.)

【译】Delta对冲的操作机制：Delta对冲通过买卖标的资产把期权头寸的方向性敞口移除，只留下波动率敞口——多头标的Delta为1、空头为－1，因此100份Delta＝0.5的看涨期权多头需卖出50份标的以中性化。随市场变动，期权Delta因Gamma而持续变化，对冲头寸需动态调整(逐日或达到某阈值时调整)；这一动态调整的逻辑与U8按揭/机构债的久期动态对冲完全同构，因按揭本身就内含期权。

**The multi-scenario delta-hedging simulation (book's Eurodollar case).** A hypothetical 1-month ATM call with 0.5 delta on a Eurodollar futures contract, 100 contracts, fixed 10 bp/day implied volatility, 90 days to expiry, strike 98, each Eurodollar bp worth \$25. On day 1 one sells 50 contracts (100 × 0.5) to start delta-neutral. Scenario 1 (price trending down over 10 days) and Scenario 2 (trending up) each accumulate a net P/L of \$1,852.79, despite opposite directions. Scenario 3 (choppy, ending where it started) accumulates \$1,621.98 — slightly lower because once-a-day hedging incurs slippage on the violent round trips; more frequent hedging would close the gap. The key result: by delta hedging, the call's P/L shows little dependence on underlying direction — volatility is monetized rather than direction. If the delta were not hedged, Scenario 1 (falling) would consistently lose while Scenario 2 (rising) would gain — a pure play on the underlying.

【译】案例测算：Eurodollar期权Delta对冲多情景模拟(书中原始数值)——设1个月期平值看涨期权100份、Delta 0.5、隐含波动率固定10bp/日、到期90天、行权价98、每bp价值\$25，第1天卖50份起步。情景1(连续下跌)与情景2(连续上涨)累计净P/L均为\$1,852.79，方向完全相反却结果相同；情景3(震荡走平、终价与初始相同)累计净P/L为\$1,621.98，略低是因为逐日(而非连续)对冲在剧烈往返中产生滑点，更频繁对冲可缩小差距——核心结论：delta对冲后P/L几乎不依赖标的方向，交易的是波动率而非方向；若不hedge，情景1(下跌)会持续亏损、情景2(上涨)会盈利，沦为对标的的纯打赌。

**Choosing delta-hedging frequency.** A long option position is in a beneficial spot under delta hedging, constantly buying low and selling high (in Scenario 1 it buys back contracts at lower prices as delta shrinks; in Scenario 2 it sells more at higher prices as delta grows). The seller, facing negative gamma, gets the painful side — buying high and selling low. Realized volatility is not a constant; it depends on the window considered: a trending market has higher volatility over longer windows, a mean-reverting market lower volatility over longer windows (Scenario 3 has nearly zero 10-day volatility while Scenarios 1 and 2 have large 10-day volatility). Therefore a short option should hedge *less* frequently in a mean-reverting market (to avoid buying high and selling low as often) and *more* frequently in a trending market; a long position does the opposite. There is no hard formula — it depends on judging whether markets are trending or mean-reverting, intraday and multiweek. Hedging can also be threshold-based (e.g., net delta crossing 0.1), and transaction costs argue against hedging too frequently.

【译】Delta对冲频率的选择：多头期权头寸在Delta对冲中天然处于有利地位，不断"低买高卖"(情景1中随Delta收缩在低价买回、情景2中随Delta扩大在高价加卖)；空头面对负Gamma则是痛苦的"高买低卖"。已实现波动率并非恒定，取决于所考察的时间窗口——趋势行情在较长窗口波动率更高、均值回归行情在较长窗口波动率更低(情景3在10天总窗口几乎零波动，情景1、2则波动剧烈)。据此，空头期权在均值回归市场应降低对冲频率(避免频繁高买低卖)、在趋势市场应提高对冲频率；多头则相反。这没有放之四海而皆准的公式，取决于对日内/数周尺度上趋势或均值回归的判断；对冲也可按阈值(如净Delta越过0.1)触发，且交易成本本身反对过度频繁对冲。

**The three real complexities of volatility trading.** ① **Discontinuous hedging assumption fails** — Black-Scholes assumes continuous, costless hedging; in reality, during liquidity stress or violent moves the delta hedge may be impossible to execute promptly, creating **gap risk**, especially harming short-volatility positions. ② **Skew feedback** — as the underlying moves, implied volatility changes across the skew surface, adding Vega P/L foreign to the textbook Gamma/Theta framework. ③ **Path dependence of delta-hedge P/L** — even if realized and implied volatility are the same overall, different realized paths give different final P/L (e.g., after a slow climb the price has moved far from the original strike, where Gamma/Vega have shrunk, so even a later volatility burst earns far less than the same burst near the original strike).

【译】波动率交易的三大现实复杂性：①非连续对冲假设失效——Black-Scholes假设连续、零成本对冲，现实中流动性紧张或剧烈波动时delta对冲可能无法及时执行，带来跳空风险(gap risk)，尤其对空头波动率头寸负面影响更剧烈；②跨行权价波动率非恒定(偏度反馈)——标的移动会带动隐含波动率沿偏度曲面变化，为delta对冲者额外引入不属于教科书Gamma/Theta框架的Vega P/L；③delta对冲P/L的路径依赖性——即便已实现与隐含波动率整体水平相同，标的实际经历的路径不同，最终P/L也不同(如一次缓慢盘升后价格已远离原行权价，该点Gamma/Vega已大幅下降，即使随后突然剧烈波动，获利也远不及同等波动发生在原行权价附近)。

**Structural supply and demand for rate volatility.** Demand: ① **GSE mortgage-portfolio hedging** — mortgage assets are naturally short volatility through the borrower's prepayment option, so the agencies tend to buy medium-to-long-tenor swaptions on medium-dated underlyings (e.g., 3Y × 10Y); because long-dated options are insensitive to realized volatility and depend more on implied (higher vega share) and are less liquid, such institutional demand can distort prices in the long-tenor sector. ② **Mortgage-servicer hedging** — servicing assets are prepayment-sensitive with violent duration swings, so servicers use options (especially the 5–10-year sector) to cut dynamic-hedging costs in volatile markets. ③ **Exotic-structure hedging desks** — concentrated at the ultra-long end (e.g., 30-year), tracking whatever structured notes are in vogue. Supply comes mainly from **callable debt / structured-note issuance** — if neither issuer nor buyer hedges, there is no net market impact; but asymmetry is common (mortgage buyers hedge short vol, callable-bond buyers often don't and buy purely for yield). The optionality in corporate callables is more often offset by **issuers/dealers selling options**, and trust-preferred/perpetual callable notes have been historically important long-end volatility supply; months of heavy issuance can depress long-dated implied volatility significantly (the 2008 credit crunch cut such hybrid issuance sharply).

【译】波动率供需的结构性力量：需求侧主要来自①GSE按揭组合对冲——按揭资产因购房者提前还款权而天然空头波动率，两房等机构倾向于购买中长期限、中段标的(如3Y×10Y)的swaption，且长期限期权对已实现波动率不敏感、更依赖隐含波动率(Vega占比高)，加上长期限期权本身流动性较差，使这类机构需求易在长期限板块形成明显价格扭曲；②按揭服务商对冲——服务资产对提前还款高度敏感、久期波动剧烈，除动态对冲外也大量使用期权(尤其5–10年期限板块)以降低波动市况下的动态对冲成本；③奇异结构对冲台——影响主要集中在30年等超长端，需跟踪当期流行的结构化票据类型及风险敞口。供给侧主要来自可赎回债务/结构化票据发行——若发行人与购买人均不对冲各自期权敞口则对市场无净影响，但现实中往往不对称(按揭购买人hedge短波动、可赎回债购买人通常不对冲仅为多收票息)，机构可赎回债的期权敞口更多由发行人/做市商卖出期权对冲，次级债/永续可赎回票据是历史上重要的长端波动率供给来源，此类发行放量往往能压低长端隐含波动率。

**Interest-rate skew.** Skew refers to the difference between out-of-the-money and at-the-money implied volatility; because the term is ambiguous, one must specify which out-of-the-money strike (and direction) is meant. In rates, the *direction* of skew depends on the current rate level. For a 6M × 1Y swaption, at a very low rate (0.5%) rates can't fall much below zero, which severely limits receiver-side absolute volatility (a 0% receiver has almost no volatility), so receiver out-of-the-money implied vols are depressed while payer-side vols are near normal — an asymmetric skew. At a high rate (12%), skew is more symmetric as meaningful volatility is expected on either side. The related market term is the **risk reversal**, most commonly the **25 delta risk reversal** — the implied vol of a 25-delta call minus that of a 25-delta put — so named because if one sells the call and buys the put, the gamma changes sign as the underlying moves (short gamma toward the sold call strike, positive gamma toward the bought put strike). Skew trading in rates is difficult for smaller option portfolios to monetize; dealer desks with large portfolios and near-zero transaction costs are far better positioned.

【译】利率偏度：偏度指虚值与平值隐含波动率的差异，因概念含混必须指明对比哪个方向的虚值行权价。利率市场中偏度方向本身取决于当前利率水平——以6M×1Y swaption为例，利率极低(0.5%)时利率难以大幅低于零，receiver方向的绝对波动率大受限制(0% receiver几乎无波动率)，receiver虚值隐含波动率被压低、payer方向则接近正常，形成不对称偏度；利率较高(如12%)时两侧趋于对称。相关术语是risk reversal，最常见为25 delta risk reversal(25 delta看涨与25 delta看跌隐含波动率之差)，得名于该组合(卖看涨买看跌)在标的移动方向不同时Gamma符号会反转(走向卖出call的行权价时变短Gamma、走向买入put的行权价时变正Gamma)。利率偏度交易对小型期权组合难以monetize，拥有大组合和近零交易成本的做市商台面更有优势。

**Volatility spread trades (the book's framework).** As with curve trades in rates, volatility spread trades express relative-value mispricings between the implied/realized volatilities of pairs of options, across expiry (**expiry switches** — same rate at expiry but different expiries, e.g., buying 6M × 2Y and selling 3Y × 2Y) or across tails (**tail switches** — same expiry but different underlying rates, e.g., buying 6M × 2Y and selling 6M × 10Y). Weighting mirrors DV01-neutral curve trades: we want the trade immune to *parallel moves in volatility*. One can control for two volatilities. **Vega-neutral** weighting equates the two legs' vega, making P/L immune to parallel shifts in implied volatility — expressing a view on the *implied-volatility spread* (e.g., with \$87,433 and \$392,000 vega per \$100mm per 1 bp/day for the 6M × 2Y and 6M × 10Y, selling \$22.3mm of the 6M × 10Y offsets the vega of \$100mm of the 6M × 2Y). **Gamma-neutral** weighting equates gamma, making P/L immune to parallel shifts in realized volatility — expressing a view on the *realized-volatility spread*. For expiry switches, gamma- and vega-neutrality produce very different trades: short-dated options have more gamma than vega while long-dated options have more vega than gamma, so a vega-neutral expiry switch ends up long gamma and a gamma-neutral one ends up short vega. One must therefore track *both* risk parameters when setting up a switch. Spread trades offer more staying power than outsized outright volatility positions, since they are less exposed to broad factors and can capture sector effects (e.g., anticipated mortgage-servicer hedging hitting intermediate vs. shorter volatility).

【译】波动率利差交易(书中框架)：与利率曲线交易相似，波动率利差交易用于交易一对期权隐含/已实现波动率的相对错配，按到期不同(expiry switch，如买6M×2Y、卖3Y×2Y)或按标的期限不同(tail switch，如买6M×2Y、卖6M×10Y)分类。权重方式类似DV01中性的曲线交易——希望交易对波动率的平行移动不敏感。可控制两种波动率：Vega中性权重匹配两腿Vega，使P/L对隐含波动率的平行移动免疫，表达"隐含波动率利差"观点(如6M×2Y与6M×10Y每\$100mm名义、每1bp/日波动率变动的vega分别为\$87,433与\$392,000，卖\$22.3mm的6M×10Y即可对冲\$100mm 6M×2Y的vega)；Gamma中性权重匹配两腿Gamma，使P/L对已实现波动率的平行移动免疫，表达"已实现波动率利差"观点。对expiry switch，gamma中性与vega中性会得到截然不同的交易：短期期权Gamma占比高于Vega、长期期权则相反，因此vega中性的expiry switch最终净多头Gamma、gamma中性的则净空头Vega。设置switch时必须同时追踪这两个风险参数。利差交易比outright波动率头寸有更强"续命"能力，暴露于较大范围内共性因素较少，可捕捉板块效应(如预期按揭服务商对冲影响中段而非短端波动率)。

---

## ③ Formula Reference & Worked Examples

**Worked example ① — the delta-hedging multi-scenario spreadsheet (book's numbers).** Inputs: strike 98, 100 contracts, volume 10 bp/day, 90 days to expiry; Eurodollar price \$25 per bp; delta hedge rebalanced daily; initial sell of 50 contracts (100 × 0.5).

【译】工作案例①——delta对冲多情景电子表格（书中数字）。已知：行权价98，100张合约，波动幅度10bp/天，距到期90天；欧洲美元每bp价值$25；delta对冲每日再平衡；初始卖出50张合约（100×0.5）。

- **Scenario 1 (trending down, 98 → 97.1 over 10 days):** Day 1→2, price 98 → 97.90 (−10 bp) lowers delta 0.50 → 0.45 (farther OTM), so the 50-contract short is too large and 5 are bought back to reach 45. That day's option-premium P/L is −\$12,299.22 and the hedge P/L is +\$12,500.00, net +\$200.78. Carried for 10 days, **cumulative net P/L = \$1,852.79**.
【译】情景1（下行趋势，98→97.1，历时10天）：第1→2天，价格98→97.90（-10bp）使delta从0.50降至0.45（更加虚值），原50张空头过大，需买回5张至45张。当天期权权利金损益为-$12,299.22，对冲损益为+$12,500.00，净+$200.78。持续10天累计净损益为$1,852.79。
- **Scenario 2 (trending up, 98 → 98.9):** Day 1→2, price 98 → 98.10 (+10 bp) raises delta 0.50 → 0.55, so 5 more are sold to reach 55. That day's option P/L is +\$12,700.78, hedge P/L −\$12,500.00, net +\$200.78. **Cumulative net P/L = \$1,852.79** — identical to Scenario 1.
【译】情景2（上行趋势，98→98.9）：第1→2天，价格98→98.10（+10bp）使delta从0.50升至0.55，需再卖出5张至55张。当天期权损益为+$12,700.78，对冲损益为-$12,500.00，净+$200.78。累计净损益为$1,852.79——与情景1完全相同。
- **Scenario 3 (choppy, ending ~98):** prices bounce between 97.9 and 98; the daily rebalance sells/buys to follow the changing delta, but because the price ends nearly where it began, **cumulative net P/L = \$1,621.98**, lower than Scenarios 1 and 2 because once-a-day hedging incurs slippage on the sharp round trips.
【译】情景3（震荡，最终回到约98附近）：价格在97.9与98之间来回震荡；每日再平衡随delta变化买卖，但由于终点几乎回到起点，累计净损益为$1,621.98，低于情景1、2——因为每日一次的对冲在剧烈往返中会产生滑点损耗。

All three scenarios move 10 bp/day, but Scenario 3 has nearly zero 10-day-window volatility (mean-reverting) while Scenarios 1 and 2 have large 10-day-window volatility (trending) — directly supporting the "match hedging frequency to the realized-volatility character of the relevant window" operating rule.

【译】三个情景均为10bp/天的日波动，但情景3的10天窗口已实现波动率接近零（均值回归），情景1、2的10天窗口已实现波动率很大（趋势性）——直接印证了"对冲频率应匹配相关窗口的已实现波动率特征"这一操作准则。

**Worked example ② — a vega-neutral tail switch (book's numbers).** For each \$100mm notional, the 6M × 2Y swaption has \$87,433 vega per 1 bp/day implied-vol move and the 6M × 10Y swaption has \$392,000. To be vega-neutral after buying \$100mm of the 6M × 2Y, sell

【译】工作案例②——vega中性的tail switch（书中数字）。以每1亿美元名义本金计，6M×2Y swaption每1bp/天隐含波动率变动对应vega为$87,433，6M×10Y swaption为$392,000。为在买入1亿美元6M×2Y后保持vega中性，需卖出：

$$
\text{6M} \times \text{10Y notional} = \$100\text{mm} \times \frac{\$87{,}433}{\$392{,}000} = \$22.3\text{mm}
$$

【译】代入得6M×10Y名义本金≈2230万美元。

Check: \$87,433 × 1 = \$87,433 (6M × 2Y leg per 1 bp/day) and \$392,000 × (22.3/100) ≈ \$87,416 (6M × 10Y leg, opposite sign), so the two legs nearly cancel and the net P/L thereafter depends only on changes in the *difference* 6M × 2Y implied vol − 6M × 10Y implied vol, not their common level.

【译】验证：$87,433×1=$87,433（6M×2Y端每1bp/天）与$392,000×(22.3/100)≈$87,416（6M×10Y端，符号相反）——两端近似抵消，此后净损益只取决于6M×2Y隐含波动率与6M×10Y隐含波动率之差的变化，而非两者的共同水平。

**Expiry-switch vega-neutral vs. gamma-neutral weighting (qualitative derivation).** For an expiry switch buying a short-dated option (more gamma than vega) and selling a long-dated one (more vega than gamma):

【译】Expiry switch的vega中性 vs gamma中性加权（定性推导）。对于买入短期期权（gamma多于vega）、卖出长期期权（vega多于gamma）的expiry switch而言：

- **Vega-neutral:** to offset the long leg's smaller vega, a *larger* notional of the short-dated option is bought; since the short-dated option already has high gamma, the switch ends up **net long gamma**.
【译】Vega中性：为抵消远期限腿较小的vega，需买入更大名义本金的短期限期权；由于短期限期权本身gamma更高，该switch最终净多头gamma。
- **Gamma-neutral:** to offset the long leg's smaller gamma, a *larger* notional of the long-dated option is sold; since the long-dated option already has high vega, the switch ends up **net short vega**.
【译】Gamma中性：为抵消远期限腿较小的gamma，需卖出更大名义本金的长期限期权；由于长期限期权本身vega更高，该switch最终净空头vega。

The same pair, the same directional view, only a different neutralization target (vega vs. gamma), can leave the residual risk with opposite sign — a subtle, easily-missed source of unexpected losses.

【译】同一对期权、同一个方向性观点，仅仅是中性化目标不同（vega还是gamma），残留风险的符号就可能相反——这是一个微妙且极易被忽视的意外亏损来源。

---

## ④ Extended Theory & Cross-References

【Extended Content】
【译】拓展补充内容——偏度反馈与欧洲美元凸性偏差同属一类"简化假设缺口"，结构性供需与U20互换利差驱动因素呼应。

**Skew feedback and the Eurodollar convexity bias share a methodological family.** The phenomenon in this unit — "as the underlying moves, implied volatility changes, injecting extra Vega P/L into a delta hedge" — is methodologically the same class of problem as U15's Eurodollar convexity bias (the systematic difference between a futures' linear payoff and a swap's true convex payoff): both are the gap between a simplifying linear/constant assumption and the true nonlinear/time-varying market reality, and both need an extra adjustment term to price or hedge correctly. This is a recurring theme running through the whole rate-derivatives pricing system.

【译】偏度反馈与欧洲美元期货凸性偏差的方法论共性：本单元"标的移动带动隐含波动率变化、为delta对冲引入额外Vega P/L"与U15讨论的欧洲美元凸性偏差(期货线性payoff与互换真实凸性payoff的系统差异)在方法论上同属一类问题——都是"简化的线性/恒定假设与真实非线性/时变市场特征之间的缺口"，且都需要额外调整项才能准确定价或对冲，是贯穿整个利率衍生品定价体系的共同主题。

**Structural supply/demand echoes U20's swap-spread drivers.** The GSE / mortgage-servicer / callable-issuance forces on volatility supply and demand here are almost exactly the same participants and underlying exposures as the mortgage-hedging and corporate-issuance forces driving the swap spread in U20 — only the dimension observed changes (volatility rather than rate level/spread). Understanding U20's mortgage-hedging framework means this unit's volatility supply/demand logic can be read as that framework's natural extension into the "second dimension" (volatility), not brand-new knowledge.

【译】结构性供需与U20互换利差驱动因素的呼应：本单元GSE/按揭服务商/可赎回债发行对波动率供需的影响，与U20讨论的按揭对冲、企业发行对冲驱动互换利差的机制几乎是同一批市场参与者、同一批底层敞口，只是这里观察的是波动率维度而非利率水平/利差维度——理解了U20的按揭对冲框架，本单元的波动率供需逻辑可视为该框架在"第二维度"(波动率)上的自然延伸，而非全新知识。

---

## ⑤ Trading-Desk & Portfolio Practice Notes

【Market Practice Note】
【译】市场实务注释——GSE托管状态是需持续更新的关键背景、偏度交易对小型组合吸引力有限、波动率利差交易能"续命"。

**GSE conservatorship status is a key background variable for volatility supply/demand, and it keeps changing.** The book was written while Fannie/Freddie were clearly in government conservatorship with highly uncertain future hedging behavior; since then the agencies' portfolio size and hedging strategy have evolved continuously. Real traders must reassess this structural-demand factor against the latest GSE holdings and policy news rather than mechanically applying any single point-in-time judgment from the book.

【译】GSE托管状态是理解波动率供需的关键背景变量且需持续更新：书中撰写时明确提到房利美/房地美处于政府托管(conservatorship)状态、未来对冲行为存在高度不确定性；此后GSE持仓规模与对冲策略持续演变，实际交易者需结合最新GSE持仓与政策动向重新评估这一结构性需求因素，不能机械套用书中某一时点的判断。

**Skew trading holds limited appeal for small option portfolios.** The book is candid that rate-skew trading typically needs a large option portfolio and extremely low transaction costs to monetize; mid- or small-size option holdings struggle to earn a meaningful risk-adjusted return from skew trades. Such trades fit market-maker desks with large option books and near-zero marginal transaction costs, not ordinary allocator-type investors.

【译】偏度交易对小型期权组合的吸引力有限：书中坦言，利率偏度交易通常需要较大的期权组合规模和极低的交易成本才能有效monetize，中小规模期权持仓很难从中获得有意义的风险调整后收益——这类交易更适合拥有大宗期权组合、边际交易成本趋近于零的做市商台面，而非普通配置型投资者。

**Volatility spread trades survive longer view-confirmation windows.** Just as U20's "use a 10-year-widening trade instead of paying fixed in the low-rate environment of 2004," a volatility spread trade has the same staying power: a vega-neutral or gamma-neutral spread strips sensitivity to the overall volatility level, so even if overall volatility falls because some anticipated event (Fed action, mortgage hedging) is delayed, the spread trade remains relatively robust, giving the view a longer validation window than an outright volatility position, which would be at the mercy of the broad volatility level.

【译】波动率利差交易能够"续命"、承受更长时间的观点验证期：书中以2004年低利率环境下"用10年利差走阔交易替代直接支付固定"为例，本单元的volatility spread trade同样具备这一优势——相对纯粹的outright波动率头寸，vega中性或gamma中性的利差交易剥离了对波动率整体水平的敏感度，即使短期整体波动率因预期因素(美联储行动、按揭对冲)推迟兑现而回落，利差交易仍能保持相对稳健，为观点提供更长的验证窗口。

---

## ⑥ China Market Comparison

Onshore markets differ from the U.S. textbook setup in three structural ways here: volatility is not yet established as an independent asset class, the structural supply/demand sources for volatility differ fundamentally from the GSE-driven U.S., and Treasury-futures options give a limited but real onshore proving ground.

【译】境内市场在本单元的视角下有三点结构差异：波动率作为独立资产类别尚未成熟、波动率供需的结构性来源与GSE主导的美国市场本质不同、国债期货期权为波动率交易提供了有限但真实的境内试验场。

- **Volatility as an independent asset class is not yet mature onshore.** The paradigm discussed here — using delta hedging to strip out direction and trade volatility pure — depends heavily on a liquid two-sided option market (bid/offer quotes, low transaction costs). Onshore interest-rate option liquidity is limited (U23), so this whole volatility-trading framework is, for now, more theoretical than practical onshore; it is far harder to execute than in the USD swaption market.
【译】波动率作为独立资产类别在境内尚未成熟：本单元讨论的范式——用delta对冲剥离方向性、纯粹交易波动率——高度依赖流动性充足的双边期权报价市场（买卖报价、低交易成本）。境内利率期权流动性有限（U23已述），因此整套波动率交易框架目前在境内更多停留在理论层面而非实操层面，执行难度远高于美元swaption市场。
- **The structural supply/demand sources differ fundamentally from the U.S.** The book's GSE / mortgage-servicer hedging is the biggest structural demand source in the U.S. rate-volatility market, but onshore securitization of mortgages is shallow and there is no comparable institutionalized mortgage-hedging demand. Onshore volatility-related exposure comes more from the hedging needs of issuers of structured deposits and "snowball"-style OTC options, which is closer in logic to the book's "callable-note issuer hedging" supply side, though the specific product forms (snowball options' nonlinear sensitivity to the vol surface) differ structurally from the cap/swaption hedging discussed here and merit their own study.
【译】结构性供需来源与美国存在本质差异：书中的GSE/按揭服务机构对冲是美国利率波动率市场最大的结构性需求来源，但境内按揭证券化程度较浅，不存在可比的机构化按揭对冲需求。境内与波动率相关的敞口更多来自结构性存款与"雪球"类场外期权发行方的对冲需求，其逻辑更接近书中"可赎回票据发行方对冲"这一供给侧，但具体产品形态（雪球期权对波动率曲面的非线性敏感度）与本单元讨论的cap/swaption对冲存在结构性差异，值得单独研究。
- **Treasury-futures options provide a limited but real onshore testing ground.** With the introduction of Treasury-futures options, onshore quant and relative-value teams have begun trying simplified versions of this unit's framework (e.g., cross-tenor, cross-strike volatility relative-value analysis), though liquidity depth keeps trade size and error tolerance well below mature markets.
【译】国债期货期权为波动率交易提供了有限但真实的境内试验场：随着国债期货期权的推出，境内量化与相对价值团队已开始尝试本单元框架的简化版本（如跨期限、跨执行价的波动率相对价值分析），但流动性深度使交易规模与容错空间仍远低于成熟市场。

---

## ⑦ Key Distinctions

| Concept pair | Key distinction |
|---|---|
| Realized vs. implied volatility | Realized volatility is the backward-looking standard deviation of the underlying's historical path; implied volatility is the forward-looking market expectation inferred from current option premia; an option's post-delta-hedge P/L is approximately proportional to their difference |
| Expiry switch vs. tail switch | An expiry switch has the same rate at expiry but different expiries (e.g., 6M × 2Y vs. 3Y × 2Y); a tail switch has the same expiry but different underlying rates (e.g., 6M × 2Y vs. 6M × 10Y) |
| Vega-neutral vs. gamma-neutral weighting | Vega-neutral equates the legs' vega, stripping sensitivity to the overall implied-volatility level and expressing an "implied-volatility spread" view; gamma-neutral equates gamma, stripping sensitivity to the overall realized-volatility level and expressing a "realized-volatility spread" view; on an expiry switch the two tend to leave residual risk of opposite sign |
| Skew vs. risk reversal | Skew broadly refers to the difference between out-of-the-money and at-the-money implied volatility, and one must specify which OTM strike/direction; the risk reversal is a standardized quantile measure of skew (e.g., 25-delta call vol minus 25-delta put vol), named for the gamma sign flip as the underlying moves |
| Long-option "buy low, sell high" vs. short-option "buy high, sell low" | A long option's delta hedge naturally buys back at lower prices and sells more at higher prices; a short option's hedge is the reverse — it buys the underlying initially, then is forced to sell as price falls and buy as it rises, a fundamental asymmetry between buyers and sellers in the delta-hedging mechanism |

---

## ⑧ Discussion Questions / Practice Problems

These questions test the scenario P/L symmetry, hedging-frequency choice, skew's rate-level dependence, and the vega/gamma-neutral weighting trade-off.

【译】这四道题分别考察三情景P/L的对称性、对冲频率选择、偏度的利率水平依赖、以及vega/gamma中性权重的权衡。

1. Why is the cumulative net P/L in the three-scenario simulation identical for Scenario 1 (trending down) and Scenario 2 (trending up)? Which U22 conclusion is this directly tied to?
【译】为何三情景模拟中，情景1（下行趋势）与情景2（上行趋势）的累计净损益完全相同？这与U22的哪个结论直接对应？
2. If a trader judges the market is about to enter a mean-reverting regime (high short-window volatility, weak long-term trend) and holds a short call option, should they raise or lower the delta-hedging frequency? Why?
【译】若交易员判断市场即将进入均值回归状态（短窗口波动率高、长期趋势弱），且持有看涨期权空头，应提高还是降低delta对冲频率？为什么？
3. For a 6M × 1Y swaption at a current rate of 0.75%, why is receiver-side out-of-the-money implied volatility likely to be lower than payer-side? If the rate rose to 8%, how would this skew pattern be expected to change?
【译】对于当前利率为0.75%的6M×1Y swaption，为何receiver端虚值期权隐含波动率往往低于payer端？若利率升至8%，预计这一偏度形态会如何变化？
4. An expiry switch weighted vega-neutral ends up net long gamma. If the trader believes realized volatility will likely come in below expectations but the implied-volatility spread will still move as the view expects, how should they adjust the switch's weighting to express this view more precisely?
【译】按vega中性加权的expiry switch最终净多头gamma。若交易员认为已实现波动率很可能低于预期，但隐含波动率利差仍会按原判断变动，应如何调整switch的加权方式以更精确地表达这一观点？

---

## ⑨ Unit Summary

This unit established delta hedging as the core operating mechanism for trading volatility rather than direction, and used a complete three-scenario Eurodollar simulation to prove that post-delta-hedge P/L depends approximately only on realized volatility, not on underlying direction. It then exposed three real complexities — discontinuous hedging, skew feedback, and path dependence — that erode this simplified framework. Structural forces (GSE/mortgage-servicer hedging, callable issuance) determine the supply/demand balance at each point on the volatility surface; the direction of rate skew itself depends on the current rate level (near-zero rates suppress receiver-side volatility); and volatility spread trades (expiry/tail switches) use vega-neutral or gamma-neutral weighting to strip sensitivity to the overall volatility level — at the cost of having to track both risk parameters at once. This closely mirrors U20's curve-spread methodology and lays the groundwork for U25's lattice valuation and Greek management of bonds with embedded options.

【译】本单元把delta对冲确立为"交易波动率而非方向"的核心操作机制，用一个完整的三情景Eurodollar期权模拟案例证明delta对冲后P/L近似只取决于已实现波动率、与标的方向无关，同时揭示非连续对冲、偏度反馈、路径依赖三大现实复杂性如何侵蚀这一简化框架。GSE/按揭服务商对冲、可赎回债发行等结构性力量决定了波动率曲面在不同期限段的供需失衡；利率偏度的方向本身取决于当前利率水平(近零利率压制receiver方向波动率)；波动率利差交易(expiry switch/tail switch)通过vega中性或gamma中性两种不同权重剥离对波动率整体水平的敏感度，代价是必须同时追踪两套风险指标——这与U20曲线利差交易方法论高度呼应，也为U25展开含权债券的格架法估值与希腊字母管理做好了准备。

---

## ⑩ Next Unit Preview

U25 applies the entire M7 option-pricing and Greek language back to fixed-income securities themselves. Through Fabozzi Ch.40's interest-rate lattice, it develops the full valuation process for bonds with embedded options (callable, putable): how to calibrate the lattice so it prices option-free bonds exactly, how to decide at every lattice node whether the embedded option is exercised, how to invert the market price to the option-adjusted spread (OAS), and how to compute "effective duration" and "effective convexity" from the lattice so the interest-rate risk of an embedded option is correctly captured — the final methodological loop that closes the negative-convexity intuition from U3/U7/U8.

【译】U25将把整个M7建立的期权定价与Greeks语言，应用回固定收益证券本身——通过Fabozzi Ch.40的利率格架法，系统展开含权债券(可赎回、可回售)的完整估值流程：如何校准格架使其对无期权债券精确定价、如何在格架每个节点上判断行权与否、如何从市场价格反推期权调整利差(OAS)，以及如何用格架法计算"有效久期"与"有效凸性"以正确捕捉嵌入期权对利率风险的影响——是本模块理论与U3/U7/U8已建立的负凸性直觉之间最终的方法论闭环。
