/** Heading slug shared by the table of contents and the rendered headings. */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** H2 headings for the table of contents (ignores fenced code blocks). */
export function extractHeadings(markdown: string) {
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, "");
  return Array.from(withoutCode.matchAll(/^##\s+(.+)$/gm)).map((m) => {
    const text = m[1].replace(/[`*_]/g, "").trim();
    return { text, id: slugify(text) };
  });
}
