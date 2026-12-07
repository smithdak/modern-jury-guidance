export function renderDocsClientScript(): string {
  return `  (function () {
    "use strict";

    var DATA = window.__MJG_DOCS_DATA__;
    var ENG = window.__MJG_ENGINES__;
    if (!DATA || !ENG) return;

    var prefersReducedMotion = false;
    try {
      var motionMql = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
      if (motionMql) {
        prefersReducedMotion = !!motionMql.matches;
        var onMotionChange = function (e) { prefersReducedMotion = !!e.matches; };
        if (motionMql.addEventListener) motionMql.addEventListener("change", onMotionChange);
        else if (motionMql.addListener) motionMql.addListener(onMotionChange);
      }
    } catch (_) {}

    /* ========== FORMATTERS & ZERO-INNERHTML DOM HELPERS ========== */
    var pluralRules = null;
    try {
      if (typeof Intl !== "undefined" && Intl.PluralRules) {
        pluralRules = new Intl.PluralRules("en-US");
      }
    } catch (_) {}

    var numFormatter = null;
    try {
      if (typeof Intl !== "undefined" && Intl.NumberFormat) {
        numFormatter = new Intl.NumberFormat("en-US");
      }
    } catch (_) {}

    function formatInt(n) {
      var val = Number(n) || 0;
      return numFormatter ? numFormatter.format(val) : String(val);
    }

    function pluralCount(n, singular, plural) {
      var val = Number(n) || 0;
      var form = pluralRules ? pluralRules.select(val) : (val === 1 ? "one" : "other");
      var word = form === "one" ? singular : (plural || singular + "s");
      return formatInt(val) + " " + word;
    }

    var CATEGORY_LABELS = {
      "associate-consultant-workflow": "Associate Consultant Workflow",
      "case-themes-storytelling-graphics": "Case Themes, Storytelling & Graphics",
      "foundations-ethics-privilege": "Foundations, Ethics & Privilege",
      "jury-selection-batson-compliance": "Jury Selection & Batson Compliance",
      "mock-trials-focus-groups": "Mock Trials & Focus Groups",
      "quantitative-qualitative-analysis": "Quantitative & Qualitative Analysis",
      "sjq-voir-dire-design": "SJQ & Voir Dire Design",
      "trial-monitoring-post-trial": "Trial Monitoring & Post-Trial",
      "venire-research-social-media": "Venire Research & Social Media",
      "venue-community-surveys": "Venue & Community Surveys",
      "witness-preparation-testimony": "Witness Preparation & Testimony",
    };

    function formatCategory(slug) {
      if (CATEGORY_LABELS[slug]) return CATEGORY_LABELS[slug];
      return String(slug || "").replace(/-/g, " ").replace(/\\b\\w/g, function (c) { return c.toUpperCase(); });
    }

    function formatSeatStatus(status) {
      if (status === "cause") return "Cause Excusal";
      if (status === "plaintiff-strike") return "Plaintiff Strike";
      if (status === "defense-strike") return "Defense Strike";
      return "Active";
    }

    function el(tag, attrs, children) {
      var node = document.createElement(tag);
      if (attrs) {
        for (var k in attrs) {
          if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
          var v = attrs[k];
          if (v === null || v === undefined || v === false) continue;
          if (k === "className") node.className = v;
          else if (k === "textContent") node.textContent = v;
          else if (k === "value") node.value = String(v);
          else if (k.indexOf("on") === 0 && typeof v === "function") {
            node.addEventListener(k.slice(2).toLowerCase(), v);
          } else {
            node.setAttribute(k, String(v));
          }
        }
      }
      if (children !== undefined && children !== null) {
        var list = Array.isArray(children) ? children : [children];
        for (var i = 0; i < list.length; i += 1) {
          var c = list[i];
          if (c === null || c === undefined || c === false) continue;
          if (typeof c === "string" || typeof c === "number") {
            node.appendChild(document.createTextNode(String(c)));
          } else {
            node.appendChild(c);
          }
        }
      }
      return node;
    }

    function wrapTable(tableNode) {
      return el("div", { className: "table-scroll" }, tableNode);
    }

    function svgIcon(name, size) {
      var ns = "http://www.w3.org/2000/svg";
      var sz = size || 16;
      var svg = document.createElementNS(ns, "svg");
      svg.setAttribute("width", String(sz));
      svg.setAttribute("height", String(sz));
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2.1");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("aria-hidden", "true");

      function addShape(tag, attrs) {
        var s = document.createElementNS(ns, tag);
        for (var ak in attrs) {
          if (Object.prototype.hasOwnProperty.call(attrs, ak)) s.setAttribute(ak, attrs[ak]);
        }
        svg.appendChild(s);
      }

      if (name === "check") {
        addShape("polyline", { points: "20 6 9 17 4 12" });
      } else if (name === "alert") {
        addShape("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" });
        addShape("line", { x1: "12", y1: "9", x2: "12", y2: "13" });
        addShape("line", { x1: "12", y1: "17", x2: "12.01", y2: "17" });
      } else if (name === "stop") {
        addShape("circle", { cx: "12", cy: "12", r: "9" });
        addShape("line", { x1: "15", y1: "9", x2: "9", y2: "15" });
        addShape("line", { x1: "9", y1: "9", x2: "15", y2: "15" });
      } else if (name === "close") {
        addShape("line", { x1: "18", y1: "6", x2: "6", y2: "18" });
        addShape("line", { x1: "6", y1: "6", x2: "18", y2: "18" });
      } else {
        addShape("circle", { cx: "12", cy: "12", r: "9" });
        addShape("line", { x1: "12", y1: "16", x2: "12", y2: "12" });
        addShape("line", { x1: "12", y1: "8", x2: "12.01", y2: "8" });
      }
      return svg;
    }

    function flashCopiedButton(btn) {
      if (!btn) return;
      var def = btn.querySelector(".copy-lbl-default");
      var done = btn.querySelector(".copy-lbl-done");
      if (!def || !done) return;
      def.setAttribute("data-hidden", "true");
      done.removeAttribute("data-hidden");
      window.clearTimeout(btn._copyTimer);
      btn._copyTimer = window.setTimeout(function () {
        done.setAttribute("data-hidden", "true");
        def.removeAttribute("data-hidden");
      }, 1600);
    }

    /* ========== SONNER-CRAFT TOAST STACK (SWIPE + HOVER/TAB PAUSE + UNDO) ========== */
    var toastRegion = document.getElementById("toast-region");
    var activeToasts = [];
    var toastPaused = false;
    var toastPointerInside = false;

    function shouldStayPaused() {
      var hasFocus = false;
      try {
        hasFocus = !!(document.activeElement && toastRegion.contains(document.activeElement));
      } catch (_) {}
      return toastPointerInside || hasFocus || document.visibilityState === "hidden";
    }

    function pauseAllToasts() {
      if (toastPaused) return;
      toastPaused = true;
      var now = Date.now();
      activeToasts.forEach(function (item) {
        if (item.timerId) {
          window.clearTimeout(item.timerId);
          item.timerId = null;
          item.remaining = Math.max(400, item.remaining - (now - item.startedAt));
        }
      });
    }

    function resumeAllToasts() {
      if (shouldStayPaused()) return;
      if (!toastPaused) return;
      toastPaused = false;
      activeToasts.forEach(function (item) {
        if (!item.dismissed && item.duration > 0) {
          scheduleToastDismiss(item);
        }
      });
    }

    function scheduleToastDismiss(item) {
      if (toastPaused || item.dismissed || item.duration <= 0) return;
      window.clearTimeout(item.timerId);
      item.startedAt = Date.now();
      item.timerId = window.setTimeout(function () {
        dismissToastItem(item);
      }, item.remaining);
    }

    function dismissToastItem(item) {
      if (!item || item.dismissed) return;
      item.dismissed = true;
      window.clearTimeout(item.timerId);
      var hadFocus = false;
      try {
        hadFocus = !!(document.activeElement && item.node && item.node.contains(document.activeElement));
      } catch (_) {}
      item.node.setAttribute("data-exiting", "true");
      item.node.removeAttribute("data-mounted");
      window.setTimeout(function () {
        if (item.node.parentNode) item.node.parentNode.removeChild(item.node);
        activeToasts = activeToasts.filter(function (x) { return x !== item; });
        if (hadFocus || !toastPointerInside) resumeAllToasts();
      }, prefersReducedMotion ? 160 : 300);
    }

    function rubberbandDrag(overshoot, dimension) {
      return (overshoot * dimension * 0.45) / (dimension + 0.45 * Math.abs(overshoot));
    }

    toastRegion.addEventListener("mouseenter", function () {
      toastPointerInside = true;
      pauseAllToasts();
    });
    toastRegion.addEventListener("mouseleave", function () {
      toastPointerInside = false;
      resumeAllToasts();
    });
    toastRegion.addEventListener("focusin", pauseAllToasts);
    toastRegion.addEventListener("focusout", function () {
      window.setTimeout(resumeAllToasts, 0);
    });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") pauseAllToasts();
      else resumeAllToasts();
    });

    function showToast(msg, opts) {
      var o = opts || {};
      var tone = o.tone || "info";
      var duration = typeof o.duration === "number" ? o.duration : (o.action ? 4200 : 2400);
      var iconName = tone === "success" ? "check" : tone === "warning" ? "alert" : tone === "error" ? "stop" : "info";

      var liveToasts = activeToasts.filter(function (x) { return !x.dismissed; });
      while (liveToasts.length >= 3) {
        dismissToastItem(liveToasts.shift());
      }

      var iconWrap = el("span", { className: "toast-icon" }, svgIcon(iconName, 16));
      var msgEl = el("span", { className: "toast-msg", textContent: msg });
      var actionsEl = el("div", { className: "toast-actions" });

      var item = {
        node: null,
        duration: duration,
        remaining: duration,
        startedAt: Date.now(),
        timerId: null,
        dismissed: false,
      };

      if (o.action && typeof o.action.onClick === "function") {
        actionsEl.appendChild(el("button", {
          className: "btn btn-small btn-primary",
          type: "button",
          textContent: o.action.label || "Undo",
          onClick: function () {
            o.action.onClick();
            dismissToastItem(item);
          },
        }));
      }

      actionsEl.appendChild(el("button", {
        className: "btn btn-small toast-close-btn",
        type: "button",
        "aria-label": "Dismiss notification",
        onClick: function () { dismissToastItem(item); },
      }, svgIcon("close", 13)));

      var node = el("div", {
        className: "toast-item",
        role: "status",
        "data-tone": tone,
      }, [
        el("div", { className: "toast-body" }, [iconWrap, msgEl]),
        actionsEl,
      ]);

      /* Swipe-to-dismiss with Pointer Events, 6px intent threshold, recent velocity, and boundary damping */
      var activePointerId = null;
      var draggingStarted = false;
      var startX = 0;
      var dragDx = 0;
      var lastX = 0;
      var lastT = 0;
      var recentVx = 0;

      node.addEventListener("pointerdown", function (e) {
        if (e.target && e.target.closest && e.target.closest("button")) return;
        if (activePointerId !== null) return;
        activePointerId = e.pointerId;
        draggingStarted = false;
        startX = e.clientX;
        dragDx = 0;
        lastX = e.clientX;
        lastT = typeof performance !== "undefined" ? performance.now() : Date.now();
        recentVx = 0;
        pauseAllToasts();
      });

      node.addEventListener("pointermove", function (e) {
        if (e.pointerId !== activePointerId) return;
        dragDx = e.clientX - startX;
        if (!draggingStarted) {
          if (Math.abs(dragDx) < 6) return;
          draggingStarted = true;
          node.setAttribute("data-dragging", "true");
          try { node.setPointerCapture(e.pointerId); } catch (_) {}
        }
        var nowT = typeof performance !== "undefined" ? performance.now() : Date.now();
        var dt = Math.max(8, nowT - lastT);
        recentVx = (e.clientX - lastX) / dt;
        lastX = e.clientX;
        lastT = nowT;

        var renderDx = dragDx < 0 ? rubberbandDrag(dragDx, 120) : dragDx;
        node.style.transform = "translateX(" + renderDx.toFixed(1) + "px)";
        node.style.opacity = dragDx > 0 ? String(Math.max(0.25, 1 - dragDx / 200)) : "1";
      });

      function finishDrag(e, cancelled) {
        if (e.pointerId !== activePointerId) return;
        activePointerId = null;
        var wasDragging = draggingStarted;
        draggingStarted = false;
        node.removeAttribute("data-dragging");
        if (!cancelled && wasDragging && (dragDx >= 72 || (dragDx >= 24 && recentVx > 0.25))) {
          node.style.transform = "translateX(115%)";
          node.style.opacity = "0";
          dismissToastItem(item);
        } else {
          node.style.transform = "";
          node.style.opacity = "";
        }
        resumeAllToasts();
      }

      node.addEventListener("pointerup", function (e) { finishDrag(e, false); });
      node.addEventListener("pointercancel", function (e) { finishDrag(e, true); });

      item.node = node;
      activeToasts.push(item);
      toastRegion.appendChild(node);
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          if (!item.dismissed) node.setAttribute("data-mounted", "true");
        });
      });
      scheduleToastDismiss(item);
    }

    function copyText(text, label, btnEl) {
      if (!text) {
        showToast("Nothing to copy yet.", { tone: "warning" });
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          flashCopiedButton(btnEl);
          showToast(label || "Copied to clipboard.", { tone: "success" });
        }, function () { fallbackCopy(text, label, btnEl); });
      } else {
        fallbackCopy(text, label, btnEl);
      }
    }

    function fallbackCopy(text, label, btnEl) {
      var ta = el("textarea", { style: "position:fixed;opacity:0;" });
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        flashCopiedButton(btnEl);
        showToast(label || "Copied to clipboard.", { tone: "success" });
      } catch (_) {}
      document.body.removeChild(ta);
    }

    function downloadFile(filename, content, mime) {
      var blob = new Blob([content], { type: mime });
      var url = URL.createObjectURL(blob);
      var a = el("a", { href: url, download: filename });
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }

    function parseIntOr(id, fallback, minVal) {
      var raw = document.getElementById(id).value;
      if (raw === "" || raw === null || raw === undefined) return fallback;
      var parsed = Number(raw);
      if (!Number.isFinite(parsed)) return fallback;
      return Math.max(minVal, Math.floor(parsed));
    }

    function scrollTopClean() {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }

    /* ========== THEME TOGGLE WITH PERSISTENCE & STATUS-BAR SYNC ========== */
    var themeBtn = document.getElementById("theme-toggle");
    var themeLabelDefault = document.getElementById("theme-label");
    var themeLabelAlt = document.getElementById("theme-label-alt");
    var themeIconMoon = document.getElementById("theme-icon-moon");
    var themeIconSun = document.getElementById("theme-icon-sun");
    var themeColorMeta = document.getElementById("theme-color-meta");

    function applyThemeUi(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (theme === "dark") {
        themeLabelDefault.setAttribute("data-hidden", "true");
        themeLabelAlt.removeAttribute("data-hidden");
        if (themeIconMoon) themeIconMoon.setAttribute("data-hidden", "true");
        if (themeIconSun) themeIconSun.removeAttribute("data-hidden");
      } else {
        themeLabelAlt.setAttribute("data-hidden", "true");
        themeLabelDefault.removeAttribute("data-hidden");
        if (themeIconSun) themeIconSun.setAttribute("data-hidden", "true");
        if (themeIconMoon) themeIconMoon.removeAttribute("data-hidden");
      }
      if (themeColorMeta) {
        themeColorMeta.setAttribute("content", theme === "dark" ? "#171b24" : "#ffffff");
      }
      try { window.localStorage.setItem("mjg-theme", theme); } catch (_) {}
    }

    applyThemeUi(document.documentElement.getAttribute("data-theme") || "light");

    themeBtn.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || "light";
      applyThemeUi(cur === "light" ? "dark" : "light");
    });

    /* ========== SCROLL FADE CUE ON HORIZONTAL TAB STRIPS ========== */
    function bindHorizontalFade(stripEl) {
      if (!stripEl) return;
      function update() {
        var maxScroll = stripEl.scrollWidth - stripEl.clientWidth;
        if (maxScroll <= 4) {
          stripEl.removeAttribute("data-fade-left");
          stripEl.removeAttribute("data-fade-right");
          return;
        }
        if (stripEl.scrollLeft > 6) stripEl.setAttribute("data-fade-left", "true");
        else stripEl.removeAttribute("data-fade-left");
        if (stripEl.scrollLeft < maxScroll - 6) stripEl.setAttribute("data-fade-right", "true");
        else stripEl.removeAttribute("data-fade-right");
      }
      stripEl.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update();
      return update;
    }

    var primaryNavStrip = document.getElementById("primary-nav-strip");
    var subtabStrip = document.getElementById("workbench-subtab-strip");
    var updatePrimaryFade = bindHorizontalFade(primaryNavStrip);
    var updateSubtabFade = bindHorizontalFade(subtabStrip);

    /* ========== MODE & SUBTAB NAVIGATION + HASH DEEP-LINKING ========== */
    var modeTabs = document.querySelectorAll(".nav-tab");
    var modePanels = {
      overview: document.getElementById("mode-overview"),
      workbench: document.getElementById("mode-workbench"),
      playbooks: document.getElementById("mode-playbooks"),
      ethics: document.getElementById("mode-ethics"),
      rules: document.getElementById("mode-rules"),
    };
    var currentMode = "overview";
    var currentSubtab = "redact";

    function markOverviewIntroDone() {
      if (modePanels.overview) modePanels.overview.setAttribute("data-intro-done", "true");
    }

    function updateUrlHash(mode, subtab) {
      var nextHash = mode === "workbench" ? "#workbench/" + (subtab || currentSubtab) : "#" + mode;
      try {
        if (window.location.hash !== nextHash) {
          window.history.replaceState(null, "", nextHash);
        }
      } catch (_) {}
    }

    function switchMode(mode, skipHash) {
      if (!modePanels[mode]) mode = "overview";
      if (mode !== "overview") markOverviewIntroDone();
      currentMode = mode;
      for (var i = 0; i < modeTabs.length; i += 1) {
        var b = modeTabs[i];
        b.setAttribute("aria-selected", b.getAttribute("data-mode") === mode ? "true" : "false");
      }
      for (var k in modePanels) {
        modePanels[k].classList.toggle("panel-hidden", k !== mode);
      }
      if (!skipHash) updateUrlHash(mode, currentSubtab);
      if (updatePrimaryFade) updatePrimaryFade();
      if (mode === "workbench" && updateSubtabFade) updateSubtabFade();
      if (mode === "overview") syncHeroSegClip(true);
    }

    function bindTablistArrows(strip, selector, onSelect) {
      if (!strip) return;
      strip.addEventListener("keydown", function (e) {
        var tabs = Array.prototype.slice.call(strip.querySelectorAll(selector));
        var idx = tabs.indexOf(document.activeElement);
        if (idx === -1) return;
        var nextIdx = -1;
        if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
        else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = tabs.length - 1;
        if (nextIdx !== -1) {
          e.preventDefault();
          tabs[nextIdx].focus();
          onSelect(tabs[nextIdx]);
        }
      });
    }

    for (var i = 0; i < modeTabs.length; i += 1) {
      modeTabs[i].addEventListener("click", function () {
        switchMode(this.getAttribute("data-mode"));
      });
    }
    bindTablistArrows(primaryNavStrip, ".nav-tab", function (btn) {
      switchMode(btn.getAttribute("data-mode"));
    });

    document.getElementById("brand-home-btn").addEventListener("click", function () {
      switchMode("overview");
      scrollTopClean();
    });

    var subtabBtns = document.querySelectorAll(".subtab-btn");
    var subtabPanels = {
      redact: document.getElementById("subtab-redact"),
      mock: document.getElementById("subtab-mock"),
      voirdire: document.getElementById("subtab-voirdire"),
      sjq: document.getElementById("subtab-sjq"),
      scaffold: document.getElementById("subtab-scaffold"),
    };

    function switchSubtab(key, skipHash) {
      if (!subtabPanels[key]) key = "redact";
      currentSubtab = key;
      for (var j = 0; j < subtabBtns.length; j += 1) {
        var b = subtabBtns[j];
        b.setAttribute("aria-selected", b.getAttribute("data-subtab") === key ? "true" : "false");
      }
      for (var k in subtabPanels) {
        subtabPanels[k].classList.toggle("panel-hidden", k !== key);
      }
      if (!skipHash && currentMode === "workbench") updateUrlHash("workbench", key);
      if (updateSubtabFade) updateSubtabFade();
    }

    for (var j = 0; j < subtabBtns.length; j += 1) {
      subtabBtns[j].addEventListener("click", function () {
        switchSubtab(this.getAttribute("data-subtab"));
      });
    }
    bindTablistArrows(subtabStrip, ".subtab-btn", function (btn) {
      switchSubtab(btn.getAttribute("data-subtab"));
    });

    function bindDropZone(dropId, fileInputId, onText) {
      var dz = document.getElementById(dropId);
      var fi = document.getElementById(fileInputId);
      function read(file) {
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () { onText(String(reader.result || ""), file.name); };
        reader.readAsText(file);
      }
      fi.addEventListener("change", function () { read(fi.files && fi.files[0]); });
      dz.addEventListener("dragover", function (e) { e.preventDefault(); dz.classList.add("drag-over"); });
      dz.addEventListener("dragleave", function () { dz.classList.remove("drag-over"); });
      dz.addEventListener("drop", function (e) {
        e.preventDefault();
        dz.classList.remove("drag-over");
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          read(e.dataTransfer.files[0]);
        }
      });
    }

    /* ========== OVERVIEW HERO INTERACTIVE STAGE & LAUNCHERS ========== */
    var heroSeg = document.getElementById("hero-seg");
    var heroSegActive = document.getElementById("hero-seg-active");
    var heroSegBtns = [
      document.getElementById("hero-seg-strike"),
      document.getElementById("hero-seg-scrub"),
      document.getElementById("hero-seg-mock"),
    ];
    var heroPanels = {
      strike: document.getElementById("hero-panel-strike"),
      scrub: document.getElementById("hero-panel-scrub"),
      mock: document.getElementById("hero-panel-mock"),
    };
    var activeHeroPreview = "strike";

    function syncHeroSegClip(instant) {
      if (!heroSeg || !heroSegActive) return;
      var activeBtn = heroSegBtns.find(function (b) { return b && b.getAttribute("data-preview") === activeHeroPreview; }) || heroSegBtns[0];
      if (!activeBtn) return;
      var totalW = heroSegActive.offsetWidth;
      if (!totalW) return;
      if (instant) {
        heroSegActive.setAttribute("data-no-anim", "true");
        void heroSegActive.offsetWidth;
      } else {
        heroSegActive.removeAttribute("data-no-anim");
      }
      var left = Math.max(0, activeBtn.offsetLeft - 3);
      var right = Math.max(0, totalW - (left + activeBtn.offsetWidth));
      heroSegActive.style.clipPath = "inset(0 " + right.toFixed(1) + "px 0 " + left.toFixed(1) + "px round 6px)";
      if (instant) {
        void heroSegActive.offsetWidth;
        heroSegActive.removeAttribute("data-no-anim");
      }
    }

    function switchHeroPreview(key) {
      activeHeroPreview = key;
      heroSegBtns.forEach(function (b) {
        if (b) b.setAttribute("aria-selected", b.getAttribute("data-preview") === key ? "true" : "false");
      });
      for (var k in heroPanels) {
        if (heroPanels[k]) heroPanels[k].classList.toggle("panel-hidden", k !== key);
      }
      syncHeroSegClip(false);
    }

    heroSegBtns.forEach(function (btn) {
      if (!btn) return;
      btn.addEventListener("click", function () {
        switchHeroPreview(btn.getAttribute("data-preview"));
      });
    });
    bindTablistArrows(heroSeg, ".seg-btn", function (btn) {
      switchHeroPreview(btn.getAttribute("data-preview"));
    });

    if (typeof ResizeObserver !== "undefined" && heroSeg) {
      var segRo = new ResizeObserver(function () { syncHeroSegClip(true); });
      segRo.observe(heroSeg);
    }
    window.addEventListener("resize", function () { syncHeroSegClip(true); });

    function initHeroDemos() {
      /* 1. Strike Guard preview derived strictly from bundled DATA.demos (zero hardcoded traps) */
      var parsedVenire = ENG.parseVenireCsv(DATA.demos.venireCsv || "");
      var vdPreviewState = ENG.computeVoirDireBoard(parsedVenire, {
        boxSize: 12,
        alternateCount: 2,
        plaintiffPeremptoriesMax: 4,
        defensePeremptoriesMax: 4,
      });
      var cleanJuror = parsedVenire.find(function (j) { return j.status === "defense-strike" && j.strikeReason; });
      var cleanReason = cleanJuror ? cleanJuror.strikeReason : "Documented inability to apply comparative fault instruction (SJQ Q5)";

      var noteLines = String(DATA.demos.vettingNotes || "").replace(/\\r\\n/g, "\\n").split("\\n");
      var strikeNoteLines = noteLines.filter(function (ln) { return ln.indexOf("- Strike Seat ") === 0; });
      var stopReason = strikeNoteLines[0] ? strikeNoteLines[0].slice(2).trim() : cleanReason;
      var proxyReason = strikeNoteLines[1] ? strikeNoteLines[1].slice(2).trim() : cleanReason;
      var demeanReason = strikeNoteLines[2] ? strikeNoteLines[2].slice(2).trim() : cleanReason;

      var strikeSamples = [
        { label: "Record-Anchored", text: cleanReason },
        { label: "CCP § 231.7 Proxy", text: proxyReason },
        { label: "Demeanor Claim", text: demeanReason },
        { label: "ABA 517 Trap", text: stopReason },
      ];

      var chipsHost = document.getElementById("hero-strike-chips");
      var quoteHost = document.getElementById("hero-strike-quote");
      var resHost = document.getElementById("hero-strike-result");
      var boxSummaryHost = document.getElementById("hero-strike-box");

      function selectHeroStrikeSample(idx) {
        var sample = strikeSamples[idx] || strikeSamples[0];
        var buttons = chipsHost.querySelectorAll(".preset-chip");
        for (var bi = 0; bi < buttons.length; bi += 1) {
          buttons[bi].setAttribute("aria-pressed", bi === idx ? "true" : "false");
        }
        quoteHost.textContent = sample.text;
        var chk = ENG.evaluateStrikeReason(sample.text);
        if (chk.riskLevel === "pass") {
          resHost.replaceChildren(el("div", { className: "notice-box notice-keep", style: "margin:0;" }, [
            el("strong", { textContent: "PASS — " }),
            "Record-anchored rationale passes Batson, CA CCP § 231.7, WA GR 37, and ABA 517 screening.",
          ]));
        } else if (chk.riskLevel === "caution") {
          resHost.replaceChildren(el("div", { className: "notice-box notice-caution", style: "margin:0;" }, [
            el("strong", { textContent: "REVIEW — " }),
            chk.flags[0].message + " " + chk.flags[0].remediation,
          ]));
        } else {
          var firstFlag = chk.flags[0];
          var extraCount = chk.flags.length - 1;
          var children = [
            el("strong", { textContent: "COMPLIANCE STOP — " }),
            firstFlag.message + " (" + firstFlag.authority + ")",
          ];
          if (extraCount > 0) {
            children.push(el("div", {
              className: "metric-note",
              style: "margin-top:4px;color:inherit;font-weight:600;",
              textContent: "+ " + pluralCount(extraCount, "additional statutory warning") + " triggered on this rationale.",
            }));
          }
          resHost.replaceChildren(el("div", { className: "notice-box notice-strike", style: "margin:0;" }, children));
        }
      }

      chipsHost.replaceChildren.apply(chipsHost, strikeSamples.map(function (s, idx) {
        return el("button", {
          className: "preset-chip",
          type: "button",
          "aria-pressed": idx === 1 ? "true" : "false",
          textContent: s.label,
          onClick: function () { selectHeroStrikeSample(idx); },
        });
      }));
      selectHeroStrikeSample(1);

      var nxt = vdPreviewState.nextInBoxQueue[0];
      if (nxt) {
        boxSummaryHost.textContent = "42-juror sample ready · Next entering box: Seat " + nxt.seat + " (" + nxt.occupation + ")";
      }

      /* 2. Live PII Scrub preview derived from DATA.demos.vettingNotes */
      var piiSampleLine = noteLines.find(function (ln) { return ln.indexOf("- Juror ") === 0; }) || "";
      var matterLine = noteLines.find(function (ln) { return ln.indexOf("Matter:") === 0; }) || "";
      var scrubInputSnippet = [matterLine, piiSampleLine.replace(/^- /, "")].filter(Boolean).join("\\n");
      var scrubOut = ENG.redactForAi(scrubInputSnippet);
      document.getElementById("hero-scrub-raw").textContent = scrubInputSnippet;
      document.getElementById("hero-scrub-clean").textContent = scrubOut.scrubbedText;
      document.getElementById("hero-scrub-counts").replaceChildren(
        el("span", { className: "pill pill-keep", textContent: pluralCount(scrubOut.totalRedactions, "item scrubbed") }),
        el("span", { className: "pill pill-info", textContent: pluralCount(scrubOut.counts.jurorNames, "juror name") }),
        el("span", { className: "pill pill-info", textContent: pluralCount(scrubOut.counts.dockets, "docket") })
      );

      /* 3. Live Mock Trial preview derived from DATA.demos.mockCsv */
      var mockOut = ENG.analyzeMockTrialCsv(DATA.demos.mockCsv || "");
      var fmt = ENG.formatCurrency;
      var splitWrap = document.getElementById("hero-mock-split");
      splitWrap.replaceChildren(
        el("div", { style: "display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:5px;" }, [
          el("span", { className: "tabular", textContent: "Plaintiff " + mockOut.plaintiffPct + "% (" + formatInt(mockOut.plaintiffCount) + ")" }),
          el("span", { className: "tabular", textContent: "Defense " + mockOut.defensePct + "% (" + formatInt(mockOut.defenseCount) + ")" }),
        ]),
        el("div", { className: "split-bar", role: "img", "aria-label": "Plaintiff " + mockOut.plaintiffPct + "% vs Defense " + mockOut.defensePct + "%" }, [
          el("div", { className: "split-bar-p", style: "width:" + mockOut.plaintiffPct + "%;" }),
          el("div", { className: "split-bar-d", style: "width:" + mockOut.defensePct + "%;" }),
        ])
      );
      document.getElementById("hero-mock-stats").replaceChildren(
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Median Award" }),
          el("div", { className: "metric-value tabular", style: "font-size:18px;", textContent: fmt(mockOut.conditionalDamages.median) }),
        ]),
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Skewed Mean" }),
          el("div", { className: "metric-value tabular", style: "font-size:18px;", textContent: fmt(mockOut.conditionalDamages.mean) }),
        ]),
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Panel Size" }),
          el("div", { className: "metric-value tabular", style: "font-size:18px;", textContent: "N = " + formatInt(mockOut.totalJurors) }),
        ])
      );
      document.getElementById("hero-mock-alert").replaceChildren(
        el("div", { className: "notice-box notice-caution", style: "margin:0;" }, [
          el("strong", { textContent: "Outlier & Small-N Guardrail: " }),
          "Arithmetic Mean is " + mockOut.conditionalDamages.meanMedianRatio + "x the Median. Reports IQR and 10%-Trimmed Mean alongside N < 40 caution.",
        ])
      );
    }

    function openWorkbenchTool(subtab, runDemo) {
      switchMode("workbench");
      switchSubtab(subtab);
      scrollTopClean();
      if (runDemo) {
        if (subtab === "redact") document.getElementById("btn-redact-demo").click();
        else if (subtab === "mock") document.getElementById("btn-mock-demo").click();
        else if (subtab === "voirdire") document.getElementById("btn-vd-demo").click();
        else if (subtab === "sjq") document.getElementById("btn-sjq-demo").click();
      }
    }

    document.getElementById("hero-open-workbench").addEventListener("click", function () {
      openWorkbenchTool("redact", false);
    });
    document.getElementById("hero-try-voirdire").addEventListener("click", function () {
      openWorkbenchTool("voirdire", true);
    });
    document.getElementById("hero-browse-playbooks").addEventListener("click", function () {
      switchMode("playbooks");
      scrollTopClean();
    });
    document.getElementById("hero-open-vd-btn").addEventListener("click", function () {
      openWorkbenchTool("voirdire", true);
    });
    document.getElementById("hero-open-redact-btn").addEventListener("click", function () {
      openWorkbenchTool("redact", true);
    });
    document.getElementById("hero-open-mock-btn").addEventListener("click", function () {
      openWorkbenchTool("mock", true);
    });
    document.getElementById("overview-open-ethics").addEventListener("click", function () {
      switchMode("ethics");
      scrollTopClean();
    });
    document.getElementById("overview-open-auditor").addEventListener("click", function () {
      switchMode("rules");
      scrollTopClean();
    });
    document.getElementById("overview-run-audit-demo").addEventListener("click", function () {
      switchMode("rules");
      scrollTopClean();
      document.getElementById("btn-audit-demo").click();
    });

    var launchBtns = document.querySelectorAll("[data-launch-subtab]");
    for (var li = 0; li < launchBtns.length; li += 1) {
      launchBtns[li].addEventListener("click", function () {
        openWorkbenchTool(
          this.getAttribute("data-launch-subtab"),
          this.getAttribute("data-launch-demo") === "true"
        );
      });
    }

    /* ========== ENGINE 1: SCRUB BEFORE AI (EXACT SRC/ENGINES/REDACT.TS) ========== */
    var redactInput = document.getElementById("redact-input");
    var redactOutput = document.getElementById("redact-output");
    var redactMetrics = document.getElementById("redact-metrics");

    function renderRedactMetrics(counts, total) {
      var items = [
        ["Total Scrubbed", total],
        ["Juror Names", counts.jurorNames],
        ["SSNs / DOBs", counts.ssns + counts.dobs],
        ["Addresses & Paths", counts.addresses],
        ["Phones & Emails", counts.phones + counts.emails],
        ["Handles & Dockets", counts.socialHandles + counts.dockets],
      ];
      redactMetrics.replaceChildren.apply(redactMetrics, items.map(function (pair) {
        return el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: pair[0] }),
          el("div", { className: "metric-value tabular", textContent: formatInt(pair[1]) }),
        ]);
      }));
    }

    function renderZeroRedactMetrics() {
      renderRedactMetrics({ jurorNames: 0, ssns: 0, dobs: 0, addresses: 0, phones: 0, emails: 0, socialHandles: 0, dockets: 0 }, 0);
    }

    function renderRedact() {
      var res = ENG.redactForAi(redactInput.value || "");
      redactOutput.value = res.scrubbedText;
      renderRedactMetrics(res.counts, res.totalRedactions);
    }

    document.getElementById("btn-redact-demo").addEventListener("click", function () {
      redactInput.value = DATA.demos.vettingNotes;
      renderRedact();
      showToast("Loaded sample note and scrubbed PII offline.", { tone: "success" });
    });
    document.getElementById("btn-redact-run").addEventListener("click", function () {
      if (!(redactInput.value || "").trim()) {
        showToast("Paste juror notes or load the sample note first.", { tone: "warning" });
        redactInput.focus();
        return;
      }
      renderRedact();
      showToast("Scrubbed locally — ready for AI assistant.", { tone: "success" });
    });
    document.getElementById("btn-redact-copy").addEventListener("click", function () {
      copyText(redactOutput.value, "Copied ABA 512 scrubbed text for AI.", this);
    });
    document.getElementById("btn-redact-clear").addEventListener("click", function () {
      redactInput.value = "";
      redactOutput.value = "";
      renderZeroRedactMetrics();
    });
    bindDropZone("redact-drop", "redact-file-input", function (txt, name) {
      redactInput.value = txt;
      renderRedact();
      showToast("Scrubbed " + name + " offline on this device.", { tone: "success" });
    });

    /* ========== ENGINE 2: MOCK TRIAL ANALYZER (EXACT SRC/ENGINES/MOCK-ANALYZE.TS) ========== */
    var mockResultsEl = document.getElementById("mock-results");
    var BLANK_MOCK_CSV = "juror_id,panel,verdict,damages,corporate_skepticism,regulatory_trust,lawsuit_attitude,theme_citation,key_quote\\nMJ-01,Panel-A,Plaintiff,1500000,High,Low,Pro-Accountability,Timeline Gap,\\"Replace with coded participant quote\\"\\nMJ-02,Panel-A,Defense,0,Low,High,Lawsuit-Skeptical,Regulatory Approval,\\"Replace with coded participant quote\\"\\n";

    function effectPillClass(label) {
      if (label === "Strong") return "pill-keep";
      if (label === "Moderate") return "pill-caution";
      return "pill-info";
    }

    function renderMockEmptyState() {
      mockResultsEl.replaceChildren(
        el("div", { className: "empty-state" }, [
          el("div", { className: "empty-state-copy" }, [
            el("strong", { textContent: "Ready for your mock-trial or focus-group spreadsheet" }),
            el("span", { textContent: "Upload a Qualtrics/Excel CSV above or run the 36-juror sample dataset to inspect verdict splits, outlier-safe damages, and Cramér's V cross-tabs." }),
          ]),
          el("button", {
            className: "btn btn-primary btn-small",
            type: "button",
            textContent: "Load 36-Juror Sample Mock Trial",
            onClick: function () { document.getElementById("btn-mock-demo").click(); },
          }),
        ])
      );
    }

    function renderMockAnalysis(csvText) {
      var res;
      try {
        res = ENG.analyzeMockTrialCsv(csvText);
      } catch (err) {
        mockResultsEl.replaceChildren(
          el("div", { className: "notice-box notice-strike", textContent: err && err.message ? err.message : "Could not read mock trial CSV." })
        );
        return;
      }

      var fmt = ENG.formatCurrency;
      var decidedCount = res.plaintiffCount + res.defenseCount;
      var splitDenomLabel = res.undecidedCount > 0
        ? " of " + formatInt(decidedCount) + " decided (" + formatInt(res.undecidedCount) + " undecided)"
        : " of " + pluralCount(res.totalJurors, "mock juror");

      var nodes = [];
      nodes.push(el("div", { className: "notice-box " + (res.smallNCaution ? "notice-caution" : "notice-info"), textContent: res.smallNBanner }));

      var cd = res.conditionalDamages;
      nodes.push(el("div", { className: "metric-row" }, [
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Plaintiff Verdict Split" }),
          el("div", { className: "metric-value tabular", textContent: res.plaintiffPct + "%" }),
          el("div", { className: "metric-note tabular", textContent: formatInt(res.plaintiffCount) + splitDenomLabel }),
        ]),
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Defense Verdict Split" }),
          el("div", { className: "metric-value tabular", textContent: res.defensePct + "%" }),
          el("div", { className: "metric-note tabular", textContent: formatInt(res.defenseCount) + splitDenomLabel }),
        ]),
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Median Damages (Plaintiff)" }),
          el("div", { className: "metric-value tabular", textContent: fmt(cd.median) }),
          el("div", { className: "metric-note tabular", textContent: "IQR: " + fmt(cd.q1) + " – " + fmt(cd.q3) }),
        ]),
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "10%-Trimmed Mean" }),
          el("div", { className: "metric-value tabular", textContent: fmt(cd.trimmedMean10) }),
          el("div", { className: "metric-note tabular", textContent: "Mean: " + fmt(cd.mean) + " · All-Juror Med: " + fmt(res.unconditionalDamages.median) }),
        ]),
      ]));

      if (cd.skewFlagged) {
        var outlierStr = cd.outlierValues.length > 0
          ? "Flagged high anchors: " + cd.outlierValues.map(function (o) { return o.jurorId + " at " + fmt(o.amount); }).join(", ") + "."
          : "Right-tail skew detected.";
        nodes.push(el("div", { className: "notice-box notice-strike" }, [
          el("strong", { textContent: "Extreme Outlier Anchor Alert: " }),
          "Arithmetic Mean (" + fmt(cd.mean) + ") is " + cd.meanMedianRatio + "x the Median (" + fmt(cd.median) + "). " + outlierStr + " Anchor trial valuation to the Median, IQR, and 10%-Trimmed Mean.",
        ]));
      }

      if (res.excludedDemographicColumns && res.excludedDemographicColumns.length > 0) {
        nodes.push(el("div", { className: "notice-box notice-info" }, [
          el("strong", { textContent: "ABA 517 / Batson / CA CCP § 231.7 Demographic Guardrail: " }),
          "Excluded protected demographic column(s) (" + res.excludedDemographicColumns.join(", ") + ") from voir dire predictors. Use demographic columns strictly for venue-census recruitment parity checks.",
        ]));
      }

      if (res.panels.length > 0) {
        nodes.push(el("h3", { textContent: "Panel-by-Panel Breakdown" }));
        var pBody = el("tbody");
        res.panels.forEach(function (p) {
          pBody.appendChild(el("tr", {}, [
            el("td", { "data-label": "Panel", textContent: p.panel }),
            el("td", { "data-label": "Sample", className: "tabular", textContent: "N = " + formatInt(p.total) }),
            el("td", { "data-label": "Plaintiff / Defense", className: "tabular", textContent: formatInt(p.plaintiff) + " Plaintiff (" + p.plaintiffPct + "%) · " + formatInt(p.defense) + " Defense" }),
            el("td", { "data-label": "Median Plaintiff Award", className: "tabular", textContent: fmt(p.medianPlaintiffDamages) }),
          ]));
        });
        nodes.push(wrapTable(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Deliberation Panel" }),
            el("th", { textContent: "Jurors" }),
            el("th", { textContent: "Verdict Split" }),
            el("th", { textContent: "Median Plaintiff Award" }),
          ])),
          pBody,
        ])));
      }

      if (res.predictors.length > 0) {
        nodes.push(el("h3", { textContent: "Attitudinal Predictor Cross-Tabs (Non-Discriminatory Voir Dire Screening)" }));
        var tbody = el("tbody");
        res.predictors.forEach(function (pr) {
          var detail = pr.rows.map(function (r) {
            return r.value + ": " + r.plaintiffPct + "% Plaintiff (" + formatInt(r.plaintiffCount) + "/" + formatInt(r.total) + ")";
          }).join(" · ");
          tbody.appendChild(el("tr", {}, [
            el("td", { "data-label": "Predictor", textContent: pr.column.replace(/_/g, " ") }),
            el("td", { "data-label": "Association Strength" }, [
              el("span", { className: "pill " + effectPillClass(pr.effectLabel), textContent: pr.effectLabel + " (V = " + pr.cramersV + ")" }),
              el("div", { className: "metric-note tabular", textContent: "Chi-Sq = " + pr.chiSquare + ", df = " + pr.df + ", p = " + pr.pValue }),
            ]),
            el("td", { "data-label": "Subgroup Verdict Split", className: "tabular", textContent: detail }),
            el("td", { "data-label": "Voir Dire Takeaway", textContent: pr.plainEnglish + (pr.sparseCellWarning ? " (Sparse cell caution: expected < 5)" : "") }),
          ]));
        });
        nodes.push(wrapTable(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Attitudinal Predictor" }),
            el("th", { textContent: "Effect Size & Significance" }),
            el("th", { textContent: "Subgroup Verdict Split" }),
            el("th", { textContent: "Voir Dire Takeaway" }),
          ])),
          tbody,
        ])));
      }

      if (res.riskClusters.length > 0) {
        nodes.push(el("h3", { textContent: "Attitudinal Juror Risk Clusters" }));
        var cBody = el("tbody");
        res.riskClusters.forEach(function (c) {
          cBody.appendChild(el("tr", {}, [
            el("td", { "data-label": "Cluster", textContent: c.cluster }),
            el("td", { "data-label": "Jurors", className: "tabular", textContent: formatInt(c.jurorCount) }),
            el("td", { "data-label": "Split Summary", className: "tabular", textContent: c.summary }),
          ]));
        });
        nodes.push(wrapTable(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Diagnostic Cluster" }),
            el("th", { textContent: "Jurors" }),
            el("th", { textContent: "Verdict Pattern" }),
          ])),
          cBody,
        ])));
      }

      if (res.themeCounts.length > 0) {
        nodes.push(el("h3", { textContent: "Most Cited Case Themes" }));
        var tBody = el("tbody");
        res.themeCounts.slice(0, 6).forEach(function (t) {
          tBody.appendChild(el("tr", {}, [
            el("td", { "data-label": "Case Theme", textContent: t.theme }),
            el("td", { "data-label": "Citations", className: "tabular", textContent: formatInt(t.count) + " / " + formatInt(res.totalJurors) + " (" + t.pct + "%)" }),
          ]));
        });
        nodes.push(wrapTable(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Theme Cited in Deliberations" }),
            el("th", { textContent: "Share of Mock Jurors" }),
          ])),
          tBody,
        ])));
      }

      nodes.push(el("div", { className: "well", style: "margin-top:16px;" }, [
        el("div", { className: "toolbar", style: "justify-content:space-between;margin-bottom:8px;" }, [
          el("strong", { textContent: "Lead Consultant & Trial Team Research Brief" }),
          el("button", {
            className: "btn btn-primary btn-small",
            type: "button",
            onClick: function () { copyText(res.researchBrief, "Copied Research Brief.", this); },
          }, el("span", { className: "btn-label-stack" }, [
            el("span", { className: "copy-lbl-default", textContent: "Copy Research Brief" }),
            el("span", { className: "copy-lbl-done", "data-hidden": "true", textContent: "Copied Brief" }),
          ])),
        ]),
        el("pre", { className: "mono", style: "white-space:pre-wrap;overflow-wrap:anywhere;margin:0;font-size:12.5px;", textContent: res.researchBrief }),
      ]));

      mockResultsEl.replaceChildren.apply(mockResultsEl, nodes);
    }

    document.getElementById("btn-mock-demo").addEventListener("click", function () {
      renderMockAnalysis(DATA.demos.mockCsv);
      showToast("Analyzed 36-juror sample mock trial.", { tone: "success" });
    });
    document.getElementById("btn-mock-template").addEventListener("click", function () {
      downloadFile("blank-mock-trial-template.csv", BLANK_MOCK_CSV, "text/csv;charset=utf-8");
      showToast("Downloaded blank Excel CSV template.", { tone: "success" });
    });
    bindDropZone("mock-drop", "mock-file-input", function (txt, name) {
      renderMockAnalysis(txt);
      showToast("Analyzed " + name + " offline.", { tone: "success" });
    });

    /* ========== ENGINE 3: LIVE VOIR DIRE STRIKE GRID (EXACT SRC/ENGINES/VOIR-DIRE-BOARD.TS) ========== */
    var BLANK_VENIRE_CSV = "seat,juror_code,display_label,occupation,sjq_risk_score,cause_flag,attitudinal_summary,verbatim_quote,proposed_action,strike_reason\\n1,V-01,Juror Seat 01,Engineer,2,No,Balanced listener,\\"Need to see both timelines\\",Keep,\\"\\"\\n2,V-02,Juror Seat 02,Claims Adjuster,5,No,Skeptical of injury claims,\\"I assume claims are padded\\",Keep,\\"\\"\\n";
    var vdJurors = [];
    var vdBoardOutput = document.getElementById("vd-board-output");
    var vdCheckInput = document.getElementById("vd-strike-check-input");
    var vdCheckResult = document.getElementById("vd-strike-check-result");

    function renderStrikeReasonGuard() {
      var res = ENG.evaluateStrikeReason(vdCheckInput.value || "");
      if (res.riskLevel === "pass") {
        vdCheckResult.replaceChildren(el("div", { className: "notice-box notice-keep", style: "margin:10px 0 0;", textContent: "PASS — Record-anchored neutral rationale passes Batson, CA CCP § 231.7, WA GR 37, and ABA 517 screening. Confirm comparative parity with seated jurors." }));
      } else if (res.riskLevel === "caution") {
        vdCheckResult.replaceChildren(el("div", { className: "notice-box notice-caution", style: "margin:10px 0 0;", textContent: "REVIEW — " + res.flags[0].message + " " + res.flags[0].remediation }));
      } else {
        vdCheckResult.replaceChildren(el("div", { className: "notice-box notice-strike", style: "margin:10px 0 0;" }, [
          el("strong", { textContent: "COMPLIANCE STOP — DO NOT EXERCISE STRIKE ON THIS RATIONALE: " }),
          res.flags.map(function (f) { return f.message + " (" + f.authority + ")"; }).join(" | "),
        ]));
      }
    }
    vdCheckInput.addEventListener("input", renderStrikeReasonGuard);

    function loadVenireFromCsv(csvText) {
      try {
        vdJurors = ENG.parseVenireCsv(csvText);
      } catch (err) {
        vdBoardOutput.replaceChildren(el("div", { className: "notice-box notice-strike", textContent: err && err.message ? err.message : "Could not parse venire CSV." }));
        return;
      }
      renderVoirDireBoard();
    }

    function renderVoirDireBoard() {
      if (!vdJurors.length) {
        vdBoardOutput.replaceChildren(
          el("div", { className: "empty-state" }, [
            el("div", { className: "empty-state-copy" }, [
              el("strong", { textContent: "Courtroom seating grid is empty" }),
              el("span", { textContent: "Load the 42-juror sample venire or drop a court venire CSV above to simulate Active Box, Alternates, and Next-In-Box replacements." }),
            ]),
            el("button", {
              className: "btn btn-primary btn-small",
              type: "button",
              textContent: "Load 42-Juror Sample Venire",
              onClick: function () { document.getElementById("btn-vd-demo").click(); },
            }),
          ])
        );
        return;
      }

      var state = ENG.computeVoirDireBoard(vdJurors, {
        boxSize: parseIntOr("vd-box-size", 12, 1),
        alternateCount: parseIntOr("vd-alternates", 2, 0),
        plaintiffPeremptoriesMax: parseIntOr("vd-p-strikes", 4, 0),
        defensePeremptoriesMax: parseIntOr("vd-d-strikes", 4, 0),
      });

      var nextInBox = state.nextInBoxQueue[0] || null;
      var upcoming = state.nextInBoxQueue.slice(0, 6);
      var out = [];

      if (state.plaintiffOverLimit || state.defenseOverLimit) {
        var sides = [];
        if (state.plaintiffOverLimit) sides.push("Plaintiff (" + formatInt(state.plaintiffPeremptoriesUsed) + "/" + formatInt(state.plaintiffPeremptoriesMax) + ")");
        if (state.defenseOverLimit) sides.push("Defense (" + formatInt(state.defensePeremptoriesUsed) + "/" + formatInt(state.defensePeremptoriesMax) + ")");
        out.push(el("div", { className: "notice-box notice-strike" }, [
          el("strong", { textContent: "Strike Allotment Exceeded: " }),
          sides.join(" and ") + " exceeded configured peremptory strike maximum. Restore a strike or update the court's strike count above.",
        ]));
      }

      var alertBannerHost = el("div");
      function renderComplianceAlertBanner(currentState) {
        if (!currentState.complianceAlerts.length) {
          alertBannerHost.replaceChildren();
          return;
        }
        var items = currentState.complianceAlerts.map(function (al) {
          var first = al.compliance.flags[0];
          return el("li", {
            textContent: "Seat " + al.seat + " (" + formatSeatStatus(al.status) + "): " + (first ? first.message + " [" + first.authority + "]" : "Needs neutral record"),
          });
        });
        alertBannerHost.replaceChildren(el("div", { className: "notice-box notice-strike" }, [
          el("strong", { textContent: "Batson / CA CCP § 231.7 / WA GR 37 / ABA 517 " + pluralCount(currentState.complianceAlerts.length, "Compliance Alert") + ":" }),
          el("ul", { style: "margin:6px 0 0;padding-left:18px;" }, items),
        ]));
      }
      renderComplianceAlertBanner(state);
      out.push(alertBannerHost);

      out.push(el("div", { className: "metric-row" }, [
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Next Juror Entering Box" }),
          el("div", { className: "metric-value tabular", textContent: nextInBox ? ("Seat " + nextInBox.seat) : "None" }),
          el("div", { className: "metric-note tabular", textContent: nextInBox ? (nextInBox.occupation + " · Risk " + nextInBox.sjqRiskScore + "/5") : "Panel exhausted" }),
        ]),
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Plaintiff Strikes Left" }),
          el("div", { className: "metric-value tabular", textContent: formatInt(state.plaintiffPeremptoriesRemaining) + " / " + formatInt(state.plaintiffPeremptoriesMax) }),
          el("div", { className: "metric-note tabular", textContent: formatInt(state.plaintiffPeremptoriesUsed) + " exercised" }),
        ]),
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Defense Strikes Left" }),
          el("div", { className: "metric-value tabular", textContent: formatInt(state.defensePeremptoriesRemaining) + " / " + formatInt(state.defensePeremptoriesMax) }),
          el("div", { className: "metric-note tabular", textContent: formatInt(state.defensePeremptoriesUsed) + " exercised" }),
        ]),
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Cause Excusals Logged" }),
          el("div", { className: "metric-value tabular", textContent: formatInt(state.causeExcusals) }),
          el("div", { className: "metric-note tabular", textContent: pluralCount(state.activeBox.length + state.nextInBoxQueue.length, "juror") + " still eligible" }),
        ]),
      ]));

      out.push(el("div", { className: "toolbar", style: "margin-bottom:14px;" }, [
        el("button", {
          className: "btn btn-small",
          type: "button",
          onClick: function () {
            var latest = ENG.computeVoirDireBoard(vdJurors, {
              boxSize: parseIntOr("vd-box-size", 12, 1),
              alternateCount: parseIntOr("vd-alternates", 2, 0),
              plaintiffPeremptoriesMax: parseIntOr("vd-p-strikes", 4, 0),
              defensePeremptoriesMax: parseIntOr("vd-d-strikes", 4, 0),
            });
            copyText(ENG.formatVoirDireSummary(latest), "Copied Live Voir Dire Strike Grid summary.", this);
          },
        }, el("span", { className: "btn-label-stack" }, [
          el("span", { className: "copy-lbl-default", textContent: "Copy Strike Grid Summary for Counsel" }),
          el("span", { className: "copy-lbl-done", "data-hidden": "true", textContent: "Copied Strike Summary" }),
        ])),
      ]));

      function findMutableJuror(seatNum) {
        return vdJurors.find(function (x) { return x.seat === seatNum; });
      }

      function applySeatStatus(seatNum, nextStatus, label) {
        var m = findMutableJuror(seatNum);
        if (!m) return;
        var prevStatus = m.status;
        m.status = nextStatus;
        renderVoirDireBoard();
        showToast("Seat " + seatNum + " marked " + label + ".", {
          tone: "info",
          action: {
            label: "Undo",
            onClick: function () {
              var restore = findMutableJuror(seatNum);
              if (restore) {
                restore.status = prevStatus;
                renderVoirDireBoard();
              }
            },
          },
        });
      }

      function makeSeatTile(j, roleLabel) {
        var riskPillClass = j.sjqRiskScore >= 4 ? "pill-strike" : j.sjqRiskScore === 3 ? "pill-caution" : "pill-keep";
        return el("div", { className: "seat-tile" }, [
          el("div", { className: "seat-tile-head" }, [
            el("span", { className: "seat-num", textContent: "Seat " + String(j.seat).padStart(2, "0") + " · " + roleLabel }),
            el("span", { className: "pill " + riskPillClass, textContent: "Risk " + j.sjqRiskScore + "/5" }),
          ]),
          el("div", { style: "font-weight:600;font-size:13.5px;overflow-wrap:anywhere;", textContent: j.occupation }),
          el("div", { style: "font-size:12.5px;color:var(--ink-secondary);overflow-wrap:anywhere;", textContent: j.attitudinalSummary }),
          j.verbatimQuote ? el("div", { style: "font-size:12px;font-style:italic;overflow-wrap:anywhere;", textContent: '"' + j.verbatimQuote + '"' }) : null,
          el("div", { className: "seat-actions" }, [
            el("button", { className: "btn btn-small", type: "button", textContent: "Cause", onClick: function () { applySeatStatus(j.seat, "cause", "Cause Excusal"); } }),
            el("button", { className: "btn btn-small", type: "button", textContent: "P-Strike", onClick: function () { applySeatStatus(j.seat, "plaintiff-strike", "Plaintiff Strike"); } }),
            el("button", { className: "btn btn-small", type: "button", textContent: "D-Strike", onClick: function () { applySeatStatus(j.seat, "defense-strike", "Defense Strike"); } }),
          ]),
        ]);
      }

      out.push(el("h3", { textContent: "Active Jury Box (" + formatInt(state.activeBox.length) + " Seated)" }));
      out.push(el("div", { className: "seat-grid" }, state.activeBox.map(function (j, idx) { return makeSeatTile(j, "Box #" + (idx + 1)); })));

      if (state.alternates.length) {
        out.push(el("h3", { textContent: "Projected Alternates (" + formatInt(state.alternates.length) + ")" }));
        out.push(el("div", { className: "seat-grid" }, state.alternates.map(function (j, idx) { return makeSeatTile(j, "Alt #" + (idx + 1)); })));
      }

      if (upcoming.length) {
        out.push(el("h3", { textContent: "Next-In-Box Queue (Incoming Replacements)" }));
        var qBody = el("tbody");
        upcoming.forEach(function (j, idx) {
          qBody.appendChild(el("tr", {}, [
            el("td", { "data-label": "Queue Order", className: "tabular", textContent: "Next #" + (idx + 1) }),
            el("td", { "data-label": "Seat", className: "tabular", textContent: "Seat " + j.seat + " (" + j.jurorCode + ")" }),
            el("td", { "data-label": "Occupation", textContent: j.occupation }),
            el("td", { "data-label": "Attitudinal Risk" }, el("span", { className: "pill " + (j.sjqRiskScore >= 4 ? "pill-strike" : j.sjqRiskScore === 3 ? "pill-caution" : "pill-keep"), textContent: "Risk " + j.sjqRiskScore + "/5" })),
            el("td", { "data-label": "Summary", textContent: j.attitudinalSummary }),
          ]));
        });
        out.push(wrapTable(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Incoming Order" }),
            el("th", { textContent: "Seat" }),
            el("th", { textContent: "Occupation" }),
            el("th", { textContent: "Risk" }),
            el("th", { textContent: "Attitudinal Summary" }),
          ])),
          qBody,
        ])));
      }

      if (state.excusedOrStruck.length) {
        out.push(el("h3", { textContent: "Excused & Struck Record (Edit Rationale Live or Click Restore)" }));
        var rBody = el("tbody");
        state.excusedOrStruck.forEach(function (j) {
          var badgeCell = el("td", { "data-label": "Compliance" });
          function paintRowBadge(status, reasonStr) {
            var chk = status === "cause" ? { riskLevel: "pass", flags: [] } : ENG.evaluateStrikeReason(reasonStr);
            var cls = chk.riskLevel === "pass" ? "pill-keep" : chk.riskLevel === "caution" ? "pill-caution" : "pill-strike";
            var lbl = chk.riskLevel === "pass" ? "Compliant Record" : chk.riskLevel === "caution" ? "Needs Quote" : "Bias Risk";
            var detail = chk.flags && chk.flags[0] ? chk.flags[0].message : "";
            var badgeChildren = [el("span", { className: "pill " + cls, textContent: lbl })];
            if (detail) badgeChildren.push(el("div", { className: "metric-note", textContent: detail }));
            badgeCell.replaceChildren.apply(badgeCell, badgeChildren);
          }
          paintRowBadge(j.status, j.strikeReason);

          var reasonInput = el("input", {
            type: "text",
            dir: "auto",
            value: j.strikeReason || "",
            "aria-label": "Strike rationale for Seat " + j.seat,
            placeholder: "Record Seat #, SJQ item or verbatim quote, and case nexus...",
            onInput: function () {
              var m = findMutableJuror(j.seat);
              if (m) m.strikeReason = reasonInput.value;
              paintRowBadge(j.status, reasonInput.value);
              var refreshed = ENG.computeVoirDireBoard(vdJurors, {
                boxSize: parseIntOr("vd-box-size", 12, 1),
                alternateCount: parseIntOr("vd-alternates", 2, 0),
                plaintiffPeremptoriesMax: parseIntOr("vd-p-strikes", 4, 0),
                defensePeremptoriesMax: parseIntOr("vd-d-strikes", 4, 0),
              });
              renderComplianceAlertBanner(refreshed);
            },
          });

          rBody.appendChild(el("tr", {}, [
            el("td", { "data-label": "Seat", className: "tabular", textContent: "Seat " + j.seat }),
            el("td", { "data-label": "Action", textContent: formatSeatStatus(j.status) }),
            el("td", { "data-label": "Recorded Rationale" }, reasonInput),
            badgeCell,
            el("td", { "data-label": "Undo" }, el("button", {
              className: "btn btn-small",
              type: "button",
              textContent: "Restore to Panel",
              onClick: function () {
                var m = findMutableJuror(j.seat);
                if (m) { m.status = "active"; renderVoirDireBoard(); }
              },
            })),
          ]));
        });
        out.push(wrapTable(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Seat" }),
            el("th", { textContent: "Action" }),
            el("th", { textContent: "Recorded Strike / Cause Rationale" }),
            el("th", { textContent: "Compliance" }),
            el("th", { textContent: "Control" }),
          ])),
          rBody,
        ])));
      }

      vdBoardOutput.replaceChildren.apply(vdBoardOutput, out);
    }

    ["vd-box-size", "vd-alternates", "vd-p-strikes", "vd-d-strikes"].forEach(function (id) {
      document.getElementById(id).addEventListener("change", renderVoirDireBoard);
    });
    document.getElementById("btn-vd-demo").addEventListener("click", function () {
      loadVenireFromCsv(DATA.demos.venireCsv);
      showToast("Loaded 42-juror sample venire into strike grid.", { tone: "success" });
    });
    document.getElementById("btn-vd-template").addEventListener("click", function () {
      downloadFile("blank-venire-panel-template.csv", BLANK_VENIRE_CSV, "text/csv;charset=utf-8");
      showToast("Downloaded blank venire CSV template.", { tone: "success" });
    });
    bindDropZone("vd-drop", "vd-file-input", function (txt, name) {
      loadVenireFromCsv(txt);
      showToast("Loaded " + name + " into live strike grid.", { tone: "success" });
    });

    /* ========== ENGINE 4: SJQ & SURVEY QUALITY CHECK (EXACT SRC/ENGINES/SJQ-AUDIT.TS) ========== */
    var sjqInput = document.getElementById("sjq-input");
    var sjqResultsEl = document.getElementById("sjq-results");

    var SJQ_CAT_LABELS = {
      leading: "Leading / Loaded",
      "double-barreled": "Double-Barreled",
      "privacy-trap": "Judicial Privacy Trap",
      "missing-cause-probe": "Missing Cause Probe",
      readability: "Reading Complexity",
    };

    function renderSjqEmptyState() {
      sjqResultsEl.replaceChildren(
        el("div", { className: "empty-state" }, [
          el("div", { className: "empty-state-copy" }, [
            el("strong", { textContent: "Paste a draft SJQ or oral voir dire outline above" }),
            el("span", { textContent: "Check reading grade level, estimated juror minutes, leading language, double-barreled prompts, and cause-commitment probes." }),
          ]),
          el("button", {
            className: "btn btn-primary btn-small",
            type: "button",
            textContent: "Load Sample SJQ",
            onClick: function () { document.getElementById("btn-sjq-demo").click(); },
          }),
        ])
      );
    }

    function runSjqAudit() {
      if (!(sjqInput.value || "").trim()) {
        renderSjqEmptyState();
        return;
      }
      var res = ENG.auditSjqInstrument(sjqInput.value || "");
      var out = [
        el("div", { className: "metric-row" }, [
          el("div", { className: "metric-cell" }, [
            el("div", { className: "metric-label", textContent: "Instrument Readiness" }),
            el("div", { className: "metric-value tabular", textContent: res.score + "/100 (" + res.grade + ")" }),
          ]),
          el("div", { className: "metric-cell" }, [
            el("div", { className: "metric-label", textContent: "Reading Grade Level" }),
            el("div", { className: "metric-value tabular", textContent: "Grade " + res.readabilityGrade }),
            el("div", { className: "metric-note", textContent: "Target <= Grade 9.0" }),
          ]),
          el("div", { className: "metric-cell" }, [
            el("div", { className: "metric-label", textContent: "Est. Juror Time" }),
            el("div", { className: "metric-value tabular", textContent: res.estimatedMinutes + " min" }),
            el("div", { className: "metric-note tabular", textContent: pluralCount(res.questionCount, "question") + " detected" }),
          ]),
          el("div", { className: "metric-cell" }, [
            el("div", { className: "metric-label", textContent: "Cause Commitment Probe" }),
            el("div", { className: "metric-value", textContent: res.hasCauseCommitmentProbe ? "Present" : "Missing" }),
            el("div", { className: "metric-note", textContent: "Private Bench Opt-In: " + (res.hasPrivacyOptIn ? "Present" : "Not Detected") }),
          ]),
        ]),
      ];

      if (!res.findings.length) {
        out.push(el("div", { className: "notice-box notice-keep", textContent: "PASS — Clean, neutral, readable questionnaire ready for counsel review." }));
      } else {
        var tbody = el("tbody");
        res.findings.forEach(function (f) {
          tbody.appendChild(el("tr", {}, [
            el("td", { "data-label": "Flagged Issue" }, el("span", {
              className: "pill " + (f.severity === "high" || f.severity === "critical" ? "pill-strike" : "pill-caution"),
              textContent: SJQ_CAT_LABELS[f.category] || f.category,
            })),
            el("td", { "data-label": "Line", className: "tabular", textContent: "Line " + f.line }),
            el("td", { "data-label": "Question Excerpt" }, [
              el("div", { textContent: f.itemExcerpt }),
              el("div", { className: "metric-note", textContent: f.message }),
            ]),
            el("td", { "data-label": "Plain-English Fix", textContent: f.suggestion }),
          ]));
        });
        out.push(wrapTable(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Flagged Issue" }),
            el("th", { textContent: "Line" }),
            el("th", { textContent: "Excerpt & Diagnostic" }),
            el("th", { textContent: "Plain-English Fix" }),
          ])),
          tbody,
        ])));
      }
      sjqResultsEl.replaceChildren.apply(sjqResultsEl, out);
    }

    sjqInput.addEventListener("input", function () {
      if (!(sjqInput.value || "").trim()) renderSjqEmptyState();
    });
    document.getElementById("btn-sjq-demo").addEventListener("click", function () {
      sjqInput.value = DATA.demos.draftSjq;
      runSjqAudit();
      showToast("Reviewed sample draft SJQ.", { tone: "success" });
    });
    document.getElementById("btn-sjq-run").addEventListener("click", function () {
      if (!(sjqInput.value || "").trim()) {
        showToast("Paste a draft questionnaire or load the sample SJQ first.", { tone: "warning" });
        sjqInput.focus();
        return;
      }
      runSjqAudit();
    });

    /* ========== ENGINE 5: WORK-PRODUCT BUILDER (EXACT SRC/ENGINES/SCAFFOLD-RENDER.TS) ========== */
    var scSelect = document.getElementById("sc-template");
    var scPreview = document.getElementById("sc-preview-pane");
    var scRaw = document.getElementById("sc-raw-pane");
    var btnScPreview = document.getElementById("btn-sc-preview");
    var btnScRaw = document.getElementById("btn-sc-raw");

    DATA.templates.forEach(function (t) {
      scSelect.appendChild(el("option", { value: t.id, textContent: t.title }));
    });

    function buildRenderedMarkdown() {
      var id = scSelect.value;
      var tpl = DATA.templates.find(function (t) { return t.id === id; }) || DATA.templates[0];
      var md = ENG.renderTemplateMarkdown(tpl.content, {
        matterCode: document.getElementById("sc-matter").value || "MATTER-2026-001",
        jurisdiction: document.getElementById("sc-jurisdiction").value || "Superior Court",
        caseType: document.getElementById("sc-casetype").value || "Civil Litigation",
      });
      return { tpl: tpl, md: md };
    }

    function renderMarkdownIntoDom(container, md, onGuideRefClick) {
      var lines = md.replace(/\\r\\n/g, "\\n").split("\\n");
      var nodes = [];
      var curList = null;
      var tableHeaders = null;
      var tableBody = null;

      function flushList() {
        if (curList) { nodes.push(curList); curList = null; }
      }
      function flushTable() {
        if (tableHeaders && tableBody) {
          var theadRow = el("tr", {}, tableHeaders.map(function (h) {
            var th = el("th");
            appendRichText(th, h);
            return th;
          }));
          nodes.push(wrapTable(el("table", { className: "data-table" }, [
            el("thead", {}, theadRow),
            tableBody,
          ])));
        }
        tableHeaders = null;
        tableBody = null;
      }

      function appendRichText(parent, txt) {
        var re = /(\\{\\{\\s*GUIDE_REF\\(\\s*['"]([a-z0-9-]+)['"]\\s*\\)\\s*\\}\\}|\\*\\*([^*]+)\\*\\*|\\*([^*\\n]+)\\*|\`([^\`]+)\`)/g;
        var last = 0, m;
        while ((m = re.exec(txt)) !== null) {
          if (m.index > last) parent.appendChild(document.createTextNode(txt.slice(last, m.index)));
          if (m[2]) {
            var refId = m[2];
            var found = DATA.guides.find(function (g) { return g.id === refId; });
            var btn = el("button", { className: "ref-link", type: "button", textContent: found ? found.title : refId });
            (function (id) { btn.addEventListener("click", function () { if (onGuideRefClick) onGuideRefClick(id); }); })(refId);
            parent.appendChild(btn);
          } else if (m[3]) {
            parent.appendChild(el("strong", { textContent: m[3] }));
          } else if (m[4]) {
            parent.appendChild(el("em", { textContent: m[4] }));
          } else if (m[5]) {
            parent.appendChild(el("code", { textContent: m[5] }));
          }
          last = m.index + m[0].length;
        }
        if (last < txt.length) parent.appendChild(document.createTextNode(txt.slice(last)));
      }

      for (var i = 0; i < lines.length; i += 1) {
        var line = lines[i].trim();
        if (!line) { flushList(); flushTable(); continue; }

        if (line[0] === "|" && line[line.length - 1] === "|") {
          flushList();
          var cells = line.slice(1, -1).split("|").map(function (c) { return c.trim(); });
          if (cells.every(function (c) { return /^[-:]+$/.test(c); })) continue;
          if (!tableHeaders) {
            tableHeaders = cells;
            tableBody = el("tbody");
          } else {
            var tr = el("tr");
            cells.forEach(function (c, idx) {
              var lbl = (tableHeaders[idx] || "Column " + (idx + 1)).replace(/[*_\`]/g, "");
              var td = el("td", { "data-label": lbl });
              appendRichText(td, c);
              tr.appendChild(td);
            });
            tableBody.appendChild(tr);
          }
          continue;
        }

        flushTable();

        if (line.indexOf("# ") === 0) {
          flushList();
          nodes.push(el("h1", { textContent: line.slice(2) }));
        } else if (line.indexOf("## ") === 0) {
          flushList();
          var h2Text = line.slice(3);
          nodes.push(el("h2", { id: "sec-" + h2Text.toLowerCase().replace(/[^a-z0-9]+/g, "-"), textContent: h2Text }));
        } else if (line.indexOf("### ") === 0) {
          flushList();
          var h3Text = line.slice(4);
          nodes.push(el("h3", { id: "sec-" + h3Text.toLowerCase().replace(/[^a-z0-9]+/g, "-"), textContent: h3Text }));
        } else if (line.indexOf("> ") === 0) {
          flushList();
          var bq = el("blockquote");
          appendRichText(bq, line.slice(2));
          nodes.push(bq);
        } else if (/^[-*]\\s+/.test(line) || /^\\d+\\.\\s+/.test(line)) {
          if (!curList) curList = el("ul");
          var li = el("li");
          appendRichText(li, line.replace(/^(?:[-*]|\\d+\\.)\\s+/, ""));
          curList.appendChild(li);
        } else {
          flushList();
          var para = el("p");
          appendRichText(para, line);
          nodes.push(para);
        }
      }
      flushList();
      flushTable();
      container.replaceChildren.apply(container, nodes);
    }

    function updateScaffoldView() {
      var rendered = buildRenderedMarkdown();
      scRaw.value = rendered.md;
      renderMarkdownIntoDom(scPreview, rendered.md, openPlaybookById);
    }

    ["sc-template", "sc-matter", "sc-jurisdiction", "sc-casetype"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", updateScaffoldView);
      document.getElementById(id).addEventListener("change", updateScaffoldView);
    });
    btnScPreview.addEventListener("click", function () {
      scPreview.classList.remove("panel-hidden");
      scRaw.classList.add("panel-hidden");
      btnScPreview.classList.add("btn-primary");
      btnScPreview.setAttribute("aria-pressed", "true");
      btnScRaw.classList.remove("btn-primary");
      btnScRaw.setAttribute("aria-pressed", "false");
    });
    btnScRaw.addEventListener("click", function () {
      scPreview.classList.add("panel-hidden");
      scRaw.classList.remove("panel-hidden");
      btnScRaw.classList.add("btn-primary");
      btnScRaw.setAttribute("aria-pressed", "true");
      btnScPreview.classList.remove("btn-primary");
      btnScPreview.setAttribute("aria-pressed", "false");
    });
    document.getElementById("btn-scaffold-copy").addEventListener("click", function () {
      copyText(buildRenderedMarkdown().md, "Copied privilege-stamped draft for AI.", this);
    });
    document.getElementById("btn-scaffold-doc").addEventListener("click", function () {
      var r = buildRenderedMarkdown();
      var doc = ENG.renderWordDocHtml(r.tpl.title, r.md);
      downloadFile(r.tpl.id + ".doc", doc, "application/msword;charset=utf-8");
      showToast("Downloaded Word-ready draft (" + r.tpl.id + ".doc).", { tone: "success" });
    });

    /* ========== MODE 2: 50 PLAYBOOKS ========== */
    var pbSearch = document.getElementById("pb-search");
    var pbCat = document.getElementById("pb-category");
    var pbPhase = document.getElementById("pb-phase");
    var pbCount = document.getElementById("pb-count");
    var pbResetBtn = document.getElementById("btn-pb-reset");
    var pbList = document.getElementById("pb-list");
    var pbArticle = document.getElementById("pb-article");
    var pbToc = document.getElementById("pb-toc");
    var activeGuideId = DATA.guides[0] ? DATA.guides[0].id : "";

    var uniqueCats = [];
    DATA.guides.forEach(function (g) { if (uniqueCats.indexOf(g.category) === -1) uniqueCats.push(g.category); });
    uniqueCats.sort().forEach(function (c) {
      pbCat.appendChild(el("option", { value: c, textContent: formatCategory(c) }));
    });

    function openPlaybookById(id) {
      var found = DATA.guides.find(function (g) { return g.id === id; });
      if (!found) return;
      activeGuideId = found.id;
      switchMode("playbooks");
      renderPlaybookList();
      renderPlaybookArticle(found);
      scrollTopClean();
    }

    function renderPlaybookArticle(guide) {
      var meta = el("div", { className: "toolbar", style: "margin-bottom:12px;" }, [
        el("span", { className: "pill pill-info", textContent: formatCategory(guide.category) }),
        el("span", { className: "pill pill-keep", textContent: "Verified " + guide.lastVerified }),
      ].concat(guide.standards.slice(0, 3).map(function (s) {
        return el("span", { className: "pill pill-caution", textContent: s });
      })));

      var bodyWrap = el("div");
      renderMarkdownIntoDom(bodyWrap, guide.body, openPlaybookById);
      pbArticle.replaceChildren(meta, bodyWrap);

      var tocItems = [el("h3", { textContent: "On This Page" })];
      guide.headings.forEach(function (h) {
        if (h.level === 2 || h.level === 3) {
          var slug = "sec-" + h.text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
          tocItems.push(el("a", {
            className: h.level === 3 ? "toc-link toc-link-h3" : "toc-link",
            href: "#" + slug,
            textContent: h.text,
            onClick: function (e) {
              e.preventDefault();
              var target = document.getElementById(slug);
              if (target && target.scrollIntoView) {
                target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
              }
            },
          }));
        }
      });
      pbToc.replaceChildren.apply(pbToc, tocItems);
    }

    function renderPlaybookList() {
      var q = (pbSearch.value || "").trim().toLowerCase();
      var cat = pbCat.value;
      var phase = pbPhase.value;
      var hasFilter = !!(q || cat || phase);
      pbResetBtn.classList.toggle("panel-hidden", !hasFilter);

      var filtered = DATA.guides.filter(function (g) {
        if (cat && g.category !== cat) return false;
        if (phase && g.casePhases.indexOf(phase) === -1) return false;
        if (q) {
          var hay = (g.title + " " + g.description + " " + g.standards.join(" ") + " " + g.body).toLowerCase();
          return q.split(/\\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
        }
        return true;
      });
      pbCount.textContent = "Showing " + formatInt(filtered.length) + " of " + pluralCount(DATA.guides.length, "playbook");

      if (!filtered.length) {
        pbList.replaceChildren(el("div", { style: "padding:16px;display:flex;flex-direction:column;gap:10px;" }, [
          el("span", { style: "color:var(--ink-secondary);font-size:13.5px;", textContent: "No matching playbooks for this filter combination." }),
          el("button", {
            className: "btn btn-small",
            type: "button",
            textContent: "Clear Search & Filters",
            onClick: resetPlaybookFilters,
          }),
        ]));
        pbArticle.replaceChildren(el("div", { className: "empty-state", style: "margin:0;" }, [
          el("div", { className: "empty-state-copy" }, [
            el("strong", { textContent: "No matching playbooks" }),
            el("span", { textContent: "Clear your keyword search or category filter to view all 50 jury consulting playbooks." }),
          ]),
          el("button", {
            className: "btn btn-small btn-primary",
            type: "button",
            textContent: "Show All 50 Playbooks",
            onClick: resetPlaybookFilters,
          }),
        ]));
        pbToc.replaceChildren();
        return;
      }

      if (!filtered.some(function (g) { return g.id === activeGuideId; })) {
        activeGuideId = filtered[0].id;
        renderPlaybookArticle(filtered[0]);
      }

      pbList.replaceChildren.apply(pbList, filtered.map(function (g) {
        return el("button", {
          className: "playbook-item",
          type: "button",
          "aria-current": g.id === activeGuideId ? "true" : "false",
          onClick: function () { activeGuideId = g.id; renderPlaybookList(); renderPlaybookArticle(g); },
        }, [
          el("strong", { style: "font-size:13.5px;", textContent: g.title }),
          el("span", { style: "font-size:12px;color:var(--ink-secondary);", textContent: formatCategory(g.category) }),
        ]);
      }));
    }

    function resetPlaybookFilters() {
      pbSearch.value = "";
      pbCat.value = "";
      pbPhase.value = "";
      renderPlaybookList();
      var g = DATA.guides.find(function (x) { return x.id === activeGuideId; }) || DATA.guides[0];
      if (g) renderPlaybookArticle(g);
    }

    pbSearch.addEventListener("input", renderPlaybookList);
    pbCat.addEventListener("change", renderPlaybookList);
    pbPhase.addEventListener("change", renderPlaybookList);
    pbResetBtn.addEventListener("click", resetPlaybookFilters);
    document.getElementById("btn-guide-copy").addEventListener("click", function () {
      var g = DATA.guides.find(function (x) { return x.id === activeGuideId; });
      if (g) copyText(g.rawContent, "Copied playbook for AI.", this);
    });
    document.getElementById("btn-guide-print").addEventListener("click", function () { window.print(); });

    /* Wire Overview 7-phase lifecycle cards into filtered Playbooks */
    var phaseBtns = document.querySelectorAll("[data-phase-target]");
    for (var pi = 0; pi < phaseBtns.length; pi += 1) {
      phaseBtns[pi].addEventListener("click", function () {
        var ph = this.getAttribute("data-phase-target") || "";
        var cat = this.getAttribute("data-category-target") || "";
        pbSearch.value = "";
        pbPhase.value = ph;
        pbCat.value = cat;
        switchMode("playbooks");
        renderPlaybookList();
        scrollTopClean();
      });
    }

    /* ========== MODE 3: ETHICS & STATUTES ========== */
    var authContainer = document.getElementById("ethics-authorities-container");
    var ccpContainer = document.getElementById("ccp-lookup-container");
    var ccpInput = document.getElementById("ccp-lookup-input");
    var ccpCount = document.getElementById("ccp-count");

    function renderEthicsTab() {
      var auths = (DATA.standards["ethics-and-statutes-2026"] || {}).authorities || [];
      var tbody = el("tbody");
      auths.forEach(function (a) {
        var refButtons = (a.guideRefs || []).map(function (gid) {
          var found = DATA.guides.find(function (g) { return g.id === gid; });
          return el("button", {
            className: "ref-link",
            type: "button",
            style: "margin-right:10px;font-size:12.5px;",
            textContent: found ? found.title : gid,
            onClick: function () { openPlaybookById(gid); },
          });
        });
        tbody.appendChild(el("tr", {}, [
          el("td", { "data-label": "Authority" }, [
            el("strong", { textContent: a.shortName }),
            el("div", { style: "font-size:12px;color:var(--ink-secondary);", textContent: a.jurisdiction + " · " + a.effectiveDate }),
          ]),
          el("td", { "data-label": "Core Standard" }, [
            el("div", { textContent: a.summary }),
            refButtons.length ? el("div", { style: "margin-top:6px;" }, [el("span", { style: "font-size:12px;color:var(--ink-secondary);margin-right:6px;", textContent: "Related Playbooks:" })].concat(refButtons)) : null,
          ]),
          el("td", { "data-label": "Key Consultant Duties" }, el("ul", { style: "margin:0;padding-left:16px;" }, a.keyConsultantObligations.map(function (o) {
            return el("li", { textContent: o });
          }))),
        ]));
      });
      authContainer.replaceChildren(wrapTable(el("table", { className: "data-table" }, [
        el("thead", {}, el("tr", {}, [
          el("th", { textContent: "Authority & Jurisdiction" }),
          el("th", { textContent: "Core Standard & Playbooks" }),
          el("th", { textContent: "Associate Consultant Obligations" }),
        ])),
        tbody,
      ])));
    }

    function renderCcpLookup() {
      var q = (ccpInput.value || "").trim().toLowerCase();
      var ccpData = DATA.standards["ccp-231-7-presumptively-invalid-reasons"] || {};
      var reasons = (ccpData.presumptivelyInvalidReasons || []).concat((ccpData.behaviorAndDemeanorSafeguards || []).map(function (s) {
        return { statuteCitation: s.statuteCitation, label: s.label, keywords: s.patterns, guidance: s.corroborationRequirement };
      }));
      var filtered = reasons.filter(function (r) {
        if (!q) return true;
        return (r.label + " " + r.statuteCitation + " " + r.keywords.join(" ") + " " + r.guidance).toLowerCase().indexOf(q) !== -1;
      });
      if (ccpCount) ccpCount.textContent = pluralCount(filtered.length, "category", "categories") + " shown";
      if (!filtered.length) {
        ccpContainer.replaceChildren(el("div", { className: "empty-state" }, [
          el("div", { className: "empty-state-copy" }, [
            el("strong", { textContent: "No presumptively invalid categories matched" }),
            el("span", { textContent: "Try clearing the keyword filter to see all statutory proxies and demeanor safeguards." }),
          ]),
          el("button", {
            className: "btn btn-small",
            type: "button",
            textContent: "Show All Categories",
            onClick: function () { ccpInput.value = ""; renderCcpLookup(); },
          }),
        ]));
        return;
      }
      var tbody = el("tbody");
      filtered.forEach(function (r) {
        tbody.appendChild(el("tr", {}, [
          el("td", { "data-label": "Statute", className: "mono", textContent: r.statuteCitation }),
          el("td", { "data-label": "Presumptively Invalid Reason", textContent: r.label }),
          el("td", { "data-label": "Watch Phrases", textContent: r.keywords.slice(0, 5).join(", ") }),
          el("td", { "data-label": "Safeguard Guidance", textContent: r.guidance }),
        ]));
      });
      ccpContainer.replaceChildren(wrapTable(el("table", { className: "data-table" }, [
        el("thead", {}, el("tr", {}, [
          el("th", { textContent: "Citation" }),
          el("th", { textContent: "Presumptively Invalid Rationale" }),
          el("th", { textContent: "Example Watch Phrases" }),
          el("th", { textContent: "Compliance Guidance" }),
        ])),
        tbody,
      ])));
    }
    ccpInput.addEventListener("input", renderCcpLookup);

    /* ========== MODE 4: 34 READINESS RULES & LIVE TEXT AUDITOR (EXACT SRC/SCANNER/SCAN-TEXT.TS) ========== */
    var rulesFilter = document.getElementById("rules-cat-filter");
    var rulesCatalog = document.getElementById("rules-catalog-container");
    var rulesCount = document.getElementById("rules-count");
    var auditInput = document.getElementById("audit-text-input");
    var auditOutput = document.getElementById("audit-live-result");

    function renderRulesCatalog() {
      var cat = rulesFilter.value;
      var filtered = DATA.rules.filter(function (r) { return !cat || r.category === cat; });
      if (rulesCount) rulesCount.textContent = "(" + pluralCount(filtered.length, "rule") + " shown)";
      var tbody = el("tbody");
      filtered.forEach(function (r) {
        var pCls = r.severity === "critical" ? "pill-strike" : r.severity === "high" ? "pill-caution" : "pill-info";
        tbody.appendChild(el("tr", {}, [
          el("td", { "data-label": "Severity" }, el("span", { className: "pill " + pCls, textContent: r.severity.toUpperCase() })),
          el("td", { "data-label": "Rule" }, [
            el("strong", { textContent: r.title }),
            el("div", { style: "font-size:12px;color:var(--ink-secondary);", textContent: r.authority }),
          ]),
          el("td", { "data-label": "Why It Matters", textContent: r.explanation }),
          el("td", { "data-label": "How to Fix", textContent: r.remediation }),
        ]));
      });
      rulesCatalog.replaceChildren(wrapTable(el("table", { className: "data-table" }, [
        el("thead", {}, el("tr", {}, [
          el("th", { textContent: "Severity" }),
          el("th", { textContent: "Rule & Legal Authority" }),
          el("th", { textContent: "Risk Explanation" }),
          el("th", { textContent: "Remediation" }),
        ])),
        tbody,
      ])));
    }
    rulesFilter.addEventListener("change", renderRulesCatalog);

    function renderAuditEmptyState() {
      auditOutput.replaceChildren(
        el("div", { className: "empty-state" }, [
          el("div", { className: "empty-state-copy" }, [
            el("strong", { textContent: "Paste a draft memo, strike sheet, or questionnaire above" }),
            el("span", { textContent: "Or run the sample compliance draft to see how all 34 ethics, privilege, Batson/CCP § 231.7, and methodology rules work." }),
          ]),
          el("button", {
            className: "btn btn-primary btn-small",
            type: "button",
            textContent: "Load Sample Compliance Draft",
            onClick: function () { document.getElementById("btn-audit-demo").click(); },
          }),
        ])
      );
    }

    function runLive34RuleAudit() {
      if (!(auditInput.value || "").trim()) {
        renderAuditEmptyState();
        return;
      }
      var report = ENG.scanText(auditInput.value || "", "inline-draft.md");
      var nodes = [
        el("div", { className: "metric-row" }, [
          el("div", { className: "metric-cell" }, [
            el("div", { className: "metric-label", textContent: "Trial Ethics & Readiness Score" }),
            el("div", { className: "metric-value tabular", textContent: report.score + "/100 (" + report.grade + ")" }),
          ]),
          el("div", { className: "metric-cell" }, [
            el("div", { className: "metric-label", textContent: "Findings Detected" }),
            el("div", { className: "metric-value tabular", textContent: pluralCount(report.findings.length, "finding") }),
          ]),
        ]),
      ];

      if (!report.findings.length) {
        nodes.push(el("div", { className: "notice-box notice-keep", textContent: "PASS (100/100 A+) — Zero ethics, privilege, bias-compliance, or methodology issues detected." }));
      } else {
        var tbody = el("tbody");
        report.findings.forEach(function (f) {
          tbody.appendChild(el("tr", {}, [
            el("td", { "data-label": "Severity" }, el("span", { className: "pill " + (f.severity === "critical" ? "pill-strike" : "pill-caution"), textContent: f.severity.toUpperCase() })),
            el("td", { "data-label": "Line", className: "tabular", textContent: "Line " + f.line }),
            el("td", { "data-label": "Finding" }, [
              el("strong", { textContent: f.title }),
              el("div", { style: "font-size:12px;color:var(--ink-secondary);", textContent: f.excerpt }),
            ]),
            el("td", { "data-label": "Fix", textContent: f.remediation }),
          ]));
        });
        nodes.push(wrapTable(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Severity" }),
            el("th", { textContent: "Line" }),
            el("th", { textContent: "Finding & Excerpt" }),
            el("th", { textContent: "Recommended Fix" }),
          ])),
          tbody,
        ])));
      }
      auditOutput.replaceChildren.apply(auditOutput, nodes);
    }

    auditInput.addEventListener("input", function () {
      if (!(auditInput.value || "").trim()) renderAuditEmptyState();
    });
    document.getElementById("btn-audit-demo").addEventListener("click", function () {
      auditInput.value = DATA.demos.vettingNotes;
      runLive34RuleAudit();
      showToast("Audited sample compliance draft.", { tone: "success" });
    });
    document.getElementById("btn-audit-run").addEventListener("click", function () {
      if (!(auditInput.value || "").trim()) {
        showToast("Paste a draft first or load the sample compliance draft.", { tone: "warning" });
        auditInput.focus();
        return;
      }
      runLive34RuleAudit();
    });

    /* ========== QUICK JUMP COMMAND DIALOG (CTRL+K / CMD+K / /) ========== */
    var qjDialog = document.getElementById("quick-jump-dialog");
    var qjInput = document.getElementById("qj-input");
    var qjResults = document.getElementById("qj-results");
    var qjBtn = document.getElementById("btn-quick-jump");
    var overviewSearchBtn = document.getElementById("overview-open-search-btn");
    var qjCloseBtn = document.getElementById("qj-close");
    var qjItems = [];
    var qjMatches = [];
    var qjSelectedIdx = 0;

    function buildQuickJumpIndex() {
      var list = [
        { kind: "Tool", title: "Scrub Juror PII & Privilege Before AI", sub: "Workbench · ABA Formal Opinion 512", run: function () { openWorkbenchTool("redact", false); } },
        { kind: "Tool", title: "Mock Trial & Focus Group Analyzer", sub: "Workbench · Verdict splits, IQR & Cramér's V", run: function () { openWorkbenchTool("mock", false); } },
        { kind: "Tool", title: "Live Voir Dire Strike Grid & Next-In-Box", sub: "Workbench · Batson & CCP § 231.7 guard", run: function () { openWorkbenchTool("voirdire", false); } },
        { kind: "Tool", title: "SJQ & Oral Voir Dire Quality Check", sub: "Workbench · Leading items & reading level", run: function () { openWorkbenchTool("sjq", false); } },
        { kind: "Tool", title: "Privileged Work-Product Deliverable Builder", sub: "Workbench · 10 Word (.doc) templates", run: function () { openWorkbenchTool("scaffold", false); } },
        { kind: "Section", title: "2026 Ethics, Privilege & Jury Selection Authorities", sub: "ASTC, ABA 466/512/517, CCP § 231.7, GR 37", run: function () { switchMode("ethics"); scrollTopClean(); } },
        { kind: "Section", title: "34-Rule Readiness & Compliance Auditor", sub: "Paste any draft for instant 0-100 readiness audit", run: function () { switchMode("rules"); scrollTopClean(); } },
      ];
      DATA.templates.forEach(function (t) {
        list.push({
          kind: "Template",
          title: t.title,
          sub: "Work-Product Word (.doc) Draft",
          run: function () {
            scSelect.value = t.id;
            updateScaffoldView();
            openWorkbenchTool("scaffold", false);
          },
        });
      });
      DATA.guides.forEach(function (g) {
        list.push({
          kind: "Playbook",
          title: g.title,
          sub: formatCategory(g.category) + " · " + g.standards.slice(0, 2).join(", "),
          run: function () { openPlaybookById(g.id); },
        });
      });
      return list;
    }

    function renderQuickJumpList() {
      var q = (qjInput.value || "").trim().toLowerCase();
      qjMatches = qjItems.filter(function (it) {
        if (!q) return true;
        var hay = (it.title + " " + it.sub + " " + it.kind).toLowerCase();
        return q.split(/\\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
      }).slice(0, 18);

      if (qjSelectedIdx >= qjMatches.length) qjSelectedIdx = 0;

      if (!qjMatches.length) {
        qjResults.replaceChildren(el("div", { style: "padding:16px;color:var(--ink-secondary);font-size:13.5px;", textContent: "No matching tools, templates, or playbooks." }));
        return;
      }

      var activeNode = null;
      qjResults.replaceChildren.apply(qjResults, qjMatches.map(function (it, idx) {
        var isSel = idx === qjSelectedIdx;
        var row = el("button", {
          className: "qj-item",
          type: "button",
          role: "option",
          "aria-selected": isSel ? "true" : "false",
          onClick: function () {
            closeQuickJump();
            it.run();
          },
        }, [
          el("span", { className: "qj-item-text" }, [
            el("span", { className: "qj-item-title", textContent: it.title }),
            el("span", { className: "qj-item-sub", textContent: it.sub }),
          ]),
          el("span", { className: "pill pill-info", textContent: it.kind }),
        ]);
        if (isSel) activeNode = row;
        return row;
      }));
      if (activeNode && activeNode.scrollIntoView) {
        activeNode.scrollIntoView({ block: "nearest" });
      }
    }

    function openQuickJump(fromKeyboard) {
      if (!qjDialog) return;
      if (fromKeyboard) qjDialog.setAttribute("data-instant", "true");
      else qjDialog.removeAttribute("data-instant");
      qjInput.value = "";
      qjSelectedIdx = 0;
      renderQuickJumpList();
      if (typeof qjDialog.showModal === "function") qjDialog.showModal();
      else qjDialog.setAttribute("open", "true");
      qjInput.focus();
    }

    function closeQuickJump() {
      if (!qjDialog) return;
      if (typeof qjDialog.close === "function") qjDialog.close();
      else qjDialog.removeAttribute("open");
    }

    qjBtn.addEventListener("click", function () { openQuickJump(false); });
    if (overviewSearchBtn) overviewSearchBtn.addEventListener("click", function () { openQuickJump(false); });
    qjCloseBtn.addEventListener("click", closeQuickJump);
    qjDialog.addEventListener("click", function (e) {
      if (e.target === qjDialog) closeQuickJump();
    });
    qjInput.addEventListener("input", function () {
      qjSelectedIdx = 0;
      renderQuickJumpList();
    });
    qjInput.addEventListener("keydown", function (e) {
      if (!qjMatches.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        qjSelectedIdx = (qjSelectedIdx + 1) % qjMatches.length;
        renderQuickJumpList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        qjSelectedIdx = (qjSelectedIdx - 1 + qjMatches.length) % qjMatches.length;
        renderQuickJumpList();
      } else if (e.key === "Enter") {
        e.preventDefault();
        var chosen = qjMatches[qjSelectedIdx];
        if (chosen) {
          closeQuickJump();
          chosen.run();
        }
      }
    });

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (qjDialog.open) closeQuickJump();
        else openQuickJump(true);
      } else if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var tag = document.activeElement ? document.activeElement.tagName : "";
        if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT" && !qjDialog.open) {
          e.preventDefault();
          openQuickJump(true);
        }
      }
    });

    /* ========== INITIALIZE ALL VIEWS ========== */
    qjItems = buildQuickJumpIndex();
    initHeroDemos();
    renderZeroRedactMetrics();
    renderStrikeReasonGuard();
    renderMockEmptyState();
    renderVoirDireBoard();
    renderSjqEmptyState();
    updateScaffoldView();
    renderPlaybookList();
    if (DATA.guides[0]) renderPlaybookArticle(DATA.guides[0]);
    renderEthicsTab();
    renderCcpLookup();
    renderAuditEmptyState();
    renderRulesCatalog();

    /* Restore deep-linked hash mode if provided */
    try {
      var h = (window.location.hash || "").replace(/^#/, "");
      if (h.indexOf("workbench/") === 0) {
        switchMode("workbench", true);
        switchSubtab(h.slice("workbench/".length), true);
      } else if (h && modePanels[h]) {
        switchMode(h, true);
      }
    } catch (_) {}

    var heroStageNode = document.querySelector(".hero-anim-stage");
    if (heroStageNode) {
      heroStageNode.addEventListener("animationend", markOverviewIntroDone, { once: true });
    }
    window.requestAnimationFrame(function () { syncHeroSegClip(true); });
    window.setTimeout(markOverviewIntroDone, 500);
  })();`;
}
