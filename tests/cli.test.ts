import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI_PATH = path.join(REPO_ROOT, "skills", "modern-jury-guidance", "modern-jury.mjs");
const SAMPLE_DIR = path.join(REPO_ROOT, "examples", "sample-mock-and-voir-dire");

function runBuiltCli(args: string[]) {
  return spawnSync(process.execPath, [CLI_PATH, ...args], {
    cwd: REPO_ROOT,
    encoding: "utf8",
    env: { ...process.env, DISABLE_TELEMETRY: "1" },
  });
}

test("Built CLI supports help, version, list-guides, standards, and --telemetry=false", () => {
  const help = runBuiltCli(["help", "--telemetry=false"]);
  assert.equal(help.status, 0);
  assert.match(help.stdout, /Modern Jury Guidance CLI/);

  const ver = runBuiltCli(["version"]);
  assert.equal(ver.status, 0);
  assert.match(ver.stdout, /1\.0\.0/);

  const list = runBuiltCli(["list-guides", "--json"]);
  assert.equal(list.status, 0);
  const parsed = JSON.parse(list.stdout) as unknown[];
  assert.equal(parsed.length, 50);

  const std = runBuiltCli(["standards", "--json"]);
  assert.equal(std.status, 0);
  const stdObj = JSON.parse(std.stdout) as Record<string, unknown>;
  assert.equal(Object.keys(stdObj).length, 4);
});

test("Built CLI ethics-scan passes self-scan 100/100 (A+) and emits valid SARIF 2.1.0 on negative fixture", () => {
  const selfScan = runBuiltCli(["ethics-scan", ".", "--fail-on-findings"]);
  assert.equal(selfScan.status, 0, `Self-scan failed:\n${selfScan.stdout}\n${selfScan.stderr}`);
  assert.match(selfScan.stdout, /Score: 100\/100 \(A\+\)/);

  const tmpSarif = path.join(os.tmpdir(), `mjg-test-${Date.now()}.sarif`);
  const demoScan = runBuiltCli([
    "ethics-scan",
    path.join(SAMPLE_DIR, "vetting-and-strike-notes-demo.md"),
    "--format",
    "sarif",
    "--out",
    tmpSarif,
    "--fail-on-findings",
  ]);
  assert.equal(demoScan.status, 2, "Negative demo fixture must exit 2 with --fail-on-findings");
  const sarif = JSON.parse(fs.readFileSync(tmpSarif, "utf8")) as {
    version: string;
    runs: Array<{ results: unknown[] }>;
  };
  assert.equal(sarif.version, "2.1.0");
  assert.ok((sarif.runs[0]?.results.length ?? 0) >= 15);
  fs.rmSync(tmpSarif, { force: true });
});

test("Built CLI executes all 5 engines and install --all --agent all --dry-run", () => {
  const redact = runBuiltCli(["redact", path.join(SAMPLE_DIR, "vetting-and-strike-notes-demo.md"), "--json"]);
  assert.equal(redact.status, 0);
  const redactObj = JSON.parse(redact.stdout) as { totalRedactions: number };
  assert.ok(redactObj.totalRedactions >= 6);

  const mock = runBuiltCli(["mock-analyze", path.join(SAMPLE_DIR, "mock-trial-results.csv"), "--json"]);
  assert.equal(mock.status, 0);
  const mockObj = JSON.parse(mock.stdout) as { totalJurors: number };
  assert.equal(mockObj.totalJurors, 36);

  const vd = runBuiltCli(["voir-dire-board", path.join(SAMPLE_DIR, "venire-panel.csv"), "--json"]);
  assert.equal(vd.status, 0);
  const vdObj = JSON.parse(vd.stdout) as { activeBox: unknown[] };
  assert.equal(vdObj.activeBox.length, 12);

  const badReason = runBuiltCli([
    "voir-dire-board",
    "--check-reason",
    "Lives in a high-crime neighborhood and avoided eye contact",
  ]);
  assert.equal(badReason.status, 2);

  const sjq = runBuiltCli(["sjq-audit", path.join(SAMPLE_DIR, "draft-sjq-sample.md"), "--json"]);
  assert.equal(sjq.status, 0);

  const scaf = runBuiltCli(["scaffold", "sjq-draft-template", "--matter", "CLI-TEST-2026"]);
  assert.equal(scaf.status, 0);
  assert.match(scaf.stdout, /CLI-TEST-2026/);

  const inst = runBuiltCli(["install", "--all", "--agent", "all", "--dry-run"]);
  assert.equal(inst.status, 0);
  assert.match(inst.stdout, /6 skill pack\(s\) across 10 ecosystem\(s\) \(60 target paths\)/);
});
