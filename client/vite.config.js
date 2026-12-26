import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import threeCatalogue from './scripts/three-catalogue.mjs';

// In development the API runs on its own port; in production Express serves both.
export default defineConfig({
  plugins: [react(), threeCatalogue()],
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:4000' },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    manifest: true, // scripts/prerender.mjs reads it to link each page's stylesheet in the prerendered HTML
    chunkSizeWarningLimit: 900,
  },
});
