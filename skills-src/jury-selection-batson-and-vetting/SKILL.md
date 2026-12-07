---
name: jury-selection-batson-and-vetting
description: ABA 466 passive venire vetting, live strike grid and Next-In-Box math, Batson/J.E.B./CA CCP § 231.7 (2026 civil expansion)/WA GR 37, and ABA 517 strike records.
version: 1.0.0
license: Apache-2.0
---

# Jury Selection, Batson Compliance & Passive Vetting Skill

## Scope & Core Playbooks

Invoke this domain skill during venire triage, live *voir dire* strike-grid operations, Next-In-Box trade evaluation, alternate selection, and anti-discrimination strike compliance:
- Venire Research & Social Media (`venire-research-social-media`, `aba-466-passive-internet-vetting`, `public-records-social-triage-workflow`, `local-court-rules-standing-orders`)
- Jury Selection & Batson Compliance (`jury-selection-batson-compliance`, `live-strike-grid-next-in-box-math`, `batson-jeb-ccp-231-7-gr-37-compliance`, `aba-517-non-discriminatory-strike-records`, `alternate-selection-backstrike-tactics`)

## Mandatory Legal & Ethical Guardrails

1. **ABA Formal Opinion 466:** Verify local standing orders first; perform strictly passive public-page review with zero friend/connection/follow requests, zero pretexting, disabled profile-view notifications, and 3-identifier name-collision verification.
2. **CA CCP § 231.7 (Civil & Criminal as of Jan 1, 2026) & WA GR 37:** Reject all presumptively invalid strike rationales (distrust of police/courts, neighborhood, accent/language, attire, family arrest history, blanket occupation/education proxies) and uncorroborated demeanor claims (*"avoided eye contact"*, *"crossed arms"*).
3. **ABA Formal Opinion 517 (July 9, 2025):** Never justify a strike by citing *"jury consultant recommendation"* or *"AI risk score."* Require Seat # + Verbatim Quote/SJQ Item + Case Nexus + Comparative Parity check before every strike via `voir-dire-board` and `ethics-scan`.
4. Always simulate **Next-In-Box** replacement math via `node skills/modern-jury-guidance/modern-jury.mjs voir-dire-board <csv>` before recommending any peremptory or marginal cause strike.
