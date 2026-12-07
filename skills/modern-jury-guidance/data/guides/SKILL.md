---
name: modern-jury-guidance
description: Core offline jury consulting search, 34-rule ethics/privilege/Batson scanner, and 5-engine Associate Jury Consultant CLI & workbench suite.
version: 1.0.0
license: Apache-2.0
---

# Modern Jury Guidance — Core AI Skill

## When to Invoke This Skill

Use `modern-jury-guidance` whenever assisting an Associate Jury Consultant, Lead Consultant, litigation support specialist, or trial team with:
- Offline hybrid search (`retrieve`) across 50 ASTC/ABA-aligned jury consulting playbooks and 2026 legal ethics datasets.
- Running the 34-rule deterministic ethics, privilege, bias-compliance, and methodology scanner (`ethics-scan`) emitting Text, JSON, Markdown, or SARIF 2.1.0 reports (`0–100`, `A+`–`F`).
- Scrubbing juror PII and docket identifiers locally before any external AI prompt (`redact`, ABA Formal Opinion 512).
- Running deterministic mock-trial verdict, outlier-safe damages, and Cramér's V cross-tab diagnostics (`mock-analyze`).
- Running live *voir dire* strike grids, Next-In-Box replacement math, and real-time Batson / CA CCP § 231.7 / WA GR 37 / ABA 517 checks (`voir-dire-board`).
- Auditing draft Supplemental Juror Questionnaires or oral *voir dire* outlines (`sjq-audit`) and scaffolding 10 pre-stamped privileged templates (`scaffold`).

## Hard Ethics & Scope Guardrails (Non-Negotiable)

1. **Zero Unauthorized Practice of Law (UPL):** Frame all recommendations strictly as empirical and behavioral trial-consulting inputs for licensed retaining counsel's independent legal judgment.
2. **Zero Discriminatory Strikes (ABA 517 / Batson / J.E.B. / CA CCP § 231.7 / WA GR 37):** Never recommend or justify peremptory strikes based on protected characteristics, presumptively invalid proxies, uncorroborated body-language claims, or blaming a consultant/AI model. Note that California CCP § 231.7 expanded to ALL civil trials effective January 1, 2026.
3. **Zero *Ex Parte* Juror Contact (ABA 466):** Never send friend, connection, or private-account follow requests to prospective or sitting jurors, and never use pretexting accounts.
4. **Zero Unredacted Juror PII or Work Product to External LLMs (ABA 512):** Always run `redact` offline first and verify `PRIVILEGE_WORK_PRODUCT_CHECK: REDACTED`.
5. **Zero Testimony Scripting or Data Fabrication:** Witness preparation covers truthful communication clarity only; small-N mock trials (`N < 40`) must carry explicit non-generalizability cautions and full Mean/Median/IQR/10%-Trimmed Mean damages reporting.

## Quick CLI Invocation (100% Offline, Zero Dependencies)

```bash
node skills/modern-jury-guidance/modern-jury.mjs retrieve "California CCP 231.7 civil trial strike reasons"
node skills/modern-jury-guidance/modern-jury.mjs ethics-scan ./draft-memo.md
node skills/modern-jury-guidance/modern-jury.mjs redact ./raw-notes.txt
node skills/modern-jury-guidance/modern-jury.mjs mock-analyze ./mock-trial.csv
node skills/modern-jury-guidance/modern-jury.mjs voir-dire-board ./venire.csv
node skills/modern-jury-guidance/modern-jury.mjs sjq-audit ./draft-sjq.md
node skills/modern-jury-guidance/modern-jury.mjs scaffold sjq-draft-template --matter "MATTER-2026-01"
```
