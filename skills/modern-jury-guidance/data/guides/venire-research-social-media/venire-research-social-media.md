---
name: venire-research-social-media
description: End-to-end passive public-record and social-media vetting workflow for prospective jurors under ABA Formal Opinion 466, local standing orders, and identity-verification rigor.
category: venire-research-social-media
guide-type: operational-playbook
case-phases:
  - voir-dire
standards:
  - ABA Formal Opinion 466
  - ABA Model Rule 3.5
  - ABA Formal Opinion 512
  - ABA Formal Opinion 517
tools:
  - redact
  - ethics-scan
  - scaffold
experimentalGuide: false
last-verified: 2026-04-01
---

# Venire Research & Social Media Vetting Overview

## When to Use

Execute this operational playbook between receiving the court's prospective juror venire roster (`T-3 days` to morning-of-trial) and completing live jury selection. Every step protects retaining counsel against *ex parte* communication violations, identity-collision mistakes, and unlawful privacy breaches.

## Recommended Methodology & Execution

1. **Clear the Local Court Standing Order Gate First:** Never search a single juror name until retaining counsel confirms in writing that local court rules and the assigned judge permit passive public-record and internet review. See {{ GUIDE_REF('local-court-rules-standing-orders') }}.
2. **Enforce Strict Passive-Only Discipline (ABA Formal Opinion 466):** View strictly publicly accessible pages without sending connection requests, friend requests, private-account follow requests, messages, likes, or pretextual alias queries. Review complete guardrails in {{ GUIDE_REF('aba-466-passive-internet-vetting') }}.
3. **Triage in Active-Box Order (Seats 1–24 First):** Time is brutally scarce once a 60-person venire list drops. Always divide researchers cleanly by seat block so Seats 1–18 (Active Box + immediate replacements) finish completely before anyone touches Seat 45. See {{ GUIDE_REF('public-records-social-triage-workflow') }}.
4. **Apply the Three-Identifier Identity-Verification Rule:** Never attribute an online post, lawsuit, or profile to a juror unless at least **three independent facts** (Full Name + Age/City + Employer/School/Cross-reference) match the official court list. Label anything under 3 matches strictly `Unverified — Do Not Rely`.
5. **Keep 100% of Raw Venire Data Offline & Scrubbed:** Never upload venire lists or raw social-media scrapes into public AI chatbots (ABA Formal Opinion 512), and purge all raw juror PII strictly after trial per court order and counsel retention schedules.

### Associate Consultant Responsibilities

The Associate Consultant runs the vetting operations room: confirming written standing-order clearance with retaining counsel before launching searches, partitioning the venire list into prioritized seat blocks (`1–18`, `19–30`, `31+`), verifying that every researcher logs strictly objective 3-identifier verified findings with source URLs and capture dates, auditing notes to strip protected-class stereotypes or unverified name collisions, transferring concise factual summaries onto the live strike grid, and executing post-selection PII destruction cleanly.

### Lead Consultant & Trial Counsel Handoffs

Deliver a clean, seat-ordered "High-Signal Public Record & Social Findings Brief" to the Lead Consultant and trial counsel before court convenes (or at the mid-morning recess). Highlight only **material, verified, case-relevant findings** (e.g., undisclosed prior litigation involving similar injuries, public advocacy directly tied to case issues, or direct factual discrepancies with SJQ answers)—never swamp counsel with trivial hobbies or unverified speculation!

### Privilege, Ethics & Court-Rule Checkpoints

Enforce absolute zero tolerance for *ex parte* contact under ABA Formal Opinion 466 and Model Rule 3.5: disable LinkedIn viewer notifications (or exclude LinkedIn completely in jurisdictions following NYC Bar Opinion 2012-2), prohibit fake/alias accounts outright, prohibit retaining raw unencrypted scrapes post-trial, and immediately escalate any verified discovery of juror dishonesty or active online posting about the case privately to retaining counsel so counsel can fulfill candor-to-the-tribunal obligations.

### Concrete Deliverables & Work-Product Artifacts

Vetting operations produce the Counsel-Signed Standing Order Clearance Record, Venire Vetting Protocol (`venire-vetting-protocol.md`), Seat-Ordered Verified Findings Summary Sheet (3-identifier audit tags + URLs + dates), Misconduct Escalation Note (if triggered, strictly counsel eyes only), and Post-Trial Venire PII Purge Confirmation Log.

## Anti-Patterns, Ethical Risks & Pitfalls

- **Confusing Two People With the Same Name:** Telling counsel *"Juror 14 was convicted of fraud in 2021"* when the court record belonged to a different resident sharing a common name creates devastating courtroom embarrassment and destroys counsel credibility.
- **Sending an Accidental Follow or Connection Request:** Clicking "Connect" on LinkedIn or "Follow" on a private Instagram account triggers an automated message straight to the juror—an immediate ABA 466 / Model Rule 3.5 ethics violation that can cause a mistrial!
- **Documenting Protected-Class Stereotypes From Photos:** Never record race, religion, attire, or political generalizations from social-media photos as strike reasons (CCP § 231.7 / GR 37 / ABA 517).

## Lead Consultant & Trial Team Coordination

Sync vetting findings continuously with the Lead Consultant's live *voir dire* sheet (`voir-dire-board`) so verified discrepancies (e.g., a juror who wrote "No prior lawsuits" on the SJQ despite a verified county civil docket under the same name, address, and birth year) are flagged gently for counsel's neutral clarification question in court.

## Verification & Work-Product Readiness Checklist

- [ ] Written standing-order and local-rule permission confirmed by retaining counsel before any online search.
- [ ] All researchers briefed on ABA 466 passive-only rules and LinkedIn viewer-notification controls.
- [ ] Triage executed strictly in Seat 1–24 Active-Box priority order.
- [ ] Every attributed finding meets the 3-identifier verification standard with source URL and capture date.
- [ ] Zero juror PII uploaded to external AI tools; post-trial destruction schedule logged.
