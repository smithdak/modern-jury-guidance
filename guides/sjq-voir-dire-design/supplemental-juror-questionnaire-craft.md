---
name: supplemental-juror-questionnaire-craft
description: Crafting balanced, readable, court-approvable Supplemental Juror Questionnaires (SJQs) that maximize candid disclosures while preventing judicial redlines.
category: sjq-voir-dire-design
guide-type: operational-playbook
case-phases:
  - voir-dire
standards:
  - ASTC Jury Selection Guidelines
  - ABA Formal Opinion 517
tools:
  - sjq-audit
  - scaffold
experimentalGuide: false
last-verified: 2026-04-01
---

# Supplemental Juror Questionnaire (SJQ) Craft

## When to Use

Apply this playbook whenever drafting, revising, or reviewing a Supplemental Juror Questionnaire (SJQ) for civil or criminal trials—including meet-and-confer negotiations where opposing counsel proposes partisan items and the judge demands a concise, neutral joint instrument.

## Recommended Methodology & Execution

1. **Follow the Four Golden Rules of SJQ Item Craft:**
   - **Rule 1 — One Clear Question Per Item:** Never bundle two independent concepts (*"Have you ever sued an employer and do you distrust HR?"*). Split them so answers are unambiguous and actionable.
   - **Rule 2 — Balanced Neutral Polarity:** Present symmetric options (*"Slightly favorable / Completely neutral / Slightly skeptical / Unsure"*) and pair closed choices with a brief open-ended *"Please explain in 1–2 sentences"* line—open-ended phrasing reveals conviction far better than checkboxes alone!
   - **Rule 3 — Respect Juror Privacy & Dignity:** Omit political party registration, presidential voting history, religious denomination, and intrusive personal mental-health diagnoses unless directly at issue and court-approved. Include a clean `[ ] Request Private Follow-Up at Bench` checkbox beside sensitive life-experience items.
   - **Rule 4 — Respect Courtroom Clock & Readability:** Target 30–40 concise questions (~15–20 minutes completion time) written in crisp, everyday English (`Flesch-Kincaid Grade <= 9`).
2. **Leverage Vetted Case-Type Modules (`sjq-question-bank-modules.json`):** Start from neutral modular stems tailored to Commercial/IP, Personal Injury/Med-Mal, Employment, Product Liability, or White-Collar/Criminal trials, then customize precisely to the case's empirical predictors.
3. **Include Explicit Fairness & Instruction-Following Probes:** End with balanced commitment probes measuring whether personal experiences or strong views on damages, burden of proof, or pretrial publicity would make it hard to start both sides on an equal line—creating clean groundwork for stipulated or contested cause excusals.
4. **Design Clean Visual Layout for Rapid War-Room Triage:** Put Juror Seat/Badge Number boldly at the top right of every page, leave generous white space for legible handwriting, and keep the highest-diagnostic attitude questions clustered on 1–2 consecutive pages so Associates can scan 60 returned PDFs rapidly!

### Associate Consultant Responsibilities

The Associate Consultant drafts initial neutral SJQ items from the vetted question bank and mock-trial findings, audits every version via `sjq-audit` to catch leading words, double-barreled syntax, privacy triggers, and readability spikes, builds an Excel/CSV rapid-entry coding sheet mirrored 1:1 to exact SJQ question numbers before questionnaires are returned, and tracks redline compromises cleanly during opposing-counsel meet-and-confer rounds.

### Lead Consultant & Trial Counsel Handoffs

Deliver two distinct files to the Lead Consultant and retaining counsel: (1) a spotless **Court-Submission Clean Draft** formatted for judicial approval (neutral title, plain instructions, zero strategic margin notes), and (2) a **Privileged Internal Scoring & Triage Key** explaining which answers signal cause challenges vs. peremptory review—ensuring confidential scoring logic is never accidentally attached to a court filing!

### Privilege, Ethics & Court-Rule Checkpoints

Never draft SJQ items designed to elicit protected demographic status for improper peremptory strikes (Batson / J.E.B. / CCP § 231.7 / GR 37 / ABA 517). Verify local court privacy rules governing juror contact info (keep home street addresses, SSNs, and DOBs off attorney-retained copies where prohibited) and confirm the judge's strict rule on returning or destroying all SJQ copies immediately after jury selection concludes.

### Concrete Deliverables & Work-Product Artifacts

SJQ execution delivers the Audited Neutral SJQ Draft (`sjq-draft-template.md`), `sjq-audit` Readability & Bias Compliance Report, Privileged Rapid-Triage Scoring Key (internal counsel eyes only), Opposing-Counsel Redline Response Matrix, and 1:1 Mirror Venire CSV Import Template ready for live courthouse triage.

## Anti-Patterns, Ethical Risks & Pitfalls

- **Submitting a 150-Question "Wish List" to a Busy Judge:** Judges routinely strike overly long questionnaires entirely and default to brief bench *voir dire*, leaving the trial team with zero written intelligence.
- **Accidentally Filing Internal Risk Annotations With the Court:** Always keep the clean filing `.docx` in a completely separate folder from the internal privileged scoring guide.
- **Forgetting Space for Handwriting:** Cramped single-line blanks force jurors to write illegible one-word answers instead of revealing sentences.

## Lead Consultant & Trial Team Coordination

Before the pretrial conference, flag the top 8 "non-negotiable" SJQ items to trial counsel so if the judge trims total length from 40 questions to 20, counsel knows immediately which high-signal probes to protect. Pair directly with {{ GUIDE_REF('oral-voir-dire-open-ended-questioning') }}.

## Verification & Work-Product Readiness Checklist

- [ ] Passed `sjq-audit` with zero leading/loaded items, zero double-barreled items, and zero privacy traps.
- [ ] Readability <= Grade 9 and estimated completion time <= 20 minutes.
- [ ] `[ ] Request Private Follow-Up` checkbox included beside sensitive personal-experience items.
- [ ] Clean filing version strictly separated from privileged internal scoring key.
- [ ] Venire rapid-entry CSV template mirrors exact finalized SJQ item numbers.
