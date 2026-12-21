import React from 'react';
import { Link } from 'react-router-dom';
import { PAGES } from '../seo.js';

// A plain list of every page, for visitors. Built from the same data as sitemap.xml.
const SECTIONS = {
  '/services': { to: '/services#all-services', label: 'All twelve services at a glance' },
  '/solutions': { to: '/solutions#all-industries', label: 'All six industries at a glance' },
  '/products': { to: '/products#all-products', label: 'All six products at a glance' },
  '/portfolio': { to: '/portfolio#all-projects', label: 'All seven projects at a glance' },
};

export default function SitemapPage() {
  const entries = Object.entries(PAGES).filter(([path]) => path !== '/sitemap');
  return (
    <section className="sitemap">
      <div className="sitemap-in">
        <p className="glance-eyebrow">Sitemap</p>
        <h1 className="sitemap-h">Every page on iyanext.com.</h1>
        <p className="glance-intro">Find a page by what it covers. Search engines and AI assistants can use the <a href="/sitemap.xml">XML sitemap</a> and the <a href="/llms.txt">plain-text summary</a>.</p>
        <ul className="glance-grid">
          {entries.map(([path, page]) => (
            <li key={path} className="glance-card">
              <h2 className="sitemap-card-h"><Link to={path}>{page.nav}</Link></h2>
              <p className="glance-text">{page.description}</p>
              {SECTIONS[path] ? <Link className="sitemap-sub" to={SECTIONS[path].to}>{SECTIONS[path].label} →</Link> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
