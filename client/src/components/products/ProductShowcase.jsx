import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Stage3D from '../three/Stage3D.jsx';
import { Icon } from './Icon.jsx';
import { prefersReducedMotion } from '../../lib/env.js';

gsap.registerPlugin(ScrollTrigger);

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
