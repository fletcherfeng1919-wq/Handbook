/* ==========================================================================
   利率Handbook交互式学习系统 — 前端逻辑
   纯静态、无依赖服务端；内容数据来自 js/content/*.js 注入的 window.HANDBOOK_DATA。
   ========================================================================== */
(function () {
  "use strict";

  var MODULES = (window.HANDBOOK_DATA && window.HANDBOOK_DATA.modules) || [];
  var PROGRESS_KEY = "irh_progress_v1";
  var THEME_KEY = "irh_theme_v1";
  var COLLAPSE_KEY = "irh_navcollapse_v1";
  var NOTES_KEY = "irh_notes_v1";
  var ANNOT_KEY = "irh_annotations_v1";
  var HIGHLIGHT_KEY = "irh_highlights_v1";

  var flatList = [];      // [{module, unit}] 按学习顺序展开
  var unitIndex = {};     // unitId -> {module, unit, pos}
  var searchIdx = [];     // 搜索索引
  var currentUnitId = null;

  MODULES.forEach(function (mod) {
    mod.units.forEach(function (unit) {
      var entry = { module: mod, unit: unit, pos: flatList.length };
      flatList.push(entry);
      unitIndex[unit.id] = entry;
    });
  });

  /* ---------------- 工具函数 ---------------- */
  function $(sel) { return document.querySelector(sel); }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function stripHtml(html) {
    var tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || "";
  }
  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* 忽略隐私模式下的写入失败 */ }
  }

  /* ---------------- 进度 ---------------- */
  var progress = loadJSON(PROGRESS_KEY, {});

  function isDone(unitId) { return !!progress[unitId]; }
  function setDone(unitId, val) {
    if (val) progress[unitId] = true; else delete progress[unitId];
    saveJSON(PROGRESS_KEY, progress);
    updateProgressBar();
    updateSidebarDot(unitId);
  }
  function updateProgressBar() {
    var total = flatList.length;
    var done = 0;
    Object.keys(progress).forEach(function (k) { if (unitIndex[k]) done++; });
    var pct = total ? Math.round((done / total) * 100) : 0;
    $("#progressFill").style.width = pct + "%";
    $("#progressLabel").textContent = done + " / " + total + " (" + pct + "%)";
  }
  function updateSidebarDot(unitId) {
    var el = document.querySelector('.nav-unit[data-id="' + unitId + '"]');
    if (!el) return;
    el.classList.toggle("done", isDone(unitId));
    el.querySelector(".dot").textContent = isDone(unitId) ? "✓" : "";
  }

  /* ---------------- Notes (per-unit) & annotations (per-paragraph) ---------------- */
  var notes = loadJSON(NOTES_KEY, {});
  var annotations = loadJSON(ANNOT_KEY, {});

  function getNote(unitId) { return notes[unitId] || ""; }
  function saveNote(unitId, text) {
    text = text.trim();
    if (text) notes[unitId] = text; else delete notes[unitId];
    saveJSON(NOTES_KEY, notes);
  }

  function getUnitAnnotations(unitId) { return annotations[unitId] || {}; }
  function saveAnnotation(unitId, key, text) {
    text = text.trim();
    var forUnit = annotations[unitId] || {};
    if (text) forUnit[key] = text; else delete forUnit[key];
    if (Object.keys(forUnit).length) annotations[unitId] = forUnit;
    else delete annotations[unitId];
    saveJSON(ANNOT_KEY, annotations);
  }

  /* ---- Text highlights (highlighter-pen style, selected text within one paragraph) ---- */
  var highlights = loadJSON(HIGHLIGHT_KEY, {});

  function getHighlights(unitId, key) {
    return (highlights[unitId] && highlights[unitId][key]) || [];
  }
  function saveHighlights(unitId, key, list) {
    var forUnit = highlights[unitId] || {};
    if (list.length) forUnit[key] = list; else delete forUnit[key];
    if (Object.keys(forUnit).length) highlights[unitId] = forUnit;
    else delete highlights[unitId];
    saveJSON(HIGHLIGHT_KEY, highlights);
  }
  function makeHighlightId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  // Character offsets are computed against a paragraph's *flattened* text content
  // (via Range.toString(), which walks all descendant text nodes) rather than raw
  // DOM node/offset pairs, so a saved highlight can be re-applied to the freshly
  // rendered paragraph on the next page load regardless of which text node the
  // selection happened to land in.
  function domPointToTextOffset(root, node, offset) {
    var range = document.createRange();
    range.selectNodeContents(root);
    try { range.setEnd(node, offset); } catch (e) { return 0; }
    return range.toString().length;
  }
  function textOffsetsToRange(root, start, end) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node, acc = 0;
    var range = document.createRange();
    var startSet = false, endSet = false;
    while ((node = walker.nextNode())) {
      var len = node.nodeValue.length;
      if (!startSet && start <= acc + len) { range.setStart(node, Math.max(0, start - acc)); startSet = true; }
      if (!endSet && end <= acc + len) { range.setEnd(node, Math.max(0, end - acc)); endSet = true; break; }
      acc += len;
    }
    if (!startSet || !endSet) return null;
    return range;
  }

  function buildHighlightMark(id, unitId, key) {
    var mark = document.createElement("mark");
    mark.className = "user-highlight";
    mark.title = "Click to remove highlight";
    mark.dataset.hid = id;
    mark.addEventListener("click", function (e) {
      e.stopPropagation();
      removeHighlight(unitId, key, mark);
    });
    return mark;
  }

  function wrapRangeInMark(range, mark) {
    var frag = range.extractContents();
    mark.appendChild(frag);
    range.insertNode(mark);
  }

  function addHighlightFromRange(para, range) {
    var key = para.dataset.akey;
    if (key === undefined) return;
    var start = domPointToTextOffset(para, range.startContainer, range.startOffset);
    var end = domPointToTextOffset(para, range.endContainer, range.endOffset);
    if (end <= start) return;
    var text = range.toString();
    var unitId = currentUnitId;
    var id = makeHighlightId();
    var mark = buildHighlightMark(id, unitId, key);
    try {
      wrapRangeInMark(range, mark);
      para.normalize();
    } catch (e) { return; }

    var list = getHighlights(unitId, key);
    list.push({ id: id, start: start, end: end, text: text });
    saveHighlights(unitId, key, list);
  }

  function removeHighlight(unitId, key, markEl) {
    var list = getHighlights(unitId, key);
    var idx = -1;
    for (var i = 0; i < list.length; i++) { if (list[i].id === markEl.dataset.hid) { idx = i; break; } }
    if (idx !== -1) list.splice(idx, 1);
    saveHighlights(unitId, key, list);
    var parent = markEl.parentNode;
    if (!parent) return;
    while (markEl.firstChild) parent.insertBefore(markEl.firstChild, markEl);
    parent.removeChild(markEl);
    parent.normalize();
  }

  function applyStoredHighlights(container, unitId) {
    var unitHighlights = highlights[unitId];
    if (!unitHighlights) return;
    container.querySelectorAll(".section-body p").forEach(function (p) {
      var key = p.dataset.akey;
      var list = unitHighlights[key];
      if (!list || !list.length) return;
      list.forEach(function (h) {
        var range = textOffsetsToRange(p, h.start, h.end);
        if (!range) return;
        var mark = buildHighlightMark(h.id, unitId, key);
        try { wrapRangeInMark(range, mark); } catch (e) { /* skip a highlight that no longer cleanly applies */ }
      });
      p.normalize();
    });
  }

  // Selection-driven "floating highlight button" — set up once; works against
  // whatever unit/paragraphs are currently in the DOM via live selection checks,
  // so it doesn't need to be re-wired on every unit render.
  function setupHighlighting() {
    var fab = $("#highlightFab");
    if (!fab) return;
    var activeRange = null, activePara = null;

    function hideFab() {
      fab.classList.add("hidden");
      activeRange = null;
      activePara = null;
    }

    document.addEventListener("mouseup", function (e) {
      if (e.target.closest && e.target.closest("#highlightFab")) return;
      setTimeout(function () {
        var sel = window.getSelection();
        if (!sel || sel.isCollapsed || sel.rangeCount === 0) { hideFab(); return; }
        var range = sel.getRangeAt(0);
        if (!range.toString().trim()) { hideFab(); return; }
        var startEl = range.startContainer.nodeType === 3 ? range.startContainer.parentElement : range.startContainer;
        var endEl = range.endContainer.nodeType === 3 ? range.endContainer.parentElement : range.endContainer;
        var startPara = startEl && startEl.closest(".section-body p");
        var endPara = endEl && endEl.closest(".section-body p");
        if (!startPara || startPara !== endPara) { hideFab(); return; }

        activeRange = range.cloneRange();
        activePara = startPara;
        var rect = range.getBoundingClientRect();
        fab.style.left = Math.max(8, rect.left + rect.width / 2 - 45) + "px";
        var top = rect.top - 42;
        fab.style.top = (top < 8 ? rect.bottom + 8 : top) + "px";
        fab.classList.remove("hidden");
      }, 0);
    });

    fab.addEventListener("mousedown", function (e) { e.preventDefault(); }); // keep selection alive
    fab.addEventListener("click", function (e) {
      e.stopPropagation();
      if (activeRange && activePara) addHighlightFromRange(activePara, activeRange);
      window.getSelection().removeAllRanges();
      hideFab();
    });
    document.addEventListener("mousedown", function (e) {
      if (!e.target.closest || !e.target.closest("#highlightFab")) hideFab();
    });
  }

  /* ---------------- 主题 ---------------- */
  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") {
      document.documentElement.setAttribute("data-theme", theme);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }
  (function initTheme() {
    applyTheme(loadJSON(THEME_KEY, null));
  })();
  $("#themeToggle").addEventListener("click", function () {
    var current = document.documentElement.getAttribute("data-theme");
    var systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var effectiveCurrent = current || (systemDark ? "dark" : "light");
    var next = effectiveCurrent === "dark" ? "light" : "dark";
    applyTheme(next);
    saveJSON(THEME_KEY, next);
  });

  /* ---------------- 侧边栏 ---------------- */
  function buildSidebar() {
    var navCollapse = loadJSON(COLLAPSE_KEY, {});
    var html = "";
    var lastPart = null;
    MODULES.forEach(function (mod) {
      if (mod.part && mod.part !== lastPart) {
        html += '<div class="nav-part-label">' + escapeHtml(mod.part) + "</div>";
        lastPart = mod.part;
      }
      var collapsed = !!navCollapse[mod.id];
      html += '<div class="nav-module' + (collapsed ? " collapsed" : "") + '" data-mod="' + mod.id + '">';
      html += '<div class="nav-module-head">' +
                '<span class="nav-module-title">' + escapeHtml(mod.id) + " · " + escapeHtml(mod.title) + '</span>' +
                '<span class="nav-module-caret">▾</span>' +
              '</div>';
      html += '<ul class="nav-unit-list">';
      mod.units.forEach(function (unit) {
        html += '<li class="nav-unit' + (isDone(unit.id) ? " done" : "") + '" data-id="' + unit.id + '">' +
                  '<span class="dot">' + (isDone(unit.id) ? "✓" : "") + '</span>' +
                  '<span class="u-title">' + escapeHtml(unit.id) + ". " + escapeHtml(unit.title) + '</span>' +
                  '<span class="u-dur">' + unit.duration + 'm</span>' +
                '</li>';
      });
      html += "</ul></div>";
    });
    $("#navTree").innerHTML = html;

    document.querySelectorAll(".nav-module-head").forEach(function (head) {
      head.addEventListener("click", function () {
        var modEl = head.closest(".nav-module");
        modEl.classList.toggle("collapsed");
        var st = loadJSON(COLLAPSE_KEY, {});
        st[modEl.getAttribute("data-mod")] = modEl.classList.contains("collapsed");
        saveJSON(COLLAPSE_KEY, st);
      });
    });
    document.querySelectorAll(".nav-unit").forEach(function (li) {
      li.addEventListener("click", function () {
        navigateTo(li.getAttribute("data-id"));
        if (window.innerWidth <= 900) setSidebarOpen(false);
      });
    });
  }

  function highlightActiveNav(unitId) {
    document.querySelectorAll(".nav-unit.active").forEach(function (el) { el.classList.remove("active"); });
    var el = document.querySelector('.nav-unit[data-id="' + unitId + '"]');
    if (el) {
      el.classList.add("active");
      var modEl = el.closest(".nav-module");
      if (modEl && modEl.classList.contains("collapsed")) modEl.classList.remove("collapsed");
      el.scrollIntoView({ block: "nearest" });
    }
  }

  function setSidebarOpen(open) {
    var sb = $("#sidebar"), scrim = $("#sidebarScrim");
    if (window.innerWidth <= 900) {
      sb.classList.toggle("sidebar-open", open);
      scrim.classList.toggle("hidden", !open);
    } else {
      sb.classList.toggle("sidebar-collapsed", !open);
    }
  }
  var sidebarVisible = true;
  $("#navToggle").addEventListener("click", function () {
    sidebarVisible = !sidebarVisible;
    setSidebarOpen(sidebarVisible);
  });
  $("#sidebarScrim").addEventListener("click", function () { setSidebarOpen(false); });

  /* ---------------- 渲染单元 ---------------- */
  function sectionBlock(sec) {
    var heading = '<span class="section-num">' + sec.num + "</span> " + escapeHtml(sec.title);
    var body = '<div class="section-body">' + sec.html + "</div>";
    if (sec.collapsible) {
      return '<details class="unit-section" open>' +
               '<summary class="section-heading">' + heading + "</summary>" +
               body +
             "</details>";
    }
    return '<section class="unit-section">' +
             '<h2 class="section-heading">' + heading + "</h2>" +
             body +
           "</section>";
  }

  function sourceHref(relPath) {
    return "../" + relPath.split("/").map(encodeURIComponent).join("/");
  }

  function navButtonHtml(entry, dir) {
    if (!entry) return '<span class="unit-nav-spacer"></span>';
    var label = dir === "prev" ? "← Previous Unit" : "Next Unit →";
    return '<button class="unit-nav-btn ' + dir + '" data-id="' + entry.unit.id + '">' +
             '<span class="nav-dir">' + label + "</span>" +
             '<span class="nav-name">' + escapeHtml(entry.unit.id) + ". " + escapeHtml(entry.unit.title) + "</span>" +
           "</button>";
  }

  function renderUnit(entry) {
    var mod = entry.module, unit = entry.unit;
    currentUnitId = unit.id;

    var html = '<div class="unit-header">' +
      '<div class="unit-kicker">' + escapeHtml(mod.id) + " · " + escapeHtml(mod.title) + "</div>" +
      '<h1 class="unit-title">' + escapeHtml(unit.id) + ". " + escapeHtml(unit.title) + "</h1>" +
      '<div class="unit-meta">' +
        "<span>⏱ Est. Time <b>" + unit.duration + " min</b></span>" +
        "<span>📖 Source <b>" + escapeHtml(unit.sources) + "</b></span>" +
      "</div>" +
      (unit.sourceFile ?
        '<a class="source-link" href="' + escapeHtml(sourceHref(unit.sourceFile)) + '" target="_blank" rel="noopener">📄 Open Source PDF</a>' :
        "") +
      '<button class="complete-btn" id="completeBtn"></button>' +
      '<button class="notes-toggle-btn" id="notesToggleBtn" title="My notes for this unit">📝 Notes</button>' +
    "</div>" +
    '<div class="unit-notes-panel hidden" id="unitNotesPanel">' +
      '<textarea class="unit-notes-textarea" id="unitNotesTextarea" placeholder="Write your own notes for this unit — key takeaways, questions, things to revisit…"></textarea>' +
      '<div class="unit-notes-actions">' +
        '<button class="notes-save-btn" id="notesSaveBtn">💾 Save Notes</button>' +
        '<span class="notes-status" id="notesStatus"></span>' +
      "</div>" +
    "</div>";

    unit.sections.forEach(function (sec) { html += sectionBlock(sec); });

    var prevEntry = entry.pos > 0 ? flatList[entry.pos - 1] : null;
    var nextEntry = entry.pos < flatList.length - 1 ? flatList[entry.pos + 1] : null;
    html += '<div class="unit-nav">' + navButtonHtml(prevEntry, "prev") + navButtonHtml(nextEntry, "next") + "</div>";

    var container = $("#unitView");
    container.innerHTML = html;
    $("#welcomeScreen").classList.add("hidden");
    container.classList.remove("hidden");

    refreshCompleteBtn();
    $("#completeBtn").addEventListener("click", function () {
      setDone(unit.id, !isDone(unit.id));
      refreshCompleteBtn();
    });
    container.querySelectorAll(".unit-nav-btn[data-id]").forEach(function (btn) {
      btn.addEventListener("click", function () { navigateTo(btn.getAttribute("data-id")); });
    });

    setupUnitNotes(unit);
    setupAnnotations(container, unit.id);
    applyStoredHighlights(container, unit.id);

    if (window.renderMathInElement) {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        ignoredClasses: ["usd"],
        throwOnError: false
      });
    }

    highlightActiveNav(unit.id);
    window.scrollTo(0, 0);
    $(".content").scrollTop = 0;
  }

  function refreshCompleteBtn() {
    var btn = $("#completeBtn");
    if (!btn) return;
    var done = isDone(currentUnitId);
    btn.classList.toggle("done", done);
    btn.innerHTML = done ? "✓ Unit Completed" : "☐ Mark as Complete";
  }

  /* ---- Unit notes panel ---- */
  function setupUnitNotes(unit) {
    var btn = $("#notesToggleBtn");
    var panel = $("#unitNotesPanel");
    var textarea = $("#unitNotesTextarea");
    var saveBtn = $("#notesSaveBtn");
    var status = $("#notesStatus");
    if (!btn || !panel || !textarea || !saveBtn) return;

    var existing = getNote(unit.id);
    textarea.value = existing;
    btn.classList.toggle("has-content", !!existing);

    btn.addEventListener("click", function () {
      panel.classList.toggle("hidden");
      if (!panel.classList.contains("hidden")) textarea.focus();
    });
    saveBtn.addEventListener("click", function () {
      saveNote(unit.id, textarea.value);
      btn.classList.toggle("has-content", !!textarea.value.trim());
      status.textContent = "Saved ✓";
      setTimeout(function () { if (status) status.textContent = ""; }, 1800);
    });
  }

  /* ---- Per-paragraph annotations ---- */
  // A paragraph can carry up to two attached siblings inserted via insertAdjacentElement
  // ("afterend"): the click-to-reveal .zh-reveal translation box, and one of
  // .annotation-box / .annotation-editor. This walks forward from the paragraph past
  // any of those attached elements to find (or skip over) a specific one, regardless
  // of which order they ended up in.
  var ATTACHED_CLASSES = ["zh-reveal", "annotation-box", "annotation-editor"];
  function findAnnotSibling(p, cls) {
    var el = p.nextElementSibling;
    while (el) {
      if (el.classList.contains(cls)) return el;
      var isAttached = ATTACHED_CLASSES.some(function (c) { return el.classList.contains(c); });
      if (!isAttached) break;
      el = el.nextElementSibling;
    }
    return null;
  }
  function removeAnnotSibling(p, cls) {
    var el = findAnnotSibling(p, cls);
    if (el) el.remove();
  }

  function insertAnnotationBox(p, key, unitId, text) {
    var box = document.createElement("div");
    box.className = "annotation-box";
    box.innerHTML =
      '<div class="annotation-box-head">🗒 My Note' +
        '<span class="annotation-box-actions">' +
          '<button class="annot-edit-btn" title="Edit note">✎</button>' +
          '<button class="annot-del-btn" title="Delete note">🗑</button>' +
        "</span>" +
      "</div>" +
      '<div class="annotation-box-text"></div>';
    box.querySelector(".annotation-box-text").textContent = text;
    p.insertAdjacentElement("afterend", box);

    box.querySelector(".annot-edit-btn").addEventListener("click", function (e) {
      e.stopPropagation();
      openAnnotationEditor(p, key, unitId);
    });
    box.querySelector(".annot-del-btn").addEventListener("click", function (e) {
      e.stopPropagation();
      saveAnnotation(unitId, key, "");
      refreshAnnotationDisplay(p, key, unitId);
    });
  }

  function refreshAnnotationDisplay(p, key, unitId) {
    removeAnnotSibling(p, "annotation-box");
    removeAnnotSibling(p, "annotation-editor");
    var text = getUnitAnnotations(unitId)[key];
    var btn = p.querySelector(".annot-btn");
    if (text) {
      p.classList.add("has-annotation");
      insertAnnotationBox(p, key, unitId, text);
    } else {
      p.classList.remove("has-annotation");
    }
    if (btn) btn.title = text ? "Edit note on this paragraph" : "Add a note on this paragraph";
  }

  function openAnnotationEditor(p, key, unitId) {
    removeAnnotSibling(p, "annotation-box");
    removeAnnotSibling(p, "annotation-editor");

    var existingText = getUnitAnnotations(unitId)[key] || "";
    var wrap = document.createElement("div");
    wrap.className = "annotation-editor";

    var textarea = document.createElement("textarea");
    textarea.className = "annotation-textarea";
    textarea.placeholder = "Add your note on this paragraph…";
    textarea.value = existingText;

    var actions = document.createElement("div");
    actions.className = "annotation-editor-actions";
    var saveBtn = document.createElement("button");
    saveBtn.className = "annot-save-btn";
    saveBtn.textContent = "💾 Save";
    var cancelBtn = document.createElement("button");
    cancelBtn.className = "annot-cancel-btn";
    cancelBtn.textContent = "Cancel";
    actions.appendChild(saveBtn);
    actions.appendChild(cancelBtn);
    if (existingText) {
      var delBtn = document.createElement("button");
      delBtn.className = "annot-delete-btn";
      delBtn.textContent = "🗑 Delete";
      delBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        saveAnnotation(unitId, key, "");
        wrap.remove();
        refreshAnnotationDisplay(p, key, unitId);
      });
      actions.appendChild(delBtn);
    }

    wrap.appendChild(textarea);
    wrap.appendChild(actions);
    p.insertAdjacentElement("afterend", wrap);
    textarea.focus();

    saveBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      saveAnnotation(unitId, key, textarea.value);
      wrap.remove();
      refreshAnnotationDisplay(p, key, unitId);
    });
    cancelBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      wrap.remove();
      refreshAnnotationDisplay(p, key, unitId);
    });
  }

  function setupAnnotations(container, unitId) {
    var unitAnnotations = getUnitAnnotations(unitId);
    container.querySelectorAll(".section-body p").forEach(function (p, idx) {
      var key = String(idx);
      p.dataset.akey = key;

      var btn = document.createElement("span");
      btn.className = "annot-btn";
      btn.title = "Add a note on this paragraph";
      btn.textContent = "✎";
      p.appendChild(document.createTextNode(" "));
      p.appendChild(btn);
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        openAnnotationEditor(p, key, unitId);
      });

      var existing = unitAnnotations[key];
      if (existing) {
        p.classList.add("has-annotation");
        btn.title = "Edit note on this paragraph";
        insertAnnotationBox(p, key, unitId, existing);
      }
    });
  }

  function showWelcome() {
    currentUnitId = null;
    $("#unitView").classList.add("hidden");
    $("#welcomeScreen").classList.remove("hidden");
    document.querySelectorAll(".nav-unit.active").forEach(function (el) { el.classList.remove("active"); });
  }

  function navigateTo(unitId, opts) {
    opts = opts || {};
    var entry = unitIndex[unitId];
    if (!entry) { showWelcome(); return; }
    if (!opts.skipHistory) {
      history.pushState({ unitId: unitId }, "", "#" + unitId);
    }
    renderUnit(entry);
  }

  window.addEventListener("popstate", function () {
    var id = (location.hash || "").replace("#", "");
    if (id && unitIndex[id]) renderUnit(unitIndex[id]);
    else showWelcome();
  });

  /* ---------------- 搜索 ---------------- */
  function buildSearchIndex() {
    searchIdx = flatList.map(function (entry) {
      var text = entry.unit.sections.map(function (s) { return stripHtml(s.html); }).join(" ");
      return {
        id: entry.unit.id,
        title: entry.unit.title,
        moduleTitle: entry.module.title,
        text: text,
        textLower: text.toLowerCase(),
        titleLower: entry.unit.title.toLowerCase()
      };
    });
  }

  function snippetAround(text, textLower, qLower, span) {
    var i = textLower.indexOf(qLower);
    if (i < 0) return text.slice(0, span) + "…";
    var start = Math.max(0, i - Math.floor(span / 2));
    var end = Math.min(text.length, start + span);
    var prefix = start > 0 ? "…" : "";
    var suffix = end < text.length ? "…" : "";
    return prefix + text.slice(start, end) + suffix;
  }

  function runSearch(query) {
    var box = $("#searchResults");
    var q = query.trim();
    if (!q) { box.classList.add("hidden"); box.innerHTML = ""; return; }
    var qLower = q.toLowerCase();

    var titleHits = [], bodyHits = [];
    searchIdx.forEach(function (rec) {
      if (rec.titleLower.indexOf(qLower) !== -1) titleHits.push(rec);
      else if (rec.textLower.indexOf(qLower) !== -1) bodyHits.push(rec);
    });

    var results = titleHits.concat(bodyHits).slice(0, 18);
    if (!results.length) {
      box.innerHTML = '<div class="sr-empty">No results found for "' + escapeHtml(q) + '"</div>';
      box.classList.remove("hidden");
      return;
    }

    var html = "";
    results.forEach(function (rec) {
      var snippet = snippetAround(rec.text, rec.textLower, qLower, 60);
      var reQ = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
      var snippetHi = escapeHtml(snippet).replace(
        new RegExp(escapeHtml(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig"),
        function (m) { return "<mark>" + m + "</mark>"; }
      );
      html += '<button class="sr-item" data-id="' + rec.id + '" data-q="' + escapeHtml(q) + '">' +
                '<span class="sr-title">' + escapeHtml(rec.id) + ". " + escapeHtml(rec.title) + "</span>" +
                '<span class="sr-meta">' + escapeHtml(rec.moduleTitle) + "</span>" +
                '<span class="sr-snippet">' + snippetHi + "</span>" +
              "</button>";
    });
    box.innerHTML = html;
    box.classList.remove("hidden");

    box.querySelectorAll(".sr-item").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-id");
        var q2 = btn.getAttribute("data-q");
        navigateTo(id);
        box.classList.add("hidden");
        $("#searchInput").value = "";
        setTimeout(function () { scrollToFirstMatch(q2); }, 60);
        if (window.innerWidth <= 900) setSidebarOpen(false);
      });
    });
  }

  function scrollToFirstMatch(query) {
    var container = $("#unitView");
    var qLower = query.toLowerCase();
    var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      var idx = node.nodeValue.toLowerCase().indexOf(qLower);
      if (idx !== -1 && node.parentElement && node.parentElement.closest("script,style") === null) {
        var range = document.createRange();
        range.setStart(node, idx);
        range.setEnd(node, idx + query.length);
        var mark = document.createElement("mark");
        try {
          range.surroundContents(mark);
        } catch (e) { continue; }
        mark.scrollIntoView({ block: "center", behavior: "smooth" });
        var sec = mark.closest(".unit-section");
        if (sec) {
          if (sec.tagName === "DETAILS") sec.open = true;
          sec.classList.add("flash-highlight");
          setTimeout(function () { sec.classList.remove("flash-highlight"); }, 1700);
        }
        return;
      }
    }
  }

  $("#searchInput").addEventListener("input", function (e) { runSearch(e.target.value); });
  $("#searchInput").addEventListener("focus", function (e) { if (e.target.value.trim()) runSearch(e.target.value); });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".search-wrap")) $("#searchResults").classList.add("hidden");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") $("#searchResults").classList.add("hidden");
  });

  /* ---------------- 段落中译（点击展开/收起） ---------------- */
  function initParagraphTranslation() {
    $("#content").addEventListener("click", function (e) {
      var p = e.target.closest("p[data-zh], li[data-zh]");
      if (!p) return;
      var next = p.nextElementSibling;
      if (next && next.classList.contains("zh-reveal")) {
        next.remove();
        p.classList.remove("zh-open");
        return;
      }
      var div = document.createElement("div");
      div.className = "zh-reveal";
      div.textContent = p.dataset.zh;
      p.insertAdjacentElement("afterend", div);
      p.classList.add("zh-open");
    });
  }

  /* ---------------- 初始化 ---------------- */
  function init() {
    buildSidebar();
    buildSearchIndex();
    updateProgressBar();
    setupHighlighting();
    initParagraphTranslation();

    var startId = (location.hash || "").replace("#", "");
    if (startId && unitIndex[startId]) {
      renderUnit(unitIndex[startId]);
    } else {
      showWelcome();
    }

    if (window.innerWidth <= 900) setSidebarOpen(false); else setSidebarOpen(true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
