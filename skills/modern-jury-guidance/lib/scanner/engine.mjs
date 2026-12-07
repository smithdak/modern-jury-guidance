import fs from "node:fs";
import path from "node:path";
                                                                      
import { loadMjgConfig } from "../config/mjgrc.mjs";
import { buildScanReport, scanText } from "./scan-text.mjs";

export { buildScanReport, scanText };

const SCANNABLE_EXTENSIONS = new Set([
  ".md",
  ".txt",
  ".csv",
  ".json",
  ".ts",
  ".js",
  ".mjs",
  ".yml",
  ".yaml",
  ".html",
  ".css",
]);

function normalizeSlashes(p        )         {
  return p.replace(/\\/g, "/");
}

function shouldIgnore(relPath        , ignorePaths          )          {
  const norm = normalizeSlashes(relPath).replace(/^\.\//, "");
  for (const rawIgnore of ignorePaths) {
    const ig = normalizeSlashes(rawIgnore).replace(/^\.\//, "").replace(/\/+$/, "");
    if (!ig) continue;
    if (norm === ig || norm.startsWith(`${ig}/`)) {
      return true;
    }
  }
  return false;
}

function isBinaryBuffer(buf        )          {
  const len = Math.min(buf.length, 512);
  for (let i = 0; i < len; i += 1) {
    if (buf[i] === 0) return true;
  }
  return false;
}

function collectFiles(
  targetPath        ,
  baseRoot        ,
  ignorePaths          ,
  isExplicitTarget         
)           {
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    return [targetPath];
  }

  const results           = [];
  const entries = fs.readdirSync(targetPath, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  for (const entry of entries) {
    const full = path.join(targetPath, entry.name);
    const rel = normalizeSlashes(path.relative(baseRoot, full));
    // Never descend into .git or node_modules; apply .mjgrc ignorePaths when scanning parent directory
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    if (!isExplicitTarget && shouldIgnore(rel, ignorePaths)) continue;
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, baseRoot, ignorePaths, isExplicitTarget));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (SCANNABLE_EXTENSIONS.has(ext) || entry.name === ".mjgrc") {
        results.push(full);
      }
    }
  }
  return results;
}

export function scanPath(
  targetPath        ,
  options                                       = {}
)             {
  const cwd = options.cwd ?? process.cwd();
  const config = options.config ?? loadMjgConfig(cwd);
  const resolved = path.resolve(cwd, targetPath);

  if (!fs.existsSync(resolved)) {
    throw new Error(`Scan target does not exist: ${targetPath}`);
  }

  const relTarget = normalizeSlashes(path.relative(cwd, resolved));
  const isExplicitSubpath =
    relTarget !== "" && relTarget !== "." && shouldIgnore(relTarget, config.scan.ignorePaths);

  const files = collectFiles(
    resolved,
    cwd,
    config.scan.ignorePaths,
    isExplicitSubpath
  );

  const allFindings                = [];
  let scannedFiles = 0;

  for (const filePath of files) {
    const rawBuf = fs.readFileSync(filePath);
    if (isBinaryBuffer(rawBuf)) continue;
    scannedFiles += 1;
    const text = rawBuf.toString("utf8");
    const displayPath = normalizeSlashes(path.relative(cwd, filePath) || path.basename(filePath));
    const singleReport = scanText(text, displayPath);
    allFindings.push(...singleReport.findings);
  }

  return buildScanReport(scannedFiles, allFindings);
}
