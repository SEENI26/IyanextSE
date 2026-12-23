import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ARTICLE_BY_PATH } from '../content/insights.js';
import { PRODUCTS, productPath } from '../content/products.js';
import { breadcrumbTrail } from '../seo.js';
import '../styles/pages/products.css';
import '../styles/pages/product-detail.css';
import '../styles/pages/insights.css';

// One article (/insights/<slug>) from content/insights.js. Drafts only open on the dev server and
// carry a review banner; published articles are prerendered with Article structured data.

// **bold** and [text](link) inside a line. Site links use the router; others open in a new tab.
function inline(text, k) {
  const out = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m;
  let n = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${k}-${n++}`;
    if (m[1]) out.push(<strong key={key}>{m[1]}</strong>);
    else if (m[3].startsWith('/')) out.push(<Link key={key} to={m[3]}>{m[2]}</Link>);
    else out.push(<a key={key} href={m[3]} target="_blank" rel="noopener noreferrer">{m[2]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// ## and ### headings, "- " and "1. " lists, "| a | b |" tables (first row is the header), paragraphs.
function Body({ md }) {
  const blocks = md.trim().split(/\n{2,}/);
  return blocks.map((raw, i) => {
    const b = raw.trim();
    const k = 'b' + i;
    if (b.startsWith('### ')) return <h3 key={k}>{inline(b.slice(4), k)}</h3>;
    if (b.startsWith('## ')) return <h2 key={k}>{inline(b.slice(3), k)}</h2>;
    const lines = b.split('\n');
    if (lines.every((l) => l.startsWith('- '))) return <ul key={k}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2), k + j)}</li>)}</ul>;
    if (lines.every((l) => /^\d+\.\s/.test(l))) return <ol key={k}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+\.\s/, ''), k + j)}</li>)}</ol>;
    if (lines.every((l) => l.startsWith('|'))) {
      const rows = lines.map((l) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
      return (
        <div className="ar-table" key={k} role="region" aria-label="Comparison table" tabIndex={0}>
          <table>
            <thead><tr>{rows[0].map((c, j) => <th key={j} scope="col">{c}</th>)}</tr></thead>
            <tbody>{rows.slice(1).map((r, j) => <tr key={j}>{r.map((c, x) => (x === 0 ? <th key={x} scope="row">{inline(c, k + j + x)}</th> : <td key={x}>{inline(c, k + j + x)}</td>))}</tr>)}</tbody>
          </table>
        </div>
      );
    }
    return <p key={k}>{inline(lines.join(' '), k)}</p>;
  });
}

const fmt = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function ArticlePage() {
  const { pathname } = useLocation();
  const a = ARTICLE_BY_PATH[pathname.replace(/\/+$/, '')];
  if (!a) return null;
  const product = PRODUCTS.find((p) => p.slug === a.product);
  const trail = a.status === 'published' ? breadcrumbTrail(pathname) : [{ name: 'Home', path: '/' }, { name: 'Insights', path: '/insights' }, { name: a.h1, path: pathname }];

  return (
    <article className="ar">
      {a.status !== 'published' ? (
        <aside className="ar-draft" aria-label="Draft for review">
          <div className="pd-in">
            <strong>Draft for review. Not published, not in the sitemap, and only visible on the dev server.</strong>
            <ul>{a.review.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </aside>
      ) : null}
      <header className="ar-head">
        <div className="pd-in ar-narrow">
          <nav className="pd-crumbs" aria-label="Breadcrumb">
            <ol>{trail.map((c, i) => <li key={c.path}>{i < trail.length - 1 ? <Link to={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>)}</ol>
          </nav>
          <p className="pd-eyebrow">Insights</p>
          <h1 className="ar-h1">{a.h1}</h1>
          <p className="ar-meta">By IYANEXT{a.published ? <> · <time dateTime={a.published}>{fmt(a.published)}</time></> : null}</p>
        </div>
      </header>
      <div className="pd-in ar-narrow ar-body">
        <Body md={a.body} />
        {a.sources.length ? (
          <section className="ar-sources" aria-labelledby="ar-src-h">
            <h2 id="ar-src-h">Sources</h2>
            <ul>{a.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
          </section>
        ) : null}
        {product ? (
          <aside className="pd-panel ar-cta" aria-label="Related product">
            <span className="pd-kind">Related product</span>
            <h2>{product.name}</h2>
            <p>{product.intro}</p>
            <Link className="pl-btn pl-btn-primary" to={productPath(product)}>See {product.short}</Link>
          </aside>
        ) : null}
      </div>
    </article>
  );
}
