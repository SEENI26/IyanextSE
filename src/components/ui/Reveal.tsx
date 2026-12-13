"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Progressive-enhancement reveal.
 *
 * Server HTML is fully visible. A tiny inline script in <head> adds `.js` to
 * <html>; only then does CSS hide [data-reveal] elements until this observer
 * marks them `.is-in`. If JS fails or is slow, content is simply shown.
 * Reduced-motion users get no transform/opacity transition (see globals.css).
 *
 * Used on section headings and the process timeline only, so motion stays a
 * signal rather than noise.
 */
type Props = {
  children?: ReactNode;
  delay?: number; // seconds
  className?: string;
  as?: "div" | "li" | "span";
  variant?: "rise" | "line";
  "aria-hidden"?: boolean;
};

export function Reveal({ children, delay = 0, className, as: Tag = "div", variant = "rise", ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    (window as Window & { __iyRevealReady?: boolean }).__iyRevealReady = true;
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      data-reveal={variant}
      className={className}
      style={{ "--reveal-delay": `${delay}s` } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
}
