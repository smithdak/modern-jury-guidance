---
name: survey-design-scale-psychometrics
description: Crafting reliable, unbiased mock-trial questionnaires, Likert attitude scales, and verdict ballots with sound psychometric hygiene and zero leading items.
category: quantitative-qualitative-analysis
guide-type: methodology
case-phases:
  - pretrial-research
standards:
  - ASTC Practice Guidelines
  - AAPOR Best Practices
tools:
  - sjq-audit
  - mock-analyze
experimentalGuide: false
last-verified: 2026-04-01
---

# Survey Design & Scale Psychometrics

## When to Use

Apply this methodological guide whenever authoring pre-trial juror background surveys, mock-trial pre/post-deliberation ballots, theme-testing scales, or community venue questionnaires in Qualtrics, SurveyMonkey, or paper packets.

## Recommended Methodology & Execution

1. **Choose Scale Anchors Deliberately:**
   - Use **balanced 5-point or 7-point Likert scales** (*Strongly Disagree* to *Strongly Agree*) when measuring general case-relevant attitudes (e.g., corporate skepticism, regulatory trust, personal responsibility). Label every scale point clearly rather than endpoints alone to boost response reliability.
   - Use **forced-choice paired trade-offs** (*"Which statement comes closer to your honest view: Statement A or Statement B?"*) on high-social-desirability items where everyone would otherwise click *"Neutral"* or *"Agree."*
   - Use **even-numbered 6-point verdict leaning scales** (*1 = Strongly Defense* through *6 = Strongly Plaintiff*) alongside a crisp binary verdict choice so you measure both verdict direction AND conviction strength.
2. **Prevent Acquiescence & Order Bias:**
   - Mix item polarity (include both plaintiff-leaning and defense-leaning attitude items) so "yea-sayers" who click *Strongly Agree* down every row are immediately detected during data cleaning.
   - Randomize attitude battery item order in Qualtrics and alternate which side's arguments appear first in split-cell testing where feasible.
3. **Eliminate Leading, Loaded & Double-Barreled Wording:** Run every draft questionnaire through `sjq-audit` before fielding. Split any prompt combining two distinct ideas (*"Do you think the company was negligent and that damages should be capped?"*) into two crisp single-construct items.
4. **Embed Open-Ended "Why" Prompts Directly After Key Ballots:** Immediately after asking for a verdict choice and damages number, ask: *"In two or three sentences, what single fact or exhibit mattered most to your decision?"* This captures uncontaminated private reasoning before group deliberation begins.
5. **Pre-Test Completion Time & Readability:** Keep mock-trial background questionnaires under 10 minutes (target Flesch-Kincaid <= Grade 8–9) so jurors stay mentally sharp for the substantive case presentations.

## Anti-Patterns, Ethical Risks & Pitfalls

- **Unbalanced Response Scales:** Offering three positive options (*Very Good / Good / Fair*) and only one negative option (*Poor*) systematically biases results and destroys empirical credibility.
- **Triggering Survey Fatigue Before Presentations:** Asking 120 demographic and psychometric items before a mock trial begins exhausts participants and causes straight-lining on critical verdict forms later in the day.
- **Changing Verdict Question Wording Mid-Study:** Altering scale anchors between Research Round 1 and Round 2 prevents valid longitudinal comparison across iterations.

## Lead Consultant & Trial Team Coordination

Walk the Lead Consultant through the exact mapping between every background attitude item and a concrete trial decision (e.g., *"Item Q14 tests regulatory deference so we know whether FDA clearance helps defense liability AND translates cleanly to SJQ Q7"*). Cut any "nice-to-know" question that does not inform case framing, damages strategy, or *voir dire* selection.

## Verification & Work-Product Readiness Checklist

- [ ] Every questionnaire item measures one single construct (zero double-barreled wording).
- [ ] Response scales use balanced anchors with clear labels and mixed polarity to catch straight-lining.
- [ ] Pre-deliberation ballot includes verdict choice, leaning intensity, damages figure, and open-ended rationale.
- [ ] Instrument audited with `sjq-audit` for readability (<= Grade 9) and realistic completion time.
- [ ] Qualtrics/paper skip logic and coded juror ID fields (`MJ-01`+) QA-tested end-to-end before research day.
