import React, { Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Runs after the page (and its lazy chunk) has mounted: every element marked
// with the "rv" class rises into place the first time it scrolls into view.
function Reveal({ children }) {
  const scope = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.rv').forEach((el) => {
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

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <motion.main
      className={'pg-' + slug}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
      transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
        <Reveal>{children}</Reveal>
      </Suspense>
    </motion.main>
  );
}
