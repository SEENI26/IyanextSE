import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '../components/products/Icon.jsx';
import ProductEnquiry from '../components/products/ProductEnquiry.jsx';
import ScreenCarousel from '../components/products/ScreenCarousel.jsx';
import HotelShowcase from '../components/products/hotel/HotelShowcase.jsx';
import RestaurantTour from '../components/products/RestaurantTour.jsx';
import FaqSection from '../components/seo/FaqSection.jsx';
import { PRODUCTS, PRODUCT_BY_PATH, productPath } from '../content/products.js';
import { SITE, breadcrumbTrail } from '../seo.js';
import BrandIcon from '../components/BrandIcon.jsx';
import CallButton from '../components/CallButton.jsx';
import '../styles/pages/products.css';
import '../styles/pages/product-detail.css';

// One page per product (/products/<slug>), drawn from content/products.js. No 3D here: the page
// is text, real screenshots and a form, so it stays light on phones.

const PHONE = SITE.phones[0];
const tel = 'tel:' + PHONE.replace(/[^\d+]/g, '');
const whatsapp = (p) => `${SITE.whatsapp}?text=${encodeURIComponent(`Hello IYANEXT, I would like to know more about ${p.name}.`)}`;

function Breadcrumb({ pathname }) {
  const trail = breadcrumbTrail(pathname);
  return (
    <nav className="pd-crumbs" aria-label="Breadcrumb">
      <ol>
        {trail.map((c, i) => (
          <li key={c.path}>
            {i < trail.length - 1 ? <Link to={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function ProductDetailPage() {
  const { pathname } = useLocation();
  const p = PRODUCT_BY_PATH[pathname.replace(/\/+$/, '')] || PRODUCTS[0];
  const others = PRODUCTS.filter((x) => x.slug !== p.slug);
  const [lead, ...rest] = p.shots;

  return (
    <div className="pd" data-product={p.slug}>
      <section className="pd-hero">
        <div className="pd-in pd-hero-in">
          <div className="pd-hero-text">
            <Breadcrumb pathname={productPath(p)} />
            <p className="pd-eyebrow">{p.name}</p>
            <h1 className="pd-h1">{p.h1}</h1>
            <p className="pd-lead">{p.intro}</p>
            <div className="pl-actions pd-actions">
              <a className="pl-btn pl-btn-primary" href="#enquire">
                Send an enquiry
                <Icon name="arrowRight" size={18} />
              </a>
              <a className="pl-btn pl-btn-ghost" href={whatsapp(p)} target="_blank" rel="noopener noreferrer">
                <BrandIcon name="whatsapp" />
                WhatsApp {PHONE}
              </a>
              <CallButton />
            </div>
          </div>
          <aside className="pl-card pl-facts pd-facts" aria-label={`${p.name} at a glance`}>
            <span className="pl-eyebrow">At a glance</span>
            <dl>
              {p.facts.map((x) => (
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

      <section className="pd-sec" aria-labelledby="pd-fit-h">
        <div className="pd-in">
          <h2 id="pd-fit-h" className="pd-h2">Who it is for, and what it fixes</h2>
          <div className="pd-two">
            <div className="pd-panel rv">
              <h3>Who it is for</h3>
              <p>{p.who}</p>
            </div>
            <div className="pd-panel rv">
              <h3>The problem it solves</h3>
              <p>{p.problem}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pd-sec pd-sec-tint" aria-labelledby="pd-feat-h">
        <div className="pd-in">
          <p className="pd-eyebrow">Features</p>
          <h2 id="pd-feat-h" className="pd-h2">What {p.short} does</h2>
          <ul className="pd-features">
            {p.features.map((f) => (
              <li className="pl-card pd-feat rv" key={f.title}>
                <span className="pl-feat-ico"><Icon name={f.icon} size={22} /></span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {p.key === 'rest' ? (
        <section className="pd-sec" aria-labelledby="pd-model-h">
          <div className="pd-in">
            <p className="pd-eyebrow">3D tour</p>
            <h2 id="pd-model-h" className="pd-h2">Walk through the restaurant</h2>
            <RestaurantTour />
          </div>
        </section>
      ) : null}

      {/* The 3D tour loads its scene only when it scrolls near the viewport. */}
      {p.tour === 'hotel' ? <HotelShowcase /> : null}

      {p.guide ? (
        <section className="pd-sec pd-guide" aria-labelledby="pd-guide-h">
          <div className="pd-in">
            <p className="pd-eyebrow">{p.guide.eyebrow}</p>
            <h2 id="pd-guide-h" className="pd-h2">{p.guide.title}</h2>
            <p className="pd-answer">{p.guide.answer}</p>
            <h3 className="pd-guide-sub">{p.guide.stepsTitle}</h3>
            <ol className="pd-steps">
              {p.guide.steps.map((st, k) => (
                <li className="pd-step rv" key={st.title}>
                  <span className="pd-step-n" aria-hidden="true">{String(k + 1).padStart(2, '0')}</span>
                  <h4>{st.title}</h4>
                  <p>{st.text}</p>
                </li>
              ))}
            </ol>
            <div className="pd-qa">
              {p.guide.qa.map((x) => (
                <div className="pd-qa-item rv" key={x.q}>
                  <h3>{x.q}</h3>
                  <p>{x.a}</p>
                </div>
              ))}
            </div>
            <div className="pd-panel pd-guide-fit">
              <p>{p.guide.fit}</p>
              <a className="pl-btn pl-btn-primary" href="#enquire">
                Ask for a demo
                <Icon name="arrowRight" size={18} />
              </a>
            </div>
          </div>
        </section>
      ) : null}

      {lead ? (
        <section className="pd-sec" aria-labelledby="pd-shots-h">
          <div className="pd-in">
            <p className="pd-eyebrow">On the screen</p>
            <h2 id="pd-shots-h" className="pd-h2">{p.short}, as it really looks</h2>
            {p.gallery === 'carousel' ? <ScreenCarousel shots={p.shots} label={`${p.name} screens`} /> : (<>
            <figure className="pd-shot pd-shot-wide rv">
              <img src={lead.src} alt={lead.alt} width={lead.width} height={lead.height} loading="lazy" decoding="async" />
              <figcaption>{lead.caption}</figcaption>
            </figure>
            {rest.length ? (
              <div className={'pd-shots' + (rest.every((s) => s.width > s.height) ? ' pd-shots-land' : '')}>
                {rest.map((s) => (
                  <figure className={'pd-shot rv' + (s.wide ? ' pd-shot-wide' : '')} key={s.src}>
                    <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" decoding="async" />
                    <figcaption>{s.caption}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
            </>)}
          </div>
        </section>
      ) : null}

      {p.site ? (
        <section className="pd-sec pd-sec-tint" aria-labelledby="pd-site-h">
          <div className="pd-in pd-site">
            <div>
              <h2 id="pd-site-h" className="pd-h2">{p.short} on the web</h2>
              <p>{p.site.text}</p>
            </div>
            <a className="pl-btn pl-btn-primary" href={p.site.href} target="_blank" rel="noopener noreferrer">
              Visit {p.site.label}
              <Icon name="arrowUpRight" size={18} />
            </a>
          </div>
        </section>
      ) : null}

      <section className="pd-sec" aria-labelledby="pd-rel-h">
        <div className="pd-in">
          <h2 id="pd-rel-h" className="pd-h2">Related</h2>
          <ul className="pd-related">
            <li className="pd-panel">
              <span className="pd-kind">Solution</span>
              <Link to={`/solutions?industry=${p.solution.industry}#district`}>{p.solution.label} →</Link>
            </li>
            {p.portfolio ? (
              <li className="pd-panel">
                <span className="pd-kind">Portfolio</span>
                <Link to={`/portfolio?project=${p.portfolio.key}`}>{p.portfolio.label} →</Link>
              </li>
            ) : null}
            <li className="pd-panel">
              <span className="pd-kind">All products</span>
              <Link to="/products#all-products">Compare all five products →</Link>
            </li>
          </ul>
          <nav className="pd-others" aria-label="Other products">
            <span className="pd-kind">Other products</span>
            <ul>
              {others.map((o) => <li key={o.slug}><Link to={productPath(o)}>{o.name}</Link></li>)}
            </ul>
          </nav>
        </div>
      </section>

      <FaqSection id="faq" eyebrow="Questions" title={`${p.short}: common questions`} items={p.faqs} />

      <section id="enquire" className="pd-sec pd-sec-tint pd-enquire" aria-labelledby="pd-enq-h">
        <div className="pd-in pd-enq">
          <div className="pd-enq-side">
            <p className="pd-eyebrow">Enquire</p>
            <h2 id="pd-enq-h" className="pd-h2">Ask about {p.short}</h2>
            <p>Tell us a little about your {p.slug === 'school-erp' ? 'school' : 'business'} and what you need. We will read it and reply by email.</p>
            <ul className="pd-contact">
              <li><span className="pd-kind pd-kind-brand"><BrandIcon name="whatsapp" size={16} />WhatsApp</span><a href={whatsapp(p)} target="_blank" rel="noopener noreferrer">{PHONE}</a></li>
              <li><span className="pd-kind pd-kind-brand"><Icon name="phone" size={16} />Phone</span><a href={tel}>{PHONE}</a></li>
              <li><span className="pd-kind">Email</span><a href={'mailto:' + SITE.email}>{SITE.email}</a></li>
            </ul>
          </div>
          <div className="pd-panel pd-form-wrap">
            <ProductEnquiry product={p} />
          </div>
        </div>
      </section>
    </div>
  );
}
