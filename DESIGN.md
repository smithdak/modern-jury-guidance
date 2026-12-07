# Design System — Courtroom Editorial Authority (`DESIGN.md`)

## 1. Visual World & Aesthetic Philosophy

**Modern Jury Guidance** inhabits the visual world of **"Courtroom Editorial Authority"**—the calm, legible, high-trust aesthetic of a finely printed federal trial binder paired with modern courtroom instrumentation. It is designed to look credible on a laptop at counsel table, readable in dim courthouse lighting (dark mode), and clean when printed for a lead consultant's war-room binder.

### Core Principles
1. **Zero Cognitive Noise Under Courtroom Pressure:** During live *voir dire*, an Associate Jury Consultant has seconds—not minutes—to see who enters the jury box next and whether a proposed strike reason triggers a CCP § 231.7 or ABA 517 red flag. Every visual element must earn its space.
2. **Plain-English Litigation Language:** Never surface developer jargon (`BM25`, `SARIF`, `CLI`, `JSON`, `RegEx`, `RRF`) on primary controls, badges, or empty states. Speak the language of trial teams: *"Scrub Juror PII & Privilege Before AI"*, *"Load 36-Juror Synthetic Mock Trial"*, *"Check Strike Reasons (Batson / CCP § 231.7)"*, *"Next Juror Entering Box"*, *"Download Word Draft (.doc)"*.
3. **100% Offline & Self-Contained:** Zero external CSS frameworks, zero web-font CDNs, zero icon fonts, zero analytics. Every icon is crisp inline vector SVG; every font uses calibrated native system stacks.

---

## 2. Color Tokens & Contrast Standards

Native `color-scheme: light dark` with explicit `[data-theme="light"]` and `[data-theme="dark"]` switching.

### Light Theme (Warm Parchment / Ivory Canvas)
| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--bg-canvas` | `#f8f6f2` | Primary warm ivory canvas | Base |
| `--bg-surface` | `#ffffff` | Crisp paper elevated card / workspace surface | Base |
| `--bg-subtle` | `#f1ede6` | Secondary recessed panel / table header / input wells | Base |
| `--border-hairline` | `#dcd5c9` | Quiet structural hairline dividers | 1.5:1+ |
| `--border-strong` | `#b8ae9e` | Interactive control borders & focus edges | 3:1+ |
| `--ink-primary` | `#161a22` | Primary body text & headings | **15.8:1** on `#ffffff` (>= 12:1) |
| `--ink-secondary` | `#4a5260` | Metadata, captions, secondary labels | **7.1:1** on `#ffffff` (>= 4.5:1) |
| `--accent-navy` | `#1e3a5f` | Primary courtroom navy action & active state | **11.1:1** with white text |
| `--accent-navy-hover` | `#162c49` | Deepened navy hover state | **13.5:1** |
| `--accent-brass` | `#855700` | Burnished brass secondary highlight & caution | **5.9:1** on `#ffffff` |

### Dark Theme (Obsidian Courtroom Low-Glare)
| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--bg-canvas` | `#0f1116` | Deep obsidian canvas | Base |
| `--bg-surface` | `#171b24` | Elevated courtroom card surface | Base |
| `--bg-subtle` | `#1f2532` | Input wells & recessed panels | Base |
| `--border-hairline` | `#2b3344` | Subtle card & row hairlines | — |
| `--border-strong` | `#414d66` | Interactive control boundaries | — |
| `--ink-primary` | `#f2f0eb` | Primary ink | **15.2:1** on `#171b24` (>= 12:1) |
| `--ink-secondary` | `#a6b0c3` | Secondary metadata ink | **7.4:1** on `#171b24` (>= 4.5:1) |
| `--accent-navy` | `#7aa2d4` | High-legibility courtroom blue accent | **7.2:1** on `#171b24` |
| `--accent-brass` | `#e5b567` | Burnished brass highlight | **9.6:1** on `#171b24` |

### Semantic Juror & Compliance Badges
| Meaning | Light Ink | Light Surface | Dark Ink | Dark Surface |
|---|---|---|---|---|
| **Keep / Compliant / Pass** | `#0f5132` | `#e6f4ec` | `#7ee0a8` | `#102d1e` |
| **Caution / Review / Watch** | `#855700` | `#fdf4e0` | `#f0c46c` | `#31250b` |
| **Strike / Violation / High Risk** | `#991b1b` | `#fceaea` | `#f59b9b` | `#361414` |
| **Alternate / Neutral Info** | `#1e3a5f` | `#eaf0f8` | `#9cc0ec` | `#14243b` |

---

## 3. Typography & Numeric Precision

- **UI & Editorial Sans:** `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
- **Tabular Monospace (Data, Codes, Citations):** `ui-monospace, "Cascadia Code", "SF Mono", Consolas, Menlo, monospace`
- **Prose Reading Measure:** `max-width: 65ch` on playbook articles and reference prose for comfortable reading without eye fatigue.
- **Tabular Numerals (`font-variant-numeric: tabular-nums`):** Mandatory on every readiness score (`0–100`), verdict percentage, damages figure, chi-square/Cramér's V metric, remaining strike counter, and juror seat number so numbers align vertically and never jitter when values change.

---

## 4. Layout, Responsive Discipline & Mobile-First Zero-Overflow

- **Top Navigation:** Single-row sticky translucent navigation bar (`backdrop-filter: blur(16px) saturate(160%)` with solid `prefers-reduced-transparency` fallback) switching cleanly between the 5 top-level modes plus Quick Jump (`Ctrl+K` / `/`):
  1. **Overview** (welcoming editorial landing experience with live interactive engine previews for *Strike Guard*, *PII Scrub*, and *Mock Trial*, a 5-tool task launcher, an interactive 7-phase trial consulting lifecycle map, and direct reference links)
  2. **Workbench** (5 subtabs: *Scrub Before AI*, *Mock Trial Analyzer*, *Live Voir Dire Strike Grid*, *SJQ & Survey Linter*, *Work-Product Builder*)
  3. **Playbooks (50)** (instant search, Case Phase & Category filters, live match counts, sticky On-This-Page TOC, clickable cross-references, 1-click Copy-for-AI)
  4. **Ethics** (2026 ASTC / ABA 466 / 512 / 517 / CCP § 231.7 / GR 37 / FRCP 26 reference cards & presumptively invalid strike-reason lookup)
  5. **Auditor (34)** (live text ethics/privilege auditor + filterable 34-rule catalog)
- **Zero Horizontal Overflow Guarantee:** `document.documentElement.scrollWidth === window.innerWidth` (`0px` overflow) at desktop (`1280x800`) and mobile (`390x844`) across every tab and subtab.
- **Mobile (`<= 768px`) Ergonomics:**
  - Single-row horizontally scrollable sticky tab strip (`overflow-x: auto; scrollbar-width: none`) without wrapping into tall multi-line bars.
  - Responsive stacked card-tables (`td[data-label]::before`) so venire rosters, cross-tab tables, and rule catalogs stack cleanly without horizontal page overflow.
  - `font-size: 16px` minimum on all `<input>`, `<select>`, and `<textarea>` elements on mobile (prevents iOS Safari auto-zoom).
  - `min-height: 44px; min-width: 44px` tap targets on all interactive buttons, tabs, and seat controls.
- **Trial Binder Print Mode (`@media print`):** Hides navigation chrome and interactive controls; expands active playbook, research brief, or work-product draft into clean black-on-white typography with clear privilege headers.

---

## 5. Motion Craft, Touch Fidelity & Accessibility

- **Calibrated Easing Triad:** Inspired by Emil Kowalski's interaction craft—strong custom curves (`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for entrances/presses/exits, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` for on-screen state morphs such as the `clip-path` segmented switcher, and `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`), with UI transitions under `250ms` and Sonner-style interruptible toasts at `400ms ease`.
- **Frequency-Gated Motion & Press Feedback:** Pressable controls respond immediately on `:active` (`transform: scale(0.97)`), keyboard-triggered Quick Jump (`Ctrl+K` / `/`) opens instantaneously with `0ms` duration, and hero choreography runs once on initial entry without blocking interaction.
- **Mobile-Native & Zero-CLS Floor:** Capability-gated hover rules (`@media (hover: hover) and (pointer: fine)`), `touch-action: manipulation`, `viewport-fit=cover` safe-area padding, synchronized `<meta name="theme-color">`, `scrollbar-gutter: stable`, widest-label stacked copy buttons (`.btn-label-stack`), and `user-select: none` scoped strictly to controls.
- **Strict Ban on `transition: all`:** Every CSS transition explicitly names its animated properties (`transform`, `opacity`, `clip-path`, `background-color`, `border-color`, `color`) to avoid layout thrashing and unintended visual artifacts.
- **Reduced Motion & Transparency:** `@media (prefers-reduced-motion: reduce)` preserves gentle `150ms–160ms` opacity transitions while removing positional/scale movement; `@media (prefers-reduced-transparency: reduce)` switches sticky chrome to solid opaque surfaces.
- **Keyboard & Screen Reader Accessibility:** Visible `2px solid var(--accent-navy)` `:focus-visible` outlines, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`), `role="tablist"` / `role="tab"` / `aria-selected` / `aria-live="polite"` status announcements, `Intl.PluralRules` count formatting, and zero reliance on `innerHTML` (100% DOM node construction via `document.createElement` and `textContent`).

---

## 6. Craft Floor Bans (Enforced Design Guardrails)

To keep the interface calm, editorial, and unmistakably high-craft, the following clichés are explicitly banned:
1. **No kicker labels above headings** (no tiny uppercase eyebrow tags stacked on top of every `h1`/`h2`/`h3`).
2. **No gradient text** (`background-clip: text` decorative headlines are banned).
3. **No nested cards inside cards** (flatten hierarchy with hairline rules, whitespace, and subtle tonal wells instead of Russian-doll boxed containers).
4. **No one-sided colored accent bars on rounded boxes** (never put `border-left: 4px solid ...` on a `border-radius` card; use clean full borders, semantic pills, or structural hairlines).
5. **No emoji icons** (every icon is a custom minimal `16px–20px` inline SVG with `stroke="currentColor"` and `aria-hidden="true"`).
