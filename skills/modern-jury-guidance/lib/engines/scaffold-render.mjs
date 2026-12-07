                                 
                      
                        
                    
                            
                          
                      
                                 
 

export const DEFAULT_FIELD_VALUES                         = {
  matter_code: "MATTER-2026-001",
  jurisdiction: "Superior Court / U.S. District Court (Confirm Local Rules)",
  case_type: "Complex Civil Litigation",
  retaining_counsel: "Retaining Trial Counsel",
  consultant_team: "Lead Consultant & Associate Jury Consultant",
  target_date: "2026-05-15",
  research_format: "Summary Mock Trial (36 venue-matched jurors, 3 panels of 12)",
  age_18_34_pct: "28%",
  age_35_54_pct: "36%",
  age_55_plus_pct: "36%",
  time_allotment: "45 minutes attorney-conducted oral voir dire",
  panel_id: "Panel-A (N = 12)",
  panel_outcome: "Plaintiff 7 / Defense 5 (Unanimous Verdict Not Reached)",
  witness_role: "Corporate 30(b)(6) Representative",
  high_friction_topic_1: "Internal safety review timeline",
  high_friction_topic_2: "Prior customer feedback records",
  sample_size: "36",
  panel_count: "3",
  plaintiff_pct: "58.3",
  defense_pct: "41.7",
  group_outcomes_summary: "2 Plaintiff Panels, 1 Defense Panel",
  core_liability_driver: "Chronological gap between internal warning email and field notice",
  damages_mean: "$3,680,000",
  damages_median: "$1,900,000",
  damages_iqr: "$1,550,000 – $2,250,000",
  damages_trimmed_mean: "$1,920,000",
  outlier_count: "2 extreme high anchors (> 1.5x IQR)",
  predictor_1: "Corporate Safety Skepticism",
  predictor_1_strength: "Strong (Cramér's V = 0.62)",
  predictor_2: "Regulatory Agency Trust",
  predictor_2_strength: "Moderate (Cramér's V = 0.44)",
  trial_day: "1",
  shadow_panel_size: "6",
  morning_summary: "Opening Statements & First Fact Witness Direct",
  afternoon_summary: "Cross-Examination & Key Timeline Exhibit Introduction",
};

export function renderTemplateMarkdown(
  templateContent        ,
  params                 = {}
)         {
  const values                         = {
    ...DEFAULT_FIELD_VALUES,
    ...(params.matterCode ? { matter_code: params.matterCode } : {}),
    ...(params.jurisdiction ? { jurisdiction: params.jurisdiction } : {}),
    ...(params.caseType ? { case_type: params.caseType } : {}),
    ...(params.retainingCounsel ? { retaining_counsel: params.retainingCounsel } : {}),
    ...(params.consultantTeam ? { consultant_team: params.consultantTeam } : {}),
    ...(params.targetDate ? { target_date: params.targetDate } : {}),
    ...(params.extra ?? {}),
  };

  return templateContent.replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (_full, key        ) => {
    const k = key.toLowerCase();
    return values[k] ?? key.replace(/_/g, " ");
  });
}

function escapeHtml(s        )         {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatInlineMarkdown(line        )         {
  return escapeHtml(line)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

/**
 * Generates clean Microsoft Word-compatible HTML (.doc) that opens directly in MS Word,
 * LibreOffice Writer, and Google Docs with crisp courtroom typography and privilege banner.
 */
export function renderWordDocHtml(title        , markdown        )         {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const bodyParts           = [];
  let inList = false;
  let inTable = false;

  const closeBlocks = () => {
    if (inList) {
      bodyParts.push("</ul>");
      inList = false;
    }
    if (inTable) {
      bodyParts.push("</tbody></table>");
      inTable = false;
    }
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ;
    const trimmed = line.trim();

    if (!trimmed) {
      closeBlocks();
      continue;
    }

    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      if (inList) {
        bodyParts.push("</ul>");
        inList = false;
      }
      const cells = trimmed
        .slice(1, -1)
        .split("|")
        .map((c) => c.trim());
      if (cells.every((c) => /^[-:]+$/.test(c))) {
        continue;
      }
      if (!inTable) {
        inTable = true;
        bodyParts.push(
          '<table style="border-collapse:collapse;width:100%;margin:12px 0;"><thead><tr>' +
            cells
              .map(
                (c) =>
                  `<th style="border:1px solid #b8ae9e;background:#f1ede6;padding:6px 8px;text-align:left;">${formatInlineMarkdown(c)}</th>`
              )
              .join("") +
            "</tr></thead><tbody>"
        );
      } else {
        bodyParts.push(
          "<tr>" +
            cells
              .map(
                (c) =>
                  `<td style="border:1px solid #dcd5c9;padding:6px 8px;vertical-align:top;">${formatInlineMarkdown(c)}</td>`
              )
              .join("") +
            "</tr>"
        );
      }
      continue;
    }

    if (inTable) {
      bodyParts.push("</tbody></table>");
      inTable = false;
    }

    if (trimmed.startsWith(">")) {
      if (inList) {
        bodyParts.push("</ul>");
        inList = false;
      }
      bodyParts.push(
        `<div style="border:1px solid #1e3a5f;background:#f1ede6;padding:8px 12px;margin:8px 0;font-size:10pt;">${formatInlineMarkdown(trimmed.replace(/^>\s*/, ""))}</div>`
      );
    } else if (trimmed.startsWith("# ")) {
      if (inList) {
        bodyParts.push("</ul>");
        inList = false;
      }
      bodyParts.push(
        `<h1 style="color:#1e3a5f;font-size:18pt;margin:16px 0 8px;">${formatInlineMarkdown(trimmed.slice(2))}</h1>`
      );
    } else if (trimmed.startsWith("## ")) {
      if (inList) {
        bodyParts.push("</ul>");
        inList = false;
      }
      bodyParts.push(
        `<h2 style="color:#1e3a5f;font-size:13pt;border-bottom:1px solid #dcd5c9;padding-bottom:3px;margin:14px 0 6px;">${formatInlineMarkdown(trimmed.slice(3))}</h2>`
      );
    } else if (trimmed.startsWith("### ")) {
      if (inList) {
        bodyParts.push("</ul>");
        inList = false;
      }
      bodyParts.push(
        `<h3 style="color:#161a22;font-size:11pt;margin:10px 0 4px;">${formatInlineMarkdown(trimmed.slice(4))}</h3>`
      );
    } else if (/^[-*]\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed)) {
      if (!inList) {
        inList = true;
        bodyParts.push('<ul style="margin:6px 0 10px 18px;">');
      }
      const itemText = trimmed.replace(/^(?:[-*]|\d+\.)\s+/, "");
      bodyParts.push(`<li style="margin:3px 0;">${formatInlineMarkdown(itemText)}</li>`);
    } else {
      if (inList) {
        bodyParts.push("</ul>");
        inList = false;
      }
      bodyParts.push(`<p style="margin:6px 0;line-height:1.45;">${formatInlineMarkdown(trimmed)}</p>`);
    }
  }

  closeBlocks();

  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="en">
<head>
<meta charset="utf-8">
<title>${escapeHtml(title)}</title>
<style>
body { font-family: Georgia, "Times New Roman", serif; color: #161a22; max-width: 720px; margin: 24px auto; font-size: 11pt; }
code { font-family: Consolas, monospace; font-size: 9.5pt; background: #f1ede6; padding: 1px 4px; }
</style>
</head>
<body>
${bodyParts.join("\n")}
</body>
</html>`;
}
