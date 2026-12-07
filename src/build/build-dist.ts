import fs from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { writeHybridSearchIndex } from "../rag/index-builder.ts";

const RUNTIME_SUBDIRS = ["config", "utils", "rag", "scanner", "engines", "cli"];
const DOMAIN_SKILL_PACKS = [
  "jury-mock-trials-and-research",
  "jury-sjq-and-voir-dire-strategy",
  "jury-selection-batson-and-vetting",
  "jury-witness-prep-and-themes",
  "jury-ethics-privilege-and-trial-ops",
];

function rewriteTsSpecifiersToMjs(code: string): string {
  return code.replace(
    /(\bfrom\s+["'])(\.{1,2}\/[^"']+)\.ts(["'])/g,
    "$1$2.mjs$3"
  ).replace(
    /(\bimport\s*\(\s*["'])(\.{1,2}\/[^"']+)\.ts(["']\s*\))/g,
    "$1$2.mjs$3"
  );
}

function transpileTsFile(srcPath: string, destPath: string): void {
  const source = fs.readFileSync(srcPath, "utf8");
  const stripped = stripTypeScriptTypes(source, { mode: "strip" });
  const rewritten = rewriteTsSpecifiersToMjs(stripped);
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.writeFileSync(destPath, rewritten, "utf8");
}

function copyDirRecursive(srcDir: string, destDir: string): void {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.writeFileSync(destPath, fs.readFileSync(srcPath));
    }
  }
}

export function buildDist(repoRoot: string): {
  transpiledCount: number;
  indexedDocs: number;
  skillPacksBuilt: number;
} {
  const skillsDir = path.join(repoRoot, "skills");
  const coreSkillDir = path.join(skillsDir, "modern-jury-guidance");
  const libDir = path.join(coreSkillDir, "lib");

  // Clean generated skills/ directory completely
  fs.rmSync(skillsDir, { recursive: true, force: true });
  fs.mkdirSync(libDir, { recursive: true });

  // 1. Transpile core erasable TypeScript runtime files via node:module stripTypeScriptTypes
  let transpiledCount = 0;
  transpileTsFile(
    path.join(repoRoot, "src", "types.ts"),
    path.join(libDir, "types.mjs")
  );
  transpiledCount += 1;

  for (const sub of RUNTIME_SUBDIRS) {
    const srcSubDir = path.join(repoRoot, "src", sub);
    if (!fs.existsSync(srcSubDir)) continue;
    for (const fileName of fs.readdirSync(srcSubDir).sort()) {
      if (!fileName.endsWith(".ts")) continue;
      const srcFile = path.join(srcSubDir, fileName);
      const destFile = path.join(libDir, sub, fileName.replace(/\.ts$/, ".mjs"));
      transpileTsFile(srcFile, destFile);
      transpiledCount += 1;
    }
  }

  // 2. Write standalone CLI entrypoint modern-jury.mjs
  const entrypointPath = path.join(coreSkillDir, "modern-jury.mjs");
  const entrypointCode = `#!/usr/bin/env node
import { runCli } from "./lib/cli/main.mjs";

runCli(process.argv.slice(2)).then((code) => {
  if (code !== 0) {
    process.exitCode = code;
  }
});
`;
  fs.writeFileSync(entrypointPath, entrypointCode, "utf8");
  try {
    fs.chmodSync(entrypointPath, 0o755);
  } catch {
    // Windows chmod is a no-op
  }

  // 3. Copy core SKILL.md
  fs.writeFileSync(
    path.join(coreSkillDir, "SKILL.md"),
    fs.readFileSync(path.join(repoRoot, "guides", "SKILL.md"))
  );

  // 4. Copy bundled offline data so the skill pack is 100% self-contained when installed
  const dataDir = path.join(coreSkillDir, "data");
  copyDirRecursive(path.join(repoRoot, "guides"), path.join(dataDir, "guides"));
  copyDirRecursive(path.join(repoRoot, "standards-data"), path.join(dataDir, "standards-data"));
  copyDirRecursive(path.join(repoRoot, "templates"), path.join(dataDir, "templates"));

  // 5. Build deterministic hybrid search index (.json.gz with OS byte = 3)
  const index = writeHybridSearchIndex(
    repoRoot,
    path.join(coreSkillDir, "index.json.gz")
  );

  // 6. Generate 5 domain skill packs from skills-src/
  for (const pack of DOMAIN_SKILL_PACKS) {
    const srcSkill = path.join(repoRoot, "skills-src", pack, "SKILL.md");
    const destSkillDir = path.join(skillsDir, pack);
    fs.mkdirSync(destSkillDir, { recursive: true });
    fs.writeFileSync(path.join(destSkillDir, "SKILL.md"), fs.readFileSync(srcSkill));
  }

  return {
    transpiledCount,
    indexedDocs: index.builtFromCount,
    skillPacksBuilt: 1 + DOMAIN_SKILL_PACKS.length,
  };
}

const isEntrypoint =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isEntrypoint) {
  const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
  const summary = buildDist(repoRoot);
  console.log(
    `Build complete: transpiled ${summary.transpiledCount} TS modules, indexed ${summary.indexedDocs} docs into deterministic skills/modern-jury-guidance/index.json.gz, built ${summary.skillPacksBuilt} skill packs.`
  );
}
