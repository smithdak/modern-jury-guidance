---
name: batson-jeb-ccp-231-7-gr-37-compliance
description: Complying with Batson v. Kentucky, J.E.B. v. Alabama, California CCP § 231.7 (expanded to civil trials Jan 1, 2026), and Washington GR 37 objective-observer strike rules.
category: jury-selection-batson-compliance
guide-type: operational-playbook
case-phases:
  - voir-dire
standards:
  - Batson v. Kentucky (1986)
  - J.E.B. v. Alabama (1994)
  - California CCP § 231.7 (Civil Expansion Jan 1, 2026)
  - Washington GR 37
  - ABA Formal Opinion 517
tools:
  - voir-dire-board
  - ethics-scan
experimentalGuide: false
last-verified: 2026-04-01
---

# Batson, J.E.B., California CCP § 231.7 & Washington GR 37 Compliance

## When to Use

Apply this non-negotiable legal compliance playbook during every jury selection nationwide—and treat it as **mandatory statutory law** in California state courts (where **CCP § 231.7 expanded from criminal to ALL civil trials effective January 1, 2026**) and Washington state courts (**GR 37** in civil and criminal trials), as well as states adopting objective-observer reforms.

## Recommended Methodology & Execution

1. **Understand the Paradigm Shift From Purposeful Intent to the Objective Observer:**
   - Traditional *Batson v. Kentucky* (race) and *J.E.B. v. Alabama* (gender) require proving *purposeful* discrimination under a three-step burden-shifting test.
   - **California CCP § 231.7** and **Washington GR 37** fundamentally raise the bar: a peremptory challenge MUST be denied if an **objective observer**—defined as someone aware that implicit, institutional, and unconscious biases exist—could view a cognizable protected characteristic (race, ethnicity, gender, gender identity, sexual orientation, national origin, or religion under CCP § 231.7) as a factor in the strike, **even with zero proof of conscious bad intent!**
2. **Eliminate All Presumptively Invalid Strike Rationales (`ccp-231-7-presumptively-invalid-reasons.json`):** Never propose or document a peremptory strike based on ANY historically discriminatory proxy, including:
   - Expressing distrust of, or negative experiences with, law enforcement or the legal system (`§ 231.7(e)(1)` / `GR 37(h)(i)`).
   - Expressing belief that police engage in racial profiling or criminal laws are enforced unfairly (`§ 231.7(e)(2)`).
   - Having a close relationship with people stopped, arrested, or convicted of a crime (`§ 231.7(e)(3)`).
   - Living in a "high-crime" or specific zip-code neighborhood (`§ 231.7(e)(4)`).
   - Marital status, unmarried parenthood, or receipt of public assistance (`§ 231.7(e)(5)-(6)`).
   - Not being a native English speaker, having an accent, or speaking another language (`§ 231.7(e)(7)-(8)`).
   - Dress, attire, hairstyles, or personal appearance (`§ 231.7(e)(9)`).
   - Blanket occupational stereotypes, lack of formal education, or unemployment (`§ 231.7(e)(10)-(11)`).
   - Rapport with another juror of the same cognizable group, or transportation/financial hardship concerns (`§ 231.7(e)(12)-(13)`).
3. **Enforce Strict Demeanor Corroboration Rules (`§ 231.7(g)` / `GR 37(i)`):** Subjective body-language claims (*"avoided eye contact"*, *"crossed arms"*, *"hostile posture"*, *"seemed bored"*, *"bad vibe"*) are presumptively invalid UNLESS: (a) the trial judge or opposing counsel **contemporaneously confirms on the record** that the specific behavior actually occurred, AND (b) counsel demonstrates specifically why that behavior impairs fairness in the case.
4. **Run Real-Time Comparative Juror Audits:** Before finalizing any strike, check every kept seated juror in `voir-dire-board`: if Seat 8 (kept) gave substantially the same SJQ answer or expressed the same attitude as Seat 11 (proposed strike), flag the inconsistency immediately—comparative disparity is fatal under both *Batson* (*Miller-El*) and CCP § 231.7!

### Associate Consultant Responsibilities

The Associate Consultant runs every single proposed strike rationale through the real-time **Batson / CCP § 231.7 / GR 37 / ABA 517 Compliance Guard** inside `voir-dire-board` before counsel speaks, maintains a contemporaneous comparative-juror matrix verifying uniform treatment of identical answers across seated and struck seats, immediately flags any presumptively invalid proxy or uncorroborated demeanor phrase in bold red warning, and assists counsel in anchoring valid strikes strictly to case-specific verbal admissions or SJQ answers.

### Lead Consultant & Trial Counsel Handoffs

Deliver a calm, firm compliance check to the Lead Consultant and trial counsel *before* a strike is announced: *"Flag on Seat 11: the draft note says 'avoided eye contact and distrusts courts.' Under CA CCP § 231.7 (active in civil trials as of Jan 1, 2026), both reasons are presumptively invalid without judicial corroboration and clear-and-convincing case nexus. Do we have a concrete case-specific verbal quote—such as inability to follow the contract-damages instruction—or should we keep Seat 11?"*

### Privilege, Ethics & Court-Rule Checkpoints

Note carefully that **CCP § 231.7** applies in California civil trials starting January 1, 2026 AND expands protected categories beyond race to cover race, ethnicity, gender, gender identity, sexual orientation, national origin, and religious affiliation! Remedies for a sustained violation include seating the struck juror, quashing the entire venire, forfeiting strikes, or reversible appellate error (`de novo` review on appeal!). Pair with {{ GUIDE_REF('aba-517-non-discriminatory-strike-records') }}.

### Concrete Deliverables & Work-Product Artifacts

Compliance execution produces the Real-Time Strike-Reason Audit Log inside `voir-dire-board`, Comparative Juror Parity Checklist (tracking identical answers across kept vs. struck seats), Verbatim Case-Nexus Strike Record (Seat # + SJQ Q# + Exact Oral Quote), and Laminated CCP § 231.7 / GR 37 Presumptively Invalid Quick-Check Card at counsel table.

## Anti-Patterns, Ethical Risks & Pitfalls

- **Treating CCP § 231.7 as "Criminal Only":** California's civil-trial sunset expired—effective January 1, 2026, CCP § 231.7 governs California civil jury selection directly!
- **Relying on "Gut Feeling" or Uncorroborated Eye-Contact Claims:** Under CCP § 231.7(g) and GR 37(i), uncorroborated demeanor reasons trigger automatic presumption of invalidity.
- **Disparate Probing During Oral Voir Dire:** Asking a protected-class juror probing skepticism questions while failing to ask the same question of another juror who checked the exact same SJQ box creates fatal evidence of pretext.

## Lead Consultant & Trial Team Coordination

Brief the entire trial team—especially out-of-state lead trial partners trying a case in California or Washington—on objective-observer rules and the full presumptively invalid list at least one week before jury selection so nobody improvises a fatal demeanor reason at the lectern.

## Verification & Work-Product Readiness Checklist

- [ ] Trial team briefed on applicable *Batson*, *J.E.B.*, CCP § 231.7 (civil & criminal), GR 37, and ABA 517 rules.
- [ ] Every proposed strike checked against the 13 presumptively invalid categories in `ccp-231-7-presumptively-invalid-reasons.json`.
- [ ] Zero uncorroborated demeanor/body-language rationales used without judge/opposing record confirmation and case nexus.
- [ ] Comparative juror parity audited against all kept seated jurors prior to exercising each strike.
- [ ] Every exercised strike backed by exact Seat #, SJQ item, and verbatim case-specific quote.
