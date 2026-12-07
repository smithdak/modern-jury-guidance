---
name: venue-community-surveys
description: Designing probability-sampled venue and community attitude surveys (`N >= 300`) to measure baseline sentiment, pretrial publicity, and comparative venue risk.
category: venue-community-surveys
guide-type: overview
case-phases:
  - pretrial-research
standards:
  - ASTC Venue Survey Standards
  - AAPOR Transparency Initiative
  - FRCP 26(b)(3)
tools:
  - sjq-audit
  - ethics-scan
experimentalGuide: false
last-verified: 2026-04-01
---

# Venue & Community Attitude Surveys Overview

## When to Use

Use this guide when retaining counsel needs empirically representative measurements of a trial venue's baseline attitudes, brand/party reputation, pretrial publicity saturation, or comparative sentiment across potential transfer venues—especially in high-profile criminal prosecutions, environmental/mass tort disputes, or major corporate litigation in a home-town venue.

## Recommended Methodology & Execution

1. **Distinguish Confidential Strategy Surveys vs. Court-Filed Change-of-Venue Surveys:**
   - **Confidential Strategy Surveys (FRCP 26(b)(4)(D)):** Protected attorney work product used strictly internally to gauge venue hostility, inform settlement valuation, and prioritize *voir dire* topics.
   - **Court-Filed Change-of-Venue Surveys:** Subject to intense cross-examination and Daubert/Frye evidentiary scrutiny! If counsel plans to file a survey with the court, retain a **separate, firewalled testifying survey expert** so confidential consulting mock trials remain completely insulated from discovery. See {{ GUIDE_REF('work-product-kovel-privilege-preservation') }} and {{ GUIDE_REF('change-of-venue-empirical-standards') }}.
2. **Enforce Probability-Based Jury-Eligible Sampling (`N >= 300–400` per Venue):** Screen respondents rigorously for statutory jury eligibility in the exact county or multi-county federal division (adult U.S. citizens residing in the court's actual jury wheel—not generic national online convenience panels!).
3. **Use Neutral, Blinded, Non-Leading Instruments:** Begin with general community/lawsuit attitudes before introducing unprompted (unaided) and prompted (aided) case recognition questions so early items never contaminate later answers. Run every item through `sjq-audit`.
4. **Weight Carefully & Report True Margins of Error:** Apply documented post-stratification raking weights against current ACS 5-Year adult-citizen census benchmarks and report both unweighted and weighted distributions plus design-effect-adjusted margins of error. See {{ GUIDE_REF('census-weighting-sampling-margins') }}.

## Anti-Patterns, Ethical Risks & Pitfalls

- **Presenting a Small-N Mock Trial (`N = 36`) as a Venue Survey:** Courts routinely reject convenience small-group mock trials as proof of community prejudice; venue quantification requires large-sample probability methods (`N >= 300`).
- **Using Cheap Opt-In Click-Farm Panels for Court Filings:** Unverified online survey panels with bots and non-resident respondents collapse immediately under opposing expert scrutiny.
- **Leading Recognition Questions:** Asking *"Have you heard about the tragic corporate negligence scandal at [Company]?"* injects severe bias into pretrial publicity measures and destroys admissibility.

## Lead Consultant & Trial Team Coordination

At scoping, confirm immediately with the Lead Consultant and retaining counsel whether the survey is strictly confidential work product OR potentially discoverable for a venue motion, as that single decision dictates vendor choice, expert firewalling, questionnaire neutrality rigor, and disposition-code logging. Coordinate media tracking via {{ GUIDE_REF('pretrial-publicity-media-content-analysis') }}.

## Verification & Work-Product Readiness Checklist

- [ ] Confidential vs. court-filed evidentiary status confirmed in writing with retaining counsel before launch.
- [ ] Sample frame matches exact statutory jury-eligible geography (county or federal court division).
- [ ] Questionnaire separates unaided recognition, aided recognition, and prejudgment without leading cues.
- [ ] Minimum target sample (`N >= 300` per venue) and dual-mode / multi-frame sampling plan documented.
- [ ] Complete AAPOR disposition codes, weighting parameters, and design-effect margins prepared.
