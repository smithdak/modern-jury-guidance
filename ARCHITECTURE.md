# Architecture — Modern Jury Guidance

## 1. Architectural Invariants

1. **Zero Runtime & Zero Development Dependencies:** `package.json` contains neither `dependencies` nor `devDependencies`. All code relies exclusively on Node.js `>=22.0.0` built-in modules (`node:fs`, `node:path`, `node:os`, `node:zlib`, `node:crypto`, `node:module`, `node:test`, `node:assert/strict`, `node:child_process`, `node:url`).
2. **Erasable TypeScript Only:** Every `.ts` file under `src/`, `evals/`, and `tests/` adheres strictly to TypeScript's `"erasableSyntaxOnly": true` and `"allowImportingTsExtensions": true` rules (no `enum`, no `namespace`, no constructor parameter properties, explicit relative `.ts` imports). Node.js executes `.ts` directly during development/testing, and `src/build/build-dist.ts` strips types via `node:module` `stripTypeScriptTypes(source, { mode: "strip" })` while rewriting relative `.ts` specifiers to `.mjs`.
3. **100% Generated `skills/` Directory:** `skills/` is never hand-edited. `npm run build` regenerates all 6 skill packs (`skills/modern-jury-guidance/` plus 5 domain skill packs), transpiles `src/` into `skills/modern-jury-guidance/lib/**/*.mjs`, creates the executable entry point `skills/modern-jury-guidance/modern-jury.mjs`, copies bundled standards/templates, and builds the deterministic hybrid search index `skills/modern-jury-guidance/index.json.gz`.
4. **100% Offline, Local-First & Zero Telemetry:** Zero outbound network calls exist in runtime CLI or browser code. Telemetry is structurally nonexistent and `.mjgrc` `"telemetry": false`, `--telemetry=false`, and `DISABLE_TELEMETRY=1` are explicitly parsed and honored.
5. **Exact Parity Between Browser Workbench & CLI:** The five automation engines (`redact`, `mock-analyze`, `voir-dire-board`, `sjq-audit`, `scaffold`) and 34-rule ethics scanner (`ethics-scan`) are compiled directly from their single-source-of-truth TypeScript implementations under `src/` into both `skills/modern-jury-guidance/lib/**/*.mjs` (CLI) and `docs/engines.js` (`window.__MJG_ENGINES__` for `docs/index.html`) via `stripTypeScriptTypes`, guaranteeing 100% mathematical and behavioral parity with zero duplicated engine logic.

---

## 2. Deterministic Local Hybrid Search (`src/rag/`)

The offline retrieval engine combines lexical and vector-space ranking with zero external libraries:

1. **Tokenization & Normalization (`src/utils/text.ts`):** Lowercases, strips punctuation while preserving legal/statute citations (`231.7`, `gr-37`, `aba-517`, `26(b)(3)`), filters common English stopwords, and applies deterministic lightweight suffix stemming.
2. **Okapi BM25 (`k1 = 1.5`, `b = 0.75`):** Indexes title/heading terms (weighted boost), tags/standards metadata, and body chunks across all 50 playbooks and 4 structured standards datasets.
3. **Sublinear TF-IDF Cosine Similarity:** Computes sublinear term weights `1 + ln(tf)` multiplied by smoothed IDF `ln((N + 1) / (df + 1)) + 1`, L2-normalized per document for cosine similarity against query vectors.
4. **Reciprocal Rank Fusion (`k = 60`):** Fuses BM25 and TF-IDF rankings via `score(d) = 1 / (60 + rank_bm25(d)) + 1 / (60 + rank_tfidf(d))` with deterministic lexicographic ID tie-breaking.
5. **Deterministic `.json.gz` Serialization:** Keys and postings lists are sorted lexicographically prior to `zlib.gzipSync()`. Header timestamp bytes (`4..7`) are zeroed and the OS byte is forced to Unix (`compressed[9] = 3`) so repeated builds across Windows, macOS, and Linux produce byte-for-byte identical SHA-256 hashes.
6. **Policy Banners & Temp-File Spill:** `retrieve` loads `.mjgrc` to prepend jurisdiction and practice-area ethics banners (e.g., CA CCP § 231.7 civil expansion, WA GR 37, ABA 466/512/517). If CLI output exceeds `9.5 KB` (`9728` bytes), full output automatically spills to a deterministic temporary file under `os.tmpdir()` and prints a concise digest + file path for context-conscious AI agents.

---

## 3. 34-Rule Ethics, Privilege, Bias-Compliance & Methodology Scanner (`src/scanner/`)

Each rule declares:
- Unique `id`, `category` (5 categories: `privilege-confidentiality`, `batson-bias-compliance`, `social-media-ex-parte`, `research-methodology`, `deliverable-quality-scope`), `severity` (`critical` | `high` | `medium` | `low`), `weight`, `authority` (e.g., ABA 517, CCP § 231.7, ASTC), `title`, `explanation`, and `remediation`.
- **`keepWhen` detectors:** Deterministic regex/token patterns matching risky language, unredacted PII, invalid strike rationales, or methodological flaws.
- **`dropWhen` false-positive guards:** Contextual negation, prohibition, citation, and documentation-framing guards (e.g., suppressing rules when text explicitly warns *"Never justify a strike based on..."* or cites appellate case law such as *Batson v. Kentucky* in an educational playbook).
- **Scoring (`0–100`, Grade `A+`–`F`):** Starts at 100 and deducts weighted penalties per unique rule/finding (capped cleanly at 0): `A+` (98–100), `A` (93–97), `A-` (90–92), `B+` (87–89), `B` (83–86), `B-` (80–82), `C+` (77–79), `C` (73–76), `C-` (70–72), `D` (60–69), `F` (<60).
- **Outputs:** Plain text, JSON, Markdown, and **SARIF 2.1.0** (compatible with GitHub Code Scanning via `action.yml`).

---

## 4. Five Zero-Code Automation Engines (`src/engines/`)

| Engine | Module | Core Pure-TS Algorithms |
|---|---|---|
| `redact` | `src/engines/redact.ts` | Deterministic juror-name mapping (`[JUROR-01]`), SSN/DOB/address/phone/email/social-handle/docket masking, `PRIVILEGE_WORK_PRODUCT_CHECK: REDACTED` stamping |
| `mock-analyze` | `src/engines/mock-analyze.ts` | RFC 4180 CSV parsing, Mean/Median/IQR/10%-Trimmed Mean, IQR Tukey outlier detection, 2xK contingency Chi-Square (`χ²`), regularized upper incomplete gamma p-value approximation, Cramér's V effect size, small-N (`n < 40`) caution banners |
| `voir-dire-board` | `src/engines/voir-dire-board.ts` | Seat-order seating simulator (Active Box, Alternates, Remaining Panel), live Next-In-Box projection across cause challenges & peremptory strikes, real-time Batson / CCP § 231.7 / GR 37 / ABA 517 rationale guard |
| `sjq-audit` | `src/engines/sjq-audit.ts` | Leading/loaded phrasing detector, double-barreled item splitter, judicial-strike privacy detector, cause-challenge commitment probe check, Flesch-Kincaid Grade Level readability & juror completion time estimator |
| `scaffold` | `src/engines/scaffold.ts` | Loads all 10 `templates/*.md` pre-stamped `PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT`, substitutes metadata fields cleanly, emits Markdown and Microsoft Word-compatible `.doc` HTML |

---

## 5. Offline Browser Workbench Build Pipeline (`src/build/build-docs.ts`)

To run identically on **GitHub Pages (`https://`)** and when **double-clicked offline (`file://`)** (where browsers block `fetch('./data.json')` due to CORS restrictions on `file://` origins):
- `build-docs.ts` emits **both** `docs/data.json` (for tooling/GitHub Pages/parity tests) **and** `docs/data.js` (`window.__MJG_DOCS_DATA__ = ...`), plus `docs/engines.js` (`window.__MJG_ENGINES__`, compiled directly from `src/` pure TypeScript modules via `stripTypeScriptTypes` for exact CLI parity with zero duplication).
- `docs/index.html` loads `./data.js` and `./engines.js` via local relative `<script>` tags with zero external URLs, zero external fonts, and zero `innerHTML` usage (all dynamic DOM updates use `document.createElement`, `textContent`, and `replaceChildren`).
- `build-docs.ts` also generates SEO and agent-discovery assets: `docs/robots.txt`, `docs/sitemap.xml`, and `docs/llms.txt`.

---

## 6. Multi-Ecosystem Agent Packaging (10 Ecosystems · 12 Manifests · 6 Skill Packs)

Authoring sources live in `guides/SKILL.md` (core) and `skills-src/<pack>/SKILL.md` (5 domain packs). `npm run build` generates `skills/` and `npm run validate` enforces strict version, name, and skill-path parity across all **12 manifests spanning 10 ecosystems**:

1. `package.json` (`bin`, `contributes.chatSkills`, `pi.skills`) — npm / VS Code Copilot / Pi
2. `plugin.json` — Universal Open Plugin
3. `gemini-extension.json` — Google Gemini CLI
4. `kimi.plugin.json` — Kimi Agent
5. `.claude-plugin/plugin.json` — Claude Code Plugin
6. `.claude-plugin/marketplace.json` — Claude Code Marketplace
7. `.cursor-plugin/plugin.json` — Cursor Plugin
8. `.cursor-plugin/marketplace.json` — Cursor Marketplace
9. `.codex-plugin/plugin.json` — OpenAI Codex Plugin
10. `.agents/skills.json` — Open `.agents` Standard
11. `.github/plugin/plugin.json` — GitHub Copilot Plugin
12. `.grok-plugin/plugin.json` — Grok Plugin
