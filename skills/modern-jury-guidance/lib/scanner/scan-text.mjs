             
               
              
             
           
                     
import { scoreToGrade } from "../utils/text.mjs";
import { COMPLIANCE_RULES } from "./rules.mjs";

function normalizeSlashes(p        )         {
  return p.replace(/\\/g, "/");
}

export function buildScanReport(scannedFiles        , findings               )             {
  const summaryByCategory                               = {
    "privilege-confidentiality": 0,
    "batson-bias-compliance": 0,
    "social-media-ex-parte": 0,
    "research-methodology": 0,
    "deliverable-quality-scope": 0,
  };

  const summaryBySeverity                           = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  };

  // Deduct full rule weight on first occurrence and 25% on additional occurrences of same rule
  const seenRuleCounts = new Map                ();
  let totalPenalty = 0;

  for (const f of findings) {
    summaryByCategory[f.category] += 1;
    summaryBySeverity[f.severity] += 1;
    const count = (seenRuleCounts.get(f.ruleId) ?? 0) + 1;
    seenRuleCounts.set(f.ruleId, count);
    totalPenalty += count === 1 ? f.weight : Math.ceil(f.weight * 0.25);
  }

  const score = Math.max(0, Math.min(100, Math.round(100 - totalPenalty)));
  const grade = scoreToGrade(score);

  return {
    scannedFiles,
    findings,
    score,
    grade,
    summaryByCategory,
    summaryBySeverity,
  };
}

export function scanText(
  content        ,
  virtualFileName         = "inline-input.md"
)             {
  const normalized = content.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  const findings                = [];
  const isEducationalGuideDoc =
    /^---\n[\s\S]*?\ncategory:\s+/m.test(normalized) ||
    /(?:^|\/)(?:README|PRODUCT|DESIGN|GETTING_STARTED_NO_CODE|ARCHITECTURE|AGENTS|CONTRIBUTING|GOVERNANCE|SECURITY|SUPPORT|ROADMAP|CHANGELOG|SKILL)\.md$/i.test(
      normalizeSlashes(virtualFileName)
    ) ||
    /(?:^|\/)standards-data\//i.test(normalizeSlashes(virtualFileName));

  for (const rule of COMPLIANCE_RULES) {
    // Check document-level negative precondition (e.g., skip rule if required header is present)
    if (
      rule.documentOnlyIfNo &&
      rule.documentOnlyIfNo.some((rx) => rx.test(normalized))
    ) {
      continue;
    }

    // Track matches line by line so exact line numbers and excerpts are reported
    let matchedInFile = false;
    let inProhibitedSection = false;

    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i] ;
      const trimmed = line.trim();
      if (/^#{2,3}\s+/.test(trimmed)) {
        inProhibitedSection = /^#{2,3}\s+(?:Anti-Patterns|Strict\s+Scope|Prohibited)/i.test(trimmed);
      } else if (/^[-*]\s+\*\*Strictly\s+Prohibited/i.test(trimmed)) {
        inProhibitedSection = true;
      } else if (/^[-*]\s+\*\*(?:In\s+Scope|Permitted)/i.test(trimmed)) {
        inProhibitedSection = false;
      }
      if (!trimmed) continue;

      const hit = rule.keepWhen.some((rx) => rx.test(line));
      if (!hit) continue;

      // Evaluate dropWhen strictly against the matched line (never bleeding from adjacent unrelated bullets)
      const dropped = rule.dropWhen.some((rx) => rx.test(line));
      if (dropped) continue;

      // Educational playbooks/specs documenting anti-patterns or prohibited scope lists
      // should not false-positive (never bypass PII/OS-path detection!)
      if (
        rule.id !== "priv-unredacted-juror-pii" &&
        isEducationalGuideDoc &&
        (inProhibitedSection ||
          /`[^`]+`/.test(line) ||
          /"[^"]+"/.test(line) ||
          /'[^']+'/.test(line) ||
          /^\s*\|/.test(line))
      ) {
        continue;
      }

      findings.push({
        ruleId: rule.id,
        category: rule.category,
        severity: rule.severity,
        weight: rule.weight,
        authority: rule.authority,
        title: rule.title,
        explanation: rule.explanation,
        remediation: rule.remediation,
        file: normalizeSlashes(virtualFileName),
        line: i + 1,
        excerpt: line.trim().slice(0, 180),
      });
      matchedInFile = true;
      // Avoid noisy duplicate hits of the exact same rule on consecutive lines unless distinct lines matter
      if (rule.documentOnlyIfNo) break;
    }

    // Also allow multi-line check for rules where keepWhen may span a wrapped line if not yet matched
    if (!matchedInFile && rule.id === "priv-missing-ai-redaction-header") {
      if (
        rule.keepWhen.some((rx) => rx.test(normalized)) &&
        !rule.dropWhen.some((rx) => rx.test(normalized)) &&
        !isEducationalGuideDoc
      ) {
        findings.push({
          ruleId: rule.id,
          category: rule.category,
          severity: rule.severity,
          weight: rule.weight,
          authority: rule.authority,
          title: rule.title,
          explanation: rule.explanation,
          remediation: rule.remediation,
          file: normalizeSlashes(virtualFileName),
          line: 1,
          excerpt: lines[0]?.trim().slice(0, 180) ?? "",
        });
      }
    }
  }

  return buildScanReport(1, findings);
}
