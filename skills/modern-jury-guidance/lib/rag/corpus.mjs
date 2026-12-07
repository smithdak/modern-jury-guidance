import fs from "node:fs";
import path from "node:path";
                                               
import { parseYamlFrontmatter, validateGuideFrontmatter } from "../utils/frontmatter.mjs";
import { extractGuideRefs } from "../utils/guide-refs.mjs";
import { slugifyHeading } from "../utils/text.mjs";

export function loadAllGuides(repoRoot        )                {
  const guidesRoot = path.join(repoRoot, "guides");
  if (!fs.existsSync(guidesRoot)) {
    return [];
  }

  const categories = fs
    .readdirSync(guidesRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const guides                = [];

  for (const category of categories) {
    const catDir = path.join(guidesRoot, category);
    const files = fs
      .readdirSync(catDir, { withFileTypes: true })
      .filter((f) => f.isFile() && f.name.endsWith(".md"))
      .map((f) => f.name)
      .sort();

    for (const fileName of files) {
      const id = fileName.replace(/\.md$/i, "");
      const filePath = path.join(catDir, fileName);
      const rawContent = fs.readFileSync(filePath, "utf8");
      const { data, body } = parseYamlFrontmatter(rawContent);
      const { frontmatter } = validateGuideFrontmatter(data, id, category);

      const headings                                                       = [];
      let title = id;
      for (const line of body.replace(/\r\n/g, "\n").split("\n")) {
        const m = /^(#{1,3})\s+(.+)$/.exec(line.trim());
        if (m) {
          const level = m[1] .length;
          const text = m[2] .trim();
          if (level === 1 && title === id) {
            title = text;
          }
          headings.push({ level, text, slug: slugifyHeading(text) });
        }
      }

      guides.push({
        id,
        filePath,
        relativePath: `guides/${category}/${fileName}`,
        frontmatter: frontmatter ?? {
          name: id,
          description: "",
          category,
          "guide-type": "guide",
          "case-phases": [],
          standards: [],
          tools: [],
          experimentalGuide: false,
          "last-verified": "2026-04-01",
        },
        title,
        body,
        rawContent,
        guideRefs: extractGuideRefs(body),
        headings,
      });
    }
  }

  return guides.sort((a, b) => a.id.localeCompare(b.id));
}

export function loadStandardsData(repoRoot        )                          {
  const standardsDir = path.join(repoRoot, "standards-data");
  const result                          = {};
  if (!fs.existsSync(standardsDir)) return result;

  const files = fs
    .readdirSync(standardsDir)
    .filter((f) => f.endsWith(".json"))
    .sort();

  for (const fileName of files) {
    const key = fileName.replace(/\.json$/i, "");
    const raw = fs.readFileSync(path.join(standardsDir, fileName), "utf8");
    result[key] = JSON.parse(raw)           ;
  }
  return result;
}

                                
             
                   
                
                  
 

export function loadAllTemplates(repoRoot        )                  {
  const templatesDir = path.join(repoRoot, "templates");
  if (!fs.existsSync(templatesDir)) return [];

  const files = fs
    .readdirSync(templatesDir)
    .filter((f) => f.endsWith(".md"))
    .sort();

  return files.map((fileName) => {
    const id = fileName.replace(/\.md$/i, "");
    const content = fs.readFileSync(path.join(templatesDir, fileName), "utf8");
    const h1 = /^#\s+(.+)$/m.exec(content);
    return {
      id,
      fileName,
      title: h1 ? h1[1] .trim() : id,
      content,
    };
  });
}
