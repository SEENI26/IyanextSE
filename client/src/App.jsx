import React, { useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import PageShell from './components/motion/PageShell.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { ROUTES, loadedPages } from './routes.js';
import { animate, useBrowserLayoutEffect, useReducedMotion } from './lib/motion.js';

const LEAVE_MS = 320;

// The location whose page is on screen. After a link is followed, the old page stays for a moment
// while it fades out, then the new one takes its place.
function useShownLocation() {
  const location = useLocation();
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(location);
  const latest = useRef(location);
  const leaving = location.pathname !== shown.pathname;

  useBrowserLayoutEffect(() => { latest.current = location; }, [location]);
  useBrowserLayoutEffect(() => {
    if (!leaving) return undefined;
    const to = reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-12px)' };
    const anim = animate(document.querySelector('#main > main'), [to], { duration: LEAVE_MS });
    // A timer, not the animation's own end, so the page still changes in a background tab.
    const id = setTimeout(() => setShown(latest.current), LEAVE_MS);
    return () => { clearTimeout(id); if (anim) anim.cancel(); };
  }, [leaving, reduced]);

  return leaving ? shown : location;
}

export default function App() {
  const location = useShownLocation();
  return (
    <Layout>
      <Routes location={location} key={location.pathname}>
        {ROUTES.map(({ path, slug, title, Page }) => {
          const Loaded = loadedPages[path] || Page;
          return <Route key={path} path={path} element={<PageShell slug={slug} title={title}><Loaded /></PageShell>} />;
        })}
        <Route path="*" element={<PageShell slug="home" title="Page not found | IYANEXT"><NotFoundPage /></PageShell>} />
      </Routes>
    </Layout>
  );
}
