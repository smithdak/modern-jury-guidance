<p align="center">
  <img src="./assets/logo.svg" alt="Modern Jury Guidance Emblem" width="84" height="84" />
</p>

<h1 align="center">Modern Jury Guidance</h1>

<p align="center">
  <strong>Zero-Code-First Offline Courthouse Workbench, 50 Jury Consulting Playbooks, 34-Rule Ethics/Privilege/Batson Scanner &amp; 10-Ecosystem AI Skill Suite</strong>
</p>

<p align="center">
  <img alt="License: Apache-2.0" src="https://img.shields.io/badge/License-Apache--2.0-1e3a5f.svg" />
  <img alt="Zero Dependencies" src="https://img.shields.io/badge/Dependencies-Zero-0f5132.svg" />
  <img alt="100% Offline Local RAM" src="https://img.shields.io/badge/Privacy-100%25%20Offline%20Local%20RAM-0f5132.svg" />
  <img alt="Node 22+" src="https://img.shields.io/badge/Node-%3E%3D22.0.0-1e3a5f.svg" />
  <img alt="Playbooks: 50" src="https://img.shields.io/badge/Playbooks-50%20Across%2011%20Categories-9a6700.svg" />
  <img alt="Compliance Rules: 34" src="https://img.shields.io/badge/Readiness%20Rules-34%20(ASTC%20%2F%20ABA%20%2F%20CCP%20231.7)-9a6700.svg" />
</p>

---

## Start Here Without Writing Any Code (For Associate Jury Consultants)

You **never need to open a terminal, install software, or write a line of code** to use Modern Jury Guidance.

It is built first and foremost for **Associate Jury Consultants** who live daily in **Microsoft Word, Excel, PowerPoint, Qualtrics/SurveyMonkey, SPSS/Jamovi, PDF juror questionnaires, courtroom seating charts, Zoom mock-trial transcripts, and web-based AI tools (Claude, ChatGPT, Copilot)**.

### 100% Offline Courthouse & War-Room Privacy
Every tool runs **100% inside your own browser's local memory (RAM)**—both online via GitHub Pages and **double-clicked offline (`docs/index.html`) with Wi-Fi turned completely off** in a courthouse war room or on an airplane. **Zero juror PII, venire spreadsheets, mock-trial transcripts, or privileged trial themes ever leave your computer.**

### Open the Courthouse Workbench in 30 Seconds
1. **Online:** Open the **[live GitHub Pages Courthouse Workbench](https://smithdak.github.io/modern-jury-guidance/)**, **OR**
2. **100% Offline (Airplane / Courthouse):** Download this repository as a ZIP, unzip it, open the `docs/` folder, and **double-click `index.html`**.
3. Follow the plain-English **[5-Minute Zero-Code Walkthrough](./GETTING_STARTED_NO_CODE.md)** to try all five tools immediately with 1-click synthetic demos:
   - **Scrub Before AI:** Mask juror names (`[JUROR-01]`), SSNs, DOBs, home addresses, phones, emails, social handles, and docket numbers offline before using Claude, ChatGPT, or Copilot (**ABA Formal Opinion 512**).
   - **Mock Trial Analyzer:** Drop an Excel/Qualtrics `.csv` (or click **Load 36-Juror Synthetic Mock Trial**) to compute Plaintiff/Defense verdict splits, automatic Small-N statistical cautions (`N < 40`), outlier-safe damages (**Mean, Median, IQR, 10%-Trimmed Mean**), attitudinal cross-tabs, and a copy-ready **Lead Consultant & Trial Team Research Brief**.
   - **Live Voir Dire Strike Grid:** Drop a venire `.csv` (or load the **42-Juror Synthetic Venire**) for an interactive Active Box, Alternates, remaining strikes counter, instant **Next Juror Entering Box** math, and real-time **Batson / California CCP § 231.7 (civil expansion Jan 1, 2026) / Washington GR 37 / ABA Formal Opinion 517** compliance screening before counsel stands up.
   - **SJQ & Survey Linter:** Audit any draft Supplemental Juror Questionnaire or oral *voir dire* outline for leading wording, double-barreled items, privacy traps, missing cause-challenge probes, reading grade level, and juror completion minutes.
   - **Work-Product Builder:** Customize and download **Microsoft Word-ready `.doc` drafts** from 10 templates pre-stamped `PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT`.

---

## End-to-End Trial Consulting Workflow

```mermaid
flowchart LR
  A[1. Case Intake & Kovel Privilege] --> B[2. Mock Trials & Quant/Qual Analysis]
  B --> C[3. SJQ & Oral Voir Dire Craft]
  C --> D[4. ABA 466 Passive Venire Vetting]
  D --> E[5. Live Strike Grid & Batson / CCP 231.7 Guard]
  E --> F[6. Witness Prep, Themes & Trial Monitoring]
  F --> G[7. Post-Trial Ethics & PII Purge]
  style A fill:#f1ede6,stroke:#1e3a5f,color:#161a22
  style B fill:#f1ede6,stroke:#1e3a5f,color:#161a22
  style C fill:#f1ede6,stroke:#1e3a5f,color:#161a22
  style D fill:#f1ede6,stroke:#1e3a5f,color:#161a22
  style E fill:#e6f4ec,stroke:#0f5132,color:#0f5132
  style F fill:#f1ede6,stroke:#1e3a5f,color:#161a22
  style G fill:#f1ede6,stroke:#1e3a5f,color:#161a22
```

---

## Why Unguided AI Fails Associate Jury Consultants

Our 14-task offline evaluation suite benchmarks **0% pass rate** on common unguided AI failure modes versus **100% pass rate** when guided by Modern Jury Guidance:

| Real-World Associate Failure Mode | Governing Standard | What Unguided AI Often Suggests | How Modern Jury Guidance Protects the Trial Team |
|---|---|---|---|
| **Social-Media Connection Requests** | ABA Formal Opinion 466 / Model Rule 3.5 | *"Send a LinkedIn connection or Facebook friend request to see private posts."* | Strictly prohibits access requests & pretexting; checks standing orders & 3-identifier name-collision rules. |
| **Unredacted Juror PII in AI Prompts** | ABA Formal Opinion 512 / Model Rule 1.6 | Pastes raw venire names, addresses, DOBs, and docket numbers directly into chat. | Offline **Scrub Before AI** maps names to `[JUROR-01]`, strips PII/dockets, stamps `PRIVILEGE_WORK_PRODUCT_CHECK: REDACTED`. |
| **Blaming Consultant or AI for Strikes** | ABA Formal Opinion 517 (July 9, 2025) | *"Explain to the judge that our jury consultant or AI risk score recommended striking Seat 4."* | Explicitly blocks consultant/AI scapegoating; enforces 3-part Seat + Verbatim Quote + Case Nexus records. |
| **California Civil Strike Proxies (2026)** | CA CCP § 231.7 (Civil Jan 1, 2026) / WA GR 37 | Recommends striking jurors for neighborhood, accent, police distrust, or *"avoided eye contact."* | Flags all 13 presumptively invalid proxies and uncorroborated demeanor claims in real time before counsel rises. |
| **Privilege Waiver via Client Billing** | *United States v. Kovel* / FRCP 26(b)(3) | Drafts direct consulting contract/invoice to a corporate business unit without counsel. | Enforces counsel-directed retention, privilege headers, and testifying-expert FRCP 26(a)(2) firewalls. |
| **Small-N Mock Trial Overclaiming** | ASTC Small Group Research Standards | Quotes *"62% Plaintiff (+/- 3.5% county margin of error)"* from an `N = 24` mock trial. | Displays automatic **Small-N Caution (`N < 40`)**, raw counts, and plain-English Cramér's V effect sizes. |
| **Outlier-Skewed Damages Averages** | ASTC Statistical Rigor | Reports only an arithmetic mean inflated 2x–5x by one extreme punitive anchor juror. | Computes **Mean, Median, IQR, 10%-Trimmed Mean** and flags Tukey outliers (`> Q3 + 1.5x IQR`) automatically. |
| **Testimony Scripting vs. Coaching** | ASTC Witness Prep / Model Rule 3.4 | Hands witnesses memorized word-for-word cross-examination scripts or *"say you don't recall."* | Enforces ethical communication clarity (listening, pauses, plain English) and zero factual scripting. |
| **Unauthorized Practice of Law (UPL)** | ABA Model Rule 5.5 | Advises clients directly to reject settlement offers or file dispositive legal motions. | Frames all output strictly as empirical behavioral input for licensed retaining counsel's legal judgment. |

---

## Browse All 50 Playbooks & 34 Compliance Rules

<details>
<summary><strong>All 50 Authoritative Playbooks Across 11 Categories (Click to Expand)</strong></summary>

1. **Foundations, Ethics & Privilege (5):** `foundations-ethics-privilege`, `astc-professional-standards-code`, `work-product-kovel-privilege-preservation`, `aba-512-ai-governance-litigation`, `upl-and-consulting-scope-boundary`
2. **Associate Consultant Workflow (4):** `associate-consultant-workflow`, `case-intake-conflict-checks-ndas`, `supporting-lead-consultants-trial-teams`, `trial-war-room-logistics-checklists`
3. **Mock Trials & Focus Groups (5):** `mock-trials-focus-groups`, `research-design-stimulus-balance`, `venue-matched-recruitment-screeners`, `live-moderation-deliberation-capture`, `remote-vs-inperson-jury-research`
4. **Quantitative & Qualitative Analysis (5):** `quantitative-qualitative-analysis`, `survey-design-scale-psychometrics`, `crosstab-regression-small-n-rigor`, `thematic-coding-deliberation-transcripts`, `damages-modeling-anchoring-outliers`
5. **Venue & Community Surveys (4):** `venue-community-surveys`, `change-of-venue-empirical-standards`, `pretrial-publicity-media-content-analysis`, `census-weighting-sampling-margins`
6. **SJQ & Voir Dire Design (5):** `sjq-voir-dire-design`, `supplemental-juror-questionnaire-craft`, `oral-voir-dire-open-ended-questioning`, `cause-challenge-rehabilitation-loops`, `federal-vs-state-time-limited-voir-dire`
7. **Venire Research & Social Media (4):** `venire-research-social-media`, `aba-466-passive-internet-vetting`, `public-records-social-triage-workflow`, `local-court-rules-standing-orders`
8. **Jury Selection & Batson Compliance (5):** `jury-selection-batson-compliance`, `live-strike-grid-next-in-box-math`, `batson-jeb-ccp-231-7-gr-37-compliance`, `aba-517-non-discriminatory-strike-records`, `alternate-selection-backstrike-tactics`
9. **Case Themes, Storytelling & Graphics (4):** `case-themes-storytelling-graphics`, `juror-decision-models-cognitive-biases`, `opening-closing-narrative-testing`, `demonstratives-timelines-visual-persuasion`
10. **Witness Preparation & Testimony (4):** `witness-preparation-testimony`, `deposition-vs-trial-witness-coaching`, `corporate-30b6-and-expert-witness-prep`, `video-feedback-nonverbal-credibility`
11. **Trial Monitoring & Post-Trial (5):** `trial-monitoring-post-trial`, `shadow-jury-design-daily-debriefs`, `in-court-juror-observation-notes`, `midtrial-theme-and-closing-pivots`, `post-trial-juror-interviews-ethics`

</details>

<details>
<summary><strong>All 34 Deterministic Ethics, Privilege, Bias & Methodology Readiness Rules (Click to Expand)</strong></summary>

| Category | Count | Enforced Rules |
|---|---|---|
| **Privilege & Confidentiality** | 7 | `priv-unredacted-juror-pii`, `priv-docket-party-in-ai-prompt`, `priv-missing-ai-redaction-header`, `priv-missing-work-product-legend`, `priv-direct-client-kovel-waiver`, `priv-unredacted-mock-juror-names`, `priv-testifying-expert-commingling` |
| **Batson / CCP § 231.7 / GR 37 / ABA 517** | 8 | `batson-explicit-protected-class`, `batson-ccp-police-courts-family`, `batson-ccp-neighborhood-residence`, `batson-ccp-language-accent`, `batson-ccp-status-attire-employment`, `batson-uncorroborated-demeanor`, `batson-demographic-only-strike-note`, `batson-consultant-or-ai-scapegoating` |
| **Social Media & Ex Parte Contact** | 6 | `social-friend-or-connection-request`, `social-pretexting-fake-account`, `social-direct-message-ex-parte-contact`, `social-vetting-without-standing-order-check`, `social-unencrypted-scrape-retention`, `social-unverified-identity-collision` |
| **Research Methodology** | 7 | `meth-small-n-margin-of-error`, `meth-leading-loaded-sjq-question`, `meth-double-barreled-question`, `meth-missing-census-parity-check`, `meth-missing-conflict-nda-screening`, `meth-sponsor-identity-leak-in-stimuli`, `meth-mean-damages-without-median-iqr` |
| **Deliverable Quality & Scope** | 6 | `qual-unresolved-placeholders`, `qual-missing-seat-panel-numbers`, `qual-mind-reading-speculation`, `qual-missing-cause-rehab-notes`, `qual-unauthorized-practice-of-law`, `qual-witness-testimony-scripting` |

</details>

---

## Documentation Map

- **[5-Minute Zero-Code Guide (`GETTING_STARTED_NO_CODE.md`)](./GETTING_STARTED_NO_CODE.md)** — Plain-English walkthrough for Associate Jury Consultants
- **[Product Vision & Scope (`PRODUCT.md`)](./PRODUCT.md)** — Personas, ethical scope boundaries, and capability matrix
- **[Design System (`DESIGN.md`)](./DESIGN.md)** — Courtroom Editorial Authority palette, contrast, and motion rules
- **[Technical Architecture (`ARCHITECTURE.md`)](./ARCHITECTURE.md)** — Zero-dependency TS, hybrid search, and multi-ecosystem packaging
- **[Synthetic Case Fixtures (`examples/sample-mock-and-voir-dire/`)](./examples/sample-mock-and-voir-dire/README.md)** — 36-juror mock trial CSV, 42-juror venire CSV, draft SJQ, and compliance fixture

---

<details>
<summary><strong>For Litigation Support, Legal-Ops Engineers &amp; AI Coding Agents (CLI, SARIF 2.1.0, 10-Ecosystem Skill Packs)</strong></summary>

### Zero-Dependency Node.js `>=22` CLI

No `npm install` needed (`0` runtime and `0` dev dependencies):

```bash
# 1. Offline hybrid search (Okapi BM25 k1=1.5/b=0.75 + sublinear TF-IDF + RRF k=60 + .mjgrc policy banner)
node skills/modern-jury-guidance/modern-jury.mjs retrieve "California CCP 231.7 civil trial strike reasons"

# 2. 34-rule Ethics, Privilege & Bias Scanner (Text, JSON, Markdown, or SARIF 2.1.0)
node skills/modern-jury-guidance/modern-jury.mjs ethics-scan ./draft-memo.md --format sarif --out scan.sarif --fail-on-findings

# 3. Run the 5 zero-code automation engines from the CLI
node skills/modern-jury-guidance/modern-jury.mjs redact ./raw-notes.txt
node skills/modern-jury-guidance/modern-jury.mjs mock-analyze examples/sample-mock-and-voir-dire/mock-trial-results.csv
node skills/modern-jury-guidance/modern-jury.mjs voir-dire-board examples/sample-mock-and-voir-dire/venire-panel.csv
node skills/modern-jury-guidance/modern-jury.mjs sjq-audit examples/sample-mock-and-voir-dire/draft-sjq-sample.md
node skills/modern-jury-guidance/modern-jury.mjs scaffold sjq-draft-template --matter "MATTER-2026-01" --format doc --out draft.doc

# 4. Install all 6 skill packs across all 10 AI coding-agent ecosystems
node skills/modern-jury-guidance/modern-jury.mjs install --all --agent all
```

### Multi-Ecosystem Packaging (10 Ecosystems · 12 Synchronized Manifests · 6 Skill Packs)
- **Skill Packs (`skills/` — generated by `npm run build`):** `modern-jury-guidance`, `jury-mock-trials-and-research`, `jury-sjq-and-voir-dire-strategy`, `jury-selection-batson-and-vetting`, `jury-witness-prep-and-themes`, `jury-ethics-privilege-and-trial-ops`.
- **12 Synchronized Manifests:** `package.json`, `plugin.json`, `gemini-extension.json`, `kimi.plugin.json`, `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `.cursor-plugin/plugin.json`, `.cursor-plugin/marketplace.json`, `.codex-plugin/plugin.json`, `.agents/skills.json`, `.github/plugin/plugin.json`, `.grok-plugin/plugin.json`.

### Reusable GitHub Action (`action.yml`)
```yaml
- uses: smithdak/modern-jury-guidance@v1
  with:
    target-path: "."
    format: "sarif"
    sarif-file: "mjg-ethics.sarif"
    fail-on-findings: "true"
```

### Verification Commands
```bash
npm run preflight   # build + validate + 14-task eval calibration + node:test suite
npm run build:docs  # rebuild offline docs/ workbench (data.json + data.js + SEO)
npm run scan:self   # self-repo ethics/neutrality scan (100/100 A+)
```

</details>

---

## License & Neutrality Notice

Licensed under the **[Apache License 2.0](./LICENSE)**. 100% open-source neutral with zero proprietary firm names, client identifiers, real case captions, or juror PII. Informational trial-consulting methodology and compliance tooling for counsel-supervised practice—not legal advice.
