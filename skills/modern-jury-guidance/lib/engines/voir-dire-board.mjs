             
                        
              
               
                     
                     
import { parseCsv } from "../utils/csv.mjs";

                          
               
                    
                                    
                  
                  
                  
                      
 

const POLICY_NEGATION_DROP =
  /\b(?:never\s+(?:cite|rely\s+on|use|strike)|do\s+not\s+(?:cite|rely\s+on|use|strike)|not\s+based\s+on|independent\s+of|unrelated\s+to|without\s+regard\s+to)\b/i;

const STRIKE_GUARD_PATTERNS                   = [
  {
    code: "EXPLICIT-PROTECTED-CLASS",
    authority: "Batson v. Kentucky / J.E.B. v. Alabama / ABA Formal Opinion 517 / CA CCP § 231.7",
    severity: "violation",
    pattern:
      /\b(?:(?:because\s+(?:he|she|they)\s+(?:is|are)|is\s+a|too\s+many|don't\s+want\s+a|prefer\s+not\s+to\s+have|avoid)\s+(?:young\s+|older\s+|elderly\s+)?(?:black|white|african[- ]american|hispanic|latino|latina|asian|native\s+american|woman|women|female|male|man|men|minority|minorities|muslim|jewish|christian|catholic|hindu|gay|lesbian|transgender|lgbtq|immigrant)\b|(?:black|white|african[- ]american|hispanic|latino|latina|asian|native\s+american|muslim|jewish|christian|catholic|hindu|gay|lesbian|transgender|lgbtq|immigrant)\s+(?:woman|women|female|male|man|men|juror|jurors|panelist)\b|(?:female|male|elderly\s+(?:woman|man))\s+juror\b|same\s+(?:race|ethnicity|gender|religion)\s+as\b)/i,
    dropIf: POLICY_NEGATION_DROP,
    message: "Explicit protected-class trait cited in peremptory strike rationale.",
    remediation: "Unlawful under Equal Protection, state statutes, and ABA Model Rule 8.4(g). Withdraw strike unless backed exclusively by verifiable case-specific bias.",
  },
  {
    code: "ABA-517-CONSULTANT-OR-AI-SCAPEGOAT",
    authority: "ABA Formal Opinion 517 (July 9, 2025)",
    severity: "violation",
    pattern:
      /\b(?:jury\s+consultant\s+(?:recommended|said|flagged|advised)|consultant\s+(?:recommended|flagged)|ai\s+(?:model\s+)?score|algorithm\s+recommended|predictive\s+model\s+flagged|model\s+said\s+to\s+strike)\b/i,
    dropIf: POLICY_NEGATION_DROP,
    message: "Citing 'jury consultant advice' or 'AI model score' is explicitly invalid under ABA Formal Opinion 517.",
    remediation: "State the specific, verifiable, non-discriminatory juror quote, SJQ item, and case-specific nexus.",
  },
  {
    code: "CCP-231-7-POLICE-COURT-DISTRUST",
    authority: "CA CCP § 231.7(e)(1)-(3) (Civil & Criminal Jan 1, 2026) / WA GR 37(h)(i)-(iii)",
    severity: "violation",
    pattern:
      /\b(?:(?:distrust(?:s|ed|ing)?|skeptical)\s+(?:of\s+)?(?:police|law\s+enforcement|courts|the\s+legal\s+system)|(?:negative|bad)\s+experience\s+with\s+(?:police|cops)|thinks\s+system\s+is\s+unfair|racial\s+profiling|police\s+bias|unfair\s+policing|systemic\s+bias|(?:brother|son|cousin|friend|relative|family\s+member)\s+(?:was\s+)?(?:arrested|convicted|stopped\s+by\s+police|in\s+prison)|prior\s+arrest\s+in\s+family)\b/i,
    dropIf: POLICY_NEGATION_DROP,
    message: "Presumptively invalid proxy: distrust of police/courts or family/friend law-enforcement contact.",
    remediation: "Cannot be used absent clear-and-convincing proof of case-specific inability to evaluate evidence fairly.",
  },
  {
    code: "CCP-231-7-NEIGHBORHOOD-RESIDENCE",
    authority: "CA CCP § 231.7(e)(4) / WA GR 37(h)(iv)",
    severity: "violation",
    pattern:
      /\b(?:high[- ]crime\s+(?:neighborhood|area)|bad\s+neighborhood|rough\s+neighborhood|low[- ]income\s+(?:area|neighborhood)|inner[- ]city|zip\s+code)\b/i,
    dropIf: POLICY_NEGATION_DROP,
    message: "Presumptively invalid proxy: juror's neighborhood or geographic residence.",
    remediation: "Remove all geographic/neighborhood proxies and anchor solely to concrete case-specific statements.",
  },
  {
    code: "CCP-231-7-LANGUAGE-ACCENT",
    authority: "CA CCP § 231.7(e)(7)-(8) / WA GR 37(h)(vii)",
    severity: "violation",
    pattern:
      /\b(?:heavy\s+accent|thick\s+accent|accent|not\s+a\s+native\s+english\s+speaker|english\s+is\s+second\s+language|esl|broken\s+english|limited\s+english|bilingual|speaks\s+spanish|fluent\s+in\s+another\s+language|might\s+translate\s+testimony)\b/i,
    dropIf: POLICY_NEGATION_DROP,
    message: "Presumptively invalid proxy: English proficiency, accent, or bilingual ability.",
    remediation: "Do not strike based on accent or language; statutory English comprehension is solely for the court.",
  },
  {
    code: "CCP-231-7-ATTIRE-STATUS-EDUCATION",
    authority: "CA CCP § 231.7(e)(5)-(6),(9)-(11) / WA GR 37(h)",
    severity: "violation",
    pattern:
      /\b(?:wearing\s+a\s+hoodie|dressed\s+casually|sloppy\s+dress|unkempt|tattoos|hairstyle|attire|personal\s+appearance|unmarried\s+(?:mother|parent)|single\s+(?:mother|parent)|child\s+outside\s+(?:of\s+)?marriage|never\s+married|public\s+assistance|state\s+benefits|government\s+assistance|welfare|food\s+stamps|medicaid|lacks\s+(?:a\s+)?college\s+degree|only\s+high\s+school\s+education|not\s+educated\s+enough|unemployed|underemployed)\b/i,
    dropIf: POLICY_NEGATION_DROP,
    message: "Presumptively invalid proxy: attire/appearance, marital/parental status, public benefits, education, or employment status.",
    remediation: "Remove socioeconomic, family-status, and appearance proxies; verify concrete case-specific bias.",
  },
  {
    code: "CCP-231-7-RAPPORT-OR-TRANSIT-HARDSHIP",
    authority: "CA CCP § 231.7(e)(12)-(13)",
    severity: "violation",
    pattern:
      /\b(?:friendly\s+with\s+another\s+juror|chatting\s+with\s+(?:another\s+)?juror|rapport\s+with\s+(?:another\s+)?juror|bonded\s+with\s+(?:another\s+)?juror|takes\s+the\s+bus|no\s+car|public\s+transit|financial\s+hardship|worried\s+about\s+missing\s+work)\b/i,
    dropIf: POLICY_NEGATION_DROP,
    message: "Presumptively invalid proxy: juror rapport/camaraderie with another juror, public transit, or financial hardship.",
    remediation: "Hardship is addressed exclusively by the court via hardship excusal, and perceived rapport between jurors is presumptively invalid under CCP § 231.7(e)(12)-(13).",
  },
  {
    code: "CCP-231-7-UNCORROBORATED-DEMEANOR",
    authority: "CA CCP § 231.7(g) / WA GR 37(i)",
    severity: "violation",
    pattern:
      /\b(?:refused\s+eye\s+contact|avoided\s+eye\s+contact|no\s+eye\s+contact|crossed\s+(?:her|his|their)?\s*arms|arms\s+crossed|hostile\s+posture|bad\s+attitude|looked\s+bored|seemed\s+inattentive|rolling\s+(?:her|his|their)?\s*eyes|scowled|unfriendly\s+demeanor|cold\s+demeanor|bad\s+vibe|gut\s+feeling)\b/i,
    dropIf:
      /(?<!\bnot\s+|\bnever\s+|\bun)(?:confirmed\s+on\s+the\s+record|judge\s+confirmed|opposing\s+counsel\s+confirmed)\b/i,
    message: "Presumptively invalid uncorroborated demeanor or body-language claim.",
    remediation: "Under CA CCP § 231.7(g) and WA GR 37(i), demeanor requires contemporaneous record confirmation by the judge or opposing counsel AND explicit case relevance.",
  },
];

export function evaluateStrikeReason(strikeReason        )                        {
  const trimmed = strikeReason.trim();
  const flags                                 = [];

  if (!trimmed) {
    return {
      compliant: false,
      riskLevel: "caution",
      flags: [
        {
          code: "MISSING-NEUTRAL-RECORD",
          authority: "ABA Formal Opinion 517 / CA CCP § 231.7",
          message: "No neutral strike reason recorded yet.",
          remediation:
            "Record exact Seat #, SJQ item or verbatim oral voir dire quote, and specific case nexus before counsel exercises this strike.",
        },
      ],
    };
  }

  let hasViolation = false;
  for (const rule of STRIKE_GUARD_PATTERNS) {
    if (rule.pattern.test(trimmed)) {
      if (rule.dropIf && rule.dropIf.test(trimmed)) continue;
      if (rule.severity === "violation") hasViolation = true;
      flags.push({
        code: rule.code,
        authority: rule.authority,
        message: rule.message,
        remediation: rule.remediation,
      });
    }
  }

  if (flags.length === 0 && trimmed.length < 24) {
    flags.push({
      code: "WEAK-UNDOCUMENTED-RATIONALE",
      authority: "ABA Formal Opinion 517 / Comparative Juror Record",
      message: "Strike note is too brief to document a concrete verbatim statement or SJQ anchor.",
      remediation:
        "Expand to include the specific SJQ question number or verbatim oral quote plus clear relevance to case liability or damages.",
    });
  }

  return {
    compliant: !hasViolation && flags.length === 0,
    riskLevel: hasViolation ? "violation" : flags.length > 0 ? "caution" : "pass",
    flags,
  };
}

function parseActionToStatus(raw        )               {
  const v = raw.trim().toLowerCase();
  if (v.includes("cause")) return "cause";
  if (v.includes("plaintiff")) return "plaintiff-strike";
  if (v.includes("defense")) return "defense-strike";
  return "active";
}

function getRowField(
  row                        ,
  headerMap                             ,
  candidates          
)         {
  for (const c of candidates) {
    const key = headerMap.get(c);
    if (key !== undefined && row[key] !== undefined) {
      return row[key] ;
    }
  }
  return "";
}

export function parseVenireCsv(csvText        )                {
  const { headers, rows } = parseCsv(csvText);
  if (headers.length === 0 || rows.length === 0) {
    throw new Error("Venire panel CSV is empty or missing rows.");
  }

  const headerMap = new Map                ();
  for (const h of headers) {
    const norm = h.trim().toLowerCase().replace(/[\s#]+/g, "_").replace(/^_+|_+$/g, "");
    headerMap.set(h.trim().toLowerCase(), h);
    headerMap.set(norm, h);
  }

  return rows
    .map((row, idx)              => {
      const seatRaw = getRowField(row, headerMap, ["seat", "seat_number", "seat_no", "panel_seat"]);
      const seatNum = seatRaw ? Number(seatRaw) : idx + 1;
      const riskStr = getRowField(row, headerMap, ["sjq_risk_score", "risk_score", "risk"]);
      const riskRaw = riskStr ? Number(riskStr) : 3;
      const causeRaw = getRowField(row, headerMap, ["cause_flag", "cause", "cause_risk"]).toLowerCase();
      const seat = Number.isFinite(seatNum) && seatNum > 0 ? seatNum : idx + 1;
      return {
        seat,
        jurorCode:
          getRowField(row, headerMap, ["juror_code", "badge", "juror_id", "code"]) ||
          `V-${String(idx + 1).padStart(2, "0")}`,
        displayLabel:
          getRowField(row, headerMap, ["display_label", "label", "juror_label"]) ||
          `Juror Seat ${seat}`,
        occupation:
          getRowField(row, headerMap, ["occupation", "job", "profession", "employment"]) ||
          "Not Listed",
        sjqRiskScore: Number.isFinite(riskRaw) ? Math.max(1, Math.min(5, riskRaw)) : 3,
        causeFlag: causeRaw === "yes" || causeRaw === "true" || causeRaw === "1",
        attitudinalSummary: getRowField(row, headerMap, ["attitudinal_summary", "summary", "notes"]),
        verbatimQuote: getRowField(row, headerMap, ["verbatim_quote", "quote", "key_quote"]),
        status: parseActionToStatus(
          getRowField(row, headerMap, ["proposed_action", "action", "status"]) || "Keep"
        ),
        strikeReason: getRowField(row, headerMap, ["strike_reason", "reason", "rationale"]),
      };
    })
    .sort((a, b) => a.seat - b.seat);
}

                                  
                   
                          
                                    
                                  
 

function finiteOrDefault(val                    , fallback        )         {
  return typeof val === "number" && Number.isFinite(val) ? val : fallback;
}

export function computeVoirDireBoard(
  jurors               ,
  options                  = {}
)                     {
  const boxSize = Math.max(1, Math.floor(finiteOrDefault(options.boxSize, 12)));
  const alternateCount = Math.max(0, Math.floor(finiteOrDefault(options.alternateCount, 2)));
  const plaintiffPeremptoriesMax = Math.max(
    0,
    Math.floor(finiteOrDefault(options.plaintiffPeremptoriesMax, 4))
  );
  const defensePeremptoriesMax = Math.max(
    0,
    Math.floor(finiteOrDefault(options.defensePeremptoriesMax, 4))
  );

  const sorted = [...jurors].sort((a, b) => a.seat - b.seat);

  const eligible                = [];
  const excusedOrStruck                                                             = [];
  const complianceAlerts                                         = [];

  let plaintiffPeremptoriesUsed = 0;
  let defensePeremptoriesUsed = 0;
  let causeExcusals = 0;

  for (const j of sorted) {
    if (j.status === "active") {
      eligible.push(j);
    } else {
      if (j.status === "cause") causeExcusals += 1;
      else if (j.status === "plaintiff-strike") plaintiffPeremptoriesUsed += 1;
      else if (j.status === "defense-strike") defensePeremptoriesUsed += 1;

      const compliance = evaluateStrikeReason(j.strikeReason);
      excusedOrStruck.push({ ...j, compliance });

      if (j.status !== "cause" && !compliance.compliant) {
        complianceAlerts.push({
          seat: j.seat,
          jurorCode: j.jurorCode,
          status: j.status,
          strikeReason: j.strikeReason,
          compliance,
        });
      }
    }
  }

  const activeBox = eligible.slice(0, boxSize);
  const alternates = eligible.slice(boxSize, boxSize + alternateCount);
  const nextInBoxQueue = eligible.slice(boxSize);

  return {
    boxSize,
    alternateCount,
    plaintiffPeremptoriesMax,
    defensePeremptoriesMax,
    plaintiffPeremptoriesUsed,
    defensePeremptoriesUsed,
    plaintiffPeremptoriesRemaining: Math.max(0, plaintiffPeremptoriesMax - plaintiffPeremptoriesUsed),
    defensePeremptoriesRemaining: Math.max(0, defensePeremptoriesMax - defensePeremptoriesUsed),
    plaintiffOverLimit: plaintiffPeremptoriesUsed > plaintiffPeremptoriesMax,
    defenseOverLimit: defensePeremptoriesUsed > defensePeremptoriesMax,
    causeExcusals,
    activeBox,
    alternates,
    nextInBoxQueue,
    excusedOrStruck,
    complianceAlerts,
  };
}

export function formatVoirDireSummary(state                    )         {
  const lines           = [
    "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT",
    "# Live Voir Dire Strike Grid & Next-In-Box Projection",
    "",
    `- **Active Jury Box (${state.activeBox.length}/${state.boxSize}):** Seats ${state.activeBox.map((j) => j.seat).join(", ") || "None"}`,
    `- **Alternates (${state.alternates.length}/${state.alternateCount}):** Seats ${state.alternates.map((j) => j.seat).join(", ") || "None"}`,
    `- **Next Juror Entering Box:** ${state.nextInBoxQueue[0] ? `Seat ${state.nextInBoxQueue[0].seat} (${state.nextInBoxQueue[0].jurorCode} — ${state.nextInBoxQueue[0].occupation}, Risk ${state.nextInBoxQueue[0].sjqRiskScore}/5)` : "Panel Exhausted"}`,
    `- **Strikes Remaining:** Plaintiff ${state.plaintiffPeremptoriesRemaining}/${state.plaintiffPeremptoriesMax}${state.plaintiffOverLimit ? " [OVER LIMIT]" : ""} | Defense ${state.defensePeremptoriesRemaining}/${state.defensePeremptoriesMax}${state.defenseOverLimit ? " [OVER LIMIT]" : ""} | Cause Excusals: ${state.causeExcusals}`,
    "",
    "## Active Jury Box Seats",
    ...state.activeBox.map(
      (j) =>
        `- Seat ${String(j.seat).padStart(2, "0")} [${j.jurorCode}] | Risk ${j.sjqRiskScore}/5 | ${j.occupation} — ${j.attitudinalSummary}`
    ),
    "",
    "## Next-In-Box Incoming Queue (Top 5)",
    ...state.nextInBoxQueue.slice(0, 5).map(
      (j, idx) =>
        `- Next #${idx + 1}: Seat ${String(j.seat).padStart(2, "0")} [${j.jurorCode}] | Risk ${j.sjqRiskScore}/5 | ${j.occupation} — ${j.attitudinalSummary}`
    ),
  ];

  if (state.complianceAlerts.length > 0) {
    lines.push("", "## BATSON / CA CCP § 231.7 / GR 37 / ABA 517 COMPLIANCE ALERTS");
    for (const alert of state.complianceAlerts) {
      const reasons = alert.compliance.flags.map((f) => `[${f.code}] ${f.message}`).join(" | ");
      lines.push(`- **Seat ${alert.seat} (${alert.status}):** ${reasons}`);
    }
  } else {
    lines.push(
      "",
      "## Batson / CCP § 231.7 / GR 37 / ABA 517 Check",
      "- PASS: All recorded peremptory strike rationales carry compliant neutral anchors."
    );
  }

  return lines.join("\n");
}
