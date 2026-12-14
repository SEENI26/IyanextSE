"use client";

import { useEffect, useRef, useState } from "react";
import type { HyperframesPlayer } from "@hyperframes/player";
import { ArrowLeft, ArrowRight } from "lucide-react";

const steps = ["WhatsApp enquiry", "AI sorts the request", "CRM assigns the lead", "Quote approved", "Invoice sent", "Payment received"];

export function OrderDemo() {
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<HyperframesPlayer | null>(null);
  const control = useRef<(paused: boolean) => void>(() => {});
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const box = host.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let visible = false;
    let loading = false;
    let manual = reduced.matches;
    function sync() {
      const film = player.current;
      if (!film?.ready) return;
      if (visible && !manual && !document.hidden) film.play();
      else film.pause();
    }
    function preference() {
      manual = reduced.matches;
      setPaused(manual);
      sync();
    }
    async function load() {
      loading = true;
      await import("@hyperframes/player");
      if (disposed) return;
      const film = document.createElement("hyperframes-player") as HyperframesPlayer;
      player.current = film;
      film.style.cssText = "display:block;width:100%;height:100%;pointer-events:none";
      film.setAttribute("runtime-src", "/motion/vendor/hyperframe.runtime.iife.js");
      film.setAttribute("sandbox-origin", "");
      film.setAttribute("loop", "");
      film.setAttribute("muted", "");
      film.addEventListener("ready", () => {
        setReady(true);
        setPaused(manual);
        sync();
      });
      film.addEventListener("timeupdate", () => setStep(Math.min(5, Math.floor(film.currentTime / 3))));
      film.setAttribute("src", "/motion/order.html?v=2");
      box.replaceChildren(film);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !loading) void load().catch(() => { loading = false; });
      sync();
    });
    observer.observe(box);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", preference);
    control.current = (value) => {
      manual = value;
      setPaused(manual);
      sync();
    };
    return () => {
      disposed = true;
      observer.disconnect();
      reduced.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", sync);
      control.current = () => {};
      player.current?.pause();
      player.current = null;
      box.replaceChildren();
    };
  }, []);

  function move(delta: number) {
    control.current(true);
    player.current?.seek(((step + delta + steps.length) % steps.length) * 3 + 1);
  }
  return (
    <figure className="mt-8 max-w-lg">
      <div className="relative aspect-video overflow-hidden rounded-card bg-[#061d38] text-white">
        <div className="absolute inset-0 grid place-content-center text-center">
          <strong>From enquiry to payment</strong>
          <span className="mt-2 text-sm text-teal-100">WhatsApp → CRM → Billing</span>
        </div>
        <div ref={host} aria-hidden="true" inert className="absolute inset-0" />
      </div>
      <figcaption className="flex min-h-12 items-center justify-between gap-1 text-sm font-semibold text-paper">
        <span>Example order<span className="sr-only"> — {steps[step]}</span></span>
        {ready && <div className="flex items-center text-teal">
          <button className="grid size-11 cursor-pointer place-items-center" aria-label="Previous order step" onClick={() => move(-1)}><ArrowLeft size={17}/></button>
          <button className="h-11 min-w-16 cursor-pointer" onClick={() => control.current(!paused)}>{paused ? "Resume" : "Pause"}</button>
          <button className="grid size-11 cursor-pointer place-items-center" aria-label="Next order step" onClick={() => move(1)}><ArrowRight size={17}/></button>
        </div>}
      </figcaption>
    </figure>
  );
}
