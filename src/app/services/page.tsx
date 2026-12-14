import { Check } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Process } from "@/components/home/Process";
import { serviceDetails, serviceFaqs } from "@/content/services";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "WhatsApp Business, AI CRM, Billing & Web Services",
  description:
    "Explore WhatsApp Business management, AI-powered CRM, custom billing software, digital marketing and web development services from IYANEXT.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...serviceDetails.map((s) => ({
              "@type": "Service",
              name: s.title,
              description: s.intro,
              provider: { "@type": "Organization", name: site.name, "@id": `${site.url}/#org` },
              areaServed: ["IN", "Worldwide"],
              url: `${site.url}/services#${s.id}`,
            })),
            {
              "@type": "FAQPage",
              mainEntity: serviceFaqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />
      <PageHeader
        crumbs={[{ label: "Services", href: "/services" }]}
        kicker="Services"
        title={
          <>
            Websites, marketing and <span className="text-teal">business software.</span>
          </>
        }
        lede="Connect your marketing campaigns to WhatsApp, track leads in a CRM and turn approved quotes into invoices. Choose individual services or build a connected system."
      >
        <nav aria-label="Jump to a service" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {serviceDetails.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-ink-800/60 px-4 py-2 text-[0.88rem] text-paper transition-colors hover:border-teal/60 hover:text-teal"
                >
                  <ServiceIcon name={s.id} className="h-4 w-4 text-teal" />
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <div className="container-site">
        {serviceDetails.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className={`grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <div className="lg:sticky lg:top-28 lg:self-start">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-card border border-line bg-ink-700 text-teal">
                <ServiceIcon name={s.id} className="h-7 w-7" />
              </span>
              <h2 id={`${s.id}-title`} className="mt-6 text-[2rem] leading-tight font-semibold sm:text-[2.3rem]">
                {s.title}
              </h2>
              <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed">{s.intro}</p>
              <ul aria-label={`Tools for ${s.title}`} className="mt-6 flex flex-wrap gap-2">
                {s.tools.map((t) => (
                  <li key={t} className="rounded-chip border border-line px-2.5 py-1 text-[0.8rem] text-mist">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-px overflow-hidden rounded-panel border border-line bg-line sm:grid-cols-[1.3fr_1fr]">
              <div className="bg-ink-800 p-7">
                <h3 className="text-[1.05rem] font-semibold">What&rsquo;s included</h3>
                <ul className="mt-5 space-y-3.5">
                  {s.includes.map((x) => (
                    <li key={x} className="flex gap-3 leading-relaxed">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-teal" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-ink-700/60 p-7">
                <h3 className="text-[1.05rem] font-semibold">A good fit for</h3>
                <ul className="mt-5 space-y-3.5">
                  {s.goodFor.map((x) => (
                    <li key={x} className="border-l-2 border-green/60 pl-3 leading-relaxed">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>

      <Process />

      <section aria-labelledby="faq-title" className="py-20 md:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-[22rem_1fr] lg:gap-16">
          <div>
            <p className="kicker">
              FAQ
            </p>
            <h2 id="faq-title" className="mt-4 text-[2.1rem] leading-tight font-semibold sm:text-[2.6rem]">
              Common questions
            </h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {serviceFaqs.map((f) => (
              <details key={f.q} className="group py-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[1.12rem] font-semibold text-paper">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="relative h-4 w-4 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-0.5 before:w-4 before:-translate-y-1/2 before:bg-teal after:absolute after:top-0 after:left-1/2 after:h-4 after:w-0.5 after:-translate-x-1/2 after:bg-teal after:transition-transform group-open:after:scale-y-0"
                  />
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
