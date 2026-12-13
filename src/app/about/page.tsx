import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { LogoMark } from "@/components/brand/Logo";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { TechStack } from "@/components/home/TechStack";
import { Experience } from "@/components/home/Experience";
import { about } from "@/content/about";
import { services } from "@/content/home";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: `${site.founder} is an independent developer and digital solutions specialist building websites, software and automation for businesses in India and worldwide.`,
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

function StoryBlock({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  if (paragraphs.length === 0) return null;
  return (
    <div>
      <h2 className="text-[1.6rem] font-semibold">{title}</h2>
      <div className="mt-4 space-y-4 text-[1.05rem] leading-relaxed">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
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
          mainEntity: { "@id": `${site.url}/#person` },
        }}
      />
      <PageHeader
        crumbs={[{ label: "About", href: "/about" }]}
        kicker="About me"
        title={
          <>
            A hands-on partner for your next <span className="text-teal">digital project.</span>
          </>
        }
      />

      <section aria-label="Introduction" className="py-16 md:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div className="space-y-12">
            <div className="space-y-5 text-[1.12rem] leading-relaxed">
              {about.intro.map((p, i) => (
                <p key={p} className={i === 0 ? "text-[1.25rem] text-paper" : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <StoryBlock title="Technical background" paragraphs={about.background} />
            <StoryBlock title="How IYANEX started" paragraphs={about.journey} />
          </div>

          <aside aria-label={`${site.founder} at a glance`} className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-panel border border-line bg-ink-700/60">
              <div className="relative aspect-[4/3] border-b border-line">
                {about.portrait ? (
                  <Image src={about.portrait} alt={`Portrait of ${site.founder}`} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" priority />
                ) : (
                  <div aria-hidden="true" className="flex h-full items-center justify-center bg-[linear-gradient(135deg,#123241,#0F2430)]">
                    <div className="absolute inset-0 bg-grid opacity-40" />
                    <LogoMark className="relative h-24 w-24" />
                  </div>
                )}
              </div>
              <dl className="divide-y divide-line">
                {[
                  ["Name", site.founder],
                  ["Role", site.title],
                  ["Practice", `${site.name}, independent`],
                  ["Works with", "Businesses in India and worldwide"],
                  ...(site.contact.location ? [["Based in", site.contact.location]] : []),
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 px-6 py-4 text-[0.95rem]">
                    <dt className="text-fog">{k}</dt>
                    <dd className="text-paper">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <BrandMeaning />

      <section aria-labelledby="approach-title" className="py-20 md:py-28">
        <div className="container-site">
          <h2 id="approach-title" className="text-[2.1rem] leading-tight font-semibold sm:text-[2.6rem]">
            How I work
          </h2>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-panel border border-line bg-line sm:grid-cols-2">
            {about.approach.map((a) => (
              <li key={a.title} className="bg-ink-800 p-7 lg:p-9">
                <h3 className="text-[1.25rem] font-semibold">{a.title}</h3>
                <p className="mt-2.5 leading-relaxed">{a.body}</p>
              </li>
            ))}
          </ul>

          <h2 className="mt-20 text-[1.6rem] font-semibold">What I work on</h2>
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

      <div className="border-t border-line">
        <TechStack />
      </div>
      <Experience />
      <CtaBand title="Let's talk about your project" />
    </>
  );
}
