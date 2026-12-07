---
name: crosstab-regression-small-n-rigor
description: Conducting rigorous chi-square cross-tabs, Cramér's V effect-size screening, and regression diagnostics on small-N mock-trial datasets without statistical overclaiming.
category: quantitative-qualitative-analysis
guide-type: methodology
case-phases:
  - pretrial-research
standards:
  - ASTC Small Group Research Standards
tools:
  - mock-analyze
  - ethics-scan
experimentalGuide: false
last-verified: 2026-04-01
---

# Cross-Tabulation, Regression & Small-N Statistical Rigor

## When to Use

Consult this guide whenever analyzing a mock-trial CSV in `mock-analyze`, SPSS, Jamovi, or Excel—especially when sample sizes sit between `N = 24` and `N = 60` and trial counsel asks *"Which juror types hurt us most?"*

## Recommended Methodology & Execution

1. **Enforce Small-N Sample Guardrails Automatically:**
   - `N <= 23`: **Qualitative Diagnostic Only.** Report raw counts (e.g., *"9 of 18 mock jurors"*), NEVER standalone percentages or regression models!
   - `24 <= N <= 39`: **Small-N Caution Tier.** Report counts alongside percentages (`21 of 36, 58.3%`), display an explicit small-N caution banner, prioritize effect sizes (Cramér's V) over p-values alone, and treat findings as directional hypotheses validated by deliberation quotes.
   - `N >= 40`: **Moderate Empirical Screening.** Contingency tables and parsimonious 2–3 variable logistic models become more stable, though still non-probability convenience samples rather than census-weighted venue polls (`N >= 300`).
2. **Evaluate Contingency Tables Properly (Chi-Square + Cramér's V + Cell Counts):**
   - Inspect minimum expected cell counts before interpreting Pearson's chi-square (`χ²`): when expected counts fall below `5` in more than 20% of cells, flag sparse cells (or collapse sparse 5-point Likert rows cleanly into meaningful 2–3 tier bands such as *Low / Moderate / High*).
   - Prioritize **Cramér's V** effect size in plain English:
     - `< 0.10`: Negligible — ignore for *voir dire*.
     - `0.10 – 0.25`: Weak / Directional — require strong deliberation-quote corroboration.
     - `0.25 – 0.45`: Moderate — strong candidate for SJQ & oral *voir dire* probing.
     - `> 0.45`: Strong — top attitudinal driver for cause-challenge and theme testing.
3. **Avoid Multi-Variable Regression Overfitting:** Follow the classic events-per-variable rule (`>= 10` minority-verdict jurors per predictor variable in logistic regression). With `N = 36` (say 15 Defense vs. 21 Plaintiff), running an 8-variable regression produces mathematically meaningless overfit coefficients! Focus on bivariate attitudinal screens + qualitative triangulation instead.
4. **Never Test Protected Demographic Traits as Strike Targets:** Focus predictor screening strictly on case-relevant attitudes, life experiences, and belief constructs—never use race, gender, religion, or protected proxies to build strike profiles (ABA Formal Opinion 517 / CCP § 231.7 / GR 37).

## Anti-Patterns, Ethical Risks & Pitfalls

- **Quoting a "Margin of Error" on a Mock Trial:** Margins of error apply strictly to probability-sampled venue surveys (`N >= 300+`), never convenience-recruited mock trials (`N = 24–48`). See {{ GUIDE_REF('census-weighting-sampling-margins') }}.
- **p-Hacking 40 Cross-Tabs Until One Hits `p < 0.05`:** Running 40 bivariate tests at alpha = 0.05 guarantees ~2 pure false positives by chance alone. Require both reasonable effect size AND qualitative deliberation logic.
- **Ignoring Panel Clustering:** Treating 36 post-deliberation jurors as 36 independent observations ignores group-deliberation dependency—always run primary individual predictor cross-tabs on **pre-deliberation** ballots!

## Lead Consultant & Trial Team Coordination

Present cross-tab findings to the Lead Consultant in a clean ranked table showing predictor name, exact counts (`n/N`), Cramér's V plain-English tier, sparse-cell warning flag, and one verbatim deliberation quote confirming the behavioral mechanism. Pair with {{ GUIDE_REF('thematic-coding-deliberation-transcripts') }}.

## Verification & Work-Product Readiness Checklist

- [ ] Primary predictor cross-tabs executed on **pre-deliberation** individual ballots (uncontaminated by group conformity).
- [ ] Raw counts (`n/N`) reported alongside percentages, with automatic Small-N caution banner when `N < 40`.
- [ ] Sparse expected cell counts (`< 5`) flagged before citing chi-square significance.
- [ ] Plain-English Cramér's V effect-size tiers reported alongside corroborating deliberation quotes.
- [ ] Zero protected demographic traits used as strike-profile predictors.
