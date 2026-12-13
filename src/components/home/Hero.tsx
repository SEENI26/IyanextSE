import { Fragment, type CSSProperties } from "react";
import { ArrowRight, ChevronRight, Play } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { ServiceStrip } from "@/components/home/ServiceStrip";
import { site } from "@/content/site";

/** The headline, word by word; `true` marks the teal accent phrase. */
const HEADLINE: [string, boolean][] = [
  ["I", false],
  ["build", false],
  ["digital", true],
  ["experiences", true],
  ["that", false],
  ["move", false],
  ["businesses", false],
  ["forward.", false],
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* background: grid fading out + a single teal light from the left edge */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_60%_30%,black,transparent)] opacity-60" />
      <div aria-hidden="true" className="aurora" />

      <div className="container-site grid items-center gap-10 pt-10 pb-12 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-6 lg:pt-20">
        <div className="relative z-10">
          <p className="hero-in inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pr-4 pl-3 text-[0.8rem] font-medium text-paper backdrop-blur-sm sm:text-[0.875rem]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-green opacity-60 motion-safe:animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-green" />
            </span>
            {site.title}
          </p>

          <h1
            id="hero-title"
            className="mt-7 text-[2.4rem] leading-[1.06] font-semibold tracking-[-0.04em] sm:text-[3.1rem] lg:text-[3.5rem] xl:text-[3.9rem]"
          >
            {HEADLINE.map(([word, accent], i) => (
              <Fragment key={i}>
                <span className="word-mask">
                  <span className={`word-rise${accent ? " text-teal" : ""}`} style={{ "--w": i } as CSSProperties}>
                    {word}
                  </span>
                </span>
                {i < HEADLINE.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          <p style={{ "--d": "0.85s" } as CSSProperties} className="hero-in mt-6 max-w-[34rem] text-[1.08rem] leading-relaxed text-mist sm:text-[1.15rem]">
            I&rsquo;m {site.founder}. I help businesses turn ideas into thoughtful websites, software and automation.
          </p>

          <div style={{ "--d": "0.93s" } as CSSProperties} className="hero-in mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <ButtonLink href="/projects" size="lg">
              Explore my work
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              <Play aria-hidden="true" className="h-3.5 w-3.5 fill-current" />
              Start a project
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[38rem] lg:max-w-none">
          <ol
            aria-label="How IYANEX works"
            className="absolute top-0 right-0 z-10 hidden items-center gap-1.5 rounded-full border border-line bg-ink-800/70 px-4 py-2 text-[0.8rem] font-medium text-paper backdrop-blur sm:flex"
          >
            {["Develop", "Automate", "Grow"].map((step, i) => (
              <li key={step} className="flex items-center gap-1.5">
                {step}
                {i < 2 && <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-teal" />}
              </li>
            ))}
          </ol>
          <div className="pt-8 sm:pt-6">
            <HeroIllustration />
          </div>
        </div>
      </div>

      <div className="container-site pb-6">
        <ServiceStrip />
      </div>
    </section>
  );
}
