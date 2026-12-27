// Turns a prerendered page into Markdown, for AI assistants and other agents that ask for
// `Accept: text/markdown` (see server/src/app.js) and for the MCP server's get_page tool.
// Only the page's own content is kept: no navigation, footer, scripts, 3D stage or decoration.
import TurndownService from 'turndown';
import { SITE, abs } from '../src/seo.js';

const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced', emDelimiter: '*', hr: '---' });

// Nothing a reader of plain text can use: controls, drawings, embedded scenes.
turndown.remove(['script', 'style', 'noscript', 'svg', 'canvas', 'iframe', 'video', 'audio', 'form', 'button', 'input', 'select', 'textarea', 'dialog']);
// Decoration and the 3D stages are hidden from screen readers; leave them out here too.
turndown.addRule('hidden', {
  filter: (node) => node.getAttribute && (node.getAttribute('aria-hidden') === 'true' || node.hasAttribute('hidden')),
  replacement: () => '',
});
// Links and images with full addresses, so the text still works away from the site.
turndown.addRule('link', {
  filter: (node) => node.nodeName === 'A' && node.getAttribute('href'),
  replacement: (content, node) => {
    const text = content.replace(/\s+/g, ' ').trim();
    const href = node.getAttribute('href');
    if (!text) return '';
    if (href.startsWith('#')) return text;
    return `[${text}](${href.startsWith('/') ? abs(href) : href})`;
  },
});
turndown.addRule('image', {
  filter: 'img',
  replacement: (content, node) => {
    const alt = (node.getAttribute('alt') || '').replace(/\s+/g, ' ').trim();
    const src = node.getAttribute('src') || '';
    return alt && src && !src.startsWith('data:') ? `![${alt}](${src.startsWith('/') ? abs(src) : src})` : '';
  },
});

const yaml = (v) => JSON.stringify(String(v));

// The pages lay out chips, card parts and button rows as neighbouring <span> and <a> elements that
// CSS spaces apart. As plain text they would run together ("WebsitesCustom software"), so put a
// separator between neighbours: a dot between spans and links, a space next to bold or italic text.
function separateInline(html) {
  return html.replace(/<\/(span|a|strong|em|b|i)>(?=<(span|a|strong|em|b|i)[\s>])/g, (m, a, b) => `</${a}>${/^(span|a)$/.test(a) && /^(span|a)$/.test(b) ? ' · ' : ' '}`);
}

// appHtml: the rendered page. meta: its title and description. pathname: its path on the site.
export function pageMarkdown(appHtml, meta, pathname) {
  const start = appHtml.indexOf('<main');
  const end = appHtml.lastIndexOf('</main>');
  const main = start >= 0 && end > start ? appHtml.slice(start, end + '</main>'.length) : appHtml;
  const body = turndown.turndown(separateInline(main))
    .replace(/^(\s*)(-|\d+\.)\s{2,}/gm, '$1$2 ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return `---
title: ${yaml(meta.title)}
description: ${yaml(meta.description)}
url: ${abs(pathname)}
---

${body}

---

${SITE.name}: ${SITE.description}
Email ${SITE.email}, phone ${SITE.phones[0]}, WhatsApp ${SITE.whatsapp}. Start a project: ${abs('/contact')}. Every page: ${SITE.url}/sitemap.md
`;
}
