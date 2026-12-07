# Changelog

All notable changes to **Modern Jury Guidance** will be documented in this file following [Semantic Versioning](https://semver.org/).

## [1.0.0] — 2026-04-01

### Added
- **50 Authoritative Playbooks** across 11 categories (including 28 operational lifecycle playbooks with 4 mandatory Associate/Lead/Ethics/Deliverables H3 subsections and build-validated `{{ GUIDE_REF(...) }}` cross-references).
- **4 Structured 2026 Datasets (`standards-data/`):** ASTC/ABA 466/512/517/FRCP 26/Kovel/CA CCP § 231.7 (civil expansion Jan 1, 2026)/WA GR 37/Arizona authorities, CCP § 231.7 presumptively invalid strike taxonomy, vetted SJQ question-bank modules, and small-N statistical thresholds.
- **10 Pre-Stamped Privileged Work-Product Templates (`templates/`):** Ready-to-use Markdown and Word `.doc` drafts pre-stamped `PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT`.
- **34-Rule Deterministic Ethics, Privilege, Bias-Compliance & Methodology Scanner (`ethics-scan`):** `keepWhen` + `dropWhen` guard architecture emitting `0–100` (`A+`–`F`) scores in Browser, Text, JSON, Markdown, and SARIF 2.1.0, plus reusable `action.yml`.
- **5 Zero-Code Automation Engines (Browser Workbench & CLI Parity):** `redact`, `mock-analyze` (pure-TS chi-square, Cramér's V, Mean/Median/IQR/10%-Trimmed Mean, outlier alerts), `voir-dire-board` (Next-In-Box math + live Batson/CCP § 231.7/GR 37/ABA 517 guard), `sjq-audit`, and `scaffold`.
- **100% Offline Zero-Code Courthouse Workbench (`docs/index.html` + `data.json` + `data.js`):** Works identically on GitHub Pages (`https://`) and double-clicked offline (`file://`) with zero CDNs, zero external fonts, zero `innerHTML`, and 0px mobile/desktop overflow.
- **Deterministic Offline Hybrid Search (`src/rag/`):** Okapi BM25 (`k1=1.5`, `b=0.75`) + sublinear TF-IDF cosine + RRF (`k=60`) serialized to deterministic `.json.gz` (`OS byte = 3`), with `.mjgrc` policy banners and `> 9.5 KB` temp-file spill.
- **10-Ecosystem AI Agent Packaging:** 6 generated skill packs synchronized across 12 manifests plus `install --all --agent all` CLI installer.
- **14-Task Offline Eval Calibration & `node:test` Suite:** Verified `0%` unguided vs. `100%` golden calibration, `100%` RAG recall, zero dependencies, and `100/100 (A+)` self-scan.
