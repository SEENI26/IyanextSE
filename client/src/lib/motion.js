// The site's page, section and menu animations, run by the browser itself (Web Animations and
// IntersectionObserver), so no animation library has to load with every page.
import { useEffect, useLayoutEffect, useState } from 'react';
import { prefersReducedMotion } from './env.js';

export const EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

// Layout effects do nothing (and older React versions warn) while prerendering.
export const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function useReducedMotion() {
  const [reduced] = useState(() => prefersReducedMotion());
  return reduced;
}

// True while the element is on screen (or, with `once`, from the first time it is).
export function useInView(ref, { once = false, margin = '0px' } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting && once) io.disconnect();
    }, { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, once, margin]);
  return inView;
}

export function animate(el, keyframes, options) {
  return el && el.animate ? el.animate(keyframes, { fill: 'both', easing: EASE, ...options }) : null;
}

/**
 * Holds an element at a hidden starting point, then plays it into place the first time it scrolls
 * into view (or is scrolled past, for example by a link to a section further down).
 * The element's own styles are never touched. Returns a function that undoes everything.
 * `inset` is how far above the bottom edge of the screen its top has to be, as a share of the screen.
 */
export function revealOnScroll(el, { y = 0, scale, blur, duration, delay = 0, easing = EASE, inset = 0.1 }) {
  if (!el || !el.animate || typeof IntersectionObserver === 'undefined') return () => {};
  // `translate` and `scale` add to any transform the element already has. With no end point given,
  // the browser animates to the element's normal look. (`offset: 0` marks this as the start; a
  // single keyframe counts as the end otherwise.)
  const from = { offset: 0, opacity: 0, translate: `0 ${y}px` };
  if (scale) from.scale = String(scale);
  if (blur) from.filter = `blur(${blur}px)`;
  const anim = el.animate([from], { duration, delay, easing, fill: 'backwards' });
  anim.pause();
  anim.onfinish = () => anim.cancel();
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    anim.play();
  }, { rootMargin: `1000000px 0px ${-inset * 100}% 0px` });
  io.observe(el);
  return () => { io.disconnect(); anim.cancel(); };
}
