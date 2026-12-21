import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// AI career intelligence: copy on the left, an AI sphere on the right wired to
// four floating capability cards. Hovering a capability (in the list or on the
// card) lights its connection. The cards are abstract illustrations: no
// candidate data, scores or skill names.

const ICONS = {
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M6.3 17.7l2.5-2.5M15.2 8.8l2.5-2.5" />,
  profile: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" /></>,
  route: <><circle cx="6" cy="19" r="2" /><circle cx="18" cy="5" r="2" /><path d="M8 19h8a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h8" /></>,
};

function Icon({ name, size = 18, stroke = 1.9 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">{ICONS[name]}</svg>
  );
}

const CAPS = [
  { k: 'intel', icon: 'profile', title: 'Career Intelligence', text: 'Understand your professional strengths, experience, and career potential.', card: 'Career Intelligence' },
  { k: 'match', icon: 'briefcase', title: 'Smart Job Matching', text: 'Discover job opportunities aligned with your skills, qualifications, and experience.', card: 'Job Matching' },
  { k: 'skills', icon: 'target', title: 'Skill Gap Discovery', text: 'Identify the technical and professional skills you need to develop for your target role.', card: 'Skill Discovery' },
  { k: 'road', icon: 'route', title: 'Career Growth Roadmap', text: 'Get practical, AI-powered recommendations to improve your profile and advance your career.', card: 'Growth Roadmap' },
];

// The visual is a 400 x 500 space. Each card's connection runs from the
// sphere's edge to a point just inside the card's inner edge; the cards are
// placed in CSS at the matching percentages (see .ci-card-* in home.css).
const CX = 200;
const CY = 250;
const R = 56;
const ENDS = { intel: [128, 96], match: [272, 142], skills: [128, 358], road: [272, 402] };
const LINKS = Object.fromEntries(Object.entries(ENDS).map(([k, [ex, ey]]) => {
  const dx = ex - CX;
  const dy = ey - CY;
  const len = Math.hypot(dx, dy);
  const sx = CX + (dx / len) * (R + 4);
  const sy = CY + (dy / len) * (R + 4);
  // Bend each line slightly to the side for a softer, drawn-by-hand feel.
  const mx = (sx + ex) / 2 - (dy / len) * 14 * Math.sign(dx);
  const my = (sy + ey) / 2 + (dx / len) * 14 * Math.sign(dx);
  return [k, `M${sx.toFixed(1)} ${sy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex} ${ey}`];
}));

// The neural mesh inside the sphere.
const NODES = [[-30, -28], [6, -42], [34, -18], [-42, 4], [-10, -6], [22, 12], [44, 22], [-26, 30], [4, 38], [30, 40]];
const EDGES = [[0, 1], [1, 2], [0, 4], [1, 4], [2, 5], [3, 4], [4, 5], [5, 6], [3, 7], [4, 7], [4, 8], [5, 8], [5, 9], [7, 8], [8, 9], [2, 6], [6, 9]];
// Ambient particles around the sphere.
const DUST = [[52, 250, 1.6], [196, 40, 1.2], [352, 262, 1.8], [372, 60, 1.1], [108, 470, 1.4], [300, 22, 1.3], [30, 196, 1.1], [376, 470, 1.5], [214, 150, 1.2], [190, 356, 1.3], [64, 312, 1.2], [330, 330, 1.1]];

function MiniVisual({ k }) {
  if (k === 'intel') {
    return (
      <svg viewBox="0 0 120 40" className="ci-mini">
        <circle cx="16" cy="20" r="12" className="ci-mini-soft" />
        <circle cx="16" cy="16" r="4.5" className="ci-mini-ink" />
        <path d="M8 29a8 8 0 0 1 16 0" className="ci-mini-ink" />
        <rect x="36" y="9" width="76" height="5" rx="2.5" className="ci-mini-track" />
        <rect x="36" y="9" width="58" height="5" rx="2.5" className="ci-mini-bar" />
        <rect x="36" y="18" width="76" height="5" rx="2.5" className="ci-mini-track" />
        <rect x="36" y="18" width="42" height="5" rx="2.5" className="ci-mini-bar ci-mini-bar2" />
        <rect x="36" y="27" width="76" height="5" rx="2.5" className="ci-mini-track" />
        <rect x="36" y="27" width="66" height="5" rx="2.5" className="ci-mini-bar ci-mini-bar3" />
      </svg>
    );
  }
  if (k === 'match') {
    return (
      <svg viewBox="0 0 120 40" className="ci-mini">
        <rect x="2" y="8" width="34" height="24" rx="6" className="ci-mini-role" />
        <rect x="43" y="4" width="34" height="32" rx="7" className="ci-mini-role is-pick" />
        <rect x="84" y="8" width="34" height="24" rx="6" className="ci-mini-role" />
        <rect x="10" y="17" width="18" height="3" rx="1.5" className="ci-mini-track" />
        <rect x="10" y="23" width="12" height="3" rx="1.5" className="ci-mini-track" />
        <rect x="92" y="17" width="18" height="3" rx="1.5" className="ci-mini-track" />
        <rect x="92" y="23" width="12" height="3" rx="1.5" className="ci-mini-track" />
        <circle cx="60" cy="20" r="8" className="ci-mini-ok" />
        <path d="m56.5 20 2.4 2.4 4.6-4.8" className="ci-mini-tick" />
      </svg>
    );
  }
  if (k === 'skills') {
    const pts = [[14, 20], [36, 9], [36, 31], [60, 20], [84, 9], [84, 31], [106, 20]];
    const links = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6]];
    return (
      <svg viewBox="0 0 120 40" className="ci-mini">
        {links.map(([a, b]) => <line key={a + '-' + b} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} className={b >= 4 ? 'ci-mini-gap' : 'ci-mini-link'} />)}
        {pts.map(([x, y], n) => <circle key={n} cx={x} cy={y} r={n === 3 ? 5.5 : 4.5} className={n >= 4 ? 'ci-mini-todo' : 'ci-mini-have'} />)}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 40" className="ci-mini">
      <path d="M6 34 H34 V24 H64 V14 H96" className="ci-mini-path" />
      <circle cx="6" cy="34" r="4" className="ci-mini-have" />
      <circle cx="34" cy="24" r="4" className="ci-mini-have" />
      <circle cx="64" cy="14" r="4" className="ci-mini-have" />
      <path d="M100 4v16M100 4h12l-3 4 3 4h-12" className="ci-mini-flag" />
    </svg>
  );
}

export default function CareerIntel({ live, still }) {
  const [hover, setHover] = useState(null);
  const [auto, setAuto] = useState(0);

  // While nothing is hovered, the highlight walks slowly through the four
  // connections so the visual reads as one system at work.
  useEffect(() => {
    if (!live || hover) return undefined;
    const id = setInterval(() => setAuto((n) => (n + 1) % CAPS.length), 3200);
    return () => clearInterval(id);
  }, [live, hover]);

  const active = hover || (still ? null : CAPS[auto].k);
  const bind = (k) => ({ onMouseEnter: () => setHover(k), onMouseLeave: () => setHover(null) });
  const rise = (delay, y = 18) => (still
    ? {}
    : { initial: { opacity: 0, y }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-10% 0px' }, transition: { duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] } });

  return (
    <div className={'ci' + (live ? ' is-live' : '')}>
      <div className="ci-head">
        <span className="ai-kick"><span className="ai-kick-ico"><Icon name="spark" size={14} stroke={2.1} /></span>AI-powered career intelligence</span>
        <h3 className="ci-title">Make Your Experience Your Biggest Career Advantage.</h3>
        <p className="ci-text">Move beyond traditional resume screening. Our AI understands your professional background, identifies career opportunities, evaluates your capabilities, and helps you take the next step towards your dream job.</p>
      </div>

      <motion.figure
        className="ci-vis"
        role="img"
        aria-label="An AI sphere at the centre, connected by glowing lines to four floating panels: Career Intelligence, Job Matching, Skill Discovery and Growth Roadmap."
        {...(still ? {} : { initial: { opacity: 0, scale: 0.96 }, whileInView: { opacity: 1, scale: 1 }, viewport: { once: true, margin: '-10% 0px' }, transition: { duration: 0.9, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] } })}
      >
        <svg className="ci-svg" viewBox="0 0 400 500" aria-hidden="true">
          <defs>
            <radialGradient id="ci-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#48D9F5" stopOpacity=".38" />
              <stop offset=".55" stopColor="#3156A3" stopOpacity=".16" />
              <stop offset="1" stopColor="#3156A3" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ci-core" cx="36%" cy="30%" r="75%">
              <stop offset="0" stopColor="#E9F8FF" />
              <stop offset=".16" stopColor="#7FE3F8" />
              <stop offset=".48" stopColor="#3156A3" />
              <stop offset="1" stopColor="#0D2850" />
            </radialGradient>
            <clipPath id="ci-clip"><circle cx={CX} cy={CY} r={R} /></clipPath>
          </defs>

          <g className="ci-dust">
            {DUST.map(([x, y, r], n) => <circle key={n} cx={x} cy={y} r={r} style={{ animationDelay: `${n * -0.9}s` }} />)}
          </g>

          {CAPS.map(({ k }) => (
            <g key={k} className={'ci-link' + (active === k ? ' is-on' : '')}>
              <path d={LINKS[k]} className="ci-link-base" />
              <path d={LINKS[k]} className="ci-link-flow" />
              <circle cx={ENDS[k][0]} cy={ENDS[k][1]} r="3.2" className="ci-link-end" />
              {active === k && !still && (
                <circle r="2.6" className="ci-link-pulse">
                  <animateMotion dur="1.4s" repeatCount="indefinite" path={LINKS[k]} />
                </circle>
              )}
            </g>
          ))}

          <g className="ci-sphere">
            <circle cx={CX} cy={CY} r="140" fill="url(#ci-glow)" />
            <ellipse cx={CX} cy={CY} rx="98" ry="26" className="ci-orbit" transform={`rotate(-20 ${CX} ${CY})`} />
            <ellipse cx={CX} cy={CY} rx="86" ry="22" className="ci-orbit ci-orbit2" transform={`rotate(28 ${CX} ${CY})`} />
            {!still && (
              <g transform={`rotate(-20 ${CX} ${CY})`}>
                <circle r="3" className="ci-orbit-dot">
                  <animateMotion dur="9s" repeatCount="indefinite" path={`M${CX - 98} ${CY} a98 26 0 1 0 196 0 a98 26 0 1 0 -196 0`} />
                </circle>
              </g>
            )}
            <circle cx={CX} cy={CY} r={R} fill="url(#ci-core)" />
            <g clipPath="url(#ci-clip)">
              <g className="ci-mesh">
                {EDGES.map(([a, b]) => (
                  <line key={a + '-' + b} x1={CX + NODES[a][0]} y1={CY + NODES[a][1]} x2={CX + NODES[b][0]} y2={CY + NODES[b][1]} />
                ))}
                {NODES.map(([x, y], n) => (
                  <circle key={n} cx={CX + x} cy={CY + y} r={n === 4 ? 3.4 : 2.2} style={{ animationDelay: `${n * -0.37}s` }} />
                ))}
              </g>
              <ellipse cx={CX - 18} cy={CY - 26} rx="30" ry="18" className="ci-shine" />
            </g>
            <circle cx={CX} cy={CY} r={R} className="ci-rim" />
          </g>
        </svg>

        {CAPS.map((c) => (
          <div key={c.k} className={'ci-card ci-card-' + c.k + (active === c.k ? ' is-on' : '')} {...bind(c.k)} aria-hidden="true">
            <span className="ci-card-head"><span className="ci-card-ico"><Icon name={c.icon} size={15} stroke={2} /></span>{c.card}</span>
            <MiniVisual k={c.k} />
          </div>
        ))}
      </motion.figure>

      <ul className="ci-caps">
        {CAPS.map((c, n) => (
          <motion.li key={c.k} className={'ci-cap' + (active === c.k ? ' is-on' : '')} {...bind(c.k)} {...rise(0.1 + n * 0.08)}>
            <span className="ci-cap-ico"><Icon name={c.icon} size={18} /></span>
            <span className="ci-cap-body">
              <span className="ci-cap-title">{c.title}</span>
              <span className="ci-cap-text">{c.text}</span>
            </span>
          </motion.li>
        ))}
      </ul>

      <motion.p className="ci-tag" {...rise(0.45, 10)}>Understand Your Potential. Discover Your Path. Build Your Future.</motion.p>
    </div>
  );
}
