# Product Vision & Specification — Modern Jury Guidance

## 1. Mission

**Modern Jury Guidance** is an open-source, zero-code-first operational workbench, ethics/privilege/bias-compliance scanner, research playbook library, and multi-ecosystem AI skill suite designed specifically for **Associate Jury Consultants** and trial consulting teams.

Every workflow is engineered to operate **100% locally in the browser's RAM or local Node.js runtime**, ensuring that juror personally identifiable information (PII), venire rosters, mock-trial spreadsheets, deliberation transcripts, and privileged work product **never leave the user's computer**—even in a courthouse war room or on an airplane with Wi-Fi turned off.

---

## 2. Primary & Secondary Personas

### Primary Persona: Non-Technical Associate Jury Consultant
- **Daily tools:** Microsoft Word, Excel, PowerPoint, Qualtrics/SurveyMonkey, SPSS/Jamovi, PDF Supplemental Juror Questionnaires (SJQs), courtroom seating charts, Zoom/mock-trial video transcripts, and browser-based AI assistants (Claude, ChatGPT, Copilot).
- **Technical profile:** Has never written code and does not open a terminal. Needs plain-English labels, one-click synthetic demos, downloadable blank CSV templates, copy-ready briefs, and Word-ready `.doc` exports.
- **Core jobs to be done:**
  1. Scrub juror PII and case identifiers before consulting an external AI assistant (ABA Formal Opinion 512 compliance).
  2. Turn raw Qualtrics/Excel mock-trial spreadsheets into methodologically rigorous Plaintiff/Defense verdict splits, outlier-safe damages summaries (Mean, Median, IQR, 10%-Trimmed Mean), and attitudinal cross-tabs with small-N statistical guardrails.
  3. Run a live *voir dire* courtroom seating grid with instant **Next-In-Box** strike simulation and real-time **Batson / J.E.B. / California CCP § 231.7 / Washington GR 37 / ABA Formal Opinion 517** compliance screening before counsel stands up.
  4. Audit draft Supplemental Juror Questionnaires (SJQs) and oral *voir dire* outlines for leading wording, double-barreled items, privacy traps, missing cause-challenge commitment probes, readability, and completion time.
  5. Draft privilege-stamped work-product memos, recruit specs, coding sheets, and debriefs without starting from a blank Word document.
  6. Consult 50 peer-grade methodology and ethics playbooks covering every phase from case intake to post-trial juror interviews.

### Secondary Persona: Litigation Support, Trial Tech & AI Agent Teams
- **Daily tools:** Terminal CLI, CI/CD pipelines, GitHub Code Scanning (SARIF 2.1.0), and coding-agent ecosystems (Claude Code, Cursor, Codex, Gemini CLI, VS Code Copilot, Kimi, Grok, Pi, `.agents`).
- **Core jobs to be done:**
  1. Run deterministic offline hybrid search (`retrieve`) across 50 jury consulting playbooks with jurisdiction-specific policy banners (`.mjgrc`).
  2. Enforce 34 ethics, privilege, Batson/CCP § 231.7, ABA 466, and methodology rules across work-product repositories in CI via SARIF 2.1.0 and reusable GitHub Action (`action.yml`).
  3. Install synchronized skill packs across 10 AI agent ecosystems with a single offline command (`install --all --agent all`).

---

## 3. Open-Source Neutrality & Strict Ethical Scope Boundary

### Open-Source Neutrality
- Zero proprietary firm names, consultant names, law firm names, client names, real case captions, real docket numbers, real juror PII, or personal file paths anywhere in the repository.
- All example CSVs, mock-trial panels, venire rosters, and vetting notes are explicitly labeled synthetic placeholders (`SYNTHETIC-DEMO-2026-CV`).
- All ethics and legal authorities are cited neutrally from public standards:
  - **ASTC** — American Society of Trial Consultants Professional Code & Practice Guidelines
  - **ABA Formal Opinion 466** — Lawyer Reviewing Jurors' Internet Presence
  - **ABA Formal Opinion 512** — Generative Artificial Intelligence Tools
  - **ABA Formal Opinion 517** — Discrimination in Jury Selection (July 9, 2025)
  - **FRCP 26(b)(3) & 26(b)(4)(D)** — Trial Preparation Materials & Non-Testifying Consulting Experts
  - **Kovel Doctrine** (*United States v. Kovel*) — Consultant privilege preservation through retaining counsel
  - **Batson v. Kentucky / J.E.B. v. Alabama** — Constitutional prohibition on discriminatory peremptory strikes
  - **California CCP § 231.7** — Objective observer & presumptively invalid strike rationales (expanded to civil trials January 1, 2026)
  - **Washington GR 37** — Objective observer standard for jury selection
  - **Arizona Supreme Court Rule Amendment** — Elimination of peremptory challenges (cause-only selection)

### Strict Scope Boundary
- **In Scope:** Jury research methodology (mock trials, focus groups, venue/community attitude surveys), quantitative and qualitative deliberation analysis, SJQ and oral *voir dire* instrument design, passive public-record and social-media vetting workflows (ABA 466 compliant), live *voir dire* strike grids and cause-challenge tracking, Batson / CCP § 231.7 / GR 37 / ABA 517 non-discriminatory strike documentation, ethical witness communication preparation, case-theme and demonstrative testing, shadow juries, post-trial juror interviews, and privilege/work-product/AI hygiene.
- **Strictly Prohibited (Out of Scope):**
  1. Unauthorized Practice of Law (UPL) or giving substantive legal advice directly to clients.
  2. Recommending, coding, or justifying peremptory strikes based on race, ethnicity, gender, sexual orientation, religion, national origin, or presumptively invalid proxies (ABA 517, Batson, J.E.B., CCP § 231.7, GR 37).
  3. *Ex parte* contact, social-media friend/connection/follow requests, or pretexting to view private profiles of prospective or sitting jurors (ABA 466, Model Rule 3.5).
  4. Fabricating or selectively altering research data, or coaching/scripting witness testimony away from truthful recollection.
  5. Pasting unredacted juror PII, docket identifiers, or privileged work product into external non-enterprise LLM services (ABA 512, Model Rule 1.6).

---

## 4. Product Capabilities Matrix

| Capability | Browser Workbench (`docs/index.html`) | CLI (`modern-jury.mjs`) | Offline / Zero-Network |
|---|---|---|---|
| Scrub Juror PII & Privilege Before AI (`redact`) | Full interactive tool + `.txt`/`.md`/`.csv` drop | `redact <file>` | 100% |
| Mock Trial & Focus Group Analyzer (`mock-analyze`) | CSV drop + 36-juror synthetic demo + brief export | `mock-analyze <csv>` | 100% |
| Live Voir Dire Strike Grid & Next-In-Box (`voir-dire-board`) | Seating board + 42-juror demo + real-time Batson guard | `voir-dire-board <csv>` | 100% |
| SJQ, Voir Dire & Survey Linter (`sjq-audit`) | Paste/drop audit + readability + timing | `sjq-audit <file>` | 100% |
| Privileged Work-Product Builder (`scaffold`) | 10 templates + preview + `.doc` download | `scaffold <template>` | 100% |
| 34-Rule Ethics & Work-Product Scanner (`ethics-scan`) | Live text auditor + filterable 34-rule catalog | `ethics-scan <path>` (Text/JSON/MD/SARIF) | 100% |
| 50 Playbooks Hybrid Search (`retrieve`) | Instant search + Phase/Category filters + TOC | `retrieve "<query>"` (BM25+TF-IDF+RRF) | 100% |
| 2026 Ethics & Statutes Reference (`standards`) | Quick-reference cards + CCP § 231.7 reason lookup | `standards [topic]` | 100% |

---

## 5. Success Metrics

1. **Zero-Code Accessibility:** A non-technical Associate Jury Consultant can open `docs/index.html` offline via double-click, run a synthetic mock trial analysis, simulate a live *voir dire* strike sequence, scrub PII for AI, and download a privilege-stamped Word draft in under 5 minutes without touching a terminal.
2. **Offline Parity:** Identical deterministic algorithms across TypeScript CLI engines and browser client-side workbench; zero outbound network calls (`0` external requests).
3. **Compliance Rigor:** 34 deterministic rules with explicit `keepWhen` and `dropWhen` guards, scoring `100/100 (A+)` on clean repository self-scan and detecting 100% of synthetic compliance traps across a 14-task offline evaluation suite (`0%` unguided baseline vs. `100%` golden calibration).
4. **Zero-Overflow Ergonomics:** `scrollWidth === innerWidth` (`0px` horizontal overflow) on both desktop (`1280x800`) and mobile courthouse tablet/phone (`390x844`) across every tab and subtab.
