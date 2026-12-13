/**
 * Portfolio entries.
 *
 * `engagement` states plainly what kind of work this was, so the site never
 * implies a concept or marketing job was a full build-and-deploy. Keep it
 * accurate when adding projects; cards and case-study pages display it.
 *
 * Case-study fields are all optional. A section renders only when its field
 * has real content. `results` must contain verified outcomes only.
 */
export type Engagement =
  | "Product work"
  | "Marketing & creative"
  | "Website concept"
  | "Proposal"
  | "Development & launch";

export type Project = {
  slug: string;
  name: string;
  industry: string;
  engagement: Engagement;
  summary: string;
  scope: string[];
  /** Cover artwork key; replaced by a real screenshot once `image` is set. */
  cover: "gleedesks" | "nsk" | "almahdi";
  image?: string;
  featured: boolean;

  // Case study (optional, verified content only)
  client?: string;
  year?: string;
  role?: string;
  technologies?: string[];
  overview?: string;
  challenge?: string;
  workCompleted?: string[];
  results?: { label: string; detail: string }[];
  gallery?: { src: string; alt: string; width: number; height: number }[];
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "gleedesks-ai",
    name: "GleeDesks AI",
    industry: "Education technology",
    engagement: "Product work",
    summary:
      "A product website and marketing materials that explain how GleeDesks AI helps schools manage daily operations.",
    scope: ["Product website", "Positioning", "Marketing materials"],
    cover: "gleedesks",
    image: "/portfolio/gleedesks.webp",
    liveUrl: "https://www.gleedesks.com/",
    featured: true,
  },
  {
    slug: "nsk-computer-zone",
    name: "NSK Computer Zone",
    industry: "Retail",
    engagement: "Marketing & creative",
    summary:
      "Social posts and promotional designs showcasing custom gaming PCs and computer hardware.",
    scope: ["Promotional creative", "Social content", "Digital presence"],
    cover: "nsk",
    image: "/portfolio/nsk.webp",
    liveUrl: "https://nskcomputerzone.com/",
    featured: true,
  },
  {
    slug: "al-mahdi-packing-company",
    name: "Al Mahdi Packing Company",
    industry: "Manufacturing",
    engagement: "Website concept",
    summary: "A website concept that helps buyers explore packaging products and request a quote.",
    scope: ["Site structure", "Visual mockup"],
    cover: "almahdi",
    featured: true,
  },
];

export const ENGAGEMENT_NOTES: Record<Engagement, string> = {
  "Product work": "Work on a product: website, positioning or marketing, not necessarily the full software build.",
  "Marketing & creative": "Marketing, promotional design and content work.",
  "Website concept": "A design and planning concept. Not a launched website.",
  Proposal: "A proposal or pitch prepared for a prospective client.",
  "Development & launch": "Designed, built and launched.",
};

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug) ?? null;
}

export function getRelatedProjects(project: Project, limit = 2) {
  return projects
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) => Number(b.industry === project.industry) - Number(a.industry === project.industry))
    .slice(0, limit);
}
