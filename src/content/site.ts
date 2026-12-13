/**
 * Global site configuration.
 *
 * CONTACT DETAILS: every field below is intentionally `null` until verified
 * details are supplied. Components only render a contact channel when its
 * value is set, so nothing is ever invented or shown as a dead link.
 */
export const site = {
  name: "IYANEX",
  tagline: "Build. Automate. Grow.",
  meaning: "Innovating Your Ambitions, Next.",
  founder: "Seenivasan Iyappan",
  title: "Independent Developer & Digital Solutions Specialist",
  description:
    "IYANEX is the independent practice of Seenivasan Iyappan: websites, software, AI automation and digital growth for businesses in India and worldwide.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_IN",
  contact: {
    email: null as string | null, // e.g. "hello@iyanex.com"
    whatsapp: null as string | null, // international format, digits only, e.g. "919876543210"
    linkedin: null as string | null, // full profile URL
    instagram: null as string | null, // full profile URL
    location: null as string | null, // e.g. "Tamil Nadu, India"
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
  /** Homepage section id: highlights this item while that section is in view on "/". */
  section?: string;
  children?: { label: string; href: string; description?: string }[];
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about", section: "about" },
  {
    label: "Services",
    href: "/services",
    section: "services",
    children: [
      { label: "Website Development", href: "/services#web", description: "Business sites, e-commerce, web apps" },
      { label: "Software Development", href: "/services#software", description: "Custom business applications" },
      { label: "AI & Business Automation", href: "/services#automation", description: "Integrations and workflows" },
      { label: "Digital Marketing", href: "/services#growth", description: "SEO, AEO, social and Meta ads" },
      { label: "QA & Test Automation", href: "/services#qa", description: "Selenium, TestNG, API testing" },
      { label: "UI & Digital Experience", href: "/services#ui", description: "Interfaces and landing pages" },
    ],
  },
  { label: "Projects", href: "/projects", section: "work" },
  {
    label: "Insights",
    href: "/blog",
    section: "insights",
    children: [
      { label: "All articles", href: "/blog", description: "Notes on building and growing online" },
      { label: "Website Development", href: "/blog?category=website-development" },
      { label: "AI & Automation", href: "/blog?category=ai-automation" },
      { label: "QA Automation", href: "/blog?category=qa-automation" },
    ],
  },
  { label: "Contact", href: "/contact", section: "contact" },
];
