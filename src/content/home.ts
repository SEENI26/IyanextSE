/**
 * Homepage content: services, process, experience, articles.
 */

export type ServiceIcon = "web" | "whatsapp" | "crm" | "billing" | "software" | "automation" | "growth" | "qa" | "ui";

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: ServiceIcon;
};

export const services: Service[] = [
  {
    id: "web",
    title: "Website Development",
    description: "Give customers a clear path from a product or service page to a purchase, booking or enquiry.",
    icon: "web",
  },
  {
    id: "whatsapp",
    title: "WhatsApp Business Management",
    description: "Manage customer chats in a shared inbox, assign conversations and see which messages still need a reply.",
    icon: "whatsapp",
  },
  {
    id: "crm",
    title: "AI-Powered CRM",
    description: "Turn enquiries into sales leads. Use AI to summarise conversations, draft replies and suggest the next follow-up.",
    icon: "crm",
  },
  {
    id: "billing",
    title: "Custom Billing Software",
    description: "Turn quotes into branded invoices, record partial payments and track stock and outstanding balances.",
    icon: "billing",
  },
  {
    id: "software",
    title: "Software Development",
    description: "Replace shared spreadsheets with a dashboard where your team can track orders, tasks and approvals.",
    icon: "software",
  },
  {
    id: "automation",
    title: "AI & Business Automation",
    description: "Route new enquiries, draft replies for review and keep your customer records up to date.",
    icon: "automation",
  },
  {
    id: "growth",
    title: "Digital Marketing",
    description: "Reach buyers through local SEO, social content and Meta ads. Track which campaigns bring in enquiries.",
    icon: "growth",
  },
  {
    id: "qa",
    title: "QA & Test Automation",
    description: "Check sign-in, checkout and API responses automatically before each release.",
    icon: "qa",
  },
  {
    id: "ui",
    title: "UI & Digital Experience",
    description: "Make it easier to compare plans, fill in a form or complete a purchase on a phone.",
    icon: "ui",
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
  { title: "Discover", description: "Trace one customer journey and find where people get stuck." },
  { title: "Plan", description: "Agree on scope, cost and milestones before work begins." },
  { title: "Design", description: "Review key screens and try the main tasks." },
  { title: "Develop", description: "Build the features and connect your existing tools." },
  { title: "Test", description: "Check the main flows and what happens when something fails." },
  { title: "Deliver", description: "Launch together and walk your team through updates." },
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
