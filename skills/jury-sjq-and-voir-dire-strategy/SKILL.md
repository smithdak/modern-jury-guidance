---
name: jury-sjq-and-voir-dire-strategy
description: Supplemental Juror Questionnaire (SJQ) craft, open-ended oral voir dire outlines, cause-challenge lock-in loops, and federal/state/Arizona procedural adaptation.
version: 1.0.0
license: Apache-2.0
---

# SJQ Craft & Oral Voir Dire Strategy Skill

## Scope & Core Playbooks

Invoke this domain skill when drafting or auditing Supplemental Juror Questionnaires (SJQs), preparing open-ended oral *voir dire* outlines, or planning cause-challenge lock-ins across federal, state, and cause-only (Arizona) courts:
- `sjq-voir-dire-design`
- `supplemental-juror-questionnaire-craft`
- `oral-voir-dire-open-ended-questioning`
- `cause-challenge-rehabilitation-loops`
- `federal-vs-state-time-limited-voir-dire`

## Mandatory Execution Guardrails

1. Audit every draft SJQ and survey instrument via `node skills/modern-jury-guidance/modern-jury.mjs sjq-audit <file>` to eliminate leading/loaded wording, double-barreled items, privacy traps (politics, religion, irrelevant psychiatric questions), and readability spikes (`<= Grade 9`, `<= 20 min`).
2. Keep the clean court-submission SJQ draft strictly separated from internal privileged scoring keys (`PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT`).
3. Structure oral *voir dire* around an **80% juror / 20% counsel** talk ratio using open-ended scaling loops and disciplined 4-step cause-challenge lock-ins before rehabilitation.
4. Maintain uniform questioning parity across all demographics to safeguard *Batson*, CCP § 231.7, GR 37, and ABA Formal Opinion 517 compliance.
