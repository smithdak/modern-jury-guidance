---
name: census-weighting-sampling-margins
description: Applying U.S. Census ACS adult-citizen benchmarks, raking weights, Kish design effects, and accurate margin-of-error reporting for venue surveys and research audits.
category: venue-community-surveys
guide-type: methodology
case-phases:
  - pretrial-research
standards:
  - ASTC Venue Survey Standards
  - AAPOR Transparency Initiative
  - U.S. Census ACS 5-Year Estimates
tools:
  - mock-analyze
  - ethics-scan
experimentalGuide: false
last-verified: 2026-04-01
---

# Census Weighting, Sampling Frames & Margins of Error

## When to Use

Consult this technical guide whenever auditing demographic parity of a mock-trial panel against the trial venue, designing post-stratification weights for a large-sample community attitude survey (`N >= 300`), or reviewing an opposing expert's venue survey declaration for methodological weaknesses.

## Recommended Methodology & Execution

1. **Use Jury-Eligible Citizen Benchmarks—Not Total Population:** Always pull U.S. Census American Community Survey (ACS 5-Year Estimates) tables filtered specifically to **Citizens Aged 18 and Older (CVAP / Citizen Voting-Age Population)** for the exact county or multi-county federal jury division. Using total population (which includes minors and non-citizens) distorts age, education, and ethnicity targets significantly!
2. **Apply Disciplined Iterative Proportional Fitting (Raking) on Large Surveys (`N >= 300`):**
   - Weight on core census dimensions with reliable marginal distributions: Age brackets, Sex, Race/Ethnicity, Educational Attainment (e.g., No College / Some College / Bachelor's+), and County Sub-Region (in multi-county federal divisions).
   - **Cap Extreme Weights:** Trim individual respondent weights cleanly (typically within `[0.30, 3.00]` or `[0.25, 4.00]`) so no single over-weighted respondent distorts survey findings.
   - **Never Weight Tiny Mock Trials (`N < 100`):** Post-stratification weighting on a 36-juror mock trial artificially inflates noise; instead, achieve parity up front via stratified recruitment quotas per {{ GUIDE_REF('venue-matched-recruitment-screeners') }}.
3. **Report Design-Effect-Adjusted Margins of Error (Kish `Deff`):**
   - Standard textbook margin of error (`1.96 * sqrt(0.25 / N)`) assumes an unweighted simple random sample!
   - When weighting is applied, calculate Kish's weighting design effect: `Deff = 1 + (sd(w) / mean(w))^2`, effective sample size `N_eff = N / Deff`, and true adjusted margin of error `MOE_adj = 1.96 * sqrt(0.25 / N_eff)`.
   - Explicitly warn counsel that subgroup margins of error (e.g., `n = 85` respondents within a `N = 400` survey) widen sharply (`+/- 10.6%` or wider!).
4. **Present Both Unweighted and Weighted Side-by-Side:** Showing transparency between unweighted and weighted demographics builds instant credibility with Lead Consultants, trial partners, and reviewing courts.

## Anti-Patterns, Ethical Risks & Pitfalls

- **Reporting Unadjusted Margins on Heavily Weighted Samples:** If extreme weights push `Deff = 2.1`, claiming a `+/- 4.9%` margin on `N = 400` understates actual uncertainty—the true effective sample is `N_eff = 190` (`+/- 7.1%`).
- **Using Voter Registration Rolls Alone When the Court Uses Dual Wheels:** Many jurisdictions draw juries from combined DMV/driver's license + voter registration lists; relying strictly on likely-voter lists misses unregistered eligible jurors (often younger and lower-income).
- **Quoting Margins of Error on Non-Probability Opt-In Panels:** Per AAPOR guidance, non-probability convenience samples do not have true sampling-probability margins of error—report credibility intervals or clear non-probability caveats honestly.

## Lead Consultant & Trial Team Coordination

Provide the Lead Consultant with a concise one-page Census Parity & Weighting Diagnostics table showing ACS adult-citizen targets, achieved sample percentages, weight range (`min / max`), Kish `Deff`, `N_eff`, and adjusted overall/subgroup margins of error before finalizing any venue survey report.

## Verification & Work-Product Readiness Checklist

- [ ] Venue benchmarks sourced strictly from U.S. Census ACS adult U.S. citizen (18+) data for exact court geography.
- [ ] Post-stratification weighting reserved strictly for large surveys (never applied to `N < 100` mock trials).
- [ ] Weight bounds audited and trimmed cleanly (no extreme runaway weights > 4.0).
- [ ] Kish design effect (`Deff`), effective sample size (`N_eff`), and adjusted overall/subgroup margins reported transparently.
- [ ] Both unweighted and weighted demographic comparisons included in methodology appendix.
