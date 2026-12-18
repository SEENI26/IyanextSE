import { services } from "@/content/home";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { getPublishedPosts } from "@/lib/blog";

/**
 * llms.txt: a plain-text map of the site for AI assistants (GEO/AEO).
 * Built from content/ so it never drifts from the pages. Project lines keep
 * their engagement label so concepts are never presented as launched work.
 */
export function GET() {
  const serviceLines = services
    .map((s) => `- [${s.title}](${site.url}/services#${s.id}): ${s.description}`)
    .join("\n");
  const projectLines = projects
    .map((p) => `- [${p.name}](${site.url}/projects/${p.slug}) (${p.engagement}, ${p.industry}): ${p.summary}`)
    .join("\n");
  const posts = getPublishedPosts();
  const postLines = posts.length
    ? posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.excerpt}`).join("\n")
    : "- No articles are published yet.";
  const contactLines = [
    site.contact.email && `- Email: ${site.contact.email}`,
    site.contact.phone && `- Phone: ${site.contact.phone}`,
    site.contact.location && `- Location: ${site.contact.location}`,
    `- Enquiries: ${site.url}/contact`,
  ]
    .filter(Boolean)
    .join("\n");

  const body = `# ${site.name}

> ${site.description}

${site.name} is a software engineering brand founded by ${site.founder} (${site.title}). It builds websites, custom business software and AI automation for businesses in India and worldwide.

## Key facts

- Name: ${site.name}
- Founder: ${site.founder}
- Serves: businesses in India and worldwide
- Tagline: ${site.tagline}

## Primary pages

- [Home](${site.url}/): Overview of services and selected work.
- [About](${site.url}/about): The founder's background and how IYANEXT works.
- [Services](${site.url}/services): Scope, examples and FAQs for every service.
- [Projects](${site.url}/projects): Selected work, each labelled with the type of engagement.
- [Insights](${site.url}/blog): Practical guides for business owners.
- [Contact](${site.url}/contact): Request a quote or start an enquiry.

## Services

${serviceLines}

## Projects

${projectLines}

## Articles

${postLines}

## Contact

${contactLines}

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
