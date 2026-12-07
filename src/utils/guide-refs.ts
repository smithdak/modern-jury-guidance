const GUIDE_REF_REGEX = /\{\{\s*GUIDE_REF\(\s*['"]([a-z0-9-]+)['"]\s*\)\s*\}\}/g;

export function extractGuideRefs(markdown: string): string[] {
  const refs = new Set<string>();
  for (const match of markdown.matchAll(GUIDE_REF_REGEX)) {
    const id = match[1];
    if (id) refs.add(id);
  }
  return [...refs].sort();
}

export function resolveGuideRefsToMarkdown(
  markdown: string,
  titleLookup: ReadonlyMap<string, string>
): string {
  return markdown.replace(GUIDE_REF_REGEX, (_full, id: string) => {
    const title = titleLookup.get(id) ?? id;
    return `[${title}](#guide-${id})`;
  });
}

export function validateGuideRefs(
  markdown: string,
  knownGuideIds: ReadonlySet<string>
): string[] {
  const errors: string[] = [];
  for (const ref of extractGuideRefs(markdown)) {
    if (!knownGuideIds.has(ref)) {
      errors.push(`Broken GUIDE_REF('${ref}') — target guide ID does not exist.`);
    }
  }
  // Check malformed GUIDE_REF calls
  const rawCalls = markdown.match(/GUIDE_REF\([^)]*\)/g) ?? [];
  for (const raw of rawCalls) {
    if (!/^GUIDE_REF\(\s*['"][a-z0-9-]+['"]\s*\)$/.test(raw)) {
      errors.push(`Malformed GUIDE_REF syntax: ${raw}`);
    }
  }
  return errors;
}
