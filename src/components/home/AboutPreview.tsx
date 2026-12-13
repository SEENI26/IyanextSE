import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";
import { about } from "@/content/about";

export function AboutPreview() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden border-y border-line bg-ink-700/40 py-20 md:py-28">
      {/* angled brand planes, echoing the logo strokes */}
      <div aria-hidden="true" className="absolute -top-10 -left-24 h-72 w-40 skew-x-[-28deg] bg-gradient-to-b from-teal/30 to-transparent" />
      <div aria-hidden="true" className="absolute -top-10 -left-4 h-56 w-10 skew-x-[-28deg] bg-gradient-to-b from-green/25 to-transparent" />

      <div className="container-site relative grid gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-14">
        <Reveal>
          <p className="kicker">
            About me
          </p>
          <h2 id="about-title" className="mt-4 text-[2.1rem] leading-[1.08] font-semibold sm:text-[2.6rem] lg:text-[2.9rem]">
            A hands-on partner for your next <span className="text-teal">digital project.</span>
          </h2>
          <p className="mt-6 max-w-lg text-[1.05rem] leading-relaxed">
            I&rsquo;m {site.founder}, an independent developer and digital solutions specialist focused on building
            practical, reliable and growth-oriented digital products for businesses in India and worldwide.
          </p>
          <p className="mt-4 max-w-lg text-[1.05rem] leading-relaxed">
            IYANEX is my independent practice. The name stands for <em className="text-paper not-italic">{site.meaning}</em>{" "}
            and the work spans websites, custom software, AI automation, digital marketing and test automation.
          </p>
          <ButtonLink href="/about" variant="outline" className="mt-8">
            Know more about me
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </ButtonLink>
        </Reveal>

        <div aria-hidden="true" className="hidden w-px bg-line lg:block" />

        <Reveal delay={0.1}>
          <h3 className="text-[0.95rem] font-semibold text-paper">How I work</h3>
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
