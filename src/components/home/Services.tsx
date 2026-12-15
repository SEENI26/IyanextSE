import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { OrderDemo } from "./OrderDemo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { services } from "@/content/home";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-linear-to-br from-white via-white to-[#edf9fc] pb-16 md:pb-24">
      <OrderDemo />
      <div className="container-site grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="self-start min-w-0">
          <p className="kicker">All services</p>
          <h2 id="services-title" className="mt-5 text-[clamp(2.4rem,4vw,4rem)] leading-[1.05] font-semibold tracking-[-.055em]">
            Technology for <em className="block not-italic font-bold text-teal">your operations.</em>
          </h2>
          <p className="mt-5 max-w-sm text-[1.05rem] leading-relaxed">Choose a service to review scope and examples. Try the assistant below for support, sales and booking scenarios.</p>
          <Link href="/services" className="mt-7 inline-flex items-center gap-2 border-b border-teal pb-1 font-semibold text-teal hover:text-paper">
            Compare all services <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <HeroIllustration />
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {services.map((s) => (
            <Reveal as="li" key={s.id}>
              <Link href={`/services#${s.id}`} className="group grid grid-cols-[auto_1fr_auto] items-start gap-3 py-6 sm:gap-6 sm:py-7">
                <span className="grid size-10 place-items-center rounded-full bg-teal/10 text-teal transition-colors group-hover:bg-teal group-hover:text-white sm:size-13">
                  <ServiceIcon name={s.icon} className="size-5 sm:size-6" />
                </span>
                <div>
                  <h3 className="text-lg leading-tight font-semibold tracking-tight transition-colors group-hover:text-teal sm:text-2xl">{s.title}</h3>
                  <p className="mt-2 max-w-lg text-[.94rem] leading-relaxed">{s.description}</p>
                </div>
                <ArrowUpRight aria-hidden="true" className="mt-1 size-5 text-teal motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
