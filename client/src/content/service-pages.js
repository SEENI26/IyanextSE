// One entry per service page (/services/<slug>). Facts only: every sentence restates something the
// Services page, its FAQ, the Terms of Service, the Portfolio or the Products pages already say.
// No prices, no timelines, no client results, no ratings. Anything not confirmed stays out.
// `example: true` marks work that is an illustration, not a client project.

const COST = {
  q: 'How much will it cost?',
  a: 'Every project gets its own quote, because the cost depends on the features, platforms and integrations you need. Before any work starts, we talk through your requirements and budget, then send a written scope, timeline and quote. Hosting, domains and other third-party services are charged separately unless the quote says otherwise.',
};
const TIME = {
  q: 'How long will it take?',
  a: 'That depends on the scope, so the timeline is set out in your written quote. Delivery also relies on content, feedback and approvals arriving on time. If anything slows the work down, we tell you straight away and agree a revised timeline together.',
};
const OWN = {
  q: 'Who owns it when the project is finished?',
  a: 'You do. Once the agreed payments are made, ownership of the custom work passes to you, as set out in the project agreement. Third-party parts, such as libraries, paid themes, plugins and external APIs, stay under their own licences.',
};
const CARE = {
  q: 'Do you look after it after launch?',
  a: 'Yes, through our Maintenance & Support service: updates and security patches, monitoring and backups, and a named person to call for fixes and changes. Ongoing support is either set out in your project agreement or arranged separately, and we confirm the charges before any work starts.',
};

// The same steps the Contact page and the Services FAQ describe. `who` finishes step 3.
const steps = (who) => [
  { title: 'Send an enquiry', text: 'Use the contact page, email hello@iyanext.com or message us on WhatsApp. You do not need a finished brief.' },
  { title: 'We reply by email', text: 'We read it properly and come back with any questions we have.' },
  { title: 'A short call', text: `We set up a short call to understand the work and ${who}.` },
  { title: 'A written scope, timeline and quote', text: 'You get the scope, the timeline and the quote in writing, to take your time over before anything starts.' },
];

export const SERVICE_PAGES = [
  {
    slug: 'website-development',
    key: 'web',
    name: 'Website Development',
    menu: 'Websites',
    title: 'Website Development That Brings in Enquiries | IYANEXT',
    description: 'IYANEXT designs and builds fast, search-friendly websites with enquiry forms and WhatsApp wired in, for businesses in India and around the world.',
    h1: 'Websites built to bring in enquiries',
    intro: 'We design and build fast, search-friendly websites meant to turn visitors into enquiries. Every site is designed for phones first, with enquiry forms and WhatsApp wired in.',
    serviceType: 'Website development',
    who: 'Companies that want their website to actually bring in enquiries.',
    whoMore: 'We work with businesses in India and around the world, over email, calls and WhatsApp.',
    included: [
      { title: 'Designed and built for mobile first', text: 'The site is designed and built for phones first.' },
      { title: 'Search-ready structure and fast pages', text: 'Pages are structured for search and built to load fast.' },
      { title: 'Enquiry forms and WhatsApp wired in', text: 'Visitors can write to you or message you on WhatsApp from the site.' },
    ],
    steps: steps('the people who will use the site'),
    related: [
      { kind: 'Case study', title: 'GleeDesks', text: 'The gleedesks.com website leads with a free demo booking and shows the Parent, Teacher and Driver apps.', to: '/portfolio/gleedesks', img: { src: '/images/gleedesks/gleedesks-website.jpg', width: 1600, height: 824, alt: 'The gleedesks.com home page: One platform to run your entire school, with a phone showing attendance, fees and live bus tracking' } },
      { kind: 'Project', title: 'NSK Computer Zone', text: 'A computer shop\u2019s website where each product has photos, key specs and buttons to enquire or message the shop on WhatsApp.', to: '/portfolio/nsk-computer-zone', img: { src: '/images/nsk/nsk-home.jpg', width: 1600, height: 887, alt: 'The NSK Computer Zone home page: Power your next level, with a gaming PC and live system readings' } },
      { kind: 'Concept', title: 'Al Mahdi Packing Company', text: 'A website concept, not a client project: a site built to bring in enquiries, with a quote request and WhatsApp.', to: '/portfolio?project=mahdi', example: true },
    ],
    faqs: [
      COST,
      TIME,
      { q: 'Can visitors contact us from the website?', a: 'Yes. We wire enquiry forms and WhatsApp into the site, so visitors can write to you or message you from it.' },
      OWN,
      CARE,
    ],
    alsoSee: { text: 'Want people to find the site? Digital Marketing covers search and answer-engine optimisation, social content and Meta ad campaigns, with monthly reporting tied to enquiries.', to: '/services', label: 'See all services' },
  },
  {
    slug: 'custom-software-development',
    key: 'soft',
    name: 'Custom Software Development',
    menu: 'Custom Software',
    title: 'Custom Software Development Built Around Your Work | IYANEXT',
    description: 'IYANEXT builds custom software around how your business actually works: web-based systems with role-based access and reports managers can read at a glance.',
    h1: 'Custom software built around how your business works',
    intro: 'We build systems around the way your business actually works, not the other way round. We map the requirements to your real workflow, then build a web-based system with role-based access and reports your managers can read at a glance.',
    serviceType: 'Custom software development',
    who: 'Businesses that have outgrown spreadsheets and off-the-shelf tools.',
    whoMore: 'If you run a school, shop, boutique, restaurant or hotel, we already have a ready-made product for you. Look at the products first, and talk to us about custom software when your business works differently.',
    included: [
      { title: 'Requirements mapped to your real workflow', text: 'We start from how your people work today, and the system follows that.' },
      { title: 'Web-based systems with role-based access', text: 'Each person sees and does what their role needs.' },
      { title: 'Reports your managers can read at a glance', text: 'The numbers managers need, laid out so they are quick to read.' },
    ],
    steps: steps('the people who will use the software'),
    related: [
      { kind: 'Case study', title: 'GleeDesks School ERP', text: 'A school system we build and run ourselves, with its own app for administrators, teachers, parents and drivers.', to: '/portfolio/gleedesks', img: { src: '/images/gleedesks/gleedesks-dashboard.jpg', width: 1200, height: 750, alt: 'The GleeDesks admin dashboard, with totals for students, teachers, vehicles, attendance and fee arrears' } },
      { kind: 'Product', title: 'Offline Billing Software', text: 'GST-ready invoices, barcode scanning and stock tracking at the counter, installed on a Windows desktop.', to: '/products/offline-billing-software' },
      { kind: 'Products', title: 'All six ready-made products', text: 'For schools, shops, boutiques, restaurants and hotels.', to: '/products' },
    ],
    faqs: [
      { q: 'Can you build software for my type of business?', a: 'Very likely, yes. We build software around how each business actually works. We already have products for schools, shops, boutiques, restaurants and hotels, and for other kinds of business we build custom software with the requirements mapped to your real workflow.', link: { to: '/solutions#all-industries', label: 'See the industries we work with' } },
      { q: 'Do you build billing software that works without internet?', a: 'Yes. Our Offline Billing Software is installed on a Windows desktop and keeps working even when the internet drops, with GST-ready invoices, barcode scanning at the counter and stock tracking. If you would rather open your billing online, our Online Billing Software runs in the cloud.', link: { to: '/products#all-products', label: 'See the billing products' } },
      COST,
      OWN,
      CARE,
    ],
    alsoSee: { text: 'Custom software often needs screens people understand the first time, and an app for the team on the move.', to: '/services/mobile-app-development', label: 'Mobile App Development' },
  },
  {
    slug: 'ai-development',
    key: 'ai',
    name: 'AI Development',
    menu: 'AI Development',
    title: 'AI Development: Agents and Assistants | IYANEXT',
    description: 'IYANEXT builds AI agents and assistants that draft replies, answer questions and sort work from your own documents and data, with clear limits on what they do alone.',
    h1: 'AI agents and assistants that work from your own data',
    intro: 'We build agents and assistants that draft replies, answer questions and sort work, all from your own documents and data. We set clear limits on what the AI may do alone.',
    serviceType: 'AI development',
    who: 'Teams that find themselves answering the same questions every day.',
    whoMore: '',
    included: [
      { title: 'Agents that draft replies and answer routine questions', text: 'The routine questions get a drafted answer, ready for a person to check or send.' },
      { title: 'Assistants grounded in your own documents and data', text: 'Answers come from your own material, not from guesswork.' },
      { title: 'Clear limits on what the AI may do alone', text: 'We agree up front what the AI can do by itself and what needs a person.' },
    ],
    examples: {
      heading: 'AI we have built',
      note: 'The examples on our home page use sample data. They show what each one does, and they are not client records.',
      items: [
        { title: 'Voice AI Assistants', text: 'Agents that answer the phone, hold a natural conversation and see the job through, such as a booking, a support call or a follow-up. They take incoming and outgoing calls, in multiple languages, connect to your CRM and book into your calendar.' },
        { title: 'Document Data Extraction', text: 'Upload a PDF floor plan or drawing, and the AI outlines every room, then hands back the areas, schedules and quantities, ready to export to Excel, JSON or BIM.' },
        { title: 'Vehicle Entry Management for Apartment Security', text: 'Replace the paper vehicle register at your apartment gate. Guards see who is entering, record every vehicle and find any past entry by its number.' },
        { title: 'Agentic AI Resume Analyser', text: 'Pick a role and share a resume. The agent scores the match the way an ATS would, spots the missing skills and plans the fixes.' },
      ],
    },
    steps: steps('the questions or jobs the AI will take on'),
    related: [
      { kind: 'In production', title: 'GleeDesks Parent App', text: 'Parents can ask an AI assistant that answers from their child\u2019s school records.', to: '/portfolio/gleedesks', img: { src: '/images/gleedesks/app-parent.jpg', width: 560, height: 1224, alt: 'The GleeDesks Parent App on a phone' } },
      { kind: 'See it', title: 'The AI examples on our home page', text: 'Document extraction, a voice call and vehicle entry at an apartment gate, running on sample data.', to: '/' },
    ],
    faqs: [
      { q: 'Can IYANEXT add AI to my business?', a: 'Yes. Our AI work includes agents and assistants that draft replies and answer routine questions from your own documents, voice AI assistants that pick up the phone, data extraction from PDF floor plans and drawings, vehicle entry management for apartment gates, and an AI resume analyser.' },
      { q: 'Where does the AI get its answers from?', a: 'Assistants are grounded in your own documents and data. That is how an assistant in the GleeDesks Parent App answers a parent from their child\u2019s school records.' },
      { q: 'Will the AI act on its own?', a: 'Only within limits we agree with you. We set clear limits on what the AI may do alone, and which jobs need a person.' },
      COST,
      OWN,
    ],
    alsoSee: { text: 'Calls, documents, vehicle entry and resumes are four of the twelve services we offer.', to: '/services', label: 'See all services' },
  },
  {
    slug: 'mobile-app-development',
    key: 'mobile',
    name: 'Mobile App Development',
    menu: 'Mobile Apps',
    title: 'Mobile App Development for Android and iOS | IYANEXT',
    description: 'IYANEXT builds Android and iOS apps from one plan, with screens designed for staff on the move, and handles the app store submission for you.',
    h1: 'Android and iOS apps for your customers and staff',
    intro: 'We build Android and iOS apps from one plan, with screens designed for staff on the move. We handle the app store submission for you.',
    serviceType: 'Mobile app development',
    who: 'Services your customers reach for on their phone.',
    whoMore: 'Teams that work away from a desk can have an app of their own too, with screens designed for staff on the move.',
    included: [
      { title: 'Android and iOS from one plan', text: 'One plan covers both platforms.' },
      { title: 'Screens designed for staff on the move', text: 'Screens made for people who use the app while they work.' },
      { title: 'App store submission handled for you', text: 'We take care of the app store submission.' },
    ],
    steps: steps('the people who will use the app'),
    related: [
      { kind: 'Case study', title: 'GleeDesks: three apps for one school', text: 'Parents see attendance, fees, results and leave. Teachers mark attendance, approve leave and enter marks. Drivers start each trip from the Driver App, which turns on live bus tracking.', to: '/portfolio/gleedesks', img: { src: '/images/gleedesks/gleedesks-apps.jpg', width: 1600, height: 864, alt: 'The GleeDesks Parent, Teacher and Driver apps side by side' } },
    ],
    faqs: [
      { q: 'Do you build for both Android and iOS?', a: 'Yes. We build Android and iOS apps from one plan.' },
      { q: 'Do you handle the app store submission?', a: 'Yes. App store submission is handled for you.' },
      COST,
      TIME,
      OWN,
    ],
    alsoSee: { text: 'An app usually sits on a system behind it, such as the records and reports your team works from.', to: '/services/custom-software-development', label: 'Custom Software Development' },
  },
];

export const servicePath = (s) => `/services/${s.slug}`;
export const SERVICE_BY_PATH = Object.fromEntries(SERVICE_PAGES.map((s) => [servicePath(s), s]));
// The names the Services page uses, so its list and the menus can link to the right page.
export const SERVICE_PATH_BY_NAME = Object.fromEntries(SERVICE_PAGES.map((s) => [s.name, servicePath(s)]));
