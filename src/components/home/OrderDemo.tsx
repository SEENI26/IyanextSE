"use client";

import { useEffect, useRef, useState } from "react";
import type { HyperframesPlayer } from "@hyperframes/player";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Sparkles, ReceiptText, Pause, RotateCw } from "lucide-react";
import styles from "./OrderDemo.module.css";

const steps = [
  { title: "WhatsApp", id: "whatsapp", link: "WhatsApp management", icon: MessageCircle, detail: "A customer asks for two pairs of headphones." },
  { title: "AI & CRM", id: "crm", link: "AI-powered CRM", icon: Sparkles, detail: "AI picks out the quantity and drafts a quote for your team to review." },
  { title: "Billing", id: "billing", link: "Custom billing software", icon: ReceiptText, detail: "Once the buyer pays, the invoice updates and a receipt goes out." },
];
const seconds = 5;

export function OrderDemo() {
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<HyperframesPlayer | null>(null);
  const control = useRef<(paused: boolean) => void>(() => {});
  const pending = useRef<number | null>(null);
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
        if (pending.current !== null) {
          manual = true;
          film.seek(pending.current * seconds + 1.4);
          pending.current = null;
        }
        setReady(true);
        setPaused(manual);
        sync();
      });
      film.addEventListener("timeupdate", () => setStep(Math.min(steps.length - 1, Math.floor(film.currentTime / seconds))));
      film.setAttribute("src", "/motion/order.html?v=3");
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

  function select(index: number) {
    control.current(true);
    setStep(index);
    if (player.current?.ready) player.current.seek(index * seconds + 1.4);
    else pending.current = index;
  }

  return (
    <figure className={styles.story}>
      <div className={`container-site ${styles.layout}`}>
        <div className={styles.copy}>
          <p className="kicker">Services in action</p>
          <h2>From first chat <em>to paid invoice.</em></h2>
          <div className={styles.steps} role="group" aria-label="Example order stages">
            {steps.map(({ title, icon: Icon }, i) => (
              <button type="button" key={title} aria-pressed={step === i} onClick={() => select(i)}>
                <Icon aria-hidden="true" size={18} />{title}
              </button>
            ))}
          </div>
          <p className={styles.detail}>{steps[step].detail}</p>
          <Link href={`/services#${steps[step].id}`} onPointerEnter={() => control.current(true)} className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline underline-offset-4" onFocus={() => control.current(true)}>
            {steps[step].link} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.art}>
          <div className={styles.fallback}>WhatsApp → CRM → Billing</div>
          <div ref={host} aria-hidden="true" inert className={styles.host} />
          {ready && <button type="button" className={styles.toggle} aria-label={paused ? "Resume example" : "Pause example"} onClick={() => control.current(!paused)}>
            {paused ? <RotateCw size={17} /> : <Pause size={17} />}
          </button>}
        </div>
      </div>
    </figure>
  );
}
