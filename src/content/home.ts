/**
 * Homepage content: services, process, experience, articles.
 */

export type ServiceIcon = "web" | "software" | "automation" | "growth" | "qa" | "ui";

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: ServiceIcon;
  examples: string[];
};

export const services: Service[] = [
  {
    id: "web",
    title: "Website Development",
    description: "Business websites, portfolio websites, e-commerce and responsive web applications.",
    icon: "web",
    examples: ["Next.js", "Responsive", "SEO-ready"],
  },
  {
    id: "software",
    title: "Software Development",
    description: "Custom business applications, management systems and software solutions.",
    icon: "software",
    examples: ["Dashboards", "Internal tools", "APIs"],
  },
  {
    id: "automation",
    title: "AI & Business Automation",
    description: "AI integrations, workflow automation and business process improvements.",
    icon: "automation",
    examples: ["LLM integrations", "n8n workflows", "Reporting"],
  },
  {
    id: "growth",
    title: "Digital Marketing",
    description: "SEO, AEO, social media marketing and Meta advertising.",
    icon: "growth",
    examples: ["SEO & AEO", "Social", "Meta ads"],
  },
  {
    id: "qa",
    title: "QA & Test Automation",
    description: "Software testing, Selenium automation, Java, TestNG and API testing.",
    icon: "qa",
    examples: ["Selenium", "TestNG", "API tests"],
  },
  {
    id: "ui",
    title: "UI & Digital Experience",
    description: "Website interfaces, landing pages and digital product experiences.",
    icon: "ui",
    examples: ["Interfaces", "Landing pages", "Prototypes"],
  },
];

/** Compact strip under the hero. */
export const serviceStrip: { label: string; icon: ServiceIcon }[] = [
  { label: "Web Development", icon: "web" },
  { label: "Software", icon: "software" },
  { label: "AI Automation", icon: "automation" },
  { label: "Digital Growth", icon: "growth" },
  { label: "QA Automation", icon: "qa" },
];

export const processSteps: { title: string; description: string }[] = [
  { title: "Discover", description: "Understand business goals and requirements." },
  { title: "Plan", description: "Define scope, technology and implementation strategy." },
  { title: "Design", description: "Create the interface and user experience." },
  { title: "Develop", description: "Build the solution." },
  { title: "Test", description: "Validate functionality and quality." },
  { title: "Deliver", description: "Deploy, hand over and support." },
];

/**
 * EXPERIENCE: left empty on purpose. Add only verified roles.
 * The Experience section stays hidden until at least one entry exists.
 */
export type ExperienceEntry = {
  role: string;
  organisation: string;
  start: string; // e.g. "2022"
  end: string | null; // null = present
  summary: string;
  highlights?: string[];
};

export const experience: ExperienceEntry[] = [];
