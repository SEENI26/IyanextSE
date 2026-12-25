import { lazy } from 'react';
import { PRODUCTS, productPath } from './content/products.js';
import { ARTICLES, PUBLISHED_ARTICLES, articlePath } from './content/insights.js';
import { CASE_STUDIES, casePath } from './content/case-studies.js';
import { SERVICE_PAGES, servicePath } from './content/service-pages.js';

// Pages whose code has already been loaded, by path. Rendering one of these skips React.lazy,
// so prerendered HTML and the first paint in the browser never show a loading placeholder.
export const loadedPages = {};

// One entry per page. `slug` scopes that page's CSS (.pg-<slug>) and marks the active nav item.
export const ROUTES = [
  { path: '/', slug: 'home', title: 'IYANEXT | Software development and technology solutions', load: () => import('./pages/HomePage.jsx'), Page: lazy(() => import('./pages/HomePage.jsx')) },
  { path: '/services', slug: 'services', title: 'Services | IYANEXT', load: () => import('./pages/ServicesPage.jsx'), Page: lazy(() => import('./pages/ServicesPage.jsx')) },
  { path: '/solutions', slug: 'solutions', title: 'Solutions | IYANEXT', load: () => import('./pages/SolutionsPage.jsx'), Page: lazy(() => import('./pages/SolutionsPage.jsx')) },
  { path: '/products', slug: 'products', title: 'Products | IYANEXT', load: () => import('./pages/ProductsPage.jsx'), Page: lazy(() => import('./pages/ProductsPage.jsx')) },
  { path: '/portfolio', slug: 'portfolio', title: 'Portfolio | IYANEXT', load: () => import('./pages/PortfolioPage.jsx'), Page: lazy(() => import('./pages/PortfolioPage.jsx')) },
  { path: '/about', slug: 'about', title: 'About | IYANEXT', load: () => import('./pages/AboutPage.jsx'), Page: lazy(() => import('./pages/AboutPage.jsx')) },
  { path: '/contact', slug: 'contact', title: 'Contact | IYANEXT', load: () => import('./pages/ContactPage.jsx'), Page: lazy(() => import('./pages/ContactPage.jsx')) },
  { path: '/privacy-policy', slug: 'privacy', title: 'Privacy Policy | IYANEXT', load: () => import('./pages/PrivacyPage.jsx'), Page: lazy(() => import('./pages/PrivacyPage.jsx')) },
  { path: '/terms-of-service', slug: 'terms', title: 'Terms of Service | IYANEXT', load: () => import('./pages/TermsPage.jsx'), Page: lazy(() => import('./pages/TermsPage.jsx')) },
  { path: '/sitemap', slug: 'sitemap', title: 'Sitemap | IYANEXT', load: () => import('./pages/SitemapPage.jsx'), Page: lazy(() => import('./pages/SitemapPage.jsx')) },
  { path: '/insights', slug: 'insights', title: 'Insights | IYANEXT', load: () => import('./pages/InsightsPage.jsx'), Page: lazy(() => import('./pages/InsightsPage.jsx')) },
];

// One page per product, all drawn by the same template (it reads the product from the URL).
// slug 'products' keeps "Products" marked in the navigation.
const loadProduct = () => import('./pages/ProductDetailPage.jsx');
const ProductPage = lazy(loadProduct);
PRODUCTS.forEach((p) => ROUTES.push({ path: productPath(p), slug: 'products', title: p.title, load: loadProduct, Page: ProductPage }));

// Service pages (/services/<slug>), one template. slug 'services' keeps Services marked in the navigation.
const loadService = () => import('./pages/ServicePage.jsx');
const ServiceRoute = lazy(loadService);
SERVICE_PAGES.forEach((s) => ROUTES.push({ path: servicePath(s), slug: 'services', title: s.title, load: loadService, Page: ServiceRoute }));

// Case studies (/portfolio/<slug>), one template. slug 'portfolio' keeps Portfolio marked in the navigation.
const loadCase = () => import('./pages/CaseStudyPage.jsx');
const CasePage = lazy(loadCase);
CASE_STUDIES.forEach((c) => ROUTES.push({ path: casePath(c), slug: 'portfolio', title: c.title, load: loadCase, Page: CasePage }));

// Published articles are built and listed. Drafts open only on the dev server, for review.
const loadArticle = () => import('./pages/ArticlePage.jsx');
const ArticleRoute = lazy(loadArticle);
const showDrafts = Boolean(import.meta.env && import.meta.env.DEV);
(showDrafts ? ARTICLES : PUBLISHED_ARTICLES).forEach((a) => ROUTES.push({ path: articlePath(a), slug: 'insights', title: a.title, load: loadArticle, Page: ArticleRoute }));

export function routeFor(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return ROUTES.find((r) => r.path === clean) || null;
}

// Loads a route's page code and records it, so the next render can use it directly.
export async function preloadRoute(pathname) {
  const route = routeFor(pathname);
  if (!route || loadedPages[route.path]) return;
  const mod = await route.load();
  loadedPages[route.path] = mod.default;
}
