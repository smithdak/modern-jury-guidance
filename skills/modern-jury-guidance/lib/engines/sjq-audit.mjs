                                                                   
import { fleschKincaidReadability } from "../utils/stats.mjs";
import { scoreToGrade } from "../utils/text.mjs";

const LEADING_PATTERNS                                      = [
  {
    rx: /\b(?:wouldn't\s+you\s+agree|don't\s+you\s+(?:agree|think)\s+that|isn't\s+it\s+true\s+that)\b/i,
    hint: "Replace leading stem with balanced neutral wording ('Which statement comes closest to your honest view...').",
  },
  {
    rx: /\b(?:frivolous\s+(?:lawsuits?|claims?)|out-of-control\s+(?:verdicts?|insurance|damages)|greedy\s+(?:corporations?|plaintiffs?)|runaway\s+juries|jackpot\s+justice)\b/i,
    hint: "Remove emotionally loaded adjectives that bias responses and invite judicial redlines.",
  },
  {
    rx: /\bdo\s+you\s+agree\s+that\b/i,
    hint: "Offer symmetric response choices (Agree / Neutral / Disagree) instead of nudging agreement.",
  },
];

const PRIVACY_TRAP_PATTERNS                                       = [
  {
    rx: /\b(?:political\s+(?:party\s+registration|affiliation)|party\s+affiliation|who\s+did\s+you\s+vote\s+for|presidential\s+election|democrat\s+or\s+republican)\b/i,
    label: "Political party / voting history probe (frequently struck by judges as intrusive).",
  },
  {
    rx: /\b(?:what\s+church|religious\s+(?:denomination|beliefs?|affiliation)|attend\s+weekly|place\s+of\s+worship)\b/i,
    label: "Religious affiliation probe (intrusive privacy trap unless strictly case-relevant).",
  },
  {
    rx: /\b(?:diagnosed\s+with\s+(?:depression|anxiety|bipolar)|psychiatric\s+medications?|mental\s+health\s+treatment|prescription\s+medications?)\b/i,
    label: "Sensitive personal psychiatric/medical diagnosis probe (requires narrow case relevance + private bench opt-in).",
  },
  {
    rx: /\b(?:(?:exact\s+)?(?:annual\s+)?household\s+net\s+worth|exact\s+annual\s+income|social\s+security\s+number|bank\s+account|sexual\s+orientation)\b/i,
    label: "Intrusive personal financial/PII/privacy probe (typically barred by court privacy rules).",
  },
];

const DOUBLE_BARRELED_PATTERNS           = [
  /\band\s+(?:do\s+you|have\s+you|would\s+you|are\s+you|did\s+you|who\s+did\s+you|what\s+(?:church|party|religion))\b/i,
  /\band\s+that\s+[a-z]+\s+(?:often|frequently|usually|should)\b/i,
  /\band\s+(?:satisfied|happy|unhappy|concerned)\s+with\b/i,
];

const CAUSE_COMMITMENT_RX =
  /\b(?:fair\s+and\s+impartial|follow\s+the\s+judge'?s\s+(?:legal\s+)?instructions|equal\s+starting\s+line|set\s+aside|personal.*difficulty\s+following)\b/i;

const PRIVATE_OPT_IN_RX = /\b(?:request\s+private\s+follow[- ]?up|discuss.*privately\s+with\s+the\s+judge|bench\s+conference)\b/i;

export function auditSjqInstrument(rawText        )                 {
  const normalized = rawText.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  const findings                    = [];

  // Extract question lines (numbered "1. ...", "Q1: ...", "Question 1: ...", "1a. ...", or lines ending in "?")
  const questionItems                                        = [];
  for (let i = 0; i < lines.length; i += 1) {
    const trimmed = lines[i] .trim();
    if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith(">")) continue;
    if (/^(?:(?:Q|Question)\s*)?\d+[a-z]?[.):]\s+/i.test(trimmed) || trimmed.endsWith("?")) {
      questionItems.push({ line: i + 1, text: trimmed });
    }
  }

  let findingSeq = 1;
  for (const item of questionItems) {
    // 1. Leading / loaded wording
    for (const lp of LEADING_PATTERNS) {
      if (lp.rx.test(item.text)) {
        findings.push({
          id: `SJQ-${String(findingSeq++).padStart(2, "0")}`,
          category: "leading",
          severity: "high",
          line: item.line,
          itemExcerpt: item.text.slice(0, 140),
          message: "Leading or loaded phrasing detected in questionnaire item.",
          suggestion: lp.hint,
        });
        break;
      }
    }

    // 2. Double-barreled check
    const questionMarkCount = (item.text.match(/\?/g) ?? []).length;
    const isDouble =
      questionMarkCount >= 2 ||
      DOUBLE_BARRELED_PATTERNS.some((rx) => rx.test(item.text));
    if (isDouble) {
      findings.push({
        id: `SJQ-${String(findingSeq++).padStart(2, "0")}`,
        category: "double-barreled",
        severity: "medium",
        line: item.line,
        itemExcerpt: item.text.slice(0, 140),
        message: "Double-barreled question asks multiple distinct things in one item.",
        suggestion:
          "Split into separate numbered questions so jurors answer one clear factual or attitudinal prompt at a time.",
      });
    }

    // 3. Privacy traps
    for (const pt of PRIVACY_TRAP_PATTERNS) {
      if (pt.rx.test(item.text)) {
        findings.push({
          id: `SJQ-${String(findingSeq++).padStart(2, "0")}`,
          category: "privacy-trap",
          severity: "high",
          line: item.line,
          itemExcerpt: item.text.slice(0, 140),
          message: `Judicial-strike privacy risk: ${pt.label}`,
          suggestion:
            "Remove unless directly tied to a core disputed claim and approved by counsel; include a '[ ] Request Private Follow-Up' checkbox on sensitive experience items.",
        });
      }
    }

    // 4. Per-item readability legalese check
    const itemRead = fleschKincaidReadability(item.text);
    if (itemRead.words >= 12 && itemRead.gradeLevel >= 13) {
      findings.push({
        id: `SJQ-${String(findingSeq++).padStart(2, "0")}`,
        category: "readability",
        severity: "medium",
        line: item.line,
        itemExcerpt: item.text.slice(0, 140),
        message: `Dense legalese wording (Flesch-Kincaid Grade ${itemRead.gradeLevel} on this item).`,
        suggestion:
          "Rewrite in crisp everyday English (target Grade 8–9) so jurors answer candidly without confusion.",
      });
    }
  }

  const questionBodyText = questionItems.map((q) => q.text).join("\n") || normalized;
  const readability = fleschKincaidReadability(questionBodyText);
  const questionCount = questionItems.length;
  // Realistic juror completion heuristic: ~0.45 min per question + reading time at 150 wpm
  const estimatedMinutes = Math.max(
    1,
    Math.round((questionCount * 0.45 + readability.words / 150) * 10) / 10
  );

  const hasCauseCommitmentProbe = CAUSE_COMMITMENT_RX.test(normalized);
  const hasPrivacyOptIn = PRIVATE_OPT_IN_RX.test(normalized);

  if (questionCount === 0) {
    return {
      questionCount: 0,
      wordCount: readability.words,
      readabilityGrade: readability.gradeLevel,
      estimatedMinutes: 0,
      hasCauseCommitmentProbe,
      hasPrivacyOptIn,
      score: 0,
      grade: "F",
      findings: [
        {
          id: "SJQ-01",
          category: "missing-cause-probe",
          severity: "high",
          line: 1,
          itemExcerpt: "(No questionnaire items detected)",
          message: "No numbered questionnaire items or questions ending in '?' were detected.",
          suggestion:
            "Paste numbered draft SJQ items (e.g., '1. Have you ever served on a jury?') or oral voir dire questions to run a full readiness audit.",
        },
      ],
    };
  }

  if (questionCount > 0 && !hasCauseCommitmentProbe) {
    findings.push({
      id: `SJQ-${String(findingSeq++).padStart(2, "0")}`,
      category: "missing-cause-probe",
      severity: "high",
      line: 1,
      itemExcerpt: "(Instrument-wide check)",
      message: "Missing explicit cause-challenge fairness & instruction-following commitment probe.",
      suggestion:
        "Add a neutral closing probe asking whether any personal belief or experience would make it difficult to follow the Judge's legal instructions or be completely fair and impartial.",
    });
  }

  if (readability.gradeLevel > 10.5) {
    findings.push({
      id: `SJQ-${String(findingSeq++).padStart(2, "0")}`,
      category: "readability",
      severity: "medium",
      line: 1,
      itemExcerpt: `Overall Reading Grade: ${readability.gradeLevel}`,
      message: `Overall instrument readability is Grade ${readability.gradeLevel} (recommended <= Grade 9.0 for lay jurors).`,
      suggestion:
        "Shorten multi-clause sentences and replace legal/technical vocabulary with plain everyday phrasing.",
    });
  }

  let penalty = 0;
  for (const f of findings) {
    penalty += f.severity === "high" ? 14 : f.severity === "medium" ? 9 : 4;
  }
  const score = Math.max(0, Math.min(100, 100 - penalty));

  return {
    questionCount,
    wordCount: readability.words,
    readabilityGrade: readability.gradeLevel,
    estimatedMinutes,
    hasCauseCommitmentProbe,
    hasPrivacyOptIn,
    score,
    grade: scoreToGrade(score),
    findings,
  };
}

export function formatSjqAuditReport(result                )         {
  const lines           = [
    "==============================================================================",
    `SJQ, VOIR DIRE & SURVEY INSTRUMENT AUDIT`,
    `Readiness Score: ${result.score}/100 (${result.grade}) | Questions: ${result.questionCount} | Est. Juror Time: ${result.estimatedMinutes} min`,
    `Readability: Flesch-Kincaid Grade ${result.readabilityGrade} | Cause Probe: ${result.hasCauseCommitmentProbe ? "Yes" : "MISSING"} | Private Bench Opt-In: ${result.hasPrivacyOptIn ? "Yes" : "Not Detected"}`,
    "==============================================================================",
  ];

  if (result.findings.length === 0) {
    lines.push("PASS: Clean, neutral, readable instrument ready for counsel review.");
    return lines.join("\n");
  }

  for (const f of result.findings) {
    lines.push(
      "",
      `[${f.severity.toUpperCase()}] ${f.id} (${f.category}) — Line ${f.line}`,
      `  Item:       ${f.itemExcerpt}`,
      `  Issue:      ${f.message}`,
      `  Suggestion: ${f.suggestion}`
    );
  }

  return lines.join("\n");
}
