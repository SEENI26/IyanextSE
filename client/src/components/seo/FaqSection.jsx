import React from 'react';
import { Link } from 'react-router-dom';

// Frequently asked questions as native <details> elements: they open without JavaScript, work
// with the keyboard and screen readers, and keep every answer in the page for search engines.
export default function FaqSection({ id, eyebrow, title, items }) {
  return (
    <section id={id} className="faq" aria-labelledby={`${id}-h`}>
      <div className="faq-in">
        <div className="faq-head">
          {eyebrow ? <p className="glance-eyebrow">{eyebrow}</p> : null}
          <h2 id={`${id}-h`} className="glance-h">{title}</h2>
        </div>
        <div className="faq-list">
          {items.map((it, i) => (
            <details key={it.q} className="faq-item" open={i === 0}>
              <summary>
                <h3>{it.q}</h3>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <div className="faq-a">
                <p>{it.a}</p>
                {it.link ? <Link to={it.link.to}>{it.link.label} →</Link> : null}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
