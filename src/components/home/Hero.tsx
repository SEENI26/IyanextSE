import { ArrowUpRight, ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Orbit } from "./Orbit";
import { ServiceStrip } from "./ServiceStrip";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="masthead">
      <div className="container-site intro">
        <div className="intro-copy">
          <p className="hero-in byline">IYANEXT • Software engineering</p>
          <h1 id="hero-title">
            <span className="word-mask"><span className="word-rise">Websites.</span></span>{" "}
            <span className="word-mask"><span className="word-rise">Custom software.</span></span>{" "}
            <span className="word-mask"><span className="word-rise spectrum">AI automation.</span></span>
          </h1>
          <p className="hero-in intro-description">
            IYANEXT connects your website, WhatsApp and billing software so your team can track each enquiry from first contact to payment.
          </p>
          <div className="hero-in intro-actions">
            <ButtonLink href="/contact" size="lg">Start a project <ArrowUpRight size={18} /></ButtonLink>
            <ButtonLink href="#work" variant="outline" size="lg">Explore projects <ArrowDown size={18} /></ButtonLink>
          </div>
        </div>
        <Orbit />
      </div>
      <ServiceStrip />
    </section>
  );
}
