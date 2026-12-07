import fs from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadAllGuides, loadAllTemplates } from "../rag/corpus.ts";
import { COMPLIANCE_RULES } from "../scanner/rules.ts";
import { parseYamlFrontmatter, validateGuideFrontmatter } from "../utils/frontmatter.ts";
import { validateGuideRefs } from "../utils/guide-refs.ts";
import { renderDocsHtml } from "./docs-template.ts";

const EXPECTED_GUIDES_BY_CATEGORY: Record<string, string[]> = {
  "foundations-ethics-privilege": [
    "foundations-ethics-privilege",
    "astc-professional-standards-code",
    "work-product-kovel-privilege-preservation",
    "aba-512-ai-governance-litigation",
    "upl-and-consulting-scope-boundary",
  ],
  "associate-consultant-workflow": [
    "associate-consultant-workflow",
    "case-intake-conflict-checks-ndas",
    "supporting-lead-consultants-trial-teams",
    "trial-war-room-logistics-checklists",
  ],
  "mock-trials-focus-groups": [
    "mock-trials-focus-groups",
    "research-design-stimulus-balance",
    "venue-matched-recruitment-screeners",
    "live-moderation-deliberation-capture",
    "remote-vs-inperson-jury-research",
  ],
  "quantitative-qualitative-analysis": [
    "quantitative-qualitative-analysis",
    "survey-design-scale-psychometrics",
    "crosstab-regression-small-n-rigor",
    "thematic-coding-deliberation-transcripts",
    "damages-modeling-anchoring-outliers",
  ],
  "venue-community-surveys": [
    "venue-community-surveys",
    "change-of-venue-empirical-standards",
    "pretrial-publicity-media-content-analysis",
    "census-weighting-sampling-margins",
  ],
  "sjq-voir-dire-design": [
    "sjq-voir-dire-design",
    "supplemental-juror-questionnaire-craft",
    "oral-voir-dire-open-ended-questioning",
    "cause-challenge-rehabilitation-loops",
    "federal-vs-state-time-limited-voir-dire",
  ],
  "venire-research-social-media": [
    "venire-research-social-media",
    "aba-466-passive-internet-vetting",
    "public-records-social-triage-workflow",
    "local-court-rules-standing-orders",
  ],
  "jury-selection-batson-compliance": [
    "jury-selection-batson-compliance",
    "live-strike-grid-next-in-box-math",
    "batson-jeb-ccp-231-7-gr-37-compliance",
    "aba-517-non-discriminatory-strike-records",
    "alternate-selection-backstrike-tactics",
  ],
  "case-themes-storytelling-graphics": [
    "case-themes-storytelling-graphics",
    "juror-decision-models-cognitive-biases",
    "opening-closing-narrative-testing",
    "demonstratives-timelines-visual-persuasion",
  ],
  "witness-preparation-testimony": [
    "witness-preparation-testimony",
    "deposition-vs-trial-witness-coaching",
    "corporate-30b6-and-expert-witness-prep",
    "video-feedback-nonverbal-credibility",
  ],
  "trial-monitoring-post-trial": [
    "trial-monitoring-post-trial",
    "shadow-jury-design-daily-debriefs",
    "in-court-juror-observation-notes",
    "midtrial-theme-and-closing-pivots",
    "post-trial-juror-interviews-ethics",
  ],
};

const OPERATIONAL_LIFECYCLE_CATEGORIES = new Set([
  "associate-consultant-workflow",
  "mock-trials-focus-groups",
  "sjq-voir-dire-design",
  "venire-research-social-media",
  "jury-selection-batson-compliance",
  "trial-monitoring-post-trial",
]);

const MANDATORY_H2_SECTIONS = [
  "## When to Use",
  "## Recommended Methodology & Execution",
  "## Anti-Patterns, Ethical Risks & Pitfalls",
  "## Lead Consultant & Trial Team Coordination",
  "## Verification & Work-Product Readiness Checklist",
];

const MANDATORY_OPERATIONAL_H3 = [
  "### Associate Consultant Responsibilities",
  "### Lead Consultant & Trial Counsel Handoffs",
  "### Privilege, Ethics & Court-Rule Checkpoints",
  "### Concrete Deliverables & Work-Product Artifacts",
];

const EXPECTED_STANDARDS_FILES = [
  "ethics-and-statutes-2026.json",
  "ccp-231-7-presumptively-invalid-reasons.json",
  "sjq-question-bank-modules.json",
  "mock-trial-statistical-thresholds.json",
];

const EXPECTED_TEMPLATES = [
  "mock-trial-recruit-spec.md",
  "sjq-draft-template.md",
  "oral-voir-dire-outline.md",
  "venire-vetting-protocol.md",
  "juror-profile-executive-memo.md",
  "deliberation-coding-sheet.md",
  "witness-prep-assessment.md",
  "theme-and-damages-report.md",
  "shadow-jury-daily-debrief.md",
  "post-trial-interview-guide.md",
];

export const ALL_12_MANIFESTS = [
  "package.json",
  "plugin.json",
  "gemini-extension.json",
  "kimi.plugin.json",
  ".claude-plugin/plugin.json",
  ".claude-plugin/marketplace.json",
  ".cursor-plugin/plugin.json",
  ".cursor-plugin/marketplace.json",
  ".codex-plugin/plugin.json",
  ".agents/skills.json",
  ".github/plugin/plugin.json",
  ".grok-plugin/plugin.json",
];

const EXPECTED_SKILL_PACKS = [
  "modern-jury-guidance",
  "jury-mock-trials-and-research",
  "jury-sjq-and-voir-dire-strategy",
  "jury-selection-batson-and-vetting",
  "jury-witness-prep-and-themes",
  "jury-ethics-privilege-and-trial-ops",
];

function collectTsFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const files: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectTsFiles(full));
    } else if (entry.isFile() && entry.name.endsWith(".ts")) {
      files.push(full);
    }
  }
  return files;
}

export function validateRepo(repoRoot: string): { errors: string[]; checksPassed: number } {
  const errors: string[] = [];
  let checksPassed = 0;

  // 1. package.json zero dependencies invariant
  const pkgPath = path.join(repoRoot, "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8")) as Record<string, unknown>;
  if ("dependencies" in pkg || "devDependencies" in pkg) {
    errors.push("package.json MUST NOT contain 'dependencies' or 'devDependencies'.");
  } else {
    checksPassed += 1;
  }

  // 2. tsconfig.json strict erasable syntax invariant
  const tsconfigPath = path.join(repoRoot, "tsconfig.json");
  const tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, "utf8")) as {
    compilerOptions?: Record<string, unknown>;
  };
  const co = tsconfig.compilerOptions ?? {};
  if (
    co["strict"] !== true ||
    co["erasableSyntaxOnly"] !== true ||
    co["allowImportingTsExtensions"] !== true
  ) {
    errors.push(
      "tsconfig.json must set strict: true, erasableSyntaxOnly: true, allowImportingTsExtensions: true."
    );
  } else {
    checksPassed += 1;
  }

  // 3. Verify all .ts files are strictly erasable TypeScript
  const tsFiles = [
    ...collectTsFiles(path.join(repoRoot, "src")),
    ...collectTsFiles(path.join(repoRoot, "evals")),
    ...collectTsFiles(path.join(repoRoot, "tests")),
  ];
  for (const tf of tsFiles) {
    try {
      const code = fs.readFileSync(tf, "utf8");
      stripTypeScriptTypes(code, { mode: "strip" });
      checksPassed += 1;
    } catch (err) {
      errors.push(
        `Non-erasable TypeScript syntax in ${path.relative(repoRoot, tf)}: ${err instanceof Error ? err.message : String(err)}`
      );
    }
  }

  // 4. Validate all 50 guides across 11 categories
  const guides = loadAllGuides(repoRoot);
  const allExpectedIds = new Set<string>();
  for (const [cat, ids] of Object.entries(EXPECTED_GUIDES_BY_CATEGORY)) {
    for (const id of ids) {
      allExpectedIds.add(id);
      const expectedFile = path.join(repoRoot, "guides", cat, `${id}.md`);
      if (!fs.existsSync(expectedFile)) {
        errors.push(`Missing required guide: guides/${cat}/${id}.md`);
      }
    }
  }
  if (guides.length !== 50) {
    errors.push(`Expected exactly 50 guides, found ${guides.length}.`);
  } else {
    checksPassed += 1;
  }

  const guideIdSet = new Set(guides.map((g) => g.id));

  for (const guide of guides) {
    const { data, body, errors: yamlErrors } = parseYamlFrontmatter(guide.rawContent);
    for (const e of yamlErrors) {
      errors.push(`${guide.relativePath}: ${e}`);
    }
    const { errors: fmErrors } = validateGuideFrontmatter(
      data,
      guide.id,
      guide.frontmatter.category
    );
    for (const e of fmErrors) {
      errors.push(`${guide.relativePath}: ${e}`);
    }

    const lines = body.replace(/\r\n/g, "\n").split("\n");
    const h1Count = lines.filter((l) => /^#\s+/.test(l)).length;
    if (h1Count !== 1) {
      errors.push(`${guide.relativePath}: Expected exactly 1 H1 heading, found ${h1Count}.`);
    }

    for (const h2 of MANDATORY_H2_SECTIONS) {
      if (!lines.some((l) => l.trim() === h2)) {
        errors.push(`${guide.relativePath}: Missing mandatory section '${h2}'.`);
      }
    }

    if (OPERATIONAL_LIFECYCLE_CATEGORIES.has(guide.frontmatter.category)) {
      for (const h3 of MANDATORY_OPERATIONAL_H3) {
        const idx = lines.findIndex((l) => l.trim() === h3);
        if (idx === -1) {
          errors.push(`${guide.relativePath}: Missing mandatory operational H3 '${h3}'.`);
          continue;
        }
        const sectionLines: string[] = [];
        for (let j = idx + 1; j < lines.length; j += 1) {
          if (/^#{1,3}\s+/.test(lines[j]!.trim())) break;
          sectionLines.push(lines[j]!);
        }
        const contentLen = sectionLines.join("\n").trim().length;
        if (contentLen < 150) {
          errors.push(
            `${guide.relativePath}: Section '${h3}' is only ${contentLen} chars (minimum 150 chars required).`
          );
        }
      }
    }

    const refErrors = validateGuideRefs(body, guideIdSet);
    for (const re of refErrors) {
      errors.push(`${guide.relativePath}: ${re}`);
    }

    checksPassed += 1;
  }

  // 5. Validate 4 standards datasets
  for (const sf of EXPECTED_STANDARDS_FILES) {
    const full = path.join(repoRoot, "standards-data", sf);
    if (!fs.existsSync(full)) {
      errors.push(`Missing required standards dataset: standards-data/${sf}`);
    } else {
      try {
        JSON.parse(fs.readFileSync(full, "utf8"));
        checksPassed += 1;
      } catch (err) {
        errors.push(`Invalid JSON in standards-data/${sf}: ${String(err)}`);
      }
    }
  }

  // 6. Validate 10 work-product templates
  const templates = loadAllTemplates(repoRoot);
  if (templates.length !== 10) {
    errors.push(`Expected 10 work-product templates, found ${templates.length}.`);
  }
  for (const tf of EXPECTED_TEMPLATES) {
    const full = path.join(repoRoot, "templates", tf);
    if (!fs.existsSync(full)) {
      errors.push(`Missing required template: templates/${tf}`);
      continue;
    }
    const content = fs.readFileSync(full, "utf8");
    if (!content.includes("PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT")) {
      errors.push(`templates/${tf}: Missing required privilege legend stamp.`);
    } else {
      checksPassed += 1;
    }
  }

  // 7. Validate 34 compliance rules distribution
  if (COMPLIANCE_RULES.length !== 34) {
    errors.push(`Expected 34 compliance rules, found ${COMPLIANCE_RULES.length}.`);
  }
  const expectedCounts: Record<string, number> = {
    "privilege-confidentiality": 7,
    "batson-bias-compliance": 8,
    "social-media-ex-parte": 6,
    "research-methodology": 7,
    "deliverable-quality-scope": 6,
  };
  const actualCounts: Record<string, number> = {};
  const ruleIds = new Set<string>();
  for (const r of COMPLIANCE_RULES) {
    if (ruleIds.has(r.id)) errors.push(`Duplicate rule ID: ${r.id}`);
    ruleIds.add(r.id);
    actualCounts[r.category] = (actualCounts[r.category] ?? 0) + 1;
    if (r.keepWhen.length === 0) errors.push(`Rule ${r.id} has empty keepWhen.`);
    if (r.dropWhen.length === 0) errors.push(`Rule ${r.id} has empty dropWhen.`);
  }
  for (const [cat, expected] of Object.entries(expectedCounts)) {
    if ((actualCounts[cat] ?? 0) !== expected) {
      errors.push(`Rule category '${cat}': expected ${expected} rules, found ${actualCounts[cat] ?? 0}.`);
    } else {
      checksPassed += 1;
    }
  }

  // 8. Validate 12 manifests parity across 10 ecosystems
  const baseName = String(pkg["name"]);
  const baseVersion = String(pkg["version"]);
  const baseDesc = String(pkg["description"]);
  const baseLicense = String(pkg["license"]);

  for (const relManifest of ALL_12_MANIFESTS) {
    const full = path.join(repoRoot, relManifest);
    if (!fs.existsSync(full)) {
      errors.push(`Missing ecosystem manifest: ${relManifest}`);
      continue;
    }
    const m = JSON.parse(fs.readFileSync(full, "utf8")) as Record<string, unknown>;
    if (m["name"] !== baseName) errors.push(`${relManifest}: name mismatch (${String(m["name"])}).`);
    if (m["version"] !== baseVersion) errors.push(`${relManifest}: version mismatch (${String(m["version"])}).`);
    if (m["description"] !== baseDesc) errors.push(`${relManifest}: description mismatch.`);
    if (m["license"] !== baseLicense) errors.push(`${relManifest}: license mismatch.`);

    const serialized = JSON.stringify(m);
    for (const pack of EXPECTED_SKILL_PACKS) {
      if (!serialized.includes(pack)) {
        errors.push(`${relManifest}: missing reference to skill pack '${pack}'.`);
      }
    }
    checksPassed += 1;
  }

  // 9. Validate generated skills/ artifacts
  const coreEntry = path.join(repoRoot, "skills", "modern-jury-guidance", "modern-jury.mjs");
  const gzIndex = path.join(repoRoot, "skills", "modern-jury-guidance", "index.json.gz");
  if (!fs.existsSync(coreEntry)) {
    errors.push("Missing built skills/modern-jury-guidance/modern-jury.mjs. Run npm run build.");
  } else {
    checksPassed += 1;
  }
  if (!fs.existsSync(gzIndex)) {
    errors.push("Missing built skills/modern-jury-guidance/index.json.gz. Run npm run build.");
  } else {
    const buf = fs.readFileSync(gzIndex);
    if (buf[9] !== 3) {
      errors.push(`index.json.gz header OS byte [9] must be 3 (deterministic Unix), got ${buf[9]}.`);
    } else {
      checksPassed += 1;
    }
  }
  for (const pack of EXPECTED_SKILL_PACKS) {
    if (!fs.existsSync(path.join(repoRoot, "skills", pack, "SKILL.md"))) {
      errors.push(`Missing built skill pack: skills/${pack}/SKILL.md`);
    } else {
      checksPassed += 1;
    }
  }

  // 10. Validate docs/ offline parity if built
  const docsHtmlPath = path.join(repoRoot, "docs", "index.html");
  const docsJsonPath = path.join(repoRoot, "docs", "data.json");
  const docsJsPath = path.join(repoRoot, "docs", "data.js");
  const docsEnginesPath = path.join(repoRoot, "docs", "engines.js");
  if (fs.existsSync(docsHtmlPath)) {
    const html = fs.readFileSync(docsHtmlPath, "utf8");
    if (/https?:\/\/(?:cdn\.|fonts\.googleapis|unpkg|jsdelivr|cdnjs)/i.test(html)) {
      errors.push("docs/index.html contains external CDN/font URL — must be 100% offline.");
    }
    if (/\.(?:innerHTML|outerHTML)\s*=|insertAdjacentHTML\s*\(|document\.write\s*\(/.test(html)) {
      errors.push("docs/index.html uses forbidden unsafe HTML sink (innerHTML/outerHTML/insertAdjacentHTML/document.write).");
    }
    if (/transition\s*:\s*all\b/i.test(html)) {
      errors.push("docs/index.html uses 'transition: all' — forbidden by DESIGN.md motion craft rule.");
    }
    if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html)) {
      errors.push("docs/index.html contains emoji icons — forbidden by DESIGN.md inline-SVG rule.");
    }
    if (!html.includes("connect-src 'none'")) {
      errors.push("docs/index.html is missing browser-enforced offline CSP (connect-src 'none').");
    } else {
      checksPassed += 1;
    }
    if (!html.includes('<meta name="referrer" content="no-referrer">')) {
      errors.push("docs/index.html is missing strict no-referrer meta policy.");
    } else {
      checksPassed += 1;
    }
    const themeColorMatches = html.match(/<meta\s+name="theme-color"/g) ?? [];
    if (themeColorMatches.length !== 1) {
      errors.push(`docs/index.html must contain exactly 1 <meta name="theme-color"> tag, found ${themeColorMatches.length}.`);
    } else {
      checksPassed += 1;
    }
    if (html.replace(/\r\n/g, "\n") !== renderDocsHtml().replace(/\r\n/g, "\n")) {
      errors.push("docs/index.html is out of sync with src/build/docs-template.ts. Run npm run build:docs.");
    } else {
      checksPassed += 1;
    }
    if (!fs.existsSync(docsJsonPath) || !fs.existsSync(docsJsPath)) {
      errors.push("docs/ must contain both data.json and data.js for GitHub Pages and file:// parity.");
    } else {
      const jsonRaw = fs.readFileSync(docsJsonPath, "utf8").trim();
      const jsRaw = fs.readFileSync(docsJsPath, "utf8").trim();
      if (!jsRaw.includes(jsonRaw)) {
        errors.push("docs/data.js is out of sync with docs/data.json. Run npm run build:docs.");
      } else {
        checksPassed += 1;
      }
    }
    if (!fs.existsSync(docsEnginesPath) || !html.includes('<script src="./engines.js"></script>')) {
      errors.push("docs/engines.js single-source-of-truth browser engines bundle is missing or not loaded in docs/index.html.");
    } else {
      const engRaw = fs.readFileSync(docsEnginesPath, "utf8");
      if (/from\s+["']node:/.test(engRaw)) {
        errors.push("docs/engines.js must not contain node:* imports.");
      } else {
        checksPassed += 1;
      }
    }
    for (const relDocFile of [
      "docs/robots.txt",
      "docs/sitemap.xml",
      "docs/llms.txt",
      "assets/logo.svg",
      "assets/social-preview.svg",
      "docs/assets/logo.svg",
      "docs/assets/social-preview.svg",
    ]) {
      if (!fs.existsSync(path.join(repoRoot, relDocFile))) {
        errors.push(`Missing required SEO/vector asset: ${relDocFile}`);
      } else {
        checksPassed += 1;
      }
    }
  }

  return { errors, checksPassed };
}

const isEntrypoint =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isEntrypoint) {
  const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
  const { errors, checksPassed } = validateRepo(repoRoot);
  if (errors.length > 0) {
    console.error(`Validation FAILED (${errors.length} errors, ${checksPassed} checks passed):`);
    for (const e of errors) {
      console.error(`  - ${e}`);
    }
    process.exitCode = 1;
  } else {
    console.log(`Validation PASSED: ${checksPassed} checks succeeded with 0 errors.`);
  }
}
