import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { sendEnquiry } from '../lib/api.js';
import Stage3D from '../components/three/Stage3D.jsx';
import BrandIcon from '../components/BrandIcon.jsx';
import '../styles/pages/contact.css';

const SERVICES = [
  'Website Development',
  'Boutique Website Design',
  'Custom Software Development',
  'Mobile App Development',
  'AI Development',
  'Document Data Extraction',
  'Voice AI Assistants',
  'Vehicle Entry Management for Apartment Security',
  'Agentic AI Resume Analyser',
  'Automation Solutions',
  'Digital Marketing',
  'UI/UX Design',
  'Maintenance & Support',
  'GleeDesks School ERP',
  'Offline Billing Software',
  'Online Billing Software',
  'Restaurant Ordering System',
  'Hotel Management System',
  'A product demo',
];

/**
 * The "Service required" dropdown. A styled list in place of the browser's own
 * menu, so it matches the form. It keeps the same behaviour: arrow keys, Home
 * and End, Enter or Space to choose, Escape to close, typing a letter to jump.
 * The chosen value is sent with the form through a hidden input named "service".
 */
function ServiceSelect({ invalid }) {
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const list = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (root.current && !root.current.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  useEffect(() => {
    if (!open || !list.current) return;
    const el = list.current.children[active];
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const show = () => { setActive(Math.max(0, SERVICES.indexOf(value))); setOpen(true); };
  const choose = (i) => { setValue(SERVICES[i]); setOpen(false); if (button.current) button.current.focus(); };

  const onKey = (e) => {
    const last = SERVICES.length - 1;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show(); }
      return;
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => Math.min(last, i + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => Math.max(0, i - 1)); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
    else if (e.key === 'End') { e.preventDefault(); setActive(last); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(active); }
    else if (e.key === 'Escape') { e.preventDefault(); setOpen(false); }
    else if (e.key === 'Tab') setOpen(false);
    else if (e.key.length === 1) {
      const k = e.key.toLowerCase();
      const from = SERVICES.findIndex((x, i) => i > active && x.toLowerCase().startsWith(k));
      const hit = from >= 0 ? from : SERVICES.findIndex((x) => x.toLowerCase().startsWith(k));
      if (hit >= 0) setActive(hit);
    }
  };

  return (
    <div className="ct-dd" ref={root}>
      <input type="hidden" name="service" value={value} />
      <button
        ref={button}
        type="button"
        id="f-service"
        className={'ct-input ct-dd-btn' + (open ? ' is-open' : '')}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="f-service-list"
        aria-labelledby="l-service f-service"
        aria-invalid={invalid}
        aria-describedby="e-service"
        aria-activedescendant={open ? 'f-service-' + active : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
      >
        <span className={value ? '' : 'ct-dd-ph'}>{value || 'Choose a service'}</span>
        <svg className="ct-dd-chev" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {open ? (
        <ul ref={list} id="f-service-list" role="listbox" aria-labelledby="l-service" className="ct-dd-list">
          {SERVICES.map((x, i) => (
            <li
              key={x}
              id={'f-service-' + i}
              role="option"
              aria-selected={x === value}
              className={'ct-dd-opt' + (i === active ? ' is-active' : '')}
              onPointerEnter={() => setActive(i)}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              <span>{x}</span>
              {x === value ? (
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

// Ported from the IYANEXT design source (Contact.dc.html).
// renderVals() computes everything the markup needs; render() is the markup.
class ContactPage extends React.Component {
  state = {};

  setNet = (el) => { this.net = el; };
  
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
  let seed = 23;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  this._pts = [];
  for (let i = 0; i < 64; i++) {
  this._pts.push({ x: rnd(), y: rnd(), vx: (rnd() - 0.5) * 0.0005, vy: (rnd() - 0.5) * 0.0006, r: 1 + rnd() * 1.6 });
  }
  }
  const pts = this._pts;
  const draw = () => {
  const w = c.clientWidth;
  const h = c.clientHeight;
  if (!w || !h) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
  if (d < 150) {
  ctx.strokeStyle = 'rgba(98,217,245,' + (0.34 * (1 - d / 150)).toFixed(3) + ')';
  ctx.beginPath();
  ctx.moveTo(pts[i].x * w, pts[i].y * h);
  ctx.lineTo(pts[j].x * w, pts[j].y * h);
  ctx.stroke();
  }
  }
  }
  if (this.mx != null) {
  for (let i = 0; i < pts.length; i++) {
  const dx = pts[i].x * w - this.mx;
  const dy = pts[i].y * h - this.my;
  const d = Math.sqrt(dx * dx + dy * dy);
  if (d < 190) {
  ctx.strokeStyle = 'rgba(216,246,255,' + (0.7 * (1 - d / 190)).toFixed(3) + ')';
  ctx.beginPath();
  ctx.moveTo(this.mx, this.my);
  ctx.lineTo(pts[i].x * w, pts[i].y * h);
  ctx.stroke();
  }
  }
  }
  ctx.fillStyle = '#62D9F5';
  for (let i = 0; i < pts.length; i++) {
  ctx.beginPath();
  ctx.arc(pts[i].x * w, pts[i].y * h, pts[i].r, 0, 6.2832);
  ctx.fill();
  }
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
  
  renderVals() {
  const s = this.state || {};
  const err = s.err || {};
  const sent = !!s.sent;
  const still = this.still();
  const keys = ['name', 'email', 'phone', 'country', 'service', 'desc', 'consent'];
  const bd = {};
  const bad = {};
  const msg = {};
  keys.forEach((k) => {
  bad[k] = !!err[k];
  bd[k] = err[k] ? '#FFC2C2' : 'rgba(214,230,251,0.6)';
  msg[k] = err[k] || '';
  });
  return {
  yes: true,
  busy: !!s.busy,
  fail: s.fail || '',
  sendLabel: s.busy ? 'Sending…' : 'Send enquiry',
  open: !sent,
  sent: sent,
  err: msg,
  bd: bd,
  bad: bad,
  setNet: this.setNet,
  netMove: (e) => {
  if (still) return;
  const r = e.currentTarget.getBoundingClientRect();
  this.mx = e.clientX - r.left;
  this.my = e.clientY - r.top;
  },
  netRest: () => { this.mx = null; },
  submit: (e) => {
  e.preventDefault();
  // A second click or Enter press while the first is still sending must not send a second enquiry.
  if (this._sending) return;
  const f = e.currentTarget.elements;
  const v = (n) => (f[n] && f[n].value ? String(f[n].value).trim() : '');
  const out = {};
  if (v('name').length < 2) out.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))) out.email = 'Please enter a valid email address.';
  const phoneDigits = v('phone').replace(/\D/g, '');
  if (v('phone') && (phoneDigits.length < 7 || phoneDigits.length > 15)) out.phone = 'Please check this phone number.';
  if (v('country').length < 2) out.country = 'Please enter your country.';
  if (!v('service')) out.service = 'Please choose a service.';
  if (v('desc').length < 10) out.desc = 'Please describe the project in a sentence or two.';
  if (!(f.consent && f.consent.checked)) out.consent = 'Please tick this box so we can reply to you.';
  const first = keys.filter((k) => out[k])[0];
  if (first) {
  this.setState({ err: out });
  const target = first === 'service' ? document.getElementById('f-service') : f[first];
  if (target && target.focus) target.focus();
  return;
  }
  const data = { name: v('name'), email: v('email'), phone: v('phone'), company: v('company'), country: v('country'), service: v('service'), description: v('desc'), consent: true, website: v('website'), page: window.location.pathname };
  this._sending = true;
  this.setState({ err: {}, busy: true, fail: '' });
  sendEnquiry(data)
    .then(() => { this._sending = false; this.setState({ busy: false, sent: true }); })
    .catch((error) => { this._sending = false; this.setState({ busy: false, err: error.fields || {}, fail: error.fields ? '' : error.message }); });
  },
  again: () => this.setState({ sent: false, err: {} }),
  mag: (e) => {
  if (still) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.translate = ((e.clientX - r.left - r.width / 2) * 0.2).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px';
  },
  magOut: (e) => { e.currentTarget.style.translate = '0px 0px'; }
  };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
      <div style={{ fontFamily: "Inter, system-ui, sans-serif", color: "#0B2545", background: "#FFFFFF", overflowX: "clip" }}>
        <section onMouseMove={v.netMove} onMouseLeave={v.netRest} style={{ position: "relative", backgroundColor: "#011B3D", backgroundImage: "radial-gradient(ellipse at 24% 46%, rgba(22,119,232,0.55), rgba(1,27,61,0) 52%), radial-gradient(ellipse at 82% 20%, rgba(98,217,245,0.22), rgba(1,27,61,0) 46%)", color: "#FFFFFF", overflow: "hidden" }}>
          <canvas ref={v.setNet} aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }} />
          {' '}
          <div style={{ position: "relative", maxWidth: "var(--page)", margin: "0 auto", boxSizing: "border-box", padding: "80px clamp(20px, 4vw, 40px) 96px", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "40px 64px" }}>
            <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Contact</p>
              <h1 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(42px, 5.4vw, 80px)", lineHeight: "0.96", letterSpacing: "-0.03em" }}>Tell us what you want to build.</h1>
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "20px", lineHeight: "1.6", color: "#D6E6FB" }}>You do not need a finished brief. Just tell us what you have in mind and we will help you shape it.</p>
              <Stage3D scene="contact" role="img" aria-label="A glowing core with email, chat, phone and web icons orbiting it on connecting lines" style={{ position: "relative", height: "360px", perspective: "1200px" }}
              >
                <div style={{ position: "absolute", left: "50%", top: "50%", width: "0", height: "0", transformStyle: "preserve-3d", transform: "rotateX(-16deg)" }}>
                  <span style={{ position: "absolute", left: "-62px", top: "-62px", width: "124px", height: "124px", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFFFFF, #62D9F5 34%, #1677E8 66%, #012552)", boxShadow: "0 0 90px rgba(98,217,245,0.85)" }} />
                  {' '}
                  <span style={{ position: "absolute", left: "-105px", top: "-105px", width: "210px", height: "210px", transformStyle: "preserve-3d", transform: "rotateX(74deg)" }}>
                    <span style={{ position: "absolute", inset: "0", boxSizing: "border-box", border: "2px solid rgba(98,217,245,0.8)", borderRadius: "50%", animation: "contact-spinz 14s linear infinite" }}>
                      <span style={{ position: "absolute", left: "-5px", top: "50%", width: "10px", height: "10px", marginTop: "-5px", borderRadius: "50%", background: "#FFFFFF" }} />
                    </span>
                  </span>
                  {' '}
                  <div style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0", transformStyle: "preserve-3d", animation: "contact-turn 28s linear infinite" }}>
                    <div style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0", transformStyle: "preserve-3d", transform: "rotateY(0deg) translateZ(170px)" }}>
                      <span style={{ position: "absolute", left: "0", top: "0", width: "170px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.7", animation: "contact-dash 0.9s linear infinite" }} />
                      {' '}
                      <div style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0", transformStyle: "preserve-3d", transform: "rotateY(0deg)" }}>
                        <div style={{ position: "absolute", left: "-34px", top: "-34px", width: "68px", height: "68px", boxSizing: "border-box", border: "1px solid rgba(255,255,255,0.75)", borderRadius: "50%", background: "rgba(255,255,255,0.14)", WebkitBackdropFilter: "blur(8px)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", animation: "contact-back 28s linear infinite" }}>
                          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    {' '}
                    <div style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0", transformStyle: "preserve-3d", transform: "rotateY(90deg) translateZ(170px)" }}>
                      <span style={{ position: "absolute", left: "0", top: "0", width: "170px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.7", animation: "contact-dash 0.9s linear infinite" }} />
                      {' '}
                      <div style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0", transformStyle: "preserve-3d", transform: "rotateY(-90deg)" }}>
                        <div style={{ position: "absolute", left: "-34px", top: "-34px", width: "68px", height: "68px", boxSizing: "border-box", border: "1px solid rgba(255,255,255,0.75)", borderRadius: "50%", background: "rgba(255,255,255,0.14)", WebkitBackdropFilter: "blur(8px)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", animation: "contact-back 28s linear infinite" }}>
                          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 5h16v11H10l-5 4v-4H4z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    {' '}
                    <div style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0", transformStyle: "preserve-3d", transform: "rotateY(180deg) translateZ(170px)" }}>
                      <span style={{ position: "absolute", left: "0", top: "0", width: "170px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.7", animation: "contact-dash 0.9s linear infinite" }} />
                      {' '}
                      <div style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0", transformStyle: "preserve-3d", transform: "rotateY(-180deg)" }}>
                        <div style={{ position: "absolute", left: "-34px", top: "-34px", width: "68px", height: "68px", boxSizing: "border-box", border: "1px solid rgba(255,255,255,0.75)", borderRadius: "50%", background: "rgba(255,255,255,0.14)", WebkitBackdropFilter: "blur(8px)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", animation: "contact-back 28s linear infinite" }}>
                          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    {' '}
                    <div style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0", transformStyle: "preserve-3d", transform: "rotateY(270deg) translateZ(170px)" }}>
                      <span style={{ position: "absolute", left: "0", top: "0", width: "170px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.7", animation: "contact-dash 0.9s linear infinite" }} />
                      {' '}
                      <div style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0", transformStyle: "preserve-3d", transform: "rotateY(-270deg)" }}>
                        <div style={{ position: "absolute", left: "-34px", top: "-34px", width: "68px", height: "68px", boxSizing: "border-box", border: "1px solid rgba(255,255,255,0.75)", borderRadius: "50%", background: "rgba(255,255,255,0.14)", WebkitBackdropFilter: "blur(8px)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", animation: "contact-back 28s linear infinite" }}>
                          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Stage3D>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <a href="mailto:hello@iyanext.com" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 20px", border: "1.5px solid #FFFFFF", color: "#FFFFFF", borderRadius: "4px", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}>hello@iyanext.com</a>
                <a href="https://iyanext.com/" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 20px", border: "1.5px solid #FFFFFF", color: "#FFFFFF", borderRadius: "4px", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}>iyanext.com</a>
                <a href="https://wa.me/917540055280" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "0 20px", border: "1.5px solid #FFFFFF", color: "#FFFFFF", borderRadius: "4px", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}><BrandIcon name="whatsapp" />WhatsApp</a>
              </div>
            </div>
            <div style={{ flex: "1 1 460px", minWidth: "0", boxSizing: "border-box", padding: "clamp(24px, 3vw, 40px)", border: "1px solid rgba(214,230,251,0.45)", borderRadius: "16px", background: "rgba(255,255,255,0.09)", WebkitBackdropFilter: "blur(20px)", backdropFilter: "blur(20px)", boxShadow: "0 40px 90px rgba(0,0,0,0.4)", display: "flex", flexDirection: "column", gap: "24px" }}>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(26px, 2.8vw, 36px)", lineHeight: "1.1", letterSpacing: "-0.02em" }}>Tell us about your project</h2>
              {v.open ? (
                <>
                  <form onSubmit={v.submit} noValidate={v.yes} className="ct-form">
                    <div className="ct-row">
                      <div className="ct-field">
                        <label htmlFor="f-name" className="ct-label">Full name</label>
                        <input id="f-name" name="name" type="text" autoComplete="name" className="ct-input" aria-invalid={v.bad?.name} aria-describedby="e-name" />
                        <span id="e-name" role="alert" className="ct-err">{v.err?.name}</span>
                      </div>
                      <div className="ct-field">
                        <label htmlFor="f-email" className="ct-label">Email</label>
                        <input id="f-email" name="email" type="email" autoComplete="email" className="ct-input" aria-invalid={v.bad?.email} aria-describedby="e-email" />
                        <span id="e-email" role="alert" className="ct-err">{v.err?.email}</span>
                      </div>
                    </div>
                    <div className="ct-row">
                      <div className="ct-field">
                        <label htmlFor="f-phone" className="ct-label">Phone or WhatsApp number <span className="ct-opt">(optional)</span></label>
                        <input id="f-phone" name="phone" type="tel" autoComplete="tel" className="ct-input" aria-invalid={v.bad?.phone} aria-describedby="e-phone" />
                        <span id="e-phone" role="alert" className="ct-err">{v.err?.phone}</span>
                      </div>
                      <div className="ct-field">
                        <label htmlFor="f-company" className="ct-label">Company name <span className="ct-opt">(optional)</span></label>
                        <input id="f-company" name="company" type="text" autoComplete="organization" className="ct-input" />
                        <span className="ct-err" />
                      </div>
                    </div>
                    <div className="ct-row">
                      <div className="ct-field">
                        <label htmlFor="f-country" className="ct-label">Country</label>
                        <input id="f-country" name="country" type="text" autoComplete="country-name" className="ct-input" aria-invalid={v.bad?.country} aria-describedby="e-country" />
                        <span id="e-country" role="alert" className="ct-err">{v.err?.country}</span>
                      </div>
                      <div className="ct-field">
                        <span id="l-service" className="ct-label">Service required</span>
                        <ServiceSelect invalid={v.bad?.service} />
                        <span id="e-service" role="alert" className="ct-err">{v.err?.service}</span>
                      </div>
                    </div>
                      <div className="ct-field">
                        <label htmlFor="f-desc" className="ct-label">Project description</label>
                        <textarea id="f-desc" name="desc" rows="5" className="ct-input ct-area" placeholder="What are you building, who is it for, and is there a deadline?" aria-invalid={v.bad?.desc} aria-describedby="e-desc" />
                        <span id="e-desc" role="alert" className="ct-err">{v.err?.desc}</span>
                      </div>
                    <div className="ct-field">
                      <label className="ct-check">
                        <input type="checkbox" name="consent" aria-invalid={v.bad?.consent} aria-describedby="e-consent" />
                        <span>I agree to be contacted about this enquiry.</span>
                      </label>
                      <span id="e-consent" role="alert" className="ct-err">{v.err?.consent}</span>
                    </div>
                    {/* Honeypot: hidden from people, tempting for bots. The server drops any enquiry that fills it. */}
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }} />
                    <p className="ct-note">We never sell your details. Read the <Link to="/privacy-policy">privacy policy</Link> to see how we use them.</p>
                    {v.fail ? <p role="alert" className="ct-fail">{v.fail}</p> : null}
                    <button type="submit" disabled={v.busy} onMouseMove={v.mag} onMouseLeave={v.magOut} className="ct-send">
                      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4z" /></svg>
                      {v.sendLabel}
                    </button>
                  </form>
                </>
              ) : null}
              {v.sent ? (
                <>
                  <div role="status" style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "8px 0 16px" }}>
                    <svg viewBox="0 0 48 48" width="56" height="56" aria-hidden="true" fill="none" stroke="#62D9F5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="24" cy="24" r="21" />
                      <path d="M14 25l7 7 13-15" />
                    </svg>
                    <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "32px", fontWeight: "600", lineHeight: "1.15" }}>Thank you. Your enquiry is with us.</h3>
                    <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#D6E6FB" }}>We will read it properly and reply by email. If it is urgent, message us on WhatsApp.</p>
                    <button type="button" onClick={v.again} style={{ alignSelf: "flex-start", minHeight: "48px", padding: "0 22px", border: "1.5px solid #FFFFFF", borderRadius: "4px", background: "none", color: "#FFFFFF", fontFamily: "inherit", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>Send another enquiry</button>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </section>
        {' '}
        <section>
          <div style={{ maxWidth: "var(--page)", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexWrap: "wrap", gap: "48px 72px" }}>
            <div className="rv" style={{ flex: "1 1 400px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>What happens next</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(28px, 3.2vw, 44px)", lineHeight: "1.08", letterSpacing: "-0.02em", color: "#003B82" }}>Three steps from message to plan.</h2>
              <div style={{ display: "flex", gap: "16px", padding: "20px 0", borderTop: "1px solid #C9DBF3" }}>
                <span style={{ flex: "none", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "28px", fontWeight: "700", lineHeight: "1", color: "#1677E8" }}>1</span>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6" }}>
                  <strong>We read it and reply by email</strong>
                  {' '}
                  with any questions we have.
                </p>
              </div>
              <div style={{ display: "flex", gap: "16px", padding: "20px 0", borderTop: "1px solid #C9DBF3" }}>
                <span style={{ flex: "none", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "28px", fontWeight: "700", lineHeight: "1", color: "#1677E8" }}>2</span>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6" }}>
                  <strong>A short call</strong>
                  {' '}
                  to understand the work and the people who will use it.
                </p>
              </div>
              <div style={{ display: "flex", gap: "16px", padding: "20px 0", borderTop: "1px solid #C9DBF3", borderBottom: "1px solid #C9DBF3" }}>
                <span style={{ flex: "none", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "28px", fontWeight: "700", lineHeight: "1", color: "#1677E8" }}>3</span>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6" }}>
                  <strong>A written scope, timeline and quote</strong>
                  {' '}
                  you can decide on without pressure.
                </p>
              </div>
            </div>
            <div className="rv" style={{ flex: "1 1 400px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Reach us directly</p>
              <div style={{ display: "flex", flexDirection: "column", padding: "8px 28px", background: "#EAF3FF", borderRadius: "10px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "4px 24px", padding: "20px 0", borderBottom: "1px solid #C9DBF3" }}>
                  <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "20px", fontWeight: "600", color: "#003B82" }}>Email</span>
                  <a href="mailto:hello@iyanext.com" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "18px", fontWeight: "600" }}>hello@iyanext.com</a>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "4px 24px", padding: "20px 0", borderBottom: "1px solid #C9DBF3" }}>
                  <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "20px", fontWeight: "600", color: "#003B82" }}>Website</span>
                  <a href="https://iyanext.com/" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "18px", fontWeight: "600" }}>IYANEXT home page</a>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "4px 24px", padding: "20px 0" }}>
                  <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "20px", fontWeight: "600", color: "#003B82" }}>WhatsApp</span>
                  <a href="https://wa.me/917540055280" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", fontSize: "18px", fontWeight: "600" }}><BrandIcon name="whatsapp" />Chat with us on WhatsApp</a>
                </div>
              </div>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>We work with businesses in India and around the world.</p>
            </div>
          </div>
        </section>
        {' '}
      </div>
      </>
    );
  }
}

export default ContactPage;
