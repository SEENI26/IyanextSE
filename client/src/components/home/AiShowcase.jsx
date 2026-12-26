import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnprScene from './AnprScene.jsx';

// Three AI builds in one bordered grid (narrow and wide cells alternate), each with a small working sample.
// The floor plan, the call and the gate entry are illustrations, not client data.
// CareerIntel.jsx is no longer shown on the home page: it speaks to job seekers, and the buyers here are businesses.

const I = {
  doc: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h6" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" /></>,
  layers: <path d="m12 3 9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5" />,
  grid: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 12h18M12 4v16" /></>,
  calc: <><rect x="5" y="3" width="14" height="18" rx="2.5" /><path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" /></>,
  edit: <><path d="M11 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-5" /><path d="M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z" /></>,
  scan: <><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" /><circle cx="12" cy="12" r="3" /></>,
  download: <path d="M12 3v12M7 11l5 5 5-5M4 20h16" />,
  check: <path d="M20 6 9 17l-5-5" />,
  ruler: <><path d="M21.3 15.3 8.7 2.7a1 1 0 0 0-1.4 0L2.7 7.3a1 1 0 0 0 0 1.4l12.6 12.6a1 1 0 0 0 1.4 0l4.6-4.6a1 1 0 0 0 0-1.4z" /><path d="M7.5 10.5l2-2M10.5 13.5l2-2M13.5 16.5l2-2" /></>,
  refresh: <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />,
  bot: <><rect x="4" y="8" width="16" height="12" rx="4" /><path d="M12 4v4M9 14h.01M15 14h.01M2 14h2M20 14h2" /><circle cx="12" cy="3.5" r="1" /></>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1z" />,
  translate: <path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" />,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
  calendar: <><rect x="3" y="4" width="18" height="17" rx="2.5" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  send: <path d="M12 19V5M6 11l6-6 6 6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  cart: <><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20.5 7H6" /></>,
  receipt: <><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" /><path d="M9 7h6M9 11h6M9 15h4" /></>,
  box: <><path d="M21 8 12 3 3 8v8l9 5 9-5z" /><path d="M3 8l9 5 9-5M12 13v8" /></>,
  message: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
  bell: <><path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7" /><path d="M10 20a2 2 0 0 0 4 0" /></>,
  flow: <><rect x="3" y="3" width="6" height="6" rx="1.5" /><rect x="15" y="15" width="6" height="6" rx="1.5" /><path d="M9 6h6a3 3 0 0 1 3 3v6" /></>,
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />,
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  gauge: <><path d="M4 18a9 9 0 1 1 16 0" /><path d="m12 15 4-6" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" /></>,
  camera: <><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" /><circle cx="12" cy="13" r="3.5" /></>,
  okcircle: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
};

const DOC_FEATURES = [
  ['Rooms and floor areas', 'layers'],
  ['Door and window schedules', 'grid'],
  ['Bill of quantities (BOQ)', 'calc'],
  ['Title blocks and revisions', 'edit'],
  ['OCR for scanned drawings', 'scan'],
  ['Excel, JSON and BIM export', 'download'],
];
// Rooms of the sample plan, in the order the highlight visits them. Areas follow the drawn proportions.
const ROOMS = [
  { k: 'bed2', name: 'Bed 2', area: '17.3', x: 256, y: 141, w: 123, h: 153, tx: 318, ty: 208 },
  { k: 'living', name: 'Living', area: '24.8', x: 36, y: 26, w: 208, h: 133, tx: 140, ty: 80 },
  { k: 'bed1', name: 'Bed 1', area: '23.1', x: 36, y: 171, w: 208, h: 123, tx: 140, ty: 226 },
  { k: 'bath', name: 'Bath', area: '13.5', x: 391, y: 141, w: 93, h: 153, tx: 438, ty: 208 },
  { k: 'kitchen', name: 'Kitchen', area: '21.5', x: 256, y: 26, w: 228, h: 103, tx: 370, ty: 68 },
];
// The table beside the plan lists the same rooms in reading order; the total is their sum.
const TABLE = ['living', 'kitchen', 'bed1', 'bed2', 'bath'];
const TOTAL = '100.2';
const VOICE_TAGS = [
  ['Incoming and outgoing calls', 'phone'],
  ['Multiple languages', 'translate'],
  ['Connects to your CRM', 'users'],
  ['Books into your calendar', 'calendar'],
];
const BARS = [5, 9, 5, 5, 13, 5, 9, 5, 5, 9, 13, 9, 5, 9, 13, 13, 5, 9, 5, 13, 9, 5, 9, 13, 5, 9, 9, 5];
const PLATE_STEPS = ['Number plate read at the gate', 'Resident list checked', 'Entry time saved'];
const GATE_PLATE = 'TN 45 AB 1234'; // the plate on the car in the 3D scene
const GATE_ROWS = [['Type', 'Resident'], ['Flat', 'B-204'], ['Entry', '10:42 AM']];
const TEAM_CAN = [
  ['Let residents in quickly.', 'Registered vehicles are recognised at the gate.'],
  ['Record every visitor.', 'Save the vehicle number, the flat visited and the entry time.'],
  ['See who is still inside.', 'Vehicles with no exit entry stay on the list.'],
  ['Stop unknown vehicles.', 'The guard checks with the flat before opening the gate.'],
  ['Find past entries.', 'Search by vehicle number or date.'],
];
const WA_GATE = 'https://wa.me/917540055280?text=' + encodeURIComponent("Hi IYANEXT, I'd like a demo of vehicle entry management for my apartment.").replace(/'/g, '%27');

function Icon({ name, size = 18, stroke = 1.9 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">{I[name]}</svg>
  );
}

// Counts 0..count-1 on a timer while `active`; `rest` is what it shows when motion is off.
function useLoop(count, ms, active, rest) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return undefined;
    const id = setInterval(() => setN((v) => (v + 1) % count), ms);
    return () => clearInterval(id);
  }, [count, ms, active]);
  return rest === undefined ? n : rest;
}
const on = (base, yes) => (yes ? base + ' is-on' : base);

function DocDemo({ live, still }) {
  const i = useLoop(ROOMS.length, 2100, live, still ? 0 : undefined);
  const room = ROOMS[i];
  return (
    <>
    <div className="ai-doc">
      <figure className="ai-card ai-plan" role="img" aria-label="Sample: a ground floor plan with five rooms. Each room is outlined in turn and its area is read off into a table beside the plan, for example Bed 2 at 17.3 square metres. The five rooms total 100.2 square metres.">
        <div className="ai-plan-head" aria-hidden="true">
          <span className="ai-file"><span className="ai-file-ico"><Icon name="doc" size={15} stroke={2.1} /></span>A-101_Ground_Floor.pdf</span>
          <span key={room.k} className="ai-pick"><Icon name="scan" size={13} stroke={2.3} />{room.name} · {room.area} m²</span>
        </div>
        <div className="ai-plan-frame" aria-hidden="true">
          <svg className="ai-plan-svg" viewBox="22 12 476 296">
            {ROOMS.map((r) => (
              <rect key={r.k} className={on('ai-room', r.k === room.k)} x={r.x} y={r.y} width={r.w} height={r.h} />
            ))}
            <g fill="none" stroke="#102A4C" strokeWidth="6" strokeLinecap="square">
              <rect x="30" y="20" width="460" height="280" />
              <path d="M250 20v115M250 135h240M385 135v165M250 175v125M30 165h118M190 165h60" />
            </g>
            <g fill="none" stroke="#102A4C" strokeWidth="2" strokeDasharray="5 5">
              <path d="M148 165a42 42 0 0 1 42-42" />
              <path d="M250 135a40 40 0 0 1 40 40" />
            </g>
            <g fontFamily="Inter, system-ui, sans-serif" textAnchor="middle">
              {ROOMS.map((r) => (
                <React.Fragment key={r.k}>
                  <text x={r.tx} y={r.ty} fontSize="21" fontWeight="600" fill="#102A4C">{r.name.toUpperCase()}</text>
                  <text className={on('ai-area', r.k === room.k)} x={r.tx} y={r.ty + 27} fontSize="20" fontWeight="700" fill="#1F5FD0">{r.area} m²</text>
                </React.Fragment>
              ))}
            </g>
          </svg>
        </div>
        <div className="ai-plan-foot" aria-hidden="true">
          <span className="ai-tag"><Icon name="layers" size={13} />Sheet A-101</span>
          <span className="ai-tag"><Icon name="ruler" size={13} />Scale 1:100</span>
          <span className="ai-tag"><Icon name="refresh" size={13} />Rev C</span>
        </div>
      </figure>
      <div className="ai-card ai-sheet" aria-hidden="true">
        <div className="ai-sheet-head">
          <span className="ai-sheet-name"><Icon name="list" size={15} stroke={2.1} />Extracted rooms</span>
          <span className="ai-pill">Example</span>
        </div>
        <div className="ai-rows">
          <div className="ai-row ai-row-h"><span>Room</span><span>Area</span></div>
          {TABLE.map((k) => {
            const r = ROOMS.find((x) => x.k === k);
            return <div key={k} className={on('ai-row', k === room.k)}><span>{r.name}</span><span>{r.area} m²</span></div>;
          })}
          <div className="ai-row ai-row-total"><span>Total</span><span>{TOTAL} m²</span></div>
        </div>
        <div className="ai-sheet-foot">
          <span className="ai-sheet-out"><Icon name="download" size={13} stroke={2.2} />Export as</span>
          <span className="ai-tag">Excel</span><span className="ai-tag">JSON</span><span className="ai-tag">BIM</span>
        </div>
      </div>
    </div>
    <ul className="ai-chips">
      {DOC_FEATURES.map(([label, icon]) => (
        <li key={label} className="ai-chip"><Icon name={icon} size={15} />{label}</li>
      ))}
    </ul>
    </>
  );
}

function VoiceDemo({ live, still }) {
  const t = useLoop(12, 1000, live, still ? 11 : undefined);
  return (
    <>
      <figure className="ai-card ai-call" role="img" aria-label="Sample call: a caller asks to book a table for four tomorrow at 7, and the agent confirms the booking and sends the confirmation by SMS.">
        <div aria-hidden="true">
          <div className="ai-call-head"><span className="ai-live"><span className="ai-live-dot" />Example call</span><span className="ai-time">00:{String(36 + t).padStart(2, '0')}</span></div>
          <div className="ai-call-wave">
            <span className="ai-mic">
              <span className="ai-mic-ring" /><span className="ai-mic-ring ai-mic-ring2" />
              <span className="ai-mic-orb"><Icon name="mic" size={20} stroke={2} /></span>
            </span>
            <div className="ai-wave">
              {BARS.map((h, n) => <span key={n} style={{ '--h': h + 'px', animationDelay: `${(n % 7) * -0.17}s` }} />)}
            </div>
          </div>
          <p className="ai-msg ai-msg-in"><span className="ai-who">Caller</span>Can I book a table for four tomorrow at 7?</p>
          <p className={on('ai-msg ai-msg-out', t >= 3)}>
            <span className="ai-who">Agent</span>
            <span className="ai-say"><span className="ai-say-text">Done: 4 guests, tomorrow at 7:00 PM. I've sent the confirmation by SMS.</span><span className="ai-dots"><i /><i /><i /></span></span>
          </p>
        </div>
      </figure>
      <ul className="ai-chips">
        {VOICE_TAGS.map(([label, icon]) => (
          <li key={label} className="ai-chip"><Icon name={icon} size={15} />{label}</li>
        ))}
      </ul>
    </>
  );
}

function PlateDemo({ live, still }) {
  const s = useLoop(10, 1150, live, still ? 9 : undefined);
  return (
    <figure className="ai-card ai-chat" role="img" aria-label="Example: at an apartment gate the number plate TN 45 AB 1234 is read and the resident list is checked. The entry is saved: a resident's vehicle for flat B-204 entered at 10:42 AM and was allowed. The vehicle, flat and times are samples.">
      <div aria-hidden="true">
        <div className="ai-chat-head">
          <span className="ai-avatar"><Icon name="scan" size={17} /></span>
          <span className="ai-chat-name">Gate entry</span>
          <span className="ai-pill">Example</span>
        </div>
        <AnprScene />
        <div className="ai-gate-side">
          <ul className="ai-steps">
            {PLATE_STEPS.map((label, n) => (
              <li key={label} className={on('ai-step', s >= n + 1)}><span className="ai-tick"><Icon name="check" size={11} stroke={3.2} /></span>{label}</li>
            ))}
          </ul>
          <dl className="ai-result">
            <div><dt>Vehicle number</dt><dd className={on('ai-step', s >= 4)}><span className="ai-plate">{GATE_PLATE}</span></dd></div>
            {GATE_ROWS.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd className={on('ai-step', s >= 4)}>{v}</dd></div>
            ))}
            <div><dt>Status</dt><dd className={on('ai-step ai-ok', s >= 5)}><Icon name="okcircle" size={15} stroke={2.2} />Allowed</dd></div>
          </dl>
        </div>
        <p className="ai-note">Example only. The vehicle, flat and times are samples.</p>
      </div>
    </figure>
  );
}

export default function AiShowcase() {
  const reduced = useReducedMotion();
  const root = useRef(null);
  const seen = useInView(root, { margin: '-8% 0px' });
  const live = seen && !reduced;
  const still = !!reduced;
  // Cells rise in one after another as the grid scrolls into view.
  const rise = (delay) => (reduced
    ? {}
    : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-10% 0px' }, transition: { duration: 0.65, delay, ease: [0.2, 0.8, 0.2, 1] } });

  return (
    <div className="ai" ref={root}>
      <article className="ai-cell ai-cell-doc">
        <motion.div className="ai-in" {...rise(0)}>
          <span className="ai-kick"><span className="ai-kick-ico"><Icon name="doc" size={14} stroke={2.1} /></span>Documents</span>
          <h3 className="ai-title">Document Data Extraction</h3>
          <p className="ai-text">Upload a PDF floor plan or drawing, and the AI outlines every room, then hands back the areas, schedules and quantities, ready to export.</p>
          <DocDemo live={live} still={still} />
        </motion.div>
      </article>

      <article className="ai-cell ai-cell-voice">
        <motion.div className="ai-in" {...rise(0.08)}>
          <span className="ai-kick"><span className="ai-kick-ico"><Icon name="phone" size={14} stroke={2.1} /></span>Phone calls</span>
          <h3 className="ai-title">Voice AI Assistants</h3>
          <p className="ai-text">AI agents that answer the phone, hold a natural conversation and see the job through, whether that is a booking, a support call or a follow-up, day or night.</p>
          <VoiceDemo live={live} still={still} />
        </motion.div>
      </article>

      <article className="ai-cell ai-cell-chat">
        <motion.div className="ai-in" {...rise(0.16)}>
          <span className="ai-kick"><span className="ai-kick-ico"><Icon name="camera" size={14} stroke={2.1} /></span>Apartment security</span>
          <h3 className="ai-title">Vehicle Entry Management for Apartment Security</h3>
          <p className="ai-text">Replace the paper vehicle register at your apartment gate. Guards see who is entering, record every vehicle and find any past entry by its number.</p>
          <PlateDemo live={live} still={still} />
          <div className="ai-gate-more">
            <div>
              <h4 className="ai-sub">What your security team can do</h4>
              <ul className="ai-gate-list">
                {TEAM_CAN.map(([lead, rest]) => (
                  <li key={lead}><span className="ai-tick"><Icon name="check" size={11} stroke={3.2} /></span><span><strong>{lead}</strong> {rest}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="ai-sub">For the apartment association</h4>
              <p className="ai-text ai-gate-p">Every shift follows the same process, even when the guard changes. The committee can check entry records when there is a complaint, a parking dispute or a security concern.</p>
              <div className="ai-gate-cta">
                <Link to="/contact" className="ai-btn ai-btn-solid">Book a demo</Link>
                <a href={WA_GATE} className="ai-btn ai-btn-line">Chat on WhatsApp</a>
              </div>
              {/* A plain link, not a router Link: the landing page is its own HTML page, not a React route. */}
              <a href="/anpr-boom-barrier-system" className="ai-gate-link">See the ANPR boom barrier system <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
