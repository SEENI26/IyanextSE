import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/content/home";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="relative overflow-hidden border-y border-line bg-ink-900/60 py-20 md:py-28">
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="container-site relative">
        <Reveal>
          <SectionHeading
            id="process-title"
            kicker="Process"
            title="From idea to implementation."
            lede="Six steps, the same for a landing page or a full platform. You see progress at every one."
          />
        </Reveal>

        <ol className="relative mt-14 grid gap-0 lg:grid-cols-6 lg:gap-6">
          {/* connecting track: vertical on mobile, horizontal on desktop; teal fill draws in on desktop */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[1.375rem] w-px bg-line lg:top-[1.375rem] lg:right-[8%] lg:bottom-auto lg:left-[8%] lg:h-px lg:w-auto" />
          <Reveal
            as="span"
            variant="line"
            aria-hidden
            className="absolute top-[1.375rem] left-[8%] hidden h-px w-[84%] bg-gradient-to-r from-teal to-green lg:block"
          />
          {processSteps.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={0.15 + i * 0.18}
              className="relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:pb-0 lg:text-center"
            >
              <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-teal/60 bg-ink-800 font-display text-[0.95rem] font-semibold text-teal">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-2 lg:pt-6">
                <h3 className="text-[1.2rem] font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
