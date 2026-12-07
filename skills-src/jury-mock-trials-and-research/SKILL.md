---
name: jury-mock-trials-and-research
description: Mock trials, focus groups, blinded census-matched recruitment screeners, small-N quant/qual analysis, outlier-safe damages modeling, and venue surveys.
version: 1.0.0
license: Apache-2.0
---

# Jury Mock Trials, Focus Groups & Empirical Research Skill

## Scope & Core Playbooks

Invoke this domain skill for pre-trial empirical jury research, survey psychometrics, deliberation coding, and venue attitude surveys:
- Mock Trial & Focus Group Operations (`mock-trials-focus-groups`, `research-design-stimulus-balance`, `venue-matched-recruitment-screeners`, `live-moderation-deliberation-capture`, `remote-vs-inperson-jury-research`)
- Quantitative & Qualitative Analysis (`quantitative-qualitative-analysis`, `survey-design-scale-psychometrics`, `crosstab-regression-small-n-rigor`, `thematic-coding-deliberation-transcripts`, `damages-modeling-anchoring-outliers`)
- Venue & Community Surveys (`venue-community-surveys`, `change-of-venue-empirical-standards`, `pretrial-publicity-media-content-analysis`, `census-weighting-sampling-margins`)

## Mandatory Methodological Guardrails

1. Always enforce **Small-N Statistical Cautions** when `N < 40` (never quote probability margins of error on convenience mock trials).
2. Always compute and display **Mean, Median, IQR (25th–75th pct), and 10%-Trimmed Mean** damages side by side and flag Tukey outliers (`> Q3 + 1.5 * IQR`).
3. Maintain strict **sponsor blinding** with 6+ neutral decoy companies in recruitment screeners, replace real participant names with coded IDs (`MJ-01`+), and firewall all mock-trial deliverables from testifying experts under FRCP 26(a)(2).
4. Compute all statistics deterministically via `node skills/modern-jury-guidance/modern-jury.mjs mock-analyze <csv>` rather than estimating numbers via LLM text generation.
