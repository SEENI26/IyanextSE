import React, { Suspense, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { applyHead } from '../../seo.js';
import { animate, revealOnScroll, useBrowserLayoutEffect, useReducedMotion } from '../../lib/motion.js';

// The page a visitor lands on is already on screen (prerendered), so it is not faded or slid in
// again; pages reached by navigating animate as before.
const landingPath = typeof window !== 'undefined' ? window.location.pathname : null;
let navigated = false;

// Runs after the page (and its lazy chunk) has mounted: every element marked
// with the "rv" class rises into place the first time it scrolls into view.
function Reveal({ children, landing }) {
  const scope = useRef(null);
  const reduced = useReducedMotion();

  useBrowserLayoutEffect(() => {
    if (reduced || !scope.current) return undefined;
    // Measure everything first, then start: reading and writing in turn would lay the page out
    // again for every section.
    const below = [...scope.current.querySelectorAll('.rv')]
      // On the landing page, sections already in view stay put instead of fading in again.
      .filter((el) => !(landing && el.getBoundingClientRect().top < window.innerHeight));
    const undo = below.map((el) => revealOnScroll(el, {
      y: 48, blur: 8, duration: 800, easing: 'cubic-bezier(0.25, 1, 0.5, 1)', inset: 0.08,
    }));
    return () => undo.forEach((stop) => stop());
  }, [reduced]);

  return <div ref={scope}>{children}</div>;
}

// Wraps one route: sets the document title, scopes the page CSS and animates the page in and out.
export default function PageShell({ slug, title, children }) {
  const reduced = useReducedMotion();
  const { pathname } = useLocation();
  const [landing] = useState(() => !navigated && pathname === landingPath);
  useEffect(() => {
    if (pathname !== landingPath) navigated = true;
  }, [pathname]);

  useEffect(() => {
    applyHead(pathname.replace(/\/+$/, '') || '/');
  }, [pathname, title]);

  // Pages reached by a link fade in; App.jsx fades the old one out first.
  const main = useRef(null);
  useBrowserLayoutEffect(() => {
    if (reduced || landing) return undefined;
    const anim = animate(main.current, [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 320, fill: 'backwards' });
    return () => { if (anim) anim.cancel(); };
  }, []);

  return (
    <main ref={main} className={'pg-' + slug}>
      {/* At build time (prerendering) there is no boundary, so React waits for the whole page
          and writes it inline instead of as a deferred block that needs a script to reveal. */}
      {import.meta.env.SSR ? (
        <Reveal landing={landing}>{children}</Reveal>
      ) : (
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <Reveal landing={landing}>{children}</Reveal>
        </Suspense>
      )}
    </main>
  );
}
