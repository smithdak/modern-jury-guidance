import type { GuideFrontmatter } from "../types.ts";

export interface ParsedFrontmatterResult {
  data: Record<string, string | boolean | string[]>;
  body: string;
  errors: string[];
}

export function parseYamlFrontmatter(markdown: string): ParsedFrontmatterResult {
  const normalized = markdown.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { data: {}, body: normalized, errors: ["Missing opening YAML frontmatter delimiter '---'."] };
  }
  const endIdx = normalized.indexOf("\n---\n", 4);
  if (endIdx === -1) {
    return { data: {}, body: normalized, errors: ["Missing closing YAML frontmatter delimiter '---'."] };
  }

  const yamlBlock = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5);
  const data: Record<string, string | boolean | string[]> = {};
  const errors: string[] = [];

  let currentArrayKey: string | null = null;

  for (const rawLine of yamlBlock.split("\n")) {
    const line = rawLine.trimEnd();
    if (!line.trim() || line.trim().startsWith("#")) continue;

    const listMatch = /^\s+-\s+(.*)$/.exec(line);
    if (listMatch) {
      if (!currentArrayKey) {
        errors.push(`Unexpected YAML list item without parent key: ${line}`);
        continue;
      }
      const val = stripYamlQuotes(listMatch[1]!.trim());
      const existing = data[currentArrayKey];
      if (Array.isArray(existing)) {
        existing.push(val);
      } else {
        data[currentArrayKey] = [val];
      }
      continue;
    }

    const kvMatch = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (!kvMatch) {
      errors.push(`Unparseable YAML frontmatter line: ${line}`);
      continue;
    }

    const key = kvMatch[1]!;
    const rawVal = kvMatch[2]!.trim();

    if (rawVal === "") {
      currentArrayKey = key;
      data[key] = [];
    } else if (rawVal.startsWith("[") && rawVal.endsWith("]")) {
      currentArrayKey = null;
      const inner = rawVal.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(",").map((item) => stripYamlQuotes(item.trim())).filter(Boolean)
        : [];
    } else if (rawVal === "true") {
      currentArrayKey = null;
      data[key] = true;
    } else if (rawVal === "false") {
      currentArrayKey = null;
      data[key] = false;
    } else {
      currentArrayKey = null;
      data[key] = stripYamlQuotes(rawVal);
    }
  }

  return { data, body, errors };
}

function stripYamlQuotes(val: string): string {
  if (
    (val.startsWith('"') && val.endsWith('"')) ||
    (val.startsWith("'") && val.endsWith("'"))
  ) {
    return val.slice(1, -1);
  }
  return val;
}

export function validateGuideFrontmatter(
  data: Record<string, string | boolean | string[]>,
  expectedId: string,
  expectedCategory: string
): { frontmatter: GuideFrontmatter | null; errors: string[] } {
  const errors: string[] = [];
  const requiredStrings = ["name", "description", "category", "guide-type", "last-verified"];
  for (const field of requiredStrings) {
    if (typeof data[field] !== "string" || !(data[field] as string).trim()) {
      errors.push(`Frontmatter missing required string field '${field}'.`);
    }
  }

  const requiredArrays = ["case-phases", "standards", "tools"];
  for (const field of requiredArrays) {
    const v = data[field];
    if (!Array.isArray(v) || v.length === 0) {
      errors.push(`Frontmatter missing non-empty array field '${field}'.`);
    }
  }

  if (typeof data["experimentalGuide"] !== "boolean") {
    errors.push("Frontmatter missing required boolean field 'experimentalGuide'.");
  }

  if (typeof data["name"] === "string" && data["name"] !== expectedId) {
    errors.push(`Frontmatter 'name' (${data["name"]}) must match filename ID (${expectedId}).`);
  }

  if (typeof data["category"] === "string" && data["category"] !== expectedCategory) {
    errors.push(`Frontmatter 'category' (${data["category"]}) must match folder (${expectedCategory}).`);
  }

  if (typeof data["description"] === "string" && data["description"].length > 220) {
    errors.push(
      `Frontmatter 'description' exceeds 220 chars (${data["description"].length} chars).`
    );
  }

  if (errors.length > 0) {
    return { frontmatter: null, errors };
  }

  return {
    frontmatter: {
      name: data["name"] as string,
      description: data["description"] as string,
      category: data["category"] as string,
      "guide-type": data["guide-type"] as string,
      "case-phases": data["case-phases"] as string[],
      standards: data["standards"] as string[],
      tools: data["tools"] as string[],
      experimentalGuide: data["experimentalGuide"] as boolean,
      "last-verified": data["last-verified"] as string,
    },
    errors: [],
  };
}
