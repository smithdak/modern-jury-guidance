import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
                                                                     
import { tokenize } from "../utils/text.mjs";
import { loadAllGuides, loadAllTemplates, loadStandardsData } from "./corpus.mjs";

export const BM25_K1 = 1.5;
export const BM25_B = 0.75;
export const RRF_K = 60;

function countTerms(tokens          )                         {
  const counts                         = {};
  for (const tok of tokens) {
    counts[tok] = (counts[tok] ?? 0) + 1;
  }
  const sorted                         = {};
  for (const key of Object.keys(counts).sort()) {
    sorted[key] = counts[key] ;
  }
  return sorted;
}

function buildExcerpt(raw        , maxLen         = 340)         {
  const compact = raw
    .replace(/\{\{\s*GUIDE_REF\(\s*['"]([a-z0-9-]+)['"]\s*\)\s*\}\}/g, "$1")
    .replace(/^#+\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
  if (compact.length <= maxLen) return compact;
  return `${compact.slice(0, maxLen - 3).trimEnd()}...`;
}

export function buildHybridSearchIndex(repoRoot        )                    {
  const guides = loadAllGuides(repoRoot);
  const templates = loadAllTemplates(repoRoot);
  const standardsBundle = loadStandardsData(repoRoot);

  const rawDocs         
               
                                            
                  
                     
                        
                        
                         
                 
                      
                    
     = [];

  for (const g of guides) {
    const fullText = [
      g.title,
      g.frontmatter.description,
      g.frontmatter.standards.join(" "),
      g.frontmatter.category.replace(/-/g, " "),
      g.body,
    ].join("\n");

    rawDocs.push({
      id: g.id,
      kind: "guide",
      title: g.title,
      category: g.frontmatter.category,
      description: g.frontmatter.description,
      standards: [...g.frontmatter.standards].sort(),
      casePhases: [...g.frontmatter["case-phases"]].sort(),
      text: fullText,
      titleText: `${g.title} ${g.id.replace(/-/g, " ")} ${g.frontmatter.standards.join(" ")}`,
      excerpt: buildExcerpt(g.body),
    });
  }

  for (const t of templates) {
    rawDocs.push({
      id: `template:${t.id}`,
      kind: "template",
      title: t.title,
      category: "work-product-templates",
      description: `Pre-stamped privileged work-product template (${t.fileName})`,
      standards: ["FRCP 26(b)(3)", "FRCP 26(b)(4)(D)", "Kovel"],
      casePhases: ["all-phases"],
      text: `${t.title}\n${t.content}`,
      titleText: `${t.title} ${t.id.replace(/-/g, " ")} template`,
      excerpt: buildExcerpt(t.content),
    });
  }

  for (const stdKey of Object.keys(standardsBundle).sort()) {
    const val = standardsBundle[stdKey]                      ;
    const serialized = JSON.stringify(val);
    const title = typeof val?.title === "string" ? val.title : stdKey;
    rawDocs.push({
      id: `standard:${stdKey}`,
      kind: "standard",
      title,
      category: "standards-data",
      description: `Structured 2026 jury consulting reference dataset (${stdKey}.json)`,
      standards: [title],
      casePhases: ["all-phases"],
      text: `${title}\n${serialized}`,
      titleText: `${title} ${stdKey.replace(/-/g, " ")}`,
      excerpt: buildExcerpt(title + " — " + serialized.replace(/[{}"[\]]/g, " "), 300),
    });
  }

  rawDocs.sort((a, b) => a.id.localeCompare(b.id));

  // Pass 1: tokenize & compute DF
  const dfMap                         = {};
  const tempDocs         
                                   
                               
                                    
                   
     = [];

  let totalLength = 0;

  for (const doc of rawDocs) {
    const tokens = tokenize(doc.text);
    const titleTokens = tokenize(doc.titleText);
    const tf = countTerms(tokens);
    const titleTf = countTerms(titleTokens);
    const length = Math.max(1, tokens.length);
    totalLength += length;

    for (const term of Object.keys(tf)) {
      dfMap[term] = (dfMap[term] ?? 0) + 1;
    }

    tempDocs.push({ meta: doc, tf, titleTf, length });
  }

  const N = Math.max(1, tempDocs.length);
  const avgDocLength = totalLength / N;

  const sortedDf                         = {};
  for (const key of Object.keys(dfMap).sort()) {
    sortedDf[key] = dfMap[key] ;
  }

  // Pass 2: compute sublinear TF-IDF L2 norms
  const docs                   = tempDocs.map(({ meta, tf, titleTf, length }) => {
    let normSq = 0;
    for (const term of Object.keys(tf)) {
      const freq = tf[term] ;
      const df = sortedDf[term] ?? 1;
      const idf = Math.log((N + 1) / (df + 1)) + 1;
      const sublinearTf = 1 + Math.log(freq);
      const w = sublinearTf * idf;
      normSq += w * w;
    }

    return {
      id: meta.id,
      kind: meta.kind,
      title: meta.title,
      category: meta.category,
      description: meta.description,
      standards: meta.standards,
      casePhases: meta.casePhases,
      excerpt: meta.excerpt,
      length,
      tf,
      titleTf,
      tfidfNorm: Math.sqrt(normSq) || 1,
    };
  });

  return {
    schemaVersion: "1.0.0",
    builtFromCount: docs.length,
    avgDocLength,
    k1: BM25_K1,
    b: BM25_B,
    rrfK: RRF_K,
    df: sortedDf,
    docs,
  };
}

/**
 * Deterministic gzip serialization: zeroes header mtime bytes [4..7] and forces Unix OS byte [9] = 3
 * so identical index payloads produce byte-for-byte identical SHA-256 hashes across OSes.
 */
export function serializeIndexDeterministicGzip(index                   )         {
  const json = JSON.stringify(index);
  const compressed = Buffer.from(zlib.gzipSync(Buffer.from(json, "utf8"), { level: 9 }));
  // RFC 1952 gzip header: bytes 4..7 = MTIME, byte 9 = OS (3 = Unix)
  compressed[4] = 0;
  compressed[5] = 0;
  compressed[6] = 0;
  compressed[7] = 0;
  compressed[9] = 3;
  return compressed;
}

export function writeHybridSearchIndex(repoRoot        , outPath        )                    {
  const index = buildHybridSearchIndex(repoRoot);
  const gz = serializeIndexDeterministicGzip(index);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, gz);
  return index;
}
