import React from 'react';
import { approved } from '../content/testimonials.js';

// Draws nothing until real, approved quotes exist in content/testimonials.js, so no empty heading
// ever reaches the page. Deliberately no star ratings and no review markup.
export default function Testimonials({ title = 'What clients say' }) {
  const items = approved();
  if (!items.length) return null;
  return (
    <section className="tm" aria-labelledby="tm-h">
      <div className="tm-in">
        <h2 id="tm-h" className="tm-h">{title}</h2>
        <ul className="tm-list">
          {items.map((t) => (
            <li key={t.name + t.quote.slice(0, 12)}>
              <figure className="tm-card">
                <blockquote>{t.quote}</blockquote>
                <figcaption><strong>{t.name}</strong>{t.role || t.org ? <span>{[t.role, t.org].filter(Boolean).join(', ')}</span> : null}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
