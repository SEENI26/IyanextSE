"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, GraduationCap, Hammer, Lightbulb, Sparkles, TrendingUp } from "lucide-react";
import { site } from "@/content/site";
import styles from "./FounderStory.module.css";

const timeline = [
  { year: "2023", title: "Entered the software industry", body: "First role in building digital products: I learned how teams ship, how customers actually use what gets built, and where the gaps are." },
  { year: "2023 to 2024", title: "Quality Control Engineer", body: "Worked at Singapore Digital Name Card on software quality control, testing, and the day-to-day of product development." },
  { year: "2024", title: "A new beginning", body: "Faced setbacks that forced a hard reset. Instead of walking away, I started over: new skills, new direction, same conviction." },
  { year: "2024 to 2025", title: "Digital marketing &amp; business growth", body: "Learned how businesses grow online: branding, customer engagement, and the channels that actually move revenue." },
  { year: "Now", title: "AI research &amp; building IYANEXT", body: "Exploring AI, emerging technologies, and shipping customised software for real businesses through IYANEXT and GleeDesks." },
];

const products = [
  {
    name: "IYANEXT",
    tagline: "Customised digital products",
    body: "Websites, custom software, AI applications, and business automation built around what a specific operator actually needs.",
    href: "/services",
  },
  {
    name: "GleeDesks",
    tagline: "AI school management",
    body: "An AI-powered school management and learning platform &mdash; co-built with the team to simplify how schools run day to day.",
    href: "/projects/gleedesks",
  },
] as const;

const principles = [
  { icon: GraduationCap, title: "Learn continuously", body: "Every project teaches something; the next one starts sharper." },
  { icon: Lightbulb, title: "Think creatively", body: "Look at the problem twice before reaching for a solution." },
  { icon: Hammer, title: "Build practically", body: "Ship something small that works. Grow it from there." },
  { icon: TrendingUp, title: "Improve constantly", body: "Measure, listen, refine. The work is never “done.”" },
];

export function FounderStory() {
  return (
    <>
      <Intro />
      <Journey />
      <TurningPoint />
      <Building />
      <Philosophy />
      <FounderCTA />
    </>
  );
}

/* ---------- A. Intro ---------- */

function Intro() {
  return (
    <section className={styles.intro} aria-labelledby="founder-title">
      <div className={`container-site ${styles.introGrid}`}>
        <div className={styles.introCopy}>
          <Reveal>
            <p className={styles.eyebrow}>The person behind IYANEXT</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 id="founder-title" className={styles.introHeadline}>
              Every journey has a beginning.{" "}<br />
              <em>Mine is built on learning, rebuilding, and creating.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className={styles.introLede}>
              I&rsquo;m Seenivasan &mdash; a technology enthusiast and founder driven by curiosity, continuous learning, and the desire to solve real-world business problems through software.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className={styles.idCard}>
              <span className={styles.idName}>{site.founder}</span>
              <span className={styles.idRole}>Founder &middot; IYANEXT</span>
              <span className={styles.idRoleFaint}>AI Research Engineer</span>
            </div>
          </Reveal>
        </div>

        <Reveal className={styles.portraitWrap} delay={0.1}>
          <div className={styles.portraitFrame}>
            <Image
              src="/about/founder.webp"
              alt={`${site.founder}, founder of ${site.name}`}
              width={720}
              height={880}
              priority
              className={styles.portrait}
              sizes="(max-width: 768px) 80vw, 420px"
            />
            <div className={styles.portraitGlow} aria-hidden="true" />
            <div className={styles.portraitMark} aria-hidden="true">
              <span className={styles.livedot} />
              Chennai &middot; India
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- B. Journey ---------- */

function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = containerRef.current;
    if (!el) return;
    if (reduced) {
      const id = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const start = vh * 0.75;
        const end = vh * 0.25;
        const span = r.height + (start - end);
        const scrolled = start - r.top;
        setProgress(Math.min(1, Math.max(0, scrolled / span)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className={styles.journey} aria-labelledby="journey-title">
      <div className="container-site">
        <Reveal>
          <p className={styles.sectionEyebrow}>My story</p>
          <h2 id="journey-title" className={styles.sectionTitle}>A journey of <em>growth.</em></h2>
        </Reveal>
        <div ref={containerRef} className={styles.timeline}>
          <div className={styles.tlRail} aria-hidden="true">
            <div className={styles.tlFill} style={{ height: `${progress * 100}%` }} />
          </div>
          {timeline.map((m, i) => (
            <Reveal key={m.title} className={styles.tlRow} delay={i * 0.08}>
              <div className={styles.tlDot} aria-hidden="true" />
              <span className={styles.tlYear}>{m.year}</span>
              <div className={styles.tlBody}>
                <h3 className={styles.tlTitle} dangerouslySetInnerHTML={{ __html: m.title }} />
                <p className={styles.tlDesc} dangerouslySetInnerHTML={{ __html: m.body }} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- C. Turning Point ---------- */

function TurningPoint() {
  return (
    <section className={styles.turning} aria-labelledby="turning-title">
      <div className={`container-site ${styles.turningInner}`}>
        <Reveal>
          <span className={styles.quoteMark} aria-hidden="true">&ldquo;</span>
          <h2 id="turning-title" className={styles.turningHeadline}>
            Failure wasn&rsquo;t the end.<br />
            <em>It was a reason to begin again.</em>
          </h2>
          <p className={styles.turningBody}>
            Not every step went as planned. I faced setbacks, questioned my direction, and had to start again. Those experiences taught me to keep learning, adapt to change, and look at problems differently. Today, every one of them is a foundation for what I&rsquo;m building next.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- D. Building ---------- */

function Building() {
  return (
    <section className={styles.building} aria-labelledby="building-title">
      <div className="container-site">
        <Reveal>
          <p className={styles.sectionEyebrow}>What I&rsquo;m building</p>
          <h2 id="building-title" className={styles.sectionTitle}>Two products, <em>one approach.</em></h2>
        </Reveal>
        <div className={styles.buildGrid}>
          {products.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <Link href={p.href} className={styles.buildCard}>
                <div className={styles.buildHead}>
                  <Sparkles size={14} aria-hidden="true" />
                  <span>{p.tagline}</span>
                </div>
                <h3 className={styles.buildName}>{p.name}</h3>
                <p className={styles.buildBody} dangerouslySetInnerHTML={{ __html: p.body }} />
                <span className={styles.buildCta}>
                  Learn more <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className={styles.freelance}>
            I work closely with customers to understand their actual requirements and turn their ideas into practical, customised digital solutions.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- E. Philosophy ---------- */

function Philosophy() {
  return (
    <section className={styles.philosophy} aria-labelledby="philosophy-title">
      <div className="container-site">
        <Reveal>
          <p className={styles.sectionEyebrow}>Working philosophy</p>
          <h2 id="philosophy-title" className={styles.sectionTitle}>How I <em>work.</em></h2>
        </Reveal>
        <div className={styles.principleGrid}>
          {principles.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className={styles.principle}>
                  <span className={styles.principleIcon}><Icon size={20} aria-hidden="true" /></span>
                  <h3 className={styles.principleTitle}>{p.title}</h3>
                  <p className={styles.principleBody}>{p.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={0.4}>
          <p className={styles.philosophyClose}>
            I&rsquo;m not here just to build software. I&rsquo;m here to understand problems, explore possibilities, and create technology that makes a difference.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- F. CTA ---------- */

function FounderCTA() {
  return (
    <section className={styles.cta} aria-labelledby="founder-cta-title">
      <div className={`container-site ${styles.ctaInner}`}>
        <Reveal>
          <h2 id="founder-cta-title" className={styles.ctaHeadline}>
            Have an idea?<br />
            <em>Let&rsquo;s build something meaningful.</em>
          </h2>
          <p className={styles.ctaBody}>
            Whether you need a customised software solution, business automation, or an AI-powered application &mdash; let&rsquo;s discuss what we can create together.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/contact" className={styles.ctaPrimary}>
              Let&rsquo;s work together <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/projects" className={styles.ctaGhost}>
              Explore my projects <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Shared reveal ---------- */

function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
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
    <div ref={ref} className={`${styles.reveal} ${className ?? ""}`} data-visible={visible} style={{ transitionDelay: visible ? `${delay}s` : "0s" }}>
      {children}
    </div>
  );
}
