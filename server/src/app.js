import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import fs from 'node:fs';
import path from 'node:path';
import { config } from './config.js';
import contactRouter from './routes/contact.js';
import chatRouter from './routes/chat.js';
import eventsRouter from './routes/events.js';
import mcpRouter from './routes/mcp.js';
import { trafficGuard } from './lib/traffic.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', config.trustProxy);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          // 'wasm-unsafe-eval' lets WebAssembly compile (the Draco decoder for 3D models). It does not
          // allow JavaScript eval or inline scripts.
          scriptSrc: ["'self'", "'wasm-unsafe-eval'"],
          // The pages use inline style attributes; no inline scripts are allowed.
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", 'data:', 'blob:'],
          fontSrc: ["'self'"],
          // blob: lets the 3D model loader read textures it unpacked into memory itself.
          connectSrc: ["'self'", 'blob:', 'https://api.emailjs.com'],
          workerSrc: ["'self'", 'blob:'],
          objectSrc: ["'none'"],
          // The site frames its own 3D demo page (/anpr/scene.html); no other site may frame it.
          frameAncestors: ["'self'"],
        },
      },
    })
  );
  app.use(compression());
  app.use(trafficGuard);

  // One address per page: www.iyanext.com and URLs with a trailing slash redirect to the
  // canonical address, so search engines do not see the same page twice.
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    const host = String(req.headers.host || '');
    const pathOk = req.path === '/' || !req.path.endsWith('/');
    if (!host.startsWith('www.') && pathOk) return next();
    const target = (req.path.replace(/\/+$/, '') || '/') + req.originalUrl.slice(req.path.length);
    const base = host.startsWith('www.') ? `${req.protocol === 'http' && !config.isProduction ? 'http' : 'https'}://${host.slice(4)}` : '';
    return res.redirect(301, base + target);
  });

  app.use(express.json({ limit: '20kb' }));

  // ----- API -----
  app.get('/api/health', (req, res) => res.json({ ok: true }));
  app.use('/api/contact', contactRouter);
  app.use('/api/chat', chatRouter);
  app.use('/api/events', eventsRouter);
  app.use('/api', (req, res) => res.status(404).json({ ok: false, message: 'Not found.' }));

  // ----- MCP server for AI agents (read-only) and its server card -----
  app.use(mcpRouter);

  // ----- built client -----
  const indexHtml = path.join(config.clientDist, 'index.html');
  if (fs.existsSync(indexHtml)) {
    // Hashed build assets never change, so browsers may cache them for a year.
    app.use('/assets', express.static(path.join(config.clientDist, 'assets'), { immutable: true, maxAge: '1y', redirect: false }));
    app.use('/fonts', express.static(path.join(config.clientDist, 'fonts'), { immutable: true, maxAge: '1y', redirect: false }));
    // The ANPR landing page is plain HTML, not part of the React app: one address, no .html copy.
    const anprPage = path.join(config.clientDist, 'anpr-boom-barrier-system.html');
    app.get('/anpr-boom-barrier-system.html', (req, res) => res.redirect(301, '/anpr-boom-barrier-system'));
    app.get('/anpr-boom-barrier-system', (req, res, next) => {
      if (!fs.existsSync(anprPage)) return next();
      res.set('Cache-Control', 'no-cache');
      return res.sendFile(anprPage);
    });
    // Pages that have moved for good.
    app.get('/products/boutique-management-software', (req, res) => res.redirect(301, '/services/boutique-website-design'));
    // A page's Markdown copy (<path>/index.md) names the page itself as the canonical address, so
    // search engines do not list the copy as a second page.
    const canonicalOfMarkdown = (res, file) => {
      if (!file.endsWith(`${path.sep}index.md`)) return;
      const page = path.relative(config.clientDist, path.dirname(file)).split(path.sep).join('/');
      res.set('Link', `<https://iyanext.com/${page}>; rel="canonical"`);
    };
    app.use(express.static(config.clientDist, { index: false, redirect: false, maxAge: '1h', setHeaders: canonicalOfMarkdown }));
    // Each page was prerendered to <path>/index.html at build time (client/scripts/prerender.mjs).
    // Anything else is a real 404, so stray URLs are not indexed as copies of the home page.
    // Each page was also written as Markdown (<path>/index.md). A reader that asks for it with
    // `Accept: text/markdown` (AI assistants and other agents) gets that copy; browsers get HTML.
    const notFound = path.join(config.clientDist, '404.html');
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') return next();
      res.set('Cache-Control', 'no-cache');
      res.vary('Accept');
      const dir = req.path === '/' ? '' : req.path.slice(1);
      const file = path.join(config.clientDist, dir, 'index.html');
      if (dir.includes('..') || !file.startsWith(config.clientDist) || !fs.existsSync(file)) {
        return res.status(404).sendFile(fs.existsSync(notFound) ? notFound : indexHtml);
      }
      const markdown = path.join(config.clientDist, dir, 'index.md');
      if (!fs.existsSync(markdown)) return res.sendFile(file);
      const markdownUrl = `${req.path === '/' ? '' : req.path}/index.md`;
      if (req.accepts(['text/html', 'text/markdown']) === 'text/markdown') {
        res.set('Link', `<https://iyanext.com${req.path}>; rel="canonical", </llms.txt>; rel="describedby"; type="text/plain"`);
        return res.type('text/markdown').sendFile(markdown);
      }
      // Tells agents where the Markdown copy and the plain-text summary of the site are.
      res.set('Link', `<${markdownUrl}>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/plain"`);
      return res.sendFile(file);
    });
  } else {
    app.get('/', (req, res) => res.type('text').send('API is running. Build the client (npm run build) to serve the site from here.'));
  }

  // ----- errors -----
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err.type === 'entity.parse.failed') return res.status(400).json({ ok: false, message: 'The request body is not valid JSON.' });
    if (err.type === 'entity.too.large') return res.status(413).json({ ok: false, message: 'The request is too large.' });
    console.error('[error]', err);
    return res.status(500).json({ ok: false, message: 'Something went wrong on our side. Please try again.' });
  });

  return app;
}
