import { lazy } from 'react';

// One entry per page. `slug` scopes that page's CSS (.pg-<slug>) and marks the active nav item.
export const ROUTES = [
  { path: '/', slug: 'home', title: 'IYANEXT | Software development and technology solutions', Page: lazy(() => import('./pages/HomePage.jsx')) },
  { path: '/services', slug: 'services', title: 'Services | IYANEXT', Page: lazy(() => import('./pages/ServicesPage.jsx')) },
  { path: '/solutions', slug: 'solutions', title: 'Solutions | IYANEXT', Page: lazy(() => import('./pages/SolutionsPage.jsx')) },
  { path: '/products', slug: 'products', title: 'Products | IYANEXT', Page: lazy(() => import('./pages/ProductsPage.jsx')) },
  { path: '/portfolio', slug: 'portfolio', title: 'Portfolio | IYANEXT', Page: lazy(() => import('./pages/PortfolioPage.jsx')) },
  { path: '/about', slug: 'about', title: 'About | IYANEXT', Page: lazy(() => import('./pages/AboutPage.jsx')) },
  { path: '/contact', slug: 'contact', title: 'Contact | IYANEXT', Page: lazy(() => import('./pages/ContactPage.jsx')) },
  { path: '/privacy-policy', slug: 'privacy', title: 'Privacy Policy | IYANEXT', Page: lazy(() => import('./pages/PrivacyPage.jsx')) },
  { path: '/terms-of-service', slug: 'terms', title: 'Terms of Service | IYANEXT', Page: lazy(() => import('./pages/TermsPage.jsx')) },
];

export function routeFor(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return ROUTES.find((r) => r.path === clean) || null;
}
