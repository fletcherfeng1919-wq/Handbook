# 交接文档 — Interest Rate Handbook 项目

> 写给完全没有上下文的新会话。项目不是 git 仓库（`git status` 会报 `fatal: not a git repository`），没有版本控制安全网，改动前多验证。

> **新会话先看这里**：本文档主体写于更早的一次会话，下面「后续会话更新日志」记录了之后每次会话的增量变化，按时间倒序读最新的即可，不要只读主体部分就以为那是当前状态。

## 后续会话更新日志

### 2026-08-11 更新

在 HANDOFF.md 主体写完之后，又发生了两轮后续工作：

**A. 补齐 `<li>` 列表项的翻译点击功能**（这是这次更新前最大的一次修复，比主体文档记录的"61个零翻译小节"更隐蔽）：
- 根源问题：`build.py` 的 `P_TAG_RE` 原来只匹配 `<p>` 标签（`re.compile(r"<p>(.*?)</p>", re.DOTALL)`），导致所有 `<li>`（无序/有序列表项）永远不会被 `inject_translations()` 处理——即使 markdown 源文件里给某个列表项写了 `【译】`，也会在渲染后被直接丢弃对不上标签，前端点击列表项完全没有翻译弹出效果。旧的"零翻译覆盖"审计脚本查不出这个问题，因为很多小节整体是有翻译覆盖的（标题/正文段落都有），只是列表项本身被漏掉。是用户自己在 UI 里点击一个高亮的列表项发现没反应才暴露的。
- 修复：`P_TAG_RE` 改成 `re.compile(r"<(p|li)>(.*?)</\1>", re.DOTALL)`；`webapp/js/app.js` 的 `initParagraphTranslation()` 点击选择器从 `p[data-zh]` 扩展成 `p[data-zh], li[data-zh]`；`webapp/css/style.css` 的 hover/open 样式同步扩展。
- 之后逐个单元排查并补写了全部 35 个 Part A 单元（M01-M10）里此前从未被翻译覆盖的列表项译文（原诊断预估620项，纠正后实际约509项）。最终全量审计（每个小节 `<p>/<li>` 标签数 vs `【译】`行数逐一比对）确认 0 处不匹配。
- 用 headless Chrome 模拟点击多个修复过的 `<li>` 做了端到端验证（不只是 build.py 能编译通过，是真的在浏览器里点击后弹出了正确的中文译文）。

**B. 新增内容**（用户逐条明确要求，已全部完成）：
- U02（`content/M01_定量工具与债券定价基础/U02_债券定价机制与收益率度量.md`）：③新增微分形式贴现公式（连续复利极限，$X(t)=e^{-rt}$ 及对应 ODE）；扩充 day-count 管理索引表，覆盖中国银行间/交易所债券、NCD、境内利率互换、CNH债、HKD债等产品；新增付息频率对照表（美债/中国国债/地方债/政金债/信用债/NCD/CNH债/HKD债，含 iBond 类季度付息）。
- U03（`.../U03_久期与凸性.md`）：③新增久期/凸性的 Taylor 展开推导（$D=-\frac{1}{P}\frac{dP}{dy}$、$C=\frac{1}{P}\frac{d^2P}{dy^2}$ 的推导过程）；新增"1亿元人民币、1-30年关键期限速算表"（CGB 现券 DV01 vs FR007 IRS DV01 对照，附三点说明流动性/久期差异导致的注意事项）。
- U05（`.../U05_回购市场_Carry与远期利率入门.md`）：③新增 forward rate 速算法、bootstrapping 递归公式（Step1/Stepn显式表达）、spot/par/forward rate 三者的精确定义与计算/理解方式、forward-starting IRS 公式、常见 forward rate 种类（mM forward、mY forward、imminent start）及速算捷径；④新增信用债回购报价惯例（为什么是 SOFR+ 而不是 SOFR-，与②中国债GC/特殊券逻辑的镜像对照）+ 双边报价的买卖价差机制说明（示例："SOFR+10 bid / SOFR+25 offer"，含利差随信用资质/流动性走阔的说明、以及该利差作为压力时期流动性指标的作用）。
- 每次新增都严格遵循主体文档「踩过的坑」第1条的空行纪律（新增内容时曾两次踩到"缺空行导致段落合并、译文行数对不上"的坑，具体是 U02 的微分贴现公式段落和 U03 的 Taylor 展开推导段落，均已修正；U05 这次新增全程注意空行纪律，一次通过没有再踩坑）。

**C. 重新生成 PDF**：`dist/Interest_Rate_Handbook.pdf`（全量16模块，302页/22.4MB）与 `dist/Interest_Rate_Handbook_PartA.pdf`（仅 Part A 10模块，141页/4.3MB，`make_pdf.py --part-a`）均已用今天的最新内容重新生成，并用 `pdftotext` 抽取文本确认新增的 U05 信用债回购内容确实出现在两份 PDF 里（不只是构建脚本没报错）。

**未完成/待办，新会话接手时注意**：
- `dist/Interest_Rate_Handbook.zip` 离线分发包**还没有**用今天的内容重新打包，仍是旧版本，如果用户要离线包记得先重新打包。
- 项目至今仍**不是 git 仓库**。用户已明确要求"稍后提交到 GitHub，连同这份交接文档一起"，但截至本次更新**尚未执行**——如果后续会话被要求执行，记得：(1) 先确认要推到哪个 GitHub 仓库/是否已有远程地址，这个信息目前没有记录；(2) `git init` 后把 `HANDOFF.md` 本身也 `git add` 进去，不要漏掉；(3) `dist/`、`sources/`、`build/venv/` 体积较大，提交前跟用户确认是否要用 `.gitignore` 排除（尤其是 PDF 和 venv）。

---

## 项目是什么

一个不依赖后端、纯 `file://` 打开即用的 HTML 单页应用，把 Siddhartha Jha《Interest Rate Markets》+ Frank Fabozzi《Handbook of Fixed Income Securities》（精选~22章）交叉重组成 33 个学习单元（M01-M10，含总结+术语表共35个单元），外加一个独立的英文 Part B 分支（M09结尾/R01-R06，22个单元，来自 BofA Global Research 的 Rates Primer Library）。

**项目根目录**：`/Users/sabacus/Projects/interest_rate_handbook/`

核心设计原则（长期不变，别重新发明）：
- 内容源文件是 `content/M0X_*/U*.md` / `content/R0X_*/R*.md`，Markdown 手写，`build/build.py` 编译成 `webapp/js/content/*.js`（**这些 js 文件是生成产物，永远不要手改，改完 .md 后重新跑 build.py**）。
- 每个单元固定十段式模板：①前置学习目标 ②核心知识点 ③公式汇总 ④拓展延伸理论 ⑤实务解读 ⑥中国市场对照 ⑦易混淆概念 ⑧思考题 ⑨单元小结 ⑩预习指引。
- 三色标签体系：【Core Textbook Conclusion】/【Extended Content】/【Market Practice Note】（中译：原文核心结论/拓展补充内容/市场实务注释）。
- **双语机制**：正文以英文为主，每个可翻译的英文段落后紧跟一行 `【译】<对应中文>`。build.py 的 `extract_translations()`/`inject_translations()` 会把这些 `【译】` 行抽出、再作为 `data-zh="..."` 属性挂回渲染出的对应 `<p>` 标签上。前端点击该段落即弹出中文翻译（`webapp/js/app.js` 的 `initParagraphTranslation()`）。**这个机制非常严格，见下面"踩过的坑"第1条，新会话务必先读那条再动手写翻译。**

## 已经完成了什么（本次会话）

本次会话是在**用户另外派了一个 agent 做了一轮工作之后**接手的。那个 agent 把 Part A 从 28 个单元扩到 35 个（新增 U9/U10/U17/U28/U29/U32/U33），并把全部内容翻成了英文，但留下了没修完的坑：5 个文件 meta 行格式错误导致编译直接崩溃、若干处英文段落数与中文翻译行数对不上、以及**最严重的：33 个单元里有 61 个小节完全没有任何中文翻译覆盖**（这个 bug 很隐蔽——build.py 只在"有翻译但数量对不上"时报错，"整节完全没翻译"是合法通过编译的，所以之前一直没被发现，是用户自己读的时候发现某些段落点不出翻译才暴露的）。

本次会话做的事：
1. **修复 5 个编译崩溃的文件**（meta 行混用中英文标签，两个正则都匹配不上）。
2. **修复所有翻译行数不匹配的 bug**（常见原因：一段英文里插了个表格/列表/公式块，markdown 把原本一段拆成两个 `<p>`，但对应的 `【译】` 只写了一行）。
3. **补全全部 61 个"完全零翻译"的小节**——集中在③公式汇总小节（含大量算例）和⑨⑩收尾小节，逐文件用脚本先探出真实的 `<p>` 边界、再手写匹配的中文译文（详见下面"踩过的坑"第2条，这是本次会话最耗时的部分）。
4. **重写了 M10（U34 单元小结、U35 术语总表）**——这两个文件之前还是~50%中文，而且引用的是旧结构（26单元/9模块），已更新为准确反映当前 33单元/10模块 结构的英文内容+中文翻译。
5. **把 UI 壳层（index.html / app.js / style.css）从中文改成英文**，与正文语言保持一致。
6. **修了 build.py 里一个模块标题 bug**：侧边栏模块标题原来是从中文目录名（如 `M01_定量工具与债券定价基础`）派生的，即使正文已全英文，标题栏还是中文。改成优先从每个单元自己的 `**Module**：M1 English Name｜...` meta 行提取标题（见 `build.py` 的 `parse_module_dir()`/`MODULE_LABEL_PREFIX_RE`），**没有改目录名本身**（改目录名风险更高，其他路径引用可能断）。
7. **从零搭建了 PDF 导出流水线**（之前不存在）：
   - `webapp/print.html` + `webapp/js/print.js` + `webapp/css/print.css`——一套独立的线性渲染路径（不是 SPA 那套逻辑），把全书（封面+目录+全部模块/单元）渲染成一个长文档，中文翻译直接内联显示（不是点击展开，因为 PDF 没法交互）。
   - `build/make_pdf.py`——用 headless Chrome 的 `--print-to-pdf` 把 print.html 转成 PDF，再用 pdfplumber 定位每个标题的页码，最后用 pypdf 写入嵌套书签（模块>单元）。
   - 产出：`dist/Interest_Rate_Handbook.pdf`，294页，全部73个书签（16模块+57单元，Part A+Part B合计）都正确定位，无缺失。
8. **打包了离线分发包** `dist/Interest_Rate_Handbook.zip`（37MB）：内含 `webapp/`（交互式网页版）+ `dist/Interest_Rate_Handbook.pdf`，配一个 README.txt。**按用户要求排除了 `sources/`**（原始 PDF 源文件，用户原话"the pdf version output only need the app itself, the source pdf can neglect"）。解压到全新目录验证过能正常打开。这就是"公司内网访问"问题的答案——用户在被问到时选择的场景是"锁定的办公电脑、没有共享盘"，所以方案是这个可以整个拷贝走（U盘/邮件/IM都行）的自包含 zip，双击 `webapp/index.html` 就能用，不需要装任何东西、不需要服务器。

**验证状态**：全量重新编译 (`python3 build.py`) 通过，全量审计脚本确认 0 处翻译行数不匹配、0 处零翻译覆盖、0 处乱码（`grep -rnE '">"|�' content/`），已用 headless Chrome 对多个修复过的单元做了点击测试（模拟点击段落→确认弹出正确中文）。

## 当前卡在哪

**没有卡住**，用户是主动结束会话、要求写交接文档，不是遇到了阻塞。以下是**没做但可能值得后续验证**的事项，供参考：

1. 本次补写的 61 个小节的中文译文，是在有限时间内快速但认真写的，**没有做第二轮人工校对**。用户是母语中文+金融背景，如果有空建议抽查几段准确性/术语是否地道。
2. PDF 书签结构只用 pypdf 做了程序化验证（页码单调递增、73个标题全部命中），**没有在真实 PDF 阅读器（如 Preview.app）里肉眼确认过书签侧栏和分页效果**。
3. 全程在 macOS + Chrome headless 下测试，**没有在实际的"锁定办公电脑"环境（可能是 Windows/其他浏览器）里跑过**，如果用户反馈打不开或样式异常，先查浏览器兼容性。
4. Part B（R01-R06，BofA 英文原生内容）本次**没有动**——它本来就是纯英文源材料，从没有过中文翻译，这是正常状态不是遗漏，未来会话别误以为这是没做完的活。

## 下一步计划

按用户原始需求清单（详见下方"标准操作命令"之前累积的规范），目前已知的固定需求全部完成。如果用户继续提要求，大概率是以下几类：
- 翻译质量抽查/修正（针对上面"当前卡在哪"第1条）。
- 内容本身的增补（比如再加案例测算——用户之前明确要求过"增加一些案例测算"，如果后续还要加，优先加在③公式汇总小节里，跟现有案例风格保持一致：先给出公式，再给一个带真实数字的算例）。
- 如果后续还要发布/更新 PDF 或 zip，直接重跑 `make_pdf.py` 和打包命令即可（见下方命令清单），不需要重新设计流水线。

## 踩过的坑——新会话绝对别再踩

### 1. 【译】翻译行机制极其严格，写之前必须先跑诊断脚本，不要凭读 markdown 源码猜段落边界

规则：
- 一个小节里只要**有任何**一行 `【译】`，那这个小节里**每一个**渲染出的 `<p>` 标签都必须有且仅有一行紧跟其后的 `【译】`，多一个少一个都会导致 build.py 报错崩溃（这是好事，说明验证机制在工作）。
- 一个小节里**完全没有** `【译】` 行是合法的（会跳过翻译），但这正是本次会话发现的大坑——61 个小节就是这么被漏掉的。**新写内容或检查旧内容时，光看 build 能不能过不够，必须额外跑"零翻译覆盖"审计**（见下面脚本）。
- 独立成段的 `$$...$$` 公式块（前后有空行隔开），会渲染成**它自己的** `<p>`，需要**自己的** `【译】`——不要以为它会跟着前面的标题算一段。
- 粗体标题紧跟 `$$` 公式、中间**没有空行**，markdown 会把它们合成**一个** `<p>`，只需要一行 `【译】`。
- 表格、无序/有序列表本身不需要翻译覆盖（约定如此），但如果公式块紧跟在列表项后面且没缩进，markdown 有时会让公式"跳出"列表、单独成为一个顶层 `<p>`——这种情况很难靠肉眼判断，**必须用脚本实际渲染看 `<p>` 个数，不要猜**。

诊断脚本（在 `build/` 目录、激活 venv 后运行，改 `circ` 和文件路径即可复用）：
```python
import sys; sys.path.insert(0, '.')
import build as B
from pathlib import Path
raw = Path('../content/<模块目录>/<文件名>.md').read_text(encoding='utf-8')
meta_m = B.META_RE_ZH.search(raw) or B.META_RE_EN.search(raw)
body = raw[meta_m.end():]
matches = list(B.SECTION_RE.finditer(body))
for i, m in enumerate(matches):
    circ = m.group(1)
    if circ != '③': continue  # 改成要检查的小节编号
    start = m.end()
    end = matches[i+1].start() if i+1 < len(matches) else len(body)
    section_body = body[start:end].strip()
    section_body, glosses = B.extract_translations(section_body)
    protected, store = B.protect_math(section_body)
    html = B.md_to_html(protected)
    html = B.restore_math(html, store)
    ps = list(B.P_TAG_RE.finditer(html))
    print('P COUNT', len(ps), 'GLOSS COUNT', len(glosses))
    for j, p in enumerate(ps):
        print(f'--P{j}--', p.group(1)[:150].replace(chr(10), ' '))
```

全量"零翻译覆盖"审计脚本（这是本次发现61个坑用的脚本，建议每次大改动后都跑一次，不要只信任 build.py 自己的报错）：
```python
import sys; sys.path.insert(0, '.')
import build as B
from pathlib import Path
files = sorted(Path('../content').glob('*/U*.md')) + sorted(Path('../content').glob('*/R*.md'))
mismatches, zero_cov = [], []
for path in sorted(set(files)):
    raw = path.read_text(encoding='utf-8')
    meta_m = B.META_RE_ZH.search(raw) or B.META_RE_EN.search(raw)
    if not meta_m:
        mismatches.append((path.name, 'NO_META')); continue
    body = raw[meta_m.end():]
    matches = list(B.SECTION_RE.finditer(body))
    for i, m in enumerate(matches):
        circ = m.group(1)
        start = m.end()
        end = matches[i+1].start() if i+1 < len(matches) else len(body)
        section_body = body[start:end].strip()
        section_body, glosses = B.extract_translations(section_body)
        protected, store = B.protect_math(section_body)
        html = B.restore_math(B.md_to_html(protected), store)
        ps = list(B.P_TAG_RE.finditer(html))
        real_ps = [p for p in ps if len(p.group(1).strip()) > 0]
        if glosses and len(ps) != len(glosses):
            mismatches.append((path.name, circ, f'{len(ps)} p vs {len(glosses)} gloss'))
        if real_ps and not glosses and path.name.startswith('U'):  # R系列本来就不需要翻译，别误报
            zero_cov.append((path.name, circ, len(real_ps)))
print('Mismatches:', len(mismatches)); [print(' ', x) for x in mismatches]
print('Zero-coverage:', len(zero_cov)); [print(' ', x) for x in zero_cov]
```

### 2. 批量脚本改同一个文件的多个小节时，位置偏移量（offset）会失效，可能静默写坏数据

本次会话早期写过一个脚本：先算好文件里所有小节的位置，然后循环编辑小节 A、小节 B……但 Python 的 `enumerate()` 在循环开始时就已经绑定了旧的位置列表，编辑小节 A 后文本长度变了，小节 B 的位置全部偏移，脚本却还在用旧位置去切字符串。**这次算运气好**——build.py 自己的行数校验直接报错崩溃，而不是静默写入错位的垃圾内容，所以没有真的损坏文件。

**教训**：以后凡是要脚本化修改同一文件的多个小节，要么（a）一次只处理一个小节，每次编辑后重新读取+重新解析文件，要么（b）老老实实用 Edit 工具、每次给足够独特的上下文手动改。不要对着一份"提前算好、之后不再更新"的位置列表做多处编辑。

### 3. 每改完一个文件，立刻单独编译这个模块，别攒着最后一起编译

工作流：改 `.md` → `python3 build.py <模块目录名>` → 确认这个模块干净 → 下一个文件。本次会话全程这么做，出错能立刻定位到刚改的那个文件，不会几十个文件的错误堆在一起难排查。

### 4. Shell 工作目录会在 Bash 调用之间意外重置

多次遇到过 `no such file or directory: venv/bin/activate` 的报错，原因是以为上一条命令的 `cd` 还生效，其实没有。**每次都用完整路径显式 `cd`**：
```bash
cd /Users/sabacus/Projects/interest_rate_handbook/build && source venv/bin/activate && python3 build.py ...
```

### 5. 模块标题来自 meta 行，不是目录名——别通过改目录名来"修"标题问题

如果以后又看到侧边栏模块标题显示中文（如 "M01 · 定量工具与债券定价基础"），先查 `build.py` 的 `parse_module_dir()` 是否还在正确读取每个单元文件里的 `**Module**：...` meta 行——**不要**尝试把 `content/M01_定量工具与债券定价基础/` 这类目录重命名成英文，目录名本身从来没改过，改了有风险破坏其他引用。

### 6. PDF 书签生成必须先跳过目录页，否则所有书签都会指向同一页

`build/make_pdf.py` 用纯文本搜索来定位每个标题所在的页码，但目录页（TOC）本身也包含每个单元标题的文字（作为链接文本），朴素搜索会优先命中目录页而不是正文页。解决方式是 `webapp/js/print.js` 在目录之后、正文之前插入一个肉眼不可见的标记 `§CONTENT-START-MARKER§`，`make_pdf.py` 先定位这个标记所在页，所有正文搜索都从这页之后开始。**如果以后书签又全部指向第2-3页，先查这个标记是否还在、`make_pdf.py` 里 `content_start` 的查找逻辑是否还在模块/单元搜索循环之前执行。**

### 7. print.html 那套渲染逻辑跟主 app（index.html/app.js）是两套独立代码，不会自动同步

`webapp/print.html` + `webapp/js/print.js` + `webapp/css/print.css` 是专门为生成 PDF 写的一套独立、简化过的 DOM 渲染逻辑（没有可折叠 `<details>`、翻译永远内联显示而不是点击展开）。**以后如果改了 `app.js` 里正文内容的渲染方式，print.js 不会跟着变**，要手动同步。

### 8. 不要用 Agent 工具做这个项目的批量内容编辑（历史教训，非本次会话）

更早的一次会话里，尝试用 Agent 工具后台并行翻译多个文件，反复遇到 "You've hit your session limit" 的报错，导致有些文件翻译了一半就断掉、有些文件看起来"在处理"其实 agent 已经挂了，最后靠人工挨个文件核对才理清楚状态（也正是这次没核对干净，才导致本次会话开头发现的那 61 个零翻译小节）。**直接用 Read/Write/Edit/Bash 顺序处理，别指望后台 agent 帮忙批量翻译这个项目的内容**——本次会话全程直接操作，一次没失败。如果非要用 agent，**每个"agent 说做完了"的文件都要重新跑第1条的审计脚本验证，不要相信 agent 自己的汇报**。

## 标准操作命令

```bash
# 编译全部模块
cd /Users/sabacus/Projects/interest_rate_handbook/build
source venv/bin/activate
python3 build.py

# 只编译一个模块（改完某个文件后常用）
python3 build.py M08_风险管理与对冲

# 重新生成 PDF（会自动重新用 headless Chrome 渲染 print.html，再插入书签）
python3 make_pdf.py

# 全项目乱码扫描
cd /Users/sabacus/Projects/interest_rate_handbook/content
grep -rnE '">"|�' .

# 重新打包离线 zip（webapp/ + dist/Interest_Rate_Handbook.pdf，排除 sources/ 和 print 相关构建文件）
# 参考本次会话做法：rsync webapp/ 到暂存目录（排除 print.html/css/js），
# 拷贝 dist/Interest_Rate_Handbook.pdf 进去，配 README.txt，zip 打包。
```

## 关键文件路径速查

| 用途 | 路径 |
|---|---|
| 内容源文件（Part A，中文目录+双语md） | `content/M0X_*/U*.md` |
| 内容源文件（Part B，纯英文） | `content/R0X_*/R*.md` |
| 编译脚本 | `build/build.py` |
| PDF 生成脚本 | `build/make_pdf.py` |
| Python 虚拟环境 | `build/venv`（已装 markdown/pypdf/pdfplumber） |
| 主网页 App | `webapp/index.html` + `webapp/js/app.js` + `webapp/css/style.css` |
| 编译产物（勿手改） | `webapp/js/content/*.js` |
| PDF 专用渲染逻辑 | `webapp/print.html` + `webapp/js/print.js` + `webapp/css/print.css` |
| 原始来源 PDF（未随离线包分发） | `sources/` |
| 最终交付物 | `dist/Interest_Rate_Handbook.pdf`、`dist/Interest_Rate_Handbook.zip` |
