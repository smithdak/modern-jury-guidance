import { loadAllTemplates,                    } from "../rag/corpus.mjs";
import {
  DEFAULT_FIELD_VALUES,
  renderTemplateMarkdown,
  renderWordDocHtml,
                      
} from "./scaffold-render.mjs";

export { DEFAULT_FIELD_VALUES, renderTemplateMarkdown, renderWordDocHtml,                     };

export function listTemplates(repoRoot        )                  {
  return loadAllTemplates(repoRoot);
}

export function scaffoldTemplate(
  repoRoot        ,
  templateId        ,
  params                 = {}
)                                                                     {
  const templates = loadAllTemplates(repoRoot);
  const cleanId = templateId.replace(/\.md$/i, "").trim().toLowerCase();
  const match = templates.find((t) => t.id.toLowerCase() === cleanId);
  if (!match) {
    const available = templates.map((t) => t.id).join(", ");
    throw new Error(`Unknown template '${templateId}'. Available templates: ${available}`);
  }

  const markdown = renderTemplateMarkdown(match.content, params);
  const wordDocHtml = renderWordDocHtml(match.title, markdown);
  return { template: match, markdown, wordDocHtml };
}
