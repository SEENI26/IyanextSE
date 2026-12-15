"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import type { ServiceIcon as Service } from "@/content/home";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import styles from "./preview.module.css";

const examples = {
  whatsapp: ["Shared inbox", "Can I change my delivery date?", "Assigned to delivery support", "Delivery moved to Friday"],
  crm: ["Sales pipeline", "New enquiry from a retailer", "AI summary ready for review", "Follow-up call scheduled"],
  billing: ["Order invoice", "Two items added to order", "Invoice sent to customer", "Payment received"],
  software: ["Stock management", "Stock falls below reorder level", "Manager approves restock", "Purchase order created"],
  automation: ["Booking assistant", "Customer requests a demo", "Calendar availability checked", "Confirmation sent"],
  growth: ["Search campaign", "Customer searches nearby", "Visits the service page", "Requests a quote"],
  qa: ["Checkout test", "Product added to cart", "Test payment accepted", "Receipt verified"],
  ui: ["Interface design", "Map the booking journey", "Try a clickable prototype", "Refine the booking form"],
};

export function ServicePreview({ id }: { id: Service }) {
  const [zoom, setZoom] = useState(false);
  const [step, setStep] = useState(0);
  if (id === "web") return (
    <div className={styles.browser}>
      <div className={styles.bar}>
        <span>GleeDesks AI · Product work</span>
        <button type="button" aria-label={zoom ? "Show full preview" : "Zoom into dashboard"} onClick={() => setZoom(!zoom)}>
          {zoom ? <ZoomOut size={19}/> : <ZoomIn size={19}/>}
        </button>
      </div>
      <div className={styles.screen}>
        <Image src="/portfolio/gleedesks.webp" width={960} height={600} alt="GleeDesks school dashboard and product website" sizes="(min-width:1024px) 40vw, 90vw" data-zoom={zoom}/>
      </div>
      <Link href="/projects/gleedesks-ai">Explore this project <ArrowUpRight size={17}/></Link>
    </div>
  );
  const [title,...steps] = examples[id];
  return (
    <div className={styles.flow}>
      <div className={styles.bar}><span>Example / {title}</span><ServiceIcon name={id} className="size-6"/></div>
      <div className={styles.track}>
        {steps.map((label,i) => (
          <button type="button" key={label} aria-pressed={step===i} onClick={() => setStep(i)}>
            <span>{step>i ? <Check size={16}/> : '0'+(i+1)}</span>{label}
          </button>
        ))}
      </div>
      <button type="button" className={styles.next} onClick={() => setStep((step+1)%steps.length)}>
        {step===2 ? "Replay example" : "Next step"} <ChevronRight size={16}/>
      </button>
    </div>
  );
}
