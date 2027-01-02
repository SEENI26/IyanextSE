import React, { useRef, useState } from 'react';
import { Icon } from './Icon.jsx';
import { revealOnScroll, useBrowserLayoutEffect, useReducedMotion } from '../../lib/motion.js';
import '../../styles/pages/product-guide.css';

// The numbered steps and the question cards of a product's "How it works" section (`guide` in
// content/products.js). The steps read as a journey: a line joins the numbers and fills up to the
// current one. It plays once when the steps scroll into view; afterwards pointing at a card shows
// the journey up to that step. Prerendered, without scripts and with reduced motion, the line is
// simply full and everything is in place.
const WIDE = '(min-width: 1200px)'; // five across; below that the steps run down the page
const PACE = 480;

// The soft light on a card follows the pointer.
function follow(e) {
  const card = e.target.closest('.gs-card');
  if (!card || e.pointerType !== 'mouse') return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - r.left}px`);
  card.style.setProperty('--my', `${e.clientY - r.top}px`);
}

// Cards rise into place, unless they are already on screen when the page opens.
function rise(list, delayFor) {
  const below = [...list.children].map((el) => el.getBoundingClientRect().top > window.innerHeight);
  const undo = [...list.children].map((el, k) => (below[k]
    ? revealOnScroll(el, { y: 36, duration: 700, delay: delayFor(k), easing: 'cubic-bezier(0.22, 1, 0.36, 1)' })
    : null));
  return () => undo.forEach((stop) => stop && stop());
}

export function GuideSteps({ steps }) {
  const list = useRef(null);
  const reduced = useReducedMotion();
  const [reached, setReached] = useState(steps.length);
  const [pointed, setPointed] = useState(null);
  const lit = pointed === null ? reached : pointed + 1;

  useBrowserLayoutEffect(() => {
    const el = list.current;
    if (reduced || typeof IntersectionObserver === 'undefined' || el.getBoundingClientRect().top < window.innerHeight) return undefined;
    const wide = window.matchMedia(WIDE).matches;
    const undo = rise(el, (k) => (wide ? k * 110 : 0));
    setReached(0);
    let timer;
    const io = new IntersectionObserver((entries) => {
      const seen = entries.filter((e) => e.isIntersecting).map((e) => Number(e.target.dataset.k) + 1);
      if (!seen.length) return;
      if (!wide) { setReached((n) => Math.max(n, ...seen)); return; }
      io.disconnect();
      timer = setInterval(() => setReached((n) => {
        if (n + 1 >= steps.length) clearInterval(timer);
        return Math.min(n + 1, steps.length);
      }), PACE);
    }, { rootMargin: `1000000px 0px ${wide ? '-25%' : '-40%'} 0px` });
    [...el.children].forEach((li) => io.observe(li));
    return () => { io.disconnect(); clearInterval(timer); undo(); };
  }, [reduced]);

  return (
    <ol className="gs-steps" ref={list} onPointerMove={follow} onPointerLeave={() => setPointed(null)}>
      {steps.map((st, k) => (
        <li
          key={st.title}
          data-k={k}
          className={`gs-step${k < lit ? ' is-lit' : ''}${k + 1 < lit ? ' is-past' : ''}`}
          onPointerEnter={(e) => e.pointerType === 'mouse' && reached === steps.length && setPointed(k)}
        >
          <span className="gs-rail" aria-hidden="true">
            <span className="gs-node">{String(k + 1).padStart(2, '0')}</span>
            {k + 1 < steps.length ? <span className="gs-line" /> : null}
          </span>
          <div className="gs-card">
            <span className="gs-ico"><Icon name={st.icon} size={22} /></span>
            <h4>{st.title}</h4>
            <p>{st.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function GuideQuestions({ items }) {
  const list = useRef(null);
  const reduced = useReducedMotion();
  useBrowserLayoutEffect(() => {
    if (reduced) return undefined;
    const wide = window.matchMedia('(min-width: 721px)').matches;
    return rise(list.current, (k) => (wide && k % 2 ? 110 : 0));
  }, [reduced]);

  return (
    <div className="gs-qa" ref={list} onPointerMove={follow}>
      {items.map((x) => (
        <div className="gs-q" key={x.q}>
          <div className="gs-card">
            <span className="gs-ico"><Icon name={x.icon} size={22} /></span>
            <div>
              <h3>{x.q}</h3>
              <p>{x.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
