import React from 'react';
import { Link } from 'react-router-dom';
import { LISTED } from '../seo.js';

// A plain list of every page, for visitors. Built from the same data as sitemap.xml.
const SECTIONS = {
  '/services': { to: '/services#all-services', label: 'All twelve services at a glance' },
  '/solutions': { to: '/solutions#all-industries', label: 'All six industries at a glance' },
  '/products': { to: '/products#all-products', label: 'All six products at a glance' },
  '/portfolio': { to: '/portfolio#all-projects', label: 'All seven projects at a glance' },
};

export default function SitemapPage() {
  // Top-level pages as cards; pages with a parent (each product) are listed inside their parent's card.
  const entries = Object.entries(LISTED).filter(([path, page]) => path !== '/sitemap' && !page.parent);
  const children = (parent) => Object.entries(LISTED).filter(([, page]) => page.parent === parent);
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
              {children(path).length ? (
                <ul className="sitemap-children">
                  {children(path).map(([to, child]) => <li key={to}><Link to={to}>{child.nav}</Link></li>)}
                </ul>
              ) : null}
              {SECTIONS[path] ? <Link className="sitemap-sub" to={SECTIONS[path].to}>{SECTIONS[path].label} →</Link> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
