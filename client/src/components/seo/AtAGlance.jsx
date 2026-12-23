import React from 'react';
import { Link } from 'react-router-dom';

// A plain, always-visible list of everything an interactive section shows one item at a time.
// Visitors can scan it without clicking, and search engines and AI assistants read every item.
// Text in [BRACKETS] is a placeholder still to be written and is never shown.
const clean = (x) => (typeof x === 'string' ? x.replace(/\s*\[[^\]]*\]/g, '').trim() : '');

export default function AtAGlance({ id, eyebrow, title, intro, items }) {
  const list = items
    .map((it) => ({
      ...it,
      title: clean(it.title),
      meta: clean(it.meta),
      text: clean(it.text),
      points: (it.points || []).map(clean).filter(Boolean),
      rows: (it.rows || []).map((r) => ({ label: r.label, value: clean(r.value) })).filter((r) => r.value),
    }))
    .filter((it) => it.title);
  return (
    <section id={id} className="glance" aria-labelledby={`${id}-h`}>
      <div className="glance-in">
        {eyebrow ? <p className="glance-eyebrow">{eyebrow}</p> : null}
        <h2 id={`${id}-h`} className="glance-h">{title}</h2>
        {intro ? <p className="glance-intro">{intro}</p> : null}
        <ul className="glance-grid">
          {list.map((it) => (
            <li key={it.title} className="glance-card">
              <h3>{it.href ? <Link to={it.href}>{it.title}</Link> : it.title}</h3>
              {it.meta ? <p className="glance-meta">{it.meta}</p> : null}
              {it.text ? <p className="glance-text">{it.text}</p> : null}
              {it.rows.length ? (
                <dl className="glance-rows">
                  {it.rows.map((r) => (
                    <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>
                  ))}
                </dl>
              ) : null}
              {it.points.length ? (
                <ul className="glance-points">{it.points.map((p) => <li key={p}>{p}</li>)}</ul>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
