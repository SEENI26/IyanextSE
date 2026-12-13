"use client";

import { useEffect, useRef } from "react";

const { cos, sin, PI } = Math;
const tau = 2 * PI;

// The three lobes weave over and under one another. Project cross sections
// perpendicular to the tangent, then paint back to front like stacked glass fins.
function knot(t: number, pitch: number, yaw: number) {
  const x = 49 * (sin(t) + 2 * sin(2 * t));
  const y = 49 * (cos(t) - 2 * cos(2 * t));
  const z = -67 * sin(3 * t);
  const u = x * cos(yaw) - z * sin(yaw);
  const v = x * sin(yaw) + z * cos(yaw);
  const w = y * cos(pitch) - v * sin(pitch);
  return {
    x: u * 0.89 - w * 0.456,
    y: u * 0.456 + w * 0.89,
    z: y * sin(pitch) + v * cos(pitch),
  };
}

function render(ctx: CanvasRenderingContext2D, time: number, x: number, y: number) {
  const size = ctx.canvas.width;
  ctx.setTransform(size / 440, 0, 0, size / 440, size / 2, size / 2);
  ctx.clearRect(-220, -220, 440, 440);
  const pitch = 0.26 * cos(time * 0.55) + y;
  const yaw = 0.34 * sin(time * 0.4 + 0.5) + x;
  const fins = Array.from({ length: 310 }, (_, i) => {
    const t = tau * i / 310;
    const p = knot(t, pitch, yaw);
    const q = knot(t + 0.001, pitch, yaw);
    const dx = q.x - p.x, dy = q.y - p.y, dz = q.z - p.z;
    return { ...p, t, angle: Math.atan2(dy, dx), tilt: Math.abs(dz) / Math.hypot(dx, dy, dz) };
  });
  fins.sort((a, b) => a.z - b.z);
  for (const f of fins) {
    const radius = 46 + 6 * sin(f.t * 3 + time * 0.65);
    const hue = 196 + 26 * sin(f.t * 2 - time * 0.32) + 10 * cos(f.t);
    const light = f.z * 0.115;
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.angle);
    ctx.scale(0.105 + f.tilt * 0.9, 1);
    const g = ctx.createLinearGradient(0, -radius, 0, radius);
    const shine = 0.32 + 0.13 * sin(f.t * 4 + time * 0.6);
    g.addColorStop(0, `hsl(${hue} 95% 71%)`);
    g.addColorStop(0.09, `hsl(${hue} 98% ${44 + light}%)`);
    g.addColorStop(shine, `hsl(${hue - 9} 100% ${75 + light}%)`);
    g.addColorStop(0.56, `hsl(${hue} 100% ${43 + light}%)`);
    g.addColorStop(0.88, `hsl(${hue + 16} 98% ${25 + light}%)`);
    g.addColorStop(1, `hsl(${hue + 14} 95% 63%)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, tau);
    ctx.fill();
    ctx.strokeStyle = "rgba(225,255,255,.69)";
    ctx.lineWidth = 0.95;
    ctx.stroke();
    ctx.restore();
  }
}

export function HeroIllustration() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  useEffect(() => {
    const node = canvas.current;
    const ctx = node?.getContext("2d");
    if (!node || !ctx) return;
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, x = 0, y = 0, tx = 0, ty = 0;
    const draw = (now: number) => {
      if (now - last >= 32) {
        elapsed.current += Math.min(now - last, 50) / 1000;
        last = now;
        x += (tx - x) * 0.08;
        y += (ty - y) * 0.08;
        render(ctx, elapsed.current, x, y);
      }
      frame = requestAnimationFrame(draw);
    };
    let visible = false;
    const sync = () => {
      cancelAnimationFrame(frame);
      if (visible && !pref.matches) frame = requestAnimationFrame(draw);
    };
    pref.addEventListener("change", sync);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    visibility.observe(node);
    function move(e: PointerEvent) {
      const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
      tx = ((e.clientX - box.left) / box.width - 0.5) * 0.9;
      ty = ((e.clientY - box.top) / box.height - 0.5) * 0.9;
    }
    function reset() { tx = ty = 0; }
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", reset);
    render(ctx, elapsed.current, 0, 0);
    return () => {
      visibility.disconnect();
      cancelAnimationFrame(frame);
      pref.removeEventListener("change", sync);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", reset);
    };
  }, []);
  return (
    <div className="sculpture">
      <canvas ref={canvas} width={1100} height={1100} aria-hidden="true" />
    </div>
  );
}
