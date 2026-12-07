import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isTelemetryDisabled, loadMjgConfig } from "../config/mjgrc.mjs";
import { analyzeMockTrialCsv } from "../engines/mock-analyze.mjs";
import { redactForAi } from "../engines/redact.mjs";
import { listTemplates, scaffoldTemplate } from "../engines/scaffold.mjs";
import { auditSjqInstrument, formatSjqAuditReport } from "../engines/sjq-audit.mjs";
import {
  computeVoirDireBoard,
  evaluateStrikeReason,
  formatVoirDireSummary,
  parseVenireCsv,
} from "../engines/voir-dire-board.mjs";
import { loadAllGuides, loadStandardsData } from "../rag/corpus.mjs";
import { buildHybridSearchIndex } from "../rag/index-builder.mjs";
import {
  formatRetrieveWithPolicyAndSpill,
  hybridSearch,
  loadHybridSearchIndex,
} from "../rag/search.mjs";
import { scanPath } from "../scanner/engine.mjs";
import {
  formatScanMarkdown,
  formatScanSarif,
  formatScanText,
} from "../scanner/formatters.mjs";
import { installSkillPacks } from "./installer.mjs";

const VERSION = "1.0.0";

function resolveRoots()                                                              {
  const here = path.dirname(fileURLToPath(import.meta.url));
  // Case 1: Running from built skills/modern-jury-guidance/lib/cli/main.mjs
  const builtSkillRoot = path.resolve(here, "..", "..");
  if (fs.existsSync(path.join(builtSkillRoot, "index.json.gz"))) {
    const repoCandidate = path.resolve(builtSkillRoot, "..", "..");
    const bundledData = path.join(builtSkillRoot, "data");
    const dataRoot = fs.existsSync(path.join(bundledData, "templates"))
      ? bundledData
      : repoCandidate;
    const skillsRoot = fs.existsSync(path.join(repoCandidate, "skills"))
      ? path.join(repoCandidate, "skills")
      : path.dirname(builtSkillRoot);
    return {
      dataRoot,
      skillsRoot,
      indexPath: path.join(builtSkillRoot, "index.json.gz"),
    };
  }

  // Case 2: Running directly from src/cli/main.ts in repo
  const repoRoot = path.resolve(here, "..", "..");
  return {
    dataRoot: repoRoot,
    skillsRoot: path.join(repoRoot, "skills"),
    indexPath: path.join(repoRoot, "skills", "modern-jury-guidance", "index.json.gz"),
  };
}

function getFlagValue(args          , flag        )                     {
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i] ;
    if (a === flag && i + 1 < args.length) {
      return args[i + 1];
    }
    if (a.startsWith(`${flag}=`)) {
      return a.slice(flag.length + 1);
    }
  }
  return undefined;
}

function hasFlag(args          , flag        )          {
  return args.includes(flag) || args.some((a) => a.startsWith(`${flag}=`));
}

function positionalArgs(args          )           {
  const result           = [];
  const valueFlags = new Set([
    "--limit",
    "--category",
    "--format",
    "--out",
    "--min-score",
    "--box-size",
    "--alternates",
    "--plaintiff-strikes",
    "--defense-strikes",
    "--check-reason",
    "--matter",
    "--jurisdiction",
    "--case-type",
    "--counsel",
    "--agent",
    "--target",
  ]);
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i] ;
    if (a.startsWith("--")) {
      if (!a.includes("=") && valueFlags.has(a)) {
        i += 1;
      }
      continue;
    }
    result.push(a);
  }
  return result;
}

function printHelp()       {
  console.log(`Modern Jury Guidance CLI v${VERSION} (100% Offline, Zero Dependencies)

Usage:
  modern-jury <command> [options]

Commands:
  retrieve "<query>"          Offline hybrid search (BM25 + TF-IDF + RRF) with .mjgrc policy banner
                              Flags: --limit N, --category <cat>, --full, --no-spill, --json
  list-guides                 List all 50 jury consulting playbooks (--category <cat>, --json)
  ethics-scan <path>          Run 34-rule ethics, privilege, Batson/CCP 231.7 & methodology scanner
                              Flags: --format text|json|markdown|sarif, --out <file>, --fail-on-findings, --min-score N
  redact <file>               Scrub juror PII & dockets offline before AI (ABA 512) (--out <file>, --json)
  mock-analyze <csv>          Analyze mock-trial CSV (verdicts, outlier-safe damages, Cramér's V) (--json, --brief)
  voir-dire-board <csv>       Simulate live strike grid, Next-In-Box & Batson/CCP 231.7 guard
                              Flags: --box-size N, --alternates N, --plaintiff-strikes N, --defense-strikes N, --check-reason "<text>", --json
  sjq-audit <file>            Lint SJQ / voir dire outline for leading, double-barreled, privacy & readability (--json)
  scaffold <template|--list>  Build pre-stamped privileged work-product draft (--format md|doc, --matter, --jurisdiction, --out)
  standards [topic]           Inspect 2026 ASTC / ABA 466/512/517 / CA CCP 231.7 / WA GR 37 datasets (--json)
  install                     Install skill packs across 10 coding-agent ecosystems
                              Flags: --all, --agent all|claude|cursor|codex|gemini|copilot|kimi|grok|agents|pi|vscode, --target <dir>, --dry-run
  version                     Show version
  help                        Show this help message

Global Flags:
  --telemetry=false           Explicitly disable telemetry (zero telemetry is structurally built in)
`);
}

export async function runCli(argv           = process.argv.slice(2))                  {
  isTelemetryDisabled(argv);
  const cmd = argv[0];
  const rest = argv.slice(1);
  const { dataRoot, skillsRoot, indexPath } = resolveRoots();

  if (!cmd || cmd === "help" || cmd === "--help" || cmd === "-h") {
    printHelp();
    return 0;
  }

  if (cmd === "version" || cmd === "--version" || cmd === "-v") {
    console.log(`modern-jury-guidance v${VERSION}`);
    return 0;
  }

  try {
    switch (cmd) {
      case "retrieve": {
        const pos = positionalArgs(rest);
        const query = pos.join(" ").trim();
        if (!query) {
          console.error("Error: retrieve requires a search query. Example: retrieve \"CCP 231.7 civil trial\"");
          return 1;
        }
        const limit = Number(getFlagValue(rest, "--limit") ?? 6);
        const category = getFlagValue(rest, "--category");
        const includeFull = hasFlag(rest, "--full");
        const noSpill = hasFlag(rest, "--no-spill");
        const asJson = hasFlag(rest, "--json");

        const index = fs.existsSync(indexPath)
          ? loadHybridSearchIndex(indexPath)
          : buildHybridSearchIndex(dataRoot);
        const hits = hybridSearch(index, query, { limit, category });
        const config = loadMjgConfig(process.cwd());

        if (asJson) {
          console.log(JSON.stringify({ query, config, hits }, null, 2));
          return 0;
        }

        const fullLookup = new Map                ();
        if (includeFull) {
          const guides = loadAllGuides(dataRoot);
          for (const g of guides) {
            fullLookup.set(g.id, g.rawContent);
          }
        }

        const formatted = formatRetrieveWithPolicyAndSpill(query, hits, config, {
          fullContentLookup: includeFull ? fullLookup : undefined,
          allowSpill: !noSpill,
        });
        console.log(formatted.output);
        return 0;
      }

      case "list-guides": {
        const category = getFlagValue(rest, "--category");
        const asJson = hasFlag(rest, "--json");
        const guides = loadAllGuides(dataRoot).filter(
          (g) => !category || g.frontmatter.category === category
        );
        if (asJson) {
          console.log(
            JSON.stringify(
              guides.map((g) => ({
                id: g.id,
                title: g.title,
                category: g.frontmatter.category,
                description: g.frontmatter.description,
                casePhases: g.frontmatter["case-phases"],
                standards: g.frontmatter.standards,
              })),
              null,
              2
            )
          );
          return 0;
        }
        console.log(`Modern Jury Guidance Playbooks (${guides.length}):`);
        for (const g of guides) {
          console.log(`- [${g.frontmatter.category}] ${g.id} — ${g.title}`);
        }
        return 0;
      }

      case "ethics-scan": {
        const pos = positionalArgs(rest);
        const target = pos[0] ?? ".";
        const format = (getFlagValue(rest, "--format") ?? "text").toLowerCase();
        const outPath = getFlagValue(rest, "--out");
        const failOnFindings = hasFlag(rest, "--fail-on-findings");
        const minScoreRaw = getFlagValue(rest, "--min-score");
        const minScore = minScoreRaw !== undefined ? Number(minScoreRaw) : null;

        const report = scanPath(target, { cwd: process.cwd() });
        let rendered        ;
        if (format === "json") {
          rendered = JSON.stringify(report, null, 2);
        } else if (format === "markdown" || format === "md") {
          rendered = formatScanMarkdown(report);
        } else if (format === "sarif") {
          rendered = formatScanSarif(report, VERSION);
        } else {
          rendered = formatScanText(report);
        }

        if (outPath) {
          fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
          fs.writeFileSync(outPath, rendered, "utf8");
          console.log(`Wrote ${format} scan report (${report.score}/100, ${report.grade}) to ${outPath}`);
        } else {
          console.log(rendered);
        }

        if (failOnFindings && report.findings.length > 0) {
          return 2;
        }
        if (minScore !== null && Number.isFinite(minScore) && report.score < minScore) {
          return 2;
        }
        return 0;
      }

      case "redact": {
        const pos = positionalArgs(rest);
        const filePath = pos[0];
        if (!filePath) {
          console.error("Error: redact requires an input file path.");
          return 1;
        }
        const raw = fs.readFileSync(path.resolve(filePath), "utf8");
        const result = redactForAi(raw);
        const outPath = getFlagValue(rest, "--out");
        const asJson = hasFlag(rest, "--json");

        if (outPath) {
          fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
          fs.writeFileSync(outPath, result.scrubbedText, "utf8");
        }

        if (asJson) {
          console.log(JSON.stringify(result, null, 2));
        } else if (outPath) {
          console.log(
            `Scrubbed ${result.totalRedactions} sensitive item(s) and saved ABA 512 redacted output to ${outPath}`
          );
        } else {
          console.log(result.scrubbedText);
        }
        return 0;
      }

      case "mock-analyze": {
        const pos = positionalArgs(rest);
        const csvPath = pos[0];
        if (!csvPath) {
          console.error("Error: mock-analyze requires a CSV file path.");
          return 1;
        }
        const rawCsv = fs.readFileSync(path.resolve(csvPath), "utf8");
        const analysis = analyzeMockTrialCsv(rawCsv);
        if (hasFlag(rest, "--json")) {
          console.log(JSON.stringify(analysis, null, 2));
        } else {
          console.log(analysis.researchBrief);
        }
        return 0;
      }

      case "voir-dire-board": {
        const checkReason = getFlagValue(rest, "--check-reason");
        const asJson = hasFlag(rest, "--json");
        if (checkReason !== undefined && positionalArgs(rest).length === 0) {
          const check = evaluateStrikeReason(checkReason);
          if (asJson) {
            console.log(JSON.stringify(check, null, 2));
          } else {
            console.log(
              `Strike Reason Check: ${check.riskLevel.toUpperCase()} (Compliant=${check.compliant})`
            );
            for (const f of check.flags) {
              console.log(`- [${f.code}] (${f.authority}) ${f.message}\n  Fix: ${f.remediation}`);
            }
          }
          return check.compliant ? 0 : 2;
        }

        const pos = positionalArgs(rest);
        const csvPath = pos[0];
        if (!csvPath) {
          console.error("Error: voir-dire-board requires a venire CSV path or --check-reason \"...\".");
          return 1;
        }
        const rawCsv = fs.readFileSync(path.resolve(csvPath), "utf8");
        const jurors = parseVenireCsv(rawCsv);
        const state = computeVoirDireBoard(jurors, {
          boxSize: Number(getFlagValue(rest, "--box-size") ?? 12),
          alternateCount: Number(getFlagValue(rest, "--alternates") ?? 2),
          plaintiffPeremptoriesMax: Number(getFlagValue(rest, "--plaintiff-strikes") ?? 4),
          defensePeremptoriesMax: Number(getFlagValue(rest, "--defense-strikes") ?? 4),
        });
        if (asJson) {
          console.log(JSON.stringify(state, null, 2));
        } else {
          console.log(formatVoirDireSummary(state));
        }
        return 0;
      }

      case "sjq-audit": {
        const pos = positionalArgs(rest);
        const filePath = pos[0];
        if (!filePath) {
          console.error("Error: sjq-audit requires an input file path.");
          return 1;
        }
        const raw = fs.readFileSync(path.resolve(filePath), "utf8");
        const result = auditSjqInstrument(raw);
        if (hasFlag(rest, "--json")) {
          console.log(JSON.stringify(result, null, 2));
        } else {
          console.log(formatSjqAuditReport(result));
        }
        return 0;
      }

      case "scaffold": {
        const pos = positionalArgs(rest);
        if (hasFlag(rest, "--list") || pos.length === 0) {
          const templates = listTemplates(dataRoot);
          if (hasFlag(rest, "--json")) {
            console.log(JSON.stringify(templates.map((t) => ({ id: t.id, title: t.title })), null, 2));
          } else {
            console.log(`Available Privileged Work-Product Templates (${templates.length}):`);
            for (const t of templates) {
              console.log(`- ${t.id} — ${t.title}`);
            }
          }
          return 0;
        }

        const templateId = pos[0] ;
        const format = (getFlagValue(rest, "--format") ?? "md").toLowerCase();
        const outPath = getFlagValue(rest, "--out");
        const rendered = scaffoldTemplate(dataRoot, templateId, {
          matterCode: getFlagValue(rest, "--matter"),
          jurisdiction: getFlagValue(rest, "--jurisdiction"),
          caseType: getFlagValue(rest, "--case-type"),
          retainingCounsel: getFlagValue(rest, "--counsel"),
        });

        const payload = format === "doc" || format === "html" ? rendered.wordDocHtml : rendered.markdown;
        if (outPath) {
          fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
          fs.writeFileSync(outPath, payload, "utf8");
          console.log(`Generated privileged work-product draft (${rendered.template.id}) -> ${outPath}`);
        } else {
          console.log(payload);
        }
        return 0;
      }

      case "standards": {
        const pos = positionalArgs(rest);
        const topic = pos[0]?.toLowerCase();
        const bundle = loadStandardsData(dataRoot);
        if (hasFlag(rest, "--json")) {
          if (topic) {
            const matchedKey = Object.keys(bundle).find((k) => k.toLowerCase().includes(topic));
            console.log(JSON.stringify(matchedKey ? bundle[matchedKey] : bundle, null, 2));
          } else {
            console.log(JSON.stringify(bundle, null, 2));
          }
          return 0;
        }
        console.log("Modern Jury Guidance — 2026 Ethics, Statutes & Methodology Datasets:");
        for (const key of Object.keys(bundle).sort()) {
          if (topic && !key.toLowerCase().includes(topic)) continue;
          const obj = bundle[key]                      ;
          console.log(`- ${key}: ${obj.title ?? key}`);
        }
        return 0;
      }

      case "install": {
        const agent = getFlagValue(rest, "--agent") ?? "all";
        const all = hasFlag(rest, "--all") || agent === "all";
        const target = getFlagValue(rest, "--target");
        const dryRun = hasFlag(rest, "--dry-run");
        const res = installSkillPacks({
          skillsRoot,
          agent,
          all,
          targetBaseDir: target,
          dryRun,
        });
        console.log(
          `${res.dryRun ? "[DRY RUN] " : ""}Installed ${res.packs.length} skill pack(s) across ${res.agents.length} ecosystem(s) (${res.destinations.length} target paths):`
        );
        for (const d of res.destinations) {
          console.log(`  -> ${d}`);
        }
        return 0;
      }

      default:
        console.error(`Unknown command '${cmd}'. Run 'modern-jury help' for available commands.`);
        return 1;
    }
  } catch (err) {
    console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
    return 1;
  }
}

const isEntrypoint =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isEntrypoint) {
  runCli().then((code) => {
    if (code !== 0) process.exitCode = code;
  });
}
