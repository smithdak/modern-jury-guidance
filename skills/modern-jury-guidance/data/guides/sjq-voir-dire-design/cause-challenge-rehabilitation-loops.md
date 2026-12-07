---
name: cause-challenge-rehabilitation-loops
description: Securing durable, record-anchored cause challenges before rehabilitation attempts—especially vital in federal court and cause-only jurisdictions like Arizona.
category: sjq-voir-dire-design
guide-type: operational-playbook
case-phases:
  - voir-dire
standards:
  - ASTC Jury Selection Guidelines
  - 28 U.S.C. § 1870
  - Ariz. R. Civ. P. 47
tools:
  - voir-dire-board
  - scaffold
experimentalGuide: false
last-verified: 2026-04-01
---

# Cause Challenges & Rehabilitation Loops

## When to Use

Use this operational playbook during live *voir dire* preparation and courtroom execution whenever identifying jurors whose stated beliefs, experiences, or inability to follow legal instructions warrant excusal for cause—preserving limited peremptory strikes (or serving as the *only* removal tool in peremptory-free jurisdictions like Arizona).

## Recommended Methodology & Execution

1. **Execute the 4-Step Non-Confrontational Lock-In Sequence:**
   - **Step 1 — Validate Sincerely:** Never sound annoyed when a juror reveals adverse bias. Say warmly: *"Thank you for speaking so honestly—that life experience is completely understandable."*
   - **Step 2 — Anchor the Unequal Starting Line:** *"Because of how strongly you feel about that, would it be fair to say [Party] starts out behind in your mind before any witness takes the stand?"*
   - **Step 3 — Establish Durability Against Instruction (Inoculate Against Rehabilitation):** *"You've held that honest belief for years. Realistically, even if the Judge instructs you to put it completely aside, would it still linger in the back of your mind and require extra proof from [Party]?"*
   - **Step 4 — Lock In & STOP Talking:** *"So you honestly couldn't promise both sides a completely level starting line today—that's fair, right?"* The instant the juror confirms *"Yes, honestly I couldn't,"* **thank them warmly and move immediately to another juror!** Over-questioning invites them to walk it back.
2. **Defend Friendly Jurors Against Opposing Cause Traps (Rehabilitation Protocol):** When opposing counsel pushes a favorable juror toward a cause lock-in, evaluate whether rehabilitation is genuinely warranted: ask calmly whether they can separate general opinions from the specific facts of *this* trial and follow the Judge's legal instructions fairly—never coerce an actually biased juror.
3. **Track Cause Challenges Contemporaneously With Verbatim Record Proof:** Judges reject vague cause motions (*"Your Honor, Seat 9 seemed biased"*). Equip trial counsel with exact Seat #, SJQ Q#, and word-for-word oral quotes logged instantaneously on the live strike grid.

### Associate Consultant Responsibilities

The Associate Consultant tags every potential cause target (`cause_flag = Yes`) in the Live Voir Dire Strike Grid immediately upon SJQ review, transcribes word-for-word lock-in quotes during oral questioning (noting whether the juror explicitly said *"could not be fair"*, *"would require extra proof"*, or *"cannot follow the damages instruction"*), tracks any judicial or opposing rehabilitation exchanges verbatim, and immediately models the exact **Next-In-Box** ripple effect before counsel argues each cause motion at sidebar!

### Lead Consultant & Trial Counsel Handoffs

Five minutes before bench sidebar arguments on cause challenges, pass trial counsel a crisp sorted "Cause Motion Cheat Sheet" ordered sequentially by Seat Number: `Seat # | Exact Verbatim Quote | SJQ Reference | Rehabilitation Status (Clean Lock vs. Rehabilitated)`. Also flag **strategic non-challenges**—if excusing a mildly unfavorable Seat 11 pulls an extreme adverse Seat 21 directly into the Active Box when you have zero peremptories left, alert counsel immediately before moving!

### Privilege, Ethics & Court-Rule Checkpoints

Verify statutory cause-challenge standards in the trial jurisdiction (implied bias vs. actual bias rules, mandatory judicial excusal on fixed inability to follow instructions, and whether appellate preservation requires exhausting peremptory strikes after a denied cause motion). Keep all cause-challenge documentation strictly anchored to verbatim admissions of partiality or inability to apply the law—never protected characteristics (ABA Formal Opinion 517).

### Concrete Deliverables & Work-Product Artifacts

Cause-challenge execution yields the Pre-Questioning Cause Target Watchlist (from SJQ triage), Live Verbatim Cause Lock-In Transcript Log, Sidebar Cause Motion Cheat Sheet (Seat # + Verbatim Quote + Rehab Status), and Updated Post-Cause Seating & Next-In-Box Snapshot (`voir-dire-board`).

## Anti-Patterns, Ethical Risks & Pitfalls

- **Moving for Cause Without Checking Who Enters Next:** Winning a marginal cause excusal that pulls a catastrophic stealth juror into Seat 12 when your peremptory bank is empty is an avoidable own-goal. Always check `voir-dire-board` Next-In-Box math first!
- **Arguing Paraphrased Impressions Instead of Verbatim Quotes at Sidebar:** Judges trust exact quoted words (*"Juror 3 stated: 'I morally oppose pain-and-suffering awards and cannot follow an instruction to award them'"*), not *"Juror 3 felt hostile."*
- **Asking One Question Too Many After Locking In Bias:** Pushing further after a clean admission often makes a juror defensive and prompts them to say *"Well, I guess I could try to be fair,"* erasing your cause record.

## Lead Consultant & Trial Team Coordination

Coordinate cause motions directly with {{ GUIDE_REF('live-strike-grid-next-in-box-math') }} and {{ GUIDE_REF('federal-vs-state-time-limited-voir-dire') }}, especially in Arizona state trials (where peremptory challenges were abolished effective January 1, 2022) and federal courts with only 3 civil peremptory strikes per side.

## Verification & Work-Product Readiness Checklist

- [ ] Jurisdiction cause-challenge standard (actual vs. implied bias & appellate preservation rule) confirmed with counsel.
- [ ] All potential cause targets tagged in `voir-dire-board` from SJQ review prior to oral questioning.
- [ ] Verbatim lock-in quotes AND any opposing rehabilitation responses logged cleanly by exact seat number.
- [ ] Next-In-Box replacement impact verified before moving on borderline cause challenges.
- [ ] Sidebar Cause Motion Cheat Sheet handed cleanly to counsel prior to bench conference.
