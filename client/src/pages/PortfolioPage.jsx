import React from 'react';
import { Link } from 'react-router-dom';
import { CASE_BY_KEY, casePath } from '../content/case-studies.js';
import ProjectsSection from '../components/ProjectsSection.jsx';
import '../styles/pages/portfolio.css';

// Ported from the IYANEXT design source (Portfolio.dc.html).
// renderVals() computes everything the markup needs; render() is the markup.
// Anything still to be supplied is written as a [BRACKETED NOTE] in the data
// below. Visitors never see those: shown() removes them, and a field left
// empty is not displayed at all. Fill a field in and it appears.
const shown = (x) => (typeof x === 'string' ? x.replace(/\s*\[[^\]]*\]/g, '').trim() : x);

// A picture slot holds either an image ({ src, alt }) or a placeholder label.
const slot = (x) => (x && typeof x === 'object'
  ? <img src={x.src} alt={x.alt} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
  : x);

// Shown on the wall for a project that has no screenshot yet: its type and name.
const cover = (p) => (
  <span style={{ width: "100%", height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", gap: "12px", padding: "0 9%", textAlign: "left", background: "linear-gradient(135deg, #012552, #003B82)", backgroundImage: "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(135deg, #012552, #003B82)", backgroundSize: "34px 34px, 34px 34px, auto" }}>
    <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>{p.kind}</span>
    <span style={{ width: "54px", height: "5px", background: "#62D9F5" }} />
    <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "38px", fontWeight: "700", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#FFFFFF" }}>{p.name}</span>
  </span>
);

const PROJECTS = [
  { k: 'glee', name: 'GleeDesks School ERP', kind: 'School ERP', client: 'Our own product', year: '[YEAR]',
    img: { src: '/images/gleedesks/gleedesks-apps.jpg', alt: 'The GleeDesks Parent, Teacher and Driver apps side by side' },
    about: 'GleeDesks is the school ERP we build and run ourselves. More than 117 private schools across Tamil Nadu use it for attendance, fees, exams, transport and AI-based learning, with separate apps for administrators, teachers, parents and drivers.',
    need: 'Schools kept fees in one register and attendance in another, while parents asked for updates on WhatsApp. They wanted one place for all of it.',
    hard: '[WHAT MADE IT HARD: deadlines, old data, existing systems]',
    built: 'One platform with its own app for each person in the school. Parents see attendance, fees, results and leave, and can ask an AI assistant that answers from their child\u2019s school records. Teachers mark attendance, approve leave and enter marks. Drivers start each trip from the Driver App, which turns on live bus tracking.',
    tech: 'Parent, Teacher and Driver mobile apps, with an AI assistant. [FRAMEWORKS AND LANGUAGES]', link: { href: 'https://www.gleedesks.com', label: 'www.gleedesks.com' },
    shots: [{ src: '/images/gleedesks/gleedesks-apps.jpg', alt: 'The GleeDesks Parent, Teacher and Driver apps side by side' }, { src: '/images/gleedesks/gleedesks-parent-app.jpg', alt: 'The GleeDesks Parent App, where a parent asks the school assistant about their child' }] },
  { k: 'shop', name: 'Boutique E-Commerce Website', kind: 'E-commerce website', client: '[CLIENT NAME]', year: '[YEAR]',
    about: 'An online store for a boutique, where customers browse the collection and order online. [WHO THE BOUTIQUE IS AND WHERE IT SELLS]',
    need: '[WHAT THE CLIENT ASKED FOR, in their words]',
    hard: '[WHAT MADE IT HARD: deadlines, old data, existing systems]',
    built: '[WHAT WE BUILT: pages, payments, delivery, how they update stock]',
    tech: '[FRAMEWORKS, LANGUAGES AND SERVICES USED]', link: '[LIVE LINK, IF PUBLIC]',
    shots: ['Boutique store — home page', 'Boutique store — mobile'] },
  { k: 'bill', frame: 'screen', name: 'Retail Billing Software', kind: 'Billing software', client: 'Our own product', year: '[YEAR]',
    about: 'Our billing software for shops that bill at the counter. It comes in two versions: one installed on a Windows desktop that works offline, and one that runs in the cloud.',
    need: 'Shops were writing bills by hand and counting stock from memory. They needed every sale and stock count in one place.',
    hard: '[WHAT MADE IT HARD: deadlines, old data, existing systems]',
    built: 'GST-ready invoices, barcode scanning and stock tracking at the counter, in an offline Windows desktop version and an online cloud version.',
    tech: 'Windows desktop (offline) and cloud (online). [FRAMEWORKS AND LANGUAGES]', link: '[LIVE LINK, IF PUBLIC]',
    shots: ['Retail billing — invoice screen', 'Retail billing — detail'] },
  { k: 'gleeai', name: 'GleeDesks AI', kind: 'Website and digital marketing', client: 'GleeDesks AI', year: '[YEAR]',
    img: { src: '/images/gleedesks/gleedesks-website.jpg', alt: 'The gleedesks.com home page: One platform to run your entire school, with a phone showing attendance, fees and live bus tracking' },
    about: 'The product website for GleeDesks, and the digital marketing around it. GleeDesks is a school management platform used by more than 117 private schools in Tamil Nadu.',
    need: '[WHAT THE CLIENT ASKED FOR, in their words]',
    hard: '[WHAT MADE IT HARD: deadlines, old data, existing systems]',
    built: 'The gleedesks.com website, which leads with a free demo booking and shows the Parent, Teacher and Driver apps, plus the marketing that sends schools to it. [WHICH CHANNELS: search, social, ads]',
    tech: '[FRAMEWORKS, LANGUAGES AND SERVICES USED]', link: { href: 'https://www.gleedesks.com', label: 'www.gleedesks.com' },
    shots: [{ src: '/images/gleedesks/gleedesks-website.jpg', alt: 'The gleedesks.com home page: One platform to run your entire school, with a phone showing attendance, fees and live bus tracking' }, 'GleeDesks AI — mobile'] },
  { k: 'nsk', name: 'NSK Computer Zone', kind: 'Website and social media', client: 'NSK Computer Zone', year: '[YEAR]',
    img: { src: '/images/nsk/nsk-home.jpg', alt: 'The NSK Computer Zone home page: Power your next level, with a gaming PC and live system readings' },
    about: 'The website and social content for NSK Computer Zone, a computer shop, wholesale dealer and PC builder in Thillai Nagar, Trichy. The shop sells, builds, repairs and upgrades computers, and the site lists more than 100 products.',
    need: '[WHAT THE CLIENT ASKED FOR, in their words]',
    hard: '[WHAT MADE IT HARD: deadlines, old data, existing systems]',
    built: 'A website where customers browse laptops, gaming PCs, professional PCs, components and accessories. Each product has photos, key specs and buttons to enquire or message the shop on WhatsApp, and a Build Your PC button starts a custom build. [SOCIAL CONTENT: platforms and posting schedule]',
    tech: '[FRAMEWORKS, LANGUAGES AND SERVICES USED]', link: { href: 'https://www.nskcomputerzone.com', label: 'www.nskcomputerzone.com' },
    shots: [{ src: '/images/nsk/nsk-home.jpg', alt: 'The NSK Computer Zone home page: Power your next level, with a gaming PC and live system readings' }, { src: '/images/nsk/nsk-laptop-card.jpg', alt: 'A laptop listing on the NSK Computer Zone site, showing the ASUS ROG Strix G16 with its key specs' }, { src: '/images/nsk/nsk-shelf.jpg', alt: 'The On the shelf now section of the NSK Computer Zone site, with cabinets and 4K monitors and a WhatsApp button on each' }] },
  { k: 'mahdi', name: 'Al Mahdi Packing Company', kind: 'Website concept', client: 'Al Mahdi Packing Company', year: '[YEAR]',
    img: { src: '/images/al-mahdi/al-mahdi-home.jpg', alt: 'The Al Mahdi Packing Company home page: Automatic packing machines, made to order, with a packing machine beside bowls of nuts and spices' },
    about: 'A website concept for Al Mahdi Packing Company in Trichy, which makes automatic packing machines to order and also packs products for its customers.',
    need: '[WHAT THE CLIENT ASKED FOR, in their words]',
    hard: '[WHAT MADE IT HARD: deadlines, old data, existing systems]',
    built: 'A site built to bring in enquiries. Visitors see the sachet packing machine for spices and powders, the pouch packing machine for dry fruits and snacks, and the packing service. They can watch each machine at work in a short video, check the price list, and reach the company on WhatsApp or with a quote request.',
    tech: '[FRAMEWORKS, LANGUAGES AND SERVICES USED]', link: '[LIVE LINK, IF PUBLIC]',
    shots: [{ src: '/images/al-mahdi/al-mahdi-home.jpg', alt: 'The Al Mahdi Packing Company home page: Automatic packing machines, made to order, with a packing machine beside bowls of nuts and spices' }, { src: '/images/al-mahdi/al-mahdi-machines.jpg', alt: 'The Our Machines in Action section of the Al Mahdi site, with videos of the sachet and pouch packing machines and the packing service', wide: true }] }
];

class PortfolioPage extends React.Component {
  // A link such as /portfolio?project=glee opens that project's case study.
  linked = (() => {
    if (typeof window === 'undefined') return -1;
    const k = new URLSearchParams(window.location.search).get('project');
    return k ? PROJECTS.findIndex((p) => p.k === k) : -1;
  })();

  state = this.linked >= 0 ? { i: this.linked } : {};

  // Auto-advance the exhibition wall. Pauses while hovered, restarts its
  // countdown whenever the slide changes (auto or by click), and stays still
  // for users who prefer reduced motion.
  static AUTO_MS = 4000;
  static COUNT = PROJECTS.length;

  componentDidMount() {
    this.scheduleAuto();
    if (this.linked >= 0) {
      // Wait for the page transition, then bring the case study into view.
      this.linkTimer = setTimeout(() => {
        const el = document.getElementById('case');
        const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (el) el.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
      }, 450);
    }
  }
  componentDidUpdate(_, prev) { if (prev.i !== this.state.i) this.scheduleAuto(); }
  componentWillUnmount() { clearTimeout(this.autoTimer); clearTimeout(this.linkTimer); }

  scheduleAuto = () => {
    clearTimeout(this.autoTimer);
    if (this.linked >= 0) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    this.autoTimer = setTimeout(() => {
      if (this.autoPaused) { this.scheduleAuto(); return; }
      this.setState((s) => ({ i: ((s.i || 0) + 1) % PortfolioPage.COUNT, n: (s.n || 0) + 1 }));
    }, PortfolioPage.AUTO_MS);
  };

  pauseAuto = () => { this.autoPaused = true; };
  resumeAuto = () => { this.autoPaused = false; };

  renderVals() {
  const s = this.state || {};
  const P = PROJECTS;
  const N = P.length;
  const sel = Math.max(0, Math.min(N - 1, s.i || 0));
  const go = (i) => () => this.setState({ i: (i + N) % N, n: (s.n || 0) + 1 });
  const f = {};
  P.forEach((p, i) => {
  let d = (((i - sel) % N) + N) % N;
  if (d > N / 2) d -= N;
  const a = Math.abs(d);
  const back = a > 1;
  f[p.k] = {
  ...p,
  t: back
    ? 'translateX(0px) translateZ(-620px) rotateY(0deg)'
    : 'translateX(' + (d * 420) + 'px) translateZ(' + (-a * 260) + 'px) rotateY(' + (-d * 34) + 'deg)',
  o: back ? 0 : 1,
  pe: back ? 'none' : 'auto',
  hit: d === 0 || back ? 'none' : 'block',
  pick: go(i)
  };
  });
  const shots = (P[sel].shots || []).filter((x) => x && typeof x === 'object');
  const besideOk = shots.length > 1 && !shots[1].wide;
  const c = P[sel];
  const facts = [['Type', shown(c.kind)], ['Client', shown(c.client)], ['Year', shown(c.year)]].filter((x) => x[1]);
  const story = [['Overview', shown(c.about)], ['What was needed', shown(c.need)], ['What made it hard', shown(c.hard)], ['What we built', shown(c.built)]].filter((x) => x[1]);
  const tech = shown(c.tech);
  const link = c.link && c.link.href ? c.link : null;
  const study = CASE_BY_KEY[c.k] ? casePath(CASE_BY_KEY[c.k]) : null;
  return {
  // Bento order: the featured GleeDesks card first, the two half-width cards, then the four small ones.
  glance: ['glee', 'bill', 'gleeai', 'shop', 'nsk', 'mahdi'].map((k) => PROJECTS.find((c) => c.k === k)).map((c) => ({
    title: c.name, kind: c.kind, client: c.client, own: c.client === 'Our own product', text: c.about,
    featured: c.k === 'glee' ? { stat: '117+', caption: 'private schools across Tamil Nadu', modules: ['Attendance', 'Fees', 'Exams', 'Transport', 'AI-based learning'] } : null,
  })),
  side: { main: shots[0], beside: besideOk ? shots[1] : null, rest: shots.slice(besideOk ? 2 : 1) },
  facts: facts,
  story: story,
  tech: tech,
  link: link,
  study: study,
  cards: P.map((p) => f[p.k]),
  cur: { ...P[sel], count: '0' + (sel + 1) + ' / 0' + N },
  wipe: (s.n || 0) % 2 ? 'portfolio-wipeA' : 'portfolio-wipeB'
  };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
      <div style={{ fontFamily: "Inter, system-ui, sans-serif", color: "#0B2545", background: "#FFFFFF", overflowX: "clip" }}>
        {' '}
        <section style={{ background: "linear-gradient(180deg, #011B3D 0%, #012552 50%, #0A3A85 78%, #012552 100%)", color: "#FFFFFF", overflow: "hidden" }}>
          <div style={{ maxWidth: "var(--page)", margin: "0 auto", boxSizing: "border-box", padding: "80px clamp(20px, 4vw, 40px) 72px", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "20px 64px" }}>
              <div style={{ flex: "2 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
                <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Portfolio</p>
                <h1 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(44px, 7vw, 104px)", lineHeight: "0.94", letterSpacing: "-0.03em" }}>Our work.</h1>
              </div>
              <p style={{ flex: "1 1 320px", margin: "0", fontSize: "20px", lineHeight: "1.6", color: "#D6E6FB" }}>Six projects we've designed, built or marketed. Click any one to bring it to the front, then scroll down for its case study.</p>
            </div>
            <div onMouseEnter={this.pauseAuto} onMouseLeave={this.resumeAuto} style={{ position: "relative", height: "500px", marginTop: "12px", perspective: "1500px" }} className="fit-phone">
              <div aria-hidden="true" style={{ position: "absolute", left: "-10%", right: "-10%", bottom: "-30px", height: "300px", transformOrigin: "50% 100%", transform: "rotateX(78deg)", backgroundImage: "linear-gradient(rgba(98,217,245,0.32) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(98,217,245,0.32) 1.5px, transparent 1.5px)", backgroundSize: "60px 60px", WebkitMaskImage: "linear-gradient(transparent, #000 70%)", maskImage: "linear-gradient(transparent, #000 70%)" }} />
              {' '}
              <div style={{ position: "absolute", left: "50%", top: "250px", width: "0", height: "0", transformStyle: "preserve-3d" }}>
                {v.cards.map((c) => (
                  <div key={c.k} style={{ position: "absolute", left: "-270px", top: "-180px", width: "540px", transformStyle: "preserve-3d", transition: "transform 0.8s cubic-bezier(0.65, 0, 0.2, 1), opacity 0.6s ease", transform: c.t, opacity: c.o, pointerEvents: c.pe }}>
                    <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "-60px", width: "2px", height: "60px", background: "rgba(214,230,251,0.5)" }} />
                    {c.frame === 'screen' ? (
                      <div style={{ boxSizing: "border-box", border: "10px solid #0B2545", borderRadius: "12px", background: "#FFFFFF", boxShadow: "0 40px 80px rgba(0,0,0,0.45)" }}>
                        <div data-picture-slot="contain" style={{ width: "100%", aspectRatio: "16 / 10", background: "#F4F8FF", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "15px", overflow: "hidden" }}>{c.img ? slot(c.img) : cover(c)}</div>
                      </div>
                    ) : (
                      <div style={{ border: "1px solid #B9D0EE", borderRadius: "10px", background: "#FFFFFF", overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,0.45)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "7px", padding: "10px 14px", background: "#EAF3FF", borderBottom: "1px solid #C9DBF3" }}>
                          <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#7FA8E0" }} />
                          <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#7FA8E0" }} />
                          <span style={{ flex: "1", marginLeft: "8px", fontSize: "12px", fontWeight: "600", color: "#3D5273" }}>{c.name}</span>
                        </div>
                        <div data-picture-slot="contain" style={{ width: "100%", aspectRatio: "16 / 10", background: "#F4F8FF", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "15px", overflow: "hidden" }}>{c.img ? slot(c.img) : cover(c)}</div>
                      </div>
                    )}
                    <button type="button" onClick={c.pick} aria-label={'View ' + c.name} style={{ position: "absolute", inset: "0", border: "0", background: "none", cursor: "pointer", display: c.hit }} />
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px 40px" }}>
              <div aria-live="polite" style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>
                  {v.cur?.count}
                  {" · "}
                  {v.cur?.kind}
                </span>
                <strong style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "32px", lineHeight: "1.15" }}>
                  {v.cur?.name}
                </strong>
              </div>
            </div>
          </div>
        </section>
        {' '}
        <section id="case" style={{ scrollMarginTop: "96px" }}>
          <div style={{ maxWidth: "var(--page)", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexDirection: "column", gap: "48px", animation: `${v.wipe} 0.7s cubic-bezier(0.65, 0, 0.2, 1)` }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px 48px" }}>
              <div style={{ flex: "2 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
                <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>
                  {"Case study "}
                  {v.cur?.count}
                </p>
                <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(40px, 6vw, 88px)", lineHeight: "0.98", letterSpacing: "-0.03em", color: "#003B82" }}>
                  {v.cur?.name}
                </h2>
              </div>
              <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", fontSize: "16px" }}>
                {v.facts.map(([label, value], i) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "10px 0", borderTop: "1px solid #C9DBF3", borderBottom: i === v.facts.length - 1 ? "1px solid #C9DBF3" : "0" }}>
                    <span style={{ color: "#3D5273" }}>{label}</span>
                    <strong style={{ textAlign: "right" }}>{value}</strong>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "0 56px" }}>
              {v.story.map(([label, text]) => (
                <div key={label} style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "28px 0", borderTop: "2px solid #003B82" }}>
                  <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>{label}</span>
                  <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#3D5273" }}>{text}</p>
                </div>
              ))}
            </div>
            {v.tech || v.link || v.study ? (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 56px", padding: "28px 32px", background: "#EAF3FF", borderRadius: "8px" }}>
                {v.tech ? (
                  <div style={{ flex: "2 1 380px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Built with</span>
                    <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6" }}>{v.tech}</p>
                  </div>
                ) : null}
                {v.link ? (
                  <div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Live project</span>
                    <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6" }}><a href={v.link.href} target="_blank" rel="noopener noreferrer" style={{ fontWeight: "600" }}>{v.link.label} ↗</a></p>
                  </div>
                ) : null}
                {v.study ? (
                  <div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Case study</span>
                    <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6" }}><Link to={v.study} style={{ fontWeight: "600" }}>Read the full case study →</Link></p>
                  </div>
                ) : null}
              </div>
            ) : null}
            {v.side.main ? (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
              <div data-picture-slot="contain" style={{ flex: "2 1 480px", aspectRatio: "16 / 10", background: "#EAF3FF", border: "1px dashed #7FA8E0", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "16px", overflow: "hidden" }}>{slot(v.side.main)}</div>
              {v.side.beside != null ? (
                <div data-picture-slot="contain" style={{ flex: "1 1 260px", aspectRatio: "4 / 5", background: "#EAF3FF", border: "1px dashed #7FA8E0", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "16px", overflow: "hidden" }}>{slot(v.side.beside)}</div>
              ) : null}
            </div>
            ) : null}
            {v.side.rest.map((x, i) => (
              <div key={v.cur.k + i} data-picture-slot="contain" style={{ width: "100%", aspectRatio: "16 / 10", background: "#EAF3FF", border: "1px dashed #7FA8E0", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "16px", overflow: "hidden" }}>{slot(x)}</div>
            ))}
          </div>
        </section>
        {' '}
        {' '}
        <ProjectsSection id="all-projects" eyebrow="Our work" title="All six projects at a glance." items={v.glance} />
        {' '}
      </div>
      </>
    );
  }
}

export default PortfolioPage;
