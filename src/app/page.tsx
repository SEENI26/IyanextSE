import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { AboutPreview } from "@/components/home/AboutPreview";
import { Services } from "@/components/home/Services";
import { Playbook } from "@/components/home/Playbook";
import { Process } from "@/components/home/Process";
import { Experience } from "@/components/home/Experience";
import { Insights } from "@/components/home/Insights";
import { Contact } from "@/components/home/Contact";
import { organizationEntity, personEntity, websiteEntity } from "@/lib/schema";

function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [organizationEntity(), personEntity(), websiteEntity()],
  };
  return (
    <script
      type="application/ld+json"
      // Static, server-built object; no user input reaches it.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Hero />
      <Services />
      <Playbook />
      <SelectedWork />
      <AboutPreview />
      <Process />
      <Experience />
      <Insights />
      <Contact />
    </>
  );
}
