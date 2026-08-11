// Renders the entire book (all modules, all units, every section fully
// expanded) into one linear document for print/PDF export. Unlike app.js's
// click-to-reveal, every paragraph's Chinese gloss is rendered immediately
// visible beneath it, since a static PDF has no click interaction.
(function () {
  "use strict";

  var MODULES = (window.HANDBOOK_DATA && window.HANDBOOK_DATA.modules) || [];

  // ?part=a restricts the export to Part A (the M-prefixed Jha/Fabozzi textbook
  // track) and drops Part B (R-prefixed BofA primers) — mainly to keep the PDF
  // small, since Part B's 70 embedded chart images are the bulk of the file size.
  if (new URLSearchParams(location.search).get("part") === "a") {
    MODULES = MODULES.filter(function (m) { return m.id.charAt(0) === "M"; });
  }

  function escapeHtml(s) {
    var tmp = document.createElement("div");
    tmp.textContent = s == null ? "" : String(s);
    return tmp.innerHTML;
  }

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function buildCover(totalUnits, totalMinutes) {
    var hours = Math.round((totalMinutes / 60) * 10) / 10;
    return (
      '<section class="pdf-cover">' +
        '<div class="pdf-cover-kicker">Print / PDF Reference Edition</div>' +
        "<h1>Interest Rate Handbook</h1>" +
        '<p class="pdf-cover-sub">An interleaved study of Siddhartha Jha’s <i>Interest Rate Markets: A Practical Approach to Fixed Income</i> ' +
        "and Frank J. Fabozzi’s <i>The Handbook of Fixed Income Securities</i>, plus BofA Global Research’s <i>Rates Primer Library</i>.</p>" +
        '<div class="pdf-cover-stats">' +
          "<div><b>" + totalUnits + "</b><span>units</span></div>" +
          "<div><b>" + hours + "</b><span>hours</span></div>" +
          "<div><b>" + MODULES.length + "</b><span>modules</span></div>" +
        "</div>" +
        '<div class="pdf-cover-footnote">Generated ' + todayStr() + " · each paragraph’s Chinese translation is printed inline beneath it.</div>" +
      "</section>"
    );
  }

  function buildToc() {
    var html = '<section class="pdf-toc"><h2>Table of Contents</h2>';
    var lastPart = null;
    MODULES.forEach(function (mod) {
      if (mod.part && mod.part !== lastPart) {
        html += '<div class="pdf-toc-part">' + escapeHtml(mod.part) + "</div>";
        lastPart = mod.part;
      }
      html += '<div class="pdf-toc-module"><a href="#mod-' + escapeHtml(mod.id) + '">' + escapeHtml(mod.id) + " · " + escapeHtml(mod.title) + "</a></div>";
      html += '<ul class="pdf-toc-units">';
      mod.units.forEach(function (unit) {
        html += '<li><a href="#' + escapeHtml(unit.id) + '">' + escapeHtml(unit.id) + ". " + escapeHtml(unit.title) + '</a><span class="pdf-toc-dur">' + unit.duration + "m</span></li>";
      });
      html += "</ul>";
    });
    html += "</section>";
    return html;
  }

  function buildModule(mod) {
    var html = '<section class="pdf-module" id="mod-' + escapeHtml(mod.id) + '">';
    html += '<div class="pdf-module-divider">' +
              '<div class="pdf-module-part">' + escapeHtml(mod.part || "") + "</div>" +
              "<h2>" + escapeHtml(mod.id) + " · " + escapeHtml(mod.title) + "</h2>" +
            "</div>";
    mod.units.forEach(function (unit) {
      html += buildUnit(mod, unit);
    });
    html += "</section>";
    return html;
  }

  function buildUnit(mod, unit) {
    var html = '<article class="pdf-unit" id="' + escapeHtml(unit.id) + '">';
    html += '<div class="pdf-unit-header-block">';
    html += '<div class="pdf-unit-kicker">' + escapeHtml(mod.id) + " · " + escapeHtml(mod.title) + "</div>";
    html += '<h1 class="pdf-unit-title">' + escapeHtml(unit.id) + ". " + escapeHtml(unit.title) + "</h1>";
    html += '<div class="pdf-unit-meta">' +
              "<span>Est. Time <b>" + unit.duration + " min</b></span>" +
              "<span>Source <b>" + escapeHtml(unit.sources) + "</b></span>" +
            "</div>";
    html += "</div>";
    unit.sections.forEach(function (sec) {
      html += '<section class="pdf-section">' +
                '<h3 class="pdf-section-heading"><span class="pdf-section-num">' + sec.num + "</span> " + escapeHtml(sec.title) + "</h3>" +
                '<div class="pdf-section-body">' + sec.html + "</div>" +
              "</section>";
    });
    html += "</article>";
    return html;
  }

  function inlineTranslations(root) {
    root.querySelectorAll("p[data-zh]").forEach(function (p) {
      var div = document.createElement("div");
      div.className = "pdf-zh-inline";
      div.textContent = p.dataset.zh;
      p.insertAdjacentElement("afterend", div);
    });
  }

  function main() {
    var totalUnits = 0, totalMinutes = 0;
    MODULES.forEach(function (mod) {
      mod.units.forEach(function (u) { totalUnits++; totalMinutes += u.duration; });
    });

    var out = document.getElementById("pdfRoot");
    // Invisible marker so the PDF post-processing step (build/make_pdf.py)
    // can tell the real content's start page apart from the Table of
    // Contents page, which also contains every unit's title as link text
    // and would otherwise be matched first by a plain substring search.
    var html = buildCover(totalUnits, totalMinutes) + buildToc() +
      '<div style="font-size:1px;color:transparent;">§CONTENT-START-MARKER§</div>';
    MODULES.forEach(function (mod) { html += buildModule(mod); });
    out.innerHTML = html;

    inlineTranslations(out);

    if (window.renderMathInElement) {
      window.renderMathInElement(out, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        ignoredClasses: ["usd"],
        throwOnError: false
      });
    }

    document.title = "PDF_RENDER_DONE";
  }

  main();
})();
