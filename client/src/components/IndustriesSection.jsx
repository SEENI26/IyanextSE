import React from 'react';
import { Link } from 'react-router-dom';

// "Industries we serve" on the Solutions page: six equal-height cards, one per industry, each
// ending in the products it is built on. Always visible, so visitors, search engines and AI
// assistants read every industry without clicking through the 3D city above it.
// Text in [BRACKETS] is a placeholder still to be written and is never shown.
const clean = (x) => (typeof x === 'string' ? x.replace(/\s*\[[^\]]*\]/g, '').trim() : '');
const pad = (n) => String(n).padStart(2, '0');

// A demo visitors can open themselves: a picture of it that is one big link.
function DemoTile({ href, title, text, img }) {
  return (
    <a className="ind-demo" href={href} target="_blank" rel="noopener noreferrer">
      <img className="ind-demo-img" src={img.src} width={img.width} height={img.height} alt={img.alt} loading="lazy" decoding="async" />
      <span className="ind-demo-tag">Live demo</span>
      <span className="ind-demo-foot">
        <span className="ind-demo-text">
          <span className="ind-demo-title">{title}</span>
          {' '}
          <span className="ind-demo-sub">{text}</span>
        </span>
        <span className="ind-demo-go" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8.5 7H17v8.5" /></svg>
        </span>
      </span>
      <span className="ind-sr"> (opens in a new tab)</span>
    </a>
  );
}

export default function IndustriesSection({ id, eyebrow, title, intro, items }) {
  const list = items
    .map((it) => ({
      title: clean(it.title),
      tagline: clean(it.tagline),
      starts: clean(it.starts),
      place: clean(it.place),
      href: it.href,
      link: clean(it.link),
      demo: it.demo,
      builtOn: (it.builtOn || []).map(clean).filter(Boolean),
    }))
    .filter((it) => it.title);
  return (
    <section id={id} className="ind" aria-labelledby={`${id}-h`}>
      <div className="ind-in">
        <div className="ind-head">
          {eyebrow ? <p className="ind-eyebrow">{eyebrow}</p> : null}
          <h2 id={`${id}-h`} className="ind-h">{title}</h2>
          {intro ? <p className="ind-intro">{intro}</p> : null}
        </div>
        <div className="ind-grid">
          {list.map((it, i) => (
            <article key={it.title} className="ind-card">
              <span className="ind-num" aria-hidden="true">{pad(i + 1)}</span>
              <h3 className="ind-title">{it.title}</h3>
              {it.tagline ? <p className="ind-tagline">{it.tagline}</p> : null}
              <hr className="ind-rule" />
              {it.starts ? (
                <div className="ind-row">
                  <p className="ind-label">Where it starts</p>
                  <p className="ind-body">{it.starts}</p>
                </div>
              ) : null}
              {it.place ? (
                <div className="ind-row">
                  <p className="ind-label">What we put in place</p>
                  <p className="ind-body">{it.place}</p>
                </div>
              ) : null}
              {it.demo ? <DemoTile {...it.demo} /> : null}
              {it.builtOn.length ? (
                <div className="ind-row ind-built">
                  <p className="ind-label">Built on</p>
                  <ul className="ind-chips">
                    {it.builtOn.map((c) => <li key={c} className="ind-chip">{c}</li>)}
                  </ul>
                </div>
              ) : null}
              {it.href && it.link ? <Link className="ind-link" to={it.href}>{it.link} <span aria-hidden="true">→</span></Link> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
