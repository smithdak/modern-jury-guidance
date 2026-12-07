import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const SKILL_PACK_IDS = [
  "modern-jury-guidance",
  "jury-mock-trials-and-research",
  "jury-sjq-and-voir-dire-strategy",
  "jury-selection-batson-and-vetting",
  "jury-witness-prep-and-themes",
  "jury-ethics-privilege-and-trial-ops",
]         ;

export const AGENT_TARGETS                         = {
  claude: path.join(".claude", "skills"),
  cursor: path.join(".cursor", "skills"),
  codex: path.join(".codex", "skills"),
  gemini: path.join(".gemini", "skills"),
  copilot: path.join(".github", "skills"),
  kimi: path.join(".kimi", "skills"),
  grok: path.join(".grok", "skills"),
  agents: path.join(".agents", "skills"),
  pi: path.join(".pi", "skills"),
  vscode: path.join(".vscode", "skills"),
};

function copyRecursive(src        , dest        )       {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

                                 
                     
                
               
                         
                   
 

                                
                  
                   
                  
                         
 

export function installSkillPacks(options                )                {
  const agentKey = options.agent.trim().toLowerCase();
  const selectedAgents =
    agentKey === "all"
      ? Object.keys(AGENT_TARGETS).sort()
      : AGENT_TARGETS[agentKey]
        ? [agentKey]
        : [];

  if (selectedAgents.length === 0) {
    throw new Error(
      `Unknown agent '${options.agent}'. Supported agents: all, ${Object.keys(AGENT_TARGETS).sort().join(", ")}`
    );
  }

  const selectedPacks = options.all
    ? [...SKILL_PACK_IDS]
    : [SKILL_PACK_IDS[0]];

  const baseDir = options.targetBaseDir
    ? path.resolve(options.targetBaseDir)
    : os.homedir();

  const destinations           = [];

  for (const agent of selectedAgents) {
    const relTarget = AGENT_TARGETS[agent] ;
    for (const pack of selectedPacks) {
      const srcDir = path.join(options.skillsRoot, pack);
      if (!fs.existsSync(srcDir)) {
        throw new Error(
          `Built skill pack not found at ${srcDir}. Run 'npm run build' first.`
        );
      }
      const destDir = path.join(baseDir, relTarget, pack);
      destinations.push(destDir);
      if (!options.dryRun) {
        copyRecursive(srcDir, destDir);
      }
    }
  }

  return {
    dryRun: Boolean(options.dryRun),
    agents: selectedAgents,
    packs: selectedPacks,
    destinations,
  };
}
