---
name: aba-517-non-discriminatory-strike-records
description: Implementing ABA Formal Opinion 517 (July 9, 2025) ethical obligations, eliminating consultant/AI scapegoating, and building verifiable non-discriminatory strike records.
category: jury-selection-batson-compliance
guide-type: operational-playbook
case-phases:
  - voir-dire
standards:
  - ABA Formal Opinion 517 (July 9, 2025)
  - ABA Model Rule 8.4(g)
  - Batson v. Kentucky
  - California CCP § 231.7
tools:
  - voir-dire-board
  - ethics-scan
  - scaffold
experimentalGuide: false
last-verified: 2026-04-01
---

# ABA Formal Opinion 517 & Non-Discriminatory Strike Records

## When to Use

Use this ethics playbook whenever designing juror rating sheets, scoring venire members, using analytical tools during *voir dire*, or documenting peremptory strike recommendations for retaining counsel. **ABA Formal Opinion 517** (issued July 9, 2025) directly transforms how trial lawyers and jury consultants must record and justify every peremptory challenge.

## Recommended Methodology & Execution

1. **Internalize the Core Mandate of ABA Formal Opinion 517 (July 9, 2025):**
   - Exercising a peremptory strike based on protected traits (race, sex, religion, national origin, ethnicity, disability, age, sexual orientation, gender identity, socioeconomic status, or marital status under Model Rule 8.4(g)) is an **independent ethical violation**—even if opposing counsel never raises a *Batson* objection and even if the judge permits the strike!
   - **No Consultant or AI Shield:** ABA Formal Opinion 517 explicitly confirms that counsel CANNOT evade ethical responsibility by stating *"Our jury consultant recommended striking this juror"* or *"Our AI/predictive model flagged this seat."* Both counsel and consultants assisting counsel must ensure every recommendation rests on verifiable, lawful, non-discriminatory facts!
2. **Build a Verifiable Three-Part Neutral Strike Record for Every Strike:**
   - **Part 1 — Seat & Source Identifier:** Exact Seat #, Badge #, SJQ Item #, or Oral Voir Dire timestamp.
   - **Part 2 — Verbatim Juror Statement or Concrete Fact:** Exact quoted words or verified factual experience (e.g., *"Stated in oral voir dire: 'In my claims-adjusting job I assume injury demands are padded before seeing proof'"*).
   - **Part 3 — Specific Case Nexus:** Plain-English explanation tying that concrete statement directly to an issue in *this* trial (liability burden, damages instruction, direct industry conflict, or personal analogue).
3. **Purge Demographic Profiling & "Black-Box Scores" From Consulting Deliverables:** Never assign unexplained composite "black-box" numerical grades without transparent underlying attitudinal factors, and never include protected-class demographic variables as inputs to strike-scoring algorithms or profile memos.
4. **Proactively Escalate Suspect Strike Requests:** If a client representative or attorney asks to strike a juror based on demographic intuition, age/gender stereotypes, or vague discomfort (*"I don't like the look of Seat 12"*), respectfully decline to endorse the strike and advise counsel that the record lacks a verifiable, lawful neutral basis under ABA Formal Opinion 517.

### Associate Consultant Responsibilities

The Associate Consultant enforces transparent, quote-anchored record hygiene across every selection spreadsheet: verifying that every row marked for strike in `voir-dire-board` contains all three required neutral-record fields (Seat/Source + Verbatim Quote + Case Nexus), scanning all written jury-profile memos and strike sheets with `ethics-scan` to block demographic-only rationales or consultant/AI scapegoating phrasing, and auditing black-box scoring spreadsheets to guarantee zero demographic inputs are weighted.

### Lead Consultant & Trial Counsel Handoffs

Include an explicit **ABA Formal Opinion 517 Compliance Statement** on page 1 of every `juror-profile-executive-memo.md` clarifying that all risk clusters derive strictly from verifiable case attitudes and life experiences—not protected demographics—and walk trial counsel through the verbatim three-part neutral strike record for every top strike target prior to returning to the courtroom after recess.

### Privilege, Ethics & Court-Rule Checkpoints

Never write shorthand notes like *"Consultant recommends strike — red profile"* or *"AI risk model 92%"* in strike-reason columns; if a court inspects counsel's strike record during a *Batson* / CCP § 231.7 inquiry, opaque consultant/AI shorthand provides zero lawful justification and directly triggers ABA Formal Opinion 517 scrutiny. Maintain strict attorney work-product custody over raw working notes while ensuring every articulated strike rationale stands cleanly on verifiable courtroom facts.

### Concrete Deliverables & Work-Product Artifacts

ABA 517 compliance produces the Transparent Attitudinal Scoring Rubric (zero demographic weights), Three-Part Verbatim Neutral Strike Record (`voir-dire-board` export), Executive Juror Profile Memo (`juror-profile-executive-memo.md`) with explicit ABA 517 Scope Statement, and Pre-Selection `ethics-scan` Audit Clearance.

## Anti-Patterns, Ethical Risks & Pitfalls

- **"Because Our Jury Consultant Flagged Them":** Explicitly rejected by ABA Formal Opinion 517; counsel must know and verify the concrete, lawful, case-specific reason behind every strike.
- **Demographic-Only Strike Notes:** Writing *"Young single nurse — strike"* without any case-specific attitudinal admission violates both ABA 517 and CCP § 231.7.
- **Unexplained Numeric Risk Scores:** Handing counsel a spreadsheet saying `Seat 9 = Score 1/10 (STRIKE)` without the verbatim quote and case-nexus rationale invites lazy, indefensible strike announcements.

## Lead Consultant & Trial Team Coordination

Sync this record protocol directly with {{ GUIDE_REF('batson-jeb-ccp-231-7-gr-37-compliance') }} and {{ GUIDE_REF('aba-512-ai-governance-litigation') }} so every human and tool-assisted workflow maintains transparent, record-anchored accountability.

## Verification & Work-Product Readiness Checklist

- [ ] Zero protected demographic traits or proxies used in juror scoring models or profile memos.
- [ ] Every recommended peremptory strike records Seat/Source + Verbatim Quote + Case Nexus.
- [ ] Zero reliance on *"consultant recommended"* or *"AI model score"* as standalone strike rationales.
- [ ] Juror Profile Memo and strike sheets pass `ethics-scan` with zero `batson-bias-compliance` findings.
- [ ] Trial counsel briefed on independent ethical duty under ABA Formal Opinion 517 even absent opposing objection.
