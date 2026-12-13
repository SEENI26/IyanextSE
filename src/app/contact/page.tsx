import { PageHeader } from "@/components/shared/PageHeader";
import { JsonLd } from "@/components/shared/JsonLd";
import { Contact } from "@/components/home/Contact";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact & Project Enquiries",
  description: "Start a project with IYANEXT. Tell me about your website, software, automation or marketing idea and get a direct reply.",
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
            Have an idea? Let&rsquo;s build something <span className="text-teal">meaningful.</span>
          </>
        }
        lede="Tell me about your project. Let's discuss how technology can help your business."
      />
      <Contact variant="page" />
    </>
  );
}
