---
name: aba-512-ai-governance-litigation
description: Operationalizing ABA Formal Opinion 512 for Associate Jury Consultants using Claude, ChatGPT, Copilot, or local AI workflows without leaking juror PII or privilege.
category: foundations-ethics-privilege
guide-type: ethics-standard
case-phases:
  - intake
  - pretrial-research
  - voir-dire
  - trial
  - post-trial
standards:
  - ABA Formal Opinion 512
  - ABA Model Rule 1.1
  - ABA Model Rule 1.6
  - ABA Model Rule 5.3
tools:
  - redact
  - ethics-scan
experimentalGuide: false
last-verified: 2026-04-01
---

# ABA Formal Opinion 512 & AI Governance in Jury Consulting

## When to Use

Follow this playbook before using any generative AI assistant (Claude, ChatGPT, Microsoft Copilot, Gemini, or local agent tools) to summarize deliberation transcripts, cluster open-ended survey responses, brainstorm neutral Supplemental Juror Questionnaire (SJQ) phrasing, or check readability.

## Recommended Methodology & Execution

1. **Default Rule — Local-First Before Any External Prompt:** Under ABA Formal Opinion 512 (July 29, 2024), attorneys and their nonlawyer assistants (Model Rule 5.3) owe strict duties of competence (Rule 1.1) and confidentiality (Rule 1.6) when using generative AI. Never paste raw venire rosters, juror names, SSNs, DOBs, street addresses, phone numbers, email addresses, social-media handles, real case captions, or court docket numbers into any consumer or non-enterprise LLM.
2. **Mandatory Offline Scrubbing Workflow (`redact`):** Before touching an external AI interface, run the text locally through the offline **Scrub Before AI** workbench tool (`redact`). Verify that every juror name is mapped to a deterministic placeholder (`[JUROR-01]`), all PII and docket numbers are masked, and the top banner reads `PRIVILEGE_WORK_PRODUCT_CHECK: REDACTED`. See {{ GUIDE_REF('work-product-kovel-privilege-preservation') }}.
3. **Counsel Authorization & Enterprise Zero-Retention Terms:** Confirm with retaining counsel which AI platforms are approved under the client's outside-counsel guidelines (OCGs). Many corporate clients strictly ban generative AI on their matters or restrict usage exclusively to enterprise zero-data-retention (ZDR) tenants with model training disabled.
4. **Independent Human Verification (Zero Unchecked Hallucinations):** Never paste AI-generated legal citations, statutory summaries, or statistical claims directly into a memo for trial counsel. Verify every statutory reference against primary text or the offline 2026 Ethics & Statutes dataset, and verify every quantitative number directly from pure deterministic calculations (`mock-analyze` or SPSS/Jamovi). See {{ GUIDE_REF('quantitative-qualitative-analysis') }}.
5. **Never Outsource Strike Decisions to AI Scores:** Under ABA Formal Opinion 517, neither counsel nor consultants may defend a peremptory strike by citing an "AI model risk score" or "predictive juror algorithm." Every strike rationale must rest on human-verified, non-discriminatory verbatim record facts. See {{ GUIDE_REF('aba-517-non-discriminatory-strike-records') }}.

## Anti-Patterns, Ethical Risks & Pitfalls

- **Pasting Full Venire Spreadsheets into Web Chatbots:** Uploading a court-issued Excel venire roster with juror addresses and birthdates to a free-tier web chatbot violates Model Rule 1.6, court juror-privacy orders, and outside-counsel data security mandates.
- **Using AI to Generate "Hidden" Demographic Proxies:** Prompting an LLM to infer juror race, ethnicity, religion, or political party from names or ZIP codes to rank peremptory strikes violates Batson, CCP § 231.7, GR 37, and ABA Formal Opinion 517.
- **Trusting LLM Arithmetic on Mock-Trial CSVs:** Large language models frequently hallucinate averages, medians, or percentages when summarizing tabular text; always compute statistics deterministically using pure code (`mock-analyze`) or verified statistical software.
- **Hiding AI Usage from the Lead Consultant:** Always disclose AI-assisted drafting or coding steps to the Lead Consultant during quality review so supervisory obligations under Model Rule 5.3 are fulfilled.

## Lead Consultant & Trial Team Coordination

At case kickoff, ask the Lead Consultant to confirm client OCG restrictions on generative AI in writing. Document approved tools in the case intake checklist, use local offline tools (`docs/index.html` running in browser RAM) for all PII-bearing work, and preserve redacted prompts/outputs inside the privileged matter folder when AI is used for blinded thematic synthesis.

## Verification & Work-Product Readiness Checklist

- [ ] Client outside-counsel guidelines (OCGs) verified regarding generative AI restrictions.
- [ ] All text scrubbed offline with `redact` and stamped `PRIVILEGE_WORK_PRODUCT_CHECK: REDACTED` prior to any external AI prompt.
- [ ] Zero juror names, contact details, docket numbers, or unredacted party names appear in AI prompt history.
- [ ] All statistics computed deterministically (never estimated by an LLM) and all statutory citations independently verified.
- [ ] Lead Consultant reviewed and approved final AI-assisted work product prior to delivery to retaining counsel.
