# U23. Interest Rate Option Products: Caps/Floors & Swaptions

**Module**：M7 Interest Rate Options & Volatility ｜ **Est. Time**：55 min ｜ **Source**：Jha Ch.10 *Interest Rate Options and Trading Volatility* (excerpts: Interest Rate Options / Embedded Options and Hedging / More Exotic Structures / Yield Curve Spread Options / Forward Volatility / Caps versus Swaptions) + Fabozzi Ch.65 *Interest-Rate Caps and Floors* + Fabozzi Ch.63 (excerpt: Valuing Swaptions)

---

## ① Prerequisites & Learning Objectives

After this unit, you should master the three-way classification of the rate-options market, understand how caplets/floorlets combine into caps/floors and the 1×3 notation, be able to work a premium-amortization calculation, understand collar/corridor construction and the zero-cost mechanism, master swaption terminology and its distinction from cap/floor's multilook structure, understand the correspondence between embedded and stand-alone options, and understand the wedge relationship between caps/floors and swaptions.

【译】学完本单元，你应掌握利率期权市场的三分类框架、理解caplet/floorlet如何组合成cap/floor及"1×3"记号、能完成一笔真实cap/floor结构的权利金摊销计算、理解collar与corridor的构造及零成本机制、掌握swaption的receiver/payer术语与expiry×tail记号及其与cap/floor多look结构的本质区别、理解嵌入期权与独立期权之间的对应关系，并理解cap/floor与swaption之间的wedge关系及其定价含义。

- Master the three-way classification framework for the interest rate options market: short-end interest rate options, long-end interest rate options, and exotic/hybrid structures
【译】掌握利率期权市场的三分类框架：短端利率期权、长端利率期权，以及奇异/混合结构
- Understand the construction logic linking caplets/floorlets to caps/floors, and master the "1×3" notation
【译】理解caplet/floorlet组合成cap/floor的构造逻辑，掌握"1×3"记号
- Be able to independently work through a premium-amortization calculation for a real cap/floor structure
【译】能独立完成真实cap/floor结构的权利金摊销计算
- Understand how collars and corridors are constructed and the "zero-cost" mechanism
【译】理解collar与corridor的构造方式及"零成本"机制
- Master swaptions' receiver/payer terminology and "expiry×tail" notation, and the essential distinction from cap/floor's "multilook vs. single-look" structure
【译】掌握swaption的receiver/payer术语与"expiry×tail"记号，理解其与cap/floor"多look vs 单look"结构的本质区别
- Understand the correspondence between embedded options (callable mortgage bonds, agency bonds) and stand-alone options
【译】理解嵌入期权（可赎回按揭债券、机构债）与独立期权之间的对应关系
- Understand the "wedge" relationship between caps/floors and swaptions and its pricing implications
【译】理解cap/floor与swaption之间的"wedge"关系及其定价含义

---

## ② Core Textbook Conclusions

【Core Textbook Conclusion】
【译】原文核心结论

**The interest rate options market's three-way classification** (Jha): ① **Short-end interest rate options** — caps/floors (OTC, linked to short-end reference rates such as 3M LIBOR) and Eurodollar options (exchange-listed); ② **Long-end interest rate options** — swaptions (OTC, with a swap as the underlying) and Treasury futures options (exchange-listed); ③ **Exotic/hybrid structures** — less liquid products that can serve more customized needs (Bermudan swaptions, range accrual notes, and the like). This classification is organizational, and the boundaries aren't absolute.
【译】利率期权市场三分类（Jha）：①短端利率期权——caps/floors（场外，挂钩3M LIBOR等短端参考利率）与Eurodollar期权（交易所挂牌）；②长端利率期权——swaptions（场外，标的为互换）与国债期货期权（交易所挂牌）；③外来/混合结构——流动性较低但可满足更定制化需求的产品（Bermudan swaptions、区间累积票据等）。这一分类是组织性的，边界并不绝对。

**The construction of caplets/floorlets and caps/floors**: a caplet is a single option on some period's short-end rate (e.g. 3M LIBOR) at a future expiry date — the version that benefits from a rate rise is called a caplet, and the one that benefits from a decline is a floorlet; stringing together a series of caplets with consecutive expiry dates constitutes a **cap** (and likewise for a floor), with each individual caplet expiring independently and having no effect on the others — a structure highly similar to the Eurodollar strip concept discussed in U18/U20, the difference being that each leg of a cap has only a one-sided payoff. **"1×3" cap** notation means the cap starts accruing in 1 year and the string of caplets spans 2 years (3 − 1) (a **spot-starting cap** if it starts accruing now, a **forward-starting cap** if it starts accruing at some point in the future). Because a cap's "at-the-money" strike is the average of each caplet's at-the-money strike, a cap's strike is an **average value**, so it's possible for a situation to arise where "not a single individual caplet is actually at-the-money." A cap/floor's underlying isn't limited to 3M LIBOR either — it can be a CMS rate or another floating rate.
【译】Caplet/Floorlet与Cap/Floor的构造：caplet是对某一期短端利率（如3M LIBOR）在未来某一到期日的单次期权，受益于利率上升的称为caplet，受益于下降的称为floorlet；把一系列到期日相接的caplet串联即构成cap（floor同理），每一档caplet独立到期、互不影响，这与U18/U20讨论的欧洲美元strip概念高度相似，区别在于cap每一档只有单边payoff。"1×3" cap记号表示cap在1年后起息、caplet串联跨度2年（3－1）（spot-starting cap若从当前起息，forward-starting cap若从未来某一时点起息）。由于cap的"平值"行权价是各caplet平值行权价的平均，cap的行权价是一个平均值，因此可能出现"没有一档caplet真正处于平值"的情形。Cap/floor的标的也不限于3M LIBOR，可以是CMS利率等其他浮动利率。

**A real market cap/floor case (Fabozzi's original figures)**: on February 11, 2009, an asset manager bought a **floor** with EUR 10,000,000 notional, a 4-year term, and a 1.5% strike, to protect a floating-rate asset linked to 3M EURIBOR. On any reset date when 3M EURIBOR falls below 1.5%, the floor's positive payoff offsets the loss on the asset side. If the floor's premium is 40bp, and ignoring discounting effects, the **annualized amortized cost is roughly 10bp** (40bp ÷ 4 years), so the effective floor level drops to **1.5% − 0.10% = 1.40%** (a rigorous calculation should divide the premium by the annuity factor spanning the floor's life rather than simply dividing evenly, but this is simplified here).
【译】真实市场cap/floor案例（Fabozzi原始数值）：2009年2月11日，某资产管理人为其挂钩3M EURIBOR的浮息资产买入名义本金EUR 10,000,000、期限4年、行权价1.5%的floor。每逢重置日3M EURIBOR低于1.5%时，floor的正payoff抵消资产端收益的损失。若floor权利金为40bp，忽略贴现效应，则年化摊销成本约为10bp（40bp÷4年），实际有效floor水平降至1.5%－0.10%＝1.40%（严谨算法应将权利金除以覆盖floor存续期的年金因子而非简单等分，但此处简化处理）。

**Collars and corridors**: a **collar** simultaneously buys a cap (floor) and sells a floor (cap) with the same expiry, reference rate, and notional but a different strike — both legs are usually out-of-the-money; when the cap's premium exactly equals the floor's premium, it's called a **zero-cost collar** — the borrower is thereby protected above the cap strike, but also gives up the benefit of rates falling below the floor strike, continuing to pay the floating rate between the two strikes, with cash flows outside the two strikes exactly equivalent to a pay-fixed-receive-floating swap. A **corridor**, on the other hand, sells a cap at a higher strike to subsidize the cost of buying a cap at a lower strike, giving the investor protection only between the two strikes; if the cost is fully hedged by adjusting the notional size of the higher-strike cap, then once rates break through the higher strike, the mismatch in notional between the two legs leaves the position unprotected.
【译】Collar与Corridor：Collar是同时买入cap（floor）并卖出到期日、参考利率、名义本金相同但行权价不同的floor（cap），通常两者都是虚值期权；当cap权利金恰好等于floor权利金时称为零成本collar(zero-cost collar)——借款人因此被保护于cap行权价以上，但也放弃了利率跌破floor行权价的收益，在两个行权价之间则继续支付浮动利率，两个行权价以外的现金流与一笔支付固定收浮动的互换完全等价。Corridor则是用卖出一档更高行权价的cap来补贴买入一档较低行权价的cap的成本，投资者仅在两个行权价之间获得保护；若通过调整高行权价cap的名义本金规模来完全对冲成本，则利率一旦突破高行权价，会因两腿名义本金不匹配而失去保护。

**Hybrid structures** (Fabozzi): ① **Conditioned premium cap/floor** — the buyer pays the premium (as a proportion of notional) only if the option ends up in-the-money; if the reference rate never breaches the strike, the buyer pays no premium at all; ② **Chooser cap/floor** — protects only up to an agreed number of exercise events, losing protection beyond that count, with the premium cheaper because the scope of protection is limited; ③ **Reset strike cap/floor** — carries a secondary strike, and when the reference rate touches that secondary strike level, the actual strike for that period is reset to that secondary level.
【译】混合结构（Fabozzi）：①条件权利金cap/floor(conditioned premium cap/floor)——买方只在期权实值时才支付权利金（按名义本金比例），若参考利率从未突破行权价，买方无需支付任何权利金；②选择型cap/floor(chooser cap/floor)——只保护约定次数以内的行权事件，超过约定次数则失去保护，权利金因保护范围受限而更便宜；③重置行权价cap/floor(reset strike cap/floor)——设有次级行权价，当参考利率触及次级行权价水平时，当期的实际行权价被重置为该次级水平。

**Eurodollar options and midcurve structures** (Jha): exchange-listed Eurodollar options are the exchange-traded counterpart to a caplet, quoted with strikes in increments of 0.125 (i.e. 12.5bp), with premiums quoted in "ticks" worth \$25 each; they use American-style exercise (whereas caps/floors are usually European). **Midcurve options** are a structure whose expiry is near-term but whose underlying is linked to a further-out contract — for example, a standard option expires and settles against the rate on the current (spot) contract, whereas a midcurve option, with almost the same expiry date, settles against the rate on a contract expiring **one year later** (a red midcurve) or **two years later** (a green midcurve), giving investors a tool to express a view on a further-out Eurodollar rate without actually having to buy a long-dated option.
【译】Eurodollar期权与midcurve结构（Jha）：交易所挂牌的Eurodollar期权是caplet的交易所对应物，行权价以0.125（即12.5bp）为增量报价，权利金以"跳"报价、每跳\$25；采用美式行权（cap/floor则通常为欧式）。Midcurve期权是一类到期日临近但标的挂钌于更远期合约的结构——例如标准期权到期结算于当期（现货）合约的利率，而midcurve期权在几乎同一到期日结算于一年后（red midcurve）或两年后（green midcurve）到期的合约利率，为投资者提供了无需真正买入长期期权即可对更远期Eurodollar利率表达观点的工具。

**Swaption terminology and Treasury futures options**: swaptions use **receiver/payer** terminology rather than call/put — a receiver swaption grants the right to enter a "receive-fixed" swap position at expiry (benefiting from a rate decline), and a payer swaption grants the right to enter a "pay-fixed" position (benefiting from a rate rise). The notation is **"expiry × tail"** (e.g. 1Y×2Y means expiring in 1 year, entering a 2-year swap), with the expiry portion called **expiry** and the underlying-tenor portion called **tail** — a contrast with cap/floor's "1×3" notation (which marks the total span). A swaption is assessed for exercise only **once**, at expiry (**single-look**), unlike cap/floor's **multilook** structure; the strike is a single swap rate, with no "averaging" concept like a cap has. The premium is typically quoted in bp of notional (each bp equals \$10,000 per \$100mm notional). Treasury futures options are likewise exchange-listed and expire quarterly, quoted in **1/64ths of a point**, where 1/64 point = \$1,000/64 = **\$15.625**; for example, a premium quote of "1-02" equals $1\times1{,}000+2\times15.625=\$1{,}031.25$.
【译】Swaption术语与国债期货期权：swaption使用receiver/payer而非call/put术语——receiver swaption赋予到期进入"收固定"互换头寸的权利（受益于利率下降），payer swaption赋予进入"付固定"头寸的权利（受益于利率上升）。记号为"到期×标的"（如1Y×2Y表示1年后到期、进入2年期互换），到期部分称为expiry，标的部分称为tail——与cap/floor的"1×3"记号（总跨度记号）形成对照。Swaption只在到期日单次评估是否行权（single-look），区别于cap/floor的multilook结构；行权价是一个互换利率，不存在cap那样的"平均"概念。权利金通常以名义本金的bp形式报价（每bp对应\$100mm名义本金\$10,000）。国债期货期权同样交易所挂牌、按季度到期，报价单位为64分之一点，1/64点＝\$1,000/64＝\$15.625；例如权利金"1-02"即 $1\times1{,}000+2\times15.625=\$1{,}031.25$。

**Embedded options and hedging** (Jha): the issuer of a callable/prepayable bond naturally holds a "long call on rates" position (technically, long a Bermudan receiver swaption) — when rates fall, the issuer can refinance at a lower cost and so calls the bond early; the holder sits on the symmetric short side. Fixed-rate mortgages are the largest group of embedded options, with homeowners holding the right to refinance at any time; an agency callable bond's option characteristics (such as **3NC1** bonds issued by Fannie Mae/Freddie Mac — 3-year bonds, non-callable in year one, callable every six months thereafter) roughly correspond to a **1Y×2Y swaption** (matching both the exercise date and the remaining tenor). There are two paths for hedging an embedded option: ① **Dynamic hedging** — continuously adjusting the rate-hedge position as the asset's duration changes (equivalent to delta-hedging a stand-alone option, with cost rising as volatility rises); ② **Hedging with another option** — typically a swaption or Treasury futures option, matching **Gamma** rather than duration, which greatly reduces the operational intensity of dynamic hedging at the cost of an upfront premium.
【译】嵌入式期权与对冲（Jha）：可赎回/可提前偿还债券的发行人天然持有一个"long call on rates"头寸（技术上是long a Bermudan receiver swaption）——利率下降时发行人可用更低成本再融资，因而提前赎回；持有人则处于对称的空头方。固定利率按揭是最大的嵌入期权群体，购房者持有随时再融资的权利；机构可赎回债券（如Fannie Mae/Freddie Mac发行的3NC1，即3年期、首年不可赎回、此后每半年可赎回一次的债券）的期权特征则近似对应一笔1Y×2Y swaption（到期时点与剩余期限均对应）。对冲嵌入期权有两条路径：①动态对冲——随资产久期变化持续调整利率对冲头寸（等价于对stand-alone期权做delta对冲，成本随波动性上升而上升）；②用另一份期权对冲——通常用swaption或国债期货期权，匹配的是Gamma而非久期，优点是大幅降低动态对冲的操作强度，代价是需要前期支付权利金。

**Caps versus swaptions (the book's original framework, corroborated by Fabozzi's "wedge" concept)**: a cap is essentially a bundle of independent caplets, and its volatility can be understood as the **average volatility** of a series of underlying 3M LIBOR forward rates; a swaption, by contrast, is a **single** option on one composite rate (the swap rate, itself already some kind of average of a series of forward LIBOR rates), and its volatility is "the volatility of the average rate." The difference between the two is therefore related to the **correlation** among the basket of forward rates (the variance of a sum of variables = the sum of the individual variances + the covariance terms), but because caplet and swaption expiry structures don't fully correspond, this correlation factor is very hard to directly monetize in practice; the more practically relevant drivers of the cap/swaption spread are the shape of the volatility surface (a cap has a longer "expiry" span and a shorter "underlying tenor" relative to a matched swaption) and structured-product hedging flows (for example, when issuance of LIBOR range accrual notes picks up, dealers tend to sell caps to hedge, pressuring cap volatility lower relative to swaption volatility). Fabozzi formally names the combination of holding a long (short) cap/floor together with a matched short (long) swaption a **wedge**, with common examples including "a 2×4 cap/floor straddle against a 2Y2Y receiver/payer straddle" and "5×10 against 5Y5Y"; and confirms formulaically that a swaption can be viewed as **an option on a basket of forward rates**, while a cap/floor is **a basket of options on individual forward rates** — exactly matching Jha's description, a rare, almost word-for-word cross-validation between the two books.
【译】Caps versus Swaptions（书中原始框架，与Fabozzi的"wedge"概念相互印证）：cap本质上是一揽子独立caplet的组合，其波动率可理解为标的一系列3M LIBOR远期利率的平均波动率；swaption则是对一个综合利率（互换利率，本身已是一系列远期LIBOR的某种平均）的单一期权，其波动率是"平均利率的波动率"。两者的差异因此与一揽子远期利率之间的相关性有关（多变量之和的方差＝各自方差之和＋协方差项），但由于caplet与swaption的到期结构不完全对应，这一相关性因子在实务中很难被直接monetize；驱动cap/swaption利差的更实际因素是波动率曲面的形状（cap相对匹配swaption有更长的"到期"跨度、更短的"标的期限"）以及结构化产品对冲流（例如LIBOR区间累积票据发行放量时，做市商倾向于卖出cap对冲，压低cap相对swaption的波动率）。Fabozzi将同时持有cap/floor多头（空头）与匹配的swaption空头（多头）的组合正式命名为wedge，常见品种包括"2×4 cap/floor straddle 对 2Y2Y receiver/payer straddle"和"5×10对5Y5Y"；并从公式上确认，swaption可视为一揽子远期利率的期权，而cap/floor是一揽子对单个远期利率的期权——与Jha的描述完全一致，是两本书罕见的、几乎逐字吻合的交叉验证。

---

## ③ Formula Reference

**Worked Example ①: Cap/floor premium amortization (Fabozzi's original figures)**

【译】工作案例①：Cap/Floor权利金摊销（Fabozzi原始数字）。

EUR 10,000,000 notional, 4-year term, 1.5%-strike floor, 40bp premium (simplified, ignoring discounting):
$$
\text{Annualized amortized cost}=\frac{40\text{bp}}{4\text{ years}}=10\text{bp/year}
$$
$$
\text{Effective floor level}=1.5\%-0.10\%=1.40\%
$$

【译】欧元1000万名义本金，4年期，行权价1.5%的floor，权利金40bp（简化，忽略贴现）：年化摊销成本=40bp/4年=10bp/年；有效floor水平=1.5%-0.10%=1.40%。

**Worked Example ②: Treasury futures option premium quote conversion (the book's original figures)**

【译】工作案例②：国债期货期权权利金报价换算（书中原始数字）。

Premium quote "1-02":
$$
1\times\$1{,}000+2\times\$15.625=\$1{,}031.25
$$
If the quote is "1-02+" (an additional half of a 1/64):
$$
1\times\$1{,}000+2.5\times\$15.625=\$1{,}039.06
$$

【译】权利金报价"1-02"：代入得$1,031.25。若报价为"1-02+"（额外加1/64的一半）：代入得$1,039.06。

**Worked Example ③: The construction logic of a wedge (illustrative derivation based on the book's correlation framework)**

【译】工作案例③：Wedge的构建逻辑（基于书中相关性框架的示例推导）。

Let the pairwise correlation coefficient across the forward rates covered by a caplet chain, for some given "expiry×tail" combination, be $\rho$. By the additivity of variance, the variance of the **sum** of the basket of forward rates (the approximate construction corresponding to a swaption's underlying) is:
$$
\text{Var}\left(\sum_i f_i\right)=\sum_i\text{Var}(f_i)+\sum_{i\neq j}\text{Cov}(f_i,f_j)
$$
When $\rho=1$ (perfectly positively correlated), "the average volatility of a basket of independent options" and "the volatility of a single option on the average rate" should converge, and the cap's and the swaption's implied volatilities should theoretically be very close; when $\rho<1$, diversification causes the swaption underlying's (the sum/average rate's) volatility to be **lower than** the average volatility of the cap's underlyings (the individual rates) — this is exactly the theoretical source of the price gap that wedge trades try to capture — though, as the book notes, this correlation factor is extremely hard to monetize precisely in practice because of the mismatch in expiry structures, and what actually drives wedge P&L is more often the shape of the volatility surface and structured-product hedging flows.

【译】设某"expiry×tail"组合下，caplet链所覆盖各远期利率两两之间的相关系数为$\rho$。由方差可加性，这一篮子远期利率之和（对应swaption标的的近似构造）的方差如上式。当$\rho=1$（完全正相关）时，"一篮子独立期权的平均波动率"与"对均值利率的单一期权波动率"理论上应趋同，cap与swaption的隐含波动率应非常接近；当$\rho<1$时，分散化效应使得swaption标的（利率之和/均值）的波动率*低于*cap各标的（单个利率）的平均波动率——这正是wedge交易试图捕捉的价差的理论来源——但正如书中所指出的，由于到期结构错配，这一相关性因子在实践中极难被精确变现，真正驱动wedge损益的往往是波动率曲面的形态与结构化产品对冲流。

---

## ④ Extended Content

【Extended Content】
【译】拓展补充内容

- **More exotic structures**: a **Bermudan swaption** allows exercise on multiple pre-agreed dates (typically every 6 months, matching most callable bonds' call windows), making it the closest-fitting tool for hedging a callable bond's embedded option — as rates change, the optimal exercise point also drifts, causing a Bermudan swaption's Gamma/Vega to display more complex dynamics than a standard European option (when rates fall, the receiver's effective maturity shortens, Gamma rises and Vega falls; when rates rise, the reverse happens). **Range accrual notes** accrue interest only when the reference variable (3M LIBOR or a curve spread) falls within an agreed range; after issuing them, dealers naturally hold a short position in the corresponding cap/floor or curve option and need to hedge it in the opposite direction in the market — the popularity of this kind of issuance can itself systematically affect the pricing level of cap relative to swaption, or of curve options relative to outright curve trades. A **yield curve spread option (YCSO)** is an option on the difference between two rates (such as 2s/10s) rather than a single rate, is cash-settled, and has a payoff that is a linear function of the spread's change — since it doesn't itself have the convexity a swap has, but hedging a YCSO requires a swap that does have that convexity, its strike needs a **convexity adjustment** relative to the unadjusted forward curve, a different manifestation of the same class of problem as the convexity bias in Eurodollar futures. A **forward volatility** trade, through a structure where "the premium is paid now, and the option activates at some future point at whatever the at-the-money strike is at that time," provides a tool for expressing a pure view on "how future implied volatility will change" without needing delta hedging.
【译】更多奇异结构：百慕大互换期权(Bermudan swaption)允许在多个事先约定的日期行权（通常每6个月一次，与多数可赎回债券的赎回窗口匹配），是对冲可赎回债券嵌入期权最贴合的工具——随利率变化，最优行权点也会漂移，导致百慕大互换期权的Gamma/Vega呈现比标准欧式期权更复杂的动态（利率下降时，receiver的有效到期日缩短，Gamma上升、Vega下降；利率上升时则相反）。区间累积票据(range accrual notes)仅在参考变量（3个月LIBOR或曲线利差）落在约定区间内时才计息；发行此类票据后，做市商自然持有对应cap/floor或曲线期权的空头头寸，需在市场上反向对冲——这类发行的热度本身就可能系统性影响cap相对swaption、或曲线期权相对直接曲线交易的定价水平。收益率曲线利差期权(YCSO)是对两个利率之差（如2s/10s）而非单一利率的期权，现金结算，payoff是利差变动的线性函数——由于其本身不具备互换所具有的凸性，但对冲YCSO需要用到具有凸性的互换，其执行价相对未调整的远期曲线需要做凸性调整，这与欧洲美元期货凸性偏差属于同一类问题的另一种表现形式。远期波动率(forward volatility)交易通过"权利金现在支付、期权在未来某时点以届时的平价执行价激活"的结构，提供了一种无需delta对冲即可纯粹表达"未来隐含波动率将如何变化"这一观点的工具。
- **The choice of embedded-option hedging method echoes U8's mortgage-hedging framework**: this unit's "dynamic hedging vs. hedging with an option" dichotomy is two sides of the same coin as U8's framework for dynamically adjusting mortgage/agency-bond duration — U8 focuses on "what instrument to use to adjust exposure," while this unit adds the alternative path of "adjusting exposure with another option rather than a cash bond/swap," and explicitly notes that the two target different matching goals (duration matching vs. Gamma matching).
【译】嵌入期权对冲方式的选择呼应U8的按揭对冲框架：本单元"动态对冲 vs 用期权对冲"的二分法，与U8动态调整按揭/机构债久期的框架是同一枚硬币的两面——U8聚焦"用什么工具调整敞口"，本单元补充了"用另一期权而非现券/互换调整敞口"这一替代路径，并明确指出两者的匹配目标不同（久期匹配 vs Gamma匹配）。

---

## ⑤ Market Practice Notes (Trading Desk / Portfolio Management View)

【Market Practice Note】
【译】市场实务注释

- **Product liquidity tiering is the first step in product selection**: swaptions and Eurodollar/Treasury futures options are among the most liquid interest rate option categories globally, while a large group of remaining "catalogue" products (CMS caps, range accrual notes, YCSOs, forward volatility) have progressively lower liquidity and progressively higher transaction costs — in practice, choosing which product to use to express a view must first weigh liquidity and counterparty availability, not just the theoretically optimal structure.
【译】产品流动性分层是产品选择的第一步：swaption与欧洲美元/国债期货期权是全球流动性最好的利率期权品类之一，而其余一大批"目录型"产品（CMS cap、区间累积票据、YCSO、远期波动率）流动性依次递减、交易成本依次递增——实务中选择用哪种产品表达观点，首先要权衡流动性与交易对手可得性，而非仅看理论上最优的结构。
- **A pickup in range accrual note issuance is an observable, trackable practical signal**: the book explicitly notes that after dealers issue LIBOR range accrual notes, the resulting natural short cap/floor position needs hedging — periods of heavy structured issuance of this kind often correspond to a systematic pressuring-down of cap volatility relative to swaption volatility — closely tracking the structured-product issuance calendar is part of a professional interest rate options desk's routine "attribution" work, consistent with U20's conclusion that "spread-trading desks need attribution, not pure prediction."
【译】区间累积票据发行升温是一个可观测、可跟踪的实务信号：书中明确指出，做市商发行LIBOR区间累积票据后，由此产生的天然cap/floor空头需要对冲——此类结构化发行密集的时期，往往对应cap波动率相对swaption波动率被系统性压低——密切跟踪结构化产品发行日历，是专业利率期权交易台日常"归因"工作的一部分，与U20"利差交易台需要归因、而非单纯预测"的结论一致。
- **The choice of how to hedge an embedded option is a genuine cost-benefit trade-off**: the book stresses that hedging an embedded option with an option (rather than dynamic delta hedging) can greatly reduce operational intensity and transaction costs in volatile markets, at the cost of an upfront premium outlay — if realized volatility later comes in lower than expected, buying the option hedge will look, in hindsight, like "overpaying"; there's no universally correct answer to this trade-off, it depends on your view of the future volatility path and the institution's own risk appetite.
【译】如何对冲嵌入期权是一项真实的成本收益权衡：书中强调，用期权（而非动态delta对冲）对冲嵌入期权，能在波动市场中大幅降低操作强度与交易成本，代价是需要预付权利金——若之后已实现波动率低于预期，事后看买入期权对冲会显得"多付了钱"；这一权衡没有普适的标准答案，取决于对未来波动率路径的判断以及机构自身的风险偏好。

---

## ⑥ China Market Comparison

This section covers three areas: the still-limited size of domestic cap/floor and swaption markets, Treasury futures options as the closest domestic counterpart to this unit's exchange-listed products, and how domestic embedded-option hedging relies more on dynamic hedging than on hedging with another option.

【译】本节涵盖三方面：境内cap/floor与swaption市场规模仍然有限、国债期货期权作为本单元场内产品最直接的境内对应，以及境内嵌入期权对冲更依赖动态对冲而非用另一期权对冲。

- **Domestic cap/floor and swaption markets remain limited in size**: the domestic OTC interest rate options market linked to SHIBOR or LPR has far fewer participants and much smaller trading volumes than the USD market, and exists more often indirectly, embedded within structured deposits/wealth-management products, rather than as the freestanding, independently quotable and tradable caps/floors or swaptions this unit discusses — meaning the analytical framework this unit covers (using cap/floor premium amortization to calculate the effective rate-protection level) is more commonly seen domestically on the product-design side (the issuer's perspective) than in a scenario where investors can directly buy and sell a listed product.
【译】境内cap/floor与swaption市场规模仍然有限：挂钩SHIBOR或LPR的境内场外利率期权市场，参与者数量与交易量远小于美元市场，且更多以嵌入结构性存款/理财产品的间接形式存在，而非本单元讨论的、可独立报价交易的cap/floor或swaption——这意味着本单元介绍的分析框架（用cap/floor权利金摊销计算有效利率保护水平）在境内更常见于产品设计端（发行人视角），而非投资者可直接买卖挂牌产品的场景。
- **Treasury futures options are the domestic product that most closely corresponds to this unit's exchange-listed products**: CFFEX has progressively rolled out 2-year, 5-year, and 10-year Treasury futures options since 2020, and its quoting mechanism and strike-increment design reference the mature market's Treasury futures options framework — making it the product where domestic investors can most readily transplant this unit's "exchange-listed options vs. OTC options" comparison framework.
【译】国债期货期权是本单元场内产品最直接的境内对应：中金所自2020年起陆续推出2年期、5年期、10年期国债期货期权，其报价机制与执行价间距设计参考了成熟市场的国债期货期权框架——是境内投资者最容易移植本单元"场内期权 vs 场外期权"对比框架的产品。
- **The domestic counterpart to embedded-option hedging demand**: domestic callable bonds (especially the "call option" clauses in bank capital-replenishment instruments and the "N+1" structure in some perpetual bonds) likewise constitute an embedded option for the issuer, but because the depth of the domestic OTC swaption market is limited, institutions' hedging of this kind of embedded option relies more on dynamically adjusting cash-bond/interest-rate-swap positions (corresponding to this unit's "dynamic hedging" path) rather than "hedging with another option" (corresponding to path ②) — a sharp contrast with the U.S. market.
【译】嵌入期权对冲需求的境内对应：境内可赎回债券（尤其是银行资本补充工具中的"赎回权"条款与部分永续债的"N+1"结构）同样构成发行人的嵌入期权，但由于境内场外swaption市场深度有限，机构对这类嵌入期权的对冲更依赖动态调整现券/利率互换头寸（对应本单元的"动态对冲"路径），而非"用另一期权对冲"（对应路径②）——与美国市场形成鲜明对比。

---

## ⑦ Key Distinctions

| Concept pair | Key distinction |
|---|---|
| Cap/Floor (multilook) vs. Swaption (single-look) | A cap/floor is made up of multiple independent caplets/floorlets, each period assessed for exercise on its own; a swaption is assessed only once at expiry, with a strike that is a single swap rate rather than an average of period-by-period rates |
| Cap/Floor "1×3" notation vs. Swaption "1Y×2Y" notation | The former records the start-accrual year and the total-span endpoint (span = 3 − 1 = 2 years); the latter records the expiry and the tail (underlying tenor) — the numbers mean different things in each and the two notations cannot be used interchangeably |
| Collar vs. Corridor | A collar sells an option on the opposite side (e.g. selling a floor) to fund a purchased cap, with different exposure on either side of the protected range; a corridor sells an option on the same side at a higher strike (selling a higher-strike cap) to fund a purchased lower-strike cap — essentially narrowing the width of the protected range rather than switching direction |
| Eurodollar options (American) vs. Cap/Floor (European) | The former are exchange-listed and can be exercised at any point before expiry; the latter trade OTC and can only be exercised on their respective expiry dates — even though both are short-end interest rate options, their exercise mechanics are fundamentally different |
| Dynamic hedging of an embedded option vs. hedging an embedded option with an option | The former continuously adjusts the rate-instrument position as the asset's duration changes, equivalent to delta-hedging an option; the latter uses a swaption/Treasury futures option to match Gamma, reducing operational frequency at the cost of an upfront premium |

---

## ⑧ Discussion Questions / Practice Problems

1. A "2×5" cap starts accruing and matures how many years out, respectively? How many caplets does it cover (assuming quarterly resets)?
2. Given a floor premium of 60bp and a 3-year term, ignoring discounting effects, what is the simplified amortized annual cost in bp? If the floor's original strike was 2.0%, what is the effective floor level?
3. Why does a pickup in range accrual note issuance systematically depress cap implied volatility relative to swaption implied volatility, rather than the reverse?
4. Why does a 3NC1 agency bond roughly correspond, in exercise structure, to a 1Y×2Y receiver swaption? If it were instead a 3NC2 (non-callable for the first 2 years), what swaption approximation would be the closer match?

---

## ⑨ Unit Summary

This unit applied U22's pricing language to concrete products: stringing caplets/floorlets together to form caps/floors (multilook) stands in sharp contrast to a swaption's single-look structure; collars/corridors showed how option combinations can compress protection costs; Eurodollar options, Treasury futures options, and midcurve structures rounded out the quoting conventions for exchange-listed instruments; the "dynamic hedging vs. option hedging" two-path framework for embedded options (mortgages, agency callable bonds) versus stand-alone options connects this module directly to the negative-convexity/duration-management framework already established in U3, U7, and U8; and the "wedge" relationship between caps/floors and swaptions is a rare example of the two source books converging on, and cross-validating, the same concept. This product-level language and structure are the direct prerequisite for U24's hands-on volatility-trading framework.

【译】本单元把U22的定价语言应用到了具体产品上：把caplet/floorlet串联成cap/floor（多look结构），与swaption的单look结构形成鲜明对比；collar/corridor展示了期权组合如何压缩保护成本；欧洲美元期权、国债期货期权、midcurve结构补全了场内产品的报价惯例；针对含权嵌入结构（按揭、机构可赎回债）与独立期权的"动态对冲 vs 期权对冲"两条路径框架，把本模块与U3、U7、U8已建立的负凸性/久期管理框架直接连接起来；cap/floor与swaption之间的"wedge"关系则是两书罕见地在同一概念上收敛、互相印证的范例。这套产品层面的语言与结构，是U24实操波动率交易框架的直接前提。

---

## ⑩ Next Unit Preview

U24 will shift from "what the products are" to "how to trade volatility itself" — extending U22's delta concept into the complete delta-hedging operational workflow with a worked example (a multi-scenario P&L simulation for a Eurodollar option), the relationship between implied and realized volatility, the three real-world complications of volatility trading (discrete hedging, skew feedback, path dependency), the structural forces driving volatility supply and demand (GSE and mortgage-servicer hedging, exotic-structure hedging desks), and interest rate skew and volatility spread trades (expiry switch/tail switch, comparing vega-neutral and gamma-neutral weighting).

【译】U24将从"产品是什么"转向"如何交易波动率本身"——把U22的delta概念扩展为完整的delta对冲操作流程，并配以工作案例（一份欧洲美元期权的多情景损益模拟）；讨论隐含波动率与已实现波动率的关系；波动率交易的三大现实复杂性（离散对冲、偏度反馈、路径依赖）；驱动波动率供需的结构性力量（GSE与按揭服务商对冲、异形结构对冲台）；以及利率偏度与波动率利差交易（expiry switch/tail switch，并比较vega中性与gamma中性两种加权方式）。
