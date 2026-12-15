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
  /** Client logo shown on the project detail page. */
  logo?: string;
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
    engagement: "Development & launch",
    summary:
      "The product website for a school management platform used by private schools across Tamil Nadu, with ongoing digital marketing to reach school leadership.",
    scope: ["Product website", "Digital marketing", "Content and positioning"],
    cover: "gleedesks",
    image: "/portfolio/gleedesks.webp",
    logo: "/portfolio/logos/gleedesks.png",
    liveUrl: "https://www.gleedesks.com/",
    featured: true,
    overview:
      "GleeDesks is a school management platform used by private schools across Tamil Nadu, covering CBSE, State Board, Matriculation, Higher Secondary and ICSE. Admins, teachers, parents and transport drivers each have their own app. Modules cover attendance, fees, exams, the class timetable, transport with live bus tracking and an AI learning assistant. The parent app is free; schools pay per enrolled student.",
    challenge:
      "A product with many moving parts needs a site that explains each module in language a school principal recognises, without hiding what the software actually does. Marketing has to reach decision-makers across Tamil Nadu's 38 districts.",
    workCompleted: [
      "Product website explaining the platform and every module",
      "Positioning and page content written for school decision-makers",
      "Ongoing digital marketing to reach private schools across Tamil Nadu",
    ],
  },
  {
    slug: "nsk-computer-zone",
    name: "NSK Computer Zone",
    industry: "Retail",
    engagement: "Marketing & creative",
    summary:
      "Social content and brand presence for a Trichy computer retailer selling custom gaming PCs, laptops and components.",
    scope: ["Social content and campaigns", "Promotional creative", "Brand touch-ups"],
    cover: "nsk",
    image: "/portfolio/nsk.webp",
    logo: "/portfolio/logos/nsk.png",
    liveUrl: "https://nskcomputerzone.com/",
    featured: true,
    overview:
      "NSK Computer Zone Private Limited is a computer retailer at Dina Towers in Thillai Nagar, Tiruchirappalli, selling laptops, gaming PCs, workstations, components, accessories and server and networking gear. The shop also builds custom PCs, repairs laptops and desktops, and takes on office AMC and CCTV work. The company was established in 2022.",
    challenge:
      "A specialist shop in one city competing for buyers who increasingly compare and buy online. Social creative had to show the actual builds and products clearly, so the store's own work stood out rather than looking like any other stock-image computer ad.",
    workCompleted: [
      "Product-focused social posts for Instagram and Facebook",
      "Promotional creative for custom PC builds and seasonal offers",
      "Brand touch-ups across the store's digital surfaces",
    ],
  },
  {
    slug: "al-mahdi-packing-company",
    name: "Al Mahdi Packing Company",
    industry: "Manufacturing",
    engagement: "Website concept",
    summary:
      "A website concept for a packing-machine supplier. Buyers compare sachet and pouch packing machines, see what each one is for, and request a quote over WhatsApp.",
    scope: ["Site structure", "Visual mockup", "Content outline"],
    cover: "almahdi",
    image: "/portfolio/almahdi.jpg",
    logo: "/portfolio/logos/almahdi.png",
    featured: true,
    overview:
      "Al-Mahdi Packing Company supplies automatic packing machines for spices, powders, dry fruits, snacks and other dry goods. The range includes a sachet packing machine, a pouch packing machine and a done-for-you packing service.",
    challenge:
      "A buyer visiting the site often chooses between machines without knowing the trade. The concept has to make the difference between sachet and pouch packing obvious at a glance and give one primary way to get a quote.",
    workCompleted: [
      "Site structure covering the three products and a price-list route",
      "Visual mockup in the brand's green and gold palette",
      "Content outline that leads buyers to WhatsApp or a quote form",
    ],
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
