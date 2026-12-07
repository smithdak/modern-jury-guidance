# Contributing to Modern Jury Guidance

Thank you for contributing to **Modern Jury Guidance**! We welcome contributions from jury consultants, litigation-support specialists, empirical methodologists, legal-ethics researchers, and open-source engineers.

## Non-Negotiable Contribution Guardrails

1. **100% Open-Source Neutrality & Zero PII:** Never submit real consulting firm names, consultant names, law firm names, client names, real court docket numbers, real juror PII, or personal OS file paths. All examples and fixtures must be clearly marked synthetic.
2. **Strict Ethical Scope Boundary:** Never contribute guidance, prompts, or code that facilitates Unauthorized Practice of Law (UPL), discriminatory peremptory strikes (ABA 517 / Batson / J.E.B. / CA CCP § 231.7 / WA GR 37), *ex parte* juror contact or social-media connection requests (ABA 466), witness testimony scripting, or unredacted LLM ingestion (ABA 512).
3. **Zero Dependencies & Erasable TypeScript:** Never add `dependencies` or `devDependencies` to `package.json`. Keep all TypeScript strictly erasable (`tsconfig.json` `erasableSyntaxOnly: true`).
4. **Never Hand-Edit `skills/`:** Edit source files under `guides/`, `skills-src/`, `standards-data/`, `templates/`, or `src/`, then regenerate via `npm run build` and `npm run build:docs`.

## Playbook Authoring Requirements

- Every playbook in `guides/<category>/<id>.md` must include valid YAML frontmatter (`description <= 220` chars), one H1 heading, all 5 mandatory H2 sections, and valid `{{ GUIDE_REF('target-id') }}` cross-references.
- Operational lifecycle categories (`associate-consultant-workflow`, `mock-trials-focus-groups`, `sjq-voir-dire-design`, `venire-research-social-media`, `jury-selection-batson-compliance`, `trial-monitoring-post-trial`) must include all 4 mandatory H3 subsections (`>= 150` chars each).

## Required Verification Before Opening a Pull Request

```bash
npm run preflight
npm run build:docs
npm run scan:self
```

All checks must pass cleanly with zero validation errors, `0%` unguided vs. `100%` golden eval calibration, all `node:test` tests green, and a `100/100 (A+)` self-scan score.
