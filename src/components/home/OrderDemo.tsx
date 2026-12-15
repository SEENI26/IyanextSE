"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles, Inbox, Users, BarChart3, Target } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { ServiceIcon as ServiceIconKey } from "@/content/home";
import styles from "./OrderDemo.module.css";

type Step = { title: string; id: ServiceIconKey; link: string; detail: string };

const steps: Step[] = [
  { title: "WhatsApp", id: "whatsapp", link: "WhatsApp management", detail: "A customer asks for two pairs of headphones." },
  { title: "AI & CRM", id: "crm", link: "AI-powered CRM", detail: "AI extracts the order details and drafts a quote for approval." },
  { title: "Billing", id: "billing", link: "Custom billing software", detail: "Payment updates the invoice and triggers a receipt for the customer." },
];

export function OrderDemo() {
  const [step, setStep] = useState(0);

  return (
    <figure className={styles.story}>
      <div className={`container-site ${styles.layout}`}>
        <div className={styles.copy}>
          <p className="kicker">Order management</p>
          <h2>From enquiry <em>to paid invoice.</em></h2>
          <div className={styles.steps} role="group" aria-label="Example order stages">
            {steps.map(({ title, id }, i) => (
              <button type="button" key={title} aria-pressed={step === i} onClick={() => setStep(i)}>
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
        <div className={styles.art} aria-hidden="true">
          {step === 0 && <WhatsAppStage key="wa" />}
          {step === 1 && <CrmStage key="crm" />}
          {step === 2 && <BillingStage key="bill" />}
        </div>
      </div>
    </figure>
  );
}

function WhatsAppStage() {
  return (
    <div className={styles.phone} data-stage="wa">
      <div className={styles.phoneHeader}>
        <span className={styles.avatar}>RK</span>
        <div className={styles.contact}>
          <span className={styles.name}>Ravi Kumar</span>
          <span className={styles.status}>online</span>
        </div>
        <span className={styles.channel}>WhatsApp</span>
      </div>
      <div className={styles.stream}>
        <div className={styles.timestamp}>Today, 10:42</div>
        <div className={`${styles.bubble} ${styles.bubbleIn}`}>
          Hi, can I get a quote for <strong>2 pairs</strong> of teal headphones?
        </div>
        <div className={styles.typing} aria-label="Typing a reply">
          <span /><span /><span />
        </div>
      </div>
    </div>
  );
}

function CrmStage() {
  return (
    <div className={styles.crmShell}>
      <aside className={styles.crmRail}>
        <span className={styles.crmLogo}>IY</span>
        <button type="button" className={styles.crmRailItem} aria-label="Inbox"><Inbox size={16} /></button>
        <button type="button" className={`${styles.crmRailItem} ${styles.crmRailActive}`} aria-label="Leads"><Users size={16} /></button>
        <button type="button" className={styles.crmRailItem} aria-label="Pipeline"><Target size={16} /></button>
        <button type="button" className={styles.crmRailItem} aria-label="Reports"><BarChart3 size={16} /></button>
      </aside>

      <div className={styles.crmBody}>
        <div className={styles.crmTopbar}>
          <div className={styles.crmCrumbs}>
            Leads <span>/</span> <strong>Ravi Kumar</strong>
          </div>
          <span className={styles.crmLive}><span className={styles.livedot} /> AI live</span>
        </div>

        <div className={styles.crmLead}>
          <div className={styles.crmLeadAvatar}>RK</div>
          <div className={styles.crmLeadInfo}>
            <div className={styles.crmLeadName}>
              Ravi Kumar
              <span className={styles.crmBadge}>WhatsApp lead</span>
            </div>
            <div className={styles.crmLeadMeta}>+91 &bull;&bull;&bull;&bull;&bull; 4821 &middot; First-time buyer &middot; Chennai</div>
          </div>
          <div className={styles.crmScore} aria-label="Lead score 92">
            <span className={styles.crmScoreNum}>92</span>
            <span className={styles.crmScoreLabel}>Score</span>
          </div>
        </div>

        <ol className={styles.pipeline} aria-label="Deal stage">
          <li className={styles.pipeDone}>New</li>
          <li className={styles.pipeActive}>Qualified</li>
          <li>Quoted</li>
          <li>Won</li>
        </ol>

        <div className={styles.crmCards}>
          <div className={styles.crmDeal}>
            <span className={styles.crmCardLabel}>Deal</span>
            <div className={styles.crmDealLine}>
              <span className={styles.crmDealName}>Teal headphones &times; 2</span>
            </div>
            <div className={styles.crmDealValue}>&#8377;5,000</div>
            <div className={styles.crmDealMeta}>SKU HP-T2 &middot; In stock</div>
          </div>
          <div className={styles.crmSignals}>
            <span className={styles.crmCardLabel}>Signals</span>
            <ul>
              <li><span className={styles.sigDot} data-tone="go" /> High intent</li>
              <li><span className={styles.sigDot} data-tone="go" /> Quote requested</li>
              <li><span className={styles.sigDot} data-tone="warn" /> Needs follow-up</li>
            </ul>
          </div>
        </div>

        <div className={styles.aiReply}>
          <div className={styles.aiReplyHead}>
            <Sparkles size={13} aria-hidden="true" />
            AI suggested reply
            <span className={styles.aiPending}>Pending approval</span>
          </div>
          <p>Quote for 2 teal headphones is <strong>&#8377;5,000</strong>. Shall I send a payment link?</p>
          <div className={styles.aiActions}>
            <span className={styles.btnPrimary}>Send to WhatsApp</span>
            <span className={styles.btnGhost}>Edit</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function BillingStage() {
  return (
    <div className={styles.phone} data-stage="bill">
      <div className={styles.phoneHeader}>
        <span className={styles.avatar}>RK</span>
        <div className={styles.contact}>
          <span className={styles.name}>Ravi Kumar</span>
          <span className={styles.status}>WhatsApp &middot; receipt sent</span>
        </div>
        <span className={styles.channel}>Paid</span>
      </div>
      <div className={styles.stream}>
        <div className={styles.timestamp}>Today, 11:04</div>
        <div className={styles.invoice}>
          <div className={styles.invoiceTop}>
            <span className={styles.invoiceNo}>Invoice #0142</span>
            <span className={styles.invoicePaid}><Check size={12} aria-hidden="true" /> Paid</span>
          </div>
          <div className={styles.invoiceLine}>
            <span>Teal headphones &times; 2</span>
            <span>&#8377;5,000</span>
          </div>
          <div className={styles.invoiceLine}>
            <span>Tax 18%</span>
            <span>&#8377;900</span>
          </div>
          <div className={`${styles.invoiceLine} ${styles.invoiceTotal}`}>
            <span>Total</span>
            <span>&#8377;5,900</span>
          </div>
        </div>
        <div className={`${styles.bubble} ${styles.bubbleIn}`}>
          Payment done. Thanks!
        </div>
      </div>
    </div>
  );
}
