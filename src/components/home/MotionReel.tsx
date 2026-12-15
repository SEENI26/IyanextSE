"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./MotionReel.module.css";

const scenes = [
  { kicker: "Scene 01", headline: "A customer messages.", sub: "WhatsApp. 10:42 am." },
  { kicker: "Scene 02", headline: "AI reads. Drafts the reply.", sub: "Lead captured. Quote queued." },
  { kicker: "Scene 03", headline: "You get paid. Receipt sent.", sub: "Invoice #0142 cleared." },
];

export function MotionReel() {
  const [i, setI] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!paused.current) setI((n) => (n + 1) % scenes.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  const s = scenes[i];

  return (
    <section
      className={styles.reel}
      data-scene={i}
      onMouseEnter={() => { paused.current = true; }}
      onMouseLeave={() => { paused.current = false; }}
      aria-label="How IYANEXT automates an order"
    >
      <div className={`container-site ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Motion reel</p>
          <div className={styles.headlineStack} key={i} aria-live="polite">
            <span className={styles.kicker}>{s.kicker}</span>
            <h2 className={styles.headline}>
              {s.headline.split(" ").map((w, idx) => (
                <span key={idx} style={{ animationDelay: `${idx * 60}ms` }}>{w}&nbsp;</span>
              ))}
            </h2>
            <span className={styles.sub}>{s.sub}</span>
          </div>
          <div className={styles.dots} role="tablist" aria-label="Scene">
            {scenes.map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === i}
                aria-label={`Scene ${idx + 1}`}
                onClick={() => setI(idx)}
                className={idx === i ? styles.dotOn : styles.dot}
              />
            ))}
          </div>
          <p className={styles.payoff}>
            From DM to deposit.<br />
            <em>No typing in between.</em>
          </p>
        </div>

        <div className={styles.stage} aria-hidden="true">
          <div className={styles.glow} />

          {/* Scene 1 — WhatsApp */}
          <div className={`${styles.layer} ${styles.sceneWa}`}>
            <div className={styles.phoneMini}>
              <div className={styles.phoneTop}>WhatsApp</div>
              <div className={styles.phoneBody}>
                <div className={styles.bubble}>Quote for 2 pairs?</div>
                <div className={styles.timeline}><span /><span /><span /></div>
              </div>
            </div>
            <div className={styles.waPing} />
          </div>

          {/* Scene 2 — CRM */}
          <div className={`${styles.layer} ${styles.sceneCrm}`}>
            <div className={styles.crmCard}>
              <div className={styles.scan} />
              <div className={styles.crmRow}><span>Customer</span><strong>Ravi Kumar</strong></div>
              <div className={styles.crmRow}><span>Product</span><strong>Teal headphones</strong></div>
              <div className={styles.crmRow}><span>Qty</span><strong>2</strong></div>
              <div className={styles.crmRow}><span>Total</span><strong className={styles.rupee}>&#8377;5,000</strong></div>
            </div>
            <div className={styles.aiOrb}><span /><span /><span /></div>
          </div>

          {/* Scene 3 — Billing */}
          <div className={`${styles.layer} ${styles.sceneBill}`}>
            <div className={styles.invoice}>
              <div className={styles.invoiceTop}>Invoice #0142</div>
              <div className={styles.invoiceLine}>Teal headphones &times; 2 <b>&#8377;5,000</b></div>
              <div className={styles.invoiceLine}>Tax 18% <b>&#8377;900</b></div>
              <div className={styles.invoiceTotal}>Total <b>&#8377;5,900</b></div>
              <div className={styles.paidStamp}>PAID</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
