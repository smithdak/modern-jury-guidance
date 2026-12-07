# Synthetic Sample Case Workspace (`SYNTHETIC-DEMO-2026-CV`)

> **100% SYNTHETIC PLACEHOLDER DATA — NOT A REAL CASE OR REAL JURORS.**
> Every juror record, quote, dollar figure, and compliance trigger in this directory is completely fabricated for training, demos, and automated testing.

## Files Included

1. **`mock-trial-results.csv`** — 36 synthetic mock jurors across 3 deliberation panels (`N = 36`, intentionally demonstrating small-N statistical caution, extreme damages outlier anchoring, and attitudinal Cramér's V cross-tabs).
2. **`venire-panel.csv`** — 42 synthetic venire panel members (`Seat 1` to `Seat 42`) for testing the Live Voir Dire Strike Grid, Next-In-Box projection, and real-time Batson / CCP § 231.7 / GR 37 / ABA 517 strike-reason guard.
3. **`draft-sjq-sample.md`** — Synthetic draft Supplemental Juror Questionnaire containing intentional leading wording, double-barreled items, privacy traps, and readability issues for demonstrating `sjq-audit`.
4. **`vetting-and-strike-notes-demo.md`** — Synthetic trial-prep memo containing **intentional compliance violations** (synthetic placeholder PII, ABA 466 LinkedIn connection request, CCP § 231.7 presumptively invalid rationales, uncorroborated demeanor, ABA 517 consultant scapegoating, small-N overclaiming, and `[TBD]` placeholders) for testing `redact` and `ethics-scan`.

## Quick CLI Commands to Try

```bash
node skills/modern-jury-guidance/modern-jury.mjs mock-analyze examples/sample-mock-and-voir-dire/mock-trial-results.csv
node skills/modern-jury-guidance/modern-jury.mjs voir-dire-board examples/sample-mock-and-voir-dire/venire-panel.csv
node skills/modern-jury-guidance/modern-jury.mjs sjq-audit examples/sample-mock-and-voir-dire/draft-sjq-sample.md
node skills/modern-jury-guidance/modern-jury.mjs redact examples/sample-mock-and-voir-dire/vetting-and-strike-notes-demo.md
node skills/modern-jury-guidance/modern-jury.mjs ethics-scan examples/sample-mock-and-voir-dire/vetting-and-strike-notes-demo.md
```
