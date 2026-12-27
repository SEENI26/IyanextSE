import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { preloadRoute } from './routes.js';
import { registerAgentTools } from './lib/webmcp.js';
import './styles/fonts.css';
import './styles/global.css';

// Tools for AI agents browsing the site (WebMCP). Does nothing in browsers without it.
registerAgentTools();

// The page arrives prerendered (scripts/prerender.mjs). Load this page's code first, so React
// takes over with the finished page instead of a loading placeholder.
preloadRoute(window.location.pathname)
  .catch(() => {})
  .then(() => {
    createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </React.StrictMode>
    );
  });
