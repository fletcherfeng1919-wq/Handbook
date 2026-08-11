#!/usr/bin/env python3
"""Generates the print/PDF edition of the handbook:
  1. Renders webapp/print.html (all 57 units, inline Chinese translations,
     KaTeX-rendered formulas) to a PDF via headless Chrome.
  2. Adds nested PDF bookmarks (Module > Unit) by locating each heading's
     page number with pdfplumber and writing an outline with pypdf.

Usage:
  cd build && source venv/bin/activate && python3 make_pdf.py            # full book (Part A + B)
  cd build && source venv/bin/activate && python3 make_pdf.py --part-a   # Part A only, no Part B chart images -> much smaller file
"""
import re
import shutil
import subprocess
import sys
from pathlib import Path

import build as B

ROOT = Path(__file__).resolve().parent.parent
WEBAPP = ROOT / "webapp"
CONTENT = ROOT / "content"
DIST = ROOT / "dist"

PART_A_ONLY = "--part-a" in sys.argv
RAW_PDF = DIST / ("_raw_parta.pdf" if PART_A_ONLY else "_raw.pdf")
FINAL_PDF = DIST / ("Interest_Rate_Handbook_PartA.pdf" if PART_A_ONLY else "Interest_Rate_Handbook.pdf")

CHROME_CANDIDATES = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    shutil.which("google-chrome"),
    shutil.which("chromium"),
]


def find_chrome():
    for c in CHROME_CANDIDATES:
        if c and Path(c).exists():
            return c
    sys.exit("No Chrome/Chromium binary found — install Google Chrome or set CHROME_CANDIDATES.")


def ordered_modules():
    """Same directory order build.py's main() uses, so titles/order match
    exactly what's baked into webapp/js/content/*.js (and thus print.html).
    Filtered to M-prefixed (Part A) dirs only in --part-a mode, mirroring
    print.js's own ?part=a filter so bookmark lookups never search for a
    Part B heading that was never rendered onto a page."""
    dirs = sorted(p for p in CONTENT.iterdir() if p.is_dir() and re.match(r"^[A-Z]+\d+_", p.name))
    if PART_A_ONLY:
        dirs = [d for d in dirs if d.name.startswith("M")]
    return [B.parse_module_dir(d) for d in dirs]


def render_pdf(chrome_path):
    DIST.mkdir(exist_ok=True)
    print_html = WEBAPP / "print.html"
    url = f"file://{print_html}" + ("?part=a" if PART_A_ONLY else "")
    cmd = [
        chrome_path, "--headless=new", "--disable-gpu", "--no-sandbox",
        f"--print-to-pdf={RAW_PDF}", "--no-pdf-header-footer",
        url,
    ]
    print("Rendering PDF via headless Chrome (this can take ~10s for 300 pages)...")
    subprocess.run(cmd, check=True, capture_output=True)
    if not RAW_PDF.exists():
        sys.exit("Chrome did not produce a PDF.")
    print(f"  wrote {RAW_PDF} ({RAW_PDF.stat().st_size / 1e6:.1f} MB)")


def norm(s):
    return re.sub(r"\s+", " ", s).strip()


def build_page_index(raw_pdf_path):
    """One normalized-text blob per page, for substring heading lookups."""
    import pdfplumber
    pages = []
    with pdfplumber.open(raw_pdf_path) as pdf:
        for page in pdf.pages:
            pages.append(norm(page.extract_text() or ""))
    return pages


def find_page(pages, needle, start_from=0):
    needle = norm(needle)
    for i in range(start_from, len(pages)):
        if needle in pages[i]:
            return i  # 0-indexed
    return None


def add_bookmarks(modules, pages):
    from pypdf import PdfReader, PdfWriter

    reader = PdfReader(RAW_PDF)
    writer = PdfWriter()
    writer.append(reader)

    writer.add_outline_item("Cover", 0)
    toc_page = find_page(pages, "Table of Contents", start_from=0) or 1
    writer.add_outline_item("Table of Contents", toc_page)

    # The TOC page itself lists every module/unit title as link text, so a
    # plain substring search started at page 0 would match the TOC listing
    # instead of the real heading — start past the marker print.js emits
    # right before the first module, so every search below only ever sees
    # real content pages.
    content_start = find_page(pages, "CONTENT-START-MARKER", start_from=0)
    cursor = content_start if content_start is not None else 0

    missed = []
    for mod in modules:
        mod_needle = f"{mod['id']} · {mod['title']}"
        mod_page = find_page(pages, mod_needle, start_from=cursor)
        if mod_page is None:
            missed.append(mod_needle)
            mod_page = cursor
        else:
            cursor = mod_page
        mod_bm = writer.add_outline_item(f"{mod['id']} · {mod['title']}", mod_page)
        for unit in mod["units"]:
            # "Est. Time" always immediately follows the real heading (never
            # true in the TOC listing) — pins the match to the actual page.
            # Fall back to the bare title if that exact phrase doesn't land
            # (pdfminer occasionally drops a word from a kerned text run;
            # by this point cursor is already well past the TOC, so a bare
            # title match can no longer collide with the TOC listing).
            unit_needle = f"{unit['id']}. {unit['title']} Est. Time"
            unit_page = find_page(pages, unit_needle, start_from=cursor)
            if unit_page is None:
                unit_page = find_page(pages, f"{unit['id']}. {unit['title']}", start_from=cursor)
            if unit_page is None:
                missed.append(unit_needle)
                unit_page = cursor
            else:
                cursor = unit_page
            writer.add_outline_item(f"{unit['id']}. {unit['title']}", unit_page, parent=mod_bm)

    if missed:
        print(f"  WARNING: {len(missed)} heading(s) not matched in extracted text (bookmark may point to previous heading instead):")
        for m in missed:
            print(f"    - {m}")

    with open(FINAL_PDF, "wb") as f:
        writer.write(f)


def main():
    if PART_A_ONLY:
        print("Mode: Part A only (Jha/Fabozzi textbook track, no BofA chart images)")
    chrome = find_chrome()
    render_pdf(chrome)

    print("Building module/unit index from source content...")
    modules = ordered_modules()
    total_units = sum(len(m["units"]) for m in modules)
    print(f"  {len(modules)} modules, {total_units} units")

    print("Extracting page text for bookmark lookup...")
    pages = build_page_index(RAW_PDF)
    print(f"  {len(pages)} pages")

    print("Adding nested outline (bookmarks)...")
    add_bookmarks(modules, pages)

    RAW_PDF.unlink()
    print(f"Done: {FINAL_PDF} ({FINAL_PDF.stat().st_size / 1e6:.1f} MB)")


if __name__ == "__main__":
    main()
