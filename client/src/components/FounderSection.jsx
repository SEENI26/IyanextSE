import React from 'react';
import BrandIcon from './BrandIcon.jsx';

// "Meet the founder" on the About page: the portrait with an offset gradient outline and a name
// badge, beside the name, role, bio, skill chips and the LinkedIn and email buttons.
const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function FounderSection({ founder, headingId }) {
  const f = founder;
  const [lead, ...rest] = f.bio;
  const links = f.links.filter((l) => l.href);
  return (
    <div className="fd">
      <div className="fd-in">
        <div className="fd-media">
          <picture>
            {f.photo.avif ? <source type="image/avif" srcSet={f.photo.avif} /> : null}
            {f.photo.webp ? <source type="image/webp" srcSet={f.photo.webp} /> : null}
            <img className="fd-photo" src={f.photo.jpg} width={f.photo.width} height={f.photo.height} alt={f.photo.alt} loading="lazy" decoding="async" />
          </picture>
          <div className="fd-badge">
            <span className="fd-dot" aria-hidden="true" />
            <span>
              <span className="fd-badge-name">IYANEXT</span>
              <span className="fd-badge-role">{f.title}</span>
            </span>
          </div>
        </div>
        <div className="fd-text">
          <p className="fd-eyebrow">Meet the founder</p>
          <h2 id={headingId} className="fd-name">{f.name}</h2>
          <p className="fd-role">{f.title}</p>
          <p className="fd-lead">{lead}</p>
          {rest.map((para, n) => <p key={n} className="fd-body">{para}</p>)}
          {f.skills && f.skills.length ? (
            <ul className="fd-chips">{f.skills.map((s) => <li key={s} className="fd-chip">{s}</li>)}</ul>
          ) : null}
          {links.length ? (
            <ul className="fd-actions">
              {links.map((link, n) => {
                const ext = link.href.startsWith('http');
                return (
                  <li key={link.label}>
                    <a className={`fd-btn ${n === 0 ? 'fd-btn-solid' : 'fd-btn-outline'}`} href={link.href} target={ext ? '_blank' : undefined} rel={ext ? 'noopener noreferrer' : undefined}>
                      {link.brand ? <BrandIcon name={link.brand} /> : null}{link.label}{ext ? <Arrow /> : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}
