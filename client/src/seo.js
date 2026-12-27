// Search and sharing metadata for every page: titles, descriptions, canonical URLs, social
// previews and structured data. Used at build time (scripts/prerender.mjs) to write each page's
// HTML head, and in the browser to keep the head in step when visitors move between pages.
// Only facts already stated on the site belong here.

import { SERVICES_FAQ } from './content/services-faq.js';
import { PRODUCTS, productPath, PRODUCT_BY_PATH } from './content/products.js';
import { CASE_STUDIES, casePath, isComplete } from './content/case-studies.js';
import { SERVICE_PAGES, servicePath, SERVICE_BY_PATH, SERVICE_PATH_BY_NAME } from './content/service-pages.js';
import { ARTICLES, PUBLISHED_ARTICLES, articlePath, ARTICLE_BY_PATH } from './content/insights.js';

export const SITE = {
  name: 'IYANEXT',
  url: 'https://iyanext.com',
  locale: 'en_IN',
  slogan: 'Build. Automate. Grow.',
  description: 'We design and build websites, custom software, mobile apps and AI agents for businesses in India and around the world.',
  email: 'hello@iyanext.com',
  phones: ['+91 75400 55280', '+91 97903 80280'],
  whatsapp: 'https://wa.me/917540055280',
  // Where the company is based (city level; no street address is published).
  address: { locality: 'Tiruchirappalli', region: 'Tamil Nadu', country: 'IN', countryName: 'India' },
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
    description: 'IYANEXT designs and builds websites, custom software, mobile apps and AI agents for businesses in India and worldwide. One team, from the first design to support.',
    type: 'WebPage',
    nav: 'Home',
  },
  '/services': {
    title: 'Services: Websites, Software, Apps & AI | IYANEXT',
    description: 'Twelve services, one team: websites, custom software, mobile apps, AI agents, voice AI, automation, digital marketing, UI/UX design and support after launch.',
    type: 'WebPage',
    nav: 'Services',
  },
  '/solutions': {
    title: 'Software for Schools, Shops, Hotels & More | IYANEXT',
    description: 'Software shaped around the working day of schools, shops, boutiques, restaurants, hotels and growing businesses, from admissions and billing to orders and bookings.',
    type: 'WebPage',
    nav: 'Solutions',
  },
  '/products': {
    title: 'School ERP, Billing & Hotel Software | IYANEXT',
    description: 'Five products we build and run ourselves: GleeDesks School ERP, offline and online billing software, restaurant ordering and hotel management.',
    type: 'WebPage',
    nav: 'Products',
  },
  '/portfolio': {
    title: 'Portfolio: Websites, Software & Apps | IYANEXT',
    description: 'Six projects we have designed, built or marketed, including the GleeDesks School ERP, our retail billing software and websites for businesses in Trichy.',
    type: 'CollectionPage',
    nav: 'Portfolio',
  },
  '/about': {
    title: 'About IYANEXT | Software & AI Development Company',
    description: 'IYANEXT is a software development and technology solutions company. We build websites, custom software and AI agents. Meet the founder and see how we work.',
    type: 'AboutPage',
    nav: 'About',
  },
  '/contact': {
    title: 'Contact IYANEXT | Start a Website or Software Project',
    description: 'Tell us what you want to build. Email hello@iyanext.com, call +91 75400 55280 or send an enquiry. You do not need a finished brief, just an idea.',
    type: 'ContactPage',
    nav: 'Contact',
  },
  ...Object.fromEntries(PRODUCTS.map((p) => [productPath(p), {
    title: p.title,
    description: p.description,
    type: 'WebPage',
    nav: p.name,
    parent: '/products',
    product: p.slug,
    image: p.shots[0] ? { url: p.shots[0].src, width: p.shots[0].width, height: p.shots[0].height, alt: p.shots[0].alt } : null,
  }])),
  ...Object.fromEntries(SERVICE_PAGES.map((sv) => [servicePath(sv), {
    title: sv.title,
    description: sv.description,
    type: 'WebPage',
    nav: sv.name,
    parent: '/services',
    service: sv.slug,
    image: sv.showcase ? { url: sv.showcase.shots[0].src, width: sv.showcase.shots[0].width, height: sv.showcase.shots[0].height, alt: sv.showcase.shots[0].alt } : null,
  }])),
  // Case studies. One that still lacks a problem or a result (see content/case-studies.js) stays
  // noindex and out of the sitemap until the owner supplies those facts.
  ...Object.fromEntries(CASE_STUDIES.map((c) => [casePath(c), {
    title: c.title,
    description: c.description,
    type: 'WebPage',
    nav: c.name,
    parent: '/portfolio',
    unlisted: !isComplete(c),
    image: c.shots[0] ? { url: c.shots[0].src, width: c.shots[0].width, height: c.shots[0].height, alt: c.shots[0].alt } : null,
  }])),
  // Insights stays out of the navigation, the sitemap and search results (noindex) until the
  // first article is approved and published. Then remove `unlisted`.
  '/insights': {
    title: 'Insights: Software Guides for Schools and Shops | IYANEXT',
    description: 'Practical guides for schools, shops and growing businesses choosing software, written by the team behind IYANEXT: school ERP, billing, automation and more.',
    type: 'CollectionPage',
    nav: 'Insights',
    unlisted: !PUBLISHED_ARTICLES.length,
  },
  ...Object.fromEntries(PUBLISHED_ARTICLES.map((a) => [articlePath(a), {
    title: a.title,
    description: a.description,
    type: 'WebPage',
    nav: a.h1,
    parent: '/insights',
    article: a.slug,
  }])),
  '/privacy-policy': {
    title: 'Privacy Policy and Data Protection | IYANEXT',
    description: 'How we collect, use, share and protect the information you give us through our website, our chat assistant and our projects, and the requests you can make about it.',
    type: 'WebPage',
    nav: 'Privacy Policy',
  },
  '/terms-of-service': {
    title: 'Terms of Service for Projects and Payments | IYANEXT',
    description: 'The terms we work under at IYANEXT: services, project changes, pricing and payments, delivery, who owns the finished work, and hosting and third-party costs.',
    type: 'WebPage',
    nav: 'Terms of Service',
  },
  '/sitemap': {
    title: 'Sitemap: Every Page on the IYANEXT Website | IYANEXT',
    description: 'Every page on the IYANEXT website in one list: services, industry solutions, each product, the portfolio, about us, contact and the legal pages.',
    type: 'WebPage',
    nav: 'Sitemap',
  },
};

export const NOT_FOUND = {
  title: 'Page not found | IYANEXT',
  description: 'That page is not here. Head back to the home page to find our websites, custom software, products and contact details.',
};

// Pages that belong in sitemap.xml, sitemap.md, llms.txt and the /sitemap page.
export const LISTED = Object.fromEntries(Object.entries(PAGES).filter(([, m]) => !m.unlisted));
const robotsFor = (page) => (page && !page.unlisted ? 'index, follow, max-image-preview:large' : 'noindex, follow');

export const abs = (p) => (p.startsWith('http') ? p : SITE.url + (p === '/' ? '/' : p));

// Every page is also published as Markdown, next to its HTML: /index.md, /services/index.md.
export const markdownPath = (p) => (p === '/' ? '/index.md' : `${p}/index.md`);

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
  setMeta('name', 'robots', robotsFor(page));
  if (page) {
    setMeta('property', 'og:url', abs(pathname));
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', abs(pathname));
    // The Markdown copy belongs to the page it was built for; pages kept out of search have none.
    const md = document.head.querySelector('link[rel="alternate"][type="text/markdown"]');
    if (md && page.unlisted) md.remove();
    else if (md) md.setAttribute('href', abs(markdownPath(pathname)));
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
    `<meta name="robots" content="${robotsFor(page)}" />`,
  ];
  if (page) tags.push(`<link rel="canonical" href="${abs(pathname)}" />`);
  // The same page as Markdown (scripts/prerender.mjs writes it), for AI assistants and other agents.
  if (page && !page.unlisted) tags.push(`<link rel="alternate" type="text/markdown" href="${abs(markdownPath(pathname))}" />`);
  const img = (page && page.image) || SITE.image;
  tags.push(
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`,
    `<meta property="og:locale" content="${SITE.locale}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    ...(page ? [`<meta property="og:url" content="${abs(pathname)}" />`] : []),
    `<meta property="og:image" content="${abs(img.url)}" />`,
    `<meta property="og:image:width" content="${img.width}" />`,
    `<meta property="og:image:height" content="${img.height}" />`,
    `<meta property="og:image:alt" content="${esc(img.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${abs(img.url)}" />`,
    `<meta name="twitter:image:alt" content="${esc(img.alt)}" />`,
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
// Home › Section › Page, following each page's `parent`.
export function breadcrumbTrail(pathname) {
  const trail = [];
  for (let p = pathname; p && PAGES[p]; p = PAGES[p].parent) trail.unshift({ name: PAGES[p].nav, path: p });
  if (pathname !== '/') trail.unshift({ name: 'Home', path: '/' });
  return trail;
}

function faqPage(url, faqs) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    isPartOf: { '@id': `${url}#webpage` },
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

// Article structured data. Exported so drafts can be checked before they are published.
export function articleSchema(a, url = abs(articlePath(a))) {
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: a.h1,
    name: a.title,
    description: a.description,
    url,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    ...(a.published ? { datePublished: a.published, dateModified: a.updated || a.published } : {}),
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    image: abs(SITE.image.url),
    inLanguage: 'en',
    ...(a.product ? { about: { '@id': `${abs('/products/' + a.product)}#software` } } : {}),
    ...(a.sources?.length ? { citation: a.sources.map((s) => s.url) } : {}),
  };
}

export { ARTICLES };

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
    address: { '@type': 'PostalAddress', addressLocality: SITE.address.locality, addressRegion: SITE.address.region, addressCountry: SITE.address.country },
    sameAs: [SITE.whatsapp],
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
      itemListElement: breadcrumbTrail(pathname).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
    });
  }

  const itemList = (type, items, extra = () => ({})) => ({
    '@type': 'ItemList',
    '@id': `${url}#list`,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': type, name: it.title, ...(it.text ? { description: it.text } : {}), ...extra(it) } })),
  });

  if (pathname === '/services' && lists.items?.length) {
    const list = itemList('Service', lists.items, (it) => ({ provider: { '@id': ORG_ID }, ...(SERVICE_PATH_BY_NAME[it.title] ? { url: abs(SERVICE_PATH_BY_NAME[it.title]) } : {}) }));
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
    const pageFor = (name) => PRODUCTS.find((p) => p.name === name);
    const list = itemList('SoftwareApplication', lists.items, (it) => {
      const p = pageFor(it.title);
      return p
        ? { '@id': `${abs(productPath(p))}#software`, url: abs(productPath(p)), applicationCategory: p.schema.applicationCategory, publisher: { '@id': ORG_ID } }
        : { applicationCategory: 'BusinessApplication', publisher: { '@id': ORG_ID } };
    });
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

  const product = PRODUCT_BY_PATH[pathname];
  if (product) {
    // The product as software. No offers, prices, ratings or reviews: none have been supplied.
    const app = {
      '@type': 'SoftwareApplication',
      '@id': `${url}#software`,
      name: product.name,
      url,
      description: product.description,
      applicationCategory: product.schema.applicationCategory,
      ...(product.schema.operatingSystem ? { operatingSystem: product.schema.operatingSystem } : {}),
      featureList: product.features.map((f) => f.title),
      audience: { '@type': 'Audience', audienceType: product.facts.find((f) => f.label === 'Built for')?.value || product.name },
      ...(product.shots.length ? { image: product.shots.map((s) => abs(s.src)), screenshot: product.shots.map((s) => ({ '@type': 'ImageObject', url: abs(s.src), caption: s.alt, width: s.width, height: s.height })) } : {}),
      ...(product.schema.sameAs ? { sameAs: product.schema.sameAs } : {}),
      publisher: { '@id': ORG_ID },
      provider: { '@id': ORG_ID },
    };
    webpage.mainEntity = { '@id': app['@id'] };
    if (product.shots.length) webpage.primaryImageOfPage = { '@type': 'ImageObject', url: abs(product.shots[0].src) };
    graph.push(app, faqPage(url, product.faqs));
  }

  const service = SERVICE_BY_PATH[pathname];
  if (service) {
    // The service as the company offers it. No offers, prices, ratings or reviews: none have been supplied.
    const svc = {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: service.name,
      serviceType: service.serviceType,
      url,
      description: service.description,
      provider: { '@id': ORG_ID },
      mainEntityOfPage: { '@id': `${url}#webpage` },
      areaServed: [{ '@type': 'Country', name: 'India' }, { '@type': 'Place', name: 'Worldwide' }],
      audience: { '@type': 'Audience', audienceType: service.who.replace(/\.$/, '') },
    };
    webpage.mainEntity = { '@id': svc['@id'] };
    graph.push(svc, faqPage(url, service.faqs));
  }

  const article = ARTICLE_BY_PATH[pathname];
  if (article) graph.push(articleSchema(article, url));

  if (pathname === '/insights' && PUBLISHED_ARTICLES.length) {
    const list = itemList('Article', PUBLISHED_ARTICLES.map((a) => ({ title: a.h1, text: a.summary })));
    list.itemListElement.forEach((it, i) => { it.item.url = abs(articlePath(PUBLISHED_ARTICLES[i])); });
    webpage.mainEntity = { '@id': list['@id'] };
    graph.push(list);
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
