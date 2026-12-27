import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '../components/products/Icon.jsx';
import Testimonials from '../components/Testimonials.jsx';
import { CASE_STUDIES, CASE_BY_PATH, casePath } from '../content/case-studies.js';
import { SITE, breadcrumbTrail } from '../seo.js';
import BrandIcon from '../components/BrandIcon.jsx';
import '../styles/pages/products.css';
import '../styles/pages/product-detail.css';
import '../styles/pages/case-study.css';

// One page per case study (/portfolio/<slug>), drawn from content/case-studies.js.
// A section appears only when its facts exist.

const PHONE = SITE.phones[0];
const tel = 'tel:' + PHONE.replace(/[^\d+]/g, '');

export default function CaseStudyPage() {
  const { pathname } = useLocation();
  const c = CASE_BY_PATH[pathname.replace(/\/+$/, '')] || CASE_STUDIES[0];
  const trail = breadcrumbTrail(casePath(c));
  const wa = `${SITE.whatsapp}?text=${encodeURIComponent('Hello IYANEXT, I read the ' + c.name + ' case study and would like to talk about a project.')}`;
  const others = CASE_STUDIES.filter((x) => x.slug !== c.slug);

  return (
    <div className="pd cs" data-case={c.slug}>
      <section className="pd-hero">
        <div className="pd-in pd-hero-in">
          <div className="pd-hero-text">
            <nav className="pd-crumbs" aria-label="Breadcrumb">
              <ol>
                {trail.map((t, i) => (
                  <li key={t.path}>{i < trail.length - 1 ? <Link to={t.path}>{t.name}</Link> : <span aria-current="page">{t.name}</span>}</li>
                ))}
              </ol>
            </nav>
            <p className="pd-eyebrow">Case study · {c.kind}</p>
            <h1 className="pd-h1">{c.h1}</h1>
            <p className="pd-lead">{c.lead}</p>
            <div className="pl-actions pd-actions">
              <a className="pl-btn pl-btn-primary" href={c.link.href} target="_blank" rel="noopener noreferrer">
                Visit {c.link.label}
                <Icon name="arrowUpRight" size={18} />
              </a>
              <Link className="pl-btn pl-btn-ghost" to="/contact">Start a project like this</Link>
            </div>
          </div>
          <aside className="pl-card pl-facts pd-facts" aria-label={`${c.name} at a glance`}>
            <span className="pl-eyebrow">At a glance</span>
            <dl>
              {c.facts.map((x) => (
                <div className="pl-fact" key={x.label}>
                  <span className="pl-fact-ico"><Icon name={x.icon} size={18} /></span>
                  <dt>{x.label}</dt>
                  <dd>{x.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="pd-sec" aria-labelledby="cs-story-h">
        <div className="pd-in">
          <h2 id="cs-story-h" className="pd-h2">The story</h2>
          <div className={'pd-two' + (c.problem ? '' : ' cs-one')}>
            {c.problem ? (
              <div className="pd-panel rv">
                <h3>What was needed</h3>
                <p>{c.problem}</p>
              </div>
            ) : null}
            <div className="pd-panel rv">
              <h3>What we built</h3>
              <ul className="cs-list">
                {c.built.map((b) => <li key={b}>{b}</li>)}
              </ul>
              {c.website ? <p className="cs-more">{c.website}</p> : null}
            </div>
          </div>
        </div>
      </section>

      {c.result ? (
        <section className="pd-sec pd-sec-tint" aria-labelledby="cs-result-h">
          <div className="pd-in">
            <h2 id="cs-result-h" className="pd-h2">{c.result.heading}</h2>
            <p className="pd-answer">{c.result.text}</p>
          </div>
        </section>
      ) : null}

      <section className="pd-sec" aria-labelledby="cs-shots-h">
        <div className="pd-in">
          <p className="pd-eyebrow">On the screen</p>
          <h2 id="cs-shots-h" className="pd-h2">{c.name}, as it really looks</h2>
          <div className="cs-shots">
            {c.shots.map((s) => (
              <figure className={'pd-shot rv' + (s.wide ? ' pd-shot-wide' : '')} key={s.src}>
                <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" decoding="async" />
                {s.caption ? <figcaption>{s.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="pd-sec pd-sec-tint" aria-labelledby="cs-next-h">
        <div className="pd-in pd-site">
          <div>
            <h2 id="cs-next-h" className="pd-h2">Want something like this?</h2>
            <p>Tell us what you are building. You do not need a finished brief.</p>
          </div>
          <div className="pl-actions">
            <Link className="pl-btn pl-btn-primary" to="/contact">Send an enquiry<Icon name="arrowRight" size={18} /></Link>
            <a className="pl-btn pl-btn-ghost" href={wa} target="_blank" rel="noopener noreferrer"><BrandIcon name="whatsapp" />WhatsApp {PHONE}</a>
            <a className="pl-link" href={tel}>Call {PHONE}</a>
          </div>
        </div>
      </section>

      <section className="pd-sec" aria-labelledby="cs-more-h">
        <div className="pd-in">
          <h2 id="cs-more-h" className="pd-h2">More work</h2>
          <ul className="pd-related">
            {others.map((o) => (
              <li className="pd-panel" key={o.slug}><span className="pd-kind">Case study</span><Link to={casePath(o)}>{o.name} →</Link></li>
            ))}
            <li className="pd-panel"><span className="pd-kind">Portfolio</span><Link to="/portfolio">All projects →</Link></li>
          </ul>
        </div>
      </section>
    </div>
  );
}
