import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { AboutPreview } from "@/components/home/AboutPreview";
import { Services } from "@/components/home/Services";
import { TechStack } from "@/components/home/TechStack";
import { Process } from "@/components/home/Process";
import { Experience } from "@/components/home/Experience";
import { Insights } from "@/components/home/Insights";
import { Contact } from "@/components/home/Contact";
import { site } from "@/content/site";

function StructuredData() {
  const sameAs = [site.contact.linkedin, site.contact.instagram].filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.founder,
        jobTitle: site.title,
        url: site.url,
        ...(sameAs.length && { sameAs }),
        worksFor: { "@id": `${site.url}/#org` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#org`,
        name: site.name,
        slogan: site.tagline,
        description: site.description,
        url: site.url,
        founder: { "@id": `${site.url}/#person` },
        areaServed: ["IN", "Worldwide"],
        ...(site.contact.email && { email: site.contact.email }),
      },
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en" },
    ],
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
      <SelectedWork />
      <AboutPreview />
      <Services />
      <TechStack />
      <Process />
      <Experience />
      <Insights />
      <Contact />
    </>
  );
}
