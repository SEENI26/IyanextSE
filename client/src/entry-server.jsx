import React from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from './App.jsx';
import { preloadRoute } from './routes.js';

// Build-time rendering of one route to HTML (see scripts/prerender.mjs).
export async function render(url) {
  await preloadRoute(url);
  const { prelude } = await prerenderToNodeStream(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}

export { ROUTES, loadedPages } from './routes.js';
