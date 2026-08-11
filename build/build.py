#!/usr/bin/env python3
"""Build content/M*/U*.md into webapp/js/content/*.js data files.

Usage: python3 build.py [module_dir ...]
  No args -> rebuild all modules found under content/.
  One or more module directory names (e.g. M01_定量工具与债券定价基础) -> rebuild just those.

Each markdown unit file must start with:
  # U<N>. <unit title>
  **模块**：<module label> ｜ **建议时长**：<N>分钟 ｜ **来源**：<sources>
followed by '## <circled-number> <section title>' (①-⑩) sections.

Paragraph-level Chinese glosses (click-to-translate): put a '【译】<Chinese text>'
line immediately after any English paragraph you want translatable. Every <p>
rendered in a section must get exactly one gloss line, or none at all — partial
coverage raises a build error rather than silently misaligning glosses.
"""
import json
import re
import sys
from pathlib import Path

import markdown as md_lib

ROOT = Path(__file__).resolve().parent.parent
CONTENT_DIR = ROOT / "content"
OUT_DIR = ROOT / "webapp" / "js" / "content"

CIRCLED = "①②③④⑤⑥⑦⑧⑨⑩"
COLLAPSIBLE_SECTIONS = {"④", "⑤", "⑥"}  # 拓展延伸理论/固收实务解读/中国市场对照 or EN equivalents

TAG_STYLES = {
    "原文核心结论": "core",
    "拓展补充内容": "extend",
    "市场实务注释": "practice",
    "Primer Core Content": "core",
    "Extended Content": "extend",
    "Market Practice Note": "practice",
    "Core Textbook Conclusion": "core",
}

# Module-directory prefix -> human label for the sidebar "part" separator.
PART_LABELS = {
    "M": "Part A · Textbook Track (Jha × Fabozzi)",
    "R": "Part B · BofA Global Rates Primer Library",
}

MATH_RE = re.compile(
    r"(\$\$.+?\$\$|(?<!\\)\$[^\n$]+?(?<!\\)\$)", re.DOTALL
)  # (?<!\\)$ excludes literal currency signs written as \$ (see restore_math / KaTeX auto-render's own \$ escaping)
HEAD_RE = re.compile(r"^#\s*([A-Z]+)(\d+)\.\s*(.+)$", re.MULTILINE)
META_RE_ZH = re.compile(
    r"^\*\*模块\*\*[：:]\s*(.+?)\s*｜\s*\*\*建议时长\*\*[：:]\s*(\d+)\s*分钟\s*｜\s*\*\*来源\*\*[：:]\s*(.+?)"
    r"(?:\s*｜\s*\*\*来源文件\*\*[：:]\s*(.+))?$",
    re.MULTILINE,
)
META_RE_EN = re.compile(
    r"^\*\*Module\*\*[：:]\s*(.+?)\s*｜\s*\*\*Est\.\s*Time\*\*[：:]\s*(\d+)\s*min\w*\s*｜\s*\*\*Source\*\*[：:]\s*(.+?)"
    r"(?:\s*｜\s*\*\*Source File\*\*[：:]\s*(.+))?$",
    re.MULTILINE,
)
SECTION_RE = re.compile(
    r"^##\s*([①②③④⑤⑥⑦⑧⑨⑩])\s*(.+?)\s*$", re.MULTILINE
)
TAG_RE = re.compile(r"【(" + "|".join(re.escape(k) for k in TAG_STYLES.keys()) + r")】")


def protect_math(text):
    """Replace $...$ / $$...$$ spans with placeholders so Markdown doesn't mangle
    underscores/asterisks inside LaTeX, then hand them back untouched for KaTeX."""
    store = []

    def _sub(m):
        store.append(m.group(1))
        return f"MATHPLACEHOLDERxxx{len(store) - 1}xxx"

    protected = MATH_RE.sub(_sub, text)
    return protected, store


def restore_math(html, store):
    def _sub(m):
        idx = int(m.group(1))
        raw = store[idx]
        escaped = raw.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
        return escaped

    return re.sub(r"MATHPLACEHOLDERxxx(\d+)xxx", _sub, html)


def style_tags(html):
    def _sub(m):
        label = m.group(1)
        cls = TAG_STYLES[label]
        return f'<span class="tag tag-{cls}">{label}</span>'

    return TAG_RE.sub(_sub, html)


TRANSLATE_RE = re.compile(r"^【译】\s*(.+)$", re.MULTILINE)
# Matches <p>...</p> and <li>...</li> (never nested in this corpus — lists render
# "tight", i.e. plain <li>text</li> with no inner <p>, confirmed empirically: a
# gloss line is dropped *entirely* by extract_translations below, never
# blank-replaced, so it never triggers python-markdown's "loose list" rule).
# The backreference (\1) ties each closing tag to its own opener so <p> and <li>
# are never cross-matched.
P_TAG_RE = re.compile(r"<(p|li)>(.*?)</\1>", re.DOTALL)


def extract_translations(text):
    """Pull '【译】...' gloss lines out of the raw markdown before it's rendered —
    each gloss line must sit immediately after the English paragraph or bullet it
    translates. The line is dropped *entirely* (not blank-replaced) so that a
    gloss sitting between two list items doesn't leave behind a blank line that
    would turn a tight list into a "loose" one (each <li> wrapped in its own <p>
    by python-markdown, which would break the 1:1 tag-count pairing below).
    Returns the cleaned text plus the ordered list of Chinese glosses (empty list
    for content that hasn't been given English/Chinese pairing yet, which is the
    normal case for still-Chinese-primary units)."""
    glosses = []
    out_lines = []
    for line in text.split("\n"):
        m = TRANSLATE_RE.match(line)
        if m:
            glosses.append(m.group(1).strip())
            continue
        out_lines.append(line)
    return "\n".join(out_lines), glosses


def inject_translations(html, glosses, context=""):
    """Attach each Chinese gloss to its corresponding <p> or <li> tag, in document
    order. Every rendered <p>/<li> must have exactly one gloss when any are
    present — a count mismatch means a '【译】' line is missing or extra and would
    silently misalign glosses to the wrong paragraph/bullet, so we fail loudly
    instead."""
    if not glosses:
        return html
    tags = list(P_TAG_RE.finditer(html))
    if len(tags) != len(glosses):
        raise ValueError(
            f"{context}: {len(tags)} <p>/<li> tag(s) rendered but {len(glosses)} "
            f"'【译】' gloss line(s) found — every paragraph/bullet needs exactly "
            f"one gloss immediately after it (or none should be translated yet)"
        )

    counter = {"i": 0}

    def _sub(m):
        idx = counter["i"]
        counter["i"] += 1
        tag = m.group(1)
        escaped = (
            glosses[idx]
            .replace("&", "&amp;")
            .replace('"', "&quot;")
            .replace("<", "&lt;")
            .replace(">", "&gt;")
        )
        return f'<{tag} data-zh="{escaped}">{m.group(2)}</{tag}>'

    return P_TAG_RE.sub(_sub, html)


TABLE_TAG_RE = re.compile(r"<table>.*?</table>", re.DOTALL)


def wrap_tables_scrollable(html):
    """Wide variable-glossary/comparison tables shouldn't force the whole page to
    scroll horizontally on narrow screens — give each one its own scroll container."""
    return TABLE_TAG_RE.sub(lambda m: f'<div class="table-scroll">{m.group(0)}</div>', html)


def wrap_currency_dollars(html):
    """Content is full of literal currency '$' signs (\\$100bn, \\$2.14tn — escaped
    with a leading backslash in the .md source to mark 'this is not math'). The
    vendored KaTeX auto-render.js does NOT honor backslash-escaping of '$' (verified
    empirically — it has no such fallback), so a bare '$' left in the DOM text is
    still fair game for its own independent $...$ delimiter search, which will
    happily pair two unrelated currency figures across a whole paragraph and try to
    parse the prose between them as LaTeX (visibly garbled output). The fix that
    actually works with this vendored build: isolate the '$' inside its own
    <span class="usd"> element and pass ignoredClasses:["usd"] to renderMathInElement
    (see webapp/js/app.js) — auto-render's DOM walk skips those spans entirely, so
    the '$' character never enters its delimiter search in the first place."""
    return html.replace("\\$", '<span class="usd">$</span>')


LIST_ITEM_RE = re.compile(r"^\s*(?:[-*]|\d+\.)\s")
TABLE_ROW_RE = re.compile(r"^\s*\|")


def ensure_blank_before_blocks(text):
    """python-markdown (like original Markdown.pl) requires a blank line before a
    list or table starts. Our .md sources sometimes go straight from a '**Header**'
    line, or straight out of a protected $$...$$ math placeholder line, into
    '- item' or '| a | b |' lines — without a blank line that renders as literal
    text inside one <p> instead of an actual <ul>/<table>."""
    lines = text.split("\n")
    out = []
    for line in lines:
        prev_line = out[-1] if out else ""
        is_list, prev_list = bool(LIST_ITEM_RE.match(line)), bool(LIST_ITEM_RE.match(prev_line))
        is_table, prev_table = bool(TABLE_ROW_RE.match(line)), bool(TABLE_ROW_RE.match(prev_line))
        needs_blank = prev_line.strip() and (
            (is_list and not prev_list and not prev_table) or
            (is_table and not prev_table and not prev_list)
        )
        if needs_blank:
            out.append("")
        out.append(line)
    return "\n".join(out)


def md_to_html(text):
    text = ensure_blank_before_blocks(text)
    return md_lib.markdown(text, extensions=["tables", "sane_lists", "fenced_code"])


def parse_unit_file(path: Path):
    raw = path.read_text(encoding="utf-8")

    head_m = HEAD_RE.search(raw)
    if not head_m:
        raise ValueError(f"{path}: missing '# <PREFIX><N>. <title>' heading")
    unit_prefix, unit_num, unit_title = head_m.group(1), head_m.group(2), head_m.group(3).strip()

    meta_m = META_RE_ZH.search(raw) or META_RE_EN.search(raw)
    if not meta_m:
        raise ValueError(f"{path}: missing '**模块**/**Module**...' meta line")
    module_label, duration, sources, source_file = meta_m.groups()

    body = raw[meta_m.end():]
    matches = list(SECTION_RE.finditer(body))
    if not matches:
        raise ValueError(f"{path}: no '## <circled-num> <title>' sections found")

    sections = []
    for i, m in enumerate(matches):
        circ, title = m.group(1), m.group(2).strip()
        start = m.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(body)
        section_body = body[start:end].strip()
        section_body, glosses = extract_translations(section_body)
        protected, store = protect_math(section_body)
        html = md_to_html(protected)
        html = restore_math(html, store)
        html = style_tags(html)
        html = wrap_tables_scrollable(html)
        html = wrap_currency_dollars(html)
        html = inject_translations(html, glosses, context=f"{path.name} section {circ}")
        sections.append({
            "num": circ,
            "title": title,
            "html": html,
            "collapsible": circ in COLLAPSIBLE_SECTIONS,
        })

    unit = {
        "id": f"{unit_prefix}{unit_num.zfill(2)}",
        "title": unit_title,
        "duration": int(duration),
        "sources": sources.strip(),
        "sourceFile": source_file.strip() if source_file else None,
        "sections": sections,
    }
    return unit, module_label.strip()


MODULE_LABEL_PREFIX_RE = re.compile(r"^[A-Z]+\d+\s+(.+)$")


def parse_module_dir(mod_dir: Path):
    dm = re.match(r"^([A-Z]+)(\d+)_(.+)$", mod_dir.name)
    if not dm:
        raise ValueError(f"Bad module directory name: {mod_dir.name}")
    mod_prefix, mod_num, dir_title = dm.group(1), dm.group(2), dm.group(3)
    mod_id = f"{mod_prefix}{mod_num}"

    unit_files = sorted(mod_dir.glob("*.md"))
    if not unit_files:
        raise ValueError(f"{mod_dir}: no unit .md files found")

    parsed = [parse_unit_file(f) for f in unit_files]
    units = [u for u, _label in parsed]

    # Prefer the English module name carried in each unit's own meta line
    # (e.g. "M1 Quantitative Tools & Bond Pricing Fundamentals") over the
    # Chinese directory name — the directory names were never renamed when
    # the book's content was translated to English.
    first_label = parsed[0][1]
    label_m = MODULE_LABEL_PREFIX_RE.match(first_label)
    mod_title = label_m.group(1) if label_m else dir_title.replace("_", " ")

    return {
        "id": mod_id,
        "title": mod_title,
        "part": PART_LABELS.get(mod_prefix, mod_prefix),
        "units": units,
    }


def build_module(mod_dir: Path):
    module = parse_module_dir(mod_dir)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / f"{module['id'].lower()}.js"
    payload = json.dumps(module, ensure_ascii=False, indent=2)
    js = (
        f"// AUTO-GENERATED by build/build.py from content/{mod_dir.name}/\n"
        f"// Edit the source .md files there and rerun build.py — do not hand-edit this file.\n"
        f"(function(){{\n"
        f"  window.HANDBOOK_DATA = window.HANDBOOK_DATA || {{ modules: [] }};\n"
        f"  window.HANDBOOK_DATA.modules.push({payload});\n"
        f"}})();\n"
    )
    out_path.write_text(js, encoding="utf-8")
    n_units = len(module["units"])
    n_sections = sum(len(u["sections"]) for u in module["units"])
    print(f"  {mod_dir.name} -> {out_path.relative_to(ROOT)}  ({n_units} units, {n_sections} sections)")


def main():
    args = sys.argv[1:]
    if args:
        mod_dirs = [CONTENT_DIR / a for a in args]
    else:
        mod_dirs = sorted(
            p for p in CONTENT_DIR.iterdir()
            if p.is_dir() and re.match(r"^[A-Z]+\d+_", p.name)
        )

    print(f"Building {len(mod_dirs)} module(s):")
    for mod_dir in mod_dirs:
        build_module(mod_dir)
    print("Done.")


if __name__ == "__main__":
    main()
