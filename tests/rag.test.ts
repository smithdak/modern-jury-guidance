import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { buildPolicyBanner, loadMjgConfig } from "../src/config/mjgrc.ts";
import {
  BM25_B,
  BM25_K1,
  RRF_K,
  buildHybridSearchIndex,
  serializeIndexDeterministicGzip,
} from "../src/rag/index-builder.ts";
import {
  SPILL_THRESHOLD_BYTES,
  formatRetrieveWithPolicyAndSpill,
  hybridSearch,
  loadHybridSearchIndex,
} from "../src/rag/search.ts";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("RAG hybrid index uses exact BM25 (k1=1.5, b=0.75) and RRF (k=60) parameters", () => {
  const index = buildHybridSearchIndex(REPO_ROOT);
  assert.equal(index.k1, BM25_K1);
  assert.equal(index.b, BM25_B);
  assert.equal(index.rrfK, RRF_K);
  assert.equal(index.k1, 1.5);
  assert.equal(index.b, 0.75);
  assert.equal(index.rrfK, 60);
  // 50 guides + 10 templates + 4 standards datasets = 64 docs
  assert.equal(index.builtFromCount, 64);
});

test("Deterministic .json.gz serialization produces byte-for-byte identical SHA-256 with OS byte = 3", () => {
  const idx1 = buildHybridSearchIndex(REPO_ROOT);
  const idx2 = buildHybridSearchIndex(REPO_ROOT);
  const gz1 = serializeIndexDeterministicGzip(idx1);
  const gz2 = serializeIndexDeterministicGzip(idx2);

  assert.equal(gz1[9], 3, "Gzip OS byte [9] must be 3 (Unix)");
  assert.equal(gz1[4], 0);
  assert.equal(gz1[5], 0);
  assert.equal(gz1[6], 0);
  assert.equal(gz1[7], 0);

  const hash1 = crypto.createHash("sha256").update(gz1).digest("hex");
  const hash2 = crypto.createHash("sha256").update(gz2).digest("hex");
  assert.equal(hash1, hash2);

  const builtPath = path.join(REPO_ROOT, "skills", "modern-jury-guidance", "index.json.gz");
  if (fs.existsSync(builtPath)) {
    const builtHash = crypto.createHash("sha256").update(fs.readFileSync(builtPath)).digest("hex");
    assert.equal(builtHash, hash1, "Built index.json.gz matches freshly serialized bytes identically");
  }
});

test("Hybrid search ranks authoritative playbooks deterministically and handles empty/nonsense queries", () => {
  const builtPath = path.join(REPO_ROOT, "skills", "modern-jury-guidance", "index.json.gz");
  const index = fs.existsSync(builtPath)
    ? loadHybridSearchIndex(builtPath)
    : buildHybridSearchIndex(REPO_ROOT);

  assert.deepEqual(hybridSearch(index, ""), []);
  assert.deepEqual(hybridSearch(index, "   !!!   "), []);
  assert.deepEqual(hybridSearch(index, "zzzzxqwyk nonexistenttoken"), []);

  const hitsA = hybridSearch(index, "California CCP 231.7 civil trial presumptively invalid", { limit: 5 });
  const hitsB = hybridSearch(index, "California CCP 231.7 civil trial presumptively invalid", { limit: 5 });
  assert.deepEqual(hitsA, hitsB, "Repeated search results must be strictly deterministic");
  assert.ok(hitsA.length > 0);
  assert.ok(
    hitsA.some((h) => h.id === "batson-jeb-ccp-231-7-gr-37-compliance"),
    "CCP 231.7 query must retrieve batson-jeb-ccp-231-7-gr-37-compliance"
  );

  const aba466 = hybridSearch(index, "ABA 466 LinkedIn passive internet vetting", { limit: 3, kind: "guide" });
  assert.equal(aba466[0]?.id, "aba-466-passive-internet-vetting");
});

test("Policy banner reflects .mjgrc jurisdiction rules and >9.5KB output automatically spills to temp file", () => {
  const config = loadMjgConfig(REPO_ROOT);
  const banner = buildPolicyBanner(config);
  assert.match(banner, /CA CCP § 231\.7 ALERT/);
  assert.match(banner, /WA GR 37 ALERT/);
  assert.match(banner, /ABA FORMAL OPINIONS 466 \/ 512 \/ 517/);

  const azBanner = buildPolicyBanner({ ...config, jurisdiction: "AZ-state-civil" });
  assert.match(azBanner, /AZ CAUSE-ONLY ALERT/);

  const index = buildHybridSearchIndex(REPO_ROOT);
  const hits = hybridSearch(index, "voir dire", { limit: 6 });

  const hugeBodyMap = new Map<string, string>();
  for (const h of hits) {
    hugeBodyMap.set(h.id, "Long detailed methodology paragraph. ".repeat(100));
  }

  const spilled = formatRetrieveWithPolicyAndSpill("voir dire", hits, config, {
    fullContentLookup: hugeBodyMap,
    spillThresholdBytes: SPILL_THRESHOLD_BYTES,
    allowSpill: true,
  });
  assert.equal(spilled.spilled, true);
  assert.ok(spilled.byteLength > SPILL_THRESHOLD_BYTES);
  assert.ok(spilled.spillPath && fs.existsSync(spilled.spillPath));
  assert.match(spilled.output, /OUTPUT SPILLED AUTOMATICALLY/);
  fs.rmSync(spilled.spillPath, { force: true });
});
