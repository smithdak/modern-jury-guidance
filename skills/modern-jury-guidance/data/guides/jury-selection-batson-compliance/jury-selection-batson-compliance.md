---
name: jury-selection-batson-compliance
description: End-to-end live courtroom jury selection execution integrating strike-grid math, Next-In-Box modeling, and Batson / CCP § 231.7 / GR 37 / ABA 517 safeguards.
category: jury-selection-batson-compliance
guide-type: operational-playbook
case-phases:
  - voir-dire
standards:
  - Batson v. Kentucky
  - J.E.B. v. Alabama
  - California CCP § 231.7 (Civil & Criminal)
  - Washington GR 37
  - ABA Formal Opinion 517
tools:
  - voir-dire-board
  - ethics-scan
  - scaffold
experimentalGuide: false
last-verified: 2026-04-01
---

# Jury Selection & Batson / CCP § 231.7 Compliance Overview

## When to Use

Apply this operational playbook from the final 48 hours before jury selection through the moment the trial judge swears the empaneled jury and alternates. It unifies rigorous tactical seat math with ironclad constitutional, statutory, and ethical anti-discrimination compliance.

## Recommended Methodology & Execution

1. **Unify All Juror Data Into One Live Seat-Ordered Grid (`voir-dire-board`):** Merge SJQ scores, verified 3-identifier public-record notes, cause-challenge flags, and verbatim oral *voir dire* quotes into a single offline courtroom strike board sorted strictly by official seat order.
2. **Never Strike in a Vacuum — Always Simulate Next-In-Box:** Before exercising any peremptory strike, compare the seated target directly against the exact replacement juror entering the box (and calculate opposing counsel's likely strikes). See {{ GUIDE_REF('live-strike-grid-next-in-box-math') }}.
3. **Run Mandatory Pre-Strike Anti-Discrimination Screening Before Counsel Stands Up:** Screen EVERY proposed peremptory strike rationale against four overlapping legal guardrails:
   - *Federal Constitutional Floor:* *Batson v. Kentucky* (race) and *J.E.B. v. Alabama* (gender) in civil and criminal cases.
   - *Objective-Observer Statutory Regimes:* **California CCP § 231.7** (effective in BOTH criminal AND civil trials starting January 1, 2026!) and **Washington GR 37**, which bar presumptively invalid proxies and uncorroborated demeanor claims. See {{ GUIDE_REF('batson-jeb-ccp-231-7-gr-37-compliance') }}.
   - *ABA Ethics Standard:* **ABA Formal Opinion 517** (July 9, 2025), prohibiting discriminatory strikes regardless of whether opposing counsel objects and rejecting *"our jury consultant recommended it"* as a defense. See {{ GUIDE_REF('aba-517-non-discriminatory-strike-records') }}.
4. **Plan Alternates & Endgame Backstrikes Deliberately:** Preserve late-round strike flexibility and manage alternate pools strategically per {{ GUIDE_REF('alternate-selection-backstrike-tactics') }}.

### Associate Consultant Responsibilities

The Associate Consultant operates the live offline `voir-dire-board` workstation (with physical sticky-note seating chart backup), updates every hardship excusal, cause excusal, Plaintiff strike, and Defense strike instantaneously to project the exact Next Juror Entering Box, runs real-time Batson / CCP § 231.7 / GR 37 / ABA 517 checks on every proposed strike reason typed into the grid, flags comparative-juror inconsistencies (e.g., if a seated juror gave the exact same answer as a proposed strike target!), and logs final empaneled juror profiles cleanly for trial monitoring.

### Lead Consultant & Trial Counsel Handoffs

During live strike rounds, speak in ultra-crisp 10-second updates to the Lead Consultant and trial counsel: *"We have 2 strikes left; opposing has 1. If we strike Seat 6 (verbatim quote: brother's similar machine injury, SJQ Q5), Seat 14 (small-business owner, risk 4) enters the box, and Seat 15 (risk 2, neutral instructor) is next after that. Strike reason passes CCP § 231.7 check."* Never let counsel stand up without verifying both Next-In-Box math AND verbatim neutral strike language!

### Privilege, Ethics & Court-Rule Checkpoints

Verify whether the trial sits in California (mandatory CCP § 231.7 civil/criminal enforcement as of January 1, 2026), Washington (GR 37), Arizona (0 peremptory strikes), or federal court; enforce comparative-juror audit parity; reject any strike note resting on protected traits, presumptively invalid proxies, uncorroborated body language, or consultant/AI scapegoating; and ensure every strike sheet remains strictly shielded from gallery and opposing-table sightlines.

### Concrete Deliverables & Work-Product Artifacts

Live selection execution generates the Unified Seat-Ordered Strike Grid (`voir-dire-board` export), Contemporaneous Verbatim Neutral Strike Record (Seat # + SJQ Item + Exact Oral Quote + Comparative Audit), Cause Motion Sidebar Summary, and Final Empaneled Jury & Alternate Box Chart for trial-team daily reference.

## Anti-Patterns, Ethical Risks & Pitfalls

- **Treating Compliance Screening as an Afterthought After Opposing Counsel Objects:** Scrambling to invent a neutral reason *after* a Batson or CCP § 231.7 objection sounds pretextual and risks seating the struck juror, mistrial, or ethical discipline under ABA 517.
- **Losing Count of Remaining Strikes or Excusals:** Miscalculating the next seat entering the box by one row can hand the opposing side an unexpected high-risk juror on the final pass!
- **Coding Protected Traits in Strike Columns:** Putting demographic shorthand into "Reason for Strike" cells creates a toxic paper trail that violates ethical standards.

## Lead Consultant & Trial Team Coordination

Sync strike-count tallies explicitly with the trial paralegal and courtroom deputy at every recess so your `voir-dire-board` seat positions match the court clerk's official box roster 100% with zero drift.

## Verification & Work-Product Readiness Checklist

- [ ] Official court seat order, box size, alternate count, and peremptory counts verified against courtroom clerk.
- [ ] Every proposed peremptory strike audited for Next-In-Box ripple impact (`voir-dire-board`).
- [ ] Every proposed strike rationale anchored to a concrete, non-discriminatory verbatim quote or SJQ item (zero presumptively invalid proxies or uncorroborated demeanor).
- [ ] Comparative juror parity checked against seated jurors before exercising each strike.
- [ ] Final empaneled jury and alternate seating chart saved cleanly (offline) and all required SJQs returned to the clerk.
