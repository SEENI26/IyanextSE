import { ArrowUpRight, ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { ServiceStrip } from "./ServiceStrip";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="masthead">
      <div className="container-site intro">
        <div className="intro-copy">
          <p className="hero-in byline">IYANEXT · Web development & AI</p>
          <h1 id="hero-title">
            <span className="word-mask"><span className="word-rise">Innovate today.</span></span>{" "}
            <span className="word-mask"><span className="word-rise spectrum">Lead tomorrow.</span></span>
          </h1>
          <p className="hero-in intro-description">
            I build websites that bring in enquiries, custom software to manage orders and AI agents to help your team follow up.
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
