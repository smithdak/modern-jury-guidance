---
name: quantitative-qualitative-analysis
description: Integrating quantitative mock-trial statistics with qualitative deliberation transcript coding into accurate, plain-English diagnostic briefs for trial teams.
category: quantitative-qualitative-analysis
guide-type: overview
case-phases:
  - pretrial-research
standards:
  - ASTC Small Group Research Standards
  - ABA Formal Opinion 512
tools:
  - mock-analyze
  - redact
  - scaffold
experimentalGuide: false
last-verified: 2026-04-01
---

# Quantitative & Qualitative Jury Research Analysis

## When to Use

Use this foundational analysis guide immediately after completing a mock trial, focus group, or community attitude survey—when transforming raw Qualtrics/Excel data files and multi-hour video deliberation recordings into disciplined empirical insight for trial counsel.

## Recommended Methodology & Execution

1. **Follow a Strict Two-Stage Mixed-Methods Workflow:**
   - **Stage 1 — Quantitative Triage (`mock-analyze` / SPSS / Jamovi):** Clean coded datasets (`MJ-01`+), audit missing values and straight-lining respondents, calculate individual pre-deliberation vs. post-deliberation verdict shifts, run full outlier-safe damages profiles (Mean, Median, IQR, 10%-Trimmed Mean), and test attitudinal predictors via contingency tables with Cramér's V effect sizes. See {{ GUIDE_REF('crosstab-regression-small-n-rigor') }} and {{ GUIDE_REF('damages-modeling-anchoring-outliers') }}.
   - **Stage 2 — Qualitative Explanation:** Code verbatim deliberation transcripts to uncover *how* jurors connect key facts, *which* exhibits persuaded skeptics, *why* damages jumped or collapsed, and *what* unanswered questions lingered. See {{ GUIDE_REF('thematic-coding-deliberation-transcripts') }}.
2. **Triangulate Numbers Against Quotes Before Making Strategic Claims:** Never report a statistical cross-tab correlation in isolation without verifying whether jurors actually articulated that attitude during deliberations—small samples frequently produce spurious demographic noise!
3. **Translate Every Metric into Plain Litigation English:** Trial partners need to know what changes Opening Statement, Demonstratives, Witness Prep, and *Voir Dire*—not raw `df`, `χ²`, or unlabelled SPSS matrices. Pair every metric with an explicit practical interpretation (*Weak / Moderate / Strong*).
4. **Enforce Deterministic Calculation Integrity:** Compute all statistics deterministically in pure code (`mock-analyze`) or verified statistical packages—never ask a generative LLM to eyeball means, medians, or percentages from raw CSV text.

## Anti-Patterns, Ethical Risks & Pitfalls

- **Letting One Dramatic Video Clip Override the Quantitative Pattern:** A loud outlier juror on video can trick observers in the viewing room into thinking the whole panel agreed—always cross-check individual pre-deliberation ballots first!
- **Overfitting Demographic Profiles from `N = 36`:** Claiming *"Never seat accountants over 50"* because 3 of 4 mock jurors in that cell voted defense is classic small-N noise and risks discriminatory profiling; prioritize attitudinal predictors backed by clear causal themes.
- **Reporting Mean Damages Alone:** A single `$24M` mock-juror anchor can triple the average of a 20-person plaintiff cohort; always report Median, IQR, and 10%-Trimmed Mean alongside the Mean.

## Lead Consultant & Trial Team Coordination

Deliver a clean 1-page quantitative snapshot (`mock-analyze` Research Brief) within 24 hours of research completion, followed by the fully triangulated Theme & Damages Diagnostic Report once verbatim transcript coding finishes. Walk the Lead Consultant through any divergence between individual pre-deliberation ballots and group verdicts so both dynamics are explained candidly to retaining counsel.

## Verification & Work-Product Readiness Checklist

- [ ] Raw dataset cleaned, de-identified (`MJ-01`+), and audited for missing or straight-lined responses.
- [ ] Small-N diagnostic caution banner included whenever `N < 40`.
- [ ] Mean, Median, IQR, and 10%-Trimmed Mean reported for all monetary damages distributions.
- [ ] Quantitative attitudinal predictors validated against verbatim deliberation quotes.
- [ ] All statistics computed deterministically (zero LLM arithmetic estimation).
