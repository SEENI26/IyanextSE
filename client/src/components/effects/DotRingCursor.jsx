import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// "Dot & Ring" cursor: a signal dot on the pointer inside four viewfinder
// corners. Over a link, a button or anything marked data-cursor-snap, the
// corners snap to its edges and read out its size in pixels.
//
// Wrap a section with it: the cursor shows only while the pointer is inside
// the wrapper. It does nothing on touch screens (fine pointer only).

const DEFAULTS = {
  follow: 0.22,       // share of the remaining distance closed per 60 fps frame
  frame: 30,          // frame size when free, px
  corner: 7,          // corner arm length, px
  pad: 6,             // gap between a snapped target and the corners, px
  dot: 5,             // dot diameter, px
  measure: true,      // show "W × H" while snapped
  ink: '#FFFFFF',
  signal: '#FF5A1F',
};

const SNAP = 'a[href], button, [role="button"], [data-cursor-snap]';
const STROKE = 1.5;

function query(q) {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(q) : null;
}

export default function DotRingCursor({ children, className, style, as: Tag = 'div', ...settings }) {
  const opt = { ...DEFAULTS, ...settings };
  const wrapRef = useRef(null);
  const frameRef = useRef(null);
  const inkRef = useRef(null);
  const cornersRef = useRef([]);
  const dotRef = useRef(null);
  const labelRef = useRef(null);
  const optRef = useRef(opt);
  optRef.current = opt;

  const [fine, setFine] = useState(() => !!query('(pointer: fine)')?.matches);
  const [still, setStill] = useState(() => !!query('(prefers-reduced-motion: reduce)')?.matches);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Track the media queries so plugging in a mouse or changing the motion
  // setting takes effect without a reload.
  useEffect(() => {
    const mqFine = query('(pointer: fine)');
    const mqStill = query('(prefers-reduced-motion: reduce)');
    if (!mqFine || !mqStill) return undefined;
    const onFine = () => setFine(mqFine.matches);
    const onStill = () => setStill(mqStill.matches);
    mqFine.addEventListener('change', onFine);
    mqStill.addEventListener('change', onStill);
    return () => {
      mqFine.removeEventListener('change', onFine);
      mqStill.removeEventListener('change', onStill);
    };
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    const frameEl = frameRef.current;
    if (!fine || !wrap || !frameEl) return undefined;

    let raf = 0;
    let last = 0;
    let inside = false;
    let shown = false;
    let px = 0;
    let py = 0;
    let target = null;
    const box = { x: 0, y: 0, w: 0, h: 0 };

    const setShown = (on) => {
      if (shown === on) return;
      shown = on;
      frameEl.style.opacity = on ? '1' : '0';
      if (inkRef.current) inkRef.current.style.opacity = on ? '1' : '0';
      wrap.classList.toggle('dr-cursor-on', on);
      document.documentElement.classList.toggle('dr-cursor-active', on);
    };

    const goal = () => {
      const o = optRef.current;
      if (target && target.isConnected) {
        const r = target.getBoundingClientRect();
        return { x: r.left - o.pad, y: r.top - o.pad, w: r.width + o.pad * 2, h: r.height + o.pad * 2, rw: r.width, rh: r.height };
      }
      return { x: px - o.frame / 2, y: py - o.frame / 2, w: o.frame, h: o.frame };
    };

    const paint = (g) => {
      const o = optRef.current;
      const { x, y, w, h } = box;
      const c = cornersRef.current;
      const a = o.corner;
      // top-left, top-right, bottom-right, bottom-left
      if (c[0]) c[0].style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (c[1]) c[1].style.transform = `translate3d(${x + w - a}px, ${y}px, 0)`;
      if (c[2]) c[2].style.transform = `translate3d(${x + w - a}px, ${y + h - a}px, 0)`;
      if (c[3]) c[3].style.transform = `translate3d(${x}px, ${y + h - a}px, 0)`;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${px - o.dot / 2}px, ${py - o.dot / 2}px, 0)`;
      const label = labelRef.current;
      if (label) {
        const on = o.measure && g.rw !== undefined;
        if (on) {
          label.textContent = `${Math.round(g.rw)} × ${Math.round(g.rh)}`;
          label.style.transform = `translate3d(${x + w}px, ${y + h + 6}px, 0) translateX(-100%)`;
        }
        label.style.opacity = on ? '1' : '0';
      }
    };

    const tick = (now) => {
      raf = 0;
      const dt = last ? Math.min(now - last, 64) : 16.7;
      last = now;
      const g = goal();
      const o = optRef.current;
      // Frame-rate independent easing; reduced motion jumps straight there.
      const k = still ? 1 : 1 - Math.pow(1 - o.follow, dt / 16.667);
      box.x += (g.x - box.x) * k;
      box.y += (g.y - box.y) * k;
      box.w += (g.w - box.w) * k;
      box.h += (g.h - box.h) * k;
      paint(g);
      const settled = Math.abs(g.x - box.x) + Math.abs(g.y - box.y) + Math.abs(g.w - box.w) + Math.abs(g.h - box.h) < 0.1;
      // Keep running while snapped: the target can move (scroll, hover tilt).
      if (inside && (!settled || target)) raf = requestAnimationFrame(tick);
      else last = 0;
    };

    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      px = e.clientX;
      py = e.clientY;
      const t = e.target instanceof Element ? e.target.closest(SNAP) : null;
      target = t && wrap.contains(t) ? t : null;
      if (!inside) {
        inside = true;
        // Start the frame on the pointer instead of flying in from 0,0.
        const g = goal();
        Object.assign(box, { x: g.x, y: g.y, w: g.w, h: g.h });
      }
      setShown(true);
      kick();
    };

    const onLeave = () => {
      inside = false;
      target = null;
      setShown(false);
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };

    const onScroll = () => { if (inside) kick(); };

    wrap.addEventListener('pointermove', onMove, { passive: true });
    wrap.addEventListener('pointerenter', onMove, { passive: true });
    wrap.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('blur', onLeave);

    return () => {
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerenter', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('blur', onLeave);
      if (raf) cancelAnimationFrame(raf);
      wrap.classList.remove('dr-cursor-on');
      document.documentElement.classList.remove('dr-cursor-active');
    };
  }, [fine, still, mounted]);

  const a = opt.corner;
  const arm = (side) => ({
    position: 'absolute',
    background: opt.ink,
    ...(side === 'h' ? { width: a, height: STROKE } : { width: STROKE, height: a }),
  });
  // Which edges each corner's arms sit on: [top?, left?]
  const corners = [[true, true], [true, false], [false, false], [false, true]];

  // Two fixed layers. The ink layer blends with "difference" at its root, so
  // white corners read dark on light parts of the page and light on dark ones.
  // (A blend set inside a fixed, z-indexed layer would only blend with that
  // layer's empty backdrop.) The signal layer draws the dot and readout as-is.
  const fade = still ? 'none' : 'opacity 0.15s ease-out';
  const layer = { position: 'fixed', inset: 0, zIndex: 9999, pointerEvents: 'none', opacity: 0, transition: fade };
  const overlay = fine && mounted && typeof document !== 'undefined'
    ? createPortal(
        <>
          <div ref={inkRef} aria-hidden="true" style={{ ...layer, mixBlendMode: 'difference' }}>
            {corners.map(([top, left], i) => (
              <div
                key={i}
                ref={(el) => { cornersRef.current[i] = el; }}
                style={{ position: 'absolute', left: 0, top: 0, width: a, height: a, willChange: 'transform' }}
              >
                <span style={{ ...arm('h'), left: 0, [top ? 'top' : 'bottom']: 0 }} />
                <span style={{ ...arm('v'), top: 0, [left ? 'left' : 'right']: 0 }} />
              </div>
            ))}
          </div>
          <div ref={frameRef} aria-hidden="true" style={layer}>
            <div
              ref={dotRef}
              style={{
                position: 'absolute', left: 0, top: 0, width: opt.dot, height: opt.dot,
                borderRadius: '50%', background: opt.signal, willChange: 'transform',
              }}
            />
            {opt.measure && (
              <div
                ref={labelRef}
                style={{
                  position: 'absolute', left: 0, top: 0, opacity: 0,
                  padding: '2px 6px', borderRadius: 3, background: opt.signal, color: '#FFFFFF',
                  font: '600 11px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace',
                  letterSpacing: '0.02em', whiteSpace: 'nowrap',
                  transition: still ? 'none' : 'opacity 0.12s ease-out',
                }}
              />
            )}
          </div>
        </>,
        document.body,
      )
    : null;

  return (
    <Tag ref={wrapRef} className={className} style={style}>
      {children}
      {overlay}
    </Tag>
  );
}
