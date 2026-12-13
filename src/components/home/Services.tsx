import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { services } from "@/content/home";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-20 md:py-28">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="services-title"
            kicker="Services"
            title="What I can help you build"
            lede="Six areas of work, often combined in one project: a website that captures enquiries, an automation that answers them, and tests that keep it all working."
          />
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 0.08} className="h-full">
            <div data-spotlight className="group relative h-full overflow-hidden rounded-card border border-line bg-ink-700/60 transition-[border-color,translate] duration-400 ease-brand hover:-translate-y-1 hover:border-teal/40">
              {/* teal edge grows on hover */}
              <span aria-hidden="true" className="absolute top-0 left-0 h-0.5 w-0 bg-teal transition-[width] duration-400 ease-brand group-hover:w-full" />
              <div className="flex h-full flex-col p-7 lg:p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-control border border-teal/25 bg-teal/10 text-teal transition-[border-color,transform,translate] duration-200 group-hover:-translate-y-0.5 group-hover:border-teal/50">
                  <ServiceIcon name={s.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-[1.3rem] font-semibold">{s.title}</h3>
                <p className="mt-2.5 leading-relaxed">{s.description}</p>
                <p className="mt-4 text-[0.85rem] text-fog">{s.examples.join(" / ")}</p>
                <Link
                  href={`/services#${s.id}`}
                  className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.85rem] font-medium text-teal after:absolute after:inset-0 hover:text-paper"
                >
                  Learn more<span className="sr-only"> about {s.title}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
