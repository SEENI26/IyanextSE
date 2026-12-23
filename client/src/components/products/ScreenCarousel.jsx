import React, { useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../lib/env.js';
import '../../styles/carousel.css';

// A large, auto-rotating gallery of real product screenshots.
// - Moves on every few seconds; pauses on hover, on keyboard focus, when off screen or when the
//   tab is hidden. A visible pause / play button stops it (WCAG 2.2.2).
// - Never moves by itself for visitors who prefer reduced motion.
// - Every image is in the HTML (prerendered), so search engines and AI assistants see them all;
//   only the first loads eagerly.
// - Arrows, thumbnails and the Left / Right keys change slides.
const INTERVAL = 5000;

export default function ScreenCarousel({ shots, label }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // hover or focus inside
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef(null);
  const n = shots.length;

  const go = useCallback((k) => setI((cur) => ((typeof k === 'function' ? k(cur) : k) + n) % n), [n]);

  useEffect(() => { setReduced(prefersReducedMotion()); }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setVisible(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const moving = playing && !held && visible && !reduced && n > 1;
  useEffect(() => {
    if (!moving) return undefined;
    const t = setInterval(() => { if (!document.hidden) go((c) => c + 1); }, INTERVAL);
    return () => clearInterval(t);
  }, [moving, go]);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go((c) => c + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go((c) => c - 1); }
  };

  const cur = shots[i];
  return (
    <section
      ref={root}
      className={'sc' + (moving ? ' sc-moving' : '')}
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}
      onKeyDown={onKey}
    >
      <div className="sc-frame">
        <div className="sc-bar" aria-hidden="true"><span /><span /><span /></div>
        <div className="sc-stage" aria-live={moving ? 'off' : 'polite'}>
          {shots.map((s, k) => (
            <figure
              key={s.src}
              className={'sc-slide' + (k === i ? ' is-on' : '')}
              role="group"
              aria-roledescription="slide"
              aria-label={`${k + 1} of ${n}`}
              aria-hidden={k === i ? undefined : true}
            >
              <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading={k === 0 ? 'eager' : 'lazy'} decoding="async" />
            </figure>
          ))}
          {n > 1 ? (
            <>
              <button type="button" className="sc-arrow sc-prev" onClick={() => go((c) => c - 1)} aria-label="Previous screen">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <button type="button" className="sc-arrow sc-next" onClick={() => go((c) => c + 1)} aria-label="Next screen">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
              </button>
            </>
          ) : null}
        </div>
        {moving ? <span className="sc-progress" key={i} aria-hidden="true" /> : null}
      </div>

      <div className="sc-meta">
        <p className="sc-caption"><span className="sc-count">{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>{cur.caption}</p>
        {n > 1 && !reduced ? (
          <button type="button" className="sc-play" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>
            {playing ? (
              <><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>Pause</>
            ) : (
              <><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor"><path d="M7 5v14l12-7z" /></svg>Play</>
            )}
          </button>
        ) : null}
      </div>

      {n > 1 ? (
        <div className="sc-thumbs" role="group" aria-label="Choose a screen">
          {shots.map((s, k) => (
            <button key={s.src} type="button" className={'sc-thumb' + (k === i ? ' is-on' : '')} onClick={() => go(k)} aria-label={`Show screen ${k + 1}: ${s.caption}`} aria-current={k === i ? 'true' : undefined}>
              <img src={s.src} alt="" aria-hidden="true" width={s.width} height={s.height} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}
