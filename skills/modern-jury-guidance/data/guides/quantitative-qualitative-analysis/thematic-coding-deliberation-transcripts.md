---
name: thematic-coding-deliberation-transcripts
description: Structured qualitative coding of mock-trial and focus-group transcripts with verbatim quote anchoring, foreperson tracking, inter-coder checks, and ABA 512 hygiene.
category: quantitative-qualitative-analysis
guide-type: methodology
case-phases:
  - pretrial-research
standards:
  - ASTC Small Group Research Standards
  - ABA Formal Opinion 512
tools:
  - redact
  - scaffold
experimentalGuide: false
last-verified: 2026-04-01
---

# Thematic Coding of Deliberation Transcripts

## When to Use

Apply this methodology after recording mock-trial or focus-group deliberations—when distilling hours of verbatim conversation into clear, disciplined evidence of *how* jurors construct case stories, evaluate witnesses, use demonstratives, and negotiate damages.

## Recommended Methodology & Execution

1. **Scrub & De-Identify Transcripts First:** Before running qualitative review or any counsel-approved offline/enterprise AI synthesis, strip every accidental juror first/last name, employer identifier, or case docket number using `redact`, ensuring every speaker is labeled strictly with coded IDs (`MJ-01` through `MJ-36`). See {{ GUIDE_REF('aba-512-ai-governance-litigation') }}.
2. **Apply a Standardized Codebook (`deliberation-coding-sheet.md`):**
   - `TH-*` **Liability & Story Themes:** Core narratives jurors adopt or reject to explain "what really happened."
   - `EV-*` **Evidence & Exhibits:** Specific documents, emails, timelines, or missing proof jurors explicitly demand.
   - `WT-*` / `EX-*` **Witness & Expert Credibility:** Specific demeanor, plain-English clarity, or defensiveness comments.
   - `DM-*` **Damages Reasoning:** First spoken anchor figure, itemized vs. lump-sum logic, pain-and-suffering reluctance, or punitive impulses.
   - `LD-*` **Group Leadership & Shift Moments:** Exact timestamp when a foreperson or vocal juror shifted undecided votes.
   - `QI-*` **Confusion & Unanswered Questions:** Recurring factual or legal-instruction misunderstandings across panels.
3. **Anchor Every Theme to Exact Verbatim Quotes & Counts:** Always report **breadth** (*"Appeared in 3 of 3 panels; cited by 11 distinct jurors"*) alongside exact timestamped quotes—preventing one vivid remark from being mistaken for universal consensus.
4. **Run a 20% Inter-Coder Reliability Spot-Check:** When two associates divide multi-panel transcripts, independently dual-code a 20-minute overlapping segment and reconcile theme labels before coding the remaining hours.

## Anti-Patterns, Ethical Risks & Pitfalls

- **Mind-Reading Instead of Quoting:** Writing *"Jurors clearly hated our corporate witness"* gives counsel nothing actionable; quoting *"MJ-11 (00:34:12): 'He wouldn't give a straight yes or no on the email date, so I stopped trusting the rest'"* pinpoints the exact witness-prep fix.
- **Pasting Unredacted Transcripts into Public AI Chatbots:** Even when participant names are coded, raw transcripts frequently mention client product names, internal witnesses, and counsel themes—always verify `PRIVILEGE_WORK_PRODUCT_CHECK: REDACTED` and client OCG compliance first.
- **Ignoring Quiet Jurors' Post-Deliberation Ballots:** Some jurors surrender to a vocal foreperson during a 75-minute mock deliberation yet reveal private skepticism on their post-deliberation written sheet; always compare transcript conformity against private written responses.

## Lead Consultant & Trial Team Coordination

Build a clean "Top 10 Verbatim Turning-Point Clips" index (timestamp, coded juror ID, 20-second quote summary, strategic fix) so the Lead Consultant can play 3–4 crisp video clips during the counsel debrief—nothing persuades a skeptical trial team faster than hearing mock jurors discuss an overlooked exhibit in their own words. Connect insights directly to {{ GUIDE_REF('opening-closing-narrative-testing') }} and {{ GUIDE_REF('witness-preparation-testimony') }}.

## Verification & Work-Product Readiness Checklist

- [ ] All real participant names and case identifiers scrubbed (`MJ-01`+ coded IDs only).
- [ ] Standardized codebook applied consistently across every deliberation panel (`deliberation-coding-sheet.md`).
- [ ] Every strategic theme anchored to timestamped verbatim quotes and panel/juror prevalence counts.
- [ ] First damages anchor, foreperson dynamics, and recurring unanswered questions logged explicitly.
- [ ] 20% inter-coder spot check completed on multi-coder projects.
