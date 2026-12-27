// The IYANEXT MCP server: a read-only way for AI agents to ask about the company and read the
// website. It serves what the public pages already say, needs no sign-in and stores nothing.
//
//   POST /mcp                               the MCP endpoint (Streamable HTTP, stateless)
//   GET  /mcp/server-card                   its Server Card (the location MCP reserves for it)
//   GET  /.well-known/mcp/server-card.json  the same card where site scanners look for it
//   GET  /.well-known/ai-catalog.json       the catalogue that points agents to the card
import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { createMcpHandler, McpServer, SUPPORTED_PROTOCOL_VERSIONS } from '@modelcontextprotocol/server';
import { toNodeHandler } from '@modelcontextprotocol/node';
import * as z from 'zod/v4';
import { loadCatalog, findPage, pageMarkdown, searchPages } from '../lib/siteCatalog.js';

const SITE_URL = 'https://iyanext.com';
const SERVER = { name: 'com.iyanext/website', title: 'IYANEXT', version: '1.0.0' };
const DESCRIPTION = 'Read-only facts about IYANEXT: services, products and the text of every public page.';
const INSTRUCTIONS = 'IYANEXT designs and builds websites, custom software, mobile apps and AI agents. Use get_company_info for contact details, list_pages to see what the website covers, search_site to find a topic and get_page to read a page as Markdown. Prices are quoted per project; none are published. To start a project, send the person to https://iyanext.com/contact.';
// The stateless revision plus the earlier ones the SDK still answers (see createMcpHandler).
const PROTOCOL_VERSIONS = ['2026-07-28', ...SUPPORTED_PROTOCOL_VERSIONS.filter((v) => v >= '2025-03-26')];

const text = (value) => ({ content: [{ type: 'text', text: value }] });
const fail = (value) => ({ content: [{ type: 'text', text: value }], isError: true });
const NOT_BUILT = 'The website content is not available on this server right now. Please read https://iyanext.com/llms.txt instead.';
const READ_ONLY = { readOnlyHint: true, idempotentHint: true, openWorldHint: false };

// One definition per tool, used both to register the tool and to describe it in the server card.
const TOOLS = [
  {
    name: 'get_company_info',
    title: 'IYANEXT company details',
    description: 'Who IYANEXT is and how to reach the company: what it does, email, phone numbers, WhatsApp, where it is based, the founder and how pricing works.',
    run: () => {
      const catalog = loadCatalog();
      return catalog ? text(JSON.stringify(catalog.site, null, 2)) : fail(NOT_BUILT);
    },
  },
  {
    name: 'list_pages',
    title: 'List the pages of iyanext.com',
    description: 'Every public page of iyanext.com with its address, title, a one-sentence description, the section it belongs to (Services, Products, Portfolio and so on) and the date it last changed.',
    run: () => {
      const catalog = loadCatalog();
      if (!catalog) return fail(NOT_BUILT);
      return text(JSON.stringify(catalog.pages.map(({ markdown, ...page }) => page), null, 2));
    },
  },
  {
    name: 'get_page',
    title: 'Read a page of iyanext.com',
    description: 'The full text of one page of iyanext.com as Markdown. Give the page path from list_pages (for example "/services/website-development") or its full address.',
    inputSchema: z.object({ path: z.string().min(1).max(300).describe('Page path such as "/products/school-erp", or the full https://iyanext.com/... address') }),
    run: ({ path }) => {
      if (!loadCatalog()) return fail(NOT_BUILT);
      const page = findPage(path);
      const markdown = pageMarkdown(page);
      return markdown ? text(markdown) : fail(`There is no page at "${path}". Call list_pages for the pages that exist.`);
    },
  },
  {
    name: 'search_site',
    title: 'Search iyanext.com',
    description: 'Find the pages of iyanext.com that mention all of the given words, best match first, each with a short passage. Use a few plain keywords such as "school fees" or "offline billing GST".',
    inputSchema: z.object({
      query: z.string().min(2).max(200).describe('Keywords to look for'),
      limit: z.number().int().min(1).max(10).optional().describe('How many pages to return (default 5)'),
    }),
    run: ({ query, limit }) => {
      if (!loadCatalog()) return fail(NOT_BUILT);
      const hits = searchPages(query, limit || 5);
      if (!hits.length) return text(`No page mentions all of: ${query}. Try fewer or different words, or call list_pages.`);
      return text(JSON.stringify(hits.map((h) => ({ path: h.page.path, url: h.page.url, title: h.page.title, passage: h.snippet })), null, 2));
    },
  },
];

const handler = createMcpHandler(() => {
  const server = new McpServer({ name: SERVER.name, title: SERVER.title, version: SERVER.version, websiteUrl: `${SITE_URL}/` }, { capabilities: { tools: {} }, instructions: INSTRUCTIONS });
  for (const tool of TOOLS) {
    server.registerTool(
      tool.name,
      { title: tool.title, description: tool.description, ...(tool.inputSchema ? { inputSchema: tool.inputSchema } : {}), annotations: READ_ONLY },
      async (args) => tool.run(args || {}),
    );
  }
  return server;
}, { onerror: (err) => console.error(`[mcp] ${err.message}`) });
const node = toNodeHandler(handler, { onerror: (err) => console.error(`[mcp] ${err.message}`) });

// ----- the Server Card (SEP-2127) and the fields older readers of the card look for -----
const card = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
  name: SERVER.name,
  version: SERVER.version,
  title: SERVER.title,
  description: DESCRIPTION,
  websiteUrl: `${SITE_URL}/`,
  icons: [{ src: `${SITE_URL}/apple-touch-icon.png`, mimeType: 'image/png', sizes: ['180x180'] }],
  remotes: [{ type: 'streamable-http', url: `${SITE_URL}/mcp`, supportedProtocolVersions: PROTOCOL_VERSIONS }],
};
// The first shape of the Server Card (SEP-1649), which readers of /.well-known/mcp/server-card.json
// still expect: the endpoint as `transport`, the capabilities, and the tools by name.
const wellKnownCard = {
  ...card,
  serverInfo: SERVER,
  protocolVersion: PROTOCOL_VERSIONS[0],
  transport: { type: 'streamable-http', endpoint: '/mcp' },
  capabilities: { tools: { listChanged: true } },
  authentication: { required: false },
  instructions: INSTRUCTIONS,
  tools: TOOLS.map((t) => ({ name: t.name, title: t.title, description: t.description })),
};
const aiCatalog = {
  specVersion: '1.0',
  entries: [{ identifier: 'urn:air:iyanext.com:mcp:website', type: 'application/mcp-server-card+json', url: `${SITE_URL}/mcp/server-card` }],
};

// Public, read-only metadata: any website or agent may fetch it.
function sendPublicJson(res, type, body) {
  res.set({
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET',
    'Access-Control-Allow-Headers': 'Content-Type, If-None-Match',
    'Access-Control-Expose-Headers': 'ETag',
    'Cross-Origin-Resource-Policy': 'cross-origin',
    'Cache-Control': 'public, max-age=3600',
  });
  res.type(type).send(JSON.stringify(body, null, 2));
}

const router = Router();

router.get('/mcp/server-card', (req, res) => sendPublicJson(res, 'application/mcp-server-card+json', card));
router.get('/.well-known/mcp/server-card.json', (req, res) => sendPublicJson(res, 'application/json', wellKnownCard));
router.get('/.well-known/ai-catalog.json', (req, res) => sendPublicJson(res, 'application/ai-catalog+json', aiCatalog));

const limiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { jsonrpc: '2.0', id: null, error: { code: -32000, message: 'Too many requests. Please slow down.' } },
});

// The endpoint holds only public content and uses no cookies or sign-in, so MCP clients that run
// in a browser on another website may call it too.
router.all('/mcp', limiter, (req, res) => {
  res.set({
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept, MCP-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id, Last-Event-ID',
    'Access-Control-Max-Age': '86400',
    'Cross-Origin-Resource-Policy': 'cross-origin',
    'Cache-Control': 'no-store',
  });
  if (req.method === 'OPTIONS') return res.status(204).end();
  return node(req, res, req.body);
});

export default router;
