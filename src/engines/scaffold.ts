import { loadAllTemplates, type TemplateEntry } from "../rag/corpus.ts";
import {
  DEFAULT_FIELD_VALUES,
  renderTemplateMarkdown,
  renderWordDocHtml,
  type ScaffoldParams,
} from "./scaffold-render.ts";

export { DEFAULT_FIELD_VALUES, renderTemplateMarkdown, renderWordDocHtml, type ScaffoldParams };

export function listTemplates(repoRoot: string): TemplateEntry[] {
  return loadAllTemplates(repoRoot);
}

export function scaffoldTemplate(
  repoRoot: string,
  templateId: string,
  params: ScaffoldParams = {}
): { template: TemplateEntry; markdown: string; wordDocHtml: string } {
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
