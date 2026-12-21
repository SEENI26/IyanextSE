import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/layout/Layout.jsx';
import PageShell from './components/motion/PageShell.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { ROUTES } from './routes.js';

export default function App() {
  const location = useLocation();
  return (
    <Layout>
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          {ROUTES.map(({ path, slug, title, Page }) => (
            <Route key={path} path={path} element={<PageShell slug={slug} title={title}><Page /></PageShell>} />
          ))}
          <Route path="*" element={<PageShell slug="home" title="Page not found | IYANEXT"><NotFoundPage /></PageShell>} />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
}
