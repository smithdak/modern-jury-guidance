---
name: public-records-social-triage-workflow
description: High-speed seat-priority triage, 3-identifier disambiguation, objective note-taking, and post-trial destruction workflows when venire lists drop right before voir dire.
category: venire-research-social-media
guide-type: operational-playbook
case-phases:
  - voir-dire
standards:
  - ABA Formal Opinion 466
  - ABA Formal Opinion 512
  - ABA Formal Opinion 517
tools:
  - voir-dire-board
  - redact
  - scaffold
experimentalGuide: false
last-verified: 2026-04-01
---

# Public Records & Social Triage Workflow

## When to Use

Execute this rapid-response workflow the moment the court releases the prospective venire list—often with only 2 to 18 hours (or even 60 minutes during a courtroom recess!) before oral *voir dire* begins.

## Recommended Methodology & Execution

1. **Prioritize Strictly by Seat Order (Next-In-Box Triage):**
   - **Wave 1 (Immediate — Seats 1 to 18):** The Active Jury Box plus first 6 likely replacements. Complete 100% of Wave 1 before touching Wave 2.
   - **Wave 2 (Secondary — Seats 19 to 30):** Alternates and deep replacements if multiple cause excusals occur.
   - **Wave 3 (Reserve — Seats 31+):** Rapid high-level scan only (prior lawsuits, extreme public advocacy, direct party connections) unless heavy hardship excusals push the panel deep.
2. **Standardize a Fast 5-Source Public-Record Pass (5–7 Minutes/Juror):**
   - *Source 1 — Professional & Licensing:* Public employer biography, state professional license boards (medical, engineering, real estate, CPA, legal).
   - *Source 2 — Public Court Dockets:* County/state civil litigation history, small-claims disputes, bankruptcy, or public appellate records (match 3 identifiers strictly!).
   - *Source 3 — Property & Business Filings:* Public Secretary of State LLC/corporate officer registries and public property ownership records (to verify occupation/business-owner experience cleanly).
   - *Source 4 — Public News & Advocacy:* Local newspaper letters to the editor, public civic board minutes, published blogs, or public petitions directly tied to case issues.
   - *Source 5 — Passive Public Social Profiles:* Strictly open public posts compliant with {{ GUIDE_REF('aba-466-passive-internet-vetting') }}.
3. **Enforce Strict 3-Identifier Disambiguation on Every Hit:** Every researcher must populate a mandatory verification column: `ID Match Count (3/3 Verified vs. Unverified)`. Common names (e.g., "John Smith" or "Maria Garcia") routinely trigger false public-record hits—if age, city, and employer/middle initial do not ALL align with the court list, **suppress the finding completely**.
4. **Filter Signal From Noise:** Summarize each juror in **<= 3 crisp bullet lines** focused strictly on case-relevant facts, SJQ consistency, and verifiable experiences—never dump 10 pages of irrelevant vacation posts onto counsel table.

### Associate Consultant Responsibilities

The Associate Consultant acts as Triage Dispatcher: splitting the venire CSV into non-overlapping seat blocks across team members so nobody duplicates Seat 4 while Seat 11 goes unresearched, enforcing the 5–7 minute time cap per juror, auditing every "High Priority" hit for 3-identifier identity accuracy before pushing it into the Lead Consultant's live `voir-dire-board` file, and logging every local scrape file on the post-trial destruction tracker.

### Lead Consultant & Trial Counsel Handoffs

Deliver updates in clean waves rather than waiting for all 60 jurors to finish: hand Wave 1 (Seats 1–18) directly to the Lead Consultant and counsel as soon as complete, followed by Wave 2 before oral questioning resumes. Flag each entry cleanly with `Verified (3/3)` plus one plain-English action tag: `Verify SJQ Discrepancy`, `Explore in Oral Voir Dire`, or `No Adverse Findings`.

### Privilege, Ethics & Court-Rule Checkpoints

Store all working vetting spreadsheets strictly on encrypted local drives (zero personal cloud sync, zero unredacted AI uploads per ABA 512). Never record protected demographic traits, neighborhood stereotypes, or political-party inferences as strike rationales (CCP § 231.7 / GR 37 / ABA 517). Permanently delete raw browser caches, exported public-record PDFs, and juror PII workbooks on counsel's post-selection destruction schedule.

### Concrete Deliverables & Work-Product Artifacts

Rapid triage delivers the Seat-Block Dispatch Roster, Wave 1 & Wave 2 Verified Findings Digest (strictly <= 3 bullets per seat, 3-identifier verified), Pre-Populated Live Voir Dire Strike Grid Import (`venire-panel.csv` schema), and Post-Selection Raw Scrape Purge Log.

## Anti-Patterns, Ethical Risks & Pitfalls

- **Going Down a 40-Minute Rabbit Hole on Seat 48:** Spending half the lunch break researching a juror who has near-zero mathematical chance of entering the box starves Seats 7–15 of critical review.
- **Passing Unverified Name-Collision Hits to Counsel:** If counsel questions Seat 9 in front of 50 jurors about a bankruptcy belonging to someone else, you risk losing credibility with the entire venire!
- **Hoarding Raw Juror Social-Media Scrapes for Months After Trial:** Retaining unnecessary juror PII after trial violates privacy norms and creates severe data-breach exposure.

## Lead Consultant & Trial Team Coordination

Sync Wave 1 completion times directly with the trial paralegal scanning returned SJQs so social/public-record notes merge cleanly into a single unified juror seat row rather than forcing counsel to flip across three mismatched binders. Pair with {{ GUIDE_REF('live-strike-grid-next-in-box-math') }}.

## Verification & Work-Product Readiness Checklist

- [ ] Venire split cleanly by Seat Wave (`1–18`, `19–30`, `31+`) with zero duplicate effort.
- [ ] Every attributed finding verified against at least 3 independent identifiers (Name + Age/City + Employer/Middle Initial).
- [ ] All summaries trimmed to <= 3 objective, case-relevant bullets per seat (zero demographic stereotypes).
- [ ] Encrypted local-only storage verified; zero raw scrapes pasted into external AI tools.
- [ ] Post-trial destruction date calendared for all raw venire files and public-record exports.
