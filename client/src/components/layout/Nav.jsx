import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';

// Ported from the IYANEXT design source (Nav.dc.html).
// renderVals() computes everything the markup needs; render() is the markup.
class Nav extends React.Component {
  state = {};

  dotEls = [];
  setWingL = (el) => { this.wingL = el; };
  setCurtain = (el) => { this.curtain = el; };
  setRing = (el) => { this.ring = el; };
  setD0 = (el) => { this.dotEls[0] = el; };
  setD1 = (el) => { this.dotEls[1] = el; };
  setD2 = (el) => { this.dotEls[2] = el; };
  setD3 = (el) => { this.dotEls[3] = el; };
  setD4 = (el) => { this.dotEls[4] = el; };
  // Each mega menu fades down into place when it opens.
  setPanel = (el) => {
  if (el && el.animate && !this.still()) el.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 220, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
  };
  
  still() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  
  componentDidMount() {
  // The bar tightens and lifts once the page has scrolled.
  this._sc = () => {
  const on = (window.scrollY || 0) > 24;
  if (on !== !!(this.state && this.state.sc)) this.setState({ sc: on });
  };
  window.addEventListener('scroll', this._sc, { passive: true });
  this._sc();
  if (this.still()) return;
  if (this.curtain && this.curtain.animate) {
  this.curtain.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(0)', offset: 0.3 }, { transform: 'translateY(-101%)' }], { duration: 850, easing: 'cubic-bezier(0.7, 0, 0.2, 1)' });
  }
  this._anims = [];
  if (this.wingL && this.wingL.animate) {
  // a slow, small wing beat on the eagle in the bar
  this._anims.push(this.wingL.animate([{ transform: 'rotate(-2deg)' }, { transform: 'rotate(2.5deg)' }], { duration: 2600, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' }));
  }
  const fine = typeof matchMedia === 'function' && matchMedia('(pointer: fine)').matches;
  if (!fine) return;
  this._tick = () => {
  let moving = false;
  let px = this.tx;
  let py = this.ty;
  for (let n = 0; n < this._pos.length; n++) {
  const p = this._pos[n];
  const k = n === 0 ? 0.2 : 0.34;
  const nx = p.x + (px - p.x) * k;
  const ny = p.y + (py - p.y) * k;
  if (Math.abs(px - nx) > 0.2 || Math.abs(py - ny) > 0.2) moving = true;
  p.x = nx;
  p.y = ny;
  const el = n === 0 ? this.ring : this.dotEls[n - 1];
  if (el) el.style.transform = 'translate3d(' + nx.toFixed(1) + 'px,' + ny.toFixed(1) + 'px,0)' + (n === 0 ? ' scale(' + (this._big ? 1.7 : 1) + ')' : '');
  px = nx;
  py = ny;
  }
  this._raf = moving ? requestAnimationFrame(this._tick) : 0;
  };
  this._mv = (e) => {
  this.tx = e.clientX;
  this.ty = e.clientY;
  this._big = !!(e.target && e.target.closest && e.target.closest('a,button'));
  if (!this._pos) {
  this._pos = [];
  for (let n = 0; n < 6; n++) this._pos.push({ x: this.tx, y: this.ty });
  if (this.ring) this.ring.style.opacity = '0.9';
  this.dotEls.forEach((el, n) => { if (el) el.style.opacity = String(0.85 - n * 0.14); });
  }
  if (!this._raf) this._raf = requestAnimationFrame(this._tick);
  };
  window.addEventListener('mousemove', this._mv, { passive: true });
  }
  
  componentDidUpdate(prevProps) {
    if (prevProps.routeKey !== this.props.routeKey && (this.state.open || this.state.hov)) this.setState({ open: '', hov: '' });
  }

  componentWillUnmount() {
  if (this._sc) window.removeEventListener('scroll', this._sc);
  if (this._mv) window.removeEventListener('mousemove', this._mv);
  if (this._raf) cancelAnimationFrame(this._raf);
  if (this._anims) this._anims.forEach((a) => { if (a && a.cancel) a.cancel(); });
  }
  
  renderVals() {
  const a = this.props.active ?? 'home';
  const s = this.state || {};
  const open = s.open || '';
  const hov = s.hov || '';
  const i = {};
  ['services', 'solutions', 'products', 'portfolio', 'about', 'contact'].forEach((k) => {
  const on = a === k;
  const lit = !on && (hov === k || open === k);
  i[k] = {
  // current page gets a short gradient underline (see .nv-link in global.css)
  cls: 'nv-link' + (lit ? ' is-lit' : ''),
  cur: on ? 'page' : undefined,
  enter: (e) => {
  const el = e.currentTarget;
  this.setState({ hov: k, px: el.offsetLeft, py: el.offsetTop, pw: el.offsetWidth });
  },
  leave: () => this.setState({ hov: '' })
  };
  });
  const still = this.still();
  const toggle = (k) => (e) => {
  const el = e.currentTarget;
  this.setState({ open: open === k ? '' : k, ox: el.offsetLeft, oy: el.offsetTop, ow: el.offsetWidth });
  };
  const showPill = !!hov || !!open;
  const useHover = !!hov;
  const x = useHover ? (s.px || 0) : (s.ox || 0);
  const y = useHover ? (s.py || 0) : (s.oy || 0);
  const w = useHover ? (s.pw || 0) : (s.ow || 0);
  const sc = !!s.sc;
  return {
  i: i,
  bar: {
  pad: sc ? '8px' : '14px',
  cls: 'nv-bar' + (sc ? ' is-scrolled' : '')
  },
  setPanel: this.setPanel,
  openMenu: () => { if (this.props.onMenu) this.props.onMenu(); },
  rowIn: (e) => { e.currentTarget.style.background = '#F1F6FE'; },
  rowOut: (e) => { e.currentTarget.style.background = 'transparent'; },
  pill: { w: w + 'px', t: 'translate(' + x + 'px,' + y + 'px)', o: showPill && w ? 1 : 0 },
  svcOpen: open === 'services',
  prodOpen: open === 'products',
  svcChev: open === 'services' ? 'rotate(180deg)' : 'rotate(0deg)',
  prodChev: open === 'products' ? 'rotate(180deg)' : 'rotate(0deg)',
  toggleServices: toggle('services'),
  toggleProducts: toggle('products'),
  closeAll: () => this.setState({ open: '', hov: '' }),
  setWingL: this.setWingL,
  setCurtain: this.setCurtain,
  setRing: this.setRing,
  setD0: this.setD0,
  setD1: this.setD1,
  setD2: this.setD2,
  setD3: this.setD3,
  setD4: this.setD4,
  mag: (e) => {
  if (still) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.translate = ((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + 'px';
  },
  magOut: (e) => { e.currentTarget.style.translate = '0px 0px'; }
  };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
      <header onMouseLeave={v.closeAll} style={{ position: "sticky", top: "0", zIndex: "20", fontFamily: "Inter, system-ui, sans-serif", color: "#0B2545", width: "100%", boxSizing: "border-box", padding: `${v.bar?.pad} clamp(12px, 3vw, 32px)`, transition: "padding 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)" }}>
        <nav aria-label="Main" className={v.bar?.cls}>
          <Link aria-label="IYANEXT home" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "24px", letterSpacing: "0.08em", color: "#003B82", textDecoration: "none" }} to="/">
            <Logo wingRef={v.setWingL} />
          </Link>
          <div className="nv-links">
            <span aria-hidden="true" className="nv-pill" style={{ width: v.pill?.w, transform: v.pill?.t, opacity: v.pill?.o }} />
            <button type="button" className={v.i?.services?.cls} onClick={v.toggleServices} onMouseEnter={v.i?.services?.enter} onMouseLeave={v.i?.services?.leave} aria-expanded={v.svcOpen} aria-haspopup="true" aria-current={v.i?.services?.cur}>
              Services
              <svg className="nv-chev" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: v.svcChev }}>
                <path d="M2.5 4.5L6 8l3.5-3.5" />
              </svg>
            </button>
            <Link className={v.i?.solutions?.cls} onMouseEnter={v.i?.solutions?.enter} onMouseLeave={v.i?.solutions?.leave} aria-current={v.i?.solutions?.cur} to="/solutions">Solutions</Link>
            <button type="button" className={v.i?.products?.cls} onClick={v.toggleProducts} onMouseEnter={v.i?.products?.enter} onMouseLeave={v.i?.products?.leave} aria-expanded={v.prodOpen} aria-haspopup="true" aria-current={v.i?.products?.cur}>
              Products
              <svg className="nv-chev" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: v.prodChev }}>
                <path d="M2.5 4.5L6 8l3.5-3.5" />
              </svg>
            </button>
            <Link className={v.i?.portfolio?.cls} onMouseEnter={v.i?.portfolio?.enter} onMouseLeave={v.i?.portfolio?.leave} aria-current={v.i?.portfolio?.cur} to="/portfolio">Portfolio</Link>
            <Link className={v.i?.about?.cls} onMouseEnter={v.i?.about?.enter} onMouseLeave={v.i?.about?.leave} aria-current={v.i?.about?.cur} to="/about">About</Link>
            <Link className={v.i?.contact?.cls} onMouseEnter={v.i?.contact?.enter} onMouseLeave={v.i?.contact?.leave} aria-current={v.i?.contact?.cur} to="/contact">Contact</Link>
          </div>
          <Link className="nv-cta" onMouseMove={v.mag} onMouseLeave={v.magOut} to="/contact">
            Start a project
            <span className="nv-cta-ic" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </Link>
          <button type="button" className="nv-menu" aria-label="Open menu" onClick={v.openMenu}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </nav>
        {' '}
        {v.svcOpen ? (
          <>
            <div ref={v.setPanel} style={{ position: "absolute", left: "clamp(12px, 3vw, 32px)", right: "clamp(12px, 3vw, 32px)", top: "calc(100% - 4px)" }}>
              <div style={{ maxWidth: "1216px", margin: "0 auto", boxSizing: "border-box", padding: "28px", display: "flex", flexWrap: "wrap", gap: "24px 32px", border: "1px solid rgba(0,59,130,0.14)", borderRadius: "16px", background: "rgba(255,255,255,0.97)", WebkitBackdropFilter: "blur(18px)", backdropFilter: "blur(18px)", boxShadow: "0 24px 60px rgba(1,37,82,0.18)" }}>
                <div style={{ flex: "1 1 200px", maxWidth: "240px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px", padding: "4px 8px" }}>
                  <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Services</span>
                  <p style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", lineHeight: "1.15", color: "#003B82" }}>Twelve services, one team from first design to support.</p>
                  <Link style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "16px", fontWeight: "600", color: "#0F5FC2" }} to="/services">All services →</Link>
                </div>
                <div style={{ flex: "4 1 560px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 270px), 1fr))", gap: "4px 8px" }}>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/services/custom-software-development">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <svg viewBox="0 0 220 150" width="26" height="18" fill="none" stroke="#003B82" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
                        <path d="M30 30h60v36H30zM130 30h60v36h-60zM80 92h60v36H80zM90 48h40M60 66v44h20M160 66v44h-20" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>Custom Software</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>Systems shaped around how you work</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/services/website-development">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <svg viewBox="0 0 220 150" width="26" height="18" fill="none" stroke="#003B82" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
                        <path d="M30 24h160v104H30zM30 46h160M44 60h60v50H44zM118 64h56M118 80h56M118 96h36" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>Website Development</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>Fast, search-ready sites</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/services/mobile-app-development">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <svg viewBox="0 0 220 150" width="26" height="18" fill="none" stroke="#003B82" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
                        <path d="M90 16h40a10 10 0 0 1 10 10v98a10 10 0 0 1-10 10H90a10 10 0 0 1-10-10V26a10 10 0 0 1 10-10zM92 40h36M92 56h36M92 72h24M92 100h36" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>Mobile Apps</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>Android and iOS</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/services/ai-development">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <svg viewBox="0 0 220 150" width="26" height="18" fill="none" stroke="#003B82" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
                        <path d="M50 40l60 35 60-35M50 110l60-35 60 35M110 60a15 15 0 1 0 0.1 0M50 31a9 9 0 1 0 0.1 0M170 31a9 9 0 1 0 0.1 0M50 101a9 9 0 1 0 0.1 0M170 101a9 9 0 1 0 0.1 0" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>AI Development</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>Agents and assistants on your data</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/services">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <svg viewBox="0 0 220 150" width="26" height="18" fill="none" stroke="#003B82" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
                        <path d="M70 16h56l28 28v90H70zM126 16v28h28M86 70h52M86 94h52M86 118h30" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>Document Data Extraction</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>Rooms and areas from PDF plans</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/services">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <svg viewBox="0 0 220 150" width="26" height="18" fill="none" stroke="#003B82" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
                        <path d="M110 20a18 18 0 0 1 18 18v32a18 18 0 0 1-36 0V38a18 18 0 0 1 18-18zM78 66a32 32 0 0 0 64 0M110 98v24M92 122h36" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>Voice AI Assistants</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>AI agents that pick up the phone</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/services">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <svg viewBox="0 0 220 150" width="26" height="18" fill="none" stroke="#003B82" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
                        <path d="M50 52h120v46H50zM66 75h14M90 75h14M114 75h14M138 75h16M30 44V28h18M190 44V28h-18M30 106v16h18M190 106v16h-18" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>Vehicle Entry Management</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>Every vehicle recorded at the gate</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/services">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <svg viewBox="0 0 220 150" width="26" height="18" fill="none" stroke="#003B82" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
                        <path d="M70 16h56l28 28v90H70zM126 16v28h28M98 58a9 9 0 1 0 0.1 0M84 96a14 14 0 0 1 28 0M124 84l7 7 13-15M86 112h52M86 124h30" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>AI Resume Analyser</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>Resumes scored against a role</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/services">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <svg viewBox="0 0 220 150" width="26" height="18" fill="none" stroke="#003B82" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
                        <path d="M24 62h40v34H24zM90 62h40v34H90zM156 62h40v34h-40zM64 79h26M130 79h26M176 62V36H44v22M39 53l5 5 5-5" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>Automation</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>Workflows that run on their own</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/services">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <svg viewBox="0 0 220 150" width="26" height="18" fill="none" stroke="#003B82" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
                        <path d="M30 124h160M42 92h22v32H42zM78 72h22v52H78zM114 50h22v74h-22zM168 26a18 18 0 1 0 0.1 0M168 38a6 6 0 1 0 0.1 0" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>Digital Marketing</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>Search, social and paid campaigns</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/services">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <svg viewBox="0 0 220 150" width="26" height="18" fill="none" stroke="#003B82" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
                        <path d="M30 24h130v100H30zM30 46h130M74 46v78M88 60h58v26H88zM150 96l34 14-14 6-6 14z" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>UI/UX Design</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>Interfaces understood first time</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/services">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <svg viewBox="0 0 220 150" width="26" height="18" fill="none" stroke="#003B82" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
                        <path d="M30 30h160v90H30zM42 78h34l10-24 16 44 12-28 8 8h56" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>
                        {"Maintenance & Support"}
                      </span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>Updates, fixes and monitoring</span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </>
        ) : null}
        {' '}
        {v.prodOpen ? (
          <>
            <div ref={v.setPanel} style={{ position: "absolute", left: "clamp(12px, 3vw, 32px)", right: "clamp(12px, 3vw, 32px)", top: "calc(100% - 4px)" }}>
              <div style={{ maxWidth: "1216px", margin: "0 auto", boxSizing: "border-box", padding: "28px", display: "flex", flexWrap: "wrap", gap: "24px 32px", border: "1px solid rgba(0,59,130,0.14)", borderRadius: "16px", background: "rgba(255,255,255,0.97)", WebkitBackdropFilter: "blur(18px)", backdropFilter: "blur(18px)", boxShadow: "0 24px 60px rgba(1,37,82,0.18)" }}>
                <div style={{ flex: "1 1 200px", maxWidth: "240px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px", padding: "4px 8px" }}>
                  <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Products</span>
                  <p style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", lineHeight: "1.15", color: "#003B82" }}>Software we build, run and keep improving.</p>
                  <Link style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "16px", fontWeight: "600", color: "#0F5FC2" }} to="/products">All products →</Link>
                </div>
                <div style={{ flex: "4 1 560px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 270px), 1fr))", gap: "4px 8px" }}>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/products/school-erp">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <span style={{ width: "6px", height: "22px", borderRadius: "3px", background: "#62D9F5" }} />
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>GleeDesks</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>School ERP</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/products/offline-billing-software">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <span style={{ width: "6px", height: "22px", borderRadius: "3px", background: "#003B82" }} />
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>Offline Billing Software</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>Windows desktop</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/products/online-billing-software">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <span style={{ width: "6px", height: "22px", borderRadius: "3px", background: "#1677E8" }} />
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>Online Billing Software</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>Cloud</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/products/boutique-management-software">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <span style={{ width: "6px", height: "22px", borderRadius: "3px", background: "#4B5FD9" }} />
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>Boutique Management Software</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>For boutiques</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/products/restaurant-ordering-system">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <span style={{ width: "6px", height: "22px", borderRadius: "3px", background: "#0E8FA8" }} />
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>Restaurant Ordering System</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>For restaurants</span>
                    </span>
                  </Link>
                  <Link onMouseEnter={v.rowIn} onMouseLeave={v.rowOut} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "8px 10px", borderRadius: "12px", textDecoration: "none", transition: "background 0.2s" }} to="/products/hotel-management-system">
                    <span aria-hidden="true" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "10px", background: "#EAF3FF" }}>
                      <span style={{ width: "6px", height: "22px", borderRadius: "3px", background: "#2F6FD0" }} />
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                      <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#003B82" }}>Hotel Management System</span>
                      <span style={{ fontSize: "14px", color: "#3D5273" }}>For hotels</span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </>
        ) : null}
        {' '}
        <div ref={v.setCurtain} aria-hidden="true" style={{ position: "fixed", left: "0", top: "0", width: "100%", height: "100%", zIndex: "60", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#FFFFFF", backgroundImage: "linear-gradient(rgba(0,59,130,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,59,130,0.06) 1px, transparent 1px)", backgroundSize: "40px 40px", overflow: "hidden", pointerEvents: "none", transform: "translateY(-101%)" }}>
          <svg viewBox="94 202 1362 482" style={{ flex: "none", width: "min(460px, 74vw)", height: "auto", overflow: "visible" }}>
            <defs>
              <linearGradient id="cl-blue" x1="0%" y1="40%" x2="95%" y2="60%">
                <stop offset="0%" stopColor="#00e8c5" />
                <stop offset="26%" stopColor="#00c9be" />
                <stop offset="52%" stopColor="#008ac0" />
                <stop offset="77%" stopColor="#004598" />
                <stop offset="100%" stopColor="#002a71" />
              </linearGradient>
              <linearGradient id="cl-crest" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#00b7ca" />
                <stop offset="100%" stopColor="#0041ad" />
              </linearGradient>
              <linearGradient id="cl-face" x1="0%" y1="70%" x2="65%" y2="35%">
                <stop offset="0%" stopColor="#00dfbd" />
                <stop offset="100%" stopColor="#003c8a" />
              </linearGradient>
              <linearGradient id="cl-feather" x1="6%" y1="24%" x2="90%" y2="66%">
                <stop offset="0%" stopColor="#00d6bc" />
                <stop offset="27%" stopColor="#00b0b2" />
                <stop offset="65%" stopColor="#0060aa" />
                <stop offset="100%" stopColor="#002063" />
              </linearGradient>
              <linearGradient id="cl-head" x1="0%" y1="60%" x2="83%" y2="38%">
                <stop offset="0%" stopColor="#00dfc3" />
                <stop offset="29%" stopColor="#009cbb" />
                <stop offset="62%" stopColor="#0056a3" />
                <stop offset="100%" stopColor="#003181" />
              </linearGradient>
              <linearGradient id="cl-ocean" x1="0%" y1="40%" x2="97%" y2="60%">
                <stop offset="0%" stopColor="#00e5c6" />
                <stop offset="24%" stopColor="#00baaf" />
                <stop offset="60%" stopColor="#0066b0" />
                <stop offset="100%" stopColor="#002464" />
              </linearGradient>
              <linearGradient id="cl-orbit" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#00b4ac" />
                <stop offset="100%" stopColor="#0096aa" />
              </linearGradient>
              <linearGradient id="cl-plum" x1="14%" y1="101%" x2="81%" y2="25%">
                <stop offset="0%" stopColor="#9828cb" />
                <stop offset="53%" stopColor="#2f43b7" />
                <stop offset="100%" stopColor="#002771" />
              </linearGradient>
              <linearGradient id="cl-rules" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00979d" />
                <stop offset="100%" stopColor="#00c5b7" />
              </linearGradient>
              <linearGradient id="cl-shine" x1="50%" y1="10%" x2="36%" y2="93%">
                <stop offset="0%" stopColor="#0057b4" />
                <stop offset="44%" stopColor="#00a5d7" />
                <stop offset="100%" stopColor="#003786" />
              </linearGradient>
              <linearGradient id="cl-slash" x1="50%" y1="0%" x2="42%" y2="100%">
                <stop offset="0%" stopColor="#00e8c6" />
                <stop offset="100%" stopColor="#0067a8" />
              </linearGradient>
              <linearGradient id="cl-stem" x1="55%" y1="0%" x2="40%" y2="100%">
                <stop offset="0%" stopColor="#0053b2" />
                <stop offset="49%" stopColor="#007bc5" />
                <stop offset="100%" stopColor="#002d79" />
              </linearGradient>
              <linearGradient id="cl-tail" x1="0%" y1="72%" x2="91%" y2="33%">
                <stop offset="0%" stopColor="#00a6bd" />
                <stop offset="46%" stopColor="#0086be" />
                <stop offset="100%" stopColor="#00286f" />
              </linearGradient>
              <linearGradient id="cl-violet" x1="19%" y1="100%" x2="77%" y2="31%">
                <stop offset="0%" stopColor="#af23de" />
                <stop offset="49%" stopColor="#4830b7" />
                <stop offset="100%" stopColor="#00317f" />
              </linearGradient>
            </defs>
            <path fill="url(#cl-ocean)" fillRule="evenodd" d="M110 210C138 326 361 315 385.5 426L378 457C331 354 61 474 110 210Z" />
            <path fill="url(#cl-blue)" fillRule="evenodd" d="M110 210C134 311 356 320 385.5 426L380 446C354 361 103 428 110 210Z" />
            <path fill="#0065ba" fillRule="evenodd" d="M267 328C337 355 376 383 385.5 426L381 445C373 395 330 358 267 328Z" />
            <path fill="url(#cl-feather)" fillRule="evenodd" d="M102.5 377C163 452 347 375 373.5 476.5L354 556Q354 546 350 527C335 541 320 574 276 577.5Q254 577 234 566C290 557 306 505 357 490C296 493 237 594 162 502.5C225 517 285 452 350 466C292 445 244 497 174 474C129 459 109 423 102.5 377Z" />
            <path fill="url(#cl-blue)" fillRule="evenodd" d="M102.5 377C163 452 347 375 373.5 476.5C305 409 199 515 102.5 377Z" />
            <path fill="url(#cl-tail)" fillRule="evenodd" d="M162 502.5C225 517 285 452 350 466L373 477L370 492C292 470 272 555 162 502.5Z" />
            <path fill="url(#cl-violet)" fillRule="evenodd" d="M234 566C290 557 306 505 357 490L350 527C335 541 320 574 276 577.5Q254 577 234 566Z" />
            <path fill="url(#cl-plum)" fillRule="evenodd" d="M234 566C290 557 306 505 357 490C331 539 277 582 234 566Z" />
            <path fill="url(#cl-head)" fillRule="evenodd" d="M351 355C382 356 398 340 417 331Q395 332 380 322Q398 324 436 317L413 312C453 302 499 300 511 324C523 327 532 328 537 340Q541 349 537 359.5C530 340 469 350 439.5 397.5L397 412Q388 375 351 355ZM457 318C467 319 476 320 480 325Q488 331 505 325C491 317 479 317 457 318Z" />
            <path fill="url(#cl-face)" fillRule="evenodd" d="M351 355C420 367 435 314 522 346C449 336 416 383 397 412Q388 375 351 355Z" />
            <path fill="url(#cl-crest)" fillRule="evenodd" d="M413 312C453 302 499 300 511 324L505 325C491 317 479 317 457 318L436 317Z" />
            <path fill="url(#cl-stem)" fillRule="evenodd" d="M400 426.5L482 399.5Q466 417 461 439L418 616H348.5Q358 597 361 585Z" />
            <path fill="url(#cl-shine)" fillRule="evenodd" d="M400 426.5L482 399.5Q450 407 417 507Q402 565 381 609L348.5 616Q358 597 361 585Z" />
            <path fill="#021b38" fillRule="evenodd" d="M471.8 457.3H519.6L552.8 514L605 457L652.8 456.8L567.5 545L555 606.5H512.5L525.4 545ZM586.7 606.5L681.5 456.9H723.7L763.4 606.5H721L713.3 571H650.5L630 606.5ZM666.2 543.6H707L695.8 492.4Z" />
            <path fill="#021b38" fillRule="evenodd" d="M770.2 606.5L796 456.6H830L888.7 551L904.6 456.4H942L915.8 606.5H881L823.2 512L807.3 606.5Z" />
            <path fill="#021b38" fillRule="evenodd" d="M938.9 606.5L964.4 456.3L1077.4 455.8L1072.4 485.4H997.3L992.4 514.5H1063.2L1058.3 543.7H987.8L982.6 575.8H1061.1L1055.6 606.5Z" />
            <path fill="#021b38" fillRule="evenodd" d="M1086.5 455.8H1131.8L1159.5 494.5L1134 521ZM1161.4 560L1187.5 533.6L1240 606.5H1194Z" />
            <path fill="url(#cl-slash)" fillRule="evenodd" d="M1061.3 606.5L1206 455.6L1252 455.3L1107 606.5Z" />
            <path fill="#021b38" fillRule="evenodd" d="M1240.4 484.9L1267.3 455.2L1380.5 454.8L1376 484.6H1329L1309.7 606.5H1270.8L1290.6 484.8Z" />
            <path fill="url(#cl-orbit)" fillRule="evenodd" d="M1128 444Q1220 390 1294 374.6L1307.5 380.6Q1223 395 1128 444ZM1303 372C1326 368 1326 367 1331 342.5C1335 367 1335 367 1358.5 372C1335 378 1335 377 1331 402C1326 378 1327 378 1303 372ZM1359.5 367C1478 361 1465 435 1364 506C1439 441 1460 378 1359 377L1370 372Z" />
            <path transform="translate(420 0)" fill="#021b38" fillRule="evenodd" d="M0 639.4H4V669H0Z" />
            <path transform="translate(434.8 0)" fill="#021b38" fillRule="evenodd" d="M0 646.8H3.6V650C8 644 20.5 645 20.5 655V669H16.8V656C16.8 647 3.7 648 3.7 656V669H0Z" />
            <path transform="translate(464.3 0)" fill="#021b38" fillRule="evenodd" d="M0 646.8H3.6V650C8 644 20.5 645 20.5 655V669H16.8V656C16.8 647 3.7 648 3.7 656V669H0Z" />
            <path transform="translate(492.7 0)" fill="#021b38" fillRule="evenodd" d="M0 657.9C0 642.5 24.2 642.5 24.2 657.9S0 673.3 0 657.9ZM3.7 657.9C3.7 669 20.5 669 20.5 657.9S3.7 647 3.7 657.9Z" />
            <path transform="translate(521.8 0)" fill="#021b38" fillRule="evenodd" d="M0 646.8H4L11.7 665L19.5 646.8H23.5L13.6 669H9.8Z" />
            <path transform="translate(549.8 0)" fill="#021b38" fillRule="evenodd" d="M1.5 649C9 644 20 646 20 655V669H16.5V666C12 672 0 670 0 662C0 655 9 654 16.4 656.5C16.5 649 10 648 2.6 652ZM16.4 659.3C10 657.3 3.7 657.9 3.7 662C3.7 668.5 16.4 667 16.4 661Z" />
            <path transform="translate(577 0)" fill="#021b38" fillRule="evenodd" d="M3.8 640.3H7.5V646.8H14V650H7.5V662C7.5 666 10 666.8 14 665V668.3C9 670.5 3.8 669 3.8 663V650H0V646.8H3.8Z" />
            <path transform="translate(597 0)" fill="#021b38" fillRule="evenodd" d="M3.8 659C5 667 14 668 19 663L21.3 665C14 674 0 669 0 658C0 643 22.7 641 22.2 659ZM3.8 656.2H18.4C17.5 647 5 647 3.8 656.2Z" />
            <path transform="translate(639.7 0)" fill="#021b38" fillRule="evenodd" d="M0 639.4H24.3V642.8H14V669H10.2V642.8H0Z" />
            <path transform="translate(665.4 0)" fill="#021b38" fillRule="evenodd" d="M0 657.9C0 642.5 24.2 642.5 24.2 657.9S0 673.3 0 657.9ZM3.7 657.9C3.7 669 20.5 669 20.5 657.9S3.7 647 3.7 657.9Z" />
            <path transform="translate(696.3 0)" fill="#021b38" fillRule="evenodd" d="M19.8 637.7H23.5V669H19.8V665C13 674 0 668 0 658C0 647 13 642 19.8 650.5ZM3.7 658C3.7 669 20 669 20 658S3.7 646.5 3.7 658Z" />
            <path transform="translate(727.8 0)" fill="#021b38" fillRule="evenodd" d="M1.5 649C9 644 20 646 20 655V669H16.5V666C12 672 0 670 0 662C0 655 9 654 16.4 656.5C16.5 649 10 648 2.6 652ZM16.4 659.3C10 657.3 3.7 657.9 3.7 662C3.7 668.5 16.4 667 16.4 661Z" />
            <path transform="translate(754.3 0)" fill="#021b38" fillRule="evenodd" d="M0 646.8H4L12 664.7L19.5 646.8H23.4L13.2 670C11 676 6 677 1 674.5L2.3 671.7Q7.6 674.6 10.1 668.7Z" />
            <path transform="translate(781 0)" fill="#021b38" fillRule="evenodd" d="M0 664.3H4.4V669H0Z" />
            <path transform="translate(809.7 0)" fill="#021b38" fillRule="evenodd" d="M0 639.4H3.9V665.5H21.3V669H0Z" />
            <path transform="translate(836.3 0)" fill="#021b38" fillRule="evenodd" d="M3.8 659C5 667 14 668 19 663L21.3 665C14 674 0 669 0 658C0 643 22.7 641 22.2 659ZM3.8 656.2H18.4C17.5 647 5 647 3.8 656.2Z" />
            <path transform="translate(864.9 0)" fill="#021b38" fillRule="evenodd" d="M1.5 649C9 644 20 646 20 655V669H16.5V666C12 672 0 670 0 662C0 655 9 654 16.4 656.5C16.5 649 10 648 2.6 652ZM16.4 659.3C10 657.3 3.7 657.9 3.7 662C3.7 668.5 16.4 667 16.4 661Z" />
            <path transform="translate(893.2 0)" fill="#021b38" fillRule="evenodd" d="M19.8 637.7H23.5V669H19.8V665C13 674 0 668 0 658C0 647 13 642 19.8 650.5ZM3.7 658C3.7 669 20 669 20 658S3.7 646.5 3.7 658Z" />
            <path transform="translate(939 0)" fill="#021b38" fillRule="evenodd" d="M0 639.4H24.3V642.8H14V669H10.2V642.8H0Z" />
            <path transform="translate(965 0)" fill="#021b38" fillRule="evenodd" d="M0 657.9C0 642.5 24.2 642.5 24.2 657.9S0 673.3 0 657.9ZM3.7 657.9C3.7 669 20.5 669 20.5 657.9S3.7 647 3.7 657.9Z" />
            <path transform="translate(997.7 0)" fill="#021b38" fillRule="evenodd" d="M0 646.8H3.6V650C7 645 14 645 17.5 651C23 643 35 645 35 655V669H31.3V656C31.3 647 19.3 648 19.3 656V669H15.6V656C15.6 647 3.7 648 3.7 656V669H0Z" />
            <path transform="translate(1040.5 0)" fill="#021b38" fillRule="evenodd" d="M0 657.9C0 642.5 24.2 642.5 24.2 657.9S0 673.3 0 657.9ZM3.7 657.9C3.7 669 20.5 669 20.5 657.9S3.7 647 3.7 657.9Z" />
            <path transform="translate(1073 0)" fill="#021b38" fillRule="evenodd" d="M0 646.8H3.7V652Q7 646 13 646.5V650.3Q3.7 650.8 3.7 660V669H0Z" />
            <path transform="translate(1094 0)" fill="#021b38" fillRule="evenodd" d="M0 646.8H3.7V652Q7 646 13 646.5V650.3Q3.7 650.8 3.7 660V669H0Z" />
            <path transform="translate(1112 0)" fill="#021b38" fillRule="evenodd" d="M0 657.9C0 642.5 24.2 642.5 24.2 657.9S0 673.3 0 657.9ZM3.7 657.9C3.7 669 20.5 669 20.5 657.9S3.7 647 3.7 657.9Z" />
            <path transform="translate(1142 0)" fill="#021b38" fillRule="evenodd" d="M0 646.8H4L9.4 664.2L15.6 646.7H18.8L25 664.2L30.7 646.8H34.6L26.7 669H23.4L17.2 651.8L11 669H7.7Z" />
            <path transform="translate(1183 0)" fill="#021b38" fillRule="evenodd" d="M0 664.3H4.4V669H0Z" />
            <path fill="url(#cl-rules)" fillRule="evenodd" d="M299.4 654.2H386.5V658.2H299.4ZM1213.5 654.2H1298.5V658.2H1213.5Z" />
          </svg>
        </div>
        {' '}
        <span ref={v.setRing} data-site-cursor aria-hidden="true" style={{ position: "fixed", left: "-18px", top: "-18px", width: "36px", height: "36px", boxSizing: "border-box", border: "1.5px solid #1677E8", borderRadius: "50%", zIndex: "55", pointerEvents: "none", opacity: "0", transition: "opacity 0.3s" }} />
        {' '}
        <span ref={v.setD0} data-site-cursor aria-hidden="true" style={{ position: "fixed", left: "-3px", top: "-3px", width: "6px", height: "6px", borderRadius: "50%", background: "#1677E8", zIndex: "55", pointerEvents: "none", opacity: "0" }} />
        {' '}
        <span ref={v.setD1} data-site-cursor aria-hidden="true" style={{ position: "fixed", left: "-3px", top: "-3px", width: "6px", height: "6px", borderRadius: "50%", background: "#1677E8", zIndex: "55", pointerEvents: "none", opacity: "0" }} />
        {' '}
        <span ref={v.setD2} data-site-cursor aria-hidden="true" style={{ position: "fixed", left: "-2.5px", top: "-2.5px", width: "5px", height: "5px", borderRadius: "50%", background: "#62D9F5", zIndex: "55", pointerEvents: "none", opacity: "0" }} />
        {' '}
        <span ref={v.setD3} data-site-cursor aria-hidden="true" style={{ position: "fixed", left: "-2px", top: "-2px", width: "4px", height: "4px", borderRadius: "50%", background: "#62D9F5", zIndex: "55", pointerEvents: "none", opacity: "0" }} />
        {' '}
        <span ref={v.setD4} data-site-cursor aria-hidden="true" style={{ position: "fixed", left: "-1.5px", top: "-1.5px", width: "3px", height: "3px", borderRadius: "50%", background: "#62D9F5", zIndex: "55", pointerEvents: "none", opacity: "0" }} />
      </header>
      </>
    );
  }
}

export default Nav;
