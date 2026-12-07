             
               
                     
                    
                     
import { parseCsv } from "../utils/csv.mjs";
import {
  chiSquareContingency,
  classifyCramersV,
  iqrStats,
  mean,
  median,
  sortNumeric,
  trimmedMean,
} from "../utils/stats.mjs";
import { formatCurrency } from "../utils/text.mjs";

const EXCLUDED_PREDICTOR_COLUMNS = new Set([
  "juror_id",
  "participant_id",
  "id",
  "panel",
  "group",
  "room",
  "verdict",
  "liability",
  "vote",
  "outcome",
  "damages",
  "award",
  "damages_award",
  "total_damages",
  "economic_damages",
  "noneconomic_damages",
  "punitive_damages",
  "liability_confidence",
  "confidence",
  "key_quote",
  "quote",
  "notes",
  "theme_citation",
  "theme",
  "primary_theme",
  "name",
  "juror_name",
  "full_name",
]);

const PROTECTED_DEMOGRAPHIC_COLUMN_RX =
  /^(?:race|ethnicity|race[_ -]?ethnicity|gender|sex|gender[_ -]?identity|sexual[_ -]?orientation|religion|religious[_ -]?affiliation|national[_ -]?origin|nationality|ancestry|citizenship|disability|age|age[_ -]?group|marital[_ -]?status|parental[_ -]?status|zip|zip[_ -]?code|neighborhood|language|native[_ -]?language)$/i;

function normalizeVerdict(raw        )                                        {
  const v = raw.trim().toLowerCase();
  if (v.startsWith("p") || v === "1" || v === "guilty" || v === "liable" || v === "yes") {
    return "Plaintiff";
  }
  if (v.startsWith("d") || v === "0" || v === "not guilty" || v === "not liable" || v === "no") {
    return "Defense";
  }
  return "Undecided";
}

function parseAmount(raw        )         {
  const cleaned = raw.replace(/[$,\s]/g, "").trim();
  if (!cleaned) return 0;
  const num = Number(cleaned);
  return Number.isFinite(num) && num >= 0 ? num : 0;
}

function computeDamagesStats(entries                                            )               {
  const values = entries.map((e) => e.amount);
  const sorted = sortNumeric(values);
  if (sorted.length === 0) {
    return {
      count: 0,
      mean: 0,
      median: 0,
      q1: 0,
      q3: 0,
      iqr: 0,
      trimmedMean10: 0,
      min: 0,
      max: 0,
      upperFence: 0,
      outlierValues: [],
      meanMedianRatio: 1,
      skewFlagged: false,
    };
  }

  const avg = mean(sorted);
  const iqr = iqrStats(sorted);
  const trim10 = trimmedMean(sorted, 0.1);
  const outlierValues = entries
    .filter((e) => {
      if (iqr.iqr > 0) return e.amount > iqr.upperFence;
      // Fallback when clustered identical awards produce IQR = 0 (e.g. [$1M, $1M, $1M, $1M, $50M])
      return iqr.median > 0 && e.amount >= iqr.median * 2.5;
    })
    .sort((a, b) => b.amount - a.amount);
  const ratio = iqr.median > 0 ? avg / iqr.median : avg > 0 ? 99 : 1;

  return {
    count: sorted.length,
    mean: Math.round(avg),
    median: Math.round(iqr.median),
    q1: Math.round(iqr.q1),
    q3: Math.round(iqr.q3),
    iqr: Math.round(iqr.iqr),
    trimmedMean10: Math.round(trim10),
    min: Math.round(sorted[0] ),
    max: Math.round(sorted[sorted.length - 1] ),
    upperFence: Math.round(iqr.upperFence),
    outlierValues,
    meanMedianRatio: Math.round(ratio * 100) / 100,
    skewFlagged: ratio >= 1.35 || outlierValues.length > 0,
  };
}

export function analyzeMockTrialCsv(csvText        )                     {
  const { headers, rows } = parseCsv(csvText);
  if (headers.length === 0 || rows.length === 0) {
    throw new Error("Mock trial CSV is empty or missing data rows.");
  }

  const findHeader = (candidates          )                => {
    const lowerMap = new Map(headers.map((h) => [h.toLowerCase(), h]));
    for (const c of candidates) {
      const hit = lowerMap.get(c);
      if (hit) return hit;
    }
    return null;
  };

  const verdictCol = findHeader(["verdict", "liability", "vote", "outcome"]);
  if (!verdictCol) {
    throw new Error("Mock trial CSV must include a 'verdict' column (Plaintiff / Defense).");
  }
  const damagesCol = findHeader(["damages", "award", "damages_award", "total_damages"]);
  const panelCol = findHeader(["panel", "group", "room"]);
  const idCol = findHeader(["juror_id", "id", "participant_id"]);
  const themeCol = findHeader(["theme_citation", "theme", "primary_theme"]);

  let plaintiffCount = 0;
  let defenseCount = 0;
  let undecidedCount = 0;

  const plaintiffDamagesEntries                                             = [];
  const allDamagesEntries                                             = [];
  const panelMap = new Map 
           
                                                                                     
   ();
  const themeMap = new Map                ();

  const normalizedRows = rows.map((row, idx) => {
    const jurorId = (idCol ? row[idCol] : "") || `MJ-${String(idx + 1).padStart(2, "0")}`;
    const verdict = normalizeVerdict(row[verdictCol] ?? "");
    const damages = damagesCol ? parseAmount(row[damagesCol] ?? "0") : 0;
    const panel = (panelCol ? row[panelCol] : "") || "Panel-1";
    const theme = (themeCol ? row[themeCol] : "") || "";

    if (verdict === "Plaintiff") {
      plaintiffCount += 1;
      plaintiffDamagesEntries.push({ jurorId, amount: damages });
    } else if (verdict === "Defense") {
      defenseCount += 1;
    } else {
      undecidedCount += 1;
    }

    allDamagesEntries.push({ jurorId, amount: verdict === "Defense" ? 0 : damages });

    const pEntry = panelMap.get(panel) ?? {
      total: 0,
      plaintiff: 0,
      defense: 0,
      plaintiffDamages: [],
    };
    pEntry.total += 1;
    if (verdict === "Plaintiff") {
      pEntry.plaintiff += 1;
      pEntry.plaintiffDamages.push(damages);
    } else if (verdict === "Defense") {
      pEntry.defense += 1;
    }
    panelMap.set(panel, pEntry);

    if (theme) {
      themeMap.set(theme, (themeMap.get(theme) ?? 0) + 1);
    }

    return { jurorId, verdict, damages, panel, raw: row };
  });

  const totalJurors = normalizedRows.length;
  const decidedCount = Math.max(1, plaintiffCount + defenseCount);
  const plaintiffPct = Math.round((plaintiffCount / decidedCount) * 1000) / 10;
  const defensePct = Math.round((defenseCount / decidedCount) * 1000) / 10;

  const smallNCaution = totalJurors < 40;
  const smallNBanner =
    totalJurors < 24
      ? `QUALITATIVE-ONLY SAMPLE CAUTION (N = ${totalJurors}): Sample is under 24 mock jurors. Report raw juror counts and verbatim themes only—do NOT present percentages or regressions as statistically generalizable.`
      : smallNCaution
        ? `SMALL-N STATISTICAL CAUTION (N = ${totalJurors}): Sample size is under 40 mock jurors. Treat verdict splits and predictor cross-tabs as directional diagnostic hypotheses—never as probability venue survey margins of error.`
        : `MODERATE RESEARCH SAMPLE (N = ${totalJurors}): Suitable for directional attitudinal screening; still a non-probability research sample rather than a census-weighted venue survey (N >= 300).`;

  const panels = [...panelMap.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([panel, stats]) => ({
      panel,
      total: stats.total,
      plaintiff: stats.plaintiff,
      defense: stats.defense,
      plaintiffPct:
        stats.plaintiff + stats.defense > 0
          ? Math.round((stats.plaintiff / (stats.plaintiff + stats.defense)) * 1000) / 10
          : 0,
      medianPlaintiffDamages: Math.round(median(stats.plaintiffDamages)),
    }));

  const conditionalDamages = computeDamagesStats(plaintiffDamagesEntries);
  const unconditionalDamages = computeDamagesStats(allDamagesEntries);

  // Attitudinal predictor cross-tabs (pure TS Chi-Square + Cramér's V)
  // Always exclude resolved outcome/metadata columns AND protected-class demographic columns (ABA 517 / Batson / CCP § 231.7)
  const resolvedExcluded = new Set(
    [verdictCol, damagesCol, panelCol, idCol, themeCol]
      .filter((c)              => Boolean(c))
      .map((c) => c.toLowerCase())
  );
  const excludedDemographicColumns           = [];
  const predictors                      = [];
  for (const col of headers) {
    const colLower = col.toLowerCase();
    if (EXCLUDED_PREDICTOR_COLUMNS.has(colLower) || resolvedExcluded.has(colLower)) continue;
    if (PROTECTED_DEMOGRAPHIC_COLUMN_RX.test(col.trim())) {
      excludedDemographicColumns.push(col);
      continue;
    }
    const distinctValues = new Set        ();
    for (const r of normalizedRows) {
      const val = (r.raw[col] ?? "").trim();
      if (val) distinctValues.add(val);
    }
    if (distinctValues.size < 2 || distinctValues.size > 6) continue;

    const sortedVals = [...distinctValues].sort();
    const tableRows = sortedVals.map((val) => {
      let p = 0;
      let d = 0;
      for (const r of normalizedRows) {
        if ((r.raw[col] ?? "").trim() === val) {
          if (r.verdict === "Plaintiff") p += 1;
          else if (r.verdict === "Defense") d += 1;
        }
      }
      const tot = p + d;
      return {
        value: val,
        plaintiffCount: p,
        defenseCount: d,
        total: tot,
        plaintiffPct: tot > 0 ? Math.round((p / tot) * 1000) / 10 : 0,
      };
    });

    const matrix = tableRows.map((tr) => [tr.plaintiffCount, tr.defenseCount]);
    const stats = chiSquareContingency(matrix);
    const classified = classifyCramersV(stats.cramersV);

    predictors.push({
      column: col,
      rows: tableRows,
      chiSquare: Math.round(stats.chiSquare * 1000) / 1000,
      df: stats.df,
      pValue: Math.round(stats.pValue * 10000) / 10000,
      cramersV: Math.round(stats.cramersV * 1000) / 1000,
      effectLabel: classified.label,
      plainEnglish: classified.plainEnglish,
      sparseCellWarning: stats.sparseCellWarning,
    });
  }

  predictors.sort((a, b) => b.cramersV - a.cramersV || a.column.localeCompare(b.column));

  // Derive plain-English juror risk clusters from strongest predictor
  const riskClusters                                     = [];
  const topPred = predictors[0];
  if (topPred) {
    for (const row of topPred.rows) {
      const tier =
        row.plaintiffPct >= 70
          ? "High Plaintiff-Leaning Cluster"
          : row.plaintiffPct <= 30
            ? "High Defense-Leaning Cluster"
            : "Swing / Persuadable Cluster";
      riskClusters.push({
        cluster: `${tier} (${topPred.column} = ${row.value})`,
        jurorCount: row.total,
        plaintiffPct: row.plaintiffPct,
        summary: `${row.plaintiffCount}/${row.total} Plaintiff (${row.plaintiffPct}%) vs. ${row.defenseCount}/${row.total} Defense.`,
      });
    }
  }

  const themeCounts = [...themeMap.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([theme, count]) => ({
      theme,
      count,
      pct: Math.round((count / totalJurors) * 1000) / 10,
    }));

  const researchBrief = buildResearchBrief({
    totalJurors,
    plaintiffCount,
    defenseCount,
    undecidedCount,
    plaintiffPct,
    defensePct,
    smallNBanner,
    panels,
    conditionalDamages,
    unconditionalDamages,
    predictors,
    themeCounts,
    excludedDemographicColumns,
  });

  return {
    totalJurors,
    plaintiffCount,
    defenseCount,
    undecidedCount,
    plaintiffPct,
    defensePct,
    smallNCaution,
    smallNBanner,
    panels,
    conditionalDamages,
    unconditionalDamages,
    predictors,
    riskClusters,
    themeCounts,
    excludedDemographicColumns,
    researchBrief,
  };
}

function buildResearchBrief(data   
                      
                         
                       
                         
                       
                     
                       
                                       
                                   
                                     
                                  
                                                 
                                       
 )         {
  const decidedCount = data.plaintiffCount + data.defenseCount;
  const splitSuffix =
    data.undecidedCount > 0
      ? ` of ${decidedCount} decided (${data.totalJurors} total incl. ${data.undecidedCount} undecided)`
      : "";
  const lines           = [
    "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT",
    "Prepared at the Direction of Retaining Counsel (FRCP 26(b)(3) / 26(b)(4)(D))",
    "",
    "# Lead Consultant & Trial Team Research Brief",
    "",
    `> **Methodological Caution:** ${data.smallNBanner}`,
    "",
    "## 1. Verdict Split Summary",
    `- **Total Coded Mock Jurors:** N = ${data.totalJurors}`,
    `- **Plaintiff Verdict:** ${data.plaintiffCount}/${data.undecidedCount > 0 ? decidedCount : data.totalJurors} (${data.plaintiffPct}%${splitSuffix})`,
    `- **Defense Verdict:** ${data.defenseCount}/${data.undecidedCount > 0 ? decidedCount : data.totalJurors} (${data.defensePct}%${splitSuffix})`,
  ];

  if (data.undecidedCount > 0) {
    lines.push(`- **Undecided:** ${data.undecidedCount}/${data.totalJurors}`);
  }

  lines.push("", "## 2. Panel-by-Panel Breakdown");
  for (const p of data.panels) {
    lines.push(
      `- **${p.panel}:** Plaintiff ${p.plaintiff}/${p.total} (${p.plaintiffPct}%), Defense ${p.defense}/${p.total}, Median Plaintiff Award ${formatCurrency(p.medianPlaintiffDamages)}`
    );
  }

  const cd = data.conditionalDamages;
  lines.push(
    "",
    "## 3. Outlier-Safe Damages Profile (Plaintiff-Verdict Jurors)",
    `- **Median (50th Percentile):** ${formatCurrency(cd.median)}`,
    `- **Interquartile Range (25th–75th Pct):** ${formatCurrency(cd.q1)} – ${formatCurrency(cd.q3)} (IQR: ${formatCurrency(cd.iqr)})`,
    `- **10%-Trimmed Mean:** ${formatCurrency(cd.trimmedMean10)}`,
    `- **Arithmetic Mean (Average):** ${formatCurrency(cd.mean)} (Mean/Median Ratio: ${cd.meanMedianRatio}x)`
  );

  if (cd.skewFlagged) {
    const outliersStr =
      cd.outlierValues.length > 0
        ? cd.outlierValues.map((o) => `${o.jurorId} (${formatCurrency(o.amount)})`).join(", ")
        : "Right-tail skew detected";
    lines.push(
      `- **OUTLIER ANCHOR ALERT:** Extreme awards distort the arithmetic average (${outliersStr}). Anchor valuation discussions to Median (${formatCurrency(cd.median)}), IQR, and 10%-Trimmed Mean (${formatCurrency(cd.trimmedMean10)}).`
    );
  }

  lines.push(
    `- **All-Juror Unconditional Median (incl. Defense $0):** ${formatCurrency(data.unconditionalDamages.median)} | Mean: ${formatCurrency(data.unconditionalDamages.mean)}`
  );

  lines.push("", "## 4. Top Non-Discriminatory Attitudinal Predictors (For SJQ & Oral Voir Dire)");
  if (data.predictors.length === 0) {
    lines.push("- No categorical attitudinal columns with 2–6 levels detected.");
  } else {
    for (const pred of data.predictors.slice(0, 5)) {
      const sparseNote = pred.sparseCellWarning ? " [Sparse cell caution: expected < 5]" : "";
      lines.push(
        `- **${pred.column}:** Cramér's V = ${pred.cramersV} (**${pred.effectLabel}**), chi-square = ${pred.chiSquare} (df=${pred.df}, p=${pred.pValue})${sparseNote}. ${pred.plainEnglish}`
      );
    }
  }

  if (data.excludedDemographicColumns.length > 0) {
    lines.push(
      `- **ABA 517 / Batson / CCP § 231.7 Demographic Guardrail:** Excluded protected demographic column(s) (${data.excludedDemographicColumns.join(", ")}) from voir dire strike predictors; use exclusively for venue-census recruitment parity checks.`
    );
  }

  if (data.themeCounts.length > 0) {
    lines.push("", "## 5. Most Cited Case Themes");
    for (const t of data.themeCounts.slice(0, 5)) {
      lines.push(`- **${t.theme}:** ${t.count}/${data.totalJurors} jurors (${t.pct}%)`);
    }
  }

  return lines.join("\n");
}
