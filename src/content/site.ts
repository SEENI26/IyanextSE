/** Leave unconfirmed contact channels unset. */
export const site = {
  name: "IYANEXT",
  tagline: "Innovate Today. Lead Tomorrow.",
  founder: "Seenivasan Iyappan",
  title: "Independent Developer & Digital Solutions Specialist",
  description:
    "IYANEXT builds websites, custom software and AI agents for businesses in India and worldwide. Explore projects, compare services and request a quote.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://iyanext.com",
  locale: "en_IN",
  contact: {
    email: "hello@iyanext.com",
    phone: "+91 7540055280",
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
      { label: "WhatsApp Business Management", href: "/services#whatsapp", description: "Shared inbox and chat assignments" },
      { label: "AI-Powered CRM", href: "/services#crm", description: "Sales pipeline and AI follow-ups" },
      { label: "Custom Billing Software", href: "/services#billing", description: "Invoices, payments and stock" },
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
