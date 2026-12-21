import React, { useEffect, useRef } from 'react';

function toRgb(hex) {
  const h = String(hex).replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return Number.isNaN(n) ? [255, 255, 255] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * Pixel Trail cursor.
 *
 * Drop it inside any positioned element (position: relative). It covers that
 * element with a canvas and listens to the pointer on the element itself, so
 * the overlay never blocks clicks. Every grid cell the pointer crosses lights
 * up in the ink colour, cools through the signal colour and goes out. A faint
 * patch of the grid and one solid cell mark where the pointer is.
 *
 * Runs only with a fine pointer (mouse, trackpad, pen) and never when the
 * visitor has asked for reduced motion. No dependencies.
 */
export default function PixelTrail({
  cell = 8,          // grid cell size in px
  decay = 0.95,      // heat kept per frame at 60 fps; lower cools faster
  gap = 1,           // space between cells in px
  showGrid = true,   // draw the faint patch of grid around the pointer
  ink = '#FFFFFF',   // colour of a freshly lit cell and of the active cell
  signal = '#FF5A1F', // colour a cell cools through before it goes out
  radius = 5,        // size of the grid patch, in cells
  className,
  style,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas ? canvas.parentElement : null;
    const ctx = canvas ? canvas.getContext('2d') : null;
    if (!host || !ctx || typeof matchMedia !== 'function') return undefined;

    const fine = matchMedia('(pointer: fine)');
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const enabled = () => fine.matches && !calm.matches;

    const [ir, ig, ib] = toRgb(ink);
    const [sr, sg, sb] = toRgb(signal);
    const size = Math.max(1, cell - gap);
    const cells = new Map(); // "cx,cy" -> { cx, cy, heat }
    let frame = 0;
    let before = 0;   // timestamp of the previous frame
    let last = null;  // previous pointer position, to fill gaps on fast moves
    let at = null;    // cell under the pointer
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now) => {
      frame = 0;
      if (!width || !height) return;
      // Cool by time, not by frame count, so 60 Hz and 120 Hz screens match.
      const dt = before ? Math.min(now - before, 64) : 16.7;
      before = now;
      const keep = Math.pow(decay, dt / 16.7);
      ctx.clearRect(0, 0, width, height);

      if (at && showGrid) {
        for (let gy = -radius; gy <= radius; gy++) {
          for (let gx = -radius; gx <= radius; gx++) {
            const d = Math.hypot(gx, gy);
            if (d > radius) continue;
            ctx.fillStyle = `rgba(${ir},${ig},${ib},${(0.1 * (1 - d / (radius + 0.5))).toFixed(3)})`;
            ctx.fillRect((at.cx + gx) * cell, (at.cy + gy) * cell, size, size);
          }
        }
      }

      cells.forEach((c, key) => {
        c.heat *= keep;
        if (c.heat < 0.03) { cells.delete(key); return; }
        const mix = Math.min(1, (1 - c.heat) / 0.45);   // ink -> signal as it cools
        const alpha = Math.min(1, c.heat / 0.45);       // then fade out
        const r = Math.round(ir + (sr - ir) * mix);
        const g = Math.round(ig + (sg - ig) * mix);
        const b = Math.round(ib + (sb - ib) * mix);
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.fillRect(c.cx * cell, c.cy * cell, size, size);
      });

      if (at) {
        ctx.fillStyle = `rgb(${ir},${ig},${ib})`;
        ctx.fillRect(at.cx * cell, at.cy * cell, size, size);
      }
      if (cells.size) frame = requestAnimationFrame(draw);
    };

    const run = () => {
      if (frame) return;
      before = 0;
      frame = requestAnimationFrame(draw);
    };

    const stop = () => {
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      cells.clear();
      at = null;
      last = null;
      ctx.clearRect(0, 0, width, height);
    };

    const onMove = (e) => {
      if (!enabled() || e.pointerType === 'touch') return;
      const box = canvas.getBoundingClientRect();
      if (!box.width || !box.height) return;
      // Scale by the layout size so the trail stays aligned inside CSS transforms.
      const x = (e.clientX - box.left) * (canvas.clientWidth / box.width);
      const y = (e.clientY - box.top) * (canvas.clientHeight / box.height);
      const from = last || { x, y };
      const steps = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / (cell / 2)));
      for (let i = 1; i <= steps; i++) {
        const cx = Math.floor((from.x + ((x - from.x) * i) / steps) / cell);
        const cy = Math.floor((from.y + ((y - from.y) * i) / steps) / cell);
        cells.set(cx + ',' + cy, { cx, cy, heat: 1 });
      }
      last = { x, y };
      at = { cx: Math.floor(x / cell), cy: Math.floor(y / cell) };
      run();
    };

    const onLeave = () => {
      at = null;
      last = null;
      run();
    };

    const onPreference = () => { if (!enabled()) stop(); };

    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave);
    fine.addEventListener('change', onPreference);
    calm.addEventListener('change', onPreference);
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { resize(); run(); }) : null;
    if (observer) observer.observe(canvas);
    resize();

    return () => {
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      fine.removeEventListener('change', onPreference);
      calm.removeEventListener('change', onPreference);
      if (observer) observer.disconnect();
      stop();
    };
  }, [cell, decay, gap, showGrid, ink, signal, radius]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', ...style }}
    />
  );
}
