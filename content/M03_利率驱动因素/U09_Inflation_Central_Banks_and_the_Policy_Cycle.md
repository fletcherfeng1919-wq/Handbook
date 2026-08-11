# U9. Inflation, Central Banks & the Policy Cycle

**Module**：M3 Rate Drivers ｜ **Est. Time**：45 min ｜ **Source**：Jha, *Interest Rate Markets*, Ch.4 *Inflation* (excerpts) + Ch.5 *The Federal Reserve* (excerpts) + Fabozzi Ch.8 *Inflation expectations*

---

## ① Prerequisites & Learning Objectives

After this unit, you should understand why inflation is the dominant medium-term driver of nominal short rates, be able to distinguish headline from core inflation and explain the central bank's focus on the latter, understand how inflation expectations underpin central-bank credibility, be able to map a reaction function onto Taylor-rule language, and place inflation-driven policy within the broader map of front-end drivers.

【译】学完本单元，你应理解为何通胀是名义短端利率最重要的中期驱动力、能区分整体通胀与核心通胀并解释央行为何聚焦后者、理解通胀预期如何决定央行可信度、能把反应函数对应到泰勒规则语言，并把通胀驱动的政策放入短端驱动因素的整体版图中定位。

- Understand why inflation is the single most important driver of nominal short-term interest rates over the medium term
【译】理解为何通胀是中期名义短端利率最重要的驱动因素
- Be able to distinguish headline inflation from core inflation, and explain why central banks fixate on the core measure
【译】能区分整体通胀与核心通胀，解释央行为何聚焦核心指标
- Understand how expectations of future inflation, and the sluggishness of those expectations, determine a central bank's "credibility"
【译】理解未来通胀预期及其粘性如何决定央行的"可信度"
- Be able to map the central bank's reaction function — how it transates an inflation surprise into a policy-rate move — into the language of a "Taylor rule"
【译】能把央行反应函数——即如何把通胀意外转化为政策利率变动——对应到"泰勒规则"的语言
- Recognize where inflation-driven policy sits in the overall map of what moves the front end of the yield curve
【译】认识通胀驱动的政策在短端利率驱动因素整体版图中的位置

---

## ② Core Textbook Conclusions

【Core Textbook Conclusion】Inflation is the anchor of the nominal policy rate: a bond investor's nominal return must first compensate for purchasing-power loss before it rewards real earning, which is why central banks elevate inflation control to their primary mandate.

【译】通胀是名义政策利率的锚：债券投资者的名义回报必须首先补偿购买力损失，然后才能谈得上真实收益，这正是央行把控制通胀提升为首要使命的原因。

- **Headline vs. core.** Headline inflation includes the volatile food and energy components; core inflation strips them out. Central banks target core because the supply-driven swings in food and energy are exactly the noise they cannot (and should not) attempt to lean against with the policy rate — a rate hike does not fix a drought.
【译】整体通胀 vs 核心通胀：整体通胀包含波动较大的食品与能源分项；核心通胀将其剔除。央行盯住核心通胀，是因为食品与能源的供给端波动正是政策利率不能（也不应）试图对冲的噪音——加息治不了旱灾。
- **The inflation-expectations channel.** What moves the yield curve is not today's realized inflation but the market's expectation of future inflation. If expectations stay "anchored" (credible), a transitory inflation spike passes through without cascading into wages and prices; if they become unanchored, the pass-through becomes self-fulfilling. This is why central banks care about their credibility more than about any single inflation print.
【译】通胀预期渠道：真正驱动收益率曲线的不是当下已实现的通胀，而是市场对未来通胀的预期。若预期保持"锚定"（可信），一次性的通胀冲高不会传导为工资-价格螺旋；若预期"脱锚"，这种传导则会自我实现。这正是央行更看重自身可信度、而非任何单次通胀数据的原因。
- **The policy reaction function.** A central bank that targets inflation responds to an inflation surprise by raising the real policy rate: it moves the nominal rate by more than one-for-one so that the real rate rises. Jha frames this as a rule of thumb — the nominal policy rate must move roughly enough to offset the inflation shock plus a little more to "lean against" it.
【译】政策反应函数：以通胀为目标的央行会在通胀意外出现时提高实际政策利率——即名义利率的调整幅度超过通胀冲击本身的一比一对应，从而推高实际利率。Jha将其归纳为一条经验法则：名义政策利率的调整幅度大致要能抵消通胀冲击，并再多调整一点以"对抗"它。
- **Monetary policy is the front-end driver.** Because the policy rate directly anchors money-market rates, inflation and central-bank expectations are what set the short end of the curve; the long end is then built on top of those short rates plus term premium and expectations of where the short rate will average over the horizon.
【译】货币政策是短端驱动因素：由于政策利率直接锚定货币市场利率，通胀与央行预期正是决定曲线短端的因素；长端则在这些短端利率之上，叠加期限溢价与对未来短端利率均值的预期而构建。

---

## ③ Formula Reference

**Real vs. nominal policy rate (Fisher relation at the policy level)**
$$
r_{\text{real}}\;=\;i_{\text{policy}}\;-\;\pi^{e}\qquad(\text{expected inflation})
$$
A central bank tightening when $\pi^{e}$ rises is trying to keep the *real* rate positive — the market objects it is "fighting inflation" only when it lets $i$ move slower than $\pi^{e}$.

【译】名义与真实政策利率（政策层面的费雪关系式）：当预期通胀$\pi^e$上升时央行收紧政策，是为了让真实利率维持为正——只有当$i$的调整速度慢于$\pi^e$时，市场才会认为央行在"对抗通胀"方面滞后。

**A simple Taylor-type reaction function**
$$
i^{\ast}=i_{\text{neutral}}+\phi_{\pi}\big(\pi-\pi^{\ast}\big)+\phi_{y}\cdot y_{\text{gap}}
$$

【译】简化版泰勒规则反应函数。

| Variable | Meaning |
|---|---|
| $i^{\ast}$ | the implied target policy rate |
| $i_{\text{neutral}}$ | the neutral / natural rate of the economy |
| $\phi_{\pi}$ | the response coefficient to the inflation gap (typically > 1 for "stability") |
| $\pi-\pi^{\ast}$ | the deviation of inflation from target |
| $\phi_{y}$ | the response coefficient to the output gap |
| $y_{\text{gap}}$ | the output gap (actual minus potential GDP) |

The condition $\phi_{\pi}>1$ is the "Taylor principle": the central bank must move the nominal rate by *more* than the inflation surprise, so that the real rate tightens when inflation runs hot.

【译】$\phi_\pi>1$这一条件即"泰勒原则"：央行必须让名义利率的调整幅度*超过*通胀意外的幅度，从而在通胀走高时收紧真实利率。

**Breakeven inflation as the market's inflation bet (recap from U7)**
$$
\pi^{e}_{\text{market}}\;\approx\;y_{\text{nominal,~Treasury}}\;-\;y_{\text{real,~TIPS}}
$$

【译】盈亏平衡通胀率作为市场的通胀押注（回顾U7）。

---

## ④ Extended Content

【Extended Content】
【译】拓展补充内容。

- **The two-sided risk of ignoring core.** An over-reliance on core inflation risks ignoring a food-and-energy shock that, if expectations turn into wages, *becomes* core. The distinction between "core is the policy target" and "headline feeds core expectations" is precisely why the market watches both and trades the spread between breakeven implied by headline proxies and the long-end anchor.
【译】忽视核心通胀的双面风险：过度依赖核心通胀，可能忽视一次食品/能源冲击——一旦这种冲击传导进入工资预期，就会变成核心通胀本身。"核心通胀是政策目标"与"整体通胀会反馈进核心预期"这两者的区别，正是市场同时关注两者、并交易整体通胀隐含盈亏平衡与长端锚定之间利差的原因。
- **Inflation has a fiscal dimension.** Since the pandemic-period fiscal expansions, part of the market has come to read inflation not only as a monetary phenomenon but as a symptom of fiscal dominance — deficits funded by money creation eventually surface as inflation. The term "fiscal dominance" describes the regime where deficits constrain the independence of the central bank, and it has become a live theme in the G10 rates debate as debt loads have climbed.
【译】通胀的财政维度：自疫情期间的财政扩张以来，部分市场参与者已开始把通胀不仅视为货币现象，也视为财政主导的征兆——由货币创造为赤字融资，最终会以通胀的形式显现。"财政主导"(fiscal dominance)一词描述的正是赤字制约央行独立性的这种体制状态，随着债务规模攀升，它已成为G10利率市场讨论的一个现实议题。
- **Expectation measures the market actually tracks.** The Bundesbank-style "survey expectations" (Consensus/University of Michigan), the market-implied 5y5y forward breakeven, and inflation swaps together form the triangulation that desks use to judge whether long-run expectations have moved — a decisive input for whether the long end reprices on its own or waits for the front end.
【译】市场实际跟踪的预期度量：德国央行式的"调查预期"（Consensus/密歇根大学调查）、市场隐含的5y5y远期盈亏平衡通胀率，以及通胀互换，三者共同构成交易台判断长期预期是否已经变化的交叉验证工具——这是判断长端会独立重新定价、还是会等待短端带动的关键输入。

---

## ⑤ Market Practice Notes (Trading Desk / Portfolio Management View)

【Market Practice Note】
【译】市场实务注释。

- On the desk, the "reaction function" is not a formula you solve but a *posture* you estimate: the market prices the expected path of future policy by reading the central bank's reaction to the *last* data prints and its forward guidance. The gap between what the market prices in and what the bank's own dots imply is the live "policy surprise" every NFP or CPI release is a bet on.
【译】在交易台看来，"反应函数"不是一个可以求解的公式，而是一种需要估计的姿态：市场通过解读央行对最新数据的反应及其前瞻指引，为未来政策路径定价。市场定价与央行自身点阵图暗示路径之间的差距，正是每一次非农或CPI发布时市场实际押注的"政策意外"。
- Carry-traders watch breakevens closely as a "compensation" input: a long-duration position must earn enough carry to compensate for the risk that inflation re-accelerates, which is why the market's favorite hedges (long inflation swaps, TIPS vs. nominal) are quoted off the same breakeven machinery.
【译】Carry交易员密切关注盈亏平衡通胀率，将其作为一项"补偿"输入：长久期头寸必须获得足够的carry，以补偿通胀重新加速的风险——这正是市场最常用的对冲工具（做多通胀互换、TIPS对名义债券）都以同一套盈亏平衡框架报价的原因。
- "Transitory" vs. "persistent" inflation is the single most consequential judgment call in the whole rates complex — desks trade the *slope* of the inflation path, not just the level: a CPI print that overshoots but is read as transitory flattens the policy path, while one read as persistent forces the whole curve higher.
【译】"暂时性"与"持续性"通胀的判断，是整个利率市场中后果最重大的单一判断——交易台交易的是通胀路径的斜率，而不仅是水平：一次超预期但被解读为暂时性的CPI数据会使政策路径趋平，而被解读为持续性的数据则会推动整条曲线走高。

---

## ⑥ China Market Comparison

This section covers three areas: how the PBoC's growth-inflation weighting differs from the Fed's, the headline-vs-core distinction in a Chinese context, and why China's market-implied inflation expectations must be inferred rather than observed directly.

【译】本节涵盖三方面：央行在增长与通胀权重上与Fed的差异、整体与核心通胀区分在中国语境下的体现，以及为何中国市场隐含通胀预期只能推断、而非直接观测。

- **The PBoC's price-stability anchor is "keep prices stable" (保持物价总体稳定)** but the Chinese monetary-policy framework has historically weighed growth more heavily than the Fed does, which is why the PBoC's reaction function is less strictly "inflation-first" — Chinese inflation has been structurally lower and less volatile, so the market's policy-path expectations are driven more by growth and credit data than by inflation prints.
【译】央行的价格稳定目标是"保持物价总体稳定"，但中国货币政策框架历来对增长的权重高于Fed，这也是央行反应函数不像Fed那样严格"通胀优先"的原因——中国通胀在结构上更低、波动更小，因此市场对政策路径的预期更多由增长与信贷数据驱动，而非通胀数据本身。
- **Headline vs. core in China.** Chinese headline CPI (cpi同比) is the headline, but the PBoC and analysts watch CP and PPIN (producer price index) and the GDP deflator carefully; a period of deflationary pressure in the PPI (a negative year-on-year reading) has at times coexisted with modest positive CPI, which is exactly the kind of mixed signal that requires the analyst to build a fuller inflation picture than a single number.
【译】中国的整体与核心通胀：中国整体CPI同比是最常被引用的整体指标，但央行与分析师同样密切关注PPI（生产者价格指数）与GDP平减指数；PPI阶段性通缩（同比负增长）有时会与温和正增长的CPI并存，这正是需要分析师综合多项指标而非依赖单一数字来构建完整通胀图景的典型信号组合。
- **The breakeven-market analogue is thinner.** China's inflation-linked bond market is not actively developed (see U7;), so the market's inflation expectations are read from surveyed inflation expectations, the CPI trend, and the PPI, rather than from a clean TIPS-style breakeven — which means the "market-implied inflation expectation" in China is inferred, not observed.
【译】盈亏平衡市场对照更为单薄：中国通胀挂钩债券市场尚未活跃发展（见U7），因此市场的通胀预期更多是从调查通胀预期、CPI走势与PPI中读出，而非像TIPS那样有一套干净的盈亏平衡指标——这意味着中国的"市场隐含通胀预期"是推断出来的，而非直接观测到的。

---

## ⑦ Key Distinctions

| Concept pair | Key distinction |
|---|---|
| Headline vs. core inflation | headline includes food/energy; core strips them. Central banks target core because supply-driven volatility is not controllable by the policy rate |
| Realized inflation vs. inflation expectations | realized inflation is history; expectations are what shape the yield curve forward. A central bank buys time by keeping expectations anchored, not by controlling any single realized print |
| Transitory vs. persistent inflation | whether an inflation surprise is expected to reverse defines whether it flattens (transitory) or steepens-and-shifts (persistent) the policy path |
| Nominal vs. real policy stance | a hike that merely matches expected inflation leaves the real rate unchanged (neutral); only an *over*-hike that lifts the real rate counts as genuinely restrictive |

---

## ⑧ Discussion Questions / Practice Problems

1. CPI prints 0.5% above target and, on the same day, core inflation comes in at target. What does a "core-first" central bank do, and under what conditions would the headline number still force a response?
2. Using the Taylor-type rule, if the inflation gap narrows by 1 percentage point while the output gap is unchanged, by how much does the implied policy rate fall, assuming $\phi_{\pi}=1.5$?
3. Explain why "fighting inflation" requires $\phi_{\pi}>1$ rather than $\phi_{\pi}=1$. What happens to the real rate if the bank responds by exactly the one-for-one rule?
4. In China, why might the market's inflation expectations be *less* sensitive to a single CPI print than in the U.S.? What data does the market weight instead?

---

## ⑨ Unit Summary

This unit established inflation as the principal macro driver of the nominal front end. The chain runs: realized inflation → expectations → credibility → reaction function → the expected path of the policy rate → the short end of the curve. The single most transferable idea is the Taylor principle ($\phi_{\pi}>1$): what makes policy "restrictive" is not a nominal rate hike per se but a hike that raises the *real* rate. Equipped with this, the next unit traces how the policy rate is actually transmitted into the money market — the slope of the curve's front section and the cash/futures no-arbitrage linkages.

【译】本单元把通胀确立为名义短端利率的首要宏观驱动。其传导链条为：已实现通胀→通胀预期→央行可信度→反应函数→政策利率预期路径→曲线短端。最具迁移价值的观点是泰勒原则（$\phi_\pi>1$）：真正让政策"收紧"的不是名义利率上调本身，而是能推高*真实*利率的上调。掌握这一点后，下一单元将追踪政策利率如何实际传导至货币市场——曲线前段的斜率与现券/期货无套利联动关系。

---

## ⑩ Next Unit Preview

U10 zooms into the *transmission mechanism*: how an announced policy-rate change mechanically shows up in money-market rates (SOFR, repo, commercial paper), how the market prices the expected policy path into the short end via futures, and where the front end of the curve can decouple from the policy rate — e.g., in a funding squeeze or a seasonal turn. This closes the loop that started with inflation and leaves the curve's shape to be explained by the term-structure theories in M4.

【译】U10将聚焦传导机制本身：一次公告的政策利率变动如何机械地体现在货币市场利率（SOFR、回购、商业票据）中，市场如何通过期货把预期政策路径定价进短端，以及曲线短端在何种情况下会与政策利率脱钩——例如融资紧张或季节性转折点。这将闭合始于通胀的这条链条，把曲线形态的解释权交给M4的期限结构理论。
