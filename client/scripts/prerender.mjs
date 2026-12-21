// Build step: renders every page to static HTML with its own head (title, description, canonical,
// social preview, structured data), so search engines and AI assistants read the full content
// without running JavaScript, and visitors see the page before the scripts load.
// Also writes 404.html, sitemap.xml, robots.txt and llms.txt. Run after `vite build` and the SSR build.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, PAGES, abs, headTags } from '../src/seo.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(here, '../dist');
const { render, ROUTES } = await import(path.resolve(here, '../dist-ssr/entry-server.js'));

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');

const decode = (s) => s
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ').trim();

// Reads the items of a page's "at a glance" section (components/seo/AtAGlance.jsx).
function glanceItems(html) {
  const start = html.indexOf('class="glance"');
  if (start < 0) return [];
  const section = html.slice(start, html.indexOf('</section>', start));
  return [...section.matchAll(/<li class="glance-card">([\s\S]*?)<\/li>(?=<li class="glance-card">|<\/ul>)/g)].map((m) => {
    const card = m[1];
    const title = decode((card.match(/<h3>([\s\S]*?)<\/h3>/) || [])[1] || '');
    const meta = decode((card.match(/<p class="glance-meta">([\s\S]*?)<\/p>/) || [])[1] || '');
    const text = decode((card.match(/<p class="glance-text">([\s\S]*?)<\/p>/) || [])[1] || '');
    return { title, meta, text: text || meta };
  }).filter((it) => it.title);
}

function page(appHtml, head, pathname) {
  let out = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('<html lang="en">', `<html lang="en" data-path="${pathname}">`)
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  if (!out.includes(appHtml)) throw new Error(`prerender: could not place the HTML for ${pathname}`);
  return out;
}

const lists = {};
for (const route of ROUTES) {
  const appHtml = await render(route.path);
  const items = glanceItems(appHtml);
  lists[route.path] = items;
  const html = page(appHtml, headTags(route.path, { lists: { items } }), route.path);
  const file = route.path === '/' ? path.join(dist, 'index.html') : path.join(dist, route.path.slice(1), 'index.html');
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html, 'utf8');
  console.log(`prerendered ${route.path.padEnd(18)} ${(html.length / 1024).toFixed(0)} KB${items.length ? `, ${items.length} listed items` : ''}`);
}

// 404: the not-found page, marked noindex. The server sends it with a 404 status.
const notFoundHtml = await render('/__not-found__');
await fs.writeFile(path.join(dist, '404.html'), page(notFoundHtml, headTags('/__not-found__', { notFound: true }), '/__not-found__'), 'utf8');

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Every public page of ${SITE.url}. A plain-text summary for AI assistants is at ${SITE.url}/llms.txt -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(PAGES).map((p) => `  <url><loc>${abs(p)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8');

// robots.txt: everything public may be crawled, including by AI assistants; the API is not a page.
const robots = `# ${SITE.name}: ${SITE.url}
# A plain-text summary of IYANEXT for AI assistants: ${SITE.url}/llms.txt
User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${SITE.url}/sitemap.xml
`;
await fs.writeFile(path.join(dist, 'robots.txt'), robots, 'utf8');

// llms.txt: a plain-text guide to the company and its pages, built from the same content.
const section = (title, items, fmt) => (items.length ? `\n## ${title}\n\n${items.map(fmt).join('\n')}\n` : '');
const llms = `# ${SITE.name}

> ${SITE.description} ${SITE.slogan}

This file summarises the IYANEXT website for AI assistants and other readers. Every page listed below is a normal web page with the full detail; start with the page that matches the question.

- Website: ${SITE.url}/
- Email: ${SITE.email}
- Phone: ${SITE.phones.join(', ')}
- WhatsApp: ${SITE.whatsapp}
- Founder: ${SITE.founder.name}, ${SITE.founder.jobTitle} (${SITE.founder.sameAs[0]})

## Pages

${Object.entries(PAGES).map(([p, m]) => `- [${m.nav}](${abs(p)}): ${m.description}`).join('\n')}
${section('Services', lists['/services'] || [], (it) => `- ${it.title}: ${it.text}`)}${section('Products', lists['/products'] || [], (it) => `- ${it.title}${it.meta ? ` (${it.meta})` : ''}: ${it.text}`)}${section('Industry solutions', lists['/solutions'] || [], (it) => `- ${it.title}: ${it.meta}`)}${section('Portfolio', lists['/portfolio'] || [], (it) => `- ${it.title}${it.meta ? ` (${it.meta})` : ''}${it.text ? `: ${it.text}` : ''}`)}
## Working with IYANEXT

Pricing depends on the scope of each project, so IYANEXT quotes per project. To start, send an enquiry at ${abs('/contact')} or email ${SITE.email}.
`;
await fs.writeFile(path.join(dist, 'llms.txt'), llms, 'utf8');

console.log(`wrote 404.html, sitemap.xml (${Object.keys(PAGES).length} pages), robots.txt, llms.txt`);
