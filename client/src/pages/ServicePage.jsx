import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '../components/products/Icon.jsx';
import FaqSection from '../components/seo/FaqSection.jsx';
import Testimonials from '../components/Testimonials.jsx';
import { SERVICE_PAGES, SERVICE_BY_PATH, servicePath } from '../content/service-pages.js';
import { SITE, breadcrumbTrail } from '../seo.js';
import BrandIcon from '../components/BrandIcon.jsx';
import '../styles/pages/products.css';
import '../styles/pages/product-detail.css';
import '../styles/pages/case-study.css';
import '../styles/pages/service-page.css';

// One page per service (/services/<slug>), drawn from content/service-pages.js.
const PHONE = SITE.phones[0];
const tel = 'tel:' + PHONE.replace(/[^\d+]/g, '');

export default function ServicePage() {
  const { pathname } = useLocation();
  const s = SERVICE_BY_PATH[pathname.replace(/\/+$/, '')] || SERVICE_PAGES[0];
  const trail = breadcrumbTrail(servicePath(s));
  const wa = `${SITE.whatsapp}?text=${encodeURIComponent(`Hello IYANEXT, I would like to talk about ${s.name}.`)}`;
  // Section backgrounds alternate, so what follows depends on how many optional sections show.
  const tintRelated = Boolean(s.examples) !== Boolean(s.showcase);
  const others = SERVICE_PAGES.filter((x) => x.slug !== s.slug);

  return (
    <div className="pd sv" data-service={s.slug}>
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
            <p className="pd-eyebrow">{s.name}</p>
            <h1 className="pd-h1">{s.h1}</h1>
            <p className="pd-lead">{s.intro}</p>
            <div className="pl-actions pd-actions">
              <Link className="pl-btn pl-btn-primary" to="/contact">Send an enquiry<Icon name="arrowRight" size={18} /></Link>
              <a className="pl-btn pl-btn-ghost" href={wa} target="_blank" rel="noopener noreferrer"><BrandIcon name="whatsapp" />WhatsApp {PHONE}</a>
              <a className="pl-link" href={tel}>Call {PHONE}</a>
            </div>
          </div>
          <aside className="pl-card pl-facts pd-facts" aria-label={`${s.name}: who it is for`}>
            <span className="pl-eyebrow">Who it is for</span>
            <p className="sv-who">{s.who}</p>
            {s.whoMore ? <p className="sv-who-more">{s.whoMore}</p> : null}
          </aside>
        </div>
      </section>

      <section className="pd-sec" aria-labelledby="sv-inc-h">
        <div className="pd-in">
          <h2 id="sv-inc-h" className="pd-h2">What is included</h2>
          <ul className="sv-inc">
            {s.included.map((x) => (
              <li className="pl-card sv-inc-item rv" key={x.title}>
                <span className="sv-tick" aria-hidden="true"><Icon name="check" size={18} /></span>
                <div><h3>{x.title}</h3><p>{x.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {s.showcase ? (
        <section className="pd-sec pd-sec-tint" aria-labelledby="sv-show-h">
          <div className="pd-in sv-show">
            <div className="sv-show-text">
              <p className="pd-eyebrow">{s.showcase.eyebrow}</p>
              <h2 id="sv-show-h" className="pd-h2">{s.showcase.heading}</h2>
              <p>{s.showcase.text}</p>
              <ul className="sv-show-points">
                {s.showcase.points.map((x) => <li key={x}><Icon name="check" size={18} /><span>{x}</span></li>)}
              </ul>
              {s.showcase.link ? (
                <a className="pl-btn pl-btn-primary" href={s.showcase.link.href} target="_blank" rel="noopener noreferrer">{s.showcase.link.label}<Icon name="arrowUpRight" size={18} /></a>
              ) : null}
            </div>
            <div className="sv-show-shots rv">
              {s.showcase.shots.map((x) => <img key={x.src} src={x.src} alt={x.alt} width={x.width} height={x.height} loading="lazy" decoding="async" />)}
              <img className="sv-show-phone" src={s.showcase.phone.src} alt={s.showcase.phone.alt} width={s.showcase.phone.width} height={s.showcase.phone.height} loading="lazy" decoding="async" />
            </div>
          </div>
        </section>
      ) : null}

      {s.examples ? (
        <section className={'pd-sec' + (s.showcase ? '' : ' pd-sec-tint')} aria-labelledby="sv-ex-h">
          <div className="pd-in">
            <h2 id="sv-ex-h" className="pd-h2">{s.examples.heading}</h2>
            <p className="sv-note">{s.examples.note}</p>
            <div className="sv-ex">
              {s.examples.items.map((x) => (
                <div className="pd-panel rv" key={x.title}><h3>{x.title}</h3><p>{x.text}</p></div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className={'pd-sec' + (tintRelated ? '' : ' pd-sec-tint')} aria-labelledby="sv-how-h">
        <div className="pd-in">
          <h2 id="sv-how-h" className="pd-h2">How a project starts</h2>
          <ol className="pd-steps sv-steps">
            {s.steps.map((st, k) => (
              <li className="pd-step rv" key={st.title}>
                <span className="pd-step-n" aria-hidden="true">{String(k + 1).padStart(2, '0')}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={'pd-sec' + (tintRelated ? ' pd-sec-tint' : '')} aria-labelledby="sv-rel-h">
        <div className="pd-in">
          <h2 id="sv-rel-h" className="pd-h2">Related work</h2>
          <ul className="sv-rel">
            {s.related.map((r) => (
              <li className="pl-card sv-rel-item rv" key={r.title}>
                {r.img ? <img src={r.img.src} alt={r.img.alt} width={r.img.width} height={r.img.height} loading="lazy" decoding="async" /> : null}
                <span className="pd-kind">{r.kind}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <Link to={r.to}>{r.example ? 'See the concept' : 'Read more'} →</Link>
              </li>
            ))}
          </ul>
          {s.alsoSee ? <p className="sv-also">{s.alsoSee.text} <Link to={s.alsoSee.to}>{s.alsoSee.label} →</Link></p> : null}
        </div>
      </section>

      <Testimonials />

      <FaqSection id="faq" eyebrow="Questions" title={`${s.name}: common questions`} items={s.faqs} />

      <section className="pd-sec pd-sec-tint" aria-labelledby="sv-cta-h">
        <div className="pd-in pd-site">
          <div>
            <h2 id="sv-cta-h" className="pd-h2">Tell us what you want to build</h2>
            <p>You do not need a finished brief. We reply by email with our questions.</p>
          </div>
          <div className="pl-actions">
            <Link className="pl-btn pl-btn-primary" to="/contact">Send an enquiry<Icon name="arrowRight" size={18} /></Link>
            <a className="pl-btn pl-btn-ghost" href={wa} target="_blank" rel="noopener noreferrer"><BrandIcon name="whatsapp" />WhatsApp {PHONE}</a>
          </div>
        </div>
      </section>

      <section className="pd-sec" aria-labelledby="sv-oth-h">
        <div className="pd-in">
          <h2 id="sv-oth-h" className="pd-h2">Other services</h2>
          <ul className="sv-oth">
            {others.map((o) => <li key={o.slug}><Link to={servicePath(o)}>{o.name}</Link></li>)}
            <li><Link to="/services">All twelve services</Link></li>
          </ul>
        </div>
      </section>
    </div>
  );
}
