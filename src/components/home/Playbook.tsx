"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle, Receipt, Sparkles, Wallet } from "lucide-react";
import styles from "./Playbook.module.css";

type Product = {
  id: "crm" | "billing" | "accounting";
  chip: string;
  title: string;
  lede: string;
  features: string[];
  href: string;
  cta: string;
  accent: "teal" | "cream" | "coral";
};

const products: Product[] = [
  {
    id: "crm",
    chip: "Reference build",
    title: "WhatsApp CRM",
    lede: "A WhatsApp-first workspace where every enquiry becomes a lead, every lead has a next step, and every reply can be drafted by AI before it goes out.",
    features: ["Shared inbox", "Lead pipeline", "AI draft replies", "Follow-up reminders", "Campaign broadcasts"],
    href: "/services#crm",
    cta: "Explore the CRM build",
    accent: "teal",
  },
  {
    id: "billing",
    chip: "Reference build",
    title: "Smart Billing Software",
    lede: "GST-ready invoicing with barcode scanning, live stock, and a revenue view that updates the moment a payment clears.",
    features: ["GST invoicing", "Barcode scanning", "Payment tracking", "Stock & SKUs", "Revenue dashboard"],
    href: "/services#billing",
    cta: "Explore the billing build",
    accent: "cream",
  },
  {
    id: "accounting",
    chip: "Reference build",
    title: "Custom Accounting Software",
    lede: "A ledger that fits your business, not the other way around. Income and expenses, reconciliation, and reports shaped to the way you actually book.",
    features: ["Income & expense ledger", "Bank reconciliation", "Custom workflows", "P&L and cash flow reports", "Role-based access"],
    href: "/services#software",
    cta: "Explore the accounting build",
    accent: "coral",
  },
];

export function Playbook() {
  return (
    <section className={styles.playbook} aria-labelledby="playbook-title">
      <div className={styles.aurora} aria-hidden="true" />
      <div className={`container-site ${styles.wrap}`}>
        <Intro />
        <div className={styles.stack}>
          {products.map((p, idx) => (
            <Environment key={p.id} product={p} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <header ref={ref} className={styles.intro} data-visible={visible} id="playbook-title">
      <p className={styles.eyebrow}>Built by IYANEXT</p>
      <h2 className={styles.hero}>
        We build the software that<br /><em>moves business forward.</em>
      </h2>
      <p className={styles.lede}>
        A look at the products we design and ship for operators &mdash; intelligent digital workspaces that simplify operations, connect customers, and change how work actually gets done.
      </p>
    </header>
  );
}

function Environment({ product, index }: { product: Product; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = collageRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (ev: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = ((ev.clientX - r.left) / r.width - 0.5) * 2;
        const y = ((ev.clientY - r.top) / r.height - 0.5) * 2;
        el.style.setProperty("--tx", String(x));
        el.style.setProperty("--ty", String(y));
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      el.style.setProperty("--tx", "0");
      el.style.setProperty("--ty", "0");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <article
      ref={ref}
      className={styles.env}
      data-accent={product.accent}
      data-visible={visible}
      data-index={index}
    >
      <div className={styles.narrative}>
        <span className={styles.chip}>
          <span className={styles.chipDot} />
          {product.chip} &middot; 0{index + 1}
        </span>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.productLede}>{product.lede}</p>
        <ul className={styles.features}>
          {product.features.map((f) => (
            <li key={f}><Check size={14} aria-hidden="true" />{f}</li>
          ))}
        </ul>
        <Link href={product.href} className={styles.cta}>
          {product.cta} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div ref={collageRef} className={styles.collage} aria-hidden="true">
        {product.id === "crm" && <CrmCollage />}
        {product.id === "billing" && <BillingCollage />}
        {product.id === "accounting" && <AccountingCollage />}
      </div>
    </article>
  );
}

function CrmCollage() {
  return (
    <>
      <div className={`${styles.panel} ${styles.panelBack}`} data-depth="back">
        <header><MessageCircle size={14} />Inbox</header>
        <div className={styles.chatBubbleIn}>Quote for 2 teal headphones?</div>
        <div className={styles.chatBubbleOut}>Sure &mdash; sending a payment link.</div>
        <div className={styles.typingDots}><span /><span /><span /></div>
      </div>
      <div className={`${styles.panel} ${styles.panelMid}`} data-depth="mid">
        <header>Pipeline</header>
        <div className={styles.pipeRow}>
          <span className={styles.pipeCol}>New<b>12</b></span>
          <span className={`${styles.pipeCol} ${styles.pipeColOn}`}>Qualified<b>7</b></span>
          <span className={styles.pipeCol}>Won<b>4</b></span>
        </div>
      </div>
      <div className={`${styles.panel} ${styles.panelFront}`} data-depth="front">
        <header><Sparkles size={14} />AI draft</header>
        <p>Quote &#8377;5,000 &mdash; send link?</p>
        <div className={styles.miniActions}><span>Send</span><span className={styles.miniGhost}>Edit</span></div>
      </div>
    </>
  );
}

function BillingCollage() {
  return (
    <>
      <div className={`${styles.panel} ${styles.panelBack}`} data-depth="back">
        <header><Receipt size={14} />Invoice #0142</header>
        <div className={styles.invLine}><span>Teal headphones &times; 2</span><b>&#8377;5,000</b></div>
        <div className={styles.invLine}><span>GST 18%</span><b>&#8377;900</b></div>
        <div className={styles.invTotal}><span>Total</span><b>&#8377;5,900</b></div>
        <span className={styles.paidStamp}>PAID</span>
      </div>
      <div className={`${styles.panel} ${styles.panelMid}`} data-depth="mid">
        <header>Today</header>
        <div className={styles.bigNum}>&#8377;47,200</div>
        <div className={styles.spark}><span style={{ height: "40%" }} /><span style={{ height: "62%" }} /><span style={{ height: "55%" }} /><span style={{ height: "78%" }} /><span style={{ height: "92%" }} /><span style={{ height: "68%" }} /><span style={{ height: "100%" }} /></div>
      </div>
      <div className={`${styles.panel} ${styles.panelFront}`} data-depth="front">
        <header>Stock</header>
        <div className={styles.stockRow}><span>HP-T2</span><div className={styles.bar}><i style={{ width: "28%" }} /></div><b>14</b></div>
        <div className={styles.stockRow}><span>HP-B1</span><div className={styles.bar}><i style={{ width: "72%" }} /></div><b>58</b></div>
      </div>
    </>
  );
}

function AccountingCollage() {
  return (
    <>
      <div className={`${styles.panel} ${styles.panelBack}`} data-depth="back">
        <header><Wallet size={14} />Ledger &middot; Nov</header>
        <div className={styles.ledgerRow}><span>Sales</span><b className={styles.credit}>+&#8377;5,90,400</b></div>
        <div className={styles.ledgerRow}><span>Purchases</span><b className={styles.debit}>&minus;&#8377;2,14,800</b></div>
        <div className={styles.ledgerRow}><span>Rent</span><b className={styles.debit}>&minus;&#8377;45,000</b></div>
        <div className={styles.ledgerRow}><span>Net</span><b className={styles.credit}>+&#8377;3,30,600</b></div>
      </div>
      <div className={`${styles.panel} ${styles.panelMid}`} data-depth="mid">
        <header>Reconcile</header>
        <div className={styles.recRow}><span>Bank feed</span><i className={styles.recOk}>42 matched</i></div>
        <div className={styles.recRow}><span>Unmatched</span><i className={styles.recWarn}>3 pending</i></div>
      </div>
      <div className={`${styles.panel} ${styles.panelFront}`} data-depth="front">
        <header>P&amp;L trend</header>
        <div className={styles.bars2}><span style={{ height: "45%" }} /><span style={{ height: "60%" }} /><span style={{ height: "52%" }} /><span style={{ height: "74%" }} /><span style={{ height: "88%" }} /><span style={{ height: "80%" }} /></div>
      </div>
    </>
  );
}
