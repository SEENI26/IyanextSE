import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { techStack } from "@/content/home";

export function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="py-20 md:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="stack-title"
            kicker="Stack"
            title="Tools & technologies"
            lede="What I use day to day. The right tool depends on your project, your budget and who maintains it afterwards."
          />
        </Reveal>

        <dl className="divide-y divide-line border-y border-line">
          {techStack.map((g) => (
            <div key={g.group} className="grid gap-4 py-7 sm:grid-cols-[13rem_1fr] sm:gap-8">
              <dt>
                <span className="block font-display text-[1.15rem] font-semibold text-paper">{g.group}</span>
                <span className="mt-1 block text-[0.88rem] text-fog">{g.note}</span>
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li
                      key={t}
                      className="rounded-chip border border-line bg-ink-700/60 px-3 py-1.5 text-[0.9rem] text-paper transition-colors hover:border-teal/60"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
