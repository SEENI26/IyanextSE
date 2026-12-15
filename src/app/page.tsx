import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { AboutPreview } from "@/components/home/AboutPreview";
import { Services } from "@/components/home/Services";
import { MotionReel } from "@/components/home/MotionReel";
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
        "@type": "Organization",
        "@id": `${site.url}/#org`,
        name: site.name,
        slogan: site.tagline,
        logo: `${site.url}/opengraph-image.png`,
        description: site.description,
        url: site.url,
        founder: { "@id": `${site.url}/#person` },
        areaServed: ["IN", "Worldwide"],
        email: site.contact.email,
        telephone: site.contact.phone.replaceAll(" ", ""),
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
      <Services />
      <MotionReel />
      <SelectedWork />
      <AboutPreview />
      <Process />
      <Experience />
      <Insights />
      <Contact />
    </>
  );
}
