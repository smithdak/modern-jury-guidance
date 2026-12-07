---
name: mock-trials-focus-groups
description: End-to-end design, execution, and diagnostic synthesis of jury focus groups and multi-panel mock trials under ASTC methodological and privilege standards.
category: mock-trials-focus-groups
guide-type: operational-playbook
case-phases:
  - pretrial-research
standards:
  - ASTC Small Group Research Standards
  - FRCP 26(b)(3)
  - FRCP 26(b)(4)(D)
tools:
  - mock-analyze
  - scaffold
  - redact
experimentalGuide: false
last-verified: 2026-04-01
---

# Mock Trials & Focus Groups Operational Overview

## When to Use

Use this overview playbook when planning, scoping, or executing small-group empirical jury research—ranging from early conceptual focus groups (testing case framing and discovery priorities 6–12 months before trial) to full-day multi-panel summary mock trials (testing balanced arguments, witness clips, demonstratives, jury instructions, and verdict forms 60–120 days before trial).

## Recommended Methodology & Execution

1. **Match Research Format to Litigation Stage:**
   - **Early Exploratory Focus Groups (`N = 12–24`):** Ideal before fact discovery closes to uncover core juror questions, mental models, liability thresholds, and missing proof.
   - **Summary Mock Trial (`N = 24–48`, 2–4 deliberation panels of 12):** Ideal after key depositions and expert reports to test balanced adversarial presentations, verdict-form mechanics, damages anchoring, and attitudinal predictors for *voir dire*.
2. **Insist on Balanced Adversarial Stimuli:** Present opposing counsel's strongest arguments fairly and credibly; an artificially weak opponent produces dangerously misleading pro-client verdict splits. See {{ GUIDE_REF('research-design-stimulus-balance') }}.
3. **Measure Before, During, and After Deliberations:** Capture individual pre-deliberation liability and damages questionnaires *before* group discussion begins so you can separate private individual beliefs from group-leader anchoring effects.
4. **Analyze Quantitatively and Qualitatively Together:** Pair pure deterministic cross-tabs and outlier-safe damages distributions (`mock-analyze`) with verbatim deliberation transcript coding to explain *why* jurors moved. See {{ GUIDE_REF('quantitative-qualitative-analysis') }}.

### Associate Consultant Responsibilities

The Associate Consultant manages the full research lifecycle backbone: translating census benchmarks into the recruitment specification, auditing daily recruiter demographic fill reports, building and QA-testing Qualtrics or paper questionnaires with coded participant IDs (`MJ-01` through `MJ-36`), timing balanced stimuli presentations, logging live deliberation themes and timestamps from the observation room, cleaning exported datasets, and drafting the initial outlier-safe diagnostic brief for Lead Consultant review.

### Lead Consultant & Trial Counsel Handoffs

Deliver the finalized stimulus schedule, draft participant questionnaires, and venue-parity audit to the Lead Consultant and retaining counsel at least 5 business days before research day so trial counsel can confirm legal accuracy of jury instructions and verdict questions without distorting adversarial balance. Immediately post-research, prepare a 24-hour flash memo summarizing individual splits, panel outcomes, and urgent witness/theme takeaways before producing the full written report.

### Privilege, Ethics & Court-Rule Checkpoints

Verify every participant signs an explicit NDA and recording consent form before entering the research room, maintain strict sponsor blinding across all recruitment emails and facility signage, exclude all testifying experts under FRCP 26(a)(2) from observation rooms and report distributions, and strip all participant real names before performing thematic synthesis or offline AI-assisted review under ABA Formal Opinion 512. See {{ GUIDE_REF('work-product-kovel-privilege-preservation') }}.

### Concrete Deliverables & Work-Product Artifacts

Core mock-trial deliverables include the Mock Trial Recruitment Specification (`mock-trial-recruit-spec.md`), Balanced Stimulus Timing Grid, Pre- and Post-Deliberation Questionnaire Instruments, Cleaned De-Identified CSV Dataset (`MJ-01`+), Verbatim Deliberation Thematic Coding Sheets (`deliberation-coding-sheet.md`), and the Executive Theme & Damages Diagnostic Report (`theme-and-damages-report.md`).

## Anti-Patterns, Ethical Risks & Pitfalls

- **Straw-Manning the Opponent:** Assigning an unprepared junior presenter to rush through opposing arguments creates false confidence and blinds counsel to real trial vulnerabilities.
- **Polling Only Post-Deliberation Outcomes:** Skipping individual pre-deliberation ballots hides how a single loud foreperson hijacked a split room.
- **Overclaiming Small-N Statistical Certainty:** Telling counsel that a 36-juror mock trial has a "margin of error" violates ASTC research standards; always display small-N diagnostic cautions prominently.

## Lead Consultant & Trial Team Coordination

Brief corporate observers and trial attorneys in the observation room on observation etiquette before deliberations start: keep side commentary calm, note questions they wish witnesses had answered, and avoid jumping to final valuation conclusions based on one volatile juror's opening remark. Coordinate remote vs. facility logistics via {{ GUIDE_REF('remote-vs-inperson-jury-research') }}.

## Verification & Work-Product Readiness Checklist

- [ ] Research format aligns cleanly with discovery/trial timeline and budget.
- [ ] Balanced opposing stimuli and accurate draft jury instructions confirmed with counsel.
- [ ] Pre-deliberation individual ballots captured prior to group deliberation.
- [ ] All mock jurors coded (`MJ-01`+) with zero real participant PII in datasets or deliverables.
- [ ] Small-N caution banner and full damages distribution (Mean, Median, IQR, 10%-Trimmed Mean) included in report.
