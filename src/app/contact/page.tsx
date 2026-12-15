import { PageHeader } from "@/components/shared/PageHeader";
import { JsonLd } from "@/components/shared/JsonLd";
import { Contact } from "@/components/home/Contact";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact & Project Enquiries",
  description: "Start a project with IYANEXT. Describe your website, software, automation or marketing idea and get a direct reply.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", url: `${site.url}/contact`, about: { "@id": `${site.url}/#org` } }} />
      <PageHeader
        crumbs={[{ label: "Contact", href: "/contact" }]}
        kicker="Contact"
        titleId="contact-title"
        title={
          <>
            What would you like to <span className="text-teal">build?</span>
          </>
        }
        lede="Describe your goal, who will use it and any tools it needs to work with. A rough idea is enough to start."
      />
      <Contact variant="page" />
    </>
  );
}
