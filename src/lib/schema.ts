import { services } from "@/content/home";
import { site } from "@/content/site";

/**
 * Shared schema.org entities. Every page that mentions IYANEXT or its founder
 * points at the same @id, so search engines and AI assistants can join the
 * facts into one entity. Only verified facts from content/ go here: unset
 * contact channels and an unconfirmed location are left out, never guessed.
 */

export const ids = {
  org: `${site.url}/#org`,
  person: `${site.url}/#person`,
  website: `${site.url}/#website`,
};

const sameAs = [site.contact.linkedin, site.contact.instagram].filter(Boolean) as string[];
const knowsAbout = services.map((s) => s.title);

export function organizationEntity() {
  return {
    "@type": "Organization",
    "@id": ids.org,
    name: site.name,
    url: site.url,
    slogan: site.tagline,
    description: site.description,
    logo: { "@type": "ImageObject", url: `${site.url}/brand/iyanext-full.png`, width: 822, height: 294 },
    image: `${site.url}/opengraph-image.png`,
    founder: { "@id": ids.person },
    areaServed: ["IN", "Worldwide"],
    knowsAbout,
    email: site.contact.email,
    telephone: site.contact.phone.replaceAll(" ", ""),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.contact.email,
      telephone: site.contact.phone.replaceAll(" ", ""),
      url: `${site.url}/contact`,
      areaServed: ["IN", "Worldwide"],
      availableLanguage: ["en"],
    },
    ...(site.contact.location && { location: site.contact.location }),
    ...(sameAs.length && { sameAs }),
  };
}

export function personEntity() {
  return {
    "@type": "Person",
    "@id": ids.person,
    name: site.founder,
    jobTitle: site.title,
    url: `${site.url}/about`,
    image: `${site.url}/about/founder.webp`,
    worksFor: { "@id": ids.org },
    knowsAbout,
    ...(sameAs.length && { sameAs }),
  };
}

export function websiteEntity() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": ids.org },
  };
}
