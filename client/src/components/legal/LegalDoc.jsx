import React, { useMemo } from 'react';
import '../../styles/pages/legal.css';

// Renders the small piece of Markdown the legal pages use: one "# Title", a
// "**Last updated: ...**" line, "## " section headings, "- " lists, paragraphs,
// **bold**, and lines ending in two spaces as line breaks. Email addresses and
// https:// addresses become links. The text itself lives in src/content/*.md.

const slugify = (s) => s.toLowerCase().replace(/^\d+\.\s*/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function parse(md) {
  const doc = { title: '', updated: '', intro: [], sections: [] };
  let blocks = doc.intro;
  const chunks = md.replace(/\r/g, '').split(/\n{2,}/);
  chunks.forEach((raw) => {
    const chunk = raw.replace(/\s+$/, '');
    if (!chunk.trim()) return;
    if (chunk.startsWith('# ')) { doc.title = chunk.slice(2).trim(); return; }
    if (chunk.startsWith('## ')) {
      const heading = chunk.slice(3).trim();
      const section = { heading, id: slugify(heading), blocks: [] };
      doc.sections.push(section);
      blocks = section.blocks;
      return;
    }
    const updated = chunk.match(/^\*\*(Last updated:[^*]+)\*\*$/);
    if (updated && !doc.updated) { doc.updated = updated[1].trim(); return; }
    const lines = chunk.split('\n');
    if (lines.every((l) => l.startsWith('- '))) {
      blocks.push({ type: 'list', items: lines.map((l) => l.slice(2)) });
      return;
    }
    // Lines ending in two spaces break the line; otherwise lines run together.
    const parts = [];
    lines.forEach((l, i) => {
      parts.push(l.replace(/ {2,}$/, ''));
      if (i < lines.length - 1) parts.push(/ {2,}$/.test(l) ? '\n' : ' ');
    });
    blocks.push({ type: 'p', text: parts.join('') });
  });
  return doc;
}

// **bold**, email addresses and web addresses, inside one line of text.
function inline(text, keyBase) {
  const out = [];
  const re = /\*\*([^*]+)\*\*|([\w.+-]+@[\w-]+\.[\w.-]+)|(https?:\/\/[^\s)]+[^\s).,])/g;
  let last = 0;
  let m;
  let n = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = keyBase + '-' + n++;
    if (m[1]) out.push(<strong key={key}>{m[1]}</strong>);
    else if (m[2]) out.push(<a key={key} href={'mailto:' + m[2]}>{m[2]}</a>);
    else out.push(<a key={key} href={m[3]}>{m[3]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Text({ text, k }) {
  const lines = text.split('\n');
  return lines.map((line, i) => (
    <React.Fragment key={k + '-l' + i}>
      {inline(line, k + '-l' + i)}
      {i < lines.length - 1 ? <br /> : null}
    </React.Fragment>
  ));
}

function Blocks({ blocks, k }) {
  return blocks.map((b, i) => (b.type === 'list' ? (
    <ul key={k + i}>
      {b.items.map((item, j) => <li key={j}><Text text={item} k={k + i + '-' + j} /></li>)}
    </ul>
  ) : (
    <p key={k + i}><Text text={b.text} k={k + i} /></p>
  )));
}

export default function LegalDoc({ source, eyebrow = 'Legal' }) {
  const doc = useMemo(() => parse(source), [source]);
  return (
    <div className="lg">
      <header className="lg-head">
        <div className="lg-wrap">
          <p className="lg-eyebrow">{eyebrow}</p>
          <h1>{doc.title}</h1>
          {doc.updated ? <p className="lg-updated">{doc.updated}</p> : null}
        </div>
      </header>
      <div className="lg-wrap lg-grid">
        <nav className="lg-toc" aria-label="On this page">
          <p className="lg-toc-title">On this page</p>
          <ol>
            {doc.sections.map((s) => (
              <li key={s.id}><a href={'#' + s.id}>{s.heading.replace(/^\d+\.\s*/, '')}</a></li>
            ))}
          </ol>
        </nav>
        <article className="lg-body">
          <div className="lg-intro"><Blocks blocks={doc.intro} k="intro" /></div>
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} className="lg-section">
              <h2>{s.heading}</h2>
              <Blocks blocks={s.blocks} k={s.id} />
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
