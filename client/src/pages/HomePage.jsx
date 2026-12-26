import React from 'react';
import { Link } from 'react-router-dom';
import Stage3D from '../components/three/Stage3D.jsx';
import '../styles/pages/home.css';
import AiShowcase from '../components/home/AiShowcase.jsx';
import DotRingCursor from '../components/effects/DotRingCursor.jsx';
import Testimonials from '../components/Testimonials.jsx';

// Ported from the IYANEXT design source (Main.dc.html).
// renderVals() computes everything the markup needs; render() is the markup.
class HomePage extends React.Component {
  state = {};

  setNet = (el) => { this.net = el; };
  setStage = (el) => { this.stage = el; };
  setCity = (el) => { this.cityEl = el; };
  cityTilt(rx, rz) {
  const el = this.cityEl;
  if (!el) return;
  el.style.transform = 'rotateX(' + rx.toFixed(1) + 'deg) rotateZ(' + rz.toFixed(1) + 'deg)';
  el.querySelectorAll('[data-bb]').forEach((b) => { b.style.transform = 'translateZ(' + b.getAttribute('data-bb') + 'em) rotateZ(' + (-rz).toFixed(1) + 'deg) rotateX(' + (-rx).toFixed(1) + 'deg)'; });
  }
  
  still() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  
  componentDidMount() {
  this.startNet();
  if (typeof matchMedia === 'function') {
  this._mq = matchMedia('(prefers-reduced-motion: reduce)');
  this._mqFn = () => { this.startNet(); };
  if (this._mq.addEventListener) this._mq.addEventListener('change', this._mqFn);
  }
  }
  
  componentWillUnmount() {
  if (this._raf) cancelAnimationFrame(this._raf);
  if (this._mq && this._mq.removeEventListener) this._mq.removeEventListener('change', this._mqFn);
  }
  
  startNet() {
  if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; }
  const c = this.net;
  if (!c || !c.getContext) return;
  const ctx = c.getContext('2d');
  if (!ctx) return;
  if (!this._pts) {
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  this._pts = [];
  for (let i = 0; i < 46; i++) {
  this._pts.push({ x: rnd(), y: rnd(), vx: (rnd() - 0.5) * 0.0007, vy: (rnd() - 0.5) * 0.0007, r: 1.2 + rnd() * 1.8 });
  }
  }
  const pts = this._pts;
  const draw = () => {
  const w = c.clientWidth;
  const h = c.clientHeight;
  if (!w || !h) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.round(w * dpr);
  const ch = Math.round(h * dpr);
  if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.lineWidth = 1;
  for (let i = 0; i < pts.length; i++) {
  for (let j = i + 1; j < pts.length; j++) {
  const dx = (pts[i].x - pts[j].x) * w;
  const dy = (pts[i].y - pts[j].y) * h;
  const d = Math.sqrt(dx * dx + dy * dy);
  if (d < 120) {
  ctx.strokeStyle = 'rgba(22,119,232,' + (0.5 * (1 - d / 120)).toFixed(3) + ')';
  ctx.beginPath();
  ctx.moveTo(pts[i].x * w, pts[i].y * h);
  ctx.lineTo(pts[j].x * w, pts[j].y * h);
  ctx.stroke();
  }
  }
  }
  if (this.mx != null) {
  for (let i = 0; i < pts.length; i++) {
  const dx = (pts[i].x - this.mx) * w;
  const dy = (pts[i].y - this.my) * h;
  const d = Math.sqrt(dx * dx + dy * dy);
  if (d < 170) {
  ctx.strokeStyle = 'rgba(98,217,245,' + (0.9 * (1 - d / 170)).toFixed(3) + ')';
  ctx.beginPath();
  ctx.moveTo(this.mx * w, this.my * h);
  ctx.lineTo(pts[i].x * w, pts[i].y * h);
  ctx.stroke();
  }
  }
  }
  ctx.shadowColor = '#62D9F5';
  ctx.shadowBlur = 8;
  ctx.fillStyle = '#1677E8';
  for (let i = 0; i < pts.length; i++) {
  ctx.beginPath();
  ctx.arc(pts[i].x * w, pts[i].y * h, pts[i].r, 0, 6.2832);
  ctx.fill();
  }
  ctx.shadowBlur = 0;
  };
  const step = () => {
  const r = c.getBoundingClientRect();
  if (r.bottom > 0 && r.top < window.innerHeight) {
  for (let i = 0; i < pts.length; i++) {
  const p = pts[i];
  p.x += p.vx;
  p.y += p.vy;
  if (p.x < 0 || p.x > 1) p.vx = -p.vx;
  if (p.y < 0 || p.y > 1) p.vy = -p.vy;
  }
  draw();
  }
  this._raf = requestAnimationFrame(step);
  };
  draw();
  if (!this.still()) this._raf = requestAnimationFrame(step);
  }
  
  loop() {
  if (this._loop) return this._loop;
  const N = 60;
  const A = 215;
  const B = 64;
  const pt = (t) => {
  const k = 1 + Math.sin(t) * Math.sin(t);
  return [A * Math.cos(t) / k, A * Math.sin(t) * Math.cos(t) / k, B * Math.sin(t)];
  };
  const segs = [];
  for (let i = 0; i < N; i++) {
  const t0 = (i / N) * Math.PI * 2;
  const t1 = ((i + 1) / N) * Math.PI * 2;
  const p = pt(t0);
  const q = pt(t1);
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  const dz = q[2] - p[2];
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
  const w = len + 3;
  const a = Math.atan2(dy, dx) * 180 / Math.PI;
  const b = -Math.asin(dz / len) * 180 / Math.PI;
  const tw = (t0 * 180 / Math.PI);
  segs.push({
  w: w.toFixed(1) + 'px',
  ml: (-w / 2).toFixed(1) + 'px',
  t: 'translate3d(' + ((p[0] + q[0]) / 2).toFixed(1) + 'px,' + ((p[1] + q[1]) / 2).toFixed(1) + 'px,' + ((p[2] + q[2]) / 2).toFixed(1) + 'px) rotateZ(' + a.toFixed(1) + 'deg) rotateY(' + b.toFixed(1) + 'deg) rotateX(' + tw.toFixed(1) + 'deg)',
  d: (-(i / N) * 4.8).toFixed(2) + 's'
  });
  }
  let seed = 5;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const dots = [];
  for (let i = 0; i < 18; i++) {
  dots.push({
  x: (6 + rnd() * 88).toFixed(1) + '%',
  y: (8 + rnd() * 84).toFixed(1) + '%',
  s: (2 + rnd() * 4).toFixed(1) + 'px',
  o: (0.35 + rnd() * 0.6).toFixed(2),
  t: (4 + rnd() * 5).toFixed(1) + 's',
  dl: (-rnd() * 6).toFixed(1) + 's'
  });
  }
  this._loop = { segs: segs, dots: dots };
  return this._loop;
  }
  
  renderVals() {
  const s = this.state || {};
  const city = s.city || 'school';
  const turn = s.turn || 0;
  const sel = ((turn % 5) + 5) % 5;
  const lp = this.loop();
  
  const cityInfo = {
  school: { kind: 'School', name: 'GleeDesks School ERP', desc: 'Admissions, fees, attendance and parent updates, all in one system.', to: '/products/school-erp' },
  store: { kind: 'Retail store', name: 'Billing Software', desc: 'GST-ready invoices, barcode scanning and stock tracking, right at the counter.', to: '/products/offline-billing-software' },
  boutique: { kind: 'Boutique', name: 'Boutique Management Software', desc: 'GST billing, stock for every piece, and a public catalogue customers can enquire from on WhatsApp.', to: '/products/boutique-management-software' },
  dine: { kind: 'Restaurant', name: 'Restaurant Ordering', desc: 'Table and online orders, sent straight through to the kitchen.', to: '/products/restaurant-ordering-system' },
  hotel: { kind: 'Hotel', name: 'Hotel Management', desc: 'Reservations, check-ins, billing and housekeeping, together in one system.', to: '/products/hotel-management-system' }
  };
  const c = {};
  Object.keys(cityInfo).forEach((k) => {
  const on = city === k;
  c[k] = {
  sel: on,
  z: on ? '1.8em' : '0em',
  o: on ? 1 : 0,
  bg: on ? '#62D9F5' : 'transparent',
  fg: on ? '#012552' : '#FFFFFF',
  bd: on ? '#62D9F5' : 'rgba(214,230,251,0.5)',
  lb: on ? '#62D9F5' : 'rgba(1,27,61,0.9)',
  lf: on ? '#012552' : '#FFFFFF',
  on: () => this.setState({ city: k })
  };
  });
  
  const prods = [
  { key: 'erp', kind: 'Schools · laptop dashboard', name: 'GleeDesks School ERP', desc: 'Admissions, fees, attendance and parent updates in one place.' },
  { key: 'bill', kind: 'Counter sales · desktop software', name: 'Billing Software', desc: 'GST-ready invoices, barcode scanning and stock tracking.' },
  { key: 'bout', kind: 'Boutiques · tablet', name: 'Boutique Management Software', desc: 'GST billing, stock and an online catalogue for boutique shops.' },
  { key: 'rest', kind: 'Restaurants · phone app', name: 'Restaurant Ordering', desc: 'Table and online orders, sent straight through to the kitchen.' },
  { key: 'hotel', kind: 'Hotels · booking panel', name: 'Hotel Management', desc: 'Reservations, check-ins, billing and housekeeping, together in one system.' }
  ];
  const u = {};
  prods.forEach((p, i) => {
  let d = (((i - sel) % 5) + 5) % 5;
  if (d > 2) d -= 5;
  const dist = Math.abs(d);
  u[p.key] = {
  on: i === sel,
  face: 'rotateY(' + (turn * 72 - i * 72) + 'deg)',
  op: dist === 0 ? 1 : (dist === 1 ? 0.85 : 0.5),
  pick: () => this.setState({ turn: turn + d })
  };
  });
  
  const still = this.still();
  return {
  segs: lp.segs,
  dots: lp.dots,
  setNet: this.setNet,
  setStage: this.setStage,
  setCity: this.setCity,
  c: c,
  cur: cityInfo[city],
  u: u,
  pick: prods[sel],
  uniStage: 'translateZ(-400px) rotateY(' + (-turn * 72) + 'deg)',
  uniPrev: () => this.setState({ turn: turn - 1 }),
  uniNext: () => this.setState({ turn: turn + 1 }),
  heroMove: (e) => {
  if (still) return;
  const r = e.currentTarget.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  this.mx = px + 0.5;
  this.my = py + 0.5;
  if (this.stage) this.stage.style.transform = 'rotateX(' + (8 - py * 16).toFixed(1) + 'deg) rotateY(' + (-12 + px * 24).toFixed(1) + 'deg)';
  },
  heroRest: () => {
  this.mx = null;
  if (this.stage) this.stage.style.transform = 'rotateX(8deg) rotateY(-12deg)';
  },
  cityMove: (e) => {
  if (still) return;
  const r = e.currentTarget.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  this.cityTilt(58 - py * 8, -45 + px * 14);
  },
  cityRest: () => {
  this.cityTilt(58, -45);
  },
  mag: (e) => {
  if (still) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.translate = ((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + 'px';
  },
  magOut: (e) => { e.currentTarget.style.translate = '0px 0px'; },
  tiltCard: (e) => {
  if (still) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width;
  const py = (e.clientY - r.top) / r.height;
  el.style.transform = 'perspective(900px) rotateX(' + ((0.5 - py) * 8).toFixed(1) + 'deg) rotateY(' + ((px - 0.5) * 10).toFixed(1) + 'deg)';
  el.style.boxShadow = '0 24px 48px rgba(0,59,130,0.16)';
  el.style.backgroundImage = 'radial-gradient(circle at ' + (px * 100).toFixed(0) + '% ' + (py * 100).toFixed(0) + '%, rgba(98,217,245,0.28), rgba(98,217,245,0) 46%)';
  },
  untilt: (e) => {
  const el = e.currentTarget;
  el.style.transform = '';
  el.style.boxShadow = '';
  el.style.backgroundImage = '';
  }
  };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
      <div style={{ position: "relative", isolation: "isolate", fontFamily: "Inter, system-ui, sans-serif", color: "#0B2545", background: "#FFFFFF", overflowX: "clip" }}>
        <div aria-hidden="true" className="lm" style={{ position: "fixed", zIndex: "-1", left: "-120px", top: "60px", width: "760px", height: "760px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(98,217,245,0.22), rgba(98,217,245,0))", pointerEvents: "none" }} />
        {' '}
        {' '}
        <section style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "72px clamp(20px, 4vw, 40px) 104px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px" }}>
          <div style={{ flex: "1 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px" }}>
            <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>
              {"Build. Automate. Grow."}
            </p>
            <h1 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(38px, 5vw, 68px)", lineHeight: "1.02", letterSpacing: "-0.03em", color: "#003B82", animation: "home-rv 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) 0.45s both" }}>
              Websites, custom software and AI agents for your business
            </h1>
            <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.6", color: "#3D5273", maxWidth: "520px", animation: "home-rv 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) 0.6s both" }}>We are IYANEXT. We design and build websites, custom software and AI agents for businesses in India and around the world.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", animation: "home-rv 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) 0.75s both" }}>
              <Link onMouseMove={v.mag} onMouseLeave={v.magOut} style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 26px", background: "#003B82", color: "#FFFFFF", borderRadius: "4px", fontWeight: "600", fontSize: "16px", textDecoration: "none", transition: "translate 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)" }} to="/contact">Start a project</Link>
              <Link onMouseMove={v.mag} onMouseLeave={v.magOut} style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 26px", border: "1.5px solid #003B82", color: "#003B82", borderRadius: "4px", fontWeight: "600", fontSize: "16px", textDecoration: "none", transition: "translate 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)" }} to="/portfolio">See the work</Link>
            </div>
            {/* Proof line. The 117 figure is the one already published on the Products and Portfolio pages; owner to confirm it is still current. */}
            <p className="hero-proof" style={{ margin: "0", paddingLeft: "14px", borderLeft: "3px solid #62D9F5", display: "flex", flexDirection: "column", gap: "2px", fontSize: "16px", lineHeight: "1.4", color: "#0B2545" }}>
              <strong style={{ fontWeight: "700" }}>Used by more than 117 private schools in Tamil Nadu</strong>
              <span style={{ fontSize: "14px", color: "#3D5273" }}>with <Link to="/products/school-erp" style={{ color: "#0F5FC2", fontWeight: "600" }}>GleeDesks School ERP</Link>, the school software we build and run</span>
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 0", fontSize: "14px", color: "#3D5273", borderTop: "1px solid #C9DBF3", paddingTop: "18px" }}>
              <span style={{ paddingRight: "16px", marginRight: "16px", borderRight: "1px solid #C9DBF3" }}>Websites</span>
              <span style={{ paddingRight: "16px", marginRight: "16px", borderRight: "1px solid #C9DBF3" }}>Custom software</span>
              <span style={{ paddingRight: "16px", marginRight: "16px", borderRight: "1px solid #C9DBF3" }}>Mobile apps</span>
              <span>
                {"AI & automation"}
              </span>
            </div>
          </div>
          <Stage3D scene="hero" role="img" aria-label="Interactive 3D sculpture: metallic blue rings turning around a faceted core, with glass interface panels and a glowing particle network that reacts to the pointer" onMouseMove={v.heroMove} onMouseLeave={v.heroRest} style={{ position: "relative", flex: "1 1 520px", minWidth: "0", height: "580px", perspective: "1400px" }}
            overlay={(
              <>
                <div className="hero-run" style={{ position: "absolute", right: "0", top: "30px", width: "190px", boxSizing: "border-box", padding: "14px", border: "1px solid rgba(255,255,255,0.9)", borderRadius: "14px", background: "rgba(255,255,255,0.55)", WebkitBackdropFilter: "blur(14px)", backdropFilter: "blur(14px)", boxShadow: "0 18px 44px rgba(0,59,130,0.18)", transform: "translateZ(210px)", display: "flex", flexDirection: "column", gap: "8px", fontSize: "11px", color: "#0B2545", animation: "home-drift 6s ease-in-out -2s infinite alternate" }}>
                  <span style={{ fontWeight: "700" }}>Automation run</span>
                  <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#1677E8" }} />
                    Invoice created
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#1677E8" }} />
                    Stock updated
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#62D9F5" }} />
                    Customer notified
                  </span>
                </div>
                <div style={{ position: "absolute", left: "16%", bottom: "8px", width: "200px", boxSizing: "border-box", padding: "14px", border: "1px solid rgba(255,255,255,0.9)", borderRadius: "14px", background: "rgba(255,255,255,0.55)", WebkitBackdropFilter: "blur(14px)", backdropFilter: "blur(14px)", boxShadow: "0 18px 44px rgba(0,59,130,0.18)", transform: "translateZ(180px)", display: "flex", flexDirection: "column", gap: "8px", fontSize: "11px", color: "#0B2545", animation: "home-drift 7s ease-in-out -1s infinite alternate" }}>
                  <span style={{ fontWeight: "700" }}>Revenue view</span>
                  <svg viewBox="0 0 170 60" style={{ width: "100%", height: "auto", display: "block" }}>
                    <polyline points="0,54 28,50 56,52 84,40 112,44 140,30 170,26" fill="none" stroke="#62D9F5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <polyline points="0,48 28,40 56,44 84,26 112,30 140,12 170,6" fill="none" stroke="#1677E8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="260" style={{ animation: "home-draw 3.2s ease-out infinite alternate" }} />
                  </svg>
                </div>
                <div style={{ position: "absolute", left: "12%", top: "22px", padding: "9px 14px", border: "1px solid rgba(255,255,255,0.9)", borderRadius: "20px", background: "rgba(255,255,255,0.6)", WebkitBackdropFilter: "blur(14px)", backdropFilter: "blur(14px)", boxShadow: "0 12px 30px rgba(0,59,130,0.16)", transform: "translateZ(170px)", fontSize: "11px", fontWeight: "600", color: "#003B82", animation: "home-drift 5.5s ease-in-out -3s infinite alternate" }}>AI agent · drafting a reply</div>
              </>
            )}
          >
            <canvas ref={v.setNet} style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }} />
            {' '}
            <div style={{ position: "absolute", left: "50%", top: "46%", width: "420px", height: "420px", margin: "-210px 0 0 -210px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(98,217,245,0.5), rgba(22,119,232,0.14) 60%, rgba(255,255,255,0))", filter: "blur(20px)" }} />
            {' '}
            <div style={{ position: "absolute", left: "50%", bottom: "44px", width: "320px", height: "44px", marginLeft: "-160px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(0,43,102,0.32), rgba(0,43,102,0))", filter: "blur(6px)" }} />
            {' '}
            <div className="away" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d" }}>
              <div style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "home-sway 14s ease-in-out infinite alternate" }}>
                <div ref={v.setStage} style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", transition: "transform 0.3s ease-out", transform: "rotateX(8deg) rotateY(-12deg)" }}>
                  <div style={{ position: "absolute", left: "50%", top: "46%", width: "340px", height: "340px", margin: "-170px 0 0 -170px", transformStyle: "preserve-3d", transform: "rotateX(74deg) rotateY(8deg)" }}>
                    <div style={{ position: "absolute", inset: "0", borderRadius: "50%", background: "conic-gradient(#012552, #1677E8, #D8F6FF, #1677E8, #012552, #0F5FC2, #D8F6FF, #0F5FC2, #012552)", WebkitMask: "radial-gradient(closest-side, transparent calc(100% - 11px), #000 calc(100% - 10px))", mask: "radial-gradient(closest-side, transparent calc(100% - 11px), #000 calc(100% - 10px))", animation: "home-spinz 9s linear infinite" }} />
                  </div>
                  {' '}
                  <div style={{ position: "absolute", left: "50%", top: "46%", width: "264px", height: "264px", margin: "-132px 0 0 -132px", transformStyle: "preserve-3d", transform: "rotateY(64deg) rotateX(18deg)" }}>
                    <div style={{ position: "absolute", inset: "0", borderRadius: "50%", background: "conic-gradient(#0F5FC2, #D8F6FF, #1677E8, #012552, #1677E8, #D8F6FF, #012552, #0F5FC2)", WebkitMask: "radial-gradient(closest-side, transparent calc(100% - 9px), #000 calc(100% - 8px))", mask: "radial-gradient(closest-side, transparent calc(100% - 9px), #000 calc(100% - 8px))", animation: "home-spinz 12s linear infinite reverse" }} />
                  </div>
                  {' '}
                  <div style={{ position: "absolute", left: "50%", top: "46%", width: "200px", height: "200px", margin: "-100px 0 0 -100px", transformStyle: "preserve-3d", transform: "rotateX(24deg)" }}>
                    <div style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "home-turn 16s linear infinite" }}>
                      <div style={{ position: "absolute", inset: "0", borderRadius: "50%", background: "conic-gradient(#D8F6FF, #1677E8, #012552, #1677E8, #D8F6FF, #0F5FC2, #012552, #D8F6FF)", WebkitMask: "radial-gradient(closest-side, transparent calc(100% - 7px), #000 calc(100% - 6px))", mask: "radial-gradient(closest-side, transparent calc(100% - 7px), #000 calc(100% - 6px))" }} />
                    </div>
                  </div>
                  {' '}
                  <div style={{ position: "absolute", left: "50%", top: "46%", width: "92px", height: "92px", margin: "-46px 0 0 -46px", transformStyle: "preserve-3d", transform: "rotateX(-22deg)" }}>
                    <div style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "home-turn 14s linear infinite" }}>
                      <div style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", transform: "rotateX(45deg) rotateZ(45deg)" }}>
                        <div style={{ position: "absolute", inset: "0", border: "1px solid rgba(216,246,255,0.9)", background: "linear-gradient(135deg, #012552 0%, #0F5FC2 38%, #BFEFFF 50%, #1677E8 62%, #012552 100%)", transform: "rotateY(0deg) translateZ(46px)" }} />
                        {' '}
                        <div style={{ position: "absolute", inset: "0", border: "1px solid rgba(216,246,255,0.9)", background: "linear-gradient(45deg, #012552 0%, #1677E8 40%, #BFEFFF 52%, #0F5FC2 64%, #012552 100%)", transform: "rotateY(90deg) translateZ(46px)" }} />
                        {' '}
                        <div style={{ position: "absolute", inset: "0", border: "1px solid rgba(216,246,255,0.9)", background: "linear-gradient(225deg, #012552 0%, #0F5FC2 38%, #BFEFFF 50%, #1677E8 62%, #012552 100%)", transform: "rotateY(180deg) translateZ(46px)" }} />
                        {' '}
                        <div style={{ position: "absolute", inset: "0", border: "1px solid rgba(216,246,255,0.9)", background: "linear-gradient(315deg, #012552 0%, #1677E8 40%, #BFEFFF 52%, #0F5FC2 64%, #012552 100%)", transform: "rotateY(270deg) translateZ(46px)" }} />
                        {' '}
                        <div style={{ position: "absolute", inset: "0", border: "1px solid rgba(216,246,255,0.9)", background: "linear-gradient(180deg, #0F5FC2 0%, #BFEFFF 46%, #1677E8 60%, #012552 100%)", transform: "rotateX(90deg) translateZ(46px)" }} />
                        {' '}
                        <div style={{ position: "absolute", inset: "0", border: "1px solid rgba(216,246,255,0.9)", background: "linear-gradient(0deg, #0F5FC2 0%, #BFEFFF 46%, #1677E8 60%, #012552 100%)", transform: "rotateX(-90deg) translateZ(46px)" }} />
                      </div>
                    </div>
                  </div>
                  {' '}
                  <div className="hero-run" style={{ position: "absolute", right: "0", top: "30px", width: "190px", boxSizing: "border-box", padding: "14px", border: "1px solid rgba(255,255,255,0.9)", borderRadius: "14px", background: "rgba(255,255,255,0.55)", WebkitBackdropFilter: "blur(14px)", backdropFilter: "blur(14px)", boxShadow: "0 18px 44px rgba(0,59,130,0.18)", transform: "translateZ(210px)", display: "flex", flexDirection: "column", gap: "8px", fontSize: "11px", color: "#0B2545", animation: "home-drift 6s ease-in-out -2s infinite alternate" }}>
                    <span style={{ fontWeight: "700" }}>Automation run</span>
                    <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                      <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#1677E8" }} />
                      Invoice created
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                      <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#1677E8" }} />
                      Stock updated
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                      <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#62D9F5" }} />
                      Customer notified
                    </span>
                  </div>
                  {' '}
                  <div style={{ position: "absolute", left: "16%", bottom: "8px", width: "200px", boxSizing: "border-box", padding: "14px", border: "1px solid rgba(255,255,255,0.9)", borderRadius: "14px", background: "rgba(255,255,255,0.55)", WebkitBackdropFilter: "blur(14px)", backdropFilter: "blur(14px)", boxShadow: "0 18px 44px rgba(0,59,130,0.18)", transform: "translateZ(180px)", display: "flex", flexDirection: "column", gap: "8px", fontSize: "11px", color: "#0B2545", animation: "home-drift 7s ease-in-out -1s infinite alternate" }}>
                    <span style={{ fontWeight: "700" }}>Revenue view</span>
                    <svg viewBox="0 0 170 60" style={{ width: "100%", height: "auto", display: "block" }}>
                      <polyline points="0,54 28,50 56,52 84,40 112,44 140,30 170,26" fill="none" stroke="#62D9F5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      <polyline points="0,48 28,40 56,44 84,26 112,30 140,12 170,6" fill="none" stroke="#1677E8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="260" style={{ animation: "home-draw 3.2s ease-out infinite alternate" }} />
                    </svg>
                  </div>
                  {' '}
                  <div style={{ position: "absolute", left: "12%", top: "22px", padding: "9px 14px", border: "1px solid rgba(255,255,255,0.9)", borderRadius: "20px", background: "rgba(255,255,255,0.6)", WebkitBackdropFilter: "blur(14px)", backdropFilter: "blur(14px)", boxShadow: "0 12px 30px rgba(0,59,130,0.16)", transform: "translateZ(170px)", fontSize: "11px", fontWeight: "600", color: "#003B82", animation: "home-drift 5.5s ease-in-out -3s infinite alternate" }}>AI agent · drafting a reply</div>
                </div>
              </div>
            </div>
          </Stage3D>
        </section>
        {' '}
        <section style={{ borderTop: "1px solid #C9DBF3" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "88px clamp(20px, 4vw, 40px)", display: "flex", flexDirection: "column", gap: "48px" }}>
            <div className="rv" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
                <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Services</p>
                <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#003B82" }}>One team, from the first design to the support that follows.</h2>
              </div>
              <Link style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "600", fontSize: "16px" }} to="/services">All services →</Link>
            </div>
            <div className="rv" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", columnGap: "56px" }}>
              <Link style={{ display: "flex", gap: "20px", alignItems: "baseline", padding: "22px 0", borderTop: "1px solid #C9DBF3", textDecoration: "none" }} to="/services/custom-software-development">
                <span style={{ flex: "none", width: "28px", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "14px", fontWeight: "600", color: "#0F5FC2" }}>01</span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Custom Software Development</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Systems built around the way your business actually works, not the other way round.</span>
                </span>
              </Link>
              <Link style={{ display: "flex", gap: "20px", alignItems: "baseline", padding: "22px 0", borderTop: "1px solid #C9DBF3", textDecoration: "none" }} to="/services/website-development">
                <span style={{ flex: "none", width: "28px", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "14px", fontWeight: "600", color: "#0F5FC2" }}>02</span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Website Development</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Fast, search-friendly websites that turn visitors into enquiries.</span>
                </span>
              </Link>
              <Link style={{ display: "flex", gap: "20px", alignItems: "baseline", padding: "22px 0", borderTop: "1px solid #C9DBF3", textDecoration: "none" }} to="/services/mobile-app-development">
                <span style={{ flex: "none", width: "28px", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "14px", fontWeight: "600", color: "#0F5FC2" }}>03</span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Mobile App Development</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Android and iOS apps your customers and staff will actually open every day.</span>
                </span>
              </Link>
              <Link style={{ display: "flex", gap: "20px", alignItems: "baseline", padding: "22px 0", borderTop: "1px solid #C9DBF3", textDecoration: "none" }} to="/services/ai-development">
                <span style={{ flex: "none", width: "28px", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "14px", fontWeight: "600", color: "#0F5FC2" }}>04</span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>AI Development</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Agents and assistants that draft replies, answer questions and sort work, all from your own data.</span>
                </span>
              </Link>
              <Link style={{ display: "flex", gap: "20px", alignItems: "baseline", padding: "22px 0", borderTop: "1px solid #C9DBF3", textDecoration: "none" }} to="/services">
                <span style={{ flex: "none", width: "28px", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "14px", fontWeight: "600", color: "#0F5FC2" }}>05</span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Automation Solutions</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>The repetitive jobs handed over to workflows that run on their own.</span>
                </span>
              </Link>
              <Link style={{ display: "flex", gap: "20px", alignItems: "baseline", padding: "22px 0", borderTop: "1px solid #C9DBF3", textDecoration: "none" }} to="/services">
                <span style={{ flex: "none", width: "28px", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "14px", fontWeight: "600", color: "#0F5FC2" }}>06</span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Digital Marketing</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Search, social and paid campaigns, judged by the leads they bring in.</span>
                </span>
              </Link>
              <Link style={{ display: "flex", gap: "20px", alignItems: "baseline", padding: "22px 0", borderTop: "1px solid #C9DBF3", textDecoration: "none" }} to="/services">
                <span style={{ flex: "none", width: "28px", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "14px", fontWeight: "600", color: "#0F5FC2" }}>07</span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>UI/UX Design</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Screens people understand the first time they open them.</span>
                </span>
              </Link>
              <Link style={{ display: "flex", gap: "20px", alignItems: "baseline", padding: "22px 0", borderTop: "1px solid #C9DBF3", textDecoration: "none" }} to="/services">
                <span style={{ flex: "none", width: "28px", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "14px", fontWeight: "600", color: "#0F5FC2" }}>08</span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>
                    {"Maintenance & Support"}
                  </span>
                  <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Updates, fixes and monitoring, long after launch day has passed.</span>
                </span>
              </Link>
            </div>
          </div>
        </section>
        {' '}
        <section style={{ backgroundColor: "#012552", backgroundImage: "linear-gradient(rgba(98,217,245,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(98,217,245,0.08) 1px, transparent 1px)", backgroundSize: "48px 48px", color: "#FFFFFF", overflow: "hidden" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "88px clamp(20px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px 56px" }}>
            <div className="rv" style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Industries we serve</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>Five kinds of business, and a product built for each one.</h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#D6E6FB" }}>Every building in this little city runs on an IYANEXT product. Tap or hover over one, or pick from the list below.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <button type="button" onClick={v.c?.school?.on} aria-pressed={v.c?.school?.sel} style={{ minHeight: "44px", padding: "0 11px", borderRadius: "4px", border: `1.5px solid ${v.c?.school?.bd}`, background: v.c?.school?.bg, color: v.c?.school?.fg, fontFamily: "inherit", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>School</button>
                <button type="button" onClick={v.c?.store?.on} aria-pressed={v.c?.store?.sel} style={{ minHeight: "44px", padding: "0 11px", borderRadius: "4px", border: `1.5px solid ${v.c?.store?.bd}`, background: v.c?.store?.bg, color: v.c?.store?.fg, fontFamily: "inherit", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>Store</button>
                <button type="button" onClick={v.c?.boutique?.on} aria-pressed={v.c?.boutique?.sel} style={{ minHeight: "44px", padding: "0 11px", borderRadius: "4px", border: `1.5px solid ${v.c?.boutique?.bd}`, background: v.c?.boutique?.bg, color: v.c?.boutique?.fg, fontFamily: "inherit", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>Boutique</button>
                <button type="button" onClick={v.c?.dine?.on} aria-pressed={v.c?.dine?.sel} style={{ minHeight: "44px", padding: "0 11px", borderRadius: "4px", border: `1.5px solid ${v.c?.dine?.bd}`, background: v.c?.dine?.bg, color: v.c?.dine?.fg, fontFamily: "inherit", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>Restaurant</button>
                <button type="button" onClick={v.c?.hotel?.on} aria-pressed={v.c?.hotel?.sel} style={{ minHeight: "44px", padding: "0 11px", borderRadius: "4px", border: `1.5px solid ${v.c?.hotel?.bd}`, background: v.c?.hotel?.bg, color: v.c?.hotel?.fg, fontFamily: "inherit", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>Hotel</button>
              </div>
              <div aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "24px", border: "1px solid rgba(98,217,245,0.55)", borderRadius: "8px", background: "rgba(1,27,61,0.7)" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>
                  {v.cur?.kind}
                </span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "28px", fontWeight: "600", lineHeight: "1.15" }}>
                  {v.cur?.name}
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D6E6FB" }}>
                  {v.cur?.desc}
                </p>
                <Link style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "600", color: "#FFFFFF" }} to={v.cur?.to || "/products"}>See the product →</Link>
              </div>
            </div>
            <Stage3D scene="city" sceneProps={{ variant: "home", selected: (this.state && this.state.city) || 'school', onHover: (k) => { if (k) this.setState({ city: k }); }, onSelect: (k) => this.setState({ city: k }), }} onMouseMove={v.cityMove} onMouseLeave={v.cityRest} style={{ position: "relative", flex: "1.5 1 520px", minWidth: "0", height: "58em", fontSize: "min(10px, 1.7vw)", perspective: "200em" }}
            >
              <div className="cam" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d" }}>
                <div ref={v.setCity} style={{ position: "absolute", left: "50%", top: "56%", width: "50em", height: "50em", margin: "-25em 0 0 -25em", transformStyle: "preserve-3d", transition: "transform 0.4s ease-out", transform: "rotateX(58deg) rotateZ(-45deg)" }}>
                  <span aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundColor: "#0A3A85", backgroundImage: "linear-gradient(rgba(98,217,245,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(98,217,245,0.2) 1px, transparent 1px)", backgroundSize: "5em 5em", border: "0.2em solid rgba(98,217,245,0.55)", boxShadow: "0 0 8em rgba(22,119,232,0.55)" }} />
                  {' '}
                  <svg aria-hidden="true" viewBox="0 0 50 50" fill="none" stroke="#62D9F5" strokeWidth="0.35" strokeLinecap="round" strokeDasharray="1 1.4" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", transform: "translateZ(0.1em)", filter: "drop-shadow(0 0 0.4em #62D9F5)" }}>
                    <path d="M25 25L24.7 5M25 25L45 25.3M25 25L33.2 41M25 25L9 16.8M25 25L10.5 39.5" style={{ animation: "home-flow 1.1s linear infinite" }} />
                  </svg>
                  {' '}
                  <span aria-hidden="true" style={{ position: "absolute", left: "16.5em", top: "16.5em", width: "17em", height: "17em", boxSizing: "border-box", borderRadius: "50%", border: "0.15em dashed rgba(98,217,245,0.8)", background: "radial-gradient(closest-side, rgba(98,217,245,0.42), rgba(98,217,245,0) 80%)", transform: "translateZ(0.12em)" }} />
                  {' '}
                  <span aria-hidden="true" style={{ position: "absolute", left: "17em", top: "17em", width: "16em", height: "16em", boxSizing: "border-box", borderRadius: "50%", border: "0.25em solid #62D9F5", transform: "translateZ(0.14em)", animation: "home-ping 2.8s ease-out infinite" }} />
                  {' '}
                  <span aria-hidden="true" style={{ position: "absolute", left: "20.5em", top: "20.5em", width: "9em", height: "9em", transformStyle: "preserve-3d", animation: "home-spinz 20s linear infinite" }}>
                    <span style={{ position: "absolute", inset: "0", transform: "translateZ(1.2em)", background: "#0B3F8F", boxShadow: "inset 0 0 0 0.2em #62D9F5" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "1.2em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "#072C66" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "1.2em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "#06245A" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "1.2em", transformOrigin: "top", transform: "rotateX(90deg)", background: "#0A3478" }} />
                    {' '}
                    <span style={{ position: "absolute", right: "0", top: "0", width: "1.2em", height: "100%", transformOrigin: "right", transform: "rotateY(90deg)", background: "#082E6C" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "1.5em", top: "1.5em", width: "6em", height: "6em", transformStyle: "preserve-3d", transform: "translateZ(1.2em)" }}>
                      <span style={{ position: "absolute", inset: "0", transform: "translateZ(1.2em)", background: "#62D9F5", boxShadow: "0 0 3em #62D9F5" }} />
                      {' '}
                      <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "1.2em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "#1677E8" }} />
                      {' '}
                      <span style={{ position: "absolute", left: "0", top: "0", width: "1.2em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "#0F5FC2" }} />
                      {' '}
                      <span style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "1.2em", transformOrigin: "top", transform: "rotateX(90deg)", background: "#1B80F0" }} />
                      {' '}
                      <span style={{ position: "absolute", right: "0", top: "0", width: "1.2em", height: "100%", transformOrigin: "right", transform: "rotateY(90deg)", background: "#1368D4" }} />
                    </span>
                  </span>
                  {' '}
                  <span aria-hidden="true" data-bb="2.4" style={{ position: "absolute", left: "25em", top: "25em", width: "24em", height: "19em", margin: "-19em 0 0 -12em", transformOrigin: "50% 100%", transform: "translateZ(2.4em) rotateZ(45deg) rotateX(-58deg)", transition: "transform 0.4s ease-out", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", pointerEvents: "none" }}>
                    <span style={{ position: "relative", flex: "none", marginBottom: "2em", width: "8.5em", height: "8.5em", boxSizing: "border-box", borderRadius: "50%", border: "0.18em solid #62D9F5", background: "radial-gradient(circle at 50% 38%, #FFFFFF, #E6F5FF 70%, #C9EEFF)", boxShadow: "0 0 0 0.6em rgba(98,217,245,0.2), 0 0 5em rgba(98,217,245,0.9)", animation: "home-drift 3.6s ease-in-out infinite alternate" }}>
                      <span style={{ position: "absolute", inset: "-1.1em", borderRadius: "50%", border: "0.1em dashed rgba(98,217,245,0.9)", animation: "home-spinz 26s linear infinite" }}>
                        <span style={{ position: "absolute", left: "50%", top: "-0.35em", width: "0.7em", height: "0.7em", marginLeft: "-0.35em", borderRadius: "50%", background: "#FFFFFF", boxShadow: "0 0 1em #62D9F5" }} />
                      </span>
                      {' '}
                      <svg viewBox="94 202 452 424" aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", width: "5.6em", height: "5.25em", margin: "-2.7em 0 0 -2.8em", overflow: "visible" }}>
                        <defs>
                          <linearGradient id="hb-blue" x1="0%" y1="40%" x2="95%" y2="60%">
                            <stop offset="0%" stopColor="#00e8c5" />
                            <stop offset="26%" stopColor="#00c9be" />
                            <stop offset="52%" stopColor="#008ac0" />
                            <stop offset="77%" stopColor="#004598" />
                            <stop offset="100%" stopColor="#002a71" />
                          </linearGradient>
                          <linearGradient id="hb-crest" x1="0%" y1="50%" x2="100%" y2="50%">
                            <stop offset="0%" stopColor="#00b7ca" />
                            <stop offset="100%" stopColor="#0041ad" />
                          </linearGradient>
                          <linearGradient id="hb-face" x1="0%" y1="70%" x2="65%" y2="35%">
                            <stop offset="0%" stopColor="#00dfbd" />
                            <stop offset="100%" stopColor="#003c8a" />
                          </linearGradient>
                          <linearGradient id="hb-feather" x1="6%" y1="24%" x2="90%" y2="66%">
                            <stop offset="0%" stopColor="#00d6bc" />
                            <stop offset="27%" stopColor="#00b0b2" />
                            <stop offset="65%" stopColor="#0060aa" />
                            <stop offset="100%" stopColor="#002063" />
                          </linearGradient>
                          <linearGradient id="hb-head" x1="0%" y1="60%" x2="83%" y2="38%">
                            <stop offset="0%" stopColor="#00dfc3" />
                            <stop offset="29%" stopColor="#009cbb" />
                            <stop offset="62%" stopColor="#0056a3" />
                            <stop offset="100%" stopColor="#003181" />
                          </linearGradient>
                          <linearGradient id="hb-ocean" x1="0%" y1="40%" x2="97%" y2="60%">
                            <stop offset="0%" stopColor="#00e5c6" />
                            <stop offset="24%" stopColor="#00baaf" />
                            <stop offset="60%" stopColor="#0066b0" />
                            <stop offset="100%" stopColor="#002464" />
                          </linearGradient>
                          <linearGradient id="hb-plum" x1="14%" y1="101%" x2="81%" y2="25%">
                            <stop offset="0%" stopColor="#9828cb" />
                            <stop offset="53%" stopColor="#2f43b7" />
                            <stop offset="100%" stopColor="#002771" />
                          </linearGradient>
                          <linearGradient id="hb-shine" x1="50%" y1="10%" x2="36%" y2="93%">
                            <stop offset="0%" stopColor="#0057b4" />
                            <stop offset="44%" stopColor="#00a5d7" />
                            <stop offset="100%" stopColor="#003786" />
                          </linearGradient>
                          <linearGradient id="hb-stem" x1="55%" y1="0%" x2="40%" y2="100%">
                            <stop offset="0%" stopColor="#0053b2" />
                            <stop offset="49%" stopColor="#007bc5" />
                            <stop offset="100%" stopColor="#002d79" />
                          </linearGradient>
                          <linearGradient id="hb-tail" x1="0%" y1="72%" x2="91%" y2="33%">
                            <stop offset="0%" stopColor="#00a6bd" />
                            <stop offset="46%" stopColor="#0086be" />
                            <stop offset="100%" stopColor="#00286f" />
                          </linearGradient>
                          <linearGradient id="hb-violet" x1="19%" y1="100%" x2="77%" y2="31%">
                            <stop offset="0%" stopColor="#af23de" />
                            <stop offset="49%" stopColor="#4830b7" />
                            <stop offset="100%" stopColor="#00317f" />
                          </linearGradient>
                        </defs>
                        <path fill="url(#hb-ocean)" fillRule="evenodd" d="M110 210C138 326 361 315 385.5 426L378 457C331 354 61 474 110 210Z" />
                        <path fill="url(#hb-blue)" fillRule="evenodd" d="M110 210C134 311 356 320 385.5 426L380 446C354 361 103 428 110 210Z" />
                        <path fill="#0065ba" fillRule="evenodd" d="M267 328C337 355 376 383 385.5 426L381 445C373 395 330 358 267 328Z" />
                        <path fill="url(#hb-feather)" fillRule="evenodd" d="M102.5 377C163 452 347 375 373.5 476.5L354 556Q354 546 350 527C335 541 320 574 276 577.5Q254 577 234 566C290 557 306 505 357 490C296 493 237 594 162 502.5C225 517 285 452 350 466C292 445 244 497 174 474C129 459 109 423 102.5 377Z" />
                        <path fill="url(#hb-blue)" fillRule="evenodd" d="M102.5 377C163 452 347 375 373.5 476.5C305 409 199 515 102.5 377Z" />
                        <path fill="url(#hb-tail)" fillRule="evenodd" d="M162 502.5C225 517 285 452 350 466L373 477L370 492C292 470 272 555 162 502.5Z" />
                        <path fill="url(#hb-violet)" fillRule="evenodd" d="M234 566C290 557 306 505 357 490L350 527C335 541 320 574 276 577.5Q254 577 234 566Z" />
                        <path fill="url(#hb-plum)" fillRule="evenodd" d="M234 566C290 557 306 505 357 490C331 539 277 582 234 566Z" />
                        <path fill="url(#hb-head)" fillRule="evenodd" d="M351 355C382 356 398 340 417 331Q395 332 380 322Q398 324 436 317L413 312C453 302 499 300 511 324C523 327 532 328 537 340Q541 349 537 359.5C530 340 469 350 439.5 397.5L397 412Q388 375 351 355ZM457 318C467 319 476 320 480 325Q488 331 505 325C491 317 479 317 457 318Z" />
                        <path fill="url(#hb-face)" fillRule="evenodd" d="M351 355C420 367 435 314 522 346C449 336 416 383 397 412Q388 375 351 355Z" />
                        <path fill="url(#hb-crest)" fillRule="evenodd" d="M413 312C453 302 499 300 511 324L505 325C491 317 479 317 457 318L436 317Z" />
                        <path fill="url(#hb-stem)" fillRule="evenodd" d="M400 426.5L482 399.5Q466 417 461 439L418 616H348.5Q358 597 361 585Z" />
                        <path fill="url(#hb-shine)" fillRule="evenodd" d="M400 426.5L482 399.5Q450 407 417 507Q402 565 381 609L348.5 616Q358 597 361 585Z" />
                      </svg>
                    </span>
                  </span>
                  {' '}
                  <Link aria-label="Hotel — Hotel Management" onMouseEnter={v.c?.hotel?.on} onFocus={v.c?.hotel?.on} style={{ position: "absolute", left: "40.5em", top: "20.8em", width: "9em", height: "9em", display: "block", transformStyle: "preserve-3d", transition: "transform 0.35s ease", transform: `translateZ(${v.c?.hotel?.z})` }} to="/products/hotel-management-system">
                    <span style={{ position: "absolute", inset: "-1.2em", border: "0.25em solid #62D9F5", borderRadius: "0.8em", transform: "translateZ(0.2em)", transition: "opacity 0.3s", opacity: v.c?.hotel?.o }} />
                    {' '}
                    <span style={{ position: "absolute", inset: "0", transform: "translateZ(15em)", background: "#1677E8", boxShadow: "inset 0 0 0 0.3em rgba(255,255,255,0.18)" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "15em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "repeating-linear-gradient(0deg, #0B3F8F 0 1em, transparent 1em 2.4em), repeating-linear-gradient(90deg, #0B3F8F 0 0.6em, #BFEFFF 0.6em 1.7em), #0B3F8F" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "15em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "repeating-linear-gradient(90deg, #072C66 0 1em, transparent 1em 2.4em), repeating-linear-gradient(0deg, #072C66 0 0.6em, #62D9F5 0.6em 1.7em), #072C66" }} />
                    {' '}
                    <span data-bb="15" style={{ position: "absolute", left: "50%", top: "50%", width: "18em", height: "7em", margin: "-7em 0 0 -9em", transformOrigin: "50% 100%", transform: "translateZ(15em) rotateZ(45deg) rotateX(-58deg)", transition: "transform 0.4s ease-out", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", pointerEvents: "none" }}>
                      <span style={{ flex: "none", pointerEvents: "auto", marginBottom: "0", padding: "0.4em 0.9em", borderRadius: "99em", border: "0.1em solid #62D9F5", background: v.c?.hotel?.lb, color: v.c?.hotel?.lf, fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "max(1.35em, 11px)", lineHeight: "1.2", fontWeight: "700", letterSpacing: "0.12em", whiteSpace: "nowrap", boxShadow: "0 0.4em 1.2em rgba(1,27,61,0.55)", transition: "background 0.3s, color 0.3s" }}>HOTEL</span>
                      <span style={{ flex: "none", width: "0.16em", height: "2.2em", background: "linear-gradient(#62D9F5, rgba(98,217,245,0.25))" }} />
                    </span>
                  </Link>
                  {' '}
                  <Link aria-label="School — GleeDesks School ERP" onMouseEnter={v.c?.school?.on} onFocus={v.c?.school?.on} style={{ position: "absolute", left: "18.7em", top: "0.5em", width: "12em", height: "9em", display: "block", transformStyle: "preserve-3d", transition: "transform 0.35s ease", transform: `translateZ(${v.c?.school?.z})` }} to="/products/school-erp">
                    <span style={{ position: "absolute", inset: "-1.2em", border: "0.25em solid #62D9F5", borderRadius: "0.8em", transform: "translateZ(0.2em)", transition: "opacity 0.3s", opacity: v.c?.school?.o }} />
                    {' '}
                    <span style={{ position: "absolute", inset: "0", transform: "translateZ(7em)", background: "#003B82", boxShadow: "inset 0 0 0 0.3em rgba(255,255,255,0.18)" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "7em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "repeating-linear-gradient(0deg, #E8F1FF 0 1.4em, transparent 1.4em 3.4em), repeating-linear-gradient(90deg, #E8F1FF 0 1em, #1677E8 1em 2.2em), #E8F1FF" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "7em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "repeating-linear-gradient(90deg, #C9DBF3 0 1.4em, transparent 1.4em 3.4em), repeating-linear-gradient(0deg, #C9DBF3 0 1em, #0F5FC2 1em 2em), #C9DBF3" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "7em", top: "0.9em", width: "4em", height: "4em", transformStyle: "preserve-3d", transform: "translateZ(7em)" }}>
                      <span style={{ position: "absolute", inset: "0", transform: "translateZ(5em)", background: "#62D9F5" }} />
                      {' '}
                      <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "5em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "radial-gradient(circle at 50% 34%, #003B82 0 0.9em, #FFFFFF 0.95em)" }} />
                      {' '}
                      <span style={{ position: "absolute", left: "0", top: "0", width: "5em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "#D6E6FB" }} />
                    </span>
                    {' '}
                    <span data-bb="7" style={{ position: "absolute", left: "30%", top: "66%", width: "18em", height: "7em", margin: "-7em 0 0 -9em", transformOrigin: "50% 100%", transform: "translateZ(7em) rotateZ(45deg) rotateX(-58deg)", transition: "transform 0.4s ease-out", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", pointerEvents: "none" }}>
                      <span style={{ flex: "none", pointerEvents: "auto", marginBottom: "0", padding: "0.4em 0.9em", borderRadius: "99em", border: "0.1em solid #62D9F5", background: v.c?.school?.lb, color: v.c?.school?.lf, fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "max(1.35em, 11px)", lineHeight: "1.2", fontWeight: "700", letterSpacing: "0.12em", whiteSpace: "nowrap", boxShadow: "0 0.4em 1.2em rgba(1,27,61,0.55)", transition: "background 0.3s, color 0.3s" }}>SCHOOL</span>
                      <span style={{ flex: "none", width: "0.16em", height: "2.2em", background: "linear-gradient(#62D9F5, rgba(98,217,245,0.25))" }} />
                    </span>
                  </Link>
                  {' '}
                  <Link aria-label="Retail store — Billing Software" onMouseEnter={v.c?.store?.on} onFocus={v.c?.store?.on} style={{ position: "absolute", left: "28.2em", top: "36em", width: "10em", height: "10em", display: "block", transformStyle: "preserve-3d", transition: "transform 0.35s ease", transform: `translateZ(${v.c?.store?.z})` }} to="/products/offline-billing-software">
                    <span style={{ position: "absolute", inset: "-1.2em", border: "0.25em solid #62D9F5", borderRadius: "0.8em", transform: "translateZ(0.2em)", transition: "opacity 0.3s", opacity: v.c?.store?.o }} />
                    {' '}
                    <span style={{ position: "absolute", inset: "0", transform: "translateZ(7.5em)", background: "#62D9F5", boxShadow: "inset 0 0 0 0.3em rgba(255,255,255,0.18)" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "7.5em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "repeating-linear-gradient(90deg, #FFFFFF 0 1em, #003B82 1em 2em) 0 0 / 100% 1.8em no-repeat, linear-gradient(#D8F6FF, #D8F6FF) 1.5em 3.2em / 7em 3em no-repeat, #1677E8" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "7.5em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "linear-gradient(#D8F6FF, #D8F6FF) 1.6em 2em / 2.8em 6em no-repeat, #0F5FC2" }} />
                    {' '}
                    <span data-bb="7.5" style={{ position: "absolute", left: "50%", top: "50%", width: "18em", height: "7em", margin: "-7em 0 0 -9em", transformOrigin: "50% 100%", transform: "translateZ(7.5em) rotateZ(45deg) rotateX(-58deg)", transition: "transform 0.4s ease-out", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", pointerEvents: "none" }}>
                      <span style={{ flex: "none", pointerEvents: "auto", marginBottom: "0", padding: "0.4em 0.9em", borderRadius: "99em", border: "0.1em solid #62D9F5", background: v.c?.store?.lb, color: v.c?.store?.lf, fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "max(1.35em, 11px)", lineHeight: "1.2", fontWeight: "700", letterSpacing: "0.12em", whiteSpace: "nowrap", boxShadow: "0 0.4em 1.2em rgba(1,27,61,0.55)", transition: "background 0.3s, color 0.3s" }}>STORE</span>
                      <span style={{ flex: "none", width: "0.16em", height: "2.2em", background: "linear-gradient(#62D9F5, rgba(98,217,245,0.25))" }} />
                    </span>
                  </Link>
                  {' '}
                  <Link aria-label="Boutique — Boutique Management Software" onMouseEnter={v.c?.boutique?.on} onFocus={v.c?.boutique?.on} style={{ position: "absolute", left: "4.5em", top: "12.3em", width: "9em", height: "9em", display: "block", transformStyle: "preserve-3d", transition: "transform 0.35s ease", transform: `translateZ(${v.c?.boutique?.z})` }} to="/products/boutique-management-software">
                    <span style={{ position: "absolute", inset: "-1.2em", border: "0.25em solid #62D9F5", borderRadius: "0.8em", transform: "translateZ(0.2em)", transition: "opacity 0.3s", opacity: v.c?.boutique?.o }} />
                    {' '}
                    <span style={{ position: "absolute", inset: "0", transform: "translateZ(7em)", background: "#1677E8", boxShadow: "inset 0 0 0 0.3em rgba(255,255,255,0.18)" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "7em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "linear-gradient(#62D9F5, #62D9F5) 0.9em 1.6em / 4.2em 3.6em no-repeat, linear-gradient(#003B82, #003B82) 6em 2.6em / 1.9em 4.4em no-repeat, #F0F6FF" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "7em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "linear-gradient(#62D9F5, #62D9F5) 1.6em 1.5em / 3.6em 6em no-repeat, #C9DBF3" }} />
                    {' '}
                    <span data-bb="7" style={{ position: "absolute", left: "50%", top: "50%", width: "18em", height: "7em", margin: "-7em 0 0 -9em", transformOrigin: "50% 100%", transform: "translateZ(7em) rotateZ(45deg) rotateX(-58deg)", transition: "transform 0.4s ease-out", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", pointerEvents: "none" }}>
                      <span style={{ flex: "none", pointerEvents: "auto", marginBottom: "0", padding: "0.4em 0.9em", borderRadius: "99em", border: "0.1em solid #62D9F5", background: v.c?.boutique?.lb, color: v.c?.boutique?.lf, fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "max(1.35em, 11px)", lineHeight: "1.2", fontWeight: "700", letterSpacing: "0.12em", whiteSpace: "nowrap", boxShadow: "0 0.4em 1.2em rgba(1,27,61,0.55)", transition: "background 0.3s, color 0.3s" }}>BOUTIQUE</span>
                      <span style={{ flex: "none", width: "0.16em", height: "2.2em", background: "linear-gradient(#62D9F5, rgba(98,217,245,0.25))" }} />
                    </span>
                  </Link>
                  {' '}
                  <Link aria-label="Restaurant — Restaurant Ordering" onMouseEnter={v.c?.dine?.on} onFocus={v.c?.dine?.on} style={{ position: "absolute", left: "5em", top: "35em", width: "11em", height: "9em", display: "block", transformStyle: "preserve-3d", transition: "transform 0.35s ease", transform: `translateZ(${v.c?.dine?.z})` }} to="/products/restaurant-ordering-system">
                    <span style={{ position: "absolute", inset: "-1.2em", border: "0.25em solid #62D9F5", borderRadius: "0.8em", transform: "translateZ(0.2em)", transition: "opacity 0.3s", opacity: v.c?.dine?.o }} />
                    {' '}
                    <span style={{ position: "absolute", inset: "0", transform: "translateZ(5.5em)", backgroundColor: "#003B82", backgroundImage: "radial-gradient(circle, #BFEFFF 0 0.7em, transparent 0.75em)", backgroundSize: "2.75em 3em", boxShadow: "inset 0 0 0 0.3em rgba(255,255,255,0.18)" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "5.5em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "repeating-linear-gradient(90deg, transparent 0 0.75em, #62D9F5 0.75em 2.25em, transparent 2.25em 2.75em) 0 1.5em / 100% 2.5em no-repeat, #012552" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "5.5em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "linear-gradient(#62D9F5, #62D9F5) 1.4em 1.2em / 2.7em 6.6em no-repeat, #011B3D" }} />
                    {' '}
                    <span data-bb="5.5" style={{ position: "absolute", left: "50%", top: "50%", width: "18em", height: "7em", margin: "-7em 0 0 -9em", transformOrigin: "50% 100%", transform: "translateZ(5.5em) rotateZ(45deg) rotateX(-58deg)", transition: "transform 0.4s ease-out", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", pointerEvents: "none" }}>
                      <span style={{ flex: "none", pointerEvents: "auto", marginBottom: "0", padding: "0.4em 0.9em", borderRadius: "99em", border: "0.1em solid #62D9F5", background: v.c?.dine?.lb, color: v.c?.dine?.lf, fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "max(1.35em, 11px)", lineHeight: "1.2", fontWeight: "700", letterSpacing: "0.12em", whiteSpace: "nowrap", boxShadow: "0 0.4em 1.2em rgba(1,27,61,0.55)", transition: "background 0.3s, color 0.3s" }}>RESTAURANT</span>
                      <span style={{ flex: "none", width: "0.16em", height: "1.2em", background: "linear-gradient(#62D9F5, rgba(98,217,245,0.25))" }} />
                    </span>
                  </Link>
                </div>
              </div>
            </Stage3D>
          </div>
        </section>
        {' '}
        <section style={{ background: "#F0F6FF", overflow: "hidden" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "88px clamp(20px, 4vw, 40px)", display: "flex", flexDirection: "column", gap: "32px" }}>
            <div className="ai-top rv">
              <div className="ai-head">
                <span className="ai-eyebrow">AI solutions</span>
                <h2>What we build with AI.</h2>
              </div>
              <div className="ai-side">
                <p>Reading drawings, answering calls and recording every vehicle at the gate. Here are three of the things we have built with AI.</p>
                <Link to="/services">All services →</Link>
              </div>
            </div>
            <AiShowcase />
          </div>
        </section>
        {' '}
        <DotRingCursor as="section" measure={false}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "88px clamp(20px, 4vw, 40px)", display: "flex", flexDirection: "column", gap: "48px" }}>
            <div className="rv" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
                <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Featured projects</p>
                <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#003B82" }}>Recent work, and one concept.</h2>
              </div>
              <Link style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "600", fontSize: "16px" }} to="/portfolio">All projects →</Link>
            </div>
            <div className="rv hm-work">
              <div data-cursor-snap onMouseMove={v.tiltCard} onMouseLeave={v.untilt} className="hm-work-card" style={{ minWidth: "0", boxSizing: "border-box", padding: "16px", border: "1px solid #C9DBF3", borderRadius: "8px", backgroundColor: "#FFFFFF", display: "flex", flexDirection: "column", gap: "14px", transition: "transform 0.25s ease-out, box-shadow 0.25s ease-out" }}>
                <div data-picture-slot="contain" className="hm-shot"><img src="/images/gleedesks/gleedesks-website.jpg" alt="The gleedesks.com home page: One platform to run your entire school, with a phone showing attendance, fees and live bus tracking" loading="lazy" decoding="async" /></div>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>GleeDesks AI</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>The product website and digital marketing for a school management platform that private schools across Tamil Nadu use every day.</p>
                <Link style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "600", fontSize: "16px" }} to="/portfolio/gleedesks">Read the case study →</Link>
              </div>
              <div data-cursor-snap onMouseMove={v.tiltCard} onMouseLeave={v.untilt} className="hm-work-card" style={{ minWidth: "0", boxSizing: "border-box", padding: "16px", border: "1px solid #C9DBF3", borderRadius: "8px", backgroundColor: "#FFFFFF", display: "flex", flexDirection: "column", gap: "14px", transition: "transform 0.25s ease-out, box-shadow 0.25s ease-out" }}>
                <div data-picture-slot="contain" className="hm-shot"><img src="/images/nsk/nsk-home.jpg" alt="The NSK Computer Zone home page: Power your next level, with a gaming PC and live system readings" loading="lazy" decoding="async" /></div>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>NSK Computer Zone</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>A website and social content for a computer shop and PC builder in Trichy.</p>
                <Link style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "600", fontSize: "16px" }} to="/portfolio/nsk-computer-zone">Read the case study →</Link>
              </div>
              <div data-cursor-snap onMouseMove={v.tiltCard} onMouseLeave={v.untilt} className="hm-work-card" style={{ minWidth: "0", boxSizing: "border-box", padding: "16px", border: "1px solid #C9DBF3", borderRadius: "8px", backgroundColor: "#FFFFFF", display: "flex", flexDirection: "column", gap: "14px", transition: "transform 0.25s ease-out, box-shadow 0.25s ease-out" }}>
                <div data-picture-slot="contain" className="hm-shot"><img src="/images/al-mahdi/al-mahdi-home.jpg" alt="The Al Mahdi Packing Company home page: Automatic packing machines, made to order, with a packing machine beside bowls of nuts and spices" loading="lazy" decoding="async" /></div>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Al Mahdi Packing Company</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>A website concept for a Trichy company that builds packing machines to order.</p>
              </div>
            </div>
          </div>
        </DotRingCursor>
        {/* Draws nothing until approved quotes exist in content/testimonials.js. */}
        <Testimonials />
        {' '}
        <section style={{ background: "#012552", color: "#FFFFFF", overflow: "hidden" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px 64px" }}>
            <div className="rv" style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>How we work</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>Launch is not the finish line. We keep improving your software long after it.</h2>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", gap: "16px", padding: "16px 0", borderTop: "1px solid rgba(98,217,245,0.45)" }}>
                  <strong style={{ flex: "none", width: "88px", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "18px", color: "#62D9F5" }}>Listen</strong>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D6E6FB" }}>Every build starts with a conversation about how your business really runs.</p>
                </div>
                <div style={{ display: "flex", gap: "16px", padding: "16px 0", borderTop: "1px solid rgba(98,217,245,0.45)" }}>
                  <strong style={{ flex: "none", width: "88px", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "18px", color: "#62D9F5" }}>Build</strong>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D6E6FB" }}>Working software, delivered in stages you can see and try for yourself.</p>
                </div>
                <div style={{ display: "flex", gap: "16px", padding: "16px 0", borderTop: "1px solid rgba(98,217,245,0.45)" }}>
                  <strong style={{ flex: "none", width: "88px", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "18px", color: "#62D9F5" }}>Improve</strong>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D6E6FB" }}>Whatever we learn after launch goes into the next version. Then we listen again.</p>
                </div>
              </div>
            </div>
            <Stage3D scene="infinity" role="img" aria-label="A metallic blue infinity loop turning slowly, with light travelling around it and particles drifting nearby" className="grow" style={{ position: "relative", flex: "1.3 1 460px", minWidth: "0", height: "460px", perspective: "1400px" }}
            >
              <div style={{ position: "absolute", left: "50%", top: "50%", width: "560px", height: "300px", margin: "-150px 0 0 -280px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(22,119,232,0.5), rgba(22,119,232,0))", filter: "blur(24px)" }} />
              {' '}
              {(v.dots || []).map((d, $index) => (
                <React.Fragment key={$index}>
                  <span style={{ position: "absolute", left: d?.x, top: d?.y, width: d?.s, height: d?.s, borderRadius: "50%", background: "#62D9F5", boxShadow: "0 0 10px #62D9F5", opacity: d?.o, animation: `home-drift ${d?.t} ease-in-out ${d?.dl} infinite alternate` }} />
                </React.Fragment>
              ))}
              {' '}
              <div style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", transform: "rotateX(16deg)" }}>
                <div style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "home-turn 30s linear infinite" }}>
                  {(v.segs || []).map((s, $index) => (
                    <React.Fragment key={$index}>
                      <span style={{ position: "absolute", left: "50%", top: "50%", width: s?.w, height: "28px", margin: `-14px 0 0 ${s?.ml}`, background: "linear-gradient(180deg, #D8F6FF 0%, #1677E8 20%, #003B82 54%, #0B4FB8 78%, #62D9F5 100%)", transform: s?.t, animation: `home-glow 4.8s linear ${s?.d} infinite` }} />
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </Stage3D>
          </div>
        </section>
        {' '}
        <section>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "88px clamp(20px, 4vw, 40px)", display: "flex", flexDirection: "column", gap: "48px" }}>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Why IYANEXT</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#003B82" }}>What you get when you work with us.</h2>
            </div>
            <div className="rv" style={{ display: "flex", flexWrap: "wrap", gap: "40px 32px" }}>
              <div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "56px", fontWeight: "700", lineHeight: "1", color: "#1677E8" }}>01</span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>One team, start to support</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Design, development, marketing and maintenance under one roof, so nothing gets lost in a handover.</p>
              </div>
              <div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "56px", fontWeight: "700", lineHeight: "1", color: "#1677E8" }}>02</span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Products of our own</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>We build and run our own software, so we know first-hand what a system needs once it is live.</p>
              </div>
              <div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "56px", fontWeight: "700", lineHeight: "1", color: "#1677E8" }}>03</span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>AI only where it saves time</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>We add agents and automation only where they take real, repeated work off your team.</p>
              </div>
              <div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "56px", fontWeight: "700", lineHeight: "1", color: "#1677E8" }}>04</span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>India-based, working worldwide</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>A remote team working with businesses across India and abroad.</p>
              </div>
            </div>
            <div className="rv" style={{ display: "flex", flexWrap: "wrap", border: "1px solid #C9DBF3", borderRadius: "6px", background: "#FFFFFF" }}>
              <div style={{ flex: "1 1 320px", boxSizing: "border-box", padding: "32px", display: "flex", flexDirection: "column", gap: "16px", borderRight: "1px solid #C9DBF3" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Working with</span>
                <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", lineHeight: "1.6", color: "#003B82" }}>
                  GleeDesks AI
                  <br />
                  NSK Computer Zone
                  <br />
                  Al Mahdi Packing Company
                </span>
              </div>
              <div style={{ flex: "2 1 420px", boxSizing: "border-box", padding: "32px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "16px" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Our approach</span>
                <p style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "clamp(22px, 2.2vw, 28px)", fontWeight: "500", lineHeight: "1.35", color: "#003B82" }}>Every business has its own challenges. We take the time to understand what you need, work closely with you, and build digital solutions that make everyday work easier.</p>
                <span style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "14px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#0B2545" }}><span aria-hidden="true" style={{ width: "28px", height: "2px", background: "#1677E8" }} />A good project starts with a good conversation.</span>
              </div>
            </div>
          </div>
        </section>
        {' '}
        {' '}
      </div>
      </>
    );
  }
}

export default HomePage;
