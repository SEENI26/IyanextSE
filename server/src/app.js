import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import fs from 'node:fs';
import path from 'node:path';
import { config } from './config.js';
import contactRouter from './routes/contact.js';
import chatRouter from './routes/chat.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', config.trustProxy);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          // The pages use inline style attributes; no inline scripts are allowed.
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", 'data:', 'blob:'],
          fontSrc: ["'self'"],
          connectSrc: ["'self'"],
          workerSrc: ["'self'", 'blob:'],
          objectSrc: ["'none'"],
          frameAncestors: ["'none'"],
        },
      },
    })
  );
  app.use(compression());
  app.use(express.json({ limit: '20kb' }));

  // ----- API -----
  app.get('/api/health', (req, res) => res.json({ ok: true, uptime: Math.round(process.uptime()) }));
  app.use('/api/contact', contactRouter);
  app.use('/api/chat', chatRouter);
  app.use('/api', (req, res) => res.status(404).json({ ok: false, message: 'Not found.' }));

  // ----- built client -----
  const indexHtml = path.join(config.clientDist, 'index.html');
  if (fs.existsSync(indexHtml)) {
    // Hashed build assets never change, so browsers may cache them for a year.
    app.use('/assets', express.static(path.join(config.clientDist, 'assets'), { immutable: true, maxAge: '1y' }));
    app.use('/fonts', express.static(path.join(config.clientDist, 'fonts'), { immutable: true, maxAge: '1y' }));
    app.use(express.static(config.clientDist, { index: false, maxAge: '1h' }));
    // Every other GET is a client-side route.
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') return next();
      res.set('Cache-Control', 'no-cache');
      return res.sendFile(indexHtml);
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
