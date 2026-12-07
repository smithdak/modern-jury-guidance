const GUIDE_REF_REGEX = /\{\{\s*GUIDE_REF\(\s*['"]([a-z0-9-]+)['"]\s*\)\s*\}\}/g;

export function extractGuideRefs(markdown        )           {
  const refs = new Set        ();
  for (const match of markdown.matchAll(GUIDE_REF_REGEX)) {
    const id = match[1];
    if (id) refs.add(id);
  }
  return [...refs].sort();
}

export function resolveGuideRefsToMarkdown(
  markdown        ,
  titleLookup                             
)         {
  return markdown.replace(GUIDE_REF_REGEX, (_full, id        ) => {
    const title = titleLookup.get(id) ?? id;
    return `[${title}](#guide-${id})`;
  });
}

export function validateGuideRefs(
  markdown        ,
  knownGuideIds                     
)           {
  const errors           = [];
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
