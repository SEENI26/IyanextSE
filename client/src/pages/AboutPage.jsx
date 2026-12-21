import React from 'react';
import Stage3D from '../components/three/Stage3D.jsx';
import '../styles/pages/about.css';

// The founder profile shown after "Our story". Fill these in to replace the
// placeholders: put the photo in client/public/images/ and give its path, and
// give each link an href to turn it into a button. A link without an href shows
// as a placeholder; delete the ones that are not wanted.
const FOUNDER = {
  name: 'Seenivasan I',
  title: 'Founder & CEO',
  photo: '/images/founder/founder.jpg',
  bio: [
    "I'm Seenivasan, Founder & CEO of IYANEXT. I started IYANEXT with a simple belief: technology should make business easier, smarter, and more accessible to everyone.",
    "With a background in Computer Science and experience in software testing and technology, I enjoy turning ideas into practical digital solutions. Today, I'm focused on building meaningful products and helping businesses grow through custom software, web and mobile applications, AI, and digital solutions.",
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/seenivasan-i' },
    { label: 'Email', href: 'mailto:hello@iyanext.com' },
  ],
  // The founder's journey, in his own words, oldest first.
  journey: [
    { when: '2023', title: 'Entered the software industry', text: 'First role in building digital products: I learned how teams ship, how customers actually use what gets built, and where the gaps are.' },
    { when: '2023 to 2024', title: 'Quality Control Engineer', text: 'Worked at Singapore Digital Name Card on software quality control, testing, and the day-to-day of product development.' },
    { when: '2024', title: 'A new beginning', text: 'Faced setbacks that forced a hard reset. Instead of walking away, I started over: new skills, new direction, same conviction.' },
    { when: '2024 to 2025', title: 'Digital marketing & business growth', text: 'Learned how businesses grow online: branding, customer engagement, and the channels that actually move revenue.' },
    { when: 'Now', title: 'AI research & building IYANEXT', text: 'Exploring AI, emerging technologies, and shipping customised software for real businesses through IYANEXT and GleeDesks.' },
  ],
};

// Ported from the IYANEXT design source (About.dc.html).
// renderVals() computes everything the markup needs; render() is the markup.
class AboutPage extends React.Component {
  state = {};

  renderVals() {
  const s = this.state || {};
  const ci = s.ch || 0;
  const si = s.st || 0;
  const C = [
  { short: 'How it started', title: 'How it started', text: '[WHAT HAPPENED — when IYANEXT began, who began it and the problem that made them start. Two or three sentences in your own words.]' },
  { short: 'What we built first', title: 'What we built first', text: '[WHAT HAPPENED — the first product or project, and what you learned from it.]' },
  { short: 'Who we built for', title: 'Who we built for', text: '[WHAT HAPPENED — the first kinds of clients you served and what they needed.]' },
  { short: 'Where we are now', title: 'Where we are now', text: '[WHERE THINGS STAND TODAY — what the team does now. No figures unless you can confirm them.]' }
  ];
  const T = [
  { name: 'Discover', text: 'We learn how your business works today and what is getting in the way.' },
  { name: 'Design', text: 'Flows and screens you can click through before anything is built.' },
  { name: 'Build', text: 'Working software in stages, demonstrated to you as it grows.' },
  { name: 'Launch', text: 'Deployment, data moved across and your staff trained to use it.' },
  { name: 'Support', text: 'Updates, fixes and improvements for as long as the system is in use.' }
  ];
  return {
  chapters: C.map((c, i) => ({ n: i + 1, short: c.short, on: i === ci, bg: i <= ci ? '#003B82' : '#FFFFFF', fg: i <= ci ? '#FFFFFF' : '#003B82', pick: () => this.setState({ ch: i, cn: (s.cn || 0) + 1 }) })),
  fill: (ci * 25) + '%',
  ch: { n: ci + 1, title: C[ci].title, text: C[ci].text },
  popCh: (s.cn || 0) % 2 ? 'about-popA' : 'about-popB',
  steps: T.map((t, i) => ({ name: t.name, on: i === si, bg: i === si ? '#003B82' : '#FFFFFF', fg: i === si ? '#FFFFFF' : '#003B82', bd: i === si ? '#003B82' : '#B9D0EE', pick: () => this.setState({ st: i, sn: (s.sn || 0) + 1 }) })),
  st: { n: '0' + (si + 1), name: T[si].name, text: T[si].text },
  popSt: (s.sn || 0) % 2 ? 'about-popA' : 'about-popB',
  blocks: T.map((t, i) => ({ n: '0' + (i + 1), x: (1 + i * 10.2).toFixed(1) + 'em', h: (3 + i * 3.4).toFixed(1) + 'em', lift: i === si ? '1.6em' : '0em', roof: i === si ? '#62D9F5' : '#D8E8FF', ink: '#003B82' }))
  };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
      <div style={{ fontFamily: "Inter, system-ui, sans-serif", color: "#0B2545", background: "#FFFFFF", overflowX: "clip" }}>
        {' '}
        <section style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "80px clamp(20px, 4vw, 40px) 96px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px 56px" }}>
          <div style={{ flex: "1.5 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "26px" }}>
            <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Who we are</p>
            <h1 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "clamp(44px, 6.6vw, 96px)", lineHeight: "0.98", letterSpacing: "-0.035em", color: "#003B82" }}>
              <span style={{ display: "inline-block", animation: "about-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.4s both" }}>We</span>
              {' '}
              <span style={{ display: "inline-block", animation: "about-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.5s both" }}>build</span>
              {' '}
              <span style={{ display: "inline-block", animation: "about-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.6s both" }}>the</span>
              {' '}
              <span style={{ display: "inline-block", animation: "about-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.7s both" }}>software</span>
              {' '}
              <span style={{ display: "inline-block", animation: "about-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.8s both" }}>a</span>
              {' '}
              <span style={{ display: "inline-block", animation: "about-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.9s both" }}>business</span>
              {' '}
              <span style={{ display: "inline-block", color: "#1677E8", animation: "about-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 1s both" }}>leans</span>
              {' '}
              <span style={{ display: "inline-block", color: "#1677E8", animation: "about-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 1.1s both" }}>on.</span>
            </h1>
            <p style={{ margin: "0", maxWidth: "620px", fontFamily: "'Space Grotesk', sans-serif", fontSize: "24px", fontWeight: "500", lineHeight: "1.4", color: "#003B82" }}>IYANEXT is a software development and technology solutions company. We build websites, custom software and AI agents for businesses in India and worldwide.</p>
          </div>
          <div role="img" aria-label="The IYANEXT bird symbol, wings moving slowly inside a turning ring" style={{ position: "relative", flex: "1 1 360px", minWidth: "0", height: "420px" }}>
            <div style={{ position: "absolute", left: "50%", top: "50%", width: "400px", height: "400px", margin: "-200px 0 0 -200px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(98,217,245,0.42), rgba(98,217,245,0))" }} />
            {' '}
            <div style={{ position: "absolute", left: "50%", top: "50%", width: "360px", height: "360px", margin: "-180px 0 0 -180px", boxSizing: "border-box", border: "1.5px dashed #7FA8E0", borderRadius: "50%", animation: "about-spinz 60s linear infinite" }}>
              <span style={{ position: "absolute", left: "50%", top: "-6px", width: "12px", height: "12px", marginLeft: "-6px", borderRadius: "50%", background: "#1677E8" }} />
              <span style={{ position: "absolute", left: "-5px", top: "50%", width: "10px", height: "10px", borderRadius: "50%", background: "#62D9F5" }} />
            </div>
            {' '}
            <svg viewBox="94 202 452 424" role="img" aria-label="IYANEXT eagle" style={{ position: "absolute", left: "50%", top: "50%", width: "256px", height: "240px", margin: "-122px 0 0 -128px", overflow: "visible", animation: "about-drift 5s ease-in-out infinite alternate" }}>
              <defs>
                <linearGradient id="ah-blue" x1="0%" y1="40%" x2="95%" y2="60%">
                  <stop offset="0%" stopColor="#00e8c5" />
                  <stop offset="26%" stopColor="#00c9be" />
                  <stop offset="52%" stopColor="#008ac0" />
                  <stop offset="77%" stopColor="#004598" />
                  <stop offset="100%" stopColor="#002a71" />
                </linearGradient>
                <linearGradient id="ah-crest" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#00b7ca" />
                  <stop offset="100%" stopColor="#0041ad" />
                </linearGradient>
                <linearGradient id="ah-face" x1="0%" y1="70%" x2="65%" y2="35%">
                  <stop offset="0%" stopColor="#00dfbd" />
                  <stop offset="100%" stopColor="#003c8a" />
                </linearGradient>
                <linearGradient id="ah-feather" x1="6%" y1="24%" x2="90%" y2="66%">
                  <stop offset="0%" stopColor="#00d6bc" />
                  <stop offset="27%" stopColor="#00b0b2" />
                  <stop offset="65%" stopColor="#0060aa" />
                  <stop offset="100%" stopColor="#002063" />
                </linearGradient>
                <linearGradient id="ah-head" x1="0%" y1="60%" x2="83%" y2="38%">
                  <stop offset="0%" stopColor="#00dfc3" />
                  <stop offset="29%" stopColor="#009cbb" />
                  <stop offset="62%" stopColor="#0056a3" />
                  <stop offset="100%" stopColor="#003181" />
                </linearGradient>
                <linearGradient id="ah-ocean" x1="0%" y1="40%" x2="97%" y2="60%">
                  <stop offset="0%" stopColor="#00e5c6" />
                  <stop offset="24%" stopColor="#00baaf" />
                  <stop offset="60%" stopColor="#0066b0" />
                  <stop offset="100%" stopColor="#002464" />
                </linearGradient>
                <linearGradient id="ah-plum" x1="14%" y1="101%" x2="81%" y2="25%">
                  <stop offset="0%" stopColor="#9828cb" />
                  <stop offset="53%" stopColor="#2f43b7" />
                  <stop offset="100%" stopColor="#002771" />
                </linearGradient>
                <linearGradient id="ah-shine" x1="50%" y1="10%" x2="36%" y2="93%">
                  <stop offset="0%" stopColor="#0057b4" />
                  <stop offset="44%" stopColor="#00a5d7" />
                  <stop offset="100%" stopColor="#003786" />
                </linearGradient>
                <linearGradient id="ah-stem" x1="55%" y1="0%" x2="40%" y2="100%">
                  <stop offset="0%" stopColor="#0053b2" />
                  <stop offset="49%" stopColor="#007bc5" />
                  <stop offset="100%" stopColor="#002d79" />
                </linearGradient>
                <linearGradient id="ah-tail" x1="0%" y1="72%" x2="91%" y2="33%">
                  <stop offset="0%" stopColor="#00a6bd" />
                  <stop offset="46%" stopColor="#0086be" />
                  <stop offset="100%" stopColor="#00286f" />
                </linearGradient>
                <linearGradient id="ah-violet" x1="19%" y1="100%" x2="77%" y2="31%">
                  <stop offset="0%" stopColor="#af23de" />
                  <stop offset="49%" stopColor="#4830b7" />
                  <stop offset="100%" stopColor="#00317f" />
                </linearGradient>
              </defs>
              <path fill="url(#ah-ocean)" fillRule="evenodd" d="M110 210C138 326 361 315 385.5 426L378 457C331 354 61 474 110 210Z" />
              <path fill="url(#ah-blue)" fillRule="evenodd" d="M110 210C134 311 356 320 385.5 426L380 446C354 361 103 428 110 210Z" />
              <path fill="#0065ba" fillRule="evenodd" d="M267 328C337 355 376 383 385.5 426L381 445C373 395 330 358 267 328Z" />
              <path fill="url(#ah-feather)" fillRule="evenodd" d="M102.5 377C163 452 347 375 373.5 476.5L354 556Q354 546 350 527C335 541 320 574 276 577.5Q254 577 234 566C290 557 306 505 357 490C296 493 237 594 162 502.5C225 517 285 452 350 466C292 445 244 497 174 474C129 459 109 423 102.5 377Z" />
              <path fill="url(#ah-blue)" fillRule="evenodd" d="M102.5 377C163 452 347 375 373.5 476.5C305 409 199 515 102.5 377Z" />
              <path fill="url(#ah-tail)" fillRule="evenodd" d="M162 502.5C225 517 285 452 350 466L373 477L370 492C292 470 272 555 162 502.5Z" />
              <path fill="url(#ah-violet)" fillRule="evenodd" d="M234 566C290 557 306 505 357 490L350 527C335 541 320 574 276 577.5Q254 577 234 566Z" />
              <path fill="url(#ah-plum)" fillRule="evenodd" d="M234 566C290 557 306 505 357 490C331 539 277 582 234 566Z" />
              <path fill="url(#ah-head)" fillRule="evenodd" d="M351 355C382 356 398 340 417 331Q395 332 380 322Q398 324 436 317L413 312C453 302 499 300 511 324C523 327 532 328 537 340Q541 349 537 359.5C530 340 469 350 439.5 397.5L397 412Q388 375 351 355ZM457 318C467 319 476 320 480 325Q488 331 505 325C491 317 479 317 457 318Z" />
              <path fill="url(#ah-face)" fillRule="evenodd" d="M351 355C420 367 435 314 522 346C449 336 416 383 397 412Q388 375 351 355Z" />
              <path fill="url(#ah-crest)" fillRule="evenodd" d="M413 312C453 302 499 300 511 324L505 325C491 317 479 317 457 318L436 317Z" />
              <path fill="url(#ah-stem)" fillRule="evenodd" d="M400 426.5L482 399.5Q466 417 461 439L418 616H348.5Q358 597 361 585Z" />
              <path fill="url(#ah-shine)" fillRule="evenodd" d="M400 426.5L482 399.5Q450 407 417 507Q402 565 381 609L348.5 616Q358 597 361 585Z" />
            </svg>
          </div>
        </section>
        {' '}
        <section id="name" style={{ borderTop: "1px solid #C9DBF3" }}>
          <div className="rv" style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexDirection: "column", gap: "28px" }}>
            <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>What the name means</p>
            <h2 className="ab-name">
              <span className="ab-cap">I</span>nnovating <span className="ab-cap">Y</span>our <span className="ab-cap">A</span>mbitions, <span className="ab-next">NEX</span>t.
            </h2>
            <p style={{ margin: "0", maxWidth: "760px", fontSize: "20px", lineHeight: "1.6", color: "#3D5273" }}>
              The goal behind every project: take what a business wants to achieve and build the next step towards it. That{"\u2019"}s also the order of the tagline: <strong style={{ fontWeight: "600", color: "#0B2545" }}>build, automate, grow.</strong>
            </p>
          </div>
        </section>
        {' '}
        <section style={{ background: "#EAF3FF" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexDirection: "column", gap: "44px" }}>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "800px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Our story</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#003B82" }}>Four chapters so far. Pick one.</h2>
            </div>
            <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "0" }}>
              <span aria-hidden="true" style={{ position: "absolute", left: "12.5%", right: "12.5%", top: "21px", height: "3px", background: "#B9D0EE" }} />
              <span aria-hidden="true" style={{ position: "absolute", left: "12.5%", top: "21px", height: "3px", width: v.fill, background: "#003B82", transition: "width 0.5s cubic-bezier(0.65, 0, 0.2, 1)" }} />
              {(v.chapters || []).map((c, $index) => (
                <React.Fragment key={$index}>
                  <button type="button" onClick={c?.pick} aria-pressed={c?.on} style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", padding: "0 6px", border: "0", background: "none", cursor: "pointer", fontFamily: "inherit", color: "#003B82" }}>
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "50%", border: "3px solid #003B82", background: c?.bg, color: c?.fg, fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", transition: "background 0.3s" }}>
                      {c?.n}
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: "600", textAlign: "center" }}>
                      {c?.short}
                    </span>
                  </button>
                </React.Fragment>
              ))}
            </div>
            <div aria-live="polite" style={{ display: "flex", flexWrap: "wrap", gap: "20px 56px", padding: "36px", background: "#FFFFFF", border: "1px solid #C9DBF3", borderRadius: "10px", animation: `${v.popCh} 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)` }}>
              <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>
                  {"Chapter "}
                  {v.ch?.n}
                  {" · [YEAR]"}
                </span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "32px", fontWeight: "600", lineHeight: "1.12", color: "#003B82" }}>
                  {v.ch?.title}
                </h3>
              </div>
              <p style={{ flex: "2 1 420px", margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#3D5273" }}>
                {v.ch?.text}
              </p>
            </div>
          </div>
        </section>
        {' '}
        <section id="founder">
          <div className="rv" style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px) 64px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px 72px" }}>
            <div style={{ flex: "0 1 360px", minWidth: "min(100%, 260px)", position: "relative", margin: "0 0 14px 14px" }}>
              <div aria-hidden="true" style={{ position: "absolute", inset: "0", translate: "-14px 14px", border: "2px solid #003B82", borderRadius: "12px" }} />
              {FOUNDER.photo ? (
                <img src={FOUNDER.photo} alt={FOUNDER.name} loading="lazy" style={{ position: "relative", display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "12px", background: "#EAF3FF" }} />
              ) : (
                <div data-picture-slot="cover" style={{ position: "relative", width: "100%", aspectRatio: "4 / 5", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", border: "1px dashed #7FA8E0", borderRadius: "12px", background: "#EAF3FF", color: "#3D5273", fontSize: "16px", textAlign: "center" }}>[YOUR PHOTO]</div>
              )}
            </div>
            <div style={{ flex: "1 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Meet the founder</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "clamp(36px, 5vw, 64px)", lineHeight: "1", letterSpacing: "-0.02em", color: "#003B82" }}>{FOUNDER.name}</h2>
              <p style={{ margin: "0", fontSize: "20px", fontWeight: "600", color: "#0F5FC2" }}>{FOUNDER.title}</p>
              {FOUNDER.bio.map((para, n) => (
                <p key={n} style={{ margin: "0", maxWidth: "640px", fontSize: "18px", lineHeight: "1.65", color: "#3D5273" }}>{para}</p>
              ))}
              <ul style={{ display: "flex", flexWrap: "wrap", gap: "12px", margin: "10px 0 0", padding: "0", listStyle: "none" }}>
                {FOUNDER.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined} style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 20px", border: "1.5px solid #003B82", borderRadius: "4px", fontWeight: "600", fontSize: "16px", color: "#003B82", textDecoration: "none" }}>{link.label}</a>
                    ) : (
                      <span style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 20px", border: "1px dashed #7FA8E0", borderRadius: "4px", fontSize: "16px", color: "#3D5273" }}>{link.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "0 clamp(20px, 4vw, 40px) 104px", display: "flex", flexDirection: "column", gap: "44px" }}>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "40px", borderTop: "1px solid #C9DBF3" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>My journey</p>
              <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#003B82" }}>A journey of <span style={{ color: "#1677E8" }}>growth.</span></h3>
            </div>
            <ol className="ab-journey">
              {FOUNDER.journey.map((step) => (
                <li className="ab-step rv" key={step.title}>
                  <span className="ab-dot" aria-hidden="true" />
                  <span className="ab-when">{step.when}</span>
                  <div className="ab-body">
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        {' '}
        <section style={{ backgroundColor: "#003B82", backgroundImage: "linear-gradient(rgba(98,217,245,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(98,217,245,0.12) 1px, transparent 1px)", backgroundSize: "48px 48px", color: "#FFFFFF" }}>
          <div className="rv" style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexWrap: "wrap", gap: "56px 72px" }}>
            <div style={{ flex: "1 1 400px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Mission</span>
              <p style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(28px, 3.2vw, 44px)", fontWeight: "600", lineHeight: "1.12", letterSpacing: "-0.015em" }}>To give growing businesses software that works the way they do.</p>
            </div>
            <div style={{ flex: "1 1 400px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Vision</span>
              <p style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(28px, 3.2vw, 44px)", fontWeight: "600", lineHeight: "1.12", letterSpacing: "-0.015em" }}>A business of any size, running on tools as good as the largest companies have.</p>
            </div>
          </div>
        </section>
        {' '}
        <section>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexWrap: "wrap", gap: "40px 72px" }}>
            <div className="rv" style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Our approach</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#003B82" }}>The rules we work by.</h2>
              <svg viewBox="0 0 260 150" aria-hidden="true" fill="none" stroke="#1677E8" strokeWidth="2" strokeLinecap="round" style={{ width: "260px", maxWidth: "100%", height: "auto", marginTop: "12px" }}>
                <path d="M30 110L100 40l70 60 60-70M100 40l70 60" strokeDasharray="5 7" />
                <circle cx="30" cy="110" r="10" fill="#003B82" stroke="none" />
                <circle cx="100" cy="40" r="10" fill="#1677E8" stroke="none" />
                <circle cx="170" cy="100" r="10" fill="#62D9F5" stroke="none" />
                <circle cx="230" cy="30" r="10" fill="#003B82" stroke="none" />
              </svg>
            </div>
            <div className="rv" style={{ flex: "2 1 520px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "0 48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "24px 0", borderTop: "1px solid #C9DBF3" }}>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Say what is true</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Honest scope, honest timelines and honest answers when something will not work.</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "24px 0", borderTop: "1px solid #C9DBF3" }}>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Build for the person using it</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>The cashier, the teacher and the front desk judge our work every day. We design for them first.</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "24px 0", borderTop: "1px solid #C9DBF3" }}>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Finish the job</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Launch is the middle of a project. We stay for the training, the fixes and the next version.</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "24px 0", borderTop: "1px solid #C9DBF3" }}>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Keep learning</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>New tools earn a place in our work only after we have tested them on our own products.</p>
              </div>
            </div>
          </div>
        </section>
        {' '}
        <section style={{ background: "#EAF3FF" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexWrap: "wrap", gap: "40px 72px" }}>
            <div className="rv" style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Technology expertise</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#003B82" }}>The tools we ship with.</h2>
            </div>
            <div className="rv" style={{ flex: "2 1 520px", minWidth: "0", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 24px", padding: "20px 0", borderTop: "1px solid #B9D0EE" }}>
                <span style={{ flex: "0 0 200px", fontFamily: "'Space Grotesk', sans-serif", fontSize: "20px", fontWeight: "600", color: "#003B82" }}>Web</span>
                <span style={{ flex: "1 1 280px", fontSize: "18px", lineHeight: "1.6", color: "#3D5273" }}>React.js, JavaScript, Node.js, Python, FastAPI, HTML5, CSS3, Tailwind CSS</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 24px", padding: "20px 0", borderTop: "1px solid #B9D0EE" }}>
                <span style={{ flex: "0 0 200px", fontFamily: "'Space Grotesk', sans-serif", fontSize: "20px", fontWeight: "600", color: "#003B82" }}>Mobile</span>
                <span style={{ flex: "1 1 280px", fontSize: "18px", lineHeight: "1.6", color: "#3D5273" }}>React Native, Android, Cross-Platform App Development</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 24px", padding: "20px 0", borderTop: "1px solid #B9D0EE" }}>
                <span style={{ flex: "0 0 200px", fontFamily: "'Space Grotesk', sans-serif", fontSize: "20px", fontWeight: "600", color: "#003B82" }}>
                  {"AI & automation"}
                </span>
                <span style={{ flex: "1 1 280px", fontSize: "18px", lineHeight: "1.6", color: "#3D5273" }}>OpenAI, Claude, Ollama, LangChain, n8n, MCP, AI Agents, Workflow Automation</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 24px", padding: "20px 0", borderTop: "1px solid #B9D0EE" }}>
                <span style={{ flex: "0 0 200px", fontFamily: "'Space Grotesk', sans-serif", fontSize: "20px", fontWeight: "600", color: "#003B82" }}>
                  {"Data & cloud"}
                </span>
                <span style={{ flex: "1 1 280px", fontSize: "18px", lineHeight: "1.6", color: "#3D5273" }}>MySQL, REST APIs, Hostinger, Cloudflare, GitHub, CI/CD</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 24px", padding: "20px 0", borderTop: "1px solid #B9D0EE", borderBottom: "1px solid #B9D0EE" }}>
                <span style={{ flex: "0 0 200px", fontFamily: "'Space Grotesk', sans-serif", fontSize: "20px", fontWeight: "600", color: "#003B82" }}>
                  {"Design & marketing"}
                </span>
                <span style={{ flex: "1 1 280px", fontSize: "18px", lineHeight: "1.6", color: "#3D5273" }}>Figma, Canva, Adobe Express, Google Ads, Meta Ads, SEO, Google Business Profile</span>
              </div>
            </div>
          </div>
        </section>
        {' '}
        <section style={{ overflow: "hidden" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 56px" }}>
            <div style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Development process</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#003B82" }}>Five steps up. Each one shown to you.</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {(v.steps || []).map((t, $index) => (
                  <React.Fragment key={$index}>
                    <button type="button" onClick={t?.pick} aria-pressed={t?.on} style={{ minHeight: "44px", padding: "0 14px", borderRadius: "4px", border: `1.5px solid ${t?.bd}`, background: t?.bg, color: t?.fg, fontFamily: "inherit", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>
                      {t?.name}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <div aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "24px", background: "#EAF3FF", borderRadius: "8px", animation: `${v.popSt} 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)` }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>
                  {"Step "}
                  {v.st?.n}
                  {" of 05"}
                </span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "28px", fontWeight: "600", color: "#003B82" }}>
                  {v.st?.name}
                </h3>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#3D5273" }}>
                  {v.st?.text}
                </p>
              </div>
            </div>
            <Stage3D scene="steps" sceneProps={{ selected: v.steps.findIndex((t) => t.on), onSelect: (i) => v.steps[i].pick(), }} aria-hidden="true" style={{ position: "relative", flex: "1.5 1 480px", minWidth: "0", height: "46em", fontSize: "min(10px, 1.6vw)", perspective: "220em" }}
            >
              <div style={{ position: "absolute", left: "50%", top: "62%", width: "52em", height: "14em", margin: "-7em 0 0 -26em", transformStyle: "preserve-3d", transform: "rotateX(58deg) rotateZ(-45deg)" }}>
                <span style={{ position: "absolute", inset: "-3em", backgroundImage: "linear-gradient(rgba(0,59,130,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(0,59,130,0.16) 1px, transparent 1px)", backgroundSize: "4em 4em", border: "0.15em solid #B9D0EE" }} />
                {' '}
                {(v.blocks || []).map((b, $index) => (
                  <React.Fragment key={$index}>
                    <span style={{ position: "absolute", left: b?.x, top: "2em", width: "9em", height: "10em", transformStyle: "preserve-3d", transition: "transform 0.35s ease", transform: `translateZ(${b?.lift})` }}>
                      <span style={{ position: "absolute", inset: "0", transform: `translateZ(${b?.h})`, background: b?.roof, display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.3s" }}>
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.6em", fontWeight: "700", color: b?.ink }}>
                          {b?.n}
                        </span>
                      </span>
                      {' '}
                      <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: b?.h, transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "linear-gradient(180deg, #1677E8, #0B4FB8)" }} />
                      {' '}
                      <span style={{ position: "absolute", left: "0", top: "0", width: b?.h, height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "linear-gradient(90deg, #012552, #003B82)" }} />
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </Stage3D>
          </div>
        </section>
        {' '}
        <section style={{ borderTop: "1px solid #C9DBF3" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexDirection: "column", gap: "48px" }}>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "800px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Why choose IYANEXT</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#003B82" }}>What you get that a freelancer or a template cannot give.</h2>
            </div>
            <div className="rv" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "32px 56px" }}>
              <div style={{ display: "flex", gap: "16px" }}>
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="#1677E8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }}>
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>One team, start to support</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Design, development, marketing and maintenance in one place, so nothing is lost in a handover.</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "16px" }}>
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="#1677E8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }}>
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Products of our own</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>We build and maintain our own software, so we know what a system needs after launch.</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "16px" }}>
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="#1677E8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }}>
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>AI only where it saves time</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>We add agents and automation where they take repeated work off your team.</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "16px" }}>
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="#1677E8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }}>
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>India-based, working worldwide</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Serving businesses across India and abroad.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {' '}
        <section style={{ background: "#011B3D", color: "#FFFFFF", overflow: "hidden" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "104px clamp(20px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px 64px" }}>
            <div className="rv" style={{ flex: "1.2 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Our future vision</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "clamp(34px, 4.6vw, 64px)", lineHeight: "1.02", letterSpacing: "-0.025em" }}>Building what’s next, together.</h2>
              <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.6", color: "#D6E6FB" }}>At IYANEXT, we want to make technology more useful and accessible for businesses of every size. Over the coming years, our focus is to build smarter software, meaningful AI solutions and digital products that solve real business challenges. We hope to grow alongside our clients, build lasting partnerships and become a technology company people trust to turn their ideas into reality.</p>
            </div>
            <Stage3D scene="portal" aria-hidden="true" style={{ position: "relative", flex: "1 1 400px", minWidth: "0", height: "440px", perspective: "1100px" }}
            >
              <div style={{ position: "absolute", left: "50%", top: "50%", width: "0", height: "0", transformStyle: "preserve-3d", animation: "about-sway 14s ease-in-out infinite alternate" }}>
                <span style={{ position: "absolute", left: "-150px", top: "-190px", width: "300px", height: "380px", boxSizing: "border-box", border: "3px solid #62D9F5", transform: "translateZ(160px)", boxShadow: "0 0 40px rgba(98,217,245,0.5)" }} />
                {' '}
                <span style={{ position: "absolute", left: "-150px", top: "-190px", width: "300px", height: "380px", boxSizing: "border-box", border: "3px solid rgba(98,217,245,0.75)", transform: "translateZ(20px)" }} />
                {' '}
                <span style={{ position: "absolute", left: "-150px", top: "-190px", width: "300px", height: "380px", boxSizing: "border-box", border: "3px solid rgba(22,119,232,0.8)", transform: "translateZ(-120px)" }} />
                {' '}
                <span style={{ position: "absolute", left: "-150px", top: "-190px", width: "300px", height: "380px", boxSizing: "border-box", border: "3px solid rgba(22,119,232,0.55)", transform: "translateZ(-260px)" }} />
                {' '}
                <span style={{ position: "absolute", left: "-150px", top: "-190px", width: "300px", height: "380px", boxSizing: "border-box", border: "3px solid rgba(22,119,232,0.35)", background: "radial-gradient(closest-side, rgba(98,217,245,0.6), rgba(98,217,245,0))", transform: "translateZ(-400px)" }} />
                {' '}
                <span style={{ position: "absolute", left: "-150px", top: "187px", width: "300px", height: "560px", transformOrigin: "50% 0", transform: "translateZ(160px) rotateX(90deg)", backgroundImage: "linear-gradient(rgba(98,217,245,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(98,217,245,0.3) 1px, transparent 1px)", backgroundSize: "50px 70px" }} />
              </div>
            </Stage3D>
          </div>
        </section>
        {' '}
        <div style={{ height: "96px" }} />
        {' '}
        {' '}
      </div>
      </>
    );
  }
}

export default AboutPage;
