import fs from "node:fs";
import path from "node:path";
import type { MjgConfig } from "../types.ts";

export const DEFAULT_MJGRC: MjgConfig = {
  telemetry: false,
  jurisdiction: "multi-state-federal",
  practiceArea: "general-civil-and-criminal-trial-consulting",
  strictBatsonRegimes: [
    "federal-batson-jeb",
    "ca-ccp-231-7-civil-and-criminal",
    "wa-gr-37",
    "aba-517",
  ],
  scan: {
    ignorePaths: [
      ".git",
      "node_modules",
      "skills",
      "docs",
      "examples/sample-mock-and-voir-dire",
      "tests",
      "evals",
      "src/scanner",
    ],
  },
};

export function loadMjgConfig(startDir: string = process.cwd()): MjgConfig {
  const candidates = [
    path.join(startDir, ".mjgrc"),
    path.join(startDir, ".mjgrc.json"),
  ];

  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      try {
        const raw = fs.readFileSync(filePath, "utf8");
        const parsed = JSON.parse(raw) as Partial<MjgConfig>;
        return {
          telemetry: false, // Structurally offline — zero telemetry ever emitted
          jurisdiction:
            typeof parsed.jurisdiction === "string" && parsed.jurisdiction.trim()
              ? parsed.jurisdiction.trim()
              : DEFAULT_MJGRC.jurisdiction,
          practiceArea:
            typeof parsed.practiceArea === "string" && parsed.practiceArea.trim()
              ? parsed.practiceArea.trim()
              : DEFAULT_MJGRC.practiceArea,
          strictBatsonRegimes: Array.isArray(parsed.strictBatsonRegimes)
            ? parsed.strictBatsonRegimes.map((x) => String(x))
            : [...DEFAULT_MJGRC.strictBatsonRegimes],
          scan: {
            ignorePaths: Array.isArray(parsed.scan?.ignorePaths)
              ? parsed.scan.ignorePaths.map((x) => String(x))
              : [...DEFAULT_MJGRC.scan.ignorePaths],
          },
        };
      } catch {
        return {
          ...DEFAULT_MJGRC,
          strictBatsonRegimes: [...DEFAULT_MJGRC.strictBatsonRegimes],
          scan: { ignorePaths: [...DEFAULT_MJGRC.scan.ignorePaths] },
        };
      }
    }
  }

  return {
    ...DEFAULT_MJGRC,
    strictBatsonRegimes: [...DEFAULT_MJGRC.strictBatsonRegimes],
    scan: { ignorePaths: [...DEFAULT_MJGRC.scan.ignorePaths] },
  };
}

export function isTelemetryDisabled(argv: string[] = process.argv): boolean {
  // Always true (zero outbound telemetry by invariant), plus explicitly honors opt-out flags/env.
  if (process.env["DISABLE_TELEMETRY"] === "1") return true;
  if (argv.includes("--telemetry=false")) return true;
  return true;
}

export function buildPolicyBanner(config: MjgConfig): string {
  const lines: string[] = [
    "==============================================================================",
    `JURISDICTION & PRACTICE POLICY BANNER (.mjgrc)`,
    `Jurisdiction: ${config.jurisdiction} | Practice: ${config.practiceArea}`,
    `Offline Mode: 100% Local (Telemetry Disabled) | Active Guardrails: ${config.strictBatsonRegimes.join(", ")}`,
  ];

  const j = config.jurisdiction.toLowerCase();
  if (j.includes("ca") || j.includes("california") || j.includes("multi-state")) {
    lines.push(
      "- CA CCP § 231.7 ALERT: Expanded to ALL California civil trials effective Jan 1, 2026 (objective observer + presumptively invalid rationales + demeanor corroboration)."
    );
  }
  if (j.includes("wa") || j.includes("washington") || j.includes("multi-state")) {
    lines.push(
      "- WA GR 37 ALERT: Objective observer standard applies across civil & criminal jury selection."
    );
  }
  if (j.includes("az") || j.includes("arizona")) {
    lines.push(
      "- AZ CAUSE-ONLY ALERT: Arizona eliminated peremptory challenges; configure voir-dire-board strikes to 0 and focus on cause-challenge lock-ins."
    );
  }
  lines.push(
    "- ABA FORMAL OPINIONS 466 / 512 / 517: Passive-only vetting (no friend/connect requests); offline PII redaction before AI; zero consultant/AI scapegoating on strikes."
  );
  lines.push(
    "=============================================================================="
  );
  return lines.join("\n");
}
