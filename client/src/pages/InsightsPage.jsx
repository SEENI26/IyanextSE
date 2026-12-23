import React from 'react';
import { Link } from 'react-router-dom';
import { ARTICLES, PUBLISHED_ARTICLES, articlePath } from '../content/insights.js';
import '../styles/pages/product-detail.css';
import '../styles/pages/insights.css';

// /insights: the list of published articles. Until one is published the page is noindex and
// left out of the sitemap (see seo.js). On the dev server, drafts are listed too, marked as drafts.
const showDrafts = Boolean(import.meta.env && import.meta.env.DEV);

export default function InsightsPage() {
  const list = showDrafts ? ARTICLES : PUBLISHED_ARTICLES;
  return (
    <section className="sitemap">
      <div className="sitemap-in">
        <p className="glance-eyebrow">Insights</p>
        <h1 className="sitemap-h">Guides for choosing business software.</h1>
        <p className="glance-intro">Practical guides for schools, shops and growing businesses, from the team that builds IYANEXT&apos;s products.</p>
        {list.length ? (
          <ul className="glance-grid">
            {list.map((a) => (
              <li key={a.slug} className="glance-card">
                {a.status !== 'published' ? <p className="glance-meta">Draft, not published</p> : null}
                <h2 className="sitemap-card-h"><Link to={articlePath(a)}>{a.h1}</Link></h2>
                <p className="glance-text">{a.summary}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="glance-text">The first articles are being written. In the meantime, see our <Link to="/products">products</Link> or <Link to="/contact">send us a question</Link>.</p>
        )}
      </div>
    </section>
  );
}
