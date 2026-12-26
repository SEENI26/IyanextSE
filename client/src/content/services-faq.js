// Questions and answers for the Services page. The page shows them and the build writes the same
// text as FAQPage structured data (src/seo.js), so the two always match.
// Every answer restates something the site already says: the services, products, Terms of
// Service (sections 2, 4, 5, 7, 8 and 10) and the Contact page. Keep it that way when editing.

export const SERVICES_FAQ = [
  {
    q: 'What services does IYANEXT offer?',
    a: 'We offer twelve services, all from one team: website development, custom software development, mobile app development, AI development, document data extraction, voice AI assistants, vehicle entry management for apartment security, an agentic AI resume analyser, automation solutions, digital marketing, UI/UX design, and maintenance and support.',
  },
  {
    q: 'How much does a website or custom software project cost?',
    a: 'Every project gets its own quote, because the cost depends on the features, platforms and integrations you need. Before any work starts, we talk through your requirements and budget, then send a written scope, timeline and quote. Hosting, domains and other third-party services are charged separately unless the quote says otherwise.',
  },
  {
    q: 'How long does a project take?',
    a: 'That depends on the scope, so the timeline is set out in your written quote. Delivery also relies on content, feedback and approvals arriving on time. If anything slows the work down, we tell you straight away and agree a revised timeline together.',
  },
  {
    q: 'How do I start a project with IYANEXT?',
    a: 'Send an enquiry from the contact page, email hello@iyanext.com or message us on WhatsApp. You do not need a finished brief. We reply by email with any questions, set up a short call to understand the work and the people who will use it, then send a written scope, timeline and quote you can take your time over.',
    link: { to: '/contact', label: 'Send an enquiry' },
  },
  {
    q: 'Do you build billing software that works without internet?',
    a: 'Yes. Our Offline Billing Software is installed on a Windows desktop and keeps working even when the internet drops, with GST-ready invoices, barcode scanning at the counter and stock tracking. If you would rather open your billing online, our Online Billing Software runs in the cloud.',
    link: { to: '/products#all-products', label: 'See the billing products' },
  },
  {
    q: 'Can you build software for my type of business?',
    a: 'Very likely, yes. We build software around how each business actually works. We already have products for schools, shops, boutiques, restaurants and hotels, and for other kinds of business we build custom software with the requirements mapped to your real workflow.',
    link: { to: '/solutions#all-industries', label: 'See the industries we work with' },
  },
  {
    q: 'Can IYANEXT add AI to my business?',
    a: 'Yes. Our AI work includes agents and assistants that draft replies and answer routine questions from your own documents, voice AI assistants that pick up the phone, data extraction from PDF floor plans and drawings, vehicle entry management for apartment gates, and an AI resume analyser.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes, through our Maintenance & Support service: updates and security patches, monitoring and backups, and a named person to call for fixes and changes. Ongoing support is either set out in your project agreement or arranged separately, and we confirm the charges before any work starts.',
  },
  {
    q: 'Who owns the website or software when the project is finished?',
    a: 'You do. Once the agreed payments are made, ownership of the custom work passes to you, as set out in the project agreement. Third-party parts, such as libraries, paid themes, plugins and external APIs, stay under their own licences.',
  },
  {
    q: 'Do you work with businesses outside India?',
    a: 'Yes. We work with businesses in India and around the world, over email, calls and WhatsApp.',
  },
];
