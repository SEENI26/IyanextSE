import React from 'react';

// "All six projects at a glance" on the Portfolio page, as a bento grid: the GleeDesks School ERP
// card is featured (dark, with its schools count and modules), two half-width cards sit beside it,
// and the others share the row below. Always visible, so visitors, search engines and AI
// assistants read every project without clicking through the wall above it.
// Text in [BRACKETS] is a placeholder still to be written and is never shown.
const clean = (x) => (typeof x === 'string' ? x.replace(/\s*\[[^\]]*\]/g, '').trim() : '');

export default function ProjectsSection({ id, eyebrow, title, items }) {
  const list = items
    .map((it) => ({ ...it, title: clean(it.title), kind: clean(it.kind), client: clean(it.client), text: clean(it.text) }))
    .filter((it) => it.title);
  // Featured card, two half-width cards, then the rest share the last row: thirds for three, quarters for four.
  const small = list.length - 3 === 3 ? 'pj-third' : 'pj-q';
  const size = (it, i) => (it.featured ? 'pj-feat' : i < 3 ? 'pj-half' : small);
  return (
    <section id={id} className="pj" aria-labelledby={`${id}-h`}>
      <div className="pj-in">
        <div className="pj-head">
          {eyebrow ? <p className="pj-eyebrow">{eyebrow}</p> : null}
          <h2 id={`${id}-h`} className="pj-h">{title}</h2>
        </div>
        <div className="pj-grid">
          {list.map((it, i) => (
            <article key={it.title} className={`pj-card ${size(it, i)}`}>
              <ul className="pj-tags">
                {it.kind ? <li className="pj-chip">{it.kind}</li> : null}
                {it.own ? <li className="pj-own">{it.client}</li> : null}
              </ul>
              <h3 className="pj-title">{it.title}</h3>
              {it.featured ? (
                <p className="pj-stat">
                  <span className="pj-num">{it.featured.stat}</span>
                  <span className="pj-cap">{it.featured.caption}</span>
                </p>
              ) : null}
              {it.text ? <p className="pj-text">{it.text}</p> : null}
              {it.featured ? (
                <ul className="pj-mods">
                  {it.featured.modules.map((m) => <li key={m} className="pj-mod">{m}</li>)}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
