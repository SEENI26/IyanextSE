import React, { useRef, useState } from 'react';
import { sendEnquiry } from '../../lib/api.js';
import { PRODUCTS } from '../../content/products.js';
import { SITE } from '../../seo.js';

// The enquiry form on each product page. It posts to the same /api/contact endpoint as the
// Contact page, with the same fields and rules, so the server and the team's email are unchanged.
// The product is preselected; the server logs the enquiry against it in the event log.

const OTHER = 'Something else';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function check(v) {
  const err = {};
  if (v.name.length < 2) err.name = 'Please enter your full name.';
  if (!EMAIL.test(v.email)) err.email = 'Please enter a valid email address.';
  const digits = v.phone.replace(/\D/g, '');
  if (v.phone && (digits.length < 7 || digits.length > 15)) err.phone = 'Please check this phone number.';
  if (v.country.length < 2) err.country = 'Please enter your country.';
  if (!v.service) err.service = 'Please choose a product.';
  if (v.desc.length < 10) err.desc = 'Please tell us a little about what you need, in a sentence or two.';
  if (!v.consent) err.consent = 'Please tick this box so we can reply to you.';
  return err;
}

const ORDER = ['name', 'email', 'phone', 'country', 'service', 'desc', 'consent'];

export default function ProductEnquiry({ product }) {
  const form = useRef(null);
  const done = useRef(null);
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState('');
  const [sent, setSent] = useState(false);
  const id = (n) => `pe-${n}`;

  const sending = useRef(false);

  const submit = (e) => {
    e.preventDefault();
    // Ignore a second click or Enter press while the first enquiry is still being sent.
    if (sending.current) return;
    const f = e.currentTarget.elements;
    const val = (n) => (f[n] && f[n].value ? String(f[n].value).trim() : '');
    const v = { name: val('name'), email: val('email'), phone: val('phone'), company: val('company'), country: val('country'), service: val('service'), desc: val('desc'), consent: !!(f.consent && f.consent.checked), website: val('website') };
    const out = check(v);
    const first = ORDER.find((k) => out[k]);
    if (first) {
      setErr(out);
      const el = f[first];
      if (el && el.focus) el.focus();
      return;
    }
    setErr({});
    setFail('');
    sending.current = true;
    setBusy(true);
    const service = v.service === OTHER ? 'A product demo' : v.service;
    sendEnquiry({ name: v.name, email: v.email, phone: v.phone, company: v.company, country: v.country, service, description: v.desc, consent: true, website: v.website, page: window.location.pathname })
      .then(() => {
        sending.current = false;
        setBusy(false);
        setSent(true);
        requestAnimationFrame(() => done.current && done.current.focus());
      })
      .catch((error) => {
        sending.current = false;
        setBusy(false);
        if (error.fields) setErr(error.fields);
        else setFail(error.message);
      });
  };

  if (sent) {
    return (
      <div className="pd-sent" role="status">
        <h3 ref={done} tabIndex={-1}>Thank you. Your enquiry is with us.</h3>
        <p>We will read it properly and reply by email. If it is urgent, message us on WhatsApp.</p>
        <button type="button" className="pl-btn pl-btn-ghost" onClick={() => setSent(false)}>Send another enquiry</button>
      </div>
    );
  }

  const field = (name, label, input, opt) => (
    <div className={'pd-field' + (err[name] ? ' pd-bad' : '')}>
      <label htmlFor={id(name)}>{label}{opt ? <span className="pd-opt"> (optional)</span> : null}</label>
      {input}
      <span id={id(name) + '-e'} className="pd-err" role="alert">{err[name] || ''}</span>
    </div>
  );
  const aria = (name) => ({ id: id(name), name: name, 'aria-invalid': err[name] ? true : undefined, 'aria-describedby': id(name) + '-e' });

  return (
    <form ref={form} className="pd-form" onSubmit={submit} noValidate aria-label={`Enquiry about ${product.name}`}>
      <div className="pd-row">
        {field('name', 'Full name', <input type="text" autoComplete="name" required {...aria('name')} />)}
        {field('email', 'Email', <input type="email" autoComplete="email" required {...aria('email')} />)}
      </div>
      <div className="pd-row">
        {field('phone', 'Phone or WhatsApp number', <input type="tel" autoComplete="tel" {...aria('phone')} />, true)}
        {field('company', 'School or business name', <input type="text" autoComplete="organization" {...aria('company')} />, true)}
      </div>
      <div className="pd-row">
        {field('service', 'Product', (
          <select defaultValue={product.service} required {...aria('service')}>
            {PRODUCTS.map((p) => <option key={p.slug} value={p.service}>{p.name}</option>)}
            <option value={OTHER}>{OTHER}</option>
          </select>
        ))}
        {field('country', 'Country', <input type="text" autoComplete="country-name" defaultValue="India" required {...aria('country')} />)}
      </div>
      {field('desc', 'What do you need?', <textarea rows={5} required placeholder={`For example: how you work today, and what you would like ${product.short} to do for you.`} {...aria('desc')} />)}
      {/* Left empty by people; bots that fill it are ignored by the server. */}
      <div className="pd-hp" aria-hidden="true">
        <label htmlFor={id('website')}>Website</label>
        <input type="text" id={id('website')} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className={'pd-consent' + (err.consent ? ' pd-bad' : '')}>
        <input type="checkbox" id={id('consent')} name="consent" aria-invalid={err.consent ? true : undefined} aria-describedby={id('consent') + '-e'} />
        <label htmlFor={id('consent')}>I agree to be contacted by IYANEXT about this enquiry. See our <a href="/privacy-policy">privacy policy</a>.</label>
        <span id={id('consent') + '-e'} className="pd-err" role="alert">{err.consent || ''}</span>
      </div>
      {fail ? <p className="pd-fail" role="alert">{fail}</p> : null}
      <div className="pd-submit">
        <button type="submit" className="pl-btn pl-btn-primary" disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'}</button>
        <span className="pd-note">Or email <a href={'mailto:' + SITE.email}>{SITE.email}</a></span>
      </div>
    </form>
  );
}
