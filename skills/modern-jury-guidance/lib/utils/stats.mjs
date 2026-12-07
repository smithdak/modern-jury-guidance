import { countSyllables } from "./text.mjs";

export function sortNumeric(values          )           {
  return [...values].filter((n) => Number.isFinite(n)).sort((a, b) => a - b);
}

export function mean(values          )         {
  const valid = values.filter((n) => Number.isFinite(n));
  if (valid.length === 0) return 0;
  let sum = 0;
  for (const v of valid) sum += v;
  return sum / valid.length;
}

export function quantile(sorted          , p        )         {
  if (sorted.length === 0) return 0;
  if (sorted.length === 1) return sorted[0] ;
  const clamped = Math.max(0, Math.min(1, p));
  const pos = (sorted.length - 1) * clamped;
  const lower = Math.floor(pos);
  const upper = Math.ceil(pos);
  if (lower === upper) return sorted[lower] ;
  const weight = pos - lower;
  return sorted[lower]  * (1 - weight) + sorted[upper]  * weight;
}

export function median(values          )         {
  const sorted = sortNumeric(values);
  return quantile(sorted, 0.5);
}

export function iqrStats(values          )   
             
                 
             
              
                     
                     
                            
  {
  const sorted = sortNumeric(values);
  if (sorted.length === 0) {
    return {
      q1: 0,
      median: 0,
      q3: 0,
      iqr: 0,
      lowerFence: 0,
      upperFence: 0,
      extremeUpperFence: 0,
    };
  }
  const q1 = quantile(sorted, 0.25);
  const med = quantile(sorted, 0.5);
  const q3 = quantile(sorted, 0.75);
  const iqr = q3 - q1;
  return {
    q1,
    median: med,
    q3,
    iqr,
    lowerFence: q1 - 1.5 * iqr,
    upperFence: q3 + 1.5 * iqr,
    extremeUpperFence: q3 + 3.0 * iqr,
  };
}

export function trimmedMean(values          , proportion         = 0.1)         {
  const sorted = sortNumeric(values);
  if (sorted.length === 0) return 0;
  const trimCount = Math.floor(sorted.length * Math.max(0, Math.min(0.45, proportion)));
  if (trimCount * 2 >= sorted.length) {
    return median(sorted);
  }
  const sliced = sorted.slice(trimCount, sorted.length - trimCount);
  return mean(sliced);
}

export function pearsonCorrelation(xs          , ys          )         {
  const n = Math.min(xs.length, ys.length);
  if (n < 2) return 0;
  const pairs                          = [];
  for (let i = 0; i < n; i += 1) {
    const x = xs[i] ;
    const y = ys[i] ;
    if (Number.isFinite(x) && Number.isFinite(y)) {
      pairs.push([x, y]);
    }
  }
  if (pairs.length < 2) return 0;

  let sumX = 0;
  let sumY = 0;
  for (const [x, y] of pairs) {
    sumX += x;
    sumY += y;
  }
  const meanX = sumX / pairs.length;
  const meanY = sumY / pairs.length;

  let cov = 0;
  let varX = 0;
  let varY = 0;
  for (const [x, y] of pairs) {
    const dx = x - meanX;
    const dy = y - meanY;
    cov += dx * dy;
    varX += dx * dx;
    varY += dy * dy;
  }

  const denom = Math.sqrt(varX * varY);
  if (denom === 0) return 0;
  return Math.max(-1, Math.min(1, cov / denom));
}

function logGamma(z        )         {
  // Lanczos approximation (g = 7, n = 9) — accurate to ~15 decimal digits
  const p = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7,
  ];
  if (z < 0.5) {
    return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  }
  const shifted = z - 1;
  let x = p[0] ;
  for (let i = 1; i < p.length; i += 1) {
    x += p[i]  / (shifted + i);
  }
  const t = shifted + 7.5;
  return 0.5 * Math.log(2 * Math.PI) + (shifted + 0.5) * Math.log(t) - t + Math.log(x);
}

function regularizedGammaP(a        , x        )         {
  if (x <= 0) return 0;
  const gln = logGamma(a);
  if (x < a + 1) {
    let ap = a;
    let sum = 1 / a;
    let del = sum;
    for (let n = 1; n <= 200; n += 1) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * 1e-12) break;
    }
    return Math.max(0, Math.min(1, sum * Math.exp(-x + a * Math.log(x) - gln)));
  }
  // Lentz continued fraction for Q(a, x), then P = 1 - Q
  let b = x + 1 - a;
  let c = 1 / 1e-30;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i <= 200; i += 1) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < 1e-30) d = 1e-30;
    c = b + an / c;
    if (Math.abs(c) < 1e-30) c = 1e-30;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-12) break;
  }
  const q = Math.exp(-x + a * Math.log(x) - gln) * h;
  return Math.max(0, Math.min(1, 1 - q));
}

export function chiSquarePValue(chiSquare        , df        )         {
  if (df <= 0 || !Number.isFinite(chiSquare) || chiSquare <= 0) return 1;
  return Math.max(0, Math.min(1, 1 - regularizedGammaP(df / 2, chiSquare / 2)));
}

                                  
                    
             
                 
                   
                      
                         
                             
                
 

export function chiSquareContingency(matrix            )                  {
  const filteredRows = matrix.filter((r) => r.reduce((a, b) => a + b, 0) > 0);
  if (filteredRows.length < 2) {
    return {
      chiSquare: 0,
      df: 0,
      pValue: 1,
      cramersV: 0,
      minExpected: 0,
      sparseCellsPct: 100,
      sparseCellWarning: true,
      total: 0,
    };
  }
  const colCount = Math.max(...filteredRows.map((r) => r.length));
  const activeColIndices           = [];
  for (let c = 0; c < colCount; c += 1) {
    let colSum = 0;
    for (const r of filteredRows) colSum += r[c] ?? 0;
    if (colSum > 0) activeColIndices.push(c);
  }
  if (activeColIndices.length < 2) {
    return {
      chiSquare: 0,
      df: 0,
      pValue: 1,
      cramersV: 0,
      minExpected: 0,
      sparseCellsPct: 100,
      sparseCellWarning: true,
      total: 0,
    };
  }

  const rows = filteredRows.map((r) => activeColIndices.map((c) => r[c] ?? 0));
  const numRows = rows.length;
  const numCols = activeColIndices.length;

  const rowSums = rows.map((r) => r.reduce((a, b) => a + b, 0));
  const colSums = activeColIndices.map((_, c) =>
    rows.reduce((sum, r) => sum + (r[c] ?? 0), 0)
  );
  const total = rowSums.reduce((a, b) => a + b, 0);
  if (total === 0) {
    return {
      chiSquare: 0,
      df: 0,
      pValue: 1,
      cramersV: 0,
      minExpected: 0,
      sparseCellsPct: 100,
      sparseCellWarning: true,
      total: 0,
    };
  }

  let chiSquare = 0;
  let minExpected = Number.POSITIVE_INFINITY;
  let sparseCount = 0;
  const totalCells = numRows * numCols;

  for (let r = 0; r < numRows; r += 1) {
    for (let c = 0; c < numCols; c += 1) {
      const observed = rows[r] [c] ;
      const expected = (rowSums[r]  * colSums[c] ) / total;
      if (expected < minExpected) minExpected = expected;
      if (expected < 5) sparseCount += 1;
      if (expected > 0) {
        chiSquare += ((observed - expected) ** 2) / expected;
      }
    }
  }

  const df = (numRows - 1) * (numCols - 1);
  const pValue = chiSquarePValue(chiSquare, df);
  const minDim = Math.min(numRows - 1, numCols - 1);
  const cramersV = minDim > 0 ? Math.min(1, Math.sqrt(chiSquare / (total * minDim))) : 0;
  const sparseCellsPct = (sparseCount / totalCells) * 100;

  return {
    chiSquare,
    df,
    pValue,
    cramersV,
    minExpected: Number.isFinite(minExpected) ? minExpected : 0,
    sparseCellsPct,
    sparseCellWarning: sparseCellsPct > 20 || minExpected < 5,
    total,
  };
}

export function classifyCramersV(v        )                                          {
  if (v < 0.1) {
    return {
      label: "Negligible",
      plainEnglish: "Virtually no practical difference between groups; do not prioritize for voir dire.",
    };
  }
  if (v < 0.25) {
    return {
      label: "Weak / Directional",
      plainEnglish: "Slight directional pattern; validate against deliberation quotes before relying on it.",
    };
  }
  if (v < 0.45) {
    return {
      label: "Moderate",
      plainEnglish: "Meaningful diagnostic signal; probe carefully during SJQ and oral voir dire.",
    };
  }
  return {
    label: "Strong",
    plainEnglish: "High-salience attitudinal driver; prioritize in cause-challenge and theme testing.",
  };
}

export function fleschKincaidReadability(text        )   
                     
                
                    
                    
                              
                              
  {
  const cleaned = text.replace(/[#>*_`[\]()]/g, " ").trim();
  const wordMatches = cleaned.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) ?? [];
  const words = wordMatches.length;
  if (words === 0) {
    return {
      gradeLevel: 0,
      words: 0,
      sentences: 0,
      syllables: 0,
      avgWordsPerSentence: 0,
      avgSyllablesPerWord: 0,
    };
  }

  const sentenceSplits = cleaned
    .split(/[.!?]+(?:\s+|$)|\n+/)
    .map((s) => s.trim())
    .filter((s) => /[A-Za-z]/.test(s));
  const sentences = Math.max(1, sentenceSplits.length);

  let syllables = 0;
  for (const w of wordMatches) {
    syllables += countSyllables(w);
  }

  const avgWordsPerSentence = words / sentences;
  const avgSyllablesPerWord = syllables / words;
  const rawGrade = 0.39 * avgWordsPerSentence + 11.8 * avgSyllablesPerWord - 15.59;
  const gradeLevel = Math.max(1, Math.round(rawGrade * 10) / 10);

  return {
    gradeLevel,
    words,
    sentences,
    syllables,
    avgWordsPerSentence: Math.round(avgWordsPerSentence * 10) / 10,
    avgSyllablesPerWord: Math.round(avgSyllablesPerWord * 100) / 100,
  };
}
