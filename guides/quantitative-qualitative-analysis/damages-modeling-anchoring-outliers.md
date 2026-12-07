---
name: damages-modeling-anchoring-outliers
description: Analyzing mock-trial damages distributions with medians, IQRs, 10%-trimmed means, outlier diagnostics, and psychological anchor testing to avoid distorted valuation.
category: quantitative-qualitative-analysis
guide-type: methodology
case-phases:
  - pretrial-research
standards:
  - ASTC Small Group Research Standards
tools:
  - mock-analyze
  - ethics-scan
  - scaffold
experimentalGuide: false
last-verified: 2026-04-01
---

# Damages Modeling, Anchoring & Outlier Rigor

## When to Use

Consult this guide whenever analyzing monetary awards from mock trials or focus groups, advising counsel on damages presentation framing, evaluating defense counter-anchor strategies, or auditing a damages summary table before client presentation.

## Recommended Methodology & Execution

1. **Always Report the Four-Metric Robust Damages Suite (`mock-analyze`):**
   - **Median (50th Percentile):** Primary center metric—completely immune to single runaway anchors.
   - **Interquartile Range (IQR: 25th to 75th Percentile):** Shows the middle 50% consensus band where most plaintiff-verdict jurors actually cluster.
   - **10%-Trimmed Mean:** Drops the highest 10% and lowest 10% awards to deliver a balanced average resistant to extreme outliers.
   - **Arithmetic Mean (Average):** Reported strictly *alongside* the three robust metrics—with an automatic skew alert whenever `Mean / Median > 1.35` or Tukey fences (`Q3 + 1.5 * IQR`) flag extreme outliers.
2. **Separate "Liability-Only" vs. "All-Juror Expected Value" Cleanly:** Always display two distinct tables:
   - **Conditional Damages (Plaintiff-Verdict Jurors Only):** Shows what damages look like *if* liability is found.
   - **Unconditional Distribution (Including Defense $0 Votes):** Shows overall risk exposure including defense verdicts—never silently blend `$0` defense votes into a mean without labeling it clearly!
3. **Decompose Economic vs. Non-Economic & Punitive Drivers:** Track separately how jurors calculate documented medical/wage/contract figures versus pain-and-suffering multipliers and punitive anger. Note whether jurors accepted itemized life-care plans or rejected perceived "inflated" anchors.
4. **Analyze First-Anchor Dynamics in Deliberations:** Record the exact first dollar figure spoken aloud in each deliberation room. Empirical research consistently shows initial numeric anchors pull group compromises strongly unless countered with a credible, itemized alternative structure.

## Anti-Patterns, Ethical Risks & Pitfalls

- **Reporting Mean Damages Alone:** If 19 plaintiff jurors award `$1.5M–$2.5M` and 2 outlier jurors write `$20M` and `$24M`, reporting *"Average award: $4.2M"* wildly misrepresents consensus valuation and distorts settlement strategy.
- **Treating Mock-Trial Dollars as Guaranteed Trial Valuation:** Mock jurors deliberate in 75 minutes without multi-week trial fatigue or judicial remittitur; frame damages ranges honestly as **directional anchoring and risk-tier diagnostics**, never guaranteed verdicts.
- **Ignoring the Backlash Threshold on Anchoring:** Overly aggressive plaintiff anchors without itemized grounding can trigger severe credibility backlash among moderate jurors—and defense refusal to offer *any* alternative damages logic can leave plaintiff's high anchor completely uncontested if liability falls.

## Lead Consultant & Trial Team Coordination

Present damages findings visually with clear tabular alignment (`tabular-nums`), explicit outlier callouts (explaining *why* coded outlier jurors `MJ-06` and `MJ-22` chose punitive figures via verbatim quotes), and separate economic vs. non-economic medians. Coordinate damages framing adjustments directly with {{ GUIDE_REF('opening-closing-narrative-testing') }} and {{ GUIDE_REF('juror-decision-models-cognitive-biases') }}.

## Verification & Work-Product Readiness Checklist

- [ ] Mean, Median, IQR (25th–75th pct), and 10%-Trimmed Mean all reported side by side.
- [ ] Tukey outliers (`> Q3 + 1.5 * IQR`) flagged and explained via coded juror verbatim quotes.
- [ ] Conditional (plaintiff-verdict only) and unconditional (including `$0` defense votes) distributions cleanly separated.
- [ ] Economic vs. non-economic/punitive components analyzed separately where collected.
- [ ] Clear diagnostic disclaimer included (no verdict guarantee or UPL settlement directive).
