import type { ServiceIcon } from "@/content/home";

/**
 * Detail copy for /services. Describes what each service covers; it makes no
 * claims about past results, prices or timelines.
 */
export type ServiceDetail = {
  id: ServiceIcon;
  title: string;
  intro: string;
  includes: string[];
  goodFor: string[];
  tools: string[];
};

export const serviceDetails: ServiceDetail[] = [
  {
    id: "web",
    title: "Website Development",
    intro:
      "Fast, responsive websites that explain your business clearly and make it easy for visitors to get in touch, from a five-page business site to a full web application.",
    includes: [
      "Business, portfolio and landing-page websites",
      "E-commerce storefronts and product catalogues",
      "Responsive web applications with user accounts",
      "Content management so your team can update pages",
      "Technical SEO foundations: metadata, sitemaps, structured data, speed",
    ],
    goodFor: ["Businesses launching or replacing a website", "Startups needing a credible first web presence", "Teams that want to edit content themselves"],
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PHP"],
  },
  {
    id: "whatsapp",
    title: "WhatsApp Business Management",
    intro: "Give your team one place to manage WhatsApp enquiries. A salesperson can pick up a conversation, check previous replies and pass an order to support without asking the customer to repeat the details.",
    includes: [
      "WhatsApp Business account setup and integration with a team inbox",
      "Chat assignment, labels and queues for unanswered messages",
      "Saved replies for common questions and handover to a team member",
      "Order updates and reminders for customers who opt in",
      "CRM links that keep conversations alongside customer records",
    ],
    goodFor: ["Shops taking orders through WhatsApp", "Teams sharing a business number", "Service providers managing appointment requests"],
    tools: ["WhatsApp Business Platform", "CRM integration", "Message templates"],
  },
  {
    id: "crm",
    title: "AI-Powered CRM",
    intro: "A custom customer relationship management system brings leads, conversations and sales activity together. Before a call, your team can review an AI summary of what the buyer asked for and which details are missing.",
    includes: [
      "Lead capture from website forms and WhatsApp conversations",
      "Custom sales stages, deal values and lead assignments",
      "AI summaries and suggested replies for staff to review",
      "Follow-up tasks with due dates and overdue reminders",
      "Reports by lead source, sales stage and conversion outcome",
    ],
    goodFor: ["Sales teams managing leads in spreadsheets", "Businesses following up on quotes", "Managers tracking sales across multiple channels"],
    tools: ["AI summaries", "Sales dashboards", "Workflow automation"],
  },
  {
    id: "billing",
    title: "Custom Billing Software",
    intro: "Build a billing system around how you sell. A retailer can update stock when a sale is recorded, while a service business can invoice in stages and see the balance after each payment.",
    includes: [
      "Branded quotations, invoices and printable receipts with custom fields",
      "Product and service catalogues with configurable prices, discounts and tax fields",
      "Partial payments, due dates and outstanding balance reminders",
      "Stock adjustments for sales and returns, with low-stock alerts",
      "Staff permissions, daily sales reports and spreadsheet exports",
    ],
    goodFor: ["Retailers managing stock and sales", "Wholesalers offering customer-specific pricing", "Service teams billing by project milestone"],
    tools: ["PDF invoices", "Inventory tracking", "Payment reports"],
  },
  {
    id: "software",
    title: "Software Development",
    intro:
      "Custom applications built around how your business actually works: management systems, internal tools and the APIs that connect them.",
    includes: [
      "Management systems for operations, inventory, bookings or schools",
      "Internal dashboards and admin tools",
      "REST APIs and integrations with existing systems",
      "Role-based access, audit trails and secure data handling",
      "Database design and migration",
    ],
    goodFor: ["Teams outgrowing spreadsheets", "Businesses with a process no off-the-shelf tool fits", "Products that need a reliable backend"],
    tools: ["Python", "FastAPI", "Java", "MySQL", "PostgreSQL"],
  },
  {
    id: "automation",
    title: "AI & Business Automation",
    intro:
      "Practical automation that removes repetitive work: connecting your tools, routing information to the right person and using AI where it genuinely helps.",
    includes: [
      "Workflow automation between forms, email, sheets and CRMs",
      "AI-assisted enquiry sorting, summarising and drafting",
      "Scheduled reports and reminders",
      "LLM integrations using OpenAI, Claude or local models via Ollama",
      "Human review steps for anything sensitive",
    ],
    goodFor: ["Small teams losing hours to copy-and-paste work", "Businesses with many incoming enquiries", "Anyone exploring AI with a clear, measurable first use"],
    tools: ["n8n", "OpenAI API", "Claude", "Ollama", "Python"],
  },
  {
    id: "growth",
    title: "Digital Marketing",
    intro:
      "Plan campaigns around a specific action, such as booking a visit or requesting a quote. Connect each advert to a relevant landing page and track which enquiries become sales.",
    includes: [
      "Local SEO, technical website fixes and content that answers buyer questions",
      "Campaign landing pages with enquiry and WhatsApp links",
      "Reporting on traffic sources, enquiries and cost per lead",
      "Social media content planning and creative",
      "Meta (Facebook and Instagram) advertising setup and management",
      "Google Business Profile setup and upkeep",
    ],
    goodFor: ["Local businesses wanting more enquiries", "Retailers promoting products and offers", "New brands building an online presence"],
    tools: ["Google Search Console", "Meta Ads Manager", "Google Business Profile"],
  },
  {
    id: "qa",
    title: "QA & Test Automation",
    intro:
      "Testing that catches problems before your customers do: manual test planning, automated UI and API suites, and reports your team will actually read.",
    includes: [
      "Test planning and manual functional testing",
      "UI test automation with Selenium or Playwright",
      "API testing with Postman and Rest-Assured",
      "BDD scenarios with Cucumber",
      "Framework setup with Java and TestNG, ready for CI",
    ],
    goodFor: ["Teams shipping often without automated tests", "Products with critical user journeys", "Developers who want a maintainable test framework"],
    tools: ["Selenium", "TestNG", "Java", "Playwright", "Cucumber", "Postman", "Rest-Assured"],
  },
  {
    id: "ui",
    title: "UI & Digital Experience",
    intro:
      "Interfaces that are clear, consistent and accessible, designed around what your users need to do rather than decoration.",
    includes: [
      "Website and application interface design",
      "Landing pages built to convert",
      "Design systems: colours, type, components",
      "Clickable prototypes for early feedback",
      "Accessibility and usability reviews",
    ],
    goodFor: ["Products that feel cluttered or confusing", "Campaigns needing a focused landing page", "Teams wanting a consistent look across screens"],
    tools: ["Figma", "Tailwind CSS", "React"],
  },
];

export const serviceFaqs: { q: string; a: string }[] = [
  {
    q: "Can WhatsApp, my CRM and billing software work together?",
    a: "Yes, when the systems support the required integrations. For example, a WhatsApp enquiry can create a CRM lead. Once your team confirms the order, the billing system can use the approved customer and product details to prepare an invoice.",
  },
  {
    q: "Can you customise billing software for my shop?",
    a: "Yes. Share a sample invoice with customer details removed, along with how you handle discounts, returns and partial payments. We can use those examples to plan the invoice layout, stock updates and staff permissions.",
  },
  {
    q: "Do I need a website or custom software?",
    a: "Choose a website when visitors need to find your services, compare products or request a quote. Consider custom software when staff need to assign requests, manage permissions or track orders. A website can also connect to software you already use.",
  },
  {
    q: "What can an AI agent do with customer enquiries?",
    a: "An agent can sort incoming messages by topic, identify missing details and draft a reply using approved information. Your team can review quotes, unusual requests and any commitments before sending a response.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. IYANEXT works with businesses in India and internationally. Communication is in English, and calls can be scheduled across time zones.",
  },
  {
    q: "How is a project priced?",
    a: "Each project is quoted after a short discovery conversation, based on scope. You receive a written estimate covering what is included before any work starts.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on scope. A focused landing page is much quicker than a custom management system. You get an estimated timeline with milestones as part of the proposal.",
  },
  {
    q: "Can I update the website myself after launch?",
    a: "Where it makes sense, yes. Sites can include a content management area, and you get a hand-over walkthrough so your team knows how to make everyday changes.",
  },
  {
    q: "Can you work on an existing website or codebase?",
    a: "Yes. Improvements, fixes, test automation and integrations on existing systems are all common requests. The first step is a review of what you already have.",
  },
  {
    q: "What happens after the project is delivered?",
    a: "Delivery includes deployment and hand-over. Ongoing support and maintenance can be arranged separately if you need it.",
  },
];
