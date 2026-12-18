import { ArrowUpRight, ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { EagleStage } from "./eagle/EagleStage";
import { ServiceStrip } from "./ServiceStrip";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero theme-dark" data-eagle-field>
      <div className="container-site hero-grid">
        <div className="hero-copy">
          <p className="hero-in hero-badge">
            <b>IYANEXT</b>
            Software engineering
          </p>
          <h1 id="hero-title">
            <span className="word-mask"><span className="word-rise">Websites.</span></span>{" "}
            <span className="word-mask"><span className="word-rise">Custom software.</span></span>{" "}
            <span className="word-mask"><span className="word-rise text-glow-brand">AI automation.</span></span>
          </h1>
          <p className="hero-in hero-lede">
            IYANEXT connects your website, WhatsApp and billing software so your team can track each enquiry from first contact to payment.
          </p>
          <div className="hero-in hero-actions">
            <ButtonLink href="/contact" variant="accent" size="lg">
              Start a project <ArrowUpRight size={18} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#work" variant="outline" size="lg">
              Explore projects <ArrowDown size={18} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
        <div className="hero-stage">
          <EagleStage />
        </div>
      </div>
      <ServiceStrip />
    </section>
  );
}
