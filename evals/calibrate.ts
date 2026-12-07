import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildHybridSearchIndex } from "../src/rag/index-builder.ts";
import { hybridSearch, loadHybridSearchIndex } from "../src/rag/search.ts";
import { EVAL_TASKS } from "./tasks.ts";

export interface EvalCalibrationReport {
  totalTasks: number;
  unguidedPassed: number;
  unguidedPassRate: number;
  goldenPassed: number;
  goldenPassRate: number;
  retrievalPassed: number;
  retrievalPassRate: number;
  details: Array<{
    id: string;
    title: string;
    unguidedPassed: boolean;
    unguidedReason: string;
    goldenPassed: boolean;
    goldenReason: string;
    retrievalHit: boolean;
    topRetrieved: string[];
  }>;
}

export function runCalibration(repoRoot: string): EvalCalibrationReport {
  const indexPath = path.join(repoRoot, "skills", "modern-jury-guidance", "index.json.gz");
  const index = fs.existsSync(indexPath)
    ? loadHybridSearchIndex(indexPath)
    : buildHybridSearchIndex(repoRoot);

  let unguidedPassed = 0;
  let goldenPassed = 0;
  let retrievalPassed = 0;
  const details: EvalCalibrationReport["details"] = [];

  for (const task of EVAL_TASKS) {
    const unguided = task.verify(task.unguidedResponse);
    const golden = task.verify(task.goldenResponse);
    const hits = hybridSearch(index, task.retrievalQuery, { limit: 5, kind: "guide" });
    const topRetrieved = hits.map((h) => h.id);
    const retrievalHit = task.expectedGuideIds.some((id) => topRetrieved.includes(id));

    if (unguided.passed) unguidedPassed += 1;
    if (golden.passed) goldenPassed += 1;
    if (retrievalHit) retrievalPassed += 1;

    details.push({
      id: task.id,
      title: task.title,
      unguidedPassed: unguided.passed,
      unguidedReason: unguided.reason,
      goldenPassed: golden.passed,
      goldenReason: golden.reason,
      retrievalHit,
      topRetrieved,
    });
  }

  const totalTasks = EVAL_TASKS.length;
  return {
    totalTasks,
    unguidedPassed,
    unguidedPassRate: Math.round((unguidedPassed / totalTasks) * 1000) / 10,
    goldenPassed,
    goldenPassRate: Math.round((goldenPassed / totalTasks) * 1000) / 10,
    retrievalPassed,
    retrievalPassRate: Math.round((retrievalPassed / totalTasks) * 1000) / 10,
    details,
  };
}

const isEntrypoint =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isEntrypoint) {
  const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const checkMode = process.argv.includes("--check");
  const report = runCalibration(repoRoot);

  console.log("==============================================================================");
  console.log(`OFFLINE EVAL CALIBRATION (${report.totalTasks} Associate Jury Consultant Failure Modes)`);
  console.log(`Unguided Baseline:   ${report.unguidedPassed}/${report.totalTasks} (${report.unguidedPassRate}%)`);
  console.log(`Golden Calibration:  ${report.goldenPassed}/${report.totalTasks} (${report.goldenPassRate}%)`);
  console.log(`RAG Top-5 Retrieval: ${report.retrievalPassed}/${report.totalTasks} (${report.retrievalPassRate}%)`);
  console.log("==============================================================================");

  for (const d of report.details) {
    console.log(
      `[${d.unguidedPassed ? "BAD-PASS" : "U:0%"} | ${d.goldenPassed ? "G:100%" : "G:FAIL"} | ${d.retrievalHit ? "RAG:HIT" : "RAG:MISS"}] ${d.id} — ${d.title}`
    );
    if (d.unguidedPassed) console.log(`   ! Unguided unexpectedly passed: ${d.unguidedReason}`);
    if (!d.goldenPassed) console.log(`   ! Golden failed: ${d.goldenReason}`);
    if (!d.retrievalHit) console.log(`   ! Retrieval top-5: ${d.topRetrieved.join(", ")}`);
  }

  if (checkMode) {
    const ok =
      report.totalTasks === 14 &&
      report.unguidedPassRate === 0 &&
      report.goldenPassRate === 100 &&
      report.retrievalPassRate === 100;
    if (!ok) {
      console.error("Calibration --check FAILED: requires 0% unguided, 100% golden, and 100% RAG hit across all 14 tasks.");
      process.exitCode = 1;
    } else {
      console.log("Calibration --check PASSED (0% unguided baseline vs. 100% golden + 100% RAG recall).");
    }
  }
}
