import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
                                                                           
import { buildPolicyBanner } from "../config/mjgrc.mjs";
import { tokenize } from "../utils/text.mjs";

export const SPILL_THRESHOLD_BYTES = 9728; // 9.5 KB automatic CLI spill guard

export function loadHybridSearchIndex(gzPath        )                    {
  const rawGz = fs.readFileSync(gzPath);
  const json = zlib.gunzipSync(rawGz).toString("utf8");
  return JSON.parse(json)                     ;
}

export function hybridSearch(
  index                   ,
  query        ,
  options                                                                                  = {}
)              {
  const rawLimit = options.limit;
  const limit =
    typeof rawLimit === "number" && Number.isFinite(rawLimit)
      ? Math.max(1, Math.floor(rawLimit))
      : 8;
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return [];

  const uniqueQueryTerms = [...new Set(queryTokens)].sort();
  const queryTf                         = {};
  for (const t of queryTokens) {
    queryTf[t] = (queryTf[t] ?? 0) + 1;
  }

  const N = Math.max(1, index.docs.length);
  const k1 = index.k1 || 1.5;
  const b = index.b || 0.75;
  const rrfK = index.rrfK || 60;
  const avgdl = index.avgDocLength || 1;

  // Query sublinear TF-IDF vector
  const qWeights                         = {};
  let qNormSq = 0;
  for (const term of uniqueQueryTerms) {
    const df = index.df[term] ?? 0;
    if (df === 0) continue;
    const idf = Math.log((N + 1) / (df + 1)) + 1;
    const w = (1 + Math.log(queryTf[term] )) * idf;
    qWeights[term] = w;
    qNormSq += w * w;
  }
  const qNorm = Math.sqrt(qNormSq) || 1;

  const eligibleDocs = index.docs.filter((doc) => {
    if (options.category && doc.category !== options.category) return false;
    if (options.kind && doc.kind !== options.kind) return false;
    return true;
  });

  const bm25Scores                                       = [];
  const tfidfScores                                       = [];

  for (const doc of eligibleDocs) {
    let bm25 = 0;
    let dot = 0;

    for (const term of uniqueQueryTerms) {
      const df = index.df[term] ?? 0;
      if (df === 0) continue;

      const tf = doc.tf[term] ?? 0;
      const titleTf = doc.titleTf[term] ?? 0;

      if (tf > 0 || titleTf > 0) {
        // Okapi BM25 IDF (Lucene-safe positive variant)
        const bm25Idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        const effectiveTf = tf + titleTf * 2.2;
        const denom = effectiveTf + k1 * (1 - b + b * (doc.length / avgdl));
        bm25 += bm25Idf * ((effectiveTf * (k1 + 1)) / denom);
      }

      if (tf > 0) {
        const idf = Math.log((N + 1) / (df + 1)) + 1;
        const docW = (1 + Math.log(tf)) * idf;
        const qW = qWeights[term] ?? 0;
        dot += docW * qW;
      }
    }

    if (bm25 > 0) {
      bm25Scores.push({ id: doc.id, score: bm25 });
    }
    const cosine = dot / (doc.tfidfNorm * qNorm);
    if (cosine > 0) {
      tfidfScores.push({ id: doc.id, score: cosine });
    }
  }

  // Deterministic ranking with lexicographic ID tie-breaker
  bm25Scores.sort((a, bItem) => bItem.score - a.score || a.id.localeCompare(bItem.id));
  tfidfScores.sort((a, bItem) => bItem.score - a.score || a.id.localeCompare(bItem.id));

  const bm25RankMap = new Map                ();
  bm25Scores.forEach((item, idx) => bm25RankMap.set(item.id, idx + 1));

  const tfidfRankMap = new Map                ();
  tfidfScores.forEach((item, idx) => tfidfRankMap.set(item.id, idx + 1));

  const candidateIds = new Set        ([
    ...bm25RankMap.keys(),
    ...tfidfRankMap.keys(),
  ]);

  const docById = new Map(eligibleDocs.map((d) => [d.id, d]));
  const fused              = [];

  for (const id of candidateIds) {
    const doc = docById.get(id) ;
    const rBm25 = bm25RankMap.get(id) ?? null;
    const rTfidf = tfidfRankMap.get(id) ?? null;
    const rrfScore =
      (rBm25 !== null ? 1 / (rrfK + rBm25) : 0) +
      (rTfidf !== null ? 1 / (rrfK + rTfidf) : 0);

    fused.push({
      id: doc.id,
      kind: doc.kind,
      title: doc.title,
      category: doc.category,
      description: doc.description,
      standards: doc.standards,
      score: Math.round(rrfScore * 1_000_000) / 1_000_000,
      bm25Rank: rBm25,
      tfidfRank: rTfidf,
      excerpt: doc.excerpt,
    });
  }

  fused.sort((a, bItem) => bItem.score - a.score || a.id.localeCompare(bItem.id));
  return fused.slice(0, limit);
}

                                          
                 
                   
                           
                     
 

export function formatRetrieveWithPolicyAndSpill(
  query        ,
  hits             ,
  config           ,
  options   
                                                    
                                 
                         
    = {}
)                          {
  const banner = buildPolicyBanner(config);
  const sections           = [
    banner,
    "",
    `Query: "${query}"`,
    `Matches Returned: ${hits.length} (Hybrid Okapi BM25 k1=1.5/b=0.75 + Sublinear TF-IDF Cosine + RRF k=60)`,
    "",
  ];

  if (hits.length === 0) {
    sections.push("No matching playbooks or standards found. Try broader litigation consulting keywords (e.g., 'CCP 231.7', 'mock trial damages', 'ABA 466', 'Kovel privilege').");
  } else {
    hits.forEach((hit, idx) => {
      sections.push(
        `${idx + 1}. [${hit.kind.toUpperCase()}] ${hit.title} (${hit.id})`,
        `   Category: ${hit.category} | RRF Score: ${hit.score.toFixed(6)} (BM25 #${hit.bm25Rank ?? "-"}, TF-IDF #${hit.tfidfRank ?? "-"})`,
        `   Summary: ${hit.description}`,
        `   Standards: ${hit.standards.join(", ") || "ASTC"}`,
        `   Excerpt: ${hit.excerpt}`,
        ""
      );
      const fullBody = options.fullContentLookup?.get(hit.id);
      if (fullBody) {
        sections.push("--- FULL PLAYBOOK CONTENT ---", fullBody, "--- END PLAYBOOK ---", "");
      }
    });
  }

  const fullText = sections.join("\n");
  const byteLength = Buffer.byteLength(fullText, "utf8");
  const threshold = options.spillThresholdBytes ?? SPILL_THRESHOLD_BYTES;
  const allowSpill = options.allowSpill !== false;

  if (allowSpill && byteLength > threshold) {
    const hash = crypto.createHash("sha256").update(fullText).digest("hex").slice(0, 10);
    const spillFile = path.join(os.tmpdir(), `mjg-retrieve-${hash}.txt`);
    fs.writeFileSync(spillFile, fullText, "utf8");

    const digestLines = [
      banner,
      "",
      `[OUTPUT SPILLED AUTOMATICALLY: ${byteLength} bytes exceeded ${threshold}-byte CLI budget]`,
      `Full retrieval saved locally to: ${spillFile}`,
      "",
      `Top ${hits.length} Matches for "${query}":`,
      ...hits.map(
        (h, i) => `  ${i + 1}. ${h.id} — ${h.title} (${h.category}, RRF=${h.score.toFixed(6)})`
      ),
    ];
    return {
      output: digestLines.join("\n"),
      spilled: true,
      spillPath: spillFile,
      byteLength,
    };
  }

  return {
    output: fullText,
    spilled: false,
    spillPath: null,
    byteLength,
  };
}
