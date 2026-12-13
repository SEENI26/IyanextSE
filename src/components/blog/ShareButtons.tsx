"use client";

import { useState } from "react";
import { Check, Link2, MessageCircle } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/SocialIcons";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.19L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.42 4.73H5.6l11.07 14.47Z" />
    </svg>
  );
}

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, Icon: LinkedinIcon },
    { label: "Share on X", href: `https://x.com/intent/post?url=${u}&text=${t}`, Icon: XIcon },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, Icon: MessageCircle },
  ];
  const btn =
    "inline-flex h-10 w-10 items-center justify-center rounded-control border border-line text-mist transition-colors hover:border-teal/60 hover:text-teal";

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the visible URL bar is the fallback */
    }
  }

  return (
    <div>
      <p className="text-[0.85rem] font-medium text-paper">Share this article</p>
      <ul className="mt-3 flex gap-2">
        {links.map(({ label, href, Icon }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={btn}>
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={copy} aria-label={copied ? "Link copied" : "Copy link"} className={btn}>
            {copied ? <Check className="h-4 w-4 text-teal" /> : <Link2 className="h-4 w-4" />}
          </button>
        </li>
      </ul>
      <p aria-live="polite" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </p>
    </div>
  );
}
