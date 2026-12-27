// What the MCP server knows about the site: the company details, the list of public pages and the
// Markdown text of each page. All of it is written by the client build (client/scripts/prerender.mjs)
// into the built site, so the MCP server always says what the pages say.
import fs from 'node:fs';
import path from 'node:path';
import { config } from '../config.js';

const catalogFile = () => path.join(config.clientDist, 'site-catalog.json');

let cached = null; // { mtimeMs, catalog, text: Map<path, markdown> }

// Returns null when the client has not been built yet.
export function loadCatalog() {
  let stat;
  try { stat = fs.statSync(catalogFile()); } catch { return null; }
  if (cached && cached.mtimeMs === stat.mtimeMs) return cached.catalog;
  try {
    cached = { mtimeMs: stat.mtimeMs, catalog: JSON.parse(fs.readFileSync(catalogFile(), 'utf8')), text: new Map() };
  } catch (err) {
    console.error(`[mcp] could not read ${catalogFile()}: ${err.message}`);
    return null;
  }
  return cached.catalog;
}

// Accepts "/services", "services", "https://iyanext.com/services/" and returns the catalogue entry.
export function findPage(input) {
  const catalog = loadCatalog();
  if (!catalog) return null;
  let p = String(input || '').trim();
  try { if (/^https?:\/\//i.test(p)) p = new URL(p).pathname; } catch { return null; }
  p = '/' + p.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '').replace(/\/?index\.md$/, '');
  return catalog.pages.find((page) => page.path === p) || null;
}

// The page's Markdown. Only files named in the catalogue are ever read.
export function pageMarkdown(page) {
  if (!loadCatalog() || !page) return null;
  if (cached.text.has(page.path)) return cached.text.get(page.path);
  let text = null;
  try { text = fs.readFileSync(path.join(config.clientDist, page.markdown), 'utf8'); } catch { text = null; }
  cached.text.set(page.path, text);
  return text;
}

// Plain keyword search over every page: all the words must appear; pages are ranked by how often
// they do, with the title and description counting more than the body.
export function searchPages(query, limit = 5) {
  const catalog = loadCatalog();
  const words = [...new Set(String(query || '').toLowerCase().match(/[\p{L}\p{N}]{2,}/gu) || [])].slice(0, 12);
  if (!catalog || !words.length) return [];
  const count = (hay, needle) => hay.split(needle).length - 1;
  const hits = [];
  for (const page of catalog.pages) {
    const body = (pageMarkdown(page) || '').replace(/^---[\s\S]*?---\n/, '');
    const head = `${page.title} ${page.description} ${page.name}`.toLowerCase();
    const lower = body.toLowerCase();
    let score = 0;
    let all = true;
    for (const w of words) {
      const n = count(head, w) * 5 + count(lower, w);
      if (!n) { all = false; break; }
      score += n;
    }
    if (!all) continue;
    // A short passage around the first place the rarest-looking (longest) word appears.
    const key = [...words].sort((a, b) => b.length - a.length)[0];
    const at = lower.indexOf(key);
    const from = Math.max(0, at - 120);
    const snippet = at < 0 ? page.description : (from ? '…' : '') + body.slice(from, at + 240).replace(/\s+/g, ' ').trim() + '…';
    hits.push({ score, page, snippet });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
