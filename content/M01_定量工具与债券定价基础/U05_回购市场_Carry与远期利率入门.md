# U5. Repo Markets, Carry & an Introduction to Forward Rates

**Module**：M1 Quantitative Tools & Bond Pricing Fundamentals ｜ **Est. Time**：50 min ｜ **Source**：Jha Ch.2 *Bonds* (excerpts: Repo Markets / Bid Offer / Calculating P&L / Carry / Forward Rates / Rolldown-Slide / Curves and Spreads / Butterfly Trades) + Fabozzi Ch.8 (extension: bootstrapping the spot-rate curve)

---

## ① Prerequisites & Learning Objectives

After this unit, you should understand repo as collateralized borrowing and know the GC-vs-special distinction, be able to compute carry and connect it to the forward-spot gap, use rolldown to estimate a position's breakeven room under an unchanged curve, correctly apply curve/spread/butterfly trade terminology, and understand the bootstrapping principle behind building a spot-rate curve.

【译】学完本单元，你应理解回购作为抵押借贷的本质并掌握GC与特殊券的区别，能计算carry并将其与远期-即期利差联系起来，用rolldown估算曲线不变假设下头寸的盈亏平衡空间，正确运用曲线/利差/蝶式交易术语，并理解构建即期利率曲线背后的自举法原理。

- Understand that repo is, at its core, collateralized borrowing, and be able to distinguish repo from reverse repo, and the general collateral rate (GC rate) from a special
【译】理解回购本质上是抵押借贷，能区分正回购与逆回购，以及一般担保品利率(GC rate)与特殊券利率
- Be able to compute the carry from holding a bond (coupon income minus financing cost), and understand its equivalence to the forward-rate/spot-rate gap
【译】能计算持有债券的carry（票息收入减融资成本），理解其与远期利率/即期利率差的等价关系
- Understand rolldown/slide's static-curve assumption, and be able to use it to estimate the breakeven point for "how much the curve can move against you before you lose money"
【译】理解rolldown/slide背后曲线不变的假设，能用其估算"曲线朝不利方向移动多少才会亏损"的盈亏平衡点
- Master the standard market terminology for curve trades, spread trades, and butterfly trades, and be able to correctly apply the steepening/flattening and bull/bear prefixes
【译】掌握曲线交易、利差交易与蝶式交易的标准市场术语，能正确运用陡峭化/平坦化与牛市/熊市前缀
- Understand the principle behind bootstrapping a spot-rate curve, as the capstone to the book's formal pricing framework
【译】理解自举法构建即期利率曲线背后的原理，作为全书正式定价框架的收官内容

---

## ② Core Textbook Conclusions

【Core Textbook Conclusion】
【译】原文核心结论

**The repo market**: a repo (repurchase agreement) is, at its core, **collateralized borrowing** — the borrower (e.g. a hedge fund) pledges a bond to the lender (e.g. a bank/money fund) in exchange for cash, agreeing to buy it back later at a slightly higher price; the annualized price gap is the **repo rate**, also called the **financing rate**. Most Treasuries finance near the market benchmark **general collateral rate (GC rate)**; if a specific issue is in short supply — say, from short-covering or safe-haven demand — its repo rate can trade noticeably below the GC rate, and the issue is said to be **special**. "Reverse repo" is simply the same transaction described from the lender's side. A financing failure (either side failing to deliver on the agreed repurchase/return) is called a **repo fail** — normally low-risk given the collateral backing it, but capable of triggering a chain reaction of liquidity stress under extreme market conditions.
【译】回购市场：回购(repo, repurchase agreement)本质是抵押借贷——借款方（如对冲基金）把债券抵押给贷款方（如银行/货币基金）换取现金，约定到期按略高价格买回，价差年化后即回购利率(repo rate)，也叫融资利率(financing rate)。多数国债按接近市场基准的一般抵押品利率(general collateral rate, GC rate)融资；若某只券因空头回补/避险需求出现供不应求，其回购利率会明显低于GC利率，称为特殊券(special issue)。"逆回购"(reverse repo)是同一笔交易在放贷方视角的叫法。融资失败（一方未能按约定回购/返还）称为回购失败(repo fail)，正常情况下因抵押品担保而风险可控，但极端市场压力下会引发连锁流动性紧张。

**Bid/offer**: a dealer's bid is lower than its offer, and the gap is the market-making profit. U.S. Treasuries are quoted in 32nds (e.g. "112-10" means 112 + 10/32); the most liquid on-the-run issues can trade as tight as 0.5/32 bid/offer.
【译】买卖价差(bid/offer)：交易商买入价(bid)低于卖出价(offer)，差额是做市利润。美国国债按32分之几报价（如112-10表示112+10/32），流动性最好的新发券bid/offer可低至0.5/32。

**Carry**: the net cash income from holding an asset. For a bond, **carry = coupon income − financing cost**. Since long-end rates are usually higher than short-end financing rates, carry is usually positive, but it can turn negative when short rates exceed long rates (an inverted curve). The book gives a complete numeric example (a 5-year, 4%-coupon bond, price 102, modified duration 4.8, financing rate 1%, a 90-day window): coupon income of 0.989, financing cost of 0.255, for a pure carry of 0.734 (about 23.5/32), which converts to roughly 15.3bp/quarter in yield terms.
【译】Carry：持有资产的净现金收入。对债券而言，carry＝票息收入－融资成本。由于长端利率通常高于短端融资利率，carry通常为正，但短端利率高于长端时（曲线倒挂）carry可以为负。书中给出完整数值算例（5年期4%票息、价格102、修正久期4.8、融资利率1%、90天区间）：票息收入0.989，融资成本0.255，pure carry为0.734（约23.5/32），换算成收益率术语为15.3bp/季度。

**Forward rate**: the $T_1\times T_2$ forward rate is the rate — locked in today — for a period of length $T_2$ starting at time $T_1$. Its no-arbitrage pricing logic: an investor must be indifferent between "borrowing for $T_1$ and then for $T_2$" and "borrowing directly for $T_1+T_2$," or else arbitrage capital would push rates until that indifference held. **Mathematically, carry is equivalent to the forward yield minus the spot yield** — this is the most important unification of concepts in this unit: whether you compute it as "coupon minus financing cost" or as "forward yield minus spot yield," the answer should be the same.
【译】远期利率(Forward Rate)：$T_1\times T_2$远期利率，是"$T_1$时点开始、期限$T_2$"、今天就可以锁定的利率。其无套利定价逻辑是：投资者在"先借$T_1$期再借$T_2$期"与"直接借$T_1+T_2$期"之间必须无差异，否则套利资金会推动利率调整直至无差异点。Carry在数学上等价于远期收益率减即期收益率——这是本单元最重要的一次概念统一：无论用"票息-融资成本"算，还是用"远期收益率-即期收益率"算，结果应该一致。

**Rolldown/slide**: the "aging" effect of a bond — a 10-year bond, held for a year, becomes a 9-year bond; if the yield curve stays exactly where it is (the static-curve assumption) and that point on the curve sits below the 10-year point, the holder earns a price gain as the bond "slides down" to a lower point on the curve. Rolldown measures the breakeven room under the assumption that "the curve doesn't move at all": it tells you how far the yield curve can move against you before the position stops being profitable. **Carry + rolldown = the 3-month forward 9-year-9-month rate minus the spot 9-year-9-month rate** (the 10-year rate cancels out of the exact identity — see ③'s Equation 2.3 for the full derivation) — the book specifically flags that the market often uses "the 3-month forward 10-year rate minus the spot 10-year rate" as a simplifying approximation instead, since an odd maturity like 9-year-9-month is usually harder to find a quote for than a clean 10-year point, and that the steeper the curve — especially at the short end — the larger the error this approximation introduces.
【译】Rolldown/Slide：债券"老化"效应——一支10年期债券持有一年后变成9年期债券，如果收益率曲线保持不变（静态假设），且该点收益率低于10年点，则持有人因债券"滑落"到曲线更低的位置而获得价格收益。Rolldown度量的是"曲线保持完全不变"这一假设下的盈亏平衡空间：告诉你收益率曲线可以对你不利移动多少，头寸依然不亏钱。Carry+Rolldown＝3个月远期9年9个月利率－即期9年9个月利率（10年利率在精确恒等式中会相互抵消——完整推导见③公式2.3）——书中特别提醒，市场常用"3个月远期10年利率－即期10年利率"做近似简化，因为9年9个月这类零碎期限通常比10年这类整数期限更难找到报价，曲线越陡——尤其是短端——这一简化的误差越大。

**Curve trades and spread trades**: a two-legged trade across different tenors within the same market is called a **curve trade** — buying the long bond and selling the short bond, which lowers the spread's slope, is called a **flattener**; the reverse is a **steepener**. A two-legged trade in the same tenor across different markets is called a **spread trade** — like buying a corporate bond and selling a Treasury. Flattening/steepening is further qualified with an overall-direction prefix: **bear flattening** = both ends rise, but the short end rises more; **bull flattening** = both ends fall, but the long end falls more; **bear steepening** and **bull steepening** follow by analogy.
【译】曲线交易与利差交易：同一市场内不同期限的双腿交易叫曲线交易(curve trade)——买长券卖短券降低利差斜率叫平坦化(flattener)，反向操作叫陡峭化(steepener)；不同市场同期限的双腿交易叫利差交易(spread trade)——如买公司债卖国债。平坦化/陡峭化还要进一步用收益率整体方向前缀：熊平(bear flattening)＝两端利率都上升但短端升更多；牛平(bull flattening)＝两端利率都下降但长端降更多；熊陡(bear steepening)、牛陡(bull steepening)类推。

**Butterfly trade**: a three-legged trade — buying (selling) the middle tenor (the **belly**) and selling (buying) the two outer tenors (the **wings**). Selling the belly (belly-cheapening) bets the curve becomes more "humped"; buying the belly (belly-richening) bets the curve becomes smoother.
【译】蝶式交易(Butterfly Trade)：三腿交易，买（卖）中间期限（身体/belly）、卖（买）两侧期限（翅膀/wings）。卖出身体（belly-cheapening）押注曲线更"隆起"(humped)，买入身体（belly-richening）押注曲线更平滑。

---

## ③ Formula Reference

**The four objects on a rates curve, and how they connect**
Everything in this section is really *one* curve expressed four different ways, each derived from the more primitive one before it: the **discount factor** $X(t)$ (today's value of \$1 paid at time $t$) is the primitive; the **spot rate** is simply $X(t)$ re-expressed as a single compounded rate; the **par rate** is a cash-flow-weighted *average* of spot rates; and the **forward rate** is the *marginal* rate implied between any two points on the curve. What follows works through each of the four in turn — definition, a brief derivation showing where the formula comes from, and a worked example — then uses all four together to bootstrap an actual curve, and to price carry and rolldown.

【译】曲线上的四个对象及其相互关系：本节下文的一切，本质上都是"同一条曲线"的四种不同表达方式，每一种都由前一种更基础的表达推导而来：贴现因子$X(t)$（今天为时点$t$支付的1美元的现值）是最原始的对象；即期利率只是把$X(t)$重新表达为单一复利利率；平价利率是按现金流加权的即期利率*平均值*；远期利率则是任意两个曲线点位之间隐含的*边际*利率。下文依次展开这四者——定义、简要推导（说明公式从何而来）、算例——然后把四者结合起来，用于自举出一条实际曲线，并为carry与rolldown定价。

---

**Discount factors & spot (zero) rates**

【译】贴现因子与即期（零息）利率

The **spot rate** (zero rate) $s_n$ is the discount rate that correctly prices a single cash flow at time $n$ — the yield of a hypothetical $n$-year zero-coupon bond:
$$
X_n=\frac{1}{(1+s_n/2)^{2n}}
$$
where $X_n$ is the discount factor for time $n$. Spot rates are exactly the "zero-coupon rates" $R_1$/$R_2$ required as inputs to the no-arbitrage forward-rate formula below.

【译】即期利率（零息利率）$s_n$是能正确为单笔现金流（时点n）定价的贴现率——即假想的n年期零息债券的收益率：$X_n=1/(1+s_n/2)^{2n}$，其中$X_n$为时点n的贴现因子。即期利率正是下文无套利远期利率公式所要求输入的"零息利率"R1/R2。

**Brief derivation**: this formula is nothing more than the standard semiannual compound-interest relationship, inverted. \$1 invested today at rate $s_n$ for $n$ years, compounded semiannually, grows to $(1+s_n/2)^{2n}$ by time $n$; the discount factor is defined as *today's price of \$1 delivered at time $n$*, so it must be the reciprocal of that growth factor — $X_n=1/(1+s_n/2)^{2n}$ follows immediately.

【译】简要推导：这条公式不过是标准的半年复利增长关系式取倒数。今天投入1美元，按利率$s_n$半年复利增长n年，到时点n将增长为$(1+s_n/2)^{2n}$；而贴现因子的定义正是"今天为时点n支付的1美元定价多少"，因此必然是该增长因子的倒数——$X_n=1/(1+s_n/2)^{2n}$由此直接得出。

**Worked example: converting between spot rate and discount factor**
Using the semiannual-compounding definition above, suppose the 5-year spot rate is $s_5=4.20\%$. The 5-year discount factor is directly $X_5=1/(1+0.042/2)^{10}=1/(1.021)^{10}\approx0.8116$ — meaning \$1 promised in 5 years is worth about \$0.8116 today. Going the other way, if a 5-year zero-coupon instrument is observed trading at a price of 81.16 (per 100 face), first read off the discount factor $X_5=0.8116$, then invert the formula: $s_5=2\left[(1/X_5)^{1/10}-1\right]=2\left[(1/0.8116)^{0.1}-1\right]\approx4.20\%$. Rate-to-DF and DF-to-rate are simply inverses of each other, and converting freely between "a discount factor," "a zero rate," and "a zero-coupon price" is the single most common piece of desk-level mental math in curve work.

【译】速算案例：即期利率与贴现因子的互相转换：沿用上面的半年复利定义，假设5年期即期利率$s_5=4.20\%$。5年期贴现因子直接可得$X_5=1/(1+0.042/2)^{10}=1/(1.021)^{10}\approx0.8116$——即今天5年后到期的1美元约值0.8116美元。反过来，若观察到某只5年期零息工具的交易价格为81.16（面值100），先读出贴现因子$X_5=0.8116$，再反解公式：$s_5=2[(1/X_5)^{1/10}-1]=2[(1/0.8116)^{0.1}-1]\approx4.20\%$。利率→贴现因子与贴现因子→利率互为逆运算，能在"贴现因子""即期利率""零息价格"三者间自由换算，是曲线相关工作中交易台最常用的心算能力。

**The same conversion in continuous-compounding form (a fast approximation, not the exact pricing convention)**
For quick mental estimates — not for actual pricing, where the semiannual convention above is exact — desks often reach for the continuous-compounding shortcut introduced in U2③'s differential form of discounting: $X_n\approx e^{-s_n\cdot n}$, and inverting, $s_n\approx-\ln(X_n)/n$. Applied to the same example: $X_5\approx e^{-0.042\times5}=e^{-0.21}\approx0.8106$ — within about a tenth of a point of the exact semiannual value (0.8116) above, which is typical: the continuous approximation is fast but not exact, and the gap widens slightly at longer maturities and higher rate levels.

【译】用连续复利形式做同一换算（快速近似，非精确定价惯例）：若只需快速估算——而非实际定价（此时应使用上面精确的半年复利惯例）——交易台常借助U2③"贴现的微分形式"中引入的连续复利速算：$X_n\approx e^{-s_n\cdot n}$，反解得$s_n\approx-\ln(X_n)/n$。代入同一例子：$X_5\approx e^{-0.042\times5}=e^{-0.21}\approx0.8106$——与上面精确的半年复利值（0.8116）相差约十分之一个点，这是典型情形：连续复利近似速度快但不精确，期限越长、利率水平越高，误差略微扩大。

---

**Par rates**

【译】平价利率

The **par rate** $y_n$ is the coupon rate at which an $n$-year bond prices exactly at 100 today — i.e., the $c$ that solves the semiannual bond-pricing formula of U2③ with $P=100$ and $c=y_n$. Almost every quoted market curve (Wind's 中债收益率曲线, a Treasury's daily curve) is a **par curve**, not a spot curve.

【译】平价利率$y_n$是使一支n年期债券今日恰好定价为100的票息率——即代入U2③半年付息定价公式、令P=100、c=$y_n$后求解出的那个c。几乎所有市场公开报价的曲线（Wind中债收益率曲线、国债每日收益率曲线）都是平价曲线，而非即期曲线。

**Brief derivation**: solve U2③'s bond-pricing equation directly for the coupon $c$ that forces the price to equal 100, using the discount factors $X_1,\dots,X_{2n}$ from the spot-rate curve above:
$$
100=\frac{c}{2}\sum_{t=1}^{2n}X_t+100\,X_{2n}
\;\Longrightarrow\;
y_n=c=\frac{100\left(1-X_{2n}\right)}{\dfrac{1}{2}\displaystyle\sum_{t=1}^{2n}X_t}
$$
this is exactly the "par rate is a blend of the underlying spot/discount curve" idea below, made explicit — and it's also precisely the equation the bootstrapping recursion further down runs *in reverse* (there, $y_n$ is known from the market and the equation is solved for the unknown $X_{2n}$ instead).

【译】简要推导：直接从U2③的债券定价方程出发，用上面即期利率曲线给出的贴现因子$X_1,...,X_{2n}$，求解使价格恰好等于100的票息c：100=(c/2)Σ$X_t$+100$X_{2n}$，解得$y_n=c=100(1-X_{2n})/[(1/2)\sum X_t]$——这正是下文"平价利率是底层即期/贴现曲线的一种混合"这一说法的显式写法，也正是后文自举递推所求解的同一方程的反向版本（那里$y_n$是市场已知量，方程反过来求解未知的$X_{2n}$）。

**Why par rate and spot rate diverge once the curve isn't flat**: a par bond's price blends *all* of its cash flows together, so the par rate is effectively a **weighted average of the spot rates** across every one of the bond's coupon dates (weighted by each cash flow's discounted size). On an upward-sloping curve, the bond's earlier (shorter-tenor) cash flows get discounted at *lower* short-end spot rates, which pulls the blended par yield *below* the pure long-tenor spot rate — so spot rates run **above** par rates at the same maturity, with the gap widening the longer the tenor and the steeper the curve. Only on a completely flat curve do the three curves (par, spot, forward) coincide.

【译】为何曲线不平坦时平价利率与即期利率会出现分化：平价债券的价格把其*全部*现金流混合在一起定价，因此平价利率实际上是该债券每个付息日对应即期利率的加权平均（按各笔现金流的贴现规模加权）。在向上倾斜的曲线上，债券较早期（较短期限）的现金流会用*更低*的短端即期利率贴现，这会把混合后的平价收益率拉低到纯长端即期利率*之下*——因此同一到期日，即期利率通常*高于*平价利率，且期限越长、曲线越陡，差距越大。只有在完全平坦的曲线上，平价、即期、远期三条曲线才会重合。

---

**Forward rates**

【译】远期利率

**The no-arbitrage forward-rate formula (Jha notation)**
$$
(1+R_1)^{T_1}\times(1+F_{1,2})^{T_2}=(1+R_2)^{T_1+T_2}
\;\Longrightarrow\;
F_{1,2}=\left[\frac{(1+R_2)^{T_1+T_2}}{(1+R_1)^{T_1}}\right]^{1/T_2}-1
$$
**A quick approximation (good enough when the curve isn't too steep)**
$$
F_{1,2}\approx\frac{(T_1+T_2)\times R_2-T_1\times R_1}{T_2}
$$

【译】无套利远期利率公式（Jha记号）与快速近似公式（曲线不太陡时够用）。

| Variable | Meaning |
|---|---|
| $R_1$ | the spot (zero-coupon) rate for tenor $T_1$ |
| $R_2$ | the spot rate for tenor $T_1+T_2$ |
| $F_{1,2}$ | the forward rate starting after $T_1$, for a period of $T_2$ |

**Brief derivation**: an investor with \$1 today has two ways to invest through to time $T_1+T_2$: invest directly at the spot rate $R_2$, ending with $(1+R_2)^{T_1+T_2}$; or invest for $T_1$ at spot rate $R_1$, then reinvest the proceeds for a further $T_2$ at the rate *locked in today* for that future period, $F_{1,2}$, ending with $(1+R_1)^{T_1}(1+F_{1,2})^{T_2}$. No-arbitrage requires the two routes to pay exactly the same amount — otherwise everyone would borrow via the cheaper route and invest via the richer one until the gap closed — which gives the equation above; solving it for $F_{1,2}$ gives the closed form.

【译】简要推导：投资者今天持有1美元，有两条路径可以投资到时点$T_1+T_2$：直接按即期利率$R_2$投资，到期得$(1+R_2)^{T_1+T_2}$；或先按即期利率$R_1$投资$T_1$期，到期后再把本息按今天就已锁定的未来利率$F_{1,2}$继续投资$T_2$期，最终得$(1+R_1)^{T_1}(1+F_{1,2})^{T_2}$。无套利要求这两条路径的最终所得必须完全相等——否则所有人都会走更便宜的路径融资、走收益更高的路径投资，直至套利资金抹平差异——这就给出了上面的方程；解出$F_{1,2}$即得闭式解。

⚠️ Note: $R_1$ and $R_2$ in the formula **must be zero-coupon rates** — you cannot plug in a coupon bond's yield to maturity (par yield) directly, or you'll introduce systematic error. This is the formal payoff of the warning planted in U2③ about "rigorously discounting each cash flow with its own zero-coupon rate."

【译】⚠️ 注意：公式中的$R_1$与$R_2$必须是零息利率——不能直接代入附息债券的到期收益率（平价收益率），否则会引入系统性误差。这正是U2③中"必须用各自零息利率严格贴现每笔现金流"这一提醒的正式落地。

**Brief derivation of the quick approximation**: for small rates and short-to-medium tenors, $(1+x)^n\approx1+nx$. Applying this to both sides of the no-arbitrage equation above, $(1+R_1)^{T_1}(1+F_{1,2})^{T_2}\approx(1+T_1R_1)(1+T_2F_{1,2})\approx1+T_1R_1+T_2F_{1,2}$ and $(1+R_2)^{T_1+T_2}\approx1+(T_1+T_2)R_2$; setting these equal and solving for $F_{1,2}$ gives the linear formula above. The approximation's error grows with the size of the rates and the length of the tenors involved, which is exactly why it's only "good enough when the curve isn't too steep."

【译】速算近似公式的简要推导：当利率较小、期限中短时，$(1+x)^n\approx1+nx$。把这一近似代入上面无套利方程的两边：$(1+R_1)^{T_1}(1+F_{1,2})^{T_2}\approx(1+T_1R_1)(1+T_2F_{1,2})\approx1+T_1R_1+T_2F_{1,2}$，$(1+R_2)^{T_1+T_2}\approx1+(T_1+T_2)R_2$；令两边相等并解出$F_{1,2}$，即得上面的线性公式。利率越高、期限越长，该近似的误差越大——这正是它"只在曲线不太陡时够用"的原因。

**Forward-starting swap (forward IRS) rate**
A swap agreed today to *start* in $T_1$ years and run for a further $T_2$ years is priced so that it has zero value at inception — the fixed leg's PV over the window $[T_1,T_1+T_2]$ equals the floating leg's PV over the same window:
$$
\text{Forward swap rate}_{T_1\to T_1+T_2}=\frac{X_{T_1}-X_{T_1+T_2}}{\sum_{t}X_t\times\text{accrual}_t}
$$
where the sum in the denominator runs over each fixed-leg payment date between $T_1$ and $T_1+T_2$. The numerator ($X_{T_1}-X_{T_1+T_2}$) is the exact same "difference of two discount factors" logic behind U18③'s (spot-starting) swap-rate formula, just anchored at forward date $T_1$ instead of today; the denominator is the annuity factor (the PV of \$1 paid each period) over the forward window alone, not the whole curve from today.

【译】远期起息互换（远期IRS）利率：一笔今日约定、在$T_1$年后起息、再持续$T_2$年的互换，其定价使其在起始时价值为零——固定端在$[T_1,T_1+T_2]$窗口内的现值等于浮动端同一窗口内的现值：远期互换利率=($X_{T_1}-X_{T_1+T_2}$)/Σ$X_t$×accrual_t（分母求和遍历$T_1$与$T_1+T_2$之间每一个固定端支付日）。分子($X_{T_1}-X_{T_1+T_2}$)与U18③（即期起息）互换利率公式背后"两个贴现因子之差"的逻辑完全相同，只是锚点从今天换成了远期起息日$T_1$；分母则是仅覆盖该远期窗口（而非从今天起算的整条曲线）的年金因子（每期支付$1的现值）。

**Brief derivation**: a floating leg over $[T_1,T_1+T_2]$ pays the prevailing reference rate each period, and its PV telescopes down to exactly $X_{T_1}-X_{T_1+T_2}$ — a receiver of the float, discounted period by period, is economically equivalent to receiving \$1 at $T_1$ and paying back \$1 at $T_1+T_2$ (this is the same telescoping argument behind any floating-rate-note-at-par identity). Setting the fixed leg's PV (the rate times the annuity factor) equal to that floating-leg PV and solving for the rate gives the formula above.

【译】简要推导：浮动端在$[T_1,T_1+T_2]$窗口内每期支付当期参考利率，其现值会逐项相消（telescoping），最终恰好等于$X_{T_1}-X_{T_1+T_2}$——逐期贴现后，收取浮动端在经济上等价于在$T_1$收到1美元、在$T_1+T_2$付出1美元（这与任何"浮息票据平价"恒等式背后的相消论证完全一致）。令固定端现值（利率×年金因子）等于该浮动端现值，解出利率即得上面的公式。

**Common forward-rate conventions and quick-calc shortcuts**

【译】常见远期利率记号与速算捷径。

- **"$m$M forward" / "$m$M$n$Y" (e.g. "3M2Y")** — market shorthand for a forward rate starting $m$ months from now and running for tenor $n$ years; "3M2Y" reads as "the 2-year rate, 3 months forward."
【译】"mM forward"/"mMnY"记号（如"3M2Y"）——市场速记法，表示从现在起m个月后起息、期限为n年的远期利率；"3M2Y"读作"3个月后起息的2年期利率"。
- **"$m$Y forward" / "$m$Y$n$Y" (e.g. "1Y5Y")** — the same convention with the start expressed in years; "1Y5Y" is the 5-year rate, 1 year forward — the single most commonly quoted forward tenor for carry/rolldown desk reports (see this unit's Carry+Rolldown formula below, which is precisely a "3M forward" calculation).
【译】"mY forward"/"mYnY"记号（如"1Y5Y"）——起息点以年表示的同一惯例；"1Y5Y"即1年后起息的5年期利率——是carry/rolldown交易台报告中最常引用的远期期限（参见本单元下文的Carry+Rolldown公式，其本质正是一次"3个月forward"计算）。
- **"Imminent start" / spot-starting** — when $T_1$ shrinks toward zero (e.g., standard T+2 settlement, effectively "now"), the forward rate converges to the spot rate itself: as $T_1\to0$, $F_{1,2}\to R_2$. This is the standard sanity check for any forward-rate calculation — a forward quote that doesn't converge to the spot curve as its start date shrinks toward today signals a data or calculation error.
【译】"临近起息"/即期起息——当$T_1$趋近于零时（如标准T+2结算，实质上等同于"现在"），远期利率收敛为即期利率本身：当$T_1$→0时，$F_{1,2}$→$R_2$。这是检验任何远期利率计算是否正确的标准判据——若一个远期报价在起息日趋近今天时并未收敛到即期曲线，说明数据或计算存在错误。
- **Quick-calc shortcut** — for a short $T_1$ (under about 1 year) and a curve that isn't too steep, the linear approximation given above ($F_{1,2}\approx\left[(T_1+T_2)R_2-T_1R_1\right]/T_2$) is usually accurate to within a basis point or two — good enough for desk-level mental math, but always fall back to the exact no-arbitrage formula before actually pricing or trading.
【译】速算捷径——当$T_1$较短（约1年以内）且曲线不太陡峭时，上面给出的线性近似公式（$F_{1,2}\approx[(T_1+T_2)R_2-T_1R_1]/T_2$）通常精度可达一到两个基点以内——足以满足交易台心算需求，但实际定价或交易前务必回归精确的无套利公式。

---

**A memorable ordering rule for the three curves**: on any upward-sloping curve, **forward > spot > par** at a given maturity — forwards sit furthest out because they're a *marginal* rate (not blended with anything), while par sits furthest in because its early coupons pull the blended yield down, exactly as explained above; on a downward-sloping (inverted) curve the ordering flips to **par > spot > forward**; on a completely flat curve all three coincide. This ordering is a fast sanity check on any bootstrapped curve: if the computed spot or forward curve doesn't respect it given the shape of the input par curve, there's almost certainly a bootstrapping or interpolation error.

【译】三条曲线的一个好记排序规则：在任何向上倾斜的曲线上，同一到期日必然满足远期利率>即期利率>平价利率——远期利率最靠外，因为它是纯粹的*边际*利率（不与任何其他利率混合）；平价利率最靠内，因为其早期票息会把混合收益率向下拉，原理与上文完全一致；在向下倾斜（倒挂）的曲线上，排序反转为平价利率>即期利率>远期利率；在完全平坦的曲线上，三者重合。这一排序是检验任何自举出的曲线是否正确的快速判据：若算出的即期或远期曲线在给定平价曲线形状下不满足这一排序，几乎可以肯定是自举或插值环节出了错误。

---

**Curve construction: bootstrapping**

【译】曲线构建：自举法

**The bootstrapping algorithm, formalized as an explicit recursion**
Given a series of market par rates $y_1,y_2,\dots,y_N$ (at successive maturities), solve recursively for the discount factors $X_1,X_2,\dots,X_N$ (equivalently, the spot rates $s_1,\dots,s_N$). **Step 1** ($n=1$): with only one cash flow, the par rate and spot rate coincide, so $X_2=1/(1+y_1/2)^2$ directly.

【译】自举法算法：形式化为一个显式递推：给定一系列市场平价利率$y_1,y_2,...,y_N$（各连续到期日），递推求解贴现因子$X_1,X_2,...,X_N$（等价地，即期利率$s_1,...,s_N$）。第一步（n=1）：由于只有一笔现金流，平价利率与即期利率重合，因此直接得$X_2=1/(1+y_1/2)^2$。

**Step $n$ (for $n\geq2$)**: having already solved $X_1,\dots,X_{2n-1}$ from the previous steps, substitute them into the $n$-year par bond's pricing equation, which now has exactly **one** unknown, $X_{2n}$:
$$
100=\frac{y_n}{2}\sum_{t=1}^{2n-1}X_t+\left(\frac{y_n}{2}+100\right)X_{2n}
\;\Longrightarrow\;
X_{2n}=\frac{100-\dfrac{y_n}{2}\sum_{t=1}^{2n-1}X_t}{\dfrac{y_n}{2}+100}
$$
Because the unknown $X_{2n}$ appears only linearly, this step is solved **directly, with no trial-and-error** — unlike solving for a coupon bond's YTM. Repeating step $n$ for $n=2,3,\dots,N$ "relays" the solution outward along the curve, one maturity at a time; this is exactly why the process is called *bootstrapping* — each step lifts itself using only the values already solved in prior steps.

【译】第n步（n≥2）：已求解出前几步的$X_1,...,X_{2n-1}$后，代入n年期平价债券定价方程，此时方程中只剩一个未知数$X_{2n}$：$100=(y_n/2)\sum_{t=1}^{2n-1}X_t+(y_n/2+100)X_{2n}$，解得$X_{2n}=[100-(y_n/2)\sum_{t=1}^{2n-1}X_t]/(y_n/2+100)$。由于未知数$X_{2n}$只以线性形式出现，这一步可以直接求解、无需试错——不同于求解附息债券YTM时的做法。对n=2,3,...,N重复第n步，即可沿曲线逐个期限"接力"求解；这正是该过程被称为自举法(bootstrapping)的原因——每一步都仅利用前几步已经求出的结果、"自己拉自己站起来"。

**Carry & roll-down**

【译】Carry与rolldown

**Carry (the price term)**
$$
\text{Carry}=\text{coupon income}-\text{financing cost}=\left(\frac{c}{2}\times\frac{\text{days held}}{\text{days in coupon period}}\right)-\left(P_{\text{dirty}}\times r_{\text{repo}}\times\frac{\text{days held}}{360}\right)
$$

【译】Carry（价格项）：carry＝票息收入－融资成本＝(c/2×持有天数/付息周期天数)－(全价×回购利率×持有天数/360)。

**Brief derivation**: this is a direct accounting identity, not a no-arbitrage result — it simply nets the two literal cashflows of a financed bond position over the holding period. Coupon income accrues linearly at rate $c/2$ per coupon period, prorated by the fraction of the period actually held; financing cost accrues on the bond's dirty price at the repo rate over an Act/360 money-market basis (matching U2①'s day-count conventions). Carry is just "cash in minus cash out."

【译】简要推导：这不是一个无套利结果，而是一条直接的记账恒等式——把持有一笔融资债券头寸期间的两笔实际现金流相减。票息收入按每个付息周期c/2的速率线性累积，按实际持有天数占该周期天数的比例折算；融资成本则按回购利率、以债券全价为基数、按Act/360货币市场惯例累积（与U2①的day-count惯例一致）。Carry就是"收到的现金减去付出的现金"。

**Carry converted to yield terms**
$$
\text{Carry(bp)}=\frac{\text{Carry (price term, in 32nds or dollars)}}{\text{Modified duration}}
$$

【译】Carry换算为收益率术语：carry(bp)＝carry价格项(32分之几或美元)/修正久期。

**Brief derivation**: this follows directly from the definition of modified duration, $\Delta P/P\approx-\text{ModDur}\times\Delta y$. Solving for $\Delta y$ gives $\Delta y\approx-\Delta P/(\text{ModDur}\times P)$ — dividing a price change by (modified duration × price) converts it into an equivalent yield change. Applying this to carry's price gain converts it from a dollar/32nds figure into the basis-point figure the market actually quotes and compares across bonds of different duration.

【译】简要推导：这直接源自修正久期的定义$\Delta P/P\approx-\text{ModDur}\times\Delta y$。解出$\Delta y$得$\Delta y\approx-\Delta P/(\text{ModDur}\times P)$——价格变动除以（修正久期×价格）即可换算为等价的收益率变动。把这一关系套用到carry的价格收益上，即可把它从美元/32分之几的数字换算为市场实际报价、并可跨不同久期债券比较的基点数字。

**Carry's equivalence to the forward-spot gap**
$$
\text{Carry}=\text{Forward yield}-\text{Spot yield}
$$

【译】Carry与远期-即期利差的等价关系：carry＝远期收益率－即期收益率。

**Brief derivation**: this equivalence isn't a separate result — it's exactly the "carry" half of the Equation 2.3 breakdown just below: carry is the term $F(\Delta t,T-\Delta t)-R(T)$, the forward yield for the point you're rolling into minus the spot yield you currently hold. See Equation 2.3 below for the full breakdown (carry plus rolldown together) and its derivation.

【译】简要推导：这一等价关系并非独立结果——它正是下文公式2.3拆解中的"carry"那一半：carry即$F(\Delta t,T-\Delta t)-R(T)$这一项，也就是"你将滑落到的点位的远期收益率"减去"你当前持有点位的即期收益率"。完整拆解（carry与rolldown一并给出）及其推导见下文公式2.3。

**Rolldown, defined directly in yield terms**
$$
\text{Rolldown (yield terms)}=y(T)-y(T-\Delta t)
$$
Unlike carry above — which starts life as a price/cash quantity (coupon income minus financing cost) and only gets converted *into* yield terms via modified duration — rolldown is naturally a **yield-space** quantity from the start: it's simply the gap between today's curve yield at your current maturity $T$ and today's curve yield at the point you'll have rolled down to, $T-\Delta t$, read directly off today's curve under the static-curve assumption. This is exactly the "rolldown" term already sitting in Equation 2.3's breakdown just below (there, specifically, $R(\text{10Y})-R(\text{9Y9M})$).

【译】Rolldown，直接以收益率形式定义：Rolldown(收益率项)＝y(T)－y(T-Δt)。与上文的carry不同——carry天生是一个价格/现金量（票息收入减融资成本），要靠修正久期才能换算*成*收益率——rolldown从一开始就天然是一个收益率空间的量：它就是今天曲线上、你当前持有期限T对应的收益率，与今天曲线上你将滑落到的期限T-Δt对应的收益率，二者之差，在曲线不变假设下直接从今天的曲线上读出。这正是下文公式2.3拆解中已经出现的"rolldown"那一项（在具体例子中即R(10Y)－R(9Y9M)）。

**Brief derivation**: this is a direct reading of the static-curve assumption, not an algebraic derivation. "The curve doesn't move" means that, $\Delta t$ from now, the yield your (aged) bond trades at is — by definition — today's yield at the shorter maturity $T-\Delta t$; rolldown is simply the gap between that future yield and your bond's current yield $y(T)$.

【译】简要推导：这不是一个代数推导，而是对"曲线不变"假设的直接解读。"曲线不动"意味着：Δt之后，你（已老化的）债券所处的收益率，按定义就是今天曲线上更短期限T-Δt对应的收益率；rolldown就是这一未来收益率与债券当前收益率y(T)之间的差距。

**Converting rolldown into a price/dollar gain**
$$
\text{Rolldown (price terms)}\approx\text{ModDur}\times P_{\text{dirty}}\times\left[y(T)-y(T-\Delta t)\right]
$$
This is the mirror image of "Carry converted to yield terms" above, run in the opposite direction: carry starts in price space and gets converted *to* yield space, while rolldown starts in yield space and gets converted *to* price space — together the two formulas cover both directions of the same price/yield relationship.

【译】把rolldown换算为价格/美元收益：Rolldown(价格项)≈修正久期×全价×[y(T)－y(T-Δt)]。这是上文"Carry换算为收益率术语"的镜像，方向相反：carry从价格空间出发，换算*成*收益率空间；rolldown则从收益率空间出发，换算*成*价格空间——两个公式合在一起，覆盖了价格-收益率关系的两个方向。

**Brief derivation**: modified duration's definition, $\Delta P/P\approx-\text{ModDur}\times\Delta y$, converts a yield change directly into a price change. Here the yield change experienced as the bond ages is $\Delta y=y(T-\Delta t)-y(T)$ (negative on an upward-sloping curve, since the bond rolls down to a lower yield), so $\Delta P\approx-\text{ModDur}\times P\times\left[y(T-\Delta t)-y(T)\right]=\text{ModDur}\times P\times\left[y(T)-y(T-\Delta t)\right]$ — a positive price gain exactly when the curve is upward-sloping, matching the intuition in ②'s original rolldown description.

【译】简要推导：修正久期的定义$\Delta P/P\approx-\text{ModDur}\times\Delta y$可以把收益率变动直接换算为价格变动。这里债券随老化经历的收益率变动为$\Delta y=y(T-\Delta t)-y(T)$（在向上倾斜的曲线上为负，因为债券滑落到更低收益率），因此$\Delta P\approx-\text{ModDur}\times P\times[y(T-\Delta t)-y(T)]=\text{ModDur}\times P\times[y(T)-y(T-\Delta t)]$——曲线向上倾斜时恰好为正的价格收益，与②中rolldown最初的直觉描述一致。

**Carry + Rolldown, integrated (Equation 2.3)**
Having defined carry and rolldown separately above — one native to price space, one native to yield space — the two combine into a single yield-space identity:
$$
\underbrace{(\text{3M forward 9Y9M rate}-\text{10Y rate})}_{\text{carry}}+\underbrace{(\text{10Y rate}-\text{9Y9M rate})}_{\text{rolldown}}=\text{3M forward 9Y9M rate}-\text{9Y9M rate}
$$
Intuition: the 10-year rate itself cancels out on both sides of the equation, so carry + rolldown ultimately reduces to just the gap between "the forward rate, three months from now, at the duration point you'll have rolled down to" and "that same point's spot rate today" — which is also why the market colloquially lumps carry and rolldown together and just calls the combination "carry."

【译】Carry与Rolldown的整合（公式2.3）：在上文分别给出carry（天生属于价格空间）与rolldown（天生属于收益率空间）各自的公式之后，二者可以合并为一个统一的收益率空间恒等式。直觉是等式两边的10年利率本身相互抵消，故carry+rolldown最终归结为"三个月后、你已滑落到的久期点的远期利率"与"该点当前即期利率"之差——这也是为何市场口语上常把carry和rolldown合并统称为"carry"的原因。

**Generalizing Equation 2.3 to any holding period and starting maturity**
Equation 2.3 above is really just the specific case $\Delta t=3\text{M}$, $T=10\text{Y}$ of a fully general identity. For a spot instrument at maturity $T$ held for a holding period $\Delta t$, the exact same cancellation logic gives:
$$
\text{carry}+\text{rolldown}=F(\Delta t,\,T-\Delta t)-R(T-\Delta t)
$$
where $F(\Delta t,T-\Delta t)$ is today's forward rate for a $(T-\Delta t)$-maturity instrument starting $\Delta t$ from now, and $R(T-\Delta t)$ is today's spot rate at that same, shorter maturity — no matter what $T$ and $\Delta t$ actually are, a position's carry+rolldown always equals "the forward rate for the point you're rolling into, minus today's spot rate at that same point."

【译】把公式2.3推广到任意持有期与任意起始期限：上面的公式2.3其实只是"Δt=3个月、T=10年"这一特例，其背后是一个完全通用的恒等式。对任意期限为T的即期工具、持有期为Δt，同样的抵消逻辑给出：carry+rolldown＝F(Δt,T-Δt)－R(T-Δt)，其中F(Δt,T-Δt)是今天报出的、Δt后起息、期限为(T-Δt)的远期利率，R(T-Δt)是今天该更短期限点位的即期利率——无论T与Δt具体是多少，头寸的carry+rolldown始终等于"你将滑落到的那个点位的远期利率，减去该点位今天的即期利率"。

**Extending carry + rolldown to a spot-starting swap position**: the same logic transfers to swaps without modification — simply read the par swap rate $S(\cdot)$ off the swap curve wherever the bond formula reads the bond yield $R(\cdot)$. A spot 10-year swap held for 3 months becomes (functionally) a 9-year-9-month swap, and its carry+rolldown is $F(3\text{M},9\text{Y}9\text{M})-S(9\text{Y}9\text{M})$ — the exact same calculation as Equation 2.3, just with swap-curve rates instead of bond-curve yields.

【译】把carry+rolldown推广到即期起息的互换头寸：同一套逻辑原封不动地迁移到互换——只需把公式中债券收益率R(·)替换为从互换曲线读取的平价互换利率S(·)。即期10年期互换持有3个月后（在功能上）变为9年9个月期互换，其carry+rolldown为F(3M,9Y9M)－S(9Y9M)——计算方式与公式2.3完全一致，只是把债券曲线收益率换成了互换曲线利率。

**Extending carry + rolldown to a forward-starting swap position — the "1Y9Y" case**
A quoted "1Y9Y" (1-year forward, 9-year tenor) position works differently from the two cases above: it isn't the instrument's own maturity that shrinks as time passes, it's the forward *start date* that shrinks, while the tenor stays fixed at 9 years. Under the same static-curve assumption used throughout this section, a 1Y9Y position locked in today at $F(1\text{Y},9\text{Y})$ and held for a period $\Delta t$ has:
$$
\text{carry}+\text{rolldown}=F(1\text{Y}-\Delta t,\,9\text{Y})-F(1\text{Y},\,9\text{Y})
$$
i.e. today's curve-implied forward rate for the same 9-year tenor but a start date $\Delta t$ closer, minus the rate actually locked in — structurally the same "new level at the point you're rolling into, minus the entry level" comparison as Equation 2.3, just applied to a forward-starting position instead of a spot one. Worked example: suppose today's curve implies $F(1\text{Y},9\text{Y})=3.20\%$ and $F(9\text{M},9\text{Y})=3.35\%$ (the front end of the curve is shaped such that a start date three months closer commands a 15bp higher rate). A position that locked in 1Y9Y three months ago is now, in effect, a 9M9Y position; comparing today's 9M9Y forward level against the original 1Y9Y entry level gives exactly this position's 3-month carry+rolldown — 15bp, calculated the same way a desk checks any forward-starting swap curve trade before putting it on, exactly the breakeven-cushion check described in ⑤.

【译】把carry+rolldown推广到远期起息的互换头寸——"1Y9Y"情形：报价为"1Y9Y"（1年后起息、9年期限）的头寸与上述两种情形不同：随时间推移，"老化"的不是工具自身的到期期限，而是远期起息日本身在缩短，期限则始终固定在9年。在本节通篇使用的曲线不变假设下，今天以F(1Y,9Y)锁定、持有期为Δt的1Y9Y头寸：carry+rolldown＝F(1Y-Δt,9Y)－F(1Y,9Y)，即今天曲线隐含的、同样9年期限但起息日提前了Δt的远期利率，减去实际锁定的利率——结构上与公式2.3完全一致，都是"滑落到的点位今天的新水平减去入场水平"，只是把即期头寸换成了远期起息头寸。算例：假设今天曲线隐含F(1Y,9Y)=3.20%，F(9M,9Y)=3.35%（曲线前端形态使起息日提前3个月对应的利率高出15个基点）。三个月前锁定1Y9Y的头寸如今实质上已变成9M9Y头寸；把今天的9M9Y远期水平与最初1Y9Y的入场水平相比较，正好得到该头寸3个月的carry+rolldown——15个基点，计算方式与交易台在建仓任何远期起息互换曲线交易前所做的检查完全一致，正是⑤中所述的那个盈亏平衡"缓冲垫"检查。

---

## ④ Extended Content

【Extended Content】
【译】拓展补充内容
- **Bootstrapping the spot-rate curve (Fabozzi fills a gap Jha leaves open)**: Jha's forward-rate formula requires "zero-coupon rates" as inputs, but in reality long-tenor zero-coupon Treasuries are scarce (most U.S. Treasuries are coupon-bearing) — so where do zero-coupon rates come from? Fabozzi gives the standard solution: starting from the shortest-tenor Treasury (itself a zero-coupon instrument), repeatedly apply the "coupon bond = package of zero-coupon bonds" principle (U2②) to solve, one tenor at a time, for each successively longer zero-coupon rate — this process is called **bootstrapping**. For example: given 0.5-year and 1-year spot rates of 8.00% and 8.30%, you can solve the 1.5-year coupon bond's pricing equation for its one unknown — the 1.5-year spot rate — arriving at roughly 8.93%; repeating this process "relay-style" solves the entire curve. This is the practical answer to how the requirement that $R_1$ and $R_2$ "must be zero-coupon rates" in Jha's forward-rate formula actually gets satisfied.
【译】即期利率曲线的自举法（Fabozzi补上了Jha留下的空白）：Jha的远期利率公式要求输入"零息利率"，但现实中长期限零息国债很稀缺（大多数美国国债都是附息债）——零息利率从何而来？Fabozzi给出标准解法：从最短期限的国债（本身即为零息工具）出发，反复运用"附息债＝零息债券组合"原理(U2②)，逐一期限求解出越来越长期限的零息利率——这一过程称为自举法(bootstrapping)。例如：已知0.5年期与1年期即期利率分别为8.00%和8.30%，可代入1.5年期附息债的定价方程，求解其中唯一未知数——1.5年期即期利率，得到约8.93%；如此"接力"重复即可解出整条曲线。这正是Jha远期利率公式中R1、R2"必须是零息利率"这一要求在现实中如何被满足的具体答案。
- **Coupon stripping and the curve's self-correcting mechanism**: if an actual coupon bond's price diverges materially from the theoretical zero-coupon curve computed via bootstrapping, a dealer can split the coupon bond into a series of individual zero-coupon cash flows and sell them separately (i.e. "stripping"), or conversely repackage zero-coupon pieces back into a coupon bond ("reconstitution"), capturing a risk-free arbitrage profit either way. This "strip-and-reconstitute" mechanism is exactly the economic force that keeps the real zero-coupon curve from drifting away from the theoretical curve for long, and it underpins the pricing logic of the STRIPS market introduced in U6.
【译】息票剥离与曲线的自我修正机制：若某只实际附息债的价格与自举法算出的理论零息曲线出现明显偏离，交易商可以把该附息债拆分为一系列独立的零息现金流分别出售（即"剥离"），或反过来把零息部分重新打包为附息债("重组")，两种方向都能锁定无风险套利利润。这一"剥离-重组"机制正是使真实零息曲线不会长期偏离理论曲线的经济力量，也是U6介绍的STRIPS市场定价逻辑的基础。
- **Forward rates ≠ a forecast of future spot rates**: in discussing carry, Jha explicitly warns that forward rates have historically been poor predictors of future spot rates — this is in fact one of the reasons carry trades remain profitable over time (otherwise rational expectations would arbitrage carry away entirely), but it also means that once realized rate volatility picks up, a stable carry return can be eroded quickly by price swings. This question of "how much forecasting power do forward rates actually have" gets systematically tested empirically in U9-U10 (the Forward Rate Analysis Framework and the Yield-Curve Trading Analysis Framework).
【译】远期利率≠对未来即期利率的预测：在讨论carry时，Jha明确警告，历史上远期利率对未来即期利率的预测能力很差——这实际上正是carry交易能长期保持盈利的原因之一（否则理性预期早已将carry套利抹平），但这也意味着，一旦已实现的利率波动率上升，稳定的carry回报可能很快被价格波动侵蚀。"远期利率究竟有多少预测能力"这一问题将在U9-U10（远期利率分析框架与收益率曲线交易分析框架）中被系统性地实证检验。
- **Credit-bond repo trades at a spread above SOFR ("SOFR+"), the mirror image of Treasury GC/specials in ②**: Treasury GC repo trades close to SOFR almost by construction (SOFR is calculated from a broad sample of overnight Treasury repo trades), and a special issue trades below GC/SOFR when that specific bond is scarce. Credit-bond (investment-grade or high-yield corporate bond) repo works the opposite way: because the collateral is less liquid, carries issuer credit risk, and is subject to wider/less certain haircuts, cash lenders demand extra compensation to accept it — so credit-bond repo consistently prices at a spread above SOFR, never below. Market practice quotes this spread directly rather than an outright level (e.g. "SOFR+15" for a large, recently-issued IG bond), and the spread widens as credit quality falls, collateral duration lengthens, and issue liquidity thins — a well-known off-the-run high-yield bond might finance at SOFR+50 or wider, versus roughly SOFR+10 to +20 for a benchmark IG name.
【译】信用债回购按SOFR之上的利差报价("SOFR+")，与②中国债GC/特殊券的方向正好相反：国债GC回购利率因构造原因本就贴近SOFR（SOFR本身即由大量隔夜国债回购交易计算得出），某只国债因供不应求时回购利率会低于GC/SOFR（特殊券）。信用债（投资级或高收益公司债）回购则相反：由于抵押品流动性更差、含发行人信用风险、折扣率(haircut)更宽且更不确定，现金出借方要求额外补偿才愿意接受该抵押品——因此信用债回购利率始终定价在SOFR之上，而非之下。市场惯例直接报出这一利差而非绝对利率水平（如大型、新发投资级债券的融资利率报为"SOFR+15"），且利差随信用资质下降、抵押品久期拉长、发行流动性变薄而走阔——知名的非活跃高收益债券融资利率可能达到SOFR+50甚至更宽，而基准投资级债券大约在SOFR+10至+20之间。
- **The two-way market in credit-bond repo mirrors the bid/offer logic in ②, applied to the financing rate itself**: a repo desk quotes credit-bond financing exactly like any other two-way market: its bid is the (lower) rate it is willing to pay to borrow cash against credit-bond collateral, and its offer is the (higher) rate it charges a client who wants to borrow cash pledging their own credit-bond holdings — the same "dealer's bid is lower than its offer" rule as in ②, just applied to a financing rate instead of a bond price. A representative investment-grade two-way might look like "SOFR+10 bid / SOFR+25 offer," with the roughly 10-15bp gap the dealer's matched-book margin for standing between a cash lender and a cash borrower. This spread behaves like a liquidity gauge in its own right: it tends to widen sharply in stressed markets (e.g. around a credit event or a broad flight to quality), exactly when credit-bond holders most need financing and are least able to get it cheaply — a dynamic with no real counterpart in Treasury GC, which stays tight even in most stress scenarios precisely because Treasury collateral is what everyone wants to hold.
【译】信用债回购的双边报价延续②中的买卖价差逻辑，只是把"买卖"对象从债券价格换成了融资利率本身：回购台的bid是它愿意支付、以信用债为抵押借入现金的（较低）利率；offer是它向希望以自身信用债持仓为抵押借入现金的客户收取的（较高）利率——仍是②中"交易商买入价低于卖出价"的同一规则，只是标的从债券价格换成了融资利率。一笔典型的投资级双边报价可能是"SOFR+10 bid / SOFR+25 offer"，其中约10-15bp的差额即交易商作为现金出借方与现金借入方之间做市的利润空间。这一利差本身也是流动性的风向标：在市场承压时（如发生信用事件或大规模避险资金转移）往往显著走阔——恰恰是信用债持有人最需要融资、却最难低价获得融资的时候；这一动态在国债GC回购中并无真正对应，因为国债抵押品正是人人都愿意持有的资产，即便在多数压力情形下利差依然保持很窄。

---

## ⑤ Market Practice Notes (Trading Desk / Portfolio Management View)

【Market Practice Note】
【译】市场实务注释
- Carry and rolldown are the **first two numbers** a desk checks before putting on any directional position — even if the directional call turns out right, if carry + rolldown is sharply negative, it means the curve needs to move meaningfully in your favor over the holding period just to break even, and the risk/reward may simply not be worth it.
【译】Carry与rolldown是交易台在建立任何方向性头寸前最先核对的两个数字——即便方向判断最终正确，如果carry+rolldown显著为负，就意味着曲线必须在持有期内明显朝有利方向移动才能打平成本，风险回报可能根本不划算。
- Trading in specials is itself a tradeable signal: an issue whose repo rate trades noticeably below the GC rate often points to heavy short-covering demand in that issue, or to safe-haven/allocation flows that have bought it up and "locked it away" — curve/relative-value traders treat "specialness" as a supplementary indicator of technical supply/demand at a given point on the curve.
【译】特殊券交易本身就是一个可交易信号：某只券的回购利率明显低于GC利率，往往指向该券存在较强的空头回补需求，或是被避险/配置资金买入并"锁仓"——曲线/相对价值交易员常把"特殊性"作为曲线某一点位技术性供需的补充指标。
- The four-quadrant "bull/bear + flattening/steepening" vocabulary is basic, everyday language used in every morning meeting and every trade note — getting the direction wrong (e.g. calling "both ends fall, short end falls more" a bear steepener instead of a bull flattener) is treated as a sign you don't have a solid grip on market basics.
【译】"牛市/熊市+平坦化/陡峭化"四象限词汇是每次晨会、每份交易笔记都会用到的基础日常语言——如果方向说反了（比如把"两端都下行、短端下行更多"说成熊市陡峭化而非牛市平坦化），会被视为对市场基础掌握不牢的标志。

---

## ⑥ China Market Comparison

This section covers four areas of China-market mapping: interbank pledged repo versus GC/special repo, carry trading as one of the most mainstream domestic strategies, the domestic counterpart to curve/butterfly trades, and a caveat on where bootstrapping applies given China's thinner zero-coupon market.

【译】本节涵盖四方面的中国市场对照：银行间质押式回购与GC/特殊券回购的对应、carry交易作为境内最主流策略之一、曲线/蝶式交易的境内对应品种，以及鉴于境内零息市场更薄，自举法适用范围的注意事项。

- **Interbank pledged repo**: China's interbank pledged repo (corresponding to the DR-series rates — the repo rate among deposit-taking institutions using rate-bond collateral, e.g. DR001/DR007) maps closely onto U.S. GC repo; the R-series rates (a broader range of eligible collateral, including credit bonds) correspond to the U.S. scenario of "looser collateral requirements trading below the GC rate." China's repo market shows the same "specials" phenomenon — especially around Treasury-futures delivery, when cash bonds near the CTD (cheapest-to-deliver, see U14) commonly see their repo rate drop noticeably, following exactly the same logic as this unit.
【译】银行间质押式回购：中国银行间质押式回购（对应DR系列利率——存款类机构以利率债为质押的回购利率，如DR001/DR007）与美国GC回购高度对应；R系列利率（质押品范围更宽，含信用债）对应美国"质押品要求更松、利率低于GC"的情形。中国回购市场同样存在"特殊券"现象——尤其在国债期货交割前后，临近CTD（最便宜可交割券，见U14）的现券回购利率常明显走低，逻辑与本单元完全一致。
- **Carry trading is one of the most mainstream strategies in the domestic bond market**: commonly known domestically as "rolling overnight repo" or "levering up to eat carry" — using pledged repo to roll financing and lever up a position in bonds whose coupon exceeds the cost of funds, which is precisely this unit's carry formula (coupon income minus financing cost). It's the most common strategy among bank proprietary desks and non-bank institutions (especially broad-based funds and wealth-management products), and it's the core concept for understanding domestic bond-market leverage levels and how a tightening funding environment transmits shocks to the market.
【译】Carry交易是境内债券市场最主流的策略之一：境内俗称"滚隔夜"或"加杠杆吃carry"——用质押式回购滚动融资，加杠杆持有票息高于资金成本的债券，这正是本单元的carry公式（票息收入减融资成本）。这是银行自营与非银机构（尤其是广义基金与理财产品）中最常见的策略，也是理解境内债市杠杆水平及资金面收紧如何向市场传导冲击的核心概念。
- **The domestic counterpart to curve/butterfly trades**: 2-year/10-year Treasury-futures (TS/T contract) spread trades, or cash-bond 2-year/10-year yield spread trades, are the most common vehicles for curve trades domestically — using the same "flattening/steepening" terminology — and butterfly trades (e.g. 2/5/10-year) are also a common curve-shape strategy for insurance capital and large bank proprietary books; the trading logic transfers completely, with no need to rewrite the framework.
【译】曲线/蝶式交易的境内对应：2年期/10年期国债期货(TS/T合约)价差交易，或现券2年期/10年期利差交易，是境内最常见的曲线交易载体——使用相同的"平坦化/陡峭化"术语；蝶式交易（如2/5/10年）也是保险资金与大型银行自营盘常用的曲线形态策略；交易逻辑完全迁移，无需重写框架。
- **A caveat on where bootstrapping applies**: China's zero-coupon Treasury/stripped-Treasury (STRIPS-like) market is far smaller and less liquid than in the U.S., so in practice building an RMB spot-rate curve relies more on theoretical curves published by third parties like CCDC's valuation center than on directly observing a sufficiently liquid zero-coupon market — a real gap versus the U.S., where bootstrapping and STRIPS reinforce and validate each other. This is worth keeping in mind when using domestic yield-curve data.
【译】自举法适用范围的注意事项：中国零息国债/类STRIPS拆分市场规模与流动性都远小于美国，因此实务中构建人民币即期利率曲线，更多依赖中债登估值中心等第三方发布的理论曲线，而非直接观测一个足够流动的零息市场——这与美国自举法和STRIPS市场相互印证、相互验证的情形存在真实差距。使用境内收益率曲线数据时应留意这一点。

---

## ⑦ Key Distinctions

| Concept pair | Key distinction |
|---|---|
| Repo vs. reverse repo | the side borrowing cash and posting a bond as collateral is doing a "repo"; the side lending cash and receiving the bond as collateral is doing a "reverse repo" — the same transaction, named differently depending on which side you're on |
| Pure carry vs. carry + rolldown | pure carry is only coupon income minus financing cost; colloquially, "carry" often already assumes rolldown is included — always confirm which one the other party means before using the term |
| Curve trade vs. spread trade | a curve trade = same market, different tenors (e.g. buy the 10Y Treasury, sell the 2Y Treasury); a spread trade = different markets, same tenor (e.g. buy a corporate bond, sell a Treasury) — structurally similar, but driven by different logic |
| Bull flattening vs. bear flattening vs. bull steepening vs. bear steepening | the rule of thumb: first look at the overall yield direction to call "bull/bear" (falling = bull, rising = bear), then look at which end moves more to call "flattening/steepening" (long end falls more, or short end rises more → flattening; the reverse → steepening) |
| Forward rate vs. a forecast of the future spot rate | easy to conflate the two conceptually, but a forward rate is merely the "locked-in rate" implied by no-arbitrage pricing, and historically has weak statistical power to predict the actual future spot rate — this is precisely the economic basis for why carry trades persist over time |

---

## ⑧ Discussion Questions / Practice Problems

1. A bond's pure carry is 15.3bp/quarter and its rolldown is 8bp/quarter. If the position's yield actually rises 20bp over the quarter, is the trade more likely to be profitable or unprofitable?
2. Given a 6-month spot rate of 4.0% and a 1-year spot rate of 4.15% (both semiannually compounded), use the approximation formula to estimate the 6-month forward 6-month rate, and explain whether this rate is or is not the same thing as "the market's forecast of what the actual rate will be in 6 months."
3. A trader says "we're putting on a 2s10s bear steepener." State in one sentence what direction he's calling for 2-year and 10-year yields respectively, and the relative magnitude of their moves.
4. Why does the domestic "roll overnight repo, lever up, eat carry" strategy flip from profitable to unprofitable quickly once funding conditions (repo rates) tighten sharply? Explain the transmission mechanism in terms of carry's two components in ③ (coupon income, financing cost).

---

## ⑨ Unit Summary

This unit completes M1's transition from "static pricing" to "the dynamic return from holding a position": the repo market supplies financing cost, the key input to computing carry; carry and rolldown together form the breakeven framework that must be worked out before putting on any directional position; and the no-arbitrage forward-rate formula theoretically unifies why carry equals the forward yield minus the spot yield. The standard market terminology for curve trades, spread trades, and butterfly trades is the shared language that M9 (Comprehensive Trading Strategies) and U17 (Trading Swap Spreads) will keep using. Fabozzi's bootstrapping fills the gap Jha leaves open — where do zero-coupon rates come from — setting up the Forward Rate Analysis Framework that U9 formally develops next.
【译】本单元完成了M1模块从"静态定价"到"动态持有期收益"的过渡：回购市场提供了融资成本这一carry计算的关键输入；carry与rolldown共同构成了任何方向性头寸开仓前必须核算的盈亏平衡框架；远期利率的无套利定价公式则从理论上统一解释了carry为何等于远期收益率减即期收益率。曲线交易、利差交易、蝶式交易的标准市场术语，是后续M9（交易策略综合）和U17（互换利差交易）反复使用的共同语言。Fabozzi的自举法补上了"零息利率从哪里来"这一Jha未展开的空白，为U9即将正式展开的远期利率分析框架做好了铺垫。

---

## ⑩ Next Unit Preview

M1 ends here — you now have the basic vocabulary and formula toolkit needed to read any rates-market research report. M2 shifts from abstract pricing formulas to the concrete market participants and products: how the Fed influences the front end through open-market operations, the primary/secondary structure of the U.S. Treasury market, and the practical details of specific instruments like STRIPS, TIPS, and agency debt — the first step in applying the last five units' "tools" to "the real market."
【译】M1到此结束——你已经具备了阅读任何一份利率市场研究报告所需的最基础词汇和公式工具。M2将从抽象的定价公式切换到具体的市场参与者和产品：美联储如何通过公开市场操作影响短端利率、美国国债市场的一级/二级市场结构、以及STRIPS、TIPS、机构债等具体品种的实务细节——这是把前五个单元的"工具"套用到"真实市场"的第一步。
