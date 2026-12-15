"use client";

import { useState } from "react";
import { ArrowUpRight, CalendarDays, Headphones, TrendingUp } from "lucide-react";
import styles from "./Agent.module.css";

const examples = [
  { label: "Support", icon: Headphones, ask: "Where’s my order?", reply: "It’s out for delivery today.", brief: "I’d like a customer support agent that answers order and delivery questions." },
  { label: "Sales", icon: TrendingUp, ask: "Which plan fits my team?", reply: "How many people need access?", brief: "I’d like a sales agent that helps customers compare plans and qualifies leads." },
  { label: "Bookings", icon: CalendarDays, ask: "Can I book a demo?", reply: "Would Tuesday at 10 am work?", brief: "I’d like a booking agent that checks availability and schedules demos." },
];

function Assistant() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.orbit} />
      <div className={styles.bot}>
        <div className={styles.body}><span>✦</span></div>
        <div className={styles.head}>
          <div className={styles.antenna} />
          <div className={styles.face}>
            <div className={styles.eyes} />
            <div className={styles.smile} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroIllustration() {
  const [selected, select] = useState(0);
  const example = examples[selected];
  return (
    <section data-agent className={styles.agent} aria-labelledby="agent-title">
      <h2 id="agent-title">Build an AI agent<br /><em>for your business.</em></h2>
      <div className={styles.scene}>
        <Assistant />
        <div aria-live="polite" aria-atomic="true">
          <div key={example.label}>
            <p className={styles.question}><span className="sr-only">Example customer question. </span>{example.ask}</p>
            <p className={styles.reply}><span className="sr-only">Example agent reply. </span>{example.reply}</p>
          </div>
        </div>
      </div>
      <div className={styles.options} role="group" aria-label="Preview an AI agent">
        {examples.map(({ label, icon: Icon }, i) => (
          <button type="button" key={label} aria-pressed={selected === i} onClick={() => select(i)}>
            <Icon size={16} aria-hidden="true" />{label}
          </button>
        ))}
      </div>
      <a className={styles.link} href="#contact" onClick={() => {
        window.dispatchEvent(new CustomEvent("agent-enquiry", { detail: example.brief }));
      }}>Discuss this agent <ArrowUpRight size={17} aria-hidden="true" /></a>
    </section>
  );
}
