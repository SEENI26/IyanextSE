import React, { useEffect, useRef } from 'react';

// Character ramps, ordered from light to dense. Pass a name, or any string of your own.
const SETS = {
  code: ' .:-=+<>/\\(){}[]*#%$&@',
  ascii: ' .,:;i1tfLCG08@',
  binary: ' 0101',
  dots: ' .·:•●',
};

function toRgb(hex) {
  const h = String(hex).replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return Number.isNaN(n) ? [255, 255, 255] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * Text Heat cursor.
 *
 * Drop it inside any positioned element (position: relative). It covers that
 * element with a canvas holding a monospaced character grid and listens to the
 * pointer on the element itself, so the overlay never blocks clicks. The
 * pointer writes heat into the grid: cells right under it burn in the signal
 * colour, warm cells show denser characters, and everything cools back to
 * blank. With `coordinates` on, a small readout follows the pointer with its x / y position.
 *
 * Runs only with a fine pointer (mouse, trackpad, pen) and never when the
 * visitor has asked for reduced motion. No dependencies.
 */
export default function TextHeat({
  cell = 12,              // grid cell size in px
  reach = 110,            // how far from the pointer heat is written, in px
  life = 1.4,             // seconds for a fully hot cell to cool to blank
  intensity = 1,          // multiplies the heat written and the brightness
  characters = 'code',    // 'code' | 'ascii' | 'binary' | 'dots', or your own ramp from light to dense
  coordinates = false,    // show the x / y readout beside the pointer
  from = '#FFFFFF',       // character colour at the start of the gradient
  to = '#737373',         // character colour at the end of the gradient
  angle = 90,             // gradient direction in CSS degrees (90 = left to right)
  signal = '#FF5A1F',     // colour of the cells burning under the pointer
  className,
  style,
}) {
  const ref = useRef(null);
  const readoutRef = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas ? canvas.parentElement : null;
    const readout = readoutRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;
    if (!host || !ctx || typeof matchMedia !== 'function') return undefined;

    const fine = matchMedia('(pointer: fine)');
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const enabled = () => fine.matches && !calm.matches;

    const ramp = SETS[characters] || String(characters || SETS.code);
    const [fr, fg, fb] = toRgb(from);
    const [tr, tg, tb] = toRgb(to);
    const [sr, sg, sb] = toRgb(signal);
    const rad = (angle * Math.PI) / 180;
    const dirX = Math.sin(rad);
    const dirY = -Math.cos(rad);
    const BURN_LIFE = 0.35;                 // seconds the signal colour lingers
    const core = cell * 1.6;                // radius that counts as "under the pointer"

    let cols = 0;
    let rows = 0;
    let heat = new Float32Array(0);
    let burn = new Float32Array(0);
    let width = 0;
    let height = 0;
    let frame = 0;
    let before = 0;
    let pointer = null; // { x, y } in host pixels, or null when outside

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      heat = new Float32Array(cols * rows);
      burn = new Float32Array(cols * rows);
    };

    // Stamp heat into every cell within reach of the pointer.
    const write = () => {
      if (!pointer) return;
      const span = Math.ceil(reach / cell);
      const pc = Math.floor(pointer.x / cell);
      const pr = Math.floor(pointer.y / cell);
      for (let r = Math.max(0, pr - span); r <= Math.min(rows - 1, pr + span); r++) {
        for (let c = Math.max(0, pc - span); c <= Math.min(cols - 1, pc + span); c++) {
          const d = Math.hypot((c + 0.5) * cell - pointer.x, (r + 0.5) * cell - pointer.y);
          if (d > reach) continue;
          const i = r * cols + c;
          const h = Math.min(1, Math.pow(1 - d / reach, 1.6) * intensity);
          if (h > heat[i]) heat[i] = h;
          if (d <= core) burn[i] = 1;
        }
      }
    };

    const draw = (now) => {
      frame = 0;
      if (!width || !height) return;
      const dt = before ? Math.min((now - before) / 1000, 0.064) : 0.0167;
      before = now;
      write();
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${Math.round(cell * 0.92)}px ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const tick = Math.floor(now / 90); // characters reshuffle a little, about 11 times a second
      const cool = dt / life;
      const fade = dt / BURN_LIFE;
      const length = Math.abs(width * dirX) + Math.abs(height * dirY) || 1;
      let alive = false;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          let h = heat[i];
          if (h <= 0) continue;
          h -= cool;
          if (h <= 0) { heat[i] = 0; burn[i] = 0; continue; }
          heat[i] = h;
          const b = burn[i] > 0 ? (burn[i] = Math.max(0, burn[i] - fade)) : 0;
          alive = true;

          const jitter = ((((c * 73856093) ^ (r * 19349663) ^ (tick * 83492791)) >>> 0) % 1000) / 1000;
          const index = Math.min(ramp.length - 1, Math.max(0, Math.floor(h * (ramp.length - 1) + jitter * 0.9)));
          const ch = ramp[index];
          if (ch === ' ') continue;

          const x = (c + 0.5) * cell;
          const y = (r + 0.5) * cell;
          // Position along the gradient, 0 to 1.
          const t = Math.min(1, Math.max(0, ((x - width / 2) * dirX + (y - height / 2) * dirY) / length + 0.5));
          const red = fr + (tr - fr) * t;
          const green = fg + (tg - fg) * t;
          const blue = fb + (tb - fb) * t;
          const alpha = Math.min(1, (0.2 + h * 0.95) * Math.min(1.4, intensity));
          ctx.fillStyle = `rgba(${Math.round(red + (sr - red) * b)},${Math.round(green + (sg - green) * b)},${Math.round(blue + (sb - blue) * b)},${alpha.toFixed(3)})`;
          ctx.fillText(ch, x, y);
        }
      }

      // The readout is a separate element so it can sit above the host's own content.
      if (readout) {
        if (pointer && coordinates) {
          const label = `X ${String(Math.round(pointer.x)).padStart(4, '0')}  Y ${String(Math.round(pointer.y)).padStart(4, '0')}`;
          if (readout.textContent !== label) readout.textContent = label;
          const w = readout.offsetWidth || 110;
          const lx = pointer.x + 16 + w > width ? pointer.x - 16 - w : pointer.x + 16;
          const ly = pointer.y + 38 > height ? pointer.y - 34 : pointer.y + 16;
          readout.style.transform = `translate(${Math.round(lx)}px, ${Math.round(ly)}px)`;
          readout.style.opacity = '1';
        } else {
          readout.style.opacity = '0';
        }
      }

      if (alive || pointer) frame = requestAnimationFrame(draw);
    };

    const run = () => {
      if (frame) return;
      before = 0;
      frame = requestAnimationFrame(draw);
    };

    const stop = () => {
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      pointer = null;
      heat.fill(0);
      burn.fill(0);
      ctx.clearRect(0, 0, width, height);
      if (readout) readout.style.opacity = '0';
    };

    const onMove = (e) => {
      if (!enabled() || e.pointerType === 'touch') return;
      const box = canvas.getBoundingClientRect();
      if (!box.width || !box.height) return;
      // Scale by the layout size so the grid stays aligned inside CSS transforms.
      pointer = {
        x: (e.clientX - box.left) * (canvas.clientWidth / box.width),
        y: (e.clientY - box.top) * (canvas.clientHeight / box.height),
      };
      run();
    };

    const onLeave = () => {
      pointer = null;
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
  }, [cell, reach, life, intensity, characters, coordinates, from, to, angle, signal]);

  return (
    <>
      <canvas
        ref={ref}
        aria-hidden="true"
        className={className}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', ...style }}
      />
      {coordinates ? (
      <span
        ref={readoutRef}
        aria-hidden="true"
        style={{ position: 'absolute', left: 0, top: 0, zIndex: 2, padding: '3px 6px', background: signal, color: '#FFFFFF', font: '600 11px/12px ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace', whiteSpace: 'pre', pointerEvents: 'none', opacity: 0, willChange: 'transform' }}
      />
      ) : null}
    </>
  );
}
