---
name: associate-consultant-workflow
description: End-to-end daily operational playbook for Associate Jury Consultants across case intake, research, voir dire prep, courtroom selection, and post-trial wrap-up.
category: associate-consultant-workflow
guide-type: operational-playbook
case-phases:
  - intake
  - pretrial-research
  - voir-dire
  - trial
  - post-trial
standards:
  - ASTC Professional Code
  - FRCP 26(b)(3)
  - ABA Formal Opinion 512
tools:
  - scaffold
  - redact
  - ethics-scan
experimentalGuide: false
last-verified: 2026-04-01
---

# Associate Jury Consultant End-to-End Workflow

## When to Use

Use this operational roadmap when stepping onto a new litigation matter as the assigned Associate Jury Consultant, or when mapping milestones backwards from a firm trial date. It establishes clear ownership from initial conflict screening through post-verdict debriefing so nothing slips between research, trial preparation, and courtroom execution.

## Recommended Methodology & Execution

1. **Map Backwards from Trial Date:** Anchor key milestones immediately at kickoff—pre-trial research (`T-120` to `T-60` days), theme & demonstrative refinement (`T-45`), SJQ draft delivery (`T-30`), witness communication prep (`T-30` to `T-14`), passive venire vetting protocol sign-off (`T-14`), war-room load-in (`T-3`), live *voir dire* (`T-0`), and post-trial archive/purge (`T+14`).
2. **Maintain a Single Source of Truth (Local Encrypted Matter Folder):** Organize matter directories cleanly with neutral matter codes (`01-Engagement-Privilege`, `02-Research-Raw-Blinded`, `03-Quant-Qual-Analysis`, `04-SJQ-Voir-Dire`, `05-Venire-Vetting-Restricted`, `06-Deliverables-Stamped`).
3. **Standardize Pre-Delivery QA:** Every spreadsheet, Word memo, and courtroom chart goes through a three-point Associate QA check: (a) privilege legend present, (b) zero `[TBD]` placeholders or unverified statistics, and (c) zero unredacted PII leaving local encrypted storage.

### Associate Consultant Responsibilities

The Associate Consultant serves as the operational engine of the consulting engagement: managing conflict intake logs, auditing recruiter demographic fill sheets against county census benchmarks, cleaning Qualtrics/Excel exports with coded participant IDs, coding deliberation transcripts verbatim, running deterministic statistical summaries, maintaining the live courtroom seating grid during *voir dire*, and running pre-delivery ethics and readability checks across every draft artifact before Lead Consultant review.

### Lead Consultant & Trial Counsel Handoffs

Structure every handoff with an explicit "Decision Required / Timing / Next Action" header so busy Lead Consultants and trial partners can review drafts in under three minutes. Deliver clean draft SJQs, mock-trial diagnostic briefs, and juror-profile matrices at least 24 hours before scheduled counsel calls, and confirm who holds final editorial sign-off before anything moves from internal working draft to counsel distribution. See {{ GUIDE_REF('supporting-lead-consultants-trial-teams') }}.

### Privilege, Ethics & Court-Rule Checkpoints

Verify counsel-directed retention and *Kovel* privilege structure before accepting case files, confirm client outside-counsel guidelines (OCGs) on generative AI before touching any external assistant (ABA Formal Opinion 512), maintain a hard distribution firewall separating consulting work product from testifying experts under FRCP 26(a)(2), and obtain written counsel verification of local court standing orders prior to venire research or post-trial juror contact. See {{ GUIDE_REF('work-product-kovel-privilege-preservation') }}.

### Concrete Deliverables & Work-Product Artifacts

Typical Associate-owned artifacts across the matter lifecycle include the Conflict & NDA Intake Log, Mock Trial Recruitment Specification (`mock-trial-recruit-spec.md`), Cleaned De-Identified Research Workbook, Deliberation Thematic Coding Sheet (`deliberation-coding-sheet.md`), Theme & Damages Diagnostic Report (`theme-and-damages-report.md`), Linted SJQ Draft (`sjq-draft-template.md`), Oral Voir Dire Outline, Live Strike Grid Workbook, and Post-Trial Data Destruction Certificate.

## Anti-Patterns, Ethical Risks & Pitfalls

- **Waiting Until the Night Before Court to Audit Venire Templates:** Discovering missing seat numbers, broken Excel formulas, or ambiguous court strike rules at 11:00 PM before jury selection creates avoidable courtroom errors.
- **Emailing Raw Unredacted Venire Lists Across Unencrypted Threads:** Always use encrypted local storage or counsel's approved secure file transfer portal for juror PII.
- **Skipping Intermediate Lead Reviews:** Sending unreviewed Associate drafts directly to trial partners risks methodological overstatement or inadvertent scope drift.

## Lead Consultant & Trial Team Coordination

Hold a 15-minute Monday alignment check with the Lead Consultant during active pre-trial windows and a 10-minute nightly wrap-up during live trial weeks. Keep a running action tracker listing owner, deliverable, review deadline, and privilege classification. Pair with {{ GUIDE_REF('trial-war-room-logistics-checklists') }} when entering final trial preparation.

## Verification & Work-Product Readiness Checklist

- [ ] Master milestone schedule built backwards from trial date and confirmed with Lead Consultant.
- [ ] Local encrypted folder hierarchy created with neutral matter code and testifying-expert firewall list.
- [ ] All outgoing deliverables stamped `PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT`.
- [ ] Zero raw juror PII pasted into non-enterprise AI tools (`redact` verified).
- [ ] Pre-delivery scan passes `ethics-scan` with zero unresolved flags.
