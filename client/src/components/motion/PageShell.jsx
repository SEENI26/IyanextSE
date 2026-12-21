import React, { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { applyHead } from '../../seo.js';

// The page a visitor lands on is already on screen (prerendered), so it is not faded or slid in
// again; pages reached by navigating animate as before.
const landingPath = typeof window !== 'undefined' ? window.location.pathname : null;
let navigated = false;
import { motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Runs after the page (and its lazy chunk) has mounted: every element marked
// with the "rv" class rises into place the first time it scrolls into view.
function Reveal({ children, landing }) {
  const scope = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.rv').forEach((el) => {
        // On the landing page, sections already in view stay put instead of fading in again.
        if (landing && el.getBoundingClientRect().top < window.innerHeight) return;
        gsap.from(el, {
          opacity: 0,
          y: 48,
          filter: 'blur(8px)',
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'opacity,transform,filter',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        });
      });
    }, scope);
    return () => ctx.revert();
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

  return (
    <motion.main
      className={'pg-' + slug}
      initial={reduced || landing ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
      transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {/* At build time (prerendering) there is no boundary, so React waits for the whole page
          and writes it inline instead of as a deferred block that needs a script to reveal. */}
      {import.meta.env.SSR ? (
        <Reveal landing={landing}>{children}</Reveal>
      ) : (
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <Reveal landing={landing}>{children}</Reveal>
        </Suspense>
      )}
    </motion.main>
  );
}
