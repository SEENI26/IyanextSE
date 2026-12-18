import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { LogoMark } from "@/components/brand/Logo";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Experience } from "@/components/home/Experience";
import { FounderStory } from "@/components/about/FounderStory";
import { about } from "@/content/about";
import { services } from "@/content/home";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { organizationEntity, personEntity } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "About Seenivasan Iyappan, Founder",
  description:
    "Meet Seenivasan Iyappan, founder of IYANEXT, and learn how IYANEXT helps businesses plan, build and maintain websites, custom software and AI automation.",
  path: "/about",
});

/** I-Y-A-N-E-X spelled out: the brand meaning as a typographic element. */
function BrandMeaning() {
  const parts: [string, string][] = [
    ["I", "nnovating"],
    ["Y", "our"],
    ["A", "mbitions,"],
    ["NEX", "t."],
  ];
  return (
    <section aria-labelledby="meaning-title" className="relative overflow-hidden border-y border-line bg-ink-900/60 py-20 md:py-24">
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-25" />
      <div className="container-site relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          <h2 id="meaning-title" className="text-[0.95rem] font-semibold text-mist">
            What the name means
          </h2>
          <p className="mt-5 font-display text-[2.4rem] leading-[1.08] font-semibold tracking-[-0.03em] text-paper sm:text-[3.4rem] lg:text-[4.2rem]">
            {parts.map(([lead, rest], i) => (
              <span key={lead} className="inline-block pr-[0.28em]">
                <span className={i === 3 ? "text-gradient-brand" : "text-teal"}>{lead}</span>
                <span>{rest}</span>
              </span>
            ))}
          </p>
          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed">
            The goal behind every project: take what a business wants to achieve and build the next step towards it.
            That&rsquo;s also the order of the tagline: <span className="text-paper">build, automate, grow.</span>
          </p>
        </div>
        <LogoMark className="hidden h-40 w-40 opacity-90 lg:block" />
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${site.url}/about`,
          mainEntity: personEntity(),
          about: organizationEntity(),
        }}
      />

      <FounderStory />

      <BrandMeaning />

      <section aria-labelledby="approach-title" className="py-20 md:py-28">
        <div className="container-site">
          <h2 id="approach-title" className="text-[2.1rem] leading-tight font-semibold sm:text-[2.6rem]">
            Project principles
          </h2>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-panel border border-line bg-line sm:grid-cols-2">
            {about.approach.map((a) => (
              <li key={a.title} className="bg-ink-800 p-7 lg:p-9">
                <h3 className="text-[1.25rem] font-semibold">{a.title}</h3>
                <p className="mt-2.5 leading-relaxed">{a.body}</p>
              </li>
            ))}
          </ul>

          <h2 className="mt-20 text-[1.6rem] font-semibold">Capabilities</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/services#${s.id}`}
                  className="group flex items-center justify-between gap-4 rounded-card border border-line px-5 py-4 transition-colors hover:border-teal/50 hover:bg-ink-700/50"
                >
                  <span className="flex items-center gap-3 font-medium text-paper">
                    <ServiceIcon name={s.icon} className="h-5 w-5 text-teal" />
                    {s.title}
                  </span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 text-fog transition-transform group-hover:translate-x-1 group-hover:text-teal" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Experience />
    </>
  );
}
