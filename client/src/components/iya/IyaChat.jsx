import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { startChat, sendChatMessage, sendChatLead, sendChatFeedback } from '../../lib/iyaApi.js';
import '../../styles/iya.css';

// Nex, the IYANEXT AI Business Assistant: a floating chat on every page.
// Answers come from the server (Claude, or a basic fallback); this component never holds a key.

const STORE_KEY = 'iya-chat-v1';
const VISITOR_KEY = 'iya-visitor';
const OPENED_KEY = 'iya-opened';
const MAX_LEN = 1000;
const PHONES = ['+91 9790380280', '+91 7540055280'];
const EMAIL = 'hello@iyanext.com';
const WHATSAPP = 'https://wa.me/917540055280';

const TEXT = {
  en: {
    welcome: "Hello! Welcome to IYANEXT 👋\n\nI'm Nex, your AI business assistant.\n\nLooking for the right technology to grow your business? I can help you explore our software solutions, understand our services, and connect with our team.\n\nHow can I assist you today?",
    actions: [
      ['services', 'Explore Our Services'],
      ['billing', 'Billing Software'],
      ['custom', 'Custom Software Development'],
      ['website', 'Website Development'],
      ['mobile', 'Mobile App Development'],
      ['consult', 'Get a Free Consultation'],
      ['contact', 'Contact Our Team'],
    ],
    placeholder: 'Type your message…',
    send: 'Send',
    online: 'Online',
    subtitle: 'Your Business Assistant',
    tooltip: 'Chat with Nex',
    notice: "Nex is an AI assistant and can make mistakes. Please don't share sensitive personal details.",
    privacy: 'Privacy policy',
    thanks: 'Thank you for sharing your requirements!\n\nYour enquiry details have been submitted to the IYANEXT team. Our team will review your requirements and contact you.',
    newChat: 'New chat',
    copy: 'Copy reply',
    copied: 'Copied',
    helpful: 'Helpful',
    notHelpful: 'Not helpful',
    thanksFeedback: 'Thanks for the feedback',
    talk: 'Talk to our team',
    call: 'Call',
    email: 'Email',
    whatsapp: 'WhatsApp',
    callback: 'Request a callback',
  },
  ta: {
    welcome: 'வணக்கம்! IYANEXT-க்கு வரவேற்கிறோம் 👋\n\nநான் Nex, உங்கள் AI வணிக உதவியாளர்.\n\nஉங்கள் வணிகம் வளர சரியான தொழில்நுட்பத்தைத் தேடுகிறீர்களா? எங்கள் software தீர்வுகள், சேவைகள் பற்றி அறியவும், எங்கள் குழுவுடன் இணையவும் நான் உதவுகிறேன்.\n\nஇன்று நான் எப்படி உதவலாம்?',
    actions: [
      ['services', 'எங்கள் சேவைகள்'],
      ['billing', 'Billing Software'],
      ['custom', 'Custom Software'],
      ['website', 'Website உருவாக்கம்'],
      ['mobile', 'Mobile App உருவாக்கம்'],
      ['consult', 'இலவச ஆலோசனை'],
      ['contact', 'குழுவைத் தொடர்பு கொள்ள'],
    ],
    placeholder: 'உங்கள் செய்தியை எழுதுங்கள்…',
    send: 'அனுப்பு',
    online: 'Online',
    subtitle: 'உங்கள் வணிக உதவியாளர்',
    tooltip: 'Nex-உடன் பேசுங்கள்',
    notice: 'Nex ஒரு AI உதவியாளர்; தவறுகள் நேரலாம். முக்கியமான தனிப்பட்ட தகவல்களைப் பகிர வேண்டாம்.',
    privacy: 'Privacy policy',
    thanks: 'உங்கள் தேவைகளைப் பகிர்ந்ததற்கு நன்றி!\n\nஉங்கள் enquiry விவரங்கள் IYANEXT குழுவுக்கு அனுப்பப்பட்டன. எங்கள் குழு உங்கள் தேவைகளைப் பார்த்து உங்களைத் தொடர்பு கொள்ளும்.',
    newChat: 'புதிய chat',
    copy: 'நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது',
    helpful: 'உதவியது',
    notHelpful: 'உதவவில்லை',
    thanksFeedback: 'கருத்துக்கு நன்றி',
    talk: 'குழுவுடன் பேச',
    call: 'அழைக்க',
    email: 'Email',
    whatsapp: 'WhatsApp',
    callback: 'திரும்ப அழைக்கக் கோர',
  },
};

// What a welcome button sends, and which panel it always opens.
const ACTION_SEND = {
  services: ['What services do you provide?'],
  billing: ['I need billing software.'],
  custom: ['I need custom software.'],
  website: ['I need a website.'],
  mobile: ['I need a mobile app.'],
  consult: ['I would like a free consultation.', 'lead'],
  contact: ['I want to contact your team.', 'contact'],
};

const now = () => new Date().toISOString();
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
const timeLabel = (iso) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

function loadStore() {
  try {
    const s = JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null');
    if (s && Array.isArray(s.messages)) return s;
  } catch (err) { /* ignore */ }
  return { sessionId: null, lang: 'auto', messages: [] };
}

function visitorId() {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) { id = uid(); localStorage.setItem(VISITOR_KEY, id); }
    return id;
  } catch (err) {
    return null;
  }
}

// ---------- small presentational pieces ----------

function Icon({ name, size = 18 }) {
  const paths = {
    spark: <path d="M12 3.5 13.9 9l5.6 1.9-5.6 1.9L12 18.5l-1.9-5.7L4.5 10.9 10.1 9zM18.5 3v3M20 4.5h-3M5.5 17v3M7 18.5H4" />,
    send: <path d="M5 12h13M13 6l6 6-6 6" />,
    minus: <path d="M6 12h12" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    reset: <path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5" />,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
    up: <path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h5.5a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.3 20H7" />,
    down: <path d="M7 13V4H4v9zM7 13l4 7a2 2 0 0 0 3-2l-1-4h5.5a2 2 0 0 0 2-2.3l-1.2-6A2 2 0 0 0 17.3 4H7" />,
    phone: <path d="M21 16.5v3a2 2 0 0 1-2.2 2 19.6 19.6 0 0 1-8.5-3 19.3 19.3 0 0 1-6-6 19.6 19.6 0 0 1-3-8.6A2 2 0 0 1 3.3 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.3 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></>,
    chat: <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 20 12z" />,
    check: <path d="M20 6 9 17l-5-5" />,
  };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
  );
}

function Avatar({ size = 36 }) {
  return (
    <span className="iya-avatar" style={{ width: size, height: size }} aria-hidden="true">
      <Icon name="spark" size={Math.round(size * 0.5)} />
    </span>
  );
}

// Turns URLs, emails and phone numbers into links. Builds React nodes; never sets HTML.
const LINK = /(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+|\+91[\s-]?\d{5}[\s-]?\d{5})/g;
function linkify(text) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const v = m[0];
    const href = v.startsWith('http') ? v : v.includes('@') ? `mailto:${v}` : `tel:${v.replace(/[\s-]/g, '')}`;
    out.push(<a key={m.index} href={href} target={v.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{v}</a>);
    last = m.index + v.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function RichText({ text }) {
  const blocks = [];
  let list = null;
  text.split('\n').forEach((raw, i) => {
    const line = raw.trimEnd();
    const bullet = line.match(/^\s*(?:[•\-*]|\d+[.)])\s+(.*)$/);
    if (bullet) {
      if (!list) { list = []; blocks.push({ list }); }
      list.push(bullet[1]);
      return;
    }
    list = null;
    if (line.trim()) blocks.push({ p: line, i });
    else blocks.push({ gap: true, i });
  });
  return (
    <div className="iya-rich">
      {blocks.map((b, n) => (b.list
        ? <ul key={n}>{b.list.map((li, k) => <li key={k}>{linkify(li)}</li>)}</ul>
        : b.gap ? <span key={n} className="iya-gap" /> : <p key={n}>{linkify(b.p)}</p>))}
    </div>
  );
}

function ContactCard({ t, onCallback }) {
  return (
    <div className="iya-card iya-contact">
      <span className="iya-card-h">{t.talk}</span>
      {PHONES.map((p) => (
        <a key={p} className="iya-contact-row" href={`tel:${p.replace(/\s/g, '')}`}><Icon name="phone" size={16} />{t.call} {p}</a>
      ))}
      <a className="iya-contact-row" href={`mailto:${EMAIL}`}><Icon name="mail" size={16} />{EMAIL}</a>
      <a className="iya-contact-row" href={WHATSAPP} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={16} />{t.whatsapp}</a>
      <button type="button" className="iya-btn iya-btn-ghost" onClick={onCallback}>{t.callback}</button>
    </div>
  );
}

const SERVICES = ['Billing Software', 'Custom Software Development', 'Website Development', 'Mobile App Development', 'Business Automation / AI', 'Other'];

function LeadForm({ hint = {}, preferred, sessionId, onDone }) {
  const [f, setF] = useState({
    name: hint.name || '',
    business: hint.business || '',
    phone: hint.phone || '',
    email: hint.email || '',
    service: hint.service || '',
    description: hint.description || '',
    preferredContact: preferred || 'phone',
    consent: false,
    website: '',
  });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle');
  const [message, setMessage] = useState('');
  const set = (k) => (e) => {
    setF((v) => ({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
    setErrors((errs) => (errs[k] ? { ...errs, [k]: undefined } : errs));
  };

  const submit = async (e) => {
    e.preventDefault();
    const local = {};
    if (f.name.trim().length < 2) local.name = 'Please enter your name.';
    if (f.phone.replace(/\D/g, '').length < 10) local.phone = 'Please enter a valid mobile number.';
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) local.email = 'Please enter a valid email address.';
    if (!f.consent) local.consent = 'Please tick this box so the team can contact you.';
    setErrors(local);
    if (Object.keys(local).length) return;
    setState('sending');
    setMessage('');
    try {
      await sendChatLead({ ...f, sessionId });
      setState('done');
      onDone();
    } catch (err) {
      setState('idle');
      setErrors(err.fields || {});
      setMessage(err.message);
    }
  };

  if (state === 'done') {
    return <div className="iya-card iya-lead-done"><Icon name="check" size={16} />Enquiry sent</div>;
  }

  const field = (key, label, props = {}) => (
    <label className="iya-field">
      <span>{label}</span>
      <input value={f[key]} onChange={set(key)} aria-invalid={Boolean(errors[key])} {...props} />
      {errors[key] ? <em>{errors[key]}</em> : null}
    </label>
  );

  return (
    <form className="iya-card iya-lead" onSubmit={submit} noValidate>
      <span className="iya-card-h">Share your details</span>
      {field('name', 'Full name *', { autoComplete: 'name', maxLength: 120 })}
      {field('business', 'Business name', { autoComplete: 'organization', maxLength: 160 })}
      {field('phone', 'Mobile number *', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', maxLength: 20, placeholder: '+91 98765 43210' })}
      {field('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 200 })}
      <label className="iya-field">
        <span>Service</span>
        <select value={f.service} onChange={set('service')}>
          <option value="">Choose a service</option>
          {(f.service && !SERVICES.includes(f.service) ? [f.service, ...SERVICES] : SERVICES).map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </label>
      <label className="iya-field">
        <span>Your requirement</span>
        <textarea rows={3} value={f.description} onChange={set('description')} maxLength={2000} />
      </label>
      <fieldset className="iya-field iya-radios">
        <legend>Preferred contact</legend>
        {[['phone', 'Phone'], ['whatsapp', 'WhatsApp'], ['email', 'Email']].map(([v, l]) => (
          <label key={v}><input type="radio" name="iya-pref" value={v} checked={f.preferredContact === v} onChange={set('preferredContact')} />{l}</label>
        ))}
      </fieldset>
      <label className="iya-consent">
        <input type="checkbox" checked={f.consent} onChange={set('consent')} aria-invalid={Boolean(errors.consent)} />
        <span>I agree that IYANEXT may store these details and contact me about this enquiry. <Link to="/privacy-policy">Privacy policy</Link></span>
      </label>
      {errors.consent ? <em className="iya-err">{errors.consent}</em> : null}
      <input className="iya-hp" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} aria-hidden="true" />
      {message ? <p className="iya-err" role="alert">{message}</p> : null}
      <button type="submit" className="iya-btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
    </form>
  );
}

// ---------- the chat ----------

export default function IyaChat() {
  const [store, setStore] = useState(loadStore);
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState('');
  const [seen, setSeen] = useState(() => { try { return localStorage.getItem(OPENED_KEY) === '1'; } catch (e) { return true; } });
  const [copied, setCopied] = useState(null);
  const [away, setAway] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const sessionRef = useRef(store.sessionId);

  const uiLang = store.lang === 'ta' ? 'ta' : 'en';
  const t = TEXT[uiLang];

  useEffect(() => {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (err) { /* storage full or blocked */ }
  }, [store]);

  const update = useCallback((fn) => setStore((s) => fn(s)), []);
  const push = useCallback((msg) => update((s) => ({ ...s, messages: [...s.messages, { id: uid(), time: now(), ...msg }] })), [update]);
  const patch = useCallback((id, p) => update((s) => ({ ...s, messages: s.messages.map((m) => (m.id === id ? { ...m, ...p } : m)) })), [update]);

  // Keep the newest message in view.
  useLayoutEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [store.messages.length, busy, open, minimized]);

  const openChat = () => {
    setOpen(true);
    setMinimized(false);
    if (!seen) { setSeen(true); try { localStorage.setItem(OPENED_KEY, '1'); } catch (e) { /* ignore */ } }
  };

  // Scrolling down moves the button out of the way, scrolling up brings it back. Only the phone
  // styles use this (iya.css); small movements are ignored so the button does not flicker.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      if (y < 80) setAway(false);
      else if (Math.abs(y - last) < 12) return;
      else setAway(y > last);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Focus the input on open (not on touch screens, where it would pop the keyboard up at once).
  useEffect(() => {
    if (open && !minimized && matchMedia('(pointer: fine)').matches) inputRef.current?.focus();
  }, [open, minimized]);

  // Escape closes; on phones the page behind stops scrolling and the panel follows the keyboard.
  useEffect(() => {
    if (!open || minimized) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    const small = matchMedia('(max-width: 640px)').matches;
    const vv = window.visualViewport;
    const fit = () => { if (panelRef.current && vv) panelRef.current.style.setProperty('--iya-vh', `${vv.height}px`); };
    if (small) {
      document.documentElement.classList.add('iya-lock');
      fit();
      vv?.addEventListener('resize', fit);
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('iya-lock');
      vv?.removeEventListener('resize', fit);
    };
  }, [open, minimized]);

  const ensureSession = async (fresh) => {
    if (sessionRef.current && !fresh) return sessionRef.current;
    const { sessionId } = await startChat(visitorId());
    sessionRef.current = sessionId;
    update((s) => ({ ...s, sessionId }));
    return sessionId;
  };

  const send = async (text, force) => {
    const message = text.trim();
    if (!message || busy) return;
    if (message.length > MAX_LEN) return;
    setDraft('');
    // Only the latest reply keeps its quick replies.
    update((s) => ({ ...s, messages: s.messages.map((m) => (m.quick ? { ...m, quick: [] } : m)) }));
    push({ role: 'user', text: message });
    setBusy(true);
    const lang = store.lang === 'auto' ? undefined : store.lang;
    try {
      let res;
      try {
        res = await sendChatMessage(await ensureSession(), message, lang);
      } catch (err) {
        if (err.code !== 'session') throw err;
        res = await sendChatMessage(await ensureSession(true), message, lang);
      }
      push({
        role: 'iya',
        text: res.reply,
        serverId: res.messageId,
        quick: res.quickReplies || [],
        form: res.showLeadForm || force === 'lead' ? { hint: res.leadHint } : null,
        contact: res.showContact || force === 'contact',
        fallback: Boolean(res.fallback),
      });
    } catch (err) {
      push({ role: 'iya', text: `${err.message} You can also reach the team directly:`, error: true, contact: true });
    } finally {
      setBusy(false);
      if (matchMedia('(pointer: fine)').matches) inputRef.current?.focus();
    }
  };

  const onAction = (key, label) => {
    const [text, force] = ACTION_SEND[key];
    send(uiLang === 'ta' ? label : text, force);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(draft);
    }
  };

  // Grow the input with its text, up to about four lines.
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [draft, open, minimized]);

  const copy = async (m) => {
    try {
      await navigator.clipboard.writeText(m.text);
      setCopied(m.id);
      setTimeout(() => setCopied((c) => (c === m.id ? null : c)), 1600);
    } catch (err) { /* clipboard blocked */ }
  };

  const rate = (m, rating) => {
    if (m.rating || !m.serverId || !sessionRef.current) return;
    patch(m.id, { rating });
    sendChatFeedback(sessionRef.current, m.serverId, rating).catch(() => {});
  };

  const leadDone = (m) => {
    patch(m.id, { form: { ...m.form, done: true } });
    push({ role: 'iya', text: t.thanks });
  };

  const requestCallback = () => push({ role: 'iya', text: uiLang === 'ta' ? 'உங்கள் விவரங்களைப் பகிருங்கள், குழு உங்களை அழைக்கும்.' : 'Share your details below and the team will call you back.', form: { hint: {}, preferred: 'phone' } });

  const reset = () => {
    sessionRef.current = null;
    update((s) => ({ sessionId: null, lang: s.lang, messages: [] }));
    setDraft('');
  };

  const cycleLang = () => update((s) => ({ ...s, lang: s.lang === 'ta' ? 'en' : 'ta' }));

  const welcome = { id: 'welcome', role: 'iya', text: t.welcome, time: store.messages[0]?.time || now() };
  const messages = [welcome, ...store.messages];
  const lastIya = [...messages].reverse().find((m) => m.role === 'iya');
  const showActions = store.messages.length === 0;

  return (
    <>
      {!open ? (
        <div className={'iya-launch' + (away ? ' is-away' : '')}>
          <button type="button" className="iya-fab" onClick={openChat} aria-label={t.tooltip} aria-haspopup="dialog">
            <Icon name="spark" size={26} />
            {!seen ? <span className="iya-dot" aria-hidden="true" /> : null}
          </button>
          <span className={'iya-tip' + (!seen ? ' is-first' : '')} aria-hidden="true">{t.tooltip}</span>
        </div>
      ) : null}

      {open ? (
        <section
          ref={panelRef}
          className={'iya-panel' + (minimized ? ' is-min' : '')}
          role="dialog"
          aria-label="Nex, IYANEXT AI Business Assistant"
          lang={uiLang === 'ta' ? 'ta' : 'en'}
        >
          <header className="iya-head">
            <button type="button" className="iya-head-main" onClick={() => minimized && setMinimized(false)} tabIndex={minimized ? 0 : -1} aria-label={minimized ? 'Open the chat' : undefined}>
              <Avatar />
              <span className="iya-head-text">
                <strong>Nex – IYANEXT AI</strong>
                <span className="iya-sub">{t.subtitle}</span>
                <span className="iya-status"><i className="iya-online" aria-hidden="true" />{t.online}</span>
              </span>
            </button>
            <div className="iya-head-btns">
              {!minimized ? (
                <>
                  <button type="button" className="iya-icon-btn iya-lang" onClick={cycleLang} aria-label={uiLang === 'ta' ? 'Switch to English' : 'தமிழுக்கு மாற்று (Switch to Tamil)'}>{uiLang === 'ta' ? 'EN' : 'த'}</button>
                  <button type="button" className="iya-icon-btn" onClick={reset} aria-label={t.newChat} title={t.newChat}><Icon name="reset" size={17} /></button>
                </>
              ) : null}
              <button type="button" className="iya-icon-btn" onClick={() => setMinimized((v) => !v)} aria-label={minimized ? 'Expand' : 'Minimize'} title={minimized ? 'Expand' : 'Minimize'}><Icon name="minus" size={18} /></button>
              <button type="button" className="iya-icon-btn" onClick={() => setOpen(false)} aria-label="Close chat" title="Close"><Icon name="close" size={18} /></button>
            </div>
          </header>

          {!minimized ? (
            <>
              <div className="iya-list" ref={listRef} aria-live="polite" aria-relevant="additions">
                {messages.map((m) => (
                  <div key={m.id} className={'iya-msg ' + (m.role === 'user' ? 'is-user' : 'is-iya') + (m.error ? ' is-error' : '')}>
                    {m.role === 'iya' ? <Avatar size={28} /> : null}
                    <div className="iya-msg-body">
                      <div className="iya-bubble"><RichText text={m.text} /></div>
                      {m.id === 'welcome' && showActions ? (
                        <div className="iya-actions">
                          {t.actions.map(([key, label]) => (
                            <button key={key} type="button" className="iya-chip" onClick={() => onAction(key, label)} disabled={busy}>{label}</button>
                          ))}
                        </div>
                      ) : null}
                      {m.contact ? <ContactCard t={t} onCallback={requestCallback} /> : null}
                      {m.form ? (m.form.done
                        ? <div className="iya-card iya-lead-done"><Icon name="check" size={16} />Enquiry sent</div>
                        : <LeadForm hint={m.form.hint} preferred={m.form.preferred} sessionId={sessionRef.current} onDone={() => leadDone(m)} />) : null}
                      {m === lastIya && m.quick && m.quick.length ? (
                        <div className="iya-actions">
                          {m.quick.map((q) => <button key={q} type="button" className="iya-chip" onClick={() => send(q)} disabled={busy}>{q}</button>)}
                        </div>
                      ) : null}
                      <div className="iya-meta">
                        <time dateTime={m.time}>{timeLabel(m.time)}</time>
                        {m.role === 'iya' && m.id !== 'welcome' && !m.error ? (
                          <span className="iya-tools">
                            <button type="button" onClick={() => copy(m)} aria-label={t.copy} title={t.copy}>{copied === m.id ? <Icon name="check" size={14} /> : <Icon name="copy" size={14} />}</button>
                            {m.serverId ? (
                              <>
                                <button type="button" onClick={() => rate(m, 'helpful')} aria-label={t.helpful} title={t.helpful} aria-pressed={m.rating === 'helpful'} disabled={Boolean(m.rating)}><Icon name="up" size={14} /></button>
                                <button type="button" onClick={() => rate(m, 'not_helpful')} aria-label={t.notHelpful} title={t.notHelpful} aria-pressed={m.rating === 'not_helpful'} disabled={Boolean(m.rating)}><Icon name="down" size={14} /></button>
                              </>
                            ) : null}
                            {copied === m.id ? <span className="iya-flash">{t.copied}</span> : m.rating ? <span className="iya-flash">{t.thanksFeedback}</span> : null}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ))}
                {busy ? (
                  <div className="iya-msg is-iya">
                    <Avatar size={28} />
                    <div className="iya-bubble iya-typing" aria-label="Nex is typing"><i /><i /><i /></div>
                  </div>
                ) : null}
              </div>

              <form className="iya-input" onSubmit={(e) => { e.preventDefault(); send(draft); }}>
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value.slice(0, MAX_LEN))}
                  onKeyDown={onKeyDown}
                  placeholder={t.placeholder}
                  aria-label={t.placeholder}
                  maxLength={MAX_LEN}
                />
                <button type="submit" className="iya-send" disabled={busy || !draft.trim()} aria-label={t.send}>
                  {busy ? <span className="iya-spin" aria-hidden="true" /> : <Icon name="send" size={18} />}
                </button>
              </form>
              <p className="iya-notice">{t.notice} <Link to="/privacy-policy">{t.privacy}</Link></p>
            </>
          ) : null}
        </section>
      ) : null}
    </>
  );
}
