"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import { formatDate, getUpcomingPosts, getVisiblePosts, type PostWithMeta } from "@/lib/blog";
import styles from "./Insights.module.css";

export function Insights() {
  const visible = getVisiblePosts().slice(0, 3);
  const upcoming = visible.length === 0 ? getUpcomingPosts().slice(0, 3) : [];
  if (visible.length === 0 && upcoming.length === 0) return null;

  const items = (visible.length ? visible : upcoming) as PostWithMeta[];
  const isDraft = visible.length === 0;
  const [featured, ...rest] = items;

  return (
    <section id="insights" aria-labelledby="insights-title" className={styles.section}>
      <div className="container-site">
        <Reveal>
          <header className={styles.head}>
            <div className={styles.headCopy}>
              <p className={styles.eyebrow}>Knowledge &amp; insights</p>
              <h2 id="insights-title" className={styles.title}>
                Ideas that move <em>technology forward.</em>
              </h2>
              <p className={styles.lede}>
                Field notes on development, automation, and quality &mdash; written for operators making day-one decisions about the software they ship.
              </p>
            </div>
            <Link href="/blog" className={styles.cta}>
              Explore all articles <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </header>
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.featured}>
            <ArticleCard post={featured} featured draft={isDraft} />
          </Reveal>
          <aside className={styles.side}>
            {rest.map((p) => (
              <Reveal key={p.slug}>
                <ArticleCard post={p} draft={isDraft} />
              </Reveal>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}

function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`${styles.reveal} ${className ?? ""}`} data-visible={visible}>
      {children}
    </div>
  );
}

function ArticleCard({ post, featured = false, draft = false }: { post: PostWithMeta; featured?: boolean; draft?: boolean }) {
  const inner = (
    <>
      <div className={`${styles.artWrap} ${featured ? styles.featuredArt : styles.sideArt}`}>
        <ArtFor kind={post.art} featured={featured} />
      </div>
      <div className={`${styles.body} ${featured ? styles.featuredBody : ""}`}>
        <span className={styles.cat}>{post.categoryName}</span>
        <h3 className={featured ? styles.kicker : styles.sideKicker}>{post.title}</h3>
        <p className={featured ? styles.excerpt : styles.sideExcerpt}>{post.excerpt}</p>
        <div className={styles.meta}>
          {draft ? (
            <span className={styles.metaChip}>Coming soon</span>
          ) : post.publishedAt ? (
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          ) : <span />}
          <span className={styles.metaRead}>
            <Clock size={13} aria-hidden="true" /> {post.readingMinutes} min read
          </span>
        </div>
      </div>
      {!draft && (
        <span className={styles.arrow} aria-hidden="true">
          <ArrowUpRight size={16} />
        </span>
      )}
    </>
  );

  if (draft) {
    return <article className={`${styles.card} ${styles.cardDraft}`}>{inner}</article>;
  }
  return (
    <Link href={`/blog/${post.slug}`} className={styles.card}>
      {inner}
    </Link>
  );
}

function ArtFor({ kind, featured }: { kind: PostWithMeta["art"]; featured: boolean }) {
  const size = featured ? 140 : 88;
  if (kind === "web") return <WebArt size={size} />;
  if (kind === "automation") return <AutomationArt size={size} />;
  if (kind === "qa") return <QaArt size={size} />;
  if (kind === "growth") return <GrowthArt size={size} />;
  return <SoftwareArt size={size} />;
}

const stroke = "currentColor";

function WebArt({ size }: { size: number }) {
  return (
    <svg className={styles.artFloat} width={size} height={size * 0.75} viewBox="0 0 160 120" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="148" height="108" rx="10" stroke={stroke} strokeWidth="2" strokeOpacity=".6" />
      <line x1="6" y1="28" x2="154" y2="28" stroke={stroke} strokeWidth="2" strokeOpacity=".5" />
      <circle cx="18" cy="17" r="3" fill={stroke} opacity=".6" />
      <circle cx="30" cy="17" r="3" fill={stroke} opacity=".6" />
      <circle cx="42" cy="17" r="3" fill={stroke} opacity=".6" />
      <path d="M50 62 L62 50 L62 56 L54 64 L62 72 L62 78 Z" fill={stroke} />
      <path d="M110 62 L98 50 L98 56 L106 64 L98 72 L98 78 Z" fill={stroke} />
      <line x1="70" y1="82" x2="90" y2="48" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function AutomationArt({ size }: { size: number }) {
  return (
    <svg className={styles.artFloat} width={size} height={size} viewBox="0 0 160 160" fill="none" aria-hidden="true">
      <rect x="55" y="55" width="50" height="50" rx="8" stroke={stroke} strokeWidth="2" />
      <rect x="68" y="68" width="24" height="24" rx="3" fill={stroke} opacity=".3" />
      <g stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity=".7">
        <line x1="65" y1="48" x2="65" y2="30" /><line x1="80" y1="48" x2="80" y2="30" /><line x1="95" y1="48" x2="95" y2="30" />
        <line x1="65" y1="130" x2="65" y2="112" /><line x1="80" y1="130" x2="80" y2="112" /><line x1="95" y1="130" x2="95" y2="112" />
        <line x1="48" y1="65" x2="30" y2="65" /><line x1="48" y1="80" x2="30" y2="80" /><line x1="48" y1="95" x2="30" y2="95" />
        <line x1="112" y1="65" x2="130" y2="65" /><line x1="112" y1="80" x2="130" y2="80" /><line x1="112" y1="95" x2="130" y2="95" />
      </g>
      <circle cx="30" cy="80" r="4" fill={stroke} />
      <circle cx="130" cy="65" r="4" fill={stroke} />
      <circle cx="80" cy="30" r="4" fill={stroke} />
      <circle cx="65" cy="130" r="4" fill={stroke} />
      <circle cx="95" cy="130" r="4" fill={stroke} />
    </svg>
  );
}

function QaArt({ size }: { size: number }) {
  return (
    <svg className={styles.artFloat} width={size * 0.85} height={size} viewBox="0 0 140 160" fill="none" aria-hidden="true">
      <path d="M70 10 L120 32 V78 C120 108 100 134 70 148 C40 134 20 108 20 78 V32 L70 10 Z" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" opacity=".85" />
      <path d="M48 78 L64 94 L94 60" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <g stroke={stroke} strokeWidth="1.8" strokeLinecap="round" opacity=".45">
        <line x1="35" y1="115" x2="52" y2="115" />
        <line x1="88" y1="115" x2="105" y2="115" />
      </g>
    </svg>
  );
}

function GrowthArt({ size }: { size: number }) {
  return (
    <svg className={styles.artFloat} width={size} height={size * 0.75} viewBox="0 0 160 120" fill="none" aria-hidden="true">
      <g fill={stroke}>
        <rect x="24" y="78" width="16" height="30" rx="2" opacity=".5" />
        <rect x="52" y="60" width="16" height="48" rx="2" opacity=".65" />
        <rect x="80" y="40" width="16" height="68" rx="2" opacity=".8" />
        <rect x="108" y="20" width="16" height="88" rx="2" />
      </g>
      <path d="M22 70 L50 50 L78 30 L116 12" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" opacity=".7" fill="none" />
      <circle cx="116" cy="12" r="4" fill={stroke} />
    </svg>
  );
}

function SoftwareArt({ size }: { size: number }) {
  return (
    <svg className={styles.artFloat} width={size} height={size} viewBox="0 0 160 160" fill="none" aria-hidden="true">
      <circle cx="80" cy="80" r="56" stroke={stroke} strokeWidth="2" opacity=".5" />
      <circle cx="80" cy="80" r="36" stroke={stroke} strokeWidth="2" opacity=".7" />
      <circle cx="80" cy="80" r="16" fill={stroke} opacity=".3" />
      <circle cx="80" cy="24" r="5" fill={stroke} />
      <circle cx="80" cy="136" r="5" fill={stroke} />
      <circle cx="24" cy="80" r="5" fill={stroke} />
      <circle cx="136" cy="80" r="5" fill={stroke} />
    </svg>
  );
}
