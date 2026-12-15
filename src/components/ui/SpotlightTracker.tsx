"use client";

import { useEffect } from "react";

/**
 * One document-level listener feeds the pointer position to whichever
 * card or agent demo is under the cursor, as --mx / --my custom properties.
 * Mounted once in the root layout; renders nothing.
 */
export function SpotlightTracker() {
  useEffect(() => {
    const motion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!motion.matches) return;

    // Only attach the document listener once the page contains at least one
    // spotlight target. Pages like /privacy and /terms have none, so this
    // avoids listening to every pointermove on them.
    const selector = "[data-spotlight], [data-agent]";
    let frame = 0;
    let attached = false;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(selector);
      if (!card) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        card.style.setProperty("--dx", String(x / r.width - 0.5));
        card.style.setProperty("--dy", String(y / r.height - 0.5));
      });
    };
    const attach = () => {
      if (attached) return;
      attached = true;
      document.addEventListener("pointermove", onMove, { passive: true });
    };

    if (document.querySelector(selector)) {
      attach();
    } else {
      // Targets can be added later by client components; wait for one.
      const observer = new MutationObserver(() => {
        if (document.querySelector(selector)) {
          attach();
          observer.disconnect();
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
      return () => {
        observer.disconnect();
        if (attached) document.removeEventListener("pointermove", onMove);
        cancelAnimationFrame(frame);
      };
    }
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
