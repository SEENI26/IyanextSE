// Checks the built site (run after `npm run build`): for every page, the raw HTML (no JavaScript)
// has its own title, description, canonical, robots, social tags, exactly one H1, its main text,
// valid JSON-LD, a Markdown copy, and alt text on every image. Also checks sitemap.xml, robots.txt
// (with its Content-Signal line), llms.txt and the MCP server's catalogue,
// that product schema has no prices, ratings or reviews, and that draft articles were not built.
// Exit code 1 on any failure.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, LISTED, abs, articleSchema } from '../src/seo.js';
import { PRODUCTS, productPath } from '../src/content/products.js';
import { ARTICLES, articlePath } from '../src/content/insights.js';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
let failures = 0;
let checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { failures++; console.log('  FAIL ' + msg); } };
const fileFor = (p) => path.join(dist, p === '/' ? 'index.html' : p.slice(1) + '/index.html');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (html, re) => { const m = html.match(re); return m ? decode(m[1]) : null; };

function walk(node, fn) {
  if (Array.isArray(node)) node.forEach((n) => walk(n, fn));
  else if (node && typeof node === 'object') { fn(node); Object.values(node).forEach((v) => walk(v, fn)); }
}

for (const [p, page] of Object.entries(PAGES)) {
  console.log(p);
  const f = fileFor(p);
  ok(fs.existsSync(f), `${p}: ${f} was not built`);
  if (!fs.existsSync(f)) continue;
  const html = fs.readFileSync(f, 'utf8');
  const head = html.slice(0, html.indexOf('</head>'));
  const body = html.slice(html.indexOf('<div id="root">'));

  ok(attr(head, /<title>([^<]*)<\/title>/) === page.title, `${p}: <title> is not "${page.title}"`);
  ok(attr(head, /<meta name="description" content="([^"]*)"/) === page.description, `${p}: meta description does not match`);
  ok(attr(head, /<link rel="canonical" href="([^"]*)"/) === abs(p), `${p}: canonical is not ${abs(p)}`);
  const robots = attr(head, /<meta name="robots" content="([^"]*)"/);
  ok(page.unlisted ? robots.startsWith('noindex') : robots.startsWith('index'), `${p}: robots is "${robots}"`);
  ok(attr(head, /<meta property="og:url" content="([^"]*)"/) === abs(p), `${p}: og:url`);
  ok(attr(head, /<meta property="og:title" content="([^"]*)"/) === page.title, `${p}: og:title`);
  ok(/<meta name="twitter:card" content="summary_large_image"/.test(head), `${p}: twitter:card`);
  ok(/<meta property="og:image" content="https:\/\/iyanext\.com\//.test(head), `${p}: og:image`);
  ok(page.title.length >= 40 && page.title.length <= 66, `${p}: title is ${page.title.length} characters`);
  ok(page.description.length >= 110 && page.description.length <= 165, `${p}: description is ${page.description.length} characters`);

  const h1s = body.match(/<h1[\s>]/g) || [];
  ok(h1s.length === 1, `${p}: ${h1s.length} <h1> elements`);
  const text = decode(body.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
  ok(text.length > 900, `${p}: only ${text.length} characters of text in the raw HTML`);

  // Every image has alt text (decorative images are aria-hidden or have an empty alt on purpose).
  for (const img of body.match(/<img\b[^>]*>/g) || []) {
    ok(/\balt="[^"]+"/.test(img) || /\balt=""/.test(img) && /aria-hidden/.test(img), `${p}: image without alt text: ${img.slice(0, 120)}`);
  }

  const ld = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  ok(ld.length === 1, `${p}: ${ld.length} JSON-LD blocks`);
  let graph = [];
  try { graph = JSON.parse(ld[0][1])['@graph']; } catch (err) { ok(false, `${p}: JSON-LD does not parse: ${err.message}`); }
  const types = graph.map((g) => g['@type']);
  ok(types.includes('Organization'), `${p}: no Organization in JSON-LD`);
  const org = graph.find((g) => g['@type'] === 'Organization') || {};
  ok(org.telephone && org.address?.addressLocality && org.address?.addressCountry && org.sameAs?.length, `${p}: Organization lacks telephone, address or sameAs`);

  // Markdown copy for agents: listed pages have one, with the page's H1 and a link back to it.
  const mdFile = f.replace(/index\.html$/, 'index.md');
  if (page.unlisted) ok(!fs.existsSync(mdFile), `${p}: a page kept out of search has a Markdown copy`);
  else {
    ok(fs.existsSync(mdFile), `${p}: Markdown copy was not built`);
    const md = fs.existsSync(mdFile) ? fs.readFileSync(mdFile, 'utf8') : '';
    ok(md.startsWith('---\ntitle: ') && md.includes(`\nurl: ${abs(p)}\n`), `${p}: Markdown copy has no title or url`);
    ok((md.match(/^# /gm) || []).length === 1, `${p}: Markdown copy should have exactly one "# " heading`);
    ok(md.length > 600 && md.length < html.length / 3, `${p}: Markdown copy is ${md.length} characters (HTML ${html.length})`);
    ok(!/<(div|span|svg|script)\b/.test(md), `${p}: Markdown copy still has HTML in it`);
    ok(head.includes(`<link rel="alternate" type="text/markdown" href="${abs(p === '/' ? '/index.md' : p + '/index.md')}" />`), `${p}: no link to the Markdown copy in the head`);
  }
  walk(graph, (n) => ['offers', 'aggregateRating', 'review', 'price'].forEach((k) => ok(!(k in n), `${p}: JSON-LD has "${k}"`)));
  if (p !== '/') {
    const crumbs = graph.find((g) => g['@type'] === 'BreadcrumbList');
    ok(crumbs && crumbs.itemListElement.at(-1).item === abs(p), `${p}: breadcrumb does not end at the page`);
  }

  const product = PRODUCTS.find((x) => productPath(x) === p);
  if (product) {
    ok(types.includes('SoftwareApplication') && types.includes('FAQPage'), `${p}: SoftwareApplication or FAQPage missing`);
    ok(graph.find((g) => g['@type'] === 'BreadcrumbList').itemListElement.length === 3, `${p}: breadcrumb should have 3 items`);
    const faq = graph.find((g) => g['@type'] === 'FAQPage');
    ok(faq.mainEntity.length >= 4 && faq.mainEntity.length <= 6, `${p}: ${faq.mainEntity.length} FAQs`);
    ok(faq.mainEntity.every((q) => text.includes(q.name)), `${p}: an FAQ question in the schema is not on the page`);
    ok(text.includes(decode(product.h1)) && new RegExp(`<h1[^>]*>${product.h1.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</h1>`).test(decode(body)), `${p}: H1 is not "${product.h1}"`);
    ok(text.includes(product.intro), `${p}: intro text missing from raw HTML`);
    ok(body.includes('id="enquire"'), `${p}: enquiry section missing`);
    ok(/<select[^>]*name="service"/.test(body) && body.includes(`<option value="${product.service}" selected=""`), `${p}: product not preselected in the form`);
    ok(body.includes('https://wa.me/917540055280'), `${p}: WhatsApp link missing`);
    ok(body.includes('href="tel:+917540055280"'), `${p}: phone link missing`);
    ok(!/\[[A-Z][A-Z ,/&'-]{3,}\]/.test(text), `${p}: a [PLACEHOLDER] is visible`);
    for (const s of product.shots) ok(body.includes(`src="${s.src}"`), `${p}: screenshot ${s.src} missing`);
  }
}

console.log('sitemap.xml, robots.txt, llms.txt, drafts');
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
for (const p of Object.keys(LISTED)) ok(sitemap.includes(`<loc>${abs(p)}</loc>`), `sitemap.xml: ${p} missing`);
for (const [p, page] of Object.entries(PAGES)) if (page.unlisted) ok(!sitemap.includes(`<loc>${abs(p)}</loc>`), `sitemap.xml: unlisted ${p} is listed`);
ok(sitemap.includes('/images/gleedesks/gleedesks-dashboard.jpg'), 'sitemap.xml: GleeDesks screenshots not listed as images');
const robotsTxt = fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8');
ok(/User-agent: \*\nContent-Signal: [^\n]+\nAllow: \/\n/.test(robotsTxt) && robotsTxt.includes('Sitemap: https://iyanext.com/sitemap.xml'), 'robots.txt does not allow crawling');
ok(/^Content-Signal: search=yes, ai-input=yes, ai-train=no$/m.test(robotsTxt), 'robots.txt: Content-Signal line missing or changed');
const llms = fs.readFileSync(path.join(dist, 'llms.txt'), 'utf8');
ok(llms.includes('https://iyanext.com/mcp') && llms.includes('Accept: text/markdown'), 'llms.txt: the notes for AI agents are missing');
const catalog = JSON.parse(fs.readFileSync(path.join(dist, 'site-catalog.json'), 'utf8'));
ok(catalog.pages.length === Object.keys(LISTED).length && catalog.pages.every((pg) => fs.existsSync(path.join(dist, pg.markdown))), 'site-catalog.json: pages do not match the listed pages');
for (const pr of PRODUCTS) ok(llms.includes(abs(productPath(pr))), `llms.txt: ${pr.slug} missing`);
const sitemapPage = fs.readFileSync(fileFor('/sitemap'), 'utf8');
for (const pr of PRODUCTS) ok(sitemapPage.includes(`href="${productPath(pr)}"`), `/sitemap page: ${pr.slug} missing`);
for (const a of ARTICLES) {
  if (a.status !== 'published') ok(!fs.existsSync(fileFor(articlePath(a))), `draft ${a.slug} was built`);
  const schema = articleSchema(a);
  ok(schema['@type'] === 'Article' && schema.headline && schema.author && schema.publisher, `Article schema for ${a.slug} is incomplete`);
}

console.log(`\n${checks} checks, ${failures} failed`);
process.exit(failures ? 1 : 0);
