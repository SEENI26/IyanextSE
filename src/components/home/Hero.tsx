import { ArrowUpRight, ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { ServiceStrip } from "./ServiceStrip";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="masthead">
      <div className="container-site intro">
        <div className="intro-copy">
          <p className="hero-in byline">{site.founder}</p>
          <h1 id="hero-title">
            <span className="word-mask"><span className="word-rise">Innovate today.</span></span>{" "}
            <span className="word-mask"><span className="word-rise spectrum">Lead tomorrow.</span></span>
          </h1>
          <p className="hero-in intro-description">
            I build websites, custom software and AI automations that help businesses reach customers and save time.
          </p>
          <div className="hero-in intro-actions">
            <ButtonLink href="#work" size="lg">View my work <ArrowDown size={18} /></ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">Start a project <ArrowUpRight size={18} /></ButtonLink>
          </div>
        </div>
        <HeroIllustration />
      </div>
      <ServiceStrip />
    </section>
  );
}
