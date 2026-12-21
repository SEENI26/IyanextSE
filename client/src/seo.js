// Search and sharing metadata for every page: titles, descriptions, canonical URLs, social
// previews and structured data. Used at build time (scripts/prerender.mjs) to write each page's
// HTML head, and in the browser to keep the head in step when visitors move between pages.
// Only facts already stated on the site belong here.

import { SERVICES_FAQ } from './content/services-faq.js';

export const SITE = {
  name: 'IYANEXT',
  url: 'https://iyanext.com',
  locale: 'en_IN',
  slogan: 'Build. Automate. Grow.',
  description: 'IYANEXT designs and engineers websites, custom software, mobile apps and AI agents for businesses in India and worldwide.',
  email: 'hello@iyanext.com',
  phones: ['+91 75400 55280', '+91 97903 80280'],
  whatsapp: 'https://wa.me/917540055280',
  logo: { url: '/logo.png', width: 640, height: 226 },
  image: { url: '/og-image.png', width: 1200, height: 630, alt: 'IYANEXT: Build. Automate. Grow. Websites, custom software and AI agents' },
  founder: {
    name: 'Seenivasan I',
    jobTitle: 'Founder & CEO',
    image: '/images/founder/founder.jpg',
    sameAs: ['https://www.linkedin.com/in/seenivasan-i'],
  },
};

export const PAGES = {
  '/': {
    title: 'IYANEXT | Websites, Custom Software & AI Agents',
    description: 'IYANEXT designs and engineers websites, custom software, mobile apps and AI agents for businesses in India and worldwide. One team from design to support.',
    type: 'WebPage',
    nav: 'Home',
  },
  '/services': {
    title: 'Services: Websites, Software, Apps & AI | IYANEXT',
    description: 'Twelve services from one team: website development, custom software, mobile apps, AI agents, voice AI, automation, digital marketing, UI/UX design and support.',
    type: 'WebPage',
    nav: 'Services',
  },
  '/solutions': {
    title: 'Software for Schools, Shops, Hotels & More | IYANEXT',
    description: 'Software built around the working day of schools, shops, boutiques, restaurants, hotels and growing enterprises, from admissions and billing to orders and bookings.',
    type: 'WebPage',
    nav: 'Solutions',
  },
  '/products': {
    title: 'School ERP, Billing & Hotel Software | IYANEXT',
    description: 'Six IYANEXT products: GleeDesks School ERP, offline and online billing software, boutique management, a restaurant ordering system and hotel management.',
    type: 'WebPage',
    nav: 'Products',
  },
  '/portfolio': {
    title: 'Portfolio: Websites, Software & Apps | IYANEXT',
    description: 'Seven projects IYANEXT has designed, built or marketed, including the GleeDesks School ERP, retail billing software and websites for businesses in Trichy.',
    type: 'CollectionPage',
    nav: 'Portfolio',
  },
  '/about': {
    title: 'About IYANEXT | Software & AI Development Company',
    description: 'IYANEXT is a software development and technology solutions company building websites, custom software and AI agents. Meet the founder and see how we work.',
    type: 'AboutPage',
    nav: 'About',
  },
  '/contact': {
    title: 'Contact IYANEXT | Start a Website or Software Project',
    description: 'Tell IYANEXT what you want to build. Email hello@iyanext.com, call +91 75400 55280 or send a project enquiry. You do not need a finished brief.',
    type: 'ContactPage',
    nav: 'Contact',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | IYANEXT',
    description: 'How IYANEXT collects, uses and protects the information you share through our website, our chat assistant and our projects.',
    type: 'WebPage',
    nav: 'Privacy Policy',
  },
  '/terms-of-service': {
    title: 'Terms of Service | IYANEXT',
    description: 'The terms IYANEXT works under: services, project changes, pricing and payments, delivery, ownership of completed work, and hosting and third-party costs.',
    type: 'WebPage',
    nav: 'Terms of Service',
  },
  '/sitemap': {
    title: 'Sitemap | IYANEXT',
    description: 'Every page on the IYANEXT website: services, industry solutions, products, portfolio, about, contact and the legal pages.',
    type: 'WebPage',
    nav: 'Sitemap',
  },
};

export const NOT_FOUND = {
  title: 'Page not found | IYANEXT',
  description: 'This page does not exist. Find IYANEXT websites, custom software, products and contact details from the home page.',
};

export const abs = (p) => (p.startsWith('http') ? p : SITE.url + (p === '/' ? '/' : p));

// ---------- browser: keep the head in step on client-side navigation ----------
function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function applyHead(pathname) {
  if (typeof document === 'undefined') return;
  const page = PAGES[pathname];
  const meta = page || NOT_FOUND;
  document.title = meta.title;
  setMeta('name', 'description', meta.description);
  setMeta('property', 'og:title', meta.title);
  setMeta('property', 'og:description', meta.description);
  setMeta('name', 'twitter:title', meta.title);
  setMeta('name', 'twitter:description', meta.description);
  setMeta('name', 'robots', page ? 'index, follow, max-image-preview:large' : 'noindex, follow');
  if (page) {
    setMeta('property', 'og:url', abs(pathname));
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', abs(pathname));
  }
  // Structured data describes the URL it was built for; drop it when the visitor moves on.
  if (document.documentElement.dataset.path !== pathname) {
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  }
}

// ---------- build time: head tags and structured data ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function headTags(pathname, { lists = {}, notFound = false } = {}) {
  const page = notFound ? null : PAGES[pathname];
  const meta = page || NOT_FOUND;
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="robots" content="${page ? 'index, follow, max-image-preview:large' : 'noindex, follow'}" />`,
  ];
  if (page) tags.push(`<link rel="canonical" href="${abs(pathname)}" />`);
  tags.push(
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`,
    `<meta property="og:locale" content="${SITE.locale}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    ...(page ? [`<meta property="og:url" content="${abs(pathname)}" />`] : []),
    `<meta property="og:image" content="${abs(SITE.image.url)}" />`,
    `<meta property="og:image:width" content="${SITE.image.width}" />`,
    `<meta property="og:image:height" content="${SITE.image.height}" />`,
    `<meta property="og:image:alt" content="${esc(SITE.image.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${abs(SITE.image.url)}" />`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
  );
  if (page) {
    // JSON in a script tag: escape "<" so text can never close the tag early.
    const json = JSON.stringify(structuredData(pathname, lists)).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join('\n    ');
}

const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;
const FOUNDER_ID = `${SITE.url}/about#founder`;

// lists: items read from the page's own "at a glance" section, so the data matches the page.
export function structuredData(pathname, lists = {}) {
  const page = PAGES[pathname];
  const url = abs(pathname);
  const org = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: { '@type': 'ImageObject', url: abs(SITE.logo.url), width: SITE.logo.width, height: SITE.logo.height },
    image: abs(SITE.image.url),
    description: SITE.description,
    slogan: SITE.slogan,
    email: SITE.email,
    telephone: SITE.phones[0],
    contactPoint: SITE.phones.map((telephone) => ({ '@type': 'ContactPoint', contactType: 'customer service', telephone, email: SITE.email })),
    founder: { '@id': FOUNDER_ID },
    knowsAbout: ['Website development', 'Custom software development', 'Mobile app development', 'AI development', 'Business automation', 'Billing software', 'School ERP', 'Digital marketing', 'UI/UX design'],
  };
  const website = { '@type': 'WebSite', '@id': SITE_ID, url: `${SITE.url}/`, name: SITE.name, description: SITE.description, publisher: { '@id': ORG_ID }, inLanguage: 'en' };
  const webpage = {
    '@type': page.type,
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: 'en',
    primaryImageOfPage: { '@type': 'ImageObject', url: abs(SITE.image.url) },
  };
  const graph = [org, website, webpage];

  if (pathname !== '/') {
    webpage.breadcrumb = { '@id': `${url}#breadcrumb` };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: page.nav, item: url },
      ],
    });
  }

  const itemList = (type, items, extra = () => ({})) => ({
    '@type': 'ItemList',
    '@id': `${url}#list`,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': type, name: it.title, ...(it.text ? { description: it.text } : {}), ...extra(it) } })),
  });

  if (pathname === '/services' && lists.items?.length) {
    const list = itemList('Service', lists.items, () => ({ provider: { '@id': ORG_ID } }));
    webpage.mainEntity = { '@id': list['@id'] };
    graph.push(list);
  }
  if (pathname === '/services') {
    // The same questions and answers the page shows (content/services-faq.js).
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      isPartOf: { '@id': `${url}#webpage` },
      mainEntity: SERVICES_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  if (pathname === '/products' && lists.items?.length) {
    const list = itemList('SoftwareApplication', lists.items, () => ({ applicationCategory: 'BusinessApplication', publisher: { '@id': ORG_ID } }));
    webpage.mainEntity = { '@id': list['@id'] };
    graph.push(list);
  }
  if (pathname === '/portfolio' && lists.items?.length) {
    const list = itemList('CreativeWork', lists.items, () => ({ creator: { '@id': ORG_ID } }));
    webpage.mainEntity = { '@id': list['@id'] };
    graph.push(list);
  }
  if (pathname === '/about' || pathname === '/') {
    graph.push({
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: SITE.founder.name,
      jobTitle: SITE.founder.jobTitle,
      image: abs(SITE.founder.image),
      worksFor: { '@id': ORG_ID },
      sameAs: SITE.founder.sameAs,
    });
  }
  if (pathname === '/contact') webpage.mainEntity = { '@id': ORG_ID };

  return { '@context': 'https://schema.org', '@graph': graph };
}
