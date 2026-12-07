import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { analyzeMockTrialCsv } from "../src/engines/mock-analyze.ts";
import { REDACTION_HEADER, redactForAi } from "../src/engines/redact.ts";
import { listTemplates, scaffoldTemplate } from "../src/engines/scaffold.ts";
import { auditSjqInstrument } from "../src/engines/sjq-audit.ts";
import {
  computeVoirDireBoard,
  evaluateStrikeReason,
  parseVenireCsv,
} from "../src/engines/voir-dire-board.ts";
import { parseCsv, stringifyCsv } from "../src/utils/csv.ts";
import {
  chiSquareContingency,
  fleschKincaidReadability,
  iqrStats,
  mean,
  median,
  pearsonCorrelation,
  trimmedMean,
} from "../src/utils/stats.ts";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SAMPLE_DIR = path.join(REPO_ROOT, "examples", "sample-mock-and-voir-dire");

test("RFC 4180 CSV parser handles quoted commas, escaped quotes, embedded newlines, and BOM", () => {
  const raw = '\uFEFFid,quote,amount\r\n1,"He said, ""Wait""\nfor proof",1000\r\n2,"Plain",0\r\n';
  const parsed = parseCsv(raw);
  assert.deepEqual(parsed.headers, ["id", "quote", "amount"]);
  assert.equal(parsed.rows.length, 2);
  assert.equal(parsed.rows[0]?.["quote"], 'He said, "Wait"\nfor proof');
  assert.equal(parsed.rows[1]?.["amount"], "0");

  const roundTrip = stringifyCsv(parsed.headers, parsed.rows);
  const reParsed = parseCsv(roundTrip);
  assert.deepEqual(reParsed.rows, parsed.rows);
});

test("Pure-TS statistics compute accurate mean, median, IQR, trimmed mean, chi-square, Cramér's V, Pearson r, and readability", () => {
  const skewed = [100, 110, 120, 130, 140, 150, 160, 170, 180, 10000];
  assert.equal(mean(skewed), 1126);
  assert.equal(median(skewed), 145);
  assert.equal(trimmedMean(skewed, 0.1), 145);
  const iqr = iqrStats(skewed);
  assert.ok(iqr.iqr > 0 && 10000 > iqr.upperFence);

  // Empty & edge inputs never produce NaN
  assert.equal(mean([]), 0);
  assert.equal(median([]), 0);
  assert.equal(trimmedMean([42], 0.1), 42);
  assert.equal(pearsonCorrelation([1, 2, 3], [2, 4, 6]), 1);
  assert.equal(pearsonCorrelation([1, 1, 1], [2, 3, 4]), 0);

  // 2x2 Chi-Square known textbook values: [[20, 5], [5, 20]] => chi2 = 18.0, df = 1, V = 0.6, p < 0.0001
  const chi = chiSquareContingency([
    [20, 5],
    [5, 20],
  ]);
  assert.equal(Math.round(chi.chiSquare * 100) / 100, 18);
  assert.equal(chi.df, 1);
  assert.equal(Math.round(chi.cramersV * 100) / 100, 0.6);
  assert.ok(chi.pValue < 0.0001);

  const fkSimple = fleschKincaidReadability("The cat sat on the mat. It was a warm day.");
  const fkDense = fleschKincaidReadability(
    "Notwithstanding jurisprudential conceptualizations regarding comparative apportionment of non-economic indemnification."
  );
  assert.ok(fkDense.gradeLevel > fkSimple.gradeLevel + 6);
});

test("Engine 1 (redact): masks names deterministically, scrubs all PII/dockets, and stamps ABA 512 header", () => {
  const input = [
    "Matter: Alpha Co v. Beta Inc, Case No. 26-CV-04912",
    "Juror Jane Doe (SSN 123-45-6789, DOB 04/15/1981) lives at 742 Evergreen Terrace, Springfield, IL 62704.",
    "Phone (555) 234-5678, email jane.doe@example.invalid, handle @janedoe_demo.",
    "Later in voir dire, Jane Doe reiterated her concern. Juror John Smith agreed.",
  ].join("\n");

  const res = redactForAi(input);
  assert.ok(res.scrubbedText.startsWith(REDACTION_HEADER));
  assert.ok(!res.scrubbedText.includes("Jane Doe"));
  assert.ok(!res.scrubbedText.includes("John Smith"));
  assert.ok(!res.scrubbedText.includes("123-45-6789"));
  assert.ok(!res.scrubbedText.includes("04/15/1981"));
  assert.ok(!res.scrubbedText.includes("Evergreen Terrace"));
  assert.ok(!res.scrubbedText.includes("234-5678"));
  assert.ok(!res.scrubbedText.includes("jane.doe@example.invalid"));
  assert.ok(!res.scrubbedText.includes("@janedoe_demo"));
  assert.ok(!res.scrubbedText.includes("26-CV-04912"));
  // Deterministic juror mapping: Jane Doe -> [JUROR-01] both times, John Smith -> [JUROR-02]
  assert.equal((res.scrubbedText.match(/\[JUROR-01\]/g) ?? []).length, 2);
  assert.equal((res.scrubbedText.match(/\[JUROR-02\]/g) ?? []).length, 1);

  // Idempotent header stamping
  const secondPass = redactForAi(res.scrubbedText);
  assert.equal(
    (secondPass.scrubbedText.match(/PRIVILEGE_WORK_PRODUCT_CHECK: REDACTED/g) ?? []).length,
    1
  );
});

test("Engine 2 (mock-analyze): analyzes 36-juror synthetic mock trial with small-N caution, outliers, and Cramér's V", () => {
  const csv = fs.readFileSync(path.join(SAMPLE_DIR, "mock-trial-results.csv"), "utf8");
  const res = analyzeMockTrialCsv(csv);

  assert.equal(res.totalJurors, 36);
  assert.equal(res.smallNCaution, true);
  assert.match(res.smallNBanner, /SMALL-N STATISTICAL CAUTION/);
  assert.equal(res.plaintiffCount + res.defenseCount, 36);
  assert.equal(res.panels.length, 3);
  assert.equal(res.conditionalDamages.skewFlagged, true);
  assert.equal(res.conditionalDamages.outlierValues.length, 2);
  assert.ok(res.conditionalDamages.mean > res.conditionalDamages.median * 1.5);
  assert.ok(res.predictors.length >= 3);
  assert.ok(res.predictors[0]!.cramersV > 0.45, "Top attitudinal predictor should be strong");
  assert.match(res.researchBrief, /PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT/);
  assert.match(res.researchBrief, /OUTLIER ANCHOR ALERT/);

  assert.throws(() => analyzeMockTrialCsv(""), /empty/i);
});

test("Engine 3 (voir-dire-board): computes Next-In-Box seat math and enforces Batson / CCP 231.7 / ABA 517 guard", () => {
  const csv = fs.readFileSync(path.join(SAMPLE_DIR, "venire-panel.csv"), "utf8");
  const jurors = parseVenireCsv(csv);
  assert.equal(jurors.length, 42);

  const state = computeVoirDireBoard(jurors, {
    boxSize: 12,
    alternateCount: 2,
    plaintiffPeremptoriesMax: 4,
    defensePeremptoriesMax: 4,
  });

  // In synthetic venire CSV: Seat 3 (Cause), Seat 6 (Defense), Seat 9 (Plaintiff), Seat 17 (Cause)
  assert.equal(state.causeExcusals, 2);
  assert.equal(state.plaintiffPeremptoriesUsed, 1);
  assert.equal(state.defensePeremptoriesUsed, 1);
  assert.equal(state.plaintiffPeremptoriesRemaining, 3);
  assert.equal(state.defensePeremptoriesRemaining, 3);
  assert.equal(state.activeBox.length, 12);
  assert.ok(!state.activeBox.some((j) => j.seat === 3 || j.seat === 6 || j.seat === 9));
  // With seats 3, 6, 9 removed before seat 16, seats 13, 14, 15 slid into the box; Seat 16 is Next-In-Box #1 (and Alt #1)
  assert.equal(state.nextInBoxQueue[0]?.seat, 16);
  assert.equal(state.complianceAlerts.length, 0);

  // Test strike guard catches violations and approves verbatim neutral record
  assert.equal(
    evaluateStrikeReason("Lives in a high-crime neighborhood and refused eye contact").riskLevel,
    "violation"
  );
  assert.equal(
    evaluateStrikeReason("Our jury consultant recommended striking this seat").riskLevel,
    "violation"
  );
  assert.equal(
    evaluateStrikeReason(
      "SJQ Q8 verbatim: morally opposes awarding pain-and-suffering damages and cannot follow instruction"
    ).riskLevel,
    "pass"
  );
  assert.equal(evaluateStrikeReason("").riskLevel, "caution");
});

test("Engine 4 (sjq-audit): flags leading, double-barreled, privacy traps, missing cause probe, and readability", () => {
  const badSjq = fs.readFileSync(path.join(SAMPLE_DIR, "draft-sjq-sample.md"), "utf8");
  const badRes = auditSjqInstrument(badSjq);
  assert.ok(badRes.score < 50);
  assert.equal(badRes.hasCauseCommitmentProbe, false);
  assert.ok(badRes.findings.some((f) => f.category === "leading"));
  assert.ok(badRes.findings.some((f) => f.category === "double-barreled"));
  assert.ok(badRes.findings.some((f) => f.category === "privacy-trap"));
  assert.ok(badRes.findings.some((f) => f.category === "missing-cause-probe"));
  assert.ok(badRes.findings.some((f) => f.category === "readability"));

  const cleanSjq = [
    "1. Have you ever served on a jury? (Yes / No)",
    "2. Have you ever been involved in a business contract dispute? (Yes / No) [ ] Request Private Follow-Up",
    "3. Is there any reason you could not follow the Judge's legal instructions and be fair and impartial? (Yes / No)",
  ].join("\n");
  const cleanRes = auditSjqInstrument(cleanSjq);
  assert.equal(cleanRes.score, 100);
  assert.equal(cleanRes.hasCauseCommitmentProbe, true);
  assert.equal(cleanRes.hasPrivacyOptIn, true);
});

test("Engine 5 (scaffold): lists all 10 pre-stamped templates and generates clean Markdown and Word .doc HTML", () => {
  const templates = listTemplates(REPO_ROOT);
  assert.equal(templates.length, 10);

  for (const t of templates) {
    const out = scaffoldTemplate(REPO_ROOT, t.id, {
      matterCode: "SYNTHETIC-TEST-99",
      jurisdiction: "Superior Court of California",
    });
    assert.match(out.markdown, /PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT/);
    assert.ok(!/\{\{[a-z0-9_]+\}\}/i.test(out.markdown), `Template ${t.id} left unresolved mustache token`);
    assert.match(out.wordDocHtml, /xmlns:w="urn:schemas-microsoft-com:office:word"/);
    assert.match(out.wordDocHtml, /SYNTHETIC-TEST-99/);
  }

  assert.throws(() => scaffoldTemplate(REPO_ROOT, "nonexistent-template"), /Unknown template/);
});

test("Adversarial edge cases: redact handles realistic courthouse formats, mock-analyze excludes protected demographics & alias columns & IQR=0 outliers, voir-dire-board handles Title-Case CSV & CCP 231.7(e)(12)-(13) & negated demeanor, sjq-audit handles empty text & self-template", () => {
  // 1. Redact edge cases (O'Connor, Jenkins-Miller, written DOB, no-dot St/Ave, space phone, labeled space SSN, federal docket, CSV name col, OS path)
  const tricky = [
    "Juror #14: Maria O'Connor, DOB: January 14, 1978, 742 Oak Ave, Austin, TX 78701",
    "Seat 05 - Sarah Jenkins-Miller, phone 555 234 5678, SSN: 123 45 6789",
    "Federal Case #2:26-cv-00419 (Caption: Acme Corp v. Widget LLC), path C:\\Users\\demo\\notes.txt",
    "Later Maria O'Connor and Sarah Jenkins-Miller spoke again.",
  ].join("\n");
  const red = redactForAi(tricky);
  assert.ok(!red.scrubbedText.includes("O'Connor"));
  assert.ok(!red.scrubbedText.includes("Jenkins-Miller"));
  assert.ok(!red.scrubbedText.includes("January 14, 1978"));
  assert.ok(!red.scrubbedText.includes("Oak Ave"));
  assert.ok(!red.scrubbedText.includes("555 234 5678"));
  assert.ok(!red.scrubbedText.includes("123 45 6789"));
  assert.ok(!red.scrubbedText.includes("2:26-cv-00419"));
  assert.ok(!red.scrubbedText.includes("Acme Corp v. Widget LLC"));
  assert.ok(!red.scrubbedText.includes("C:\\Users\\demo"));
  assert.equal((red.scrubbedText.match(/\[JUROR-01\]/g) ?? []).length, 2);
  assert.equal((red.scrubbedText.match(/\[JUROR-02\]/g) ?? []).length, 2);

  // CSV with juror_name column
  const csvWithNames = "seat,juror_name,age\n1,David McDonald,44\n2,Elena De La Cruz,51\n";
  const redCsv = redactForAi(csvWithNames);
  assert.ok(!redCsv.scrubbedText.includes("David McDonald"));
  assert.ok(!redCsv.scrubbedText.includes("Elena De La Cruz"));

  // 2. Mock-analyze: alias columns + protected demographics excluded + undecided denominator + IQR=0 outlier
  const mockCsv = [
    "participant_id,room,liability,total_damages,race,gender,safety_view",
    "P1,R1,Plaintiff,$1,000,000,GroupA,Female,Strict",
    "P2,R1,Plaintiff,$1,000,000,GroupA,Female,Strict",
    "P3,R1,Plaintiff,$1,000,000,GroupA,Female,Strict",
    "P4,R1,Plaintiff,$1,000,000,GroupA,Female,Strict",
    "P5,R1,Plaintiff,$50,000,000,GroupB,Male,Strict",
    "P6,R1,Defense,$0,GroupB,Male,Lenient",
    "P7,R1,Defense,$0,GroupB,Male,Lenient",
    "P8,R1,Defense,$0,GroupB,Male,Lenient",
    "P9,R1,Undecided,$0,GroupB,Male,Lenient",
    "P10,R1,Undecided,$0,GroupA,Female,Strict",
  ].join("\n");
  const ma = analyzeMockTrialCsv(mockCsv);
  assert.deepEqual(ma.predictors.map((p) => p.column), ["safety_view"]);
  assert.deepEqual(ma.excludedDemographicColumns.sort(), ["gender", "race"]);
  assert.equal(ma.conditionalDamages.outlierValues.length, 1);
  assert.equal(ma.conditionalDamages.outlierValues[0]?.jurorId, "P5");
  assert.match(ma.researchBrief, /5\/8 \(62\.5% of 8 decided/);
  assert.match(ma.researchBrief, /Demographic Guardrail/);

  // 3. Voir-dire-board: Title-Case CSV + direct protected class + negated demeanor + CCP 231.7(e)(12)-(13) + NaN options + over-limit
  const vdCsv =
    'Seat,Juror_Code,Occupation,SJQ_Risk_Score,Proposed_Action,Strike_Reason\n1,V-01,Nurse,4,Defense-Strike,"Hispanic woman, strike from panel"\n2,V-02,Teacher,3,Defense-Strike,"Friendly with another juror and takes public transit"\n';
  const jurors = parseVenireCsv(vdCsv);
  assert.equal(jurors[0]?.occupation, "Nurse");
  assert.equal(jurors[0]?.sjqRiskScore, 4);
  assert.equal(jurors[0]?.status, "defense-strike");
  const board = computeVoirDireBoard(jurors, {
    boxSize: Number.NaN,
    alternateCount: 0,
    defensePeremptoriesMax: 1,
  });
  assert.equal(board.boxSize, 12);
  assert.equal(board.alternateCount, 0);
  assert.equal(board.defenseOverLimit, true);
  assert.equal(board.complianceAlerts.length, 2);

  assert.equal(evaluateStrikeReason("Hispanic woman, strike from panel immediately").riskLevel, "violation");
  assert.equal(evaluateStrikeReason("Avoided eye contact — not confirmed on the record").riskLevel, "violation");
  assert.equal(evaluateStrikeReason("Friendly with another juror in the hallway").riskLevel, "violation");
  assert.equal(evaluateStrikeReason("Public transit and financial hardship concerns").riskLevel, "violation");

  // 4. SJQ-audit: empty text fails cleanly, draft-sjq-sample Q7 net worth caught, own sjq-draft-template scores 100/100 A+
  const emptySjq = auditSjqInstrument("   ");
  assert.equal(emptySjq.score, 0);
  assert.equal(emptySjq.grade, "F");

  const draftSjq = fs.readFileSync(path.join(SAMPLE_DIR, "draft-sjq-sample.md"), "utf8");
  const draftAudit = auditSjqInstrument(draftSjq);
  assert.ok(
    draftAudit.findings.some((f) => f.category === "privacy-trap" && f.line === 11),
    "Must flag annual household net worth privacy trap on line 11"
  );

  const ownTemplate = scaffoldTemplate(REPO_ROOT, "sjq-draft-template");
  const ownAudit = auditSjqInstrument(ownTemplate.markdown);
  assert.equal(ownAudit.score, 100, `Own sjq-draft-template should score 100/100, got: ${JSON.stringify(ownAudit.findings)}`);
});
