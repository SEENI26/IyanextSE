"use client";

import { useEffect, useRef, useState } from "react";
import type { HyperframesPlayer } from "@hyperframes/player";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { ServiceIcon as ServiceIconKey } from "@/content/home";
import styles from "./OrderDemo.module.css";

type Step = { title: string; id: ServiceIconKey; link: string; detail: string };

const steps: Step[] = [
  { title: "WhatsApp", id: "whatsapp", link: "WhatsApp management", detail: "A customer asks for two pairs of headphones." },
  { title: "AI & CRM", id: "crm", link: "AI-powered CRM", detail: "AI extracts the order details and drafts a quote for approval." },
  { title: "Billing", id: "billing", link: "Custom billing software", detail: "Payment updates the invoice and triggers a receipt for the customer." },
];
const seconds = 5;

export function OrderDemo() {
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<HyperframesPlayer | null>(null);
  const selected = useRef(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const box = host.current!;
    let disposed = false;
    async function load() {
      await import("@hyperframes/player");
      if (disposed) return;
      const film = document.createElement("hyperframes-player") as HyperframesPlayer;
      player.current = film;
      film.style.cssText = "display:block;width:100%;height:100%;pointer-events:none";
      film.setAttribute("runtime-src", "/motion/vendor/hyperframe.runtime.iife.js");
      film.setAttribute("sandbox-origin", "");
      film.setAttribute("muted", "");
      film.addEventListener("ready", () => {
        film.pause();
        film.seek(selected.current * seconds + 1.4);
      });
      film.setAttribute("src", "/motion/order.html?v=3");
      box.replaceChildren(film);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void load().catch(() => { if (!disposed) box.replaceChildren(); });
    });
    observer.observe(box);
    return () => {
      disposed = true;
      observer.disconnect();
      player.current?.pause();
      player.current = null;
      box.replaceChildren();
    };
  }, []);

  function select(index: number) {
    selected.current = index;
    setStep(index);
    if (player.current?.ready) player.current.seek(index * seconds + 1.4);

  }

  return (
    <figure className={styles.story}>
      <div className={`container-site ${styles.layout}`}>
        <div className={styles.copy}>
          <p className="kicker">Order management</p>
          <h2>From enquiry <em>to paid invoice.</em></h2>
          <div className={styles.steps} role="group" aria-label="Example order stages">
            {steps.map(({ title, id }, i) => (
              <button type="button" key={title} aria-pressed={step === i} onClick={() => select(i)}>
                <ServiceIcon name={id} className="h-[18px] w-[18px]" />
                {title}
              </button>
            ))}
          </div>
          <p aria-live="polite" key={step} className={styles.detail}>{steps[step].detail}</p>
          <Link href={`/services#${steps[step].id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline underline-offset-4">
            {steps[step].link} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.art}>
          <div className={styles.fallback}>WhatsApp → CRM → Billing</div>
          <div ref={host} aria-hidden="true" inert className={styles.host} />
        </div>
      </div>
    </figure>
  );
}
