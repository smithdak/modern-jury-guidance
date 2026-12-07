# Governance — Modern Jury Guidance

## Decision-Making Model

**Modern Jury Guidance** operates under an open, meritocratic, neutrality-first governance model dedicated to advancing ethical, empirically rigorous, zero-code-accessible jury consulting practices.

## Roles

- **Contributors:** Anyone submitting issue reports, playbook refinements, statutory updates (e.g., new state objective-observer jury rules), scanner rule improvements, or bug fixes.
- **Maintainers:** Stewards responsible for reviewing pull requests against our non-negotiable ethical scope boundary, zero-dependency architecture, open-source neutrality, and automated test/eval gates.

## Statutory & Ethics Review Cadence

Because jury selection statutes, ABA formal opinions, and local federal/state court rules evolve continuously:
- All structured datasets in `standards-data/` carry an explicit `lastVerified` date.
- Major legal/ethics updates (such as new state adoptions of GR 37 / CCP § 231.7-style objective observer rules or new ABA formal opinions) require primary statutory/opinion citations, updated offline evaluation tasks in `evals/tasks.ts`, and passing CI checks before merge.

## Conflict-of-Interest Neutrality Policy

No corporate firm, commercial vendor, or litigation party may use this repository for promotional branding, proprietary methodology lock-in, or partisan trial advocacy. All standards are cited neutrally from public legal and professional authorities.
