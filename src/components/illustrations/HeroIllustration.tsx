"use client";

import { MotionConfig, motion, type Variants } from "framer-motion";

/**
 * Original hero illustration: a floating browser with a code editor on the
 * left and the app it produces on the right, a QA checklist card in front,
 * and angled teal/green planes behind for depth.
 *
 * Motion: one orchestrated load sequence (planes → window → code lines type
 * in → preview fills → checklist ticks). After that only a slow float on the
 * checklist card. Under prefers-reduced-motion, MotionConfig skips transform
 * motion and the global CSS stops the float and caret loops. Server and client
 * render identical markup (no reduced-motion branching) to avoid hydration drift.
 */

const ease = [0.22, 1, 0.36, 1] as const; // --ease-brand

// Code lines: [indent, width, colour]
const CODE: [number, number, string][] = [
  [0, 46, "#05C7B5"],
  [1, 70, "#FF8A65"],
  [1, 54, "#B8C8D2"],
  [2, 82, "#72D34B"],
  [2, 40, "#FF8A65"],
  [1, 62, "#B8C8D2"],
  [0, 30, "#05C7B5"],
  [1, 76, "#72D34B"],
  [2, 48, "#FF8A65"],
  [2, 66, "#B8C8D2"],
  [1, 38, "#05C7B5"],
  [0, 58, "#72D34B"],
];

export function HeroIllustration() {
  const v = (delay: number, from: Record<string, number> = { opacity: 0, y: 16 }): Variants => ({
    hidden: from,
    show: { opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: 0.8, delay: 0.6 + delay * 0.5, ease } },
  });

  const line = (i: number): Variants => ({
    hidden: { scaleX: 0 },
    show: { scaleX: 1, transition: { duration: 0.4, delay: 1.2 + i * 0.08, ease } },
  });

  return (
    <MotionConfig reducedMotion="user">
    <motion.svg
      viewBox="0 0 600 500"
      role="img"
      aria-labelledby="hero-ill-title"
      className="h-auto w-full overflow-visible"
      initial="hidden"
      animate="show"
    >
      <title id="hero-ill-title">
        Illustration of a code editor building a web application, with a checklist of passing tests
      </title>
      <defs>
        <linearGradient id="plane-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#05C7B5" stopOpacity=".55" />
          <stop offset="1" stopColor="#05C7B5" stopOpacity=".04" />
        </linearGradient>
        <linearGradient id="plane-b" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#72D34B" stopOpacity=".6" />
          <stop offset="1" stopColor="#72D34B" stopOpacity=".05" />
        </linearGradient>
        <linearGradient id="win" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#173341" />
          <stop offset="1" stopColor="#0F212C" />
        </linearGradient>
        <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#05C7B5" stopOpacity=".9" />
          <stop offset=".5" stopColor="#05C7B5" stopOpacity=".15" />
          <stop offset="1" stopColor="#72D34B" stopOpacity=".7" />
        </linearGradient>
        <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#05C7B5" />
          <stop offset="1" stopColor="#039D91" />
        </linearGradient>
        <radialGradient id="glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#05C7B5" stopOpacity=".28" />
          <stop offset="1" stopColor="#05C7B5" stopOpacity="0" />
        </radialGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="24" stdDeviation="22" floodColor="#050C12" floodOpacity=".75" />
        </filter>
      </defs>

      {/* ambient light */}
      <ellipse cx="320" cy="270" rx="280" ry="210" fill="url(#glow)" />

      {/* angled planes behind */}
      <motion.path variants={v(0.05, { opacity: 0, x: -30 })} d="M70 380 L250 40 L330 30 L170 420 Z" fill="url(#plane-a)" />
      <motion.path variants={v(0.15, { opacity: 0, x: 30 })} d="M440 470 L560 120 L600 140 L500 480 Z" fill="url(#plane-b)" />
      <motion.path variants={v(0.2, { opacity: 0, y: 20 })} d="M330 470 L600 360 L590 420 L360 490 Z" fill="url(#plane-b)" opacity=".7" />
      <motion.path variants={v(0.1, { opacity: 0, y: -20 })} d="M400 60 L470 10 L455 90 Z" fill="#05C7B5" opacity=".35" />

      {/* browser window, slightly skewed for depth */}
      <motion.g variants={v(0.3, { opacity: 0, y: 30, scale: 0.97 })} style={{ transformOrigin: "320px 250px" }}>
        <g transform="translate(110 70) skewY(-4)" filter="url(#soft)">
          <rect width="400" height="300" rx="18" fill="url(#win)" />
          <rect width="400" height="300" rx="18" fill="none" stroke="url(#edge)" strokeWidth="1.5" />
          {/* title bar */}
          <circle cx="24" cy="22" r="5" fill="#FF6B5E" />
          <circle cx="40" cy="22" r="5" fill="#F2C66D" />
          <circle cx="56" cy="22" r="5" fill="#72D34B" />
          <rect x="140" y="15" width="150" height="14" rx="7" fill="#0B151E" opacity=".7" />

          {/* editor pane */}
          <rect x="14" y="42" width="160" height="244" rx="10" fill="#0B151E" opacity=".75" />
          <text x="28" y="72" fill="#05C7B5" fontFamily="var(--font-sora)" fontSize="17" fontWeight="700">
            {"</>"}
          </text>
          {CODE.map(([indent, w, c], i) => (
            <g key={i}>
              <text x="26" y={98 + i * 15} fill="#36525F" fontSize="8" fontFamily="ui-monospace, monospace">
                {i + 1}
              </text>
              <motion.rect
                variants={line(i)}
                style={{ transformOrigin: `${42 + indent * 10}px 0px` }}
                x={42 + indent * 10}
                y={92 + i * 15}
                width={w}
                height="5"
                rx="2.5"
                fill={c}
                opacity=".85"
              />
            </g>
          ))}
          {/* caret */}
          <rect
            x={42 + 58 + 4}
            y={90 + 11 * 15}
            width="2"
            height="10"
            fill="#05C7B5"
            style={{ animation: "caret 1.1s steps(1) infinite 2s" }}
          />

          {/* preview pane */}
          <motion.g variants={v(1.4, { opacity: 0, y: 10 })}>
            <rect x="186" y="42" width="200" height="244" rx="10" fill="#132B37" />
            <rect x="202" y="60" width="84" height="7" rx="3.5" fill="#05C7B5" opacity=".9" />
            <rect x="202" y="76" width="56" height="5" rx="2.5" fill="#B8C8D2" opacity=".45" />
            {/* hero image block */}
            <rect x="268" y="96" width="104" height="72" rx="8" fill="#0E3B3E" />
            <path d="M272 164 L302 128 L322 148 L336 136 L368 164 Z" fill="url(#hill)" opacity=".9" />
            <circle cx="300" cy="114" r="6" fill="#72D34B" />
            <rect x="202" y="100" width="54" height="10" rx="5" fill="#05C7B5" opacity=".8" />
            <rect x="202" y="118" width="48" height="5" rx="2.5" fill="#B8C8D2" opacity=".4" />
            <rect x="202" y="129" width="38" height="5" rx="2.5" fill="#B8C8D2" opacity=".4" />
            {/* bars */}
            {[30, 48, 22, 58, 40].map((h, i) => (
              <rect key={i} x={206 + i * 16} y={250 - h} width="9" height={h} rx="2" fill={i === 3 ? "#72D34B" : "#05C7B5"} opacity={i === 3 ? 1 : 0.55} />
            ))}
            <rect x="202" y="186" width="80" height="5" rx="2.5" fill="#B8C8D2" opacity=".35" />
            <rect x="296" y="186" width="76" height="80" rx="8" fill="#0B151E" opacity=".6" />
            <rect x="306" y="198" width="44" height="5" rx="2.5" fill="#05C7B5" opacity=".7" />
            <rect x="306" y="212" width="56" height="4" rx="2" fill="#B8C8D2" opacity=".35" />
            <rect x="306" y="222" width="40" height="4" rx="2" fill="#B8C8D2" opacity=".35" />
            <rect x="306" y="244" width="34" height="12" rx="6" fill="#05C7B5" />
          </motion.g>
        </g>
      </motion.g>

      {/* QA checklist card, in front */}
      <motion.g variants={v(1.7, { opacity: 0, x: 24 })}>
        <g style={{ animation: "float-slow 6s ease-in-out infinite 2.6s" }}>
          <g transform="translate(400 300) skewY(-4)" filter="url(#soft)">
            <rect width="170" height="118" rx="14" fill="#142E3A" />
            <rect width="170" height="118" rx="14" fill="none" stroke="#05C7B5" strokeOpacity=".55" strokeWidth="1.2" />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(18 ${24 + i * 30})`}>
                <motion.path
                  d="M0 6 L5 11 L14 1"
                  fill="none"
                  stroke={i === 0 ? "#72D34B" : "#05C7B5"}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  variants={{
                    hidden: { pathLength: 0 },
                    show: { pathLength: 1, transition: { duration: 0.4, delay: 1.6 + i * 0.16, ease } },
                  }}
                />
                <rect x="26" y="3" width={[96, 80, 64][i]} height="6" rx="3" fill="#B8C8D2" opacity=".55" />
              </g>
            ))}
          </g>
        </g>
      </motion.g>
    </motion.svg>
    </MotionConfig>
  );
}
