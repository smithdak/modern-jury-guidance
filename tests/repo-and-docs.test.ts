import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { ALL_12_MANIFESTS, validateRepo } from "../src/build/validate-repo.ts";
import { renderDocsHtml } from "../src/build/docs-template.ts";
import { analyzeMockTrialCsv } from "../src/engines/mock-analyze.ts";
import { redactForAi } from "../src/engines/redact.ts";
import { renderTemplateMarkdown, renderWordDocHtml } from "../src/engines/scaffold-render.ts";
import { auditSjqInstrument } from "../src/engines/sjq-audit.ts";
import { computeVoirDireBoard, evaluateStrikeReason, parseVenireCsv } from "../src/engines/voir-dire-board.ts";
import { scanText } from "../src/scanner/scan-text.ts";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("Repository passes full structural, erasable-TS, 50-guide, 34-rule, and 12-manifest validation", () => {
  const { errors, checksPassed } = validateRepo(REPO_ROOT);
  assert.deepEqual(errors, []);
  assert.ok(checksPassed >= 100);
  assert.equal(ALL_12_MANIFESTS.length, 12);
});

test("package.json strictly has zero dependencies and zero devDependencies", () => {
  const pkg = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, "package.json"), "utf8")
  ) as Record<string, unknown>;
  assert.equal("dependencies" in pkg, false);
  assert.equal("devDependencies" in pkg, false);
  assert.ok(typeof pkg["bin"] === "object" && pkg["bin"] !== null);
  assert.ok(typeof pkg["contributes"] === "object" && pkg["contributes"] !== null);
  assert.ok(typeof pkg["pi"] === "object" && pkg["pi"] !== null);
});

test("Offline browser workbench docs/ satisfies zero-CDN, zero-innerHTML, zero-transition-all, and data.json/data.js parity", () => {
  const docsDir = path.join(REPO_ROOT, "docs");
  const html = fs.readFileSync(path.join(docsDir, "index.html"), "utf8");
  const dataJson = fs.readFileSync(path.join(docsDir, "data.json"), "utf8").trim();
  const dataJs = fs.readFileSync(path.join(docsDir, "data.js"), "utf8").trim();

  assert.equal(dataJs, `window.__MJG_DOCS_DATA__ = ${dataJson};`);
  assert.doesNotMatch(html, /https?:\/\/(?:cdn\.|fonts\.googleapis|unpkg|jsdelivr|cdnjs)/i);
  assert.doesNotMatch(html, /\.innerHTML\s*=/);
  assert.doesNotMatch(html, /transition\s*:\s*all\b/i);
  assert.match(html, /prefers-reduced-motion/);
  assert.match(html, /@media print/);
  assert.match(html, /tabular-nums/);
  assert.match(html, /td\[data-label\]::before/);
  assert.match(html, /<script src="\.\/data\.js"><\/script>/);
  assert.equal(html.replace(/\r\n/g, "\n"), renderDocsHtml().replace(/\r\n/g, "\n"));
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /font-src 'none'/);
  assert.match(html, /object-src 'none'/);
  assert.match(html, /<meta name="referrer" content="no-referrer">/);
  assert.equal((html.match(/<meta\s+name="theme-color"/g) ?? []).length, 1);
  assert.match(html, /viewport-fit=cover/);
  assert.match(html, /scrollbar-gutter:\s*stable/);
  assert.match(html, /@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)/);
  assert.match(html, /prefers-reduced-transparency/);
  assert.match(html, /--ease-out:\s*cubic-bezier\(0\.23,\s*1,\s*0\.32,\s*1\)/);
  assert.match(html, /id="mode-overview"/);
  assert.match(html, /id="quick-jump-dialog"/);
  assert.match(html, /id="toast-region"/);

  // SEO & agent discovery artifacts exist
  assert.ok(fs.existsSync(path.join(docsDir, "robots.txt")));
  assert.ok(fs.existsSync(path.join(docsDir, "sitemap.xml")));
  assert.ok(fs.existsSync(path.join(docsDir, "llms.txt")));
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "assets", "logo.svg")));
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "assets", "social-preview.svg")));

  // Verify bundled JSON payload contains all 50 playbooks, 10 templates, 4 datasets, and 34 rules
  const parsed = JSON.parse(dataJson) as {
    guides: unknown[];
    templates: unknown[];
    standards: Record<string, unknown>;
    rules: unknown[];
  };
  assert.equal(parsed.guides.length, 50);
  assert.equal(parsed.templates.length, 10);
  assert.equal(Object.keys(parsed.standards).length, 4);
  assert.equal(parsed.rules.length, 34);
  assert.match(html, /<script src="\.\/engines\.js"><\/script>/);
});

test("Single-source docs/engines.js has 100% exact deep-equality parity with TypeScript CLI engines across all 5 engines & 34-rule scanner", () => {
  const enginesCode = fs.readFileSync(path.join(REPO_ROOT, "docs", "engines.js"), "utf8");
  const sandbox: Record<string, unknown> = { window: {} };
  vm.runInNewContext(enginesCode, sandbox);
  const eng = (sandbox["window"] as Record<string, Record<string, (...args: unknown[]) => unknown>>)[
    "__MJG_ENGINES__"
  ]!;
  assert.ok(eng, "docs/engines.js must attach window.__MJG_ENGINES__");

  const sampleDir = path.join(REPO_ROOT, "examples", "sample-mock-and-voir-dire");
  const mockCsv = fs.readFileSync(path.join(sampleDir, "mock-trial-results.csv"), "utf8");
  const venireCsv = fs.readFileSync(path.join(sampleDir, "venire-panel.csv"), "utf8");
  const draftSjq = fs.readFileSync(path.join(sampleDir, "draft-sjq-sample.md"), "utf8");
  const vettingNotes = fs.readFileSync(path.join(sampleDir, "vetting-and-strike-notes-demo.md"), "utf8");
  const templateRaw = fs.readFileSync(path.join(REPO_ROOT, "templates", "theme-and-damages-report.md"), "utf8");

  const norm = (v: unknown) => JSON.parse(JSON.stringify(v));

  assert.deepEqual(norm(eng["redactForAi"]!(vettingNotes)), norm(redactForAi(vettingNotes)));
  assert.deepEqual(norm(eng["analyzeMockTrialCsv"]!(mockCsv)), norm(analyzeMockTrialCsv(mockCsv)));
  const browserJurors = eng["parseVenireCsv"]!(venireCsv);
  const tsJurors = parseVenireCsv(venireCsv);
  assert.deepEqual(norm(browserJurors), norm(tsJurors));
  assert.deepEqual(norm(eng["computeVoirDireBoard"]!(browserJurors)), norm(computeVoirDireBoard(tsJurors)));
  assert.deepEqual(
    norm(eng["evaluateStrikeReason"]!("Hispanic woman — avoided eye contact not confirmed on the record")),
    norm(evaluateStrikeReason("Hispanic woman — avoided eye contact not confirmed on the record"))
  );
  assert.deepEqual(norm(eng["auditSjqInstrument"]!(draftSjq)), norm(auditSjqInstrument(draftSjq)));
  const browserMd = eng["renderTemplateMarkdown"]!(templateRaw, { matterCode: "PARITY-1" });
  const tsMd = renderTemplateMarkdown(templateRaw, { matterCode: "PARITY-1" });
  assert.equal(browserMd, tsMd);
  assert.equal(
    eng["renderWordDocHtml"]!("Theme Report", browserMd),
    renderWordDocHtml("Theme Report", tsMd)
  );
  assert.deepEqual(
    norm(eng["scanText"]!(vettingNotes, "inline-draft.md")),
    norm(scanText(vettingNotes, "inline-draft.md"))
  );
});

test("GitHub Actions workflows and composite action enforce SHA pinning, least privilege, and script injection guards", () => {
  for (const wfRel of [".github/workflows/ci.yml", ".github/workflows/pages.yml"]) {
    const wf = fs.readFileSync(path.join(REPO_ROOT, wfRel), "utf8");
    assert.match(wf, /^permissions:\s*\{\s*\}/m, `${wfRel} must set top-level permissions: {}`);
    assert.match(wf, /persist-credentials:\s*false/, `${wfRel} must set persist-credentials: false`);
    assert.match(wf, /timeout-minutes:\s*\d+/, `${wfRel} must set timeout-minutes`);
    const usesMatches = [...wf.matchAll(/uses:\s*([^\s#]+)/g)];
    assert.ok(usesMatches.length >= 2, `${wfRel} must declare GitHub Actions steps`);
    for (const m of usesMatches) {
      assert.match(
        m[1]!,
        /^[^@]+@[0-9a-f]{40}$/,
        `${wfRel} action '${m[1]}' must be pinned to a 40-char commit SHA`
      );
    }
  }

  const actionYml = fs.readFileSync(path.join(REPO_ROOT, "action.yml"), "utf8");
  assert.match(actionYml, /set -euo pipefail/);
  const runSection = actionYml.split(/\brun:\s*\|/)[1] ?? "";
  assert.doesNotMatch(runSection, /\$\{\{/, "action.yml run: script must not interpolate GitHub expressions directly");
});
