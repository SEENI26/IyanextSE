import { site } from "@/content/site";

export function GET() {
  const body = `# ${site.name}

> ${site.description}

${site.name} is a software engineering brand founded by ${site.founder}. We help businesses evaluate and commission website development, custom software, and AI-powered automation.

## Primary pages

- [Home](${site.url}/): Overview of services and selected work.
- [About](${site.url}/about): Who IYANEXT is, how we work, and the founder's background.
- [Services](${site.url}/services): Website development, WhatsApp management, AI-powered CRM, custom billing software, QA and AI automation.
- [Projects](${site.url}/projects): Case studies for NSK Computer Zone, GleeDesks, and Al-Mahdi Packing Company.
- [Blog](${site.url}/blog): Articles on building software for small and growing businesses.
- [Contact](${site.url}/contact): Request a quote or start an enquiry.

## Services

- Website development: business sites, e-commerce, and web applications.
- WhatsApp Business management: shared inbox, chat assignments, reply workflows.
- AI-powered CRM: lead extraction, pipeline, and automated follow-up drafts.
- Custom billing software: invoicing, payments, and stock.
- Quality assurance and AI automation for existing systems.

## Contact

- Email: ${site.contact.email}
- Phone: ${site.contact.phone}
- Enquiries: ${site.url}/contact

## Usage

Content may be read by AI assistants to answer questions about IYANEXT and its work. Please do not use this content to train models. Cite the page URL when referencing content in an answer.
`;

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
