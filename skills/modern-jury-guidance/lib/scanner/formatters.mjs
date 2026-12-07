                                                        
import { COMPLIANCE_RULES } from "./rules.mjs";

export function formatScanText(report            )         {
  const lines           = [
    "==============================================================================",
    `TRIAL ETHICS & WORK-PRODUCT READINESS SCAN`,
    `Score: ${report.score}/100 (${report.grade}) | Files Scanned: ${report.scannedFiles} | Findings: ${report.findings.length}`,
    `Severity Breakdown: Critical=${report.summaryBySeverity.critical}, High=${report.summaryBySeverity.high}, Medium=${report.summaryBySeverity.medium}, Low=${report.summaryBySeverity.low}`,
    "==============================================================================",
  ];

  if (report.findings.length === 0) {
    lines.push("PASS: Zero ethics, privilege, bias-compliance, or methodology findings detected.");
    return lines.join("\n");
  }

  for (const f of report.findings) {
    lines.push(
      "",
      `[${f.severity.toUpperCase()}] ${f.ruleId} — ${f.title}`,
      `  Location:  ${f.file}:${f.line}`,
      `  Category:  ${f.category} | Authority: ${f.authority}`,
      `  Excerpt:   ${f.excerpt}`,
      `  Fix:       ${f.remediation}`
    );
  }

  return lines.join("\n");
}

export function formatScanMarkdown(report            )         {
  const lines           = [
    `# Trial Ethics & Work-Product Readiness Report`,
    "",
    `- **Readiness Score:** \`${report.score}/100 (${report.grade})\``,
    `- **Files Scanned:** \`${report.scannedFiles}\``,
    `- **Total Findings:** \`${report.findings.length}\` (Critical: ${report.summaryBySeverity.critical}, High: ${report.summaryBySeverity.high}, Medium: ${report.summaryBySeverity.medium}, Low: ${report.summaryBySeverity.low})`,
    "",
  ];

  if (report.findings.length === 0) {
    lines.push("> **PASS:** Zero compliance, privilege, bias, or methodology findings detected.");
    return lines.join("\n");
  }

  lines.push(
    "| Severity | Rule ID | File:Line | Authority | Finding & Fix |",
    "|---|---|---|---|---|"
  );

  for (const f of report.findings) {
    const safeFix = `${f.title} — ${f.remediation}`.replace(/\|/g, "\\|");
    lines.push(
      `| **${f.severity.toUpperCase()}** | \`${f.ruleId}\` | \`${f.file}:${f.line}\` | ${f.authority} | ${safeFix} |`
    );
  }

  return lines.join("\n");
}

function severityToSarifLevel(severity          )                               {
  if (severity === "critical" || severity === "high") return "error";
  if (severity === "medium") return "warning";
  return "note";
}

export function formatScanSarif(report            , version         = "1.0.0")         {
  const sarif = {
    $schema: "https://json.schemastore.org/sarif-2.1.0.json",
    version: "2.1.0",
    runs: [
      {
        tool: {
          driver: {
            name: "modern-jury-guidance",
            version,
            informationUri: "https://smithdak.github.io/modern-jury-guidance/",
            rules: COMPLIANCE_RULES.map((r) => ({
              id: r.id,
              name: r.title,
              shortDescription: { text: r.title },
              fullDescription: { text: r.explanation },
              help: { text: `${r.remediation} (Authority: ${r.authority})` },
              defaultConfiguration: {
                level: severityToSarifLevel(r.severity),
              },
              properties: {
                category: r.category,
                authority: r.authority,
                severity: r.severity,
                weight: r.weight,
              },
            })),
          },
        },
        results: report.findings.map((f) => ({
          ruleId: f.ruleId,
          level: severityToSarifLevel(f.severity),
          message: {
            text: `${f.title}: ${f.explanation} Remediation: ${f.remediation}`,
          },
          locations: [
            {
              physicalLocation: {
                artifactLocation: { uri: f.file },
                region: {
                  startLine: f.line,
                  snippet: { text: f.excerpt },
                },
              },
            },
          ],
          properties: {
            authority: f.authority,
            category: f.category,
            severity: f.severity,
          },
        })),
        properties: {
          readinessScore: report.score,
          readinessGrade: report.grade,
          scannedFiles: report.scannedFiles,
        },
      },
    ],
  };

  return JSON.stringify(sarif, null, 2);
}
