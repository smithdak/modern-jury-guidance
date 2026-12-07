export function renderDocsClientScript(): string {
  return `  (function () {
    "use strict";

    var DATA = window.__MJG_DOCS_DATA__;
    var ENG = window.__MJG_ENGINES__;
    if (!DATA || !ENG) return;

    /* ========== SAFE ZERO-INNERHTML DOM HELPERS ========== */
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

    function showToast(msg) {
      var t = document.getElementById("toast");
      t.textContent = msg;
      t.classList.add("show");
      window.clearTimeout(t._timer);
      t._timer = window.setTimeout(function () { t.classList.remove("show"); }, 2200);
    }

    function copyText(text, label) {
      if (!text) { showToast("Nothing to copy yet."); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast(label || "Copied to clipboard.");
        }, function () { fallbackCopy(text, label); });
      } else {
        fallbackCopy(text, label);
      }
    }

    function fallbackCopy(text, label) {
      var ta = el("textarea", { style: "position:fixed;opacity:0;" });
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); showToast(label || "Copied to clipboard."); } catch (_) {}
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

    /* ========== THEME TOGGLE ========== */
    var themeBtn = document.getElementById("theme-toggle");
    var themeLabel = document.getElementById("theme-label");
    themeBtn.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || "light";
      var next = cur === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      themeLabel.textContent = next === "light" ? "Dark" : "Light";
    });

    /* ========== MODE & SUBTAB NAVIGATION ========== */
    var modeTabs = document.querySelectorAll(".nav-tab");
    var modePanels = {
      workbench: document.getElementById("mode-workbench"),
      playbooks: document.getElementById("mode-playbooks"),
      ethics: document.getElementById("mode-ethics"),
      rules: document.getElementById("mode-rules"),
    };

    function switchMode(mode) {
      for (var i = 0; i < modeTabs.length; i += 1) {
        var b = modeTabs[i];
        b.setAttribute("aria-selected", b.getAttribute("data-mode") === mode ? "true" : "false");
      }
      for (var k in modePanels) {
        modePanels[k].classList.toggle("panel-hidden", k !== mode);
      }
    }

    for (var i = 0; i < modeTabs.length; i += 1) {
      modeTabs[i].addEventListener("click", function () {
        switchMode(this.getAttribute("data-mode"));
      });
    }

    var subtabBtns = document.querySelectorAll(".subtab-btn");
    var subtabPanels = {
      redact: document.getElementById("subtab-redact"),
      mock: document.getElementById("subtab-mock"),
      voirdire: document.getElementById("subtab-voirdire"),
      sjq: document.getElementById("subtab-sjq"),
      scaffold: document.getElementById("subtab-scaffold"),
    };

    function switchSubtab(key) {
      for (var j = 0; j < subtabBtns.length; j += 1) {
        var b = subtabBtns[j];
        b.setAttribute("aria-selected", b.getAttribute("data-subtab") === key ? "true" : "false");
      }
      for (var k in subtabPanels) {
        subtabPanels[k].classList.toggle("panel-hidden", k !== key);
      }
    }

    for (var j = 0; j < subtabBtns.length; j += 1) {
      subtabBtns[j].addEventListener("click", function () {
        switchSubtab(this.getAttribute("data-subtab"));
      });
    }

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

    /* ========== ENGINE 1: SCRUB BEFORE AI (EXACT SRC/ENGINES/REDACT.TS) ========== */
    var redactInput = document.getElementById("redact-input");
    var redactOutput = document.getElementById("redact-output");
    var redactMetrics = document.getElementById("redact-metrics");

    function renderRedact() {
      var res = ENG.redactForAi(redactInput.value || "");
      redactOutput.value = res.scrubbedText;
      var items = [
        ["Total Scrubbed", res.totalRedactions],
        ["Juror Names", res.counts.jurorNames],
        ["SSNs / DOBs", res.counts.ssns + res.counts.dobs],
        ["Addresses & Paths", res.counts.addresses],
        ["Phones & Emails", res.counts.phones + res.counts.emails],
        ["Handles & Dockets", res.counts.socialHandles + res.counts.dockets],
      ];
      redactMetrics.replaceChildren.apply(redactMetrics, items.map(function (pair) {
        return el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: pair[0] }),
          el("div", { className: "metric-value tabular", textContent: String(pair[1]) }),
        ]);
      }));
    }

    document.getElementById("btn-redact-demo").addEventListener("click", function () {
      redactInput.value = DATA.demos.vettingNotes;
      renderRedact();
      showToast("Loaded synthetic example and scrubbed PII offline.");
    });
    document.getElementById("btn-redact-run").addEventListener("click", function () {
      renderRedact();
      showToast("Scrubbed locally — ready for AI assistant.");
    });
    document.getElementById("btn-redact-copy").addEventListener("click", function () {
      copyText(redactOutput.value, "Copied ABA 512 scrubbed text for AI.");
    });
    document.getElementById("btn-redact-clear").addEventListener("click", function () {
      redactInput.value = "";
      redactOutput.value = "";
      redactMetrics.replaceChildren();
    });
    bindDropZone("redact-drop", "redact-file-input", function (txt, name) {
      redactInput.value = txt;
      renderRedact();
      showToast("Scrubbed " + name + " offline in local RAM.");
    });

    /* ========== ENGINE 2: MOCK TRIAL ANALYZER (EXACT SRC/ENGINES/MOCK-ANALYZE.TS) ========== */
    var mockResultsEl = document.getElementById("mock-results");
    var BLANK_MOCK_CSV = "juror_id,panel,verdict,damages,corporate_skepticism,regulatory_trust,lawsuit_attitude,theme_citation,key_quote\\nMJ-01,Panel-A,Plaintiff,1500000,High,Low,Pro-Accountability,Timeline Gap,\\"Replace with coded participant quote\\"\\nMJ-02,Panel-A,Defense,0,Low,High,Lawsuit-Skeptical,Regulatory Approval,\\"Replace with coded participant quote\\"\\n";

    function effectPillClass(label) {
      if (label === "Strong") return "pill-keep";
      if (label === "Moderate") return "pill-caution";
      return "pill-info";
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
        ? " of " + decidedCount + " decided (" + res.undecidedCount + " undecided)"
        : " of " + res.totalJurors + " mock jurors";

      var nodes = [];
      nodes.push(el("div", { className: "notice-box " + (res.smallNCaution ? "notice-caution" : "notice-info"), textContent: res.smallNBanner }));

      var cd = res.conditionalDamages;
      nodes.push(el("div", { className: "metric-row" }, [
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Plaintiff Verdict Split" }),
          el("div", { className: "metric-value tabular", textContent: res.plaintiffPct + "%" }),
          el("div", { className: "metric-note tabular", textContent: res.plaintiffCount + splitDenomLabel }),
        ]),
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Defense Verdict Split" }),
          el("div", { className: "metric-value tabular", textContent: res.defensePct + "%" }),
          el("div", { className: "metric-note tabular", textContent: res.defenseCount + splitDenomLabel }),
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
            el("td", { "data-label": "Sample", className: "tabular", textContent: "N = " + p.total }),
            el("td", { "data-label": "Plaintiff / Defense", className: "tabular", textContent: p.plaintiff + " Plaintiff (" + p.plaintiffPct + "%) · " + p.defense + " Defense" }),
            el("td", { "data-label": "Median Plaintiff Award", className: "tabular", textContent: fmt(p.medianPlaintiffDamages) }),
          ]));
        });
        nodes.push(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Deliberation Panel" }),
            el("th", { textContent: "Jurors" }),
            el("th", { textContent: "Verdict Split" }),
            el("th", { textContent: "Median Plaintiff Award" }),
          ])),
          pBody,
        ]));
      }

      if (res.predictors.length > 0) {
        nodes.push(el("h3", { textContent: "Attitudinal Predictor Cross-Tabs (Non-Discriminatory Voir Dire Screening)" }));
        var tbody = el("tbody");
        res.predictors.forEach(function (pr) {
          var detail = pr.rows.map(function (r) {
            return r.value + ": " + r.plaintiffPct + "% Plaintiff (" + r.plaintiffCount + "/" + r.total + ")";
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
        nodes.push(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Attitudinal Predictor" }),
            el("th", { textContent: "Effect Size & Significance" }),
            el("th", { textContent: "Subgroup Verdict Split" }),
            el("th", { textContent: "Voir Dire Takeaway" }),
          ])),
          tbody,
        ]));
      }

      if (res.riskClusters.length > 0) {
        nodes.push(el("h3", { textContent: "Attitudinal Juror Risk Clusters" }));
        var cBody = el("tbody");
        res.riskClusters.forEach(function (c) {
          cBody.appendChild(el("tr", {}, [
            el("td", { "data-label": "Cluster", textContent: c.cluster }),
            el("td", { "data-label": "Jurors", className: "tabular", textContent: String(c.jurorCount) }),
            el("td", { "data-label": "Split Summary", className: "tabular", textContent: c.summary }),
          ]));
        });
        nodes.push(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Diagnostic Cluster" }),
            el("th", { textContent: "Jurors" }),
            el("th", { textContent: "Verdict Pattern" }),
          ])),
          cBody,
        ]));
      }

      if (res.themeCounts.length > 0) {
        nodes.push(el("h3", { textContent: "Most Cited Case Themes" }));
        var tBody = el("tbody");
        res.themeCounts.slice(0, 6).forEach(function (t) {
          tBody.appendChild(el("tr", {}, [
            el("td", { "data-label": "Case Theme", textContent: t.theme }),
            el("td", { "data-label": "Citations", className: "tabular", textContent: t.count + " / " + res.totalJurors + " (" + t.pct + "%)" }),
          ]));
        });
        nodes.push(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Theme Cited in Deliberations" }),
            el("th", { textContent: "Share of Mock Jurors" }),
          ])),
          tBody,
        ]));
      }

      nodes.push(el("div", { className: "well", style: "margin-top:16px;" }, [
        el("div", { className: "toolbar", style: "justify-content:space-between;margin-bottom:8px;" }, [
          el("strong", { textContent: "Lead Consultant & Trial Team Research Brief" }),
          el("button", { className: "btn btn-primary btn-small", type: "button", textContent: "Copy Research Brief", onClick: function () { copyText(res.researchBrief, "Copied Research Brief."); } }),
        ]),
        el("pre", { className: "mono", style: "white-space:pre-wrap;margin:0;font-size:12.5px;", textContent: res.researchBrief }),
      ]));

      mockResultsEl.replaceChildren.apply(mockResultsEl, nodes);
    }

    document.getElementById("btn-mock-demo").addEventListener("click", function () {
      renderMockAnalysis(DATA.demos.mockCsv);
      showToast("Analyzed 36-juror synthetic mock trial.");
    });
    document.getElementById("btn-mock-template").addEventListener("click", function () {
      downloadFile("blank-mock-trial-template.csv", BLANK_MOCK_CSV, "text/csv;charset=utf-8");
      showToast("Downloaded blank Excel CSV template.");
    });
    bindDropZone("mock-drop", "mock-file-input", function (txt, name) {
      renderMockAnalysis(txt);
      showToast("Analyzed " + name + " offline.");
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
        vdCheckResult.replaceChildren(el("div", { className: "notice-box notice-keep", textContent: "PASS — Record-anchored neutral rationale passes Batson, CA CCP § 231.7, WA GR 37, and ABA 517 screening. Confirm comparative parity with seated jurors." }));
      } else if (res.riskLevel === "caution") {
        vdCheckResult.replaceChildren(el("div", { className: "notice-box notice-caution", textContent: "REVIEW — " + res.flags[0].message + " " + res.flags[0].remediation }));
      } else {
        vdCheckResult.replaceChildren(el("div", { className: "notice-box notice-strike" }, [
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
        vdBoardOutput.replaceChildren(el("div", { className: "notice-box notice-info", textContent: "Load the 42-Juror Synthetic Venire or upload a court venire CSV to activate the live courtroom seating grid." }));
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
        if (state.plaintiffOverLimit) sides.push("Plaintiff (" + state.plaintiffPeremptoriesUsed + "/" + state.plaintiffPeremptoriesMax + ")");
        if (state.defenseOverLimit) sides.push("Defense (" + state.defensePeremptoriesUsed + "/" + state.defensePeremptoriesMax + ")");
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
            textContent: "Seat " + al.seat + " (" + al.status + "): " + (first ? first.message + " [" + first.authority + "]" : "Needs neutral record"),
          });
        });
        alertBannerHost.replaceChildren(el("div", { className: "notice-box notice-strike" }, [
          el("strong", { textContent: "Batson / CA CCP § 231.7 / WA GR 37 / ABA 517 Compliance Alerts (" + currentState.complianceAlerts.length + "):" }),
          el("ul", { style: "margin:6px 0 0;padding-left:18px;" }, items),
        ]));
      }
      renderComplianceAlertBanner(state);
      out.push(alertBannerHost);

      out.push(el("div", { className: "metric-row" }, [
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Next Juror Entering Box" }),
          el("div", { className: "metric-value tabular", textContent: nextInBox ? ("Seat " + nextInBox.seat) : "None" }),
          el("div", { className: "metric-note", textContent: nextInBox ? (nextInBox.occupation + " · Risk " + nextInBox.sjqRiskScore + "/5") : "Panel exhausted" }),
        ]),
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Plaintiff Strikes Left" }),
          el("div", { className: "metric-value tabular", textContent: state.plaintiffPeremptoriesRemaining + " / " + state.plaintiffPeremptoriesMax }),
          el("div", { className: "metric-note tabular", textContent: state.plaintiffPeremptoriesUsed + " exercised" }),
        ]),
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Defense Strikes Left" }),
          el("div", { className: "metric-value tabular", textContent: state.defensePeremptoriesRemaining + " / " + state.defensePeremptoriesMax }),
          el("div", { className: "metric-note tabular", textContent: state.defensePeremptoriesUsed + " exercised" }),
        ]),
        el("div", { className: "metric-cell" }, [
          el("div", { className: "metric-label", textContent: "Cause Excusals Logged" }),
          el("div", { className: "metric-value tabular", textContent: String(state.causeExcusals) }),
          el("div", { className: "metric-note tabular", textContent: (state.activeBox.length + state.nextInBoxQueue.length) + " jurors still eligible" }),
        ]),
      ]));

      out.push(el("div", { className: "toolbar", style: "margin-bottom:14px;" }, [
        el("button", {
          className: "btn btn-small",
          type: "button",
          textContent: "Copy Strike Grid Summary for Counsel",
          onClick: function () {
            var latest = ENG.computeVoirDireBoard(vdJurors, {
              boxSize: parseIntOr("vd-box-size", 12, 1),
              alternateCount: parseIntOr("vd-alternates", 2, 0),
              plaintiffPeremptoriesMax: parseIntOr("vd-p-strikes", 4, 0),
              defensePeremptoriesMax: parseIntOr("vd-d-strikes", 4, 0),
            });
            copyText(ENG.formatVoirDireSummary(latest), "Copied Live Voir Dire Strike Grid summary.");
          },
        }),
      ]));

      function findMutableJuror(seatNum) {
        return vdJurors.find(function (x) { return x.seat === seatNum; });
      }

      function makeSeatTile(j, roleLabel) {
        var riskPillClass = j.sjqRiskScore >= 4 ? "pill-strike" : j.sjqRiskScore === 3 ? "pill-caution" : "pill-keep";
        return el("div", { className: "seat-tile" }, [
          el("div", { className: "seat-tile-head" }, [
            el("span", { className: "seat-num", textContent: "Seat " + String(j.seat).padStart(2, "0") + " · " + roleLabel }),
            el("span", { className: "pill " + riskPillClass, textContent: "Risk " + j.sjqRiskScore + "/5" }),
          ]),
          el("div", { style: "font-weight:600;font-size:13.5px;", textContent: j.occupation }),
          el("div", { style: "font-size:12.5px;color:var(--ink-secondary);", textContent: j.attitudinalSummary }),
          j.verbatimQuote ? el("div", { style: "font-size:12px;font-style:italic;", textContent: '"' + j.verbatimQuote + '"' }) : null,
          el("div", { className: "seat-actions" }, [
            el("button", { className: "btn btn-small", type: "button", textContent: "Cause", onClick: function () { var m = findMutableJuror(j.seat); if (m) { m.status = "cause"; renderVoirDireBoard(); } } }),
            el("button", { className: "btn btn-small", type: "button", textContent: "P-Strike", onClick: function () { var m = findMutableJuror(j.seat); if (m) { m.status = "plaintiff-strike"; renderVoirDireBoard(); } } }),
            el("button", { className: "btn btn-small", type: "button", textContent: "D-Strike", onClick: function () { var m = findMutableJuror(j.seat); if (m) { m.status = "defense-strike"; renderVoirDireBoard(); } } }),
          ]),
        ]);
      }

      out.push(el("h3", { textContent: "Active Jury Box (" + state.activeBox.length + " Seated)" }));
      out.push(el("div", { className: "seat-grid" }, state.activeBox.map(function (j, idx) { return makeSeatTile(j, "Box #" + (idx + 1)); })));

      if (state.alternates.length) {
        out.push(el("h3", { textContent: "Projected Alternates (" + state.alternates.length + ")" }));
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
        out.push(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Incoming Order" }),
            el("th", { textContent: "Seat" }),
            el("th", { textContent: "Occupation" }),
            el("th", { textContent: "Risk" }),
            el("th", { textContent: "Attitudinal Summary" }),
          ])),
          qBody,
        ]));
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
            el("td", { "data-label": "Action", textContent: j.status }),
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
        out.push(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Seat" }),
            el("th", { textContent: "Action" }),
            el("th", { textContent: "Recorded Strike / Cause Rationale" }),
            el("th", { textContent: "Compliance" }),
            el("th", { textContent: "Control" }),
          ])),
          rBody,
        ]));
      }

      vdBoardOutput.replaceChildren.apply(vdBoardOutput, out);
    }

    ["vd-box-size", "vd-alternates", "vd-p-strikes", "vd-d-strikes"].forEach(function (id) {
      document.getElementById(id).addEventListener("change", renderVoirDireBoard);
    });
    document.getElementById("btn-vd-demo").addEventListener("click", function () {
      loadVenireFromCsv(DATA.demos.venireCsv);
      showToast("Loaded 42-juror synthetic venire into strike grid.");
    });
    document.getElementById("btn-vd-template").addEventListener("click", function () {
      downloadFile("blank-venire-panel-template.csv", BLANK_VENIRE_CSV, "text/csv;charset=utf-8");
      showToast("Downloaded blank venire CSV template.");
    });
    bindDropZone("vd-drop", "vd-file-input", function (txt, name) {
      loadVenireFromCsv(txt);
      showToast("Loaded " + name + " into live strike grid.");
    });

    /* ========== ENGINE 4: SJQ & SURVEY LINTER (EXACT SRC/ENGINES/SJQ-AUDIT.TS) ========== */
    var sjqInput = document.getElementById("sjq-input");
    var sjqResultsEl = document.getElementById("sjq-results");

    var SJQ_CAT_LABELS = {
      leading: "Leading / Loaded",
      "double-barreled": "Double-Barreled",
      "privacy-trap": "Judicial Privacy Trap",
      "missing-cause-probe": "Missing Cause Probe",
      readability: "Reading Complexity",
    };

    function runSjqAudit() {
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
            el("div", { className: "metric-note tabular", textContent: res.questionCount + " questions detected" }),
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
        out.push(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Flagged Issue" }),
            el("th", { textContent: "Line" }),
            el("th", { textContent: "Excerpt & Diagnostic" }),
            el("th", { textContent: "Plain-English Fix" }),
          ])),
          tbody,
        ]));
      }
      sjqResultsEl.replaceChildren.apply(sjqResultsEl, out);
    }

    document.getElementById("btn-sjq-demo").addEventListener("click", function () {
      sjqInput.value = DATA.demos.draftSjq;
      runSjqAudit();
      showToast("Audited synthetic draft SJQ.");
    });
    document.getElementById("btn-sjq-run").addEventListener("click", runSjqAudit);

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
          nodes.push(el("table", { className: "data-table" }, [
            el("thead", {}, theadRow),
            tableBody,
          ]));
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
      copyText(buildRenderedMarkdown().md, "Copied privilege-stamped draft for AI.");
    });
    document.getElementById("btn-scaffold-doc").addEventListener("click", function () {
      var r = buildRenderedMarkdown();
      var doc = ENG.renderWordDocHtml(r.tpl.title, r.md);
      downloadFile(r.tpl.id + ".doc", doc, "application/msword;charset=utf-8");
      showToast("Downloaded Word-ready draft (" + r.tpl.id + ".doc).");
    });

    /* ========== MODE 2: 50 PLAYBOOKS ========== */
    var pbSearch = document.getElementById("pb-search");
    var pbCat = document.getElementById("pb-category");
    var pbPhase = document.getElementById("pb-phase");
    var pbList = document.getElementById("pb-list");
    var pbArticle = document.getElementById("pb-article");
    var pbToc = document.getElementById("pb-toc");
    var activeGuideId = DATA.guides[0] ? DATA.guides[0].id : "";

    var uniqueCats = [];
    DATA.guides.forEach(function (g) { if (uniqueCats.indexOf(g.category) === -1) uniqueCats.push(g.category); });
    uniqueCats.sort().forEach(function (c) {
      pbCat.appendChild(el("option", { value: c, textContent: c.replace(/-/g, " ") }));
    });

    function openPlaybookById(id) {
      var found = DATA.guides.find(function (g) { return g.id === id; });
      if (!found) return;
      activeGuideId = found.id;
      switchMode("playbooks");
      renderPlaybookList();
      renderPlaybookArticle(found);
      window.scrollTo({ top: 0 });
    }

    function renderPlaybookArticle(guide) {
      var meta = el("div", { className: "toolbar", style: "margin-bottom:12px;" }, [
        el("span", { className: "pill pill-info", textContent: guide.category.replace(/-/g, " ") }),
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
          }));
        }
      });
      pbToc.replaceChildren.apply(pbToc, tocItems);
    }

    function renderPlaybookList() {
      var q = (pbSearch.value || "").trim().toLowerCase();
      var cat = pbCat.value;
      var phase = pbPhase.value;
      var filtered = DATA.guides.filter(function (g) {
        if (cat && g.category !== cat) return false;
        if (phase && g.casePhases.indexOf(phase) === -1) return false;
        if (q) {
          var hay = (g.title + " " + g.description + " " + g.standards.join(" ") + " " + g.body).toLowerCase();
          return q.split(/\\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
        }
        return true;
      });
      if (!filtered.length) {
        pbList.replaceChildren(el("div", { style: "padding:14px;color:var(--ink-secondary);", textContent: "No matching playbooks. Try clearing a filter." }));
        return;
      }
      pbList.replaceChildren.apply(pbList, filtered.map(function (g) {
        return el("button", {
          className: "playbook-item",
          type: "button",
          "aria-current": g.id === activeGuideId ? "true" : "false",
          onClick: function () { activeGuideId = g.id; renderPlaybookList(); renderPlaybookArticle(g); },
        }, [
          el("strong", { style: "font-size:13.5px;", textContent: g.title }),
          el("span", { style: "font-size:12px;color:var(--ink-secondary);", textContent: g.category.replace(/-/g, " ") }),
        ]);
      }));
    }

    pbSearch.addEventListener("input", renderPlaybookList);
    pbCat.addEventListener("change", renderPlaybookList);
    pbPhase.addEventListener("change", renderPlaybookList);
    document.getElementById("btn-guide-copy").addEventListener("click", function () {
      var g = DATA.guides.find(function (x) { return x.id === activeGuideId; });
      if (g) copyText(g.rawContent, "Copied playbook for AI.");
    });
    document.getElementById("btn-guide-print").addEventListener("click", function () { window.print(); });

    /* ========== MODE 3: ETHICS & STATUTES ========== */
    var authContainer = document.getElementById("ethics-authorities-container");
    var ccpContainer = document.getElementById("ccp-lookup-container");
    var ccpInput = document.getElementById("ccp-lookup-input");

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
      authContainer.replaceChildren(el("table", { className: "data-table" }, [
        el("thead", {}, el("tr", {}, [
          el("th", { textContent: "Authority & Jurisdiction" }),
          el("th", { textContent: "Core Standard & Playbooks" }),
          el("th", { textContent: "Associate Consultant Obligations" }),
        ])),
        tbody,
      ]));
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
      var tbody = el("tbody");
      filtered.forEach(function (r) {
        tbody.appendChild(el("tr", {}, [
          el("td", { "data-label": "Statute", className: "mono", textContent: r.statuteCitation }),
          el("td", { "data-label": "Presumptively Invalid Reason", textContent: r.label }),
          el("td", { "data-label": "Watch Phrases", textContent: r.keywords.slice(0, 5).join(", ") }),
          el("td", { "data-label": "Safeguard Guidance", textContent: r.guidance }),
        ]));
      });
      ccpContainer.replaceChildren(el("table", { className: "data-table" }, [
        el("thead", {}, el("tr", {}, [
          el("th", { textContent: "Citation" }),
          el("th", { textContent: "Presumptively Invalid Rationale" }),
          el("th", { textContent: "Example Watch Phrases" }),
          el("th", { textContent: "Compliance Guidance" }),
        ])),
        tbody,
      ]));
    }
    ccpInput.addEventListener("input", renderCcpLookup);

    /* ========== MODE 4: 34 READINESS RULES & LIVE TEXT AUDITOR (EXACT SRC/SCANNER/SCAN-TEXT.TS) ========== */
    var rulesFilter = document.getElementById("rules-cat-filter");
    var rulesCatalog = document.getElementById("rules-catalog-container");
    var auditInput = document.getElementById("audit-text-input");
    var auditOutput = document.getElementById("audit-live-result");

    function renderRulesCatalog() {
      var cat = rulesFilter.value;
      var filtered = DATA.rules.filter(function (r) { return !cat || r.category === cat; });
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
      rulesCatalog.replaceChildren(el("table", { className: "data-table" }, [
        el("thead", {}, el("tr", {}, [
          el("th", { textContent: "Severity" }),
          el("th", { textContent: "Rule & Legal Authority" }),
          el("th", { textContent: "Risk Explanation" }),
          el("th", { textContent: "Remediation" }),
        ])),
        tbody,
      ]));
    }
    rulesFilter.addEventListener("change", renderRulesCatalog);

    function runLive34RuleAudit() {
      var report = ENG.scanText(auditInput.value || "", "inline-draft.md");
      var nodes = [
        el("div", { className: "metric-row" }, [
          el("div", { className: "metric-cell" }, [
            el("div", { className: "metric-label", textContent: "Trial Ethics & Readiness Score" }),
            el("div", { className: "metric-value tabular", textContent: report.score + "/100 (" + report.grade + ")" }),
          ]),
          el("div", { className: "metric-cell" }, [
            el("div", { className: "metric-label", textContent: "Findings Detected" }),
            el("div", { className: "metric-value tabular", textContent: String(report.findings.length) }),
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
        nodes.push(el("table", { className: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { textContent: "Severity" }),
            el("th", { textContent: "Line" }),
            el("th", { textContent: "Finding & Excerpt" }),
            el("th", { textContent: "Recommended Fix" }),
          ])),
          tbody,
        ]));
      }
      auditOutput.replaceChildren.apply(auditOutput, nodes);
    }

    document.getElementById("btn-audit-demo").addEventListener("click", function () {
      auditInput.value = DATA.demos.vettingNotes;
      runLive34RuleAudit();
      showToast("Audited synthetic compliance fixture.");
    });
    document.getElementById("btn-audit-run").addEventListener("click", runLive34RuleAudit);

    /* ========== INITIALIZE ALL VIEWS ========== */
    renderStrikeReasonGuard();
    renderVoirDireBoard();
    updateScaffoldView();
    renderPlaybookList();
    if (DATA.guides[0]) renderPlaybookArticle(DATA.guides[0]);
    renderEthicsTab();
    renderCcpLookup();
    renderRulesCatalog();
  })();`;
}
