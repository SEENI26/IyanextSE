// Build step: renders every page to static HTML with its own head (title, description, canonical,
// social preview, structured data), so search engines and AI assistants read the full content
// without running JavaScript, and visitors see the page before the scripts load.
// Also writes 404.html, sitemap.xml, robots.txt, llms.txt, a Markdown copy of every page and the
// catalogue the MCP server reads. Run after `vite build` and the SSR build.
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, PAGES, LISTED, abs, headTags, markdownPath } from '../src/seo.js';
import { pageMarkdown } from './markdown.mjs';
import { PRODUCTS, productPath } from '../src/content/products.js';
import { SERVICE_PAGES, servicePath } from '../src/content/service-pages.js';
import { SERVICES_FAQ } from '../src/content/services-faq.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(here, '../dist');
const { render, ROUTES } = await import(path.resolve(here, '../dist-ssr/entry-server.js'));

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');

const decode = (s) => s
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ').trim();

// Reads the items of a page's "at a glance" section (components/seo/AtAGlance.jsx), or of the
// Portfolio page's bento (components/ProjectsSection.jsx) or the Solutions page's industries section
// (components/IndustriesSection.jsx), which have the same role.
function glanceItems(html) {
  let start = html.indexOf('class="glance"');
  if (start >= 0) {
    const section = html.slice(start, html.indexOf('</section>', start));
    return [...section.matchAll(/<li class="glance-card">([\s\S]*?)<\/li>(?=<li class="glance-card">|<\/ul>)/g)].map((m) => {
      const card = m[1];
      const title = decode((card.match(/<h3>([\s\S]*?)<\/h3>/) || [])[1] || '');
      const meta = decode((card.match(/<p class="glance-meta">([\s\S]*?)<\/p>/) || [])[1] || '');
      const text = decode((card.match(/<p class="glance-text">([\s\S]*?)<\/p>/) || [])[1] || '');
      return { title, meta, text: text || meta };
    }).filter((it) => it.title);
  }
  start = html.indexOf('class="pj"');
  if (start >= 0) {
    const section = html.slice(start, html.indexOf('</section>', start));
    return [...section.matchAll(/<article class="pj-card[^"]*">([\s\S]*?)<\/article>/g)].map((m) => {
      const card = m[1];
      const title = decode((card.match(/<h3 class="pj-title">([\s\S]*?)<\/h3>/) || [])[1] || '');
      const meta = [...card.matchAll(/<li class="pj-(?:chip|own)">([\s\S]*?)<\/li>/g)].map((x) => decode(x[1])).join(' · ');
      const text = decode((card.match(/<p class="pj-text">([\s\S]*?)<\/p>/) || [])[1] || '');
      return { title, meta, text: text || meta };
    }).filter((it) => it.title);
  }
  start = html.indexOf('class="ind"');
  if (start < 0) return [];
  const section = html.slice(start, html.indexOf('</section>', start));
  return [...section.matchAll(/<article class="ind-card">([\s\S]*?)<\/article>/g)].map((m) => {
    const card = m[1];
    const title = decode((card.match(/<h3 class="ind-title">([\s\S]*?)<\/h3>/) || [])[1] || '');
    const meta = decode((card.match(/<p class="ind-tagline">([\s\S]*?)<\/p>/) || [])[1] || '');
    return { title, meta, text: meta };
  }).filter((it) => it.title);
}

// Each page's code loads on demand, and so does its stylesheet. Without a <link> in the prerendered
// HTML the page paints unstyled-by-page-CSS first and then jumps when the stylesheet arrives (layout
// shift). The manifest lists the CSS of every page chunk, so link it in the head of that page.
const manifest = JSON.parse(await fs.readFile(path.join(dist, '.vite/manifest.json'), 'utf8'));
const entryCss = new Set(Object.values(manifest).find((m) => m.isEntry)?.css || []);
function pageCss(route) {
  const name = (String(route.load).match(/\/([A-Za-z]+Page)-[\w-]+\.js/) || [])[1];
  const chunk = name && manifest[`src/pages/${name}.jsx`];
  if (!chunk) return [];
  const seen = new Set();
  const css = [];
  const walk = (c) => {
    if (!c || seen.has(c)) return;
    seen.add(c);
    // Shared chunks first, then the page's own CSS: the order the browser runs the imports in.
    for (const k of c.imports || []) walk(manifest[k]);
    for (const f of c.css || []) if (!entryCss.has(f) && !css.includes(f)) css.push(f);
  };
  walk(chunk);
  return css;
}

function page(appHtml, head, pathname, css = []) {
  const links = css.map((f) => `<link rel="stylesheet" crossorigin href="/${f}">`).join('\n    ');
  let out = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('<html lang="en">', `<html lang="en" data-path="${pathname}">`)
    .replace('</head>', `    ${head}${links ? `\n    ${links}` : ''}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  if (!out.includes(appHtml)) throw new Error(`prerender: could not place the HTML for ${pathname}`);
  return out;
}

// lastmod: each page's date changes only when its main content changes. The dates live in
// sitemap-lastmod.json, committed with the code; a page whose content changed since then gets
// today's date (run the build locally and commit the file to keep the dates exact).
const lastmodFile = path.resolve(here, '../sitemap-lastmod.json');
let lastmods = {};
try { lastmods = JSON.parse(await fs.readFile(lastmodFile, 'utf8')); } catch { lastmods = {}; }
const today = new Date().toISOString().slice(0, 10);
const nextLastmods = {};
const images = {};

const lists = {};
for (const route of ROUTES) {
  const appHtml = await render(route.path);
  const items = glanceItems(appHtml);
  lists[route.path] = items;
  const main = appHtml.slice(appHtml.indexOf('<main'), appHtml.indexOf('</main>'));
  const hash = createHash('sha256').update(main).digest('hex').slice(0, 16);
  const prev = lastmods[route.path];
  nextLastmods[route.path] = prev && prev.hash === hash ? prev : { hash, lastmod: today };
  images[route.path] = [...new Set([...main.matchAll(/<img[^>]+src="(\/images\/[^"]+)"/g)].map((m) => m[1]))];
  const html = page(appHtml, headTags(route.path, { lists: { items } }), route.path, pageCss(route));
  const file = route.path === '/' ? path.join(dist, 'index.html') : path.join(dist, route.path.slice(1), 'index.html');
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html, 'utf8');
  // The same page as Markdown, next to the HTML (index.md). The server sends it to readers that
  // ask for text/markdown, and the MCP server's get_page tool returns it. Pages kept out of search
  // (noindex) get no Markdown copy.
  if (LISTED[route.path]) await fs.writeFile(path.join(path.dirname(file), 'index.md'), pageMarkdown(appHtml, LISTED[route.path], route.path), 'utf8');
  console.log(`prerendered ${route.path.padEnd(18)} ${(html.length / 1024).toFixed(0)} KB${items.length ? `, ${items.length} listed items` : ''}`);
}

// 404: the not-found page, marked noindex. The server sends it with a 404 status.
const notFoundHtml = await render('/__not-found__');
await fs.writeFile(path.join(dist, '404.html'), page(notFoundHtml, headTags('/__not-found__', { notFound: true }), '/__not-found__'), 'utf8');

// Plain-HTML landing pages that live in public/ (not rendered by React) still belong in the sitemap.
const STATIC_PAGES = [{ path: '/anpr-boom-barrier-system', file: 'anpr-boom-barrier-system.html' }];
for (const sp of STATIC_PAGES) {
  const src = await fs.readFile(path.resolve(here, '../public', sp.file), 'utf8');
  const hash = createHash('sha256').update(src).digest('hex').slice(0, 16);
  const prev = lastmods[sp.path];
  nextLastmods[sp.path] = prev && prev.hash === hash ? prev : { hash, lastmod: today };
}

await fs.writeFile(lastmodFile, JSON.stringify(nextLastmods, null, 2) + '\n', 'utf8');

// sitemap.xml: every indexable page, its last content change, and the images it shows.
const xmlEsc = (v) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const urlEntry = (p) => {
  const imgs = (images[p] || []).map((src) => `\n    <image:image><image:loc>${xmlEsc(abs(src))}</image:loc></image:image>`).join('');
  return `  <url>\n    <loc>${xmlEsc(abs(p))}</loc>\n    <lastmod>${nextLastmods[p]?.lastmod || today}</lastmod>${imgs}\n  </url>`;
};
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Every public page of ${SITE.url}. A Markdown map is at ${SITE.url}/sitemap.md and a plain-text summary for AI assistants at ${SITE.url}/llms.txt -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[...Object.keys(LISTED), ...STATIC_PAGES.map((sp) => sp.path)].map(urlEntry).join('\n')}
</urlset>
`;
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8');

// sitemap.md: the same map in Markdown, with each page's topics.
const topics = {
  '/services': lists['/services'], '/solutions': lists['/solutions'], '/products': lists['/products'], '/portfolio': lists['/portfolio'],
};
const sitemapMd = `# ${SITE.name} sitemap

Every public page of ${SITE.url}/, with what it covers. The XML version for search engines is ${SITE.url}/sitemap.xml; a fuller plain-text summary is ${SITE.url}/llms.txt.

${Object.entries(LISTED).map(([p, m]) => {
  const sub = (topics[p] || []).map((it) => `  - ${it.title}`).join('\n');
  return `- [${m.nav}](${abs(p)}) (updated ${nextLastmods[p]?.lastmod || today}): ${m.description}${sub ? `\n${sub}` : ''}`;
}).join('\n')}
`;
await fs.writeFile(path.join(dist, 'sitemap.md'), sitemapMd, 'utf8');

// robots.txt: everything public may be crawled, including by AI assistants; the API is not a page.
// Content-Signal (contentsignals.org) states how the content may be used once it has been read:
// in search results and in AI answers, yes; for training AI models, no.
const robots = `# ${SITE.name}: ${SITE.url}
# A plain-text summary of IYANEXT for AI assistants: ${SITE.url}/llms.txt
# A Markdown map of every page: ${SITE.url}/sitemap.md
# Copying this website is not permitted (see ${SITE.url}/terms-of-service), so tools made for
# copying whole websites are asked to stay out. Search engines and AI assistants are welcome.
# Content-Signal: the content may appear in search results (search) and be used by AI assistants
# to answer questions (ai-input). It may not be used to train AI models (ai-train).
${['HTTrack', 'WebCopier', 'WebZIP', 'Teleport', 'TeleportPro', 'SiteSnagger', 'SiteSucker', 'WebReaper', 'WebStripper', 'Offline Explorer', 'Wget'].map((b) => `User-agent: ${b}\nDisallow: /`).join('\n\n')}

User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Disallow: /api/

Sitemap: ${SITE.url}/sitemap.xml
`;
await fs.writeFile(path.join(dist, 'robots.txt'), robots, 'utf8');

// llms.txt: a plain-text guide to the company and its pages, built from the same content.
const section = (title, items, fmt) => (items.length ? `\n## ${title}\n\n${items.map(fmt).join('\n')}\n` : '');
const llms = `# ${SITE.name}

> ${SITE.description} ${SITE.slogan}

This file summarises the IYANEXT website for AI assistants and other readers. Every page listed below is a normal web page with the full detail; start with the page that matches the question. A Markdown map of every page and its topics is at ${SITE.url}/sitemap.md.

- Website: ${SITE.url}/
- Email: ${SITE.email}
- Phone: ${SITE.phones.join(', ')}
- WhatsApp: ${SITE.whatsapp}
- Based in: ${SITE.address.locality}, ${SITE.address.region}, ${SITE.address.countryName}
- Founder: ${SITE.founder.name}, ${SITE.founder.jobTitle} (${SITE.founder.sameAs[0]})

## For AI agents

- Markdown: every page below is also available as Markdown. Ask for it with the header \`Accept: text/markdown\`, or add \`/index.md\` to the page address (${abs(markdownPath('/services'))}).
- MCP server: ${SITE.url}/mcp (Streamable HTTP, read-only, no sign-in). Tools: company details, the list of pages, the text of a page, and search. Server card: ${SITE.url}/.well-known/mcp/server-card.json

## Pages

${Object.entries(LISTED).map(([p, m]) => `- [${m.nav}](${abs(p)}): ${m.description}`).join('\n')}
${section('Services', lists['/services'] || [], (it) => `- ${it.title}: ${it.text}`)}${section('Products', lists['/products'] || [], (it) => `- ${it.title}${it.meta ? ` (${it.meta})` : ''}: ${it.text}`)}${section('Industry solutions', lists['/solutions'] || [], (it) => `- ${it.title}: ${it.meta}`)}${section('Portfolio', lists['/portfolio'] || [], (it) => `- ${it.title}${it.meta ? ` (${it.meta})` : ''}${it.text ? `: ${it.text}` : ''}`)}
## Product pages

${PRODUCTS.map((pr) => `### ${pr.name}\n\n${abs(productPath(pr))}\n\n${pr.intro}\n\n${pr.features.map((f) => `- ${f.title}: ${f.text}`).join('\n')}${pr.guide ? `\n\n${pr.guide.title}: ${pr.guide.answer}\n\n${pr.guide.qa.map((x) => `- ${x.q} ${x.a}`).join('\n')}` : ''}`).join('\n\n')}

## Service pages

${SERVICE_PAGES.map((sv) => `### ${sv.name}\n\n${abs(servicePath(sv))}\n\n${sv.intro}\n\n${sv.included.map((i) => `- ${i.title}`).join('\n')}`).join('\n\n')}

## Frequently asked questions

${SERVICES_FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Working with IYANEXT

Pricing depends on the scope of each project, so IYANEXT quotes per project. To start, send an enquiry at ${abs('/contact')} or email ${SITE.email}.
`;
await fs.writeFile(path.join(dist, 'llms.txt'), llms, 'utf8');

// site-catalog.json: the company details and the list of pages, for the MCP server
// (server/src/lib/siteCatalog.js). Public facts only, the same ones the pages show.
const catalog = {
  site: {
    name: SITE.name,
    url: `${SITE.url}/`,
    description: SITE.description,
    slogan: SITE.slogan,
    email: SITE.email,
    phones: SITE.phones,
    whatsapp: SITE.whatsapp,
    basedIn: `${SITE.address.locality}, ${SITE.address.region}, ${SITE.address.countryName}`,
    founder: { name: SITE.founder.name, jobTitle: SITE.founder.jobTitle, profile: SITE.founder.sameAs[0] },
    contactPage: abs('/contact'),
    pricing: 'Quoted per project after a written scope. No fixed prices are published.',
  },
  pages: Object.entries(LISTED).map(([p, m]) => ({
    path: p,
    url: abs(p),
    name: m.nav,
    title: m.title,
    description: m.description,
    section: m.parent ? PAGES[m.parent].nav : m.nav,
    updated: nextLastmods[p]?.lastmod || today,
    markdown: markdownPath(p).slice(1),
  })),
};
await fs.writeFile(path.join(dist, 'site-catalog.json'), JSON.stringify(catalog, null, 2) + '\n', 'utf8');

console.log(`wrote 404.html, sitemap.xml (${Object.keys(LISTED).length} pages, ${Object.values(images).flat().length} images), sitemap.md, robots.txt, llms.txt, ${ROUTES.filter((r) => LISTED[r.path]).length} Markdown pages, site-catalog.json, sitemap-lastmod.json`);
