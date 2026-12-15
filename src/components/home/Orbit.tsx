"use client";

import { useEffect, useRef } from "react";

// A Canvas 2D take on Canvas UI's Particle Object for the flat eagle mark.
export function Orbit() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const logo = new Image();
    // Display 960×960 (set on the <canvas> element below); sample the logo at
    // 480×480 to cut the pixel buffer by 4× on low-end mobile. Coords are kept
    // in display units because the context is scaled below.
    const size = 960;
    const sampleSize = 480;
    const dots: {x:number;y:number;dx:number;dy:number;color:string}[] = [];
    let frame = 0, last = 0, visible = false;
    function draw(now: number) {
      if (!ctx) return;
      frame = 0;
      const decay = reduced.matches ? 0 : Math.exp(-Math.min(40, now - last) / 240);
      last = now;
      ctx.clearRect(0,0,size,size);
      let moving = false;
      for (const p of dots) {
        p.dx *= decay;
        p.dy *= decay;
        if (Math.abs(p.dx)+Math.abs(p.dy) > .25) moving = true;
        else p.dx = p.dy = 0;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x+p.dx,p.y+p.dy,3.05,0,Math.PI*2);
        ctx.fill();
      }
      if (moving) schedule();
    }
    function schedule() {
      if (visible && !frame && dots.length) frame = requestAnimationFrame(draw);
    }
    function scatter(event: PointerEvent) {
      if (reduced.matches) return;
      const scale = size / el.clientWidth;
      for (const p of dots) {
        const x = p.x - event.offsetX*scale;
        const y = p.y - event.offsetY*scale;
        const distance = Math.hypot(x,y);
        if (distance > 175) continue;
        const angle = Math.atan2(y,x) + Math.random() - .5;
        const push = (175-distance) * (.65 + Math.random());
        p.dx = Math.cos(angle)*push;
        p.dy = Math.sin(angle)*push;
      }
      schedule();
    }
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    view.observe(el);
    logo.onload = () => {
      const sample = document.createElement("canvas");
      sample.width = sample.height = sampleSize;
      const source = sample.getContext("2d");
      if (!source) return;
      source.drawImage(logo,0,0,sampleSize,sampleSize);
      const pixels = source.getImageData(0,0,sampleSize,sampleSize).data;
      // Scale sample coords back to display space so motion/pointer math
      // (which runs in display units) still works unchanged.
      const toDisplay = size / sampleSize;
      for (let y=0; y<sampleSize; y+=3) {
        for (let x=(y%6 ? 1 : 0); x<sampleSize; x+=3) {
          const i = (y*sampleSize+x)*4;
          if (pixels[i+3] < 100) continue;
          dots.push({
            x: x*toDisplay,
            y: y*toDisplay,
            dx:(Math.random()-.5)*760,
            dy:(Math.random()-.5)*760,
            color:`rgb(${pixels[i]} ${pixels[i+1]} ${pixels[i+2]})`,
          });
        }
      }
      if (dots.length) {
        el.style.backgroundImage = "none";
        schedule();
      }
    };
    logo.src = "/icon.svg";
    el.addEventListener("pointermove", scatter);
    el.addEventListener("pointerdown", scatter);
    reduced.addEventListener("change",schedule);
    return () => {
      logo.onload = null;
      view.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove",scatter);
      el.removeEventListener("pointerdown",scatter);
      reduced.removeEventListener("change",schedule);
    };
  }, []);
  return (
    <div className="orbit-art">
      <canvas ref={canvas} width={960} height={960} aria-hidden="true" />
    </div>
  );
}
