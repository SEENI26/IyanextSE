import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { about } from "@/content/about";

export function AboutPreview() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden border-y border-line bg-ink-800 py-20 md:py-28">
      {/* soft brand light from the logo gradient */}
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(40%_60%_at_0%_0%,rgb(46_230_201/0.1),transparent_70%),radial-gradient(35%_55%_at_100%_100%,rgb(139_47_208/0.06),transparent_70%)]" />

      <div className="container-site relative grid gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-14">
        <Reveal>
          <p className="kicker">
            About IYANEXT
          </p>
          <h2 id="about-title" className="mt-4 text-[2.1rem] leading-[1.08] font-semibold sm:text-[2.6rem] lg:text-[2.9rem]">
            Which tasks should <span className="text-gradient-brand">stay human?</span>
          </h2>
          <p className="mt-6 max-w-lg text-[1.05rem] leading-relaxed">
            An AI agent can answer a delivery question in seconds. A refund outside your policy needs someone who can make a decision.
          </p>
          <p className="mt-4 max-w-lg text-[1.05rem] leading-relaxed">
            IYANEXT designs the handoff between the two. Your team gets the conversation, order details and reason for review in one place.
          </p>
          <ButtonLink href="/about" variant="outline" className="mt-8">
            About IYANEXT
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </ButtonLink>
        </Reveal>

        <div aria-hidden="true" className="hidden w-px bg-line lg:block" />

        <Reveal delay={0.1}>
          <h3 className="text-[0.95rem] font-semibold text-paper">Design principles</h3>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {about.approach.slice(0, 3).map((a) => (
              <div key={a.title} className="py-6">
                <dt className="font-display text-[1.15rem] font-semibold text-paper">{a.title}</dt>
                <dd className="mt-2 leading-relaxed">{a.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
