import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Stage3D from '../three/Stage3D.jsx';
import { prefersReducedMotion } from '../../lib/env.js';

gsap.registerPlugin(ScrollTrigger);

// Line icons, drawn on a 24px grid.
const ICONS = {
  userPlus: <><path d="M15 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><path d="M19 8v6M22 11h-6" /></>,
  wallet: <><path d="M20 7V6a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6" /><path d="M16.5 14h.01" /></>,
  calendarCheck: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M9 15.5l2 2 4-4" /></>,
  fileText: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h6" /></>,
  receipt: <><path d="M5 2v20l2.5-1.5L10 22l2-1.5 2 1.5 2.5-1.5L19 22V2l-2.5 1.5L14 2l-2 1.5L10 2 7.5 3.5z" /><path d="M9 8h6M9 12h6M9 16h4" /></>,
  barcode: <path d="M4 5v14M7.5 5v14M11 5v14M14 5v14M17 5v14M20 5v14" />,
  box: <><path d="M21 8l-9-5-9 5v8l9 5 9-5z" /><path d="M3 8l9 5 9-5M12 13v8" /></>,
  wifiOff: <><path d="M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.7M19 13a10 10 0 0 0-2.2-1.6M2 8.8a15 15 0 0 1 4.2-2.6M22 8.8a15 15 0 0 0-11.3-3.7" /><path d="M12 20h.01" /></>,
  cloud: <path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z" />,
  bag: <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><path d="M3 6h18M16 10a4 4 0 0 1-8 0" /></>,
  ruler: <><path d="M21.3 15.3 8.7 2.7a1 1 0 0 0-1.4 0L2.7 7.3a1 1 0 0 0 0 1.4l12.6 12.6a1 1 0 0 0 1.4 0l4.6-4.6a1 1 0 0 0 0-1.4z" /><path d="M7.5 10.5l2-2M10.5 13.5l2-2M13.5 16.5l2-2" /></>,
  scissors: <><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" /></>,
  calendar: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  utensils: <><path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20" /><path d="M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7" /></>,
  globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>,
  bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" /></>,
  tag: <><path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z" /><path d="M7.5 7.5h.01" /></>,
  bookmark: <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  bed: <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />,
  check: <path d="M20 6 9 17l-5-5" />,
  undo: <><path d="M9 14 4 9l5-5" /><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" /></>,
  layers: <path d="m12 2 9 5-9 5-9-5zM3 12l9 5 9-5M3 17l9 5 9-5" />,
  building: <><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
  devices: <><rect x="2" y="4" width="14" height="10" rx="2" /><path d="M2 18h10" /><rect x="16" y="9" width="6" height="12" rx="1.5" /></>,
  wifi: <><path d="M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M2 8.8a15 15 0 0 1 20 0" /><path d="M12 20h.01" /></>,
  code: <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
};

export function Icon({ name, size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name] || ICONS.check}
    </svg>
  );
}

// A value still waiting on real information is written in [SQUARE BRACKETS]; those are left out.
const known = (x) => typeof x === 'string' && x.length > 0 && x[0] !== '[';

/**
 * The stand on the Products page: info card and actions, the 3D product, the
 * facts card, and the feature grid. `children` is the CSS version of the
 * product, shown when the browser has no WebGL.
 */
export default function ProductShowcase({ product, children }) {
  const root = useRef(null);
  const firstKey = useRef(null);
  const reduced = prefersReducedMotion();

  const features = (product.f || []).map((text, i) => ({ text, icon: (product.icons || [])[i] })).filter((x) => known(x.text));
  const facts = [
    { label: 'Category', value: product.cat, icon: 'layers' },
    { label: 'Industry', value: product.industry, icon: 'building' },
    { label: 'Built for', value: product.who, icon: 'users' },
    { label: 'Platform', value: product.platform, icon: 'devices' },
    { label: 'Works', value: product.works, icon: 'wifi' },
    { label: 'Deployment', value: product.deploy, icon: 'cloud' },
    { label: 'Technology', value: product.tech, icon: 'code' },
  ].filter((x) => known(x.value))
    // "Hotels" as both industry and audience says the same thing twice.
    .filter((x) => !(x.label === 'Built for' && String(x.value).toLowerCase() === String(product.industry || '').toLowerCase()));

  const scene = useMemo(
    () => ({ k: product.k, name: product.name, tag: product.tag, acc: product.acc, shot: product.shot, phones: product.phones, screen: product.screen }),
    [product.k, product.name, product.tag, product.acc, product.shot, product.phones, product.screen]
  );

  // Cards rise in when the stand first scrolls into view, and again when the product changes.
  useLayoutEffect(() => {
    if (reduced) return undefined;
    const first = firstKey.current == null || firstKey.current === product.k;
    if (firstKey.current == null) firstKey.current = product.k;
    const ctx = gsap.context(() => {
      gsap.from('.pl-anim', { autoAlpha: 0, y: 24, duration: 0.7, ease: 'power3.out', stagger: 0.08, clearProps: 'opacity,visibility,transform' });
      gsap.from('.pl-feat', {
        autoAlpha: 0, y: 28, duration: 0.6, ease: 'power3.out', stagger: 0.07, clearProps: 'opacity,visibility,transform',
        scrollTrigger: first ? { trigger: '.pl-features', start: 'top 92%', once: true } : undefined,
      });
    }, root);
    return () => ctx.revert();
  }, [product.k, reduced]);

  // "Explore project" brings this product's screens, further down the page, into view.
  const explore = (e) => {
    const el = document.querySelector(product.explore);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div ref={root} className="pl-show" style={{ '--acc': product.acc, '--glow': product.glow }}>
      <div className="pl-col-info">
        <article className="pl-card pl-info pl-anim">
          <span className="pl-eyebrow">{product.tag}</span>
          <h2 className="pl-name">{product.name}</h2>
          <p className="pl-sum">{product.sum}</p>
        </article>
        <div className="pl-actions pl-anim">
          {product.live ? (
            <a className="pl-btn pl-btn-primary" href={product.live.href} target="_blank" rel="noopener noreferrer">
              View live project
              <Icon name="arrowUpRight" size={18} />
            </a>
          ) : product.explore ? (
            <a className="pl-btn pl-btn-primary" href={product.explore} onClick={explore}>
              Explore project
              <Icon name="arrowRight" size={18} />
            </a>
          ) : (
            <Link className="pl-btn pl-btn-primary" to="/contact">
              Request a demo
              <Icon name="arrowRight" size={18} />
            </Link>
          )}
          {product.caseKey ? (
            <Link className="pl-btn pl-btn-ghost" to={'/portfolio?project=' + product.caseKey}>
              Explore case study
              <Icon name="arrowRight" size={18} />
            </Link>
          ) : null}
          {product.live || product.explore ? <Link className="pl-link" to="/contact">Request a demo</Link> : null}
          {product.page ? <Link className="pl-link" to={product.page}>Full {product.name} details →</Link> : null}
        </div>
      </div>

      <Stage3D
        scene="product"
        sceneProps={{ product: scene }}
        className="pl-stage"
        overlay={(
          <span className="pl-caption">
            {product.screen ? <span className="pl-note">Sample screen, for illustration</span> : null}
            <span className="pl-hint" aria-hidden="true">Move the pointer to turn it</span>
          </span>
        )}
      >
        {children}
      </Stage3D>

      <aside className="pl-card pl-facts pl-anim" aria-label={product.name + ' at a glance'}>
        <span className="pl-eyebrow">At a glance</span>
        <dl>
          {facts.map((x) => (
            <div className="pl-fact" key={x.label}>
              <span className="pl-fact-ico"><Icon name={x.icon} size={18} /></span>
              <dt>{x.label}</dt>
              <dd>{x.value}</dd>
            </div>
          ))}
        </dl>
      </aside>

      {features.length ? (
        <ul className="pl-features" aria-label={product.name + ' features'}>
          {features.map((x, i) => (
            <li className="pl-card pl-feat" key={x.text}>
              <span className="pl-feat-ico"><Icon name={x.icon} size={22} /></span>
              <span className="pl-feat-text">{x.text}</span>
              <span className="pl-feat-num" aria-hidden="true">{'0' + (i + 1)}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
