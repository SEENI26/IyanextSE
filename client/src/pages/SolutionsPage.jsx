import React from 'react';
import { Link } from 'react-router-dom';
import Stage3D from '../components/three/Stage3D.jsx';
import IndustriesSection from '../components/IndustriesSection.jsx';
import '../styles/pages/solutions.css';

// Ported from the IYANEXT design source (Solutions.dc.html).
// renderVals() computes everything the markup needs; render() is the markup.
class SolutionsPage extends React.Component {
  state = {};

  // A link such as /solutions?industry=retail opens that industry (product pages link here).
  // Read after mounting, so the prerendered page and the first browser render stay identical.
  componentDidMount() {
    const k = new URLSearchParams(window.location.search).get('industry');
    if (k && ['edu', 'retail', 'fashion', 'food', 'stay', 'corp'].includes(k)) this.setState({ ind: k, hov: k });
  }

  setCity = (el) => { this.cityEl = el; };
  renderVals() {
  const s = this.state || {};
  const ind = s.ind || 'edu';
  const hov = s.hov || ind;
  const D = {
  edu: { name: 'Education', acc: '#62D9F5', h: 'One system from admission to report card.', start: 'Fees in one register, attendance in another, and parents asking for updates on WhatsApp.', place: 'One school system for admissions, fees, attendance and report cards, with parent updates built in.', prod: 'GleeDesks School ERP', href: '/products/school-erp', demo: { tag: 'Our product', href: 'https://www.gleedesks.com', title: 'Visit GleeDesks', text: 'See the apps and book a free demo', img: { src: '/images/solutions/school-erp.webp', width: 800, height: 430, alt: 'The GleeDesks app on a phone, showing attendance, fees and live bus tracking' } } },
  retail: { name: 'Retail', acc: '#1677E8', h: 'Every sale and stock count in view.', start: 'Bills written by hand and stock counted from memory.', place: 'Billing at the counter on a Windows desktop that works offline, or cloud billing you simply open online.', prod: 'Offline Billing · Online Billing', href: '/products/offline-billing-software', demo: { href: 'https://billing.iyanext.com/demo', title: 'Try the billing demo', text: 'A sample shop, yours for 7 days', img: { src: '/images/solutions/billing-demo.webp', width: 960, height: 517, alt: 'The billing dashboard on a laptop, with a barcode scanner and a printed bill beside it' } } },
  fashion: { name: 'Fashion boutiques', acc: '#7FA8E0', h: 'A website made for your collection.', start: 'New pieces go up on Instagram, and customers message one by one to ask the price and size.', place: 'A custom boutique website with a page for every category, filters for size and fabric, and WhatsApp enquiries or online orders. We also build the software, apps and marketing around it.', prod: 'Boutique Websites · Custom Software', href: '/services/boutique-website-design', demo: { tag: 'Example', to: '/services/boutique-website-design', title: 'See boutique website design', text: 'With Nool, a boutique site we made', img: { src: '/images/solutions/boutique-website.webp', width: 800, height: 430, alt: 'The Nool Fashion Hub home page, with a woman in a black and pink saree' } } },
  food: { name: 'Restaurants', acc: '#0F5FC2', h: 'Orders that reach the kitchen in one tap.', start: 'Orders called across the floor, and online orders arriving on a separate tablet.', place: 'Table and online ordering on one screen, with each order sent straight to the kitchen board.', prod: 'Restaurant Ordering System', href: '/products/restaurant-ordering-system', demo: { tag: '3D tour', to: '/products/restaurant-ordering-system', title: 'See restaurant ordering', text: 'Walk through a 3D restaurant', img: { src: '/images/solutions/restaurant-ordering.webp', width: 800, height: 430, alt: 'A restaurant table set with pizza, a burger, dosa and pasta, from the 3D tour' } } },
  stay: { name: 'Hotels', acc: '#003B82', h: 'Reservations, check-ins and billing in one place.', start: 'Bookings, guest check-ins, bills and housekeeping each tracked in a different place.', place: 'One online platform for room reservations, guest check-ins, billing and housekeeping, covering the daily running of the hotel.', prod: 'Hotel Management System', href: '/products/hotel-management-system', demo: { href: 'https://hotel.iyanext.com/', title: 'See the hotel website demo', text: 'Sample rooms, prices and bookings', img: { src: '/images/solutions/hotel-demo.webp', width: 800, height: 420, alt: 'A hotel courtyard with palm trees and a long blue pool' } } },
  corp: { name: 'Growing enterprises', acc: '#012552', h: 'Software that grows with the business.', start: 'Teams held together by spreadsheets, email and tools that do not talk to each other, and a lot of patience.', place: 'Custom software built around your workflow, with automation and AI added where they save real hours.', prod: 'Custom Software · Automation · AI', href: '/services', demo: { tag: 'Our service', to: '/services/custom-software-development', title: 'See custom software', text: 'Built around how you work', img: { src: '/images/solutions/custom-software.webp', width: 800, height: 430, alt: 'A dashboard from GleeDesks, software we built, showing vehicles, attendance and fees due' } } }
  };
  const keys = Object.keys(D);
  const c = {};
  const is = {};
  keys.forEach((k) => {
  const on = ind === k;
  is[k] = on;
  c[k] = {
  z: (on || hov === k) ? '1.8em' : '0em',
  o: on ? 1 : (hov === k ? 0.6 : 0),
  pick: () => this.setState({ ind: k, hov: k, n: (s.n || 0) + 1 }),
  over: () => this.setState({ hov: k })
  };
  });
  const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  return {
  glance: Object.values(D).map((c) => ({ title: c.name, tagline: c.h, starts: c.start, place: c.place, builtOn: c.prod.split(' · '), demo: c.demo })),
  c: c,
  is: is,
  cur: D[ind],
  tip: D[hov],
  pop: (s.n || 0) % 2 ? 'solutions-popA' : 'solutions-popB',
  pills: keys.map((k) => ({ name: D[k].name, on: ind === k, bg: ind === k ? '#62D9F5' : 'transparent', fg: ind === k ? '#012552' : '#FFFFFF', bd: ind === k ? '#62D9F5' : 'rgba(214,230,251,0.5)', pick: c[k].pick })),
  setCity: this.setCity,
  cityMove: (e) => {
  if (still) return;
  const r = e.currentTarget.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  if (this.cityEl) this.cityEl.style.transform = 'rotateX(' + (58 - py * 8).toFixed(1) + 'deg) rotateZ(' + (-45 + px * 14).toFixed(1) + 'deg)';
  },
  cityRest: () => {
  if (this.cityEl) this.cityEl.style.transform = 'rotateX(58deg) rotateZ(-45deg)';
  this.setState({ hov: '' });
  }
  };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
      <div style={{ fontFamily: "Inter, system-ui, sans-serif", color: "#0B2545", background: "#FFFFFF", overflowX: "clip" }}>
        {' '}
        <section style={{ backgroundColor: "#012552", backgroundImage: "linear-gradient(rgba(98,217,245,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(98,217,245,0.08) 1px, transparent 1px)", backgroundSize: "48px 48px", color: "#FFFFFF", overflow: "hidden" }}>
          <div style={{ maxWidth: "var(--page)", margin: "0 auto", boxSizing: "border-box", padding: "80px clamp(20px, 4vw, 40px) 72px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 48px" }}>
            <div style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Industry solutions</p>
              <h1 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(40px, 5.4vw, 80px)", lineHeight: "0.96", letterSpacing: "-0.03em" }}>Software for the way your industry works.</h1>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#D6E6FB" }}>Six kinds of business, each with software built around its working day. Tap or hover over a building to see the problem we solve there, or select one for the full picture.</p>
              <div aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: "6px", minHeight: "84px", padding: "18px 20px", border: "1px solid rgba(98,217,245,0.55)", borderRadius: "8px", background: "rgba(1,27,61,0.7)" }}>
                <strong style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "20px" }}>
                  {v.tip?.name}
                </strong>
                <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#D6E6FB" }}>
                  {v.tip?.h}
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {(v.pills || []).map((p, $index) => (
                  <React.Fragment key={$index}>
                    <button type="button" onClick={p?.pick} aria-pressed={p?.on} style={{ minHeight: "44px", padding: "0 13px", borderRadius: "4px", border: `1.5px solid ${p?.bd}`, background: p?.bg, color: p?.fg, fontFamily: "inherit", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>
                      {p?.name}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <Stage3D scene="city" sceneProps={{ variant: "solutions", selected: (this.state && this.state.ind) || 'edu', onHover: (k) => this.setState({ hov: k || '' }), onSelect: (k) => { this.setState({ ind: k, hov: k, n: ((this.state && this.state.n) || 0) + 1 }); const el = document.getElementById('district'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, }} onMouseMove={v.cityMove} onMouseLeave={v.cityRest} style={{ position: "relative", flex: "1.6 1 540px", minWidth: "0", height: "60em", fontSize: "min(11px, 1.8vw)", perspective: "200em" }}
            >
              <div className="cam" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d" }}>
                <div ref={v.setCity} style={{ position: "absolute", left: "50%", top: "56%", width: "50em", height: "50em", margin: "-25em 0 0 -25em", transformStyle: "preserve-3d", transition: "transform 0.4s ease-out", transform: "rotateX(58deg) rotateZ(-45deg)" }}>
                  <span aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundColor: "#0A3A85", backgroundImage: "linear-gradient(rgba(98,217,245,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(98,217,245,0.2) 1px, transparent 1px)", backgroundSize: "5em 5em", border: "0.2em solid rgba(98,217,245,0.55)", boxShadow: "0 0 8em rgba(22,119,232,0.55)" }} />
                  {' '}
                  <svg aria-hidden="true" viewBox="0 0 50 50" fill="none" stroke="#62D9F5" strokeWidth="0.35" strokeLinecap="round" strokeDasharray="1 1.4" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", transform: "translateZ(0.1em)", filter: "drop-shadow(0 0 0.4em #62D9F5)" }}>
                    <path d="M25 22L14 10.5M25 22L39.5 9.5M25 22L39 27M25 22L9.5 28.5M25 22L23.5 41.5M25 22L42.5 41.5" style={{ animation: "solutions-flow 1.1s linear infinite" }} />
                  </svg>
                  {' '}
                  <span aria-hidden="true" style={{ position: "absolute", left: "22.5em", top: "19.5em", width: "5em", height: "5em", transformStyle: "preserve-3d" }}>
                    <span style={{ position: "absolute", inset: "0", transform: "translateZ(3em)", background: "#62D9F5", boxShadow: "0 0 3em #62D9F5" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "3em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "#1677E8" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "3em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "#0F5FC2" }} />
                  </span>
                  {' '}
                  <a href="#district" aria-label="Hotels" onClick={v.c?.stay?.pick} onMouseEnter={v.c?.stay?.over} onFocus={v.c?.stay?.over} style={{ position: "absolute", left: "34em", top: "4em", width: "11em", height: "11em", display: "block", transformStyle: "preserve-3d", transition: "transform 0.35s ease", transform: `translateZ(${v.c?.stay?.z})` }}>
                    <span style={{ position: "absolute", inset: "-1.2em", border: "0.25em solid #62D9F5", borderRadius: "0.8em", transform: "translateZ(0.2em)", transition: "opacity 0.3s", opacity: v.c?.stay?.o }} />
                    {' '}
                    <span style={{ position: "absolute", inset: "0", transform: "translateZ(20em)", background: "#1677E8", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "1.5em", fontWeight: "700", letterSpacing: "0.12em", color: "#FFFFFF" }}>HOTEL</span>
                    </span>
                    {' '}
                    <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "20em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "repeating-linear-gradient(0deg, #0B3F8F 0 1.1em, transparent 1.1em 2.5em), repeating-linear-gradient(90deg, #0B3F8F 0 0.8em, #BFEFFF 0.8em 1.9em), #0B3F8F" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "20em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "repeating-linear-gradient(90deg, #072C66 0 1.1em, transparent 1.1em 2.5em), repeating-linear-gradient(0deg, #072C66 0 0.8em, #62D9F5 0.8em 1.9em), #072C66" }} />
                  </a>
                  {' '}
                  <a href="#district" aria-label="Education" onClick={v.c?.edu?.pick} onMouseEnter={v.c?.edu?.over} onFocus={v.c?.edu?.over} style={{ position: "absolute", left: "5em", top: "5em", width: "18em", height: "11em", display: "block", transformStyle: "preserve-3d", transition: "transform 0.35s ease", transform: `translateZ(${v.c?.edu?.z})` }}>
                    <span style={{ position: "absolute", inset: "-1.2em", border: "0.25em solid #62D9F5", borderRadius: "0.8em", transform: "translateZ(0.2em)", transition: "opacity 0.3s", opacity: v.c?.edu?.o }} />
                    {' '}
                    <span style={{ position: "absolute", inset: "0", boxSizing: "border-box", paddingRight: "1.2em", transform: "translateZ(8em)", background: "#003B82", display: "flex", alignItems: "flex-end", justifyContent: "flex-end" }}>
                      <span style={{ fontSize: "1.5em", fontWeight: "700", letterSpacing: "0.12em", color: "#62D9F5", paddingBottom: "0.5em" }}>SCHOOL</span>
                    </span>
                    {' '}
                    <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "8em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "repeating-linear-gradient(0deg, #E8F1FF 0 1.4em, transparent 1.4em 3.4em), repeating-linear-gradient(90deg, #E8F1FF 0 1em, #1677E8 1em 2.4em), #E8F1FF" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "8em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "repeating-linear-gradient(90deg, #C9DBF3 0 1.4em, transparent 1.4em 3.4em), repeating-linear-gradient(0deg, #C9DBF3 0 1em, #0F5FC2 1em 2.4em), #C9DBF3" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "2em", top: "2em", width: "4em", height: "4em", transformStyle: "preserve-3d", transform: "translateZ(8em)" }}>
                      <span style={{ position: "absolute", inset: "0", transform: "translateZ(6em)", background: "#62D9F5" }} />
                      {' '}
                      <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "6em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "radial-gradient(circle at 50% 30%, #003B82 0 0.9em, #FFFFFF 0.95em)" }} />
                      {' '}
                      <span style={{ position: "absolute", left: "0", top: "0", width: "6em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "#D6E6FB" }} />
                    </span>
                  </a>
                  {' '}
                  <a href="#district" aria-label="Retail" onClick={v.c?.retail?.pick} onMouseEnter={v.c?.retail?.over} onFocus={v.c?.retail?.over} style={{ position: "absolute", left: "33em", top: "22em", width: "12em", height: "10em", display: "block", transformStyle: "preserve-3d", transition: "transform 0.35s ease", transform: `translateZ(${v.c?.retail?.z})` }}>
                    <span style={{ position: "absolute", inset: "-1.2em", border: "0.25em solid #62D9F5", borderRadius: "0.8em", transform: "translateZ(0.2em)", transition: "opacity 0.3s", opacity: v.c?.retail?.o }} />
                    {' '}
                    <span style={{ position: "absolute", inset: "0", transform: "translateZ(7em)", background: "#62D9F5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "1.5em", fontWeight: "700", letterSpacing: "0.12em", color: "#012552" }}>STORE</span>
                    </span>
                    {' '}
                    <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "7em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "repeating-linear-gradient(90deg, #FFFFFF 0 1em, #003B82 1em 2em) 0 0 / 100% 1.8em no-repeat, linear-gradient(#D8F6FF, #D8F6FF) 1.5em 3em / 9em 2.8em no-repeat, #1677E8" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "7em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "linear-gradient(#D8F6FF, #D8F6FF) 1.4em 2em / 2.6em 6em no-repeat, #0F5FC2" }} />
                  </a>
                  {' '}
                  <a href="#district" aria-label="Fashion boutiques" onClick={v.c?.fashion?.pick} onMouseEnter={v.c?.fashion?.over} onFocus={v.c?.fashion?.over} style={{ position: "absolute", left: "5em", top: "24em", width: "9em", height: "9em", display: "block", transformStyle: "preserve-3d", transition: "transform 0.35s ease", transform: `translateZ(${v.c?.fashion?.z})` }}>
                    <span style={{ position: "absolute", inset: "-1.2em", border: "0.25em solid #62D9F5", borderRadius: "0.8em", transform: "translateZ(0.2em)", transition: "opacity 0.3s", opacity: v.c?.fashion?.o }} />
                    {' '}
                    <span style={{ position: "absolute", inset: "0", transform: "translateZ(6em)", background: "repeating-linear-gradient(45deg, #1677E8 0 0.8em, #0F5FC2 0.8em 1.6em)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "1.2em", fontWeight: "700", letterSpacing: "0.1em", color: "#FFFFFF" }}>BOUTIQUE</span>
                    </span>
                    {' '}
                    <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "6em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "linear-gradient(#62D9F5, #62D9F5) 0.9em 1.4em / 4.2em 3.2em no-repeat, linear-gradient(#003B82, #003B82) 6em 2.2em / 1.9em 3.8em no-repeat, #EAF3FF" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "6em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "linear-gradient(#62D9F5, #62D9F5) 1.4em 1.5em / 3.2em 6em no-repeat, #C9DBF3" }} />
                  </a>
                  {' '}
                  <a href="#district" aria-label="Restaurants" onClick={v.c?.food?.pick} onMouseEnter={v.c?.food?.over} onFocus={v.c?.food?.over} style={{ position: "absolute", left: "17em", top: "37em", width: "13em", height: "9em", display: "block", transformStyle: "preserve-3d", transition: "transform 0.35s ease", transform: `translateZ(${v.c?.food?.z})` }}>
                    <span style={{ position: "absolute", inset: "-1.2em", border: "0.25em solid #62D9F5", borderRadius: "0.8em", transform: "translateZ(0.2em)", transition: "opacity 0.3s", opacity: v.c?.food?.o }} />
                    {' '}
                    <span style={{ position: "absolute", inset: "0", transform: "translateZ(5em)", backgroundColor: "#003B82", backgroundImage: "radial-gradient(circle, #BFEFFF 0 0.7em, transparent 0.75em)", backgroundSize: "3.2em 3em", backgroundPosition: "0.6em 0.4em", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "1.4em", fontWeight: "700", letterSpacing: "0.12em", color: "#FFFFFF", background: "#003B82", padding: "0 0.4em" }}>DINE</span>
                    </span>
                    {' '}
                    <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "5em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "repeating-linear-gradient(90deg, transparent 0 1em, #62D9F5 1em 2.6em, transparent 2.6em 3.2em) 0 1.2em / 100% 2.2em no-repeat, #012552" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "5em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "linear-gradient(#62D9F5, #62D9F5) 1.2em 1.2em / 2.2em 6.6em no-repeat, #011B3D" }} />
                  </a>
                  {' '}
                  <a href="#district" aria-label="Growing enterprises" onClick={v.c?.corp?.pick} onMouseEnter={v.c?.corp?.over} onFocus={v.c?.corp?.over} style={{ position: "absolute", left: "37em", top: "37em", width: "9em", height: "9em", display: "block", transformStyle: "preserve-3d", transition: "transform 0.35s ease", transform: `translateZ(${v.c?.corp?.z})` }}>
                    <span style={{ position: "absolute", inset: "-1.2em", border: "0.25em solid #62D9F5", borderRadius: "0.8em", transform: "translateZ(0.2em)", transition: "opacity 0.3s", opacity: v.c?.corp?.o }} />
                    {' '}
                    <span style={{ position: "absolute", inset: "0", transform: "translateZ(13em)", background: "#D8F6FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "1.3em", fontWeight: "700", letterSpacing: "0.1em", color: "#003B82" }}>HQ</span>
                    </span>
                    {' '}
                    <span style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "13em", transformOrigin: "bottom", transform: "rotateX(-90deg)", background: "repeating-linear-gradient(0deg, transparent 0 1.5em, rgba(1,37,82,0.55) 1.5em 1.7em), linear-gradient(135deg, #012552, #0F5FC2 38%, #BFEFFF 50%, #1677E8 62%, #012552)" }} />
                    {' '}
                    <span style={{ position: "absolute", left: "0", top: "0", width: "13em", height: "100%", transformOrigin: "left", transform: "rotateY(-90deg)", background: "repeating-linear-gradient(90deg, transparent 0 1.5em, rgba(1,37,82,0.6) 1.5em 1.7em), linear-gradient(45deg, #012552, #0B4FB8 45%, #62D9F5 55%, #012552)" }} />
                  </a>
                </div>
              </div>
            </Stage3D>
          </div>
        </section>
        {' '}
        <section id="district" style={{ background: "#EAF3FF" }}>
          <div style={{ maxWidth: "var(--page)", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px 72px", animation: `${v.pop} 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)` }}>
            <div style={{ flex: "1 1 400px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <span aria-hidden="true" style={{ width: "44px", height: "8px", borderRadius: "4px", background: v.cur?.acc }} />
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>
                  {v.cur?.name}
                </span>
              </div>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#003B82" }}>
                {v.cur?.h}
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", paddingTop: "16px", borderTop: "1px solid #B9D0EE" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Where it starts</span>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6" }}>
                  {v.cur?.start}
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", paddingTop: "16px", borderTop: "1px solid #B9D0EE" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>What we put in place</span>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6" }}>
                  {v.cur?.place}
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", paddingTop: "16px", borderTop: "1px solid #B9D0EE" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Built on</span>
                <Link style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "18px", fontWeight: "600" }} to={v.cur?.href}>
                  {v.cur?.prod}
                  {" →"}
                </Link>
              </div>
            </div>
            <div aria-hidden="true" style={{ flex: "1.1 1 460px", minWidth: "0", perspective: "1400px" }}>
              <div style={{ background: "#FFFFFF", color: "#0B2545", borderTop: `6px solid ${v.cur?.acc}`, borderRadius: "10px", boxShadow: "0 40px 80px rgba(0,59,130,0.22)", transform: "rotateY(-7deg) rotateX(3deg)", overflow: "hidden", fontSize: "14px" }}>
                {v.is?.edu ? (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 20px", background: "#F0F6FF", borderBottom: "1px solid #C9DBF3", fontWeight: "600" }}>
                      <span>GleeDesks · Class 8B</span>
                      <span style={{ color: "#0F5FC2" }}>Attendance</span>
                    </div>
                    <div style={{ padding: "10px 20px 20px", display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #E3EDFA" }}>
                        <span>Roll 01</span>
                        <span style={{ width: "110px", height: "14px", backgroundImage: "radial-gradient(circle at 7px 7px, #1677E8 6px, transparent 7px)", backgroundSize: "22px 14px" }} />
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #E3EDFA" }}>
                        <span>Roll 02</span>
                        <span style={{ width: "110px", height: "14px", backgroundImage: "radial-gradient(circle at 7px 7px, #1677E8 6px, transparent 7px)", backgroundSize: "22px 14px" }} />
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #E3EDFA" }}>
                        <span>
                          Roll 03
                          {' '}
                          <span style={{ marginLeft: "8px", padding: "2px 8px", borderRadius: "3px", background: "#F0F6FF", fontSize: "12px", color: "#3D5273" }}>Absent Fri · parent notified</span>
                        </span>
                        <span style={{ width: "110px", height: "14px", backgroundImage: "radial-gradient(circle at 7px 7px, #1677E8 6px, transparent 7px)", backgroundSize: "22px 14px", clipPath: "inset(0 22px 0 0)" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "14px", padding: "14px", background: "#F0F6FF", borderRadius: "6px" }}>
                        <span style={{ fontWeight: "600" }}>Term fees collected</span>
                        <span style={{ height: "8px", borderRadius: "4px", background: "linear-gradient(90deg, #003B82 68%, #C9DBF3 68%)" }} />
                      </div>
                    </div>
                  </>
                ) : null}
                {' '}
                {v.is?.retail ? (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 20px", background: "#F0F6FF", borderBottom: "1px solid #C9DBF3", fontWeight: "600" }}>
                      <span>Billing · Counter 1</span>
                      <span style={{ color: "#0F5FC2" }}>New invoice</span>
                    </div>
                    <div style={{ padding: "10px 20px 20px", display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "13px 0", borderBottom: "1px solid #E3EDFA" }}>
                        <span style={{ flex: "1" }}>Notebook, ruled</span>
                        <span>×3</span>
                        <span style={{ width: "56px", height: "8px", borderRadius: "4px", background: "#C9DBF3" }} />
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "13px 0", borderBottom: "1px solid #E3EDFA" }}>
                        <span style={{ flex: "1" }}>Ball pen, blue</span>
                        <span>×10</span>
                        <span style={{ width: "56px", height: "8px", borderRadius: "4px", background: "#C9DBF3" }} />
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", padding: "14px 0" }}>
                        <span style={{ padding: "4px 10px", borderRadius: "3px", background: "#F0F6FF", fontSize: "12px", color: "#3D5273" }}>Offline · Windows desktop</span>
                        <span style={{ padding: "4px 10px", borderRadius: "3px", background: "#F0F6FF", fontSize: "12px", color: "#3D5273" }}>Online · cloud</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", background: "#003B82", color: "#FFFFFF", borderRadius: "6px", fontWeight: "600" }}>
                        <span>Total</span>
                        <span style={{ width: "84px", height: "10px", borderRadius: "5px", background: "#62D9F5" }} />
                      </div>
                    </div>
                  </>
                ) : null}
                {' '}
                {v.is?.fashion ? (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 20px", background: "#F0F6FF", borderBottom: "1px solid #C9DBF3", fontWeight: "600" }}>
                      <span>Order · Bridal blouse</span>
                      <span style={{ color: "#0F5FC2" }}>Due Friday</span>
                    </div>
                    <div style={{ padding: "16px 20px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ flex: "none", width: "60px" }}>Bust</span>
                        <span style={{ flex: "1", height: "12px", backgroundColor: "#62D9F5", backgroundImage: "repeating-linear-gradient(90deg, #003B82 0 1.5px, transparent 1.5px 9px)", backgroundSize: "78% 100%", backgroundRepeat: "no-repeat" }} />
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ flex: "none", width: "60px" }}>Waist</span>
                        <span style={{ flex: "1", height: "12px", backgroundColor: "#62D9F5", backgroundImage: "repeating-linear-gradient(90deg, #003B82 0 1.5px, transparent 1.5px 9px)", backgroundSize: "62% 100%", backgroundRepeat: "no-repeat" }} />
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ flex: "none", width: "60px" }}>Length</span>
                        <span style={{ flex: "1", height: "12px", backgroundColor: "#62D9F5", backgroundImage: "repeating-linear-gradient(90deg, #003B82 0 1.5px, transparent 1.5px 9px)", backgroundSize: "54% 100%", backgroundRepeat: "no-repeat" }} />
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "6px", textAlign: "center", fontSize: "13px", marginTop: "6px" }}>
                        <span style={{ padding: "10px 4px", borderRadius: "4px", background: "#003B82", color: "#FFFFFF" }}>Measured</span>
                        <span style={{ padding: "10px 4px", borderRadius: "4px", background: "#003B82", color: "#FFFFFF" }}>Cutting</span>
                        <span style={{ padding: "10px 4px", borderRadius: "4px", background: "#62D9F5", color: "#012552", fontWeight: "700" }}>Stitching</span>
                        <span style={{ padding: "10px 4px", borderRadius: "4px", background: "#F0F6FF", color: "#3D5273" }}>Ready</span>
                      </div>
                    </div>
                  </>
                ) : null}
                {' '}
                {v.is?.food ? (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 20px", background: "#F0F6FF", borderBottom: "1px solid #C9DBF3", fontWeight: "600" }}>
                      <span>Kitchen board</span>
                      <span style={{ color: "#0F5FC2" }}>Dinner service</span>
                    </div>
                    <div style={{ padding: "16px 20px 20px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#3D5273" }}>New</span>
                        <span style={{ padding: "12px", border: "1px solid #C9DBF3", borderRadius: "6px" }}>
                          <strong>Table 4</strong>
                          <br />
                          3 items
                        </span>
                        <span style={{ padding: "12px", border: "1px solid #C9DBF3", borderRadius: "6px" }}>
                          <strong>Online</strong>
                          <br />
                          2 items
                        </span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#3D5273" }}>Cooking</span>
                        <span style={{ padding: "12px", borderRadius: "6px", background: "#003B82", color: "#FFFFFF" }}>
                          <strong>Table 2</strong>
                          <br />
                          5 items
                        </span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#3D5273" }}>Ready</span>
                        <span style={{ padding: "12px", borderRadius: "6px", background: "#62D9F5", color: "#012552" }}>
                          <strong>Table 7</strong>
                          <br />
                          2 items
                        </span>
                      </div>
                    </div>
                  </>
                ) : null}
                {' '}
                {v.is?.stay ? (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 20px", background: "#F0F6FF", borderBottom: "1px solid #C9DBF3", fontWeight: "600" }}>
                      <span>Booking calendar</span>
                      <span style={{ color: "#0F5FC2" }}>This week</span>
                    </div>
                    <div style={{ padding: "12px 20px 20px", display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E3EDFA" }}>
                        <span style={{ flex: "none", width: "72px" }}>Room 101</span>
                        <span style={{ position: "relative", flex: "1", height: "26px", backgroundImage: "linear-gradient(90deg, #E3EDFA 1px, transparent 1px)", backgroundSize: "14.2857% 100%" }}>
                          <span style={{ position: "absolute", left: "0", width: "42.8%", top: "4px", bottom: "4px", borderRadius: "3px", background: "#003B82" }} />
                          <span style={{ position: "absolute", left: "57.1%", width: "28.6%", top: "4px", bottom: "4px", borderRadius: "3px", background: "#62D9F5" }} />
                        </span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E3EDFA" }}>
                        <span style={{ flex: "none", width: "72px" }}>Room 102</span>
                        <span style={{ position: "relative", flex: "1", height: "26px", backgroundImage: "linear-gradient(90deg, #E3EDFA 1px, transparent 1px)", backgroundSize: "14.2857% 100%" }}>
                          <span style={{ position: "absolute", left: "14.3%", width: "57.1%", top: "4px", bottom: "4px", borderRadius: "3px", background: "#1677E8" }} />
                        </span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 0" }}>
                        <span style={{ flex: "none", width: "72px" }}>Room 103</span>
                        <span style={{ position: "relative", flex: "1", height: "26px", backgroundImage: "linear-gradient(90deg, #E3EDFA 1px, transparent 1px)", backgroundSize: "14.2857% 100%" }}>
                          <span style={{ position: "absolute", left: "28.6%", width: "28.6%", top: "4px", bottom: "4px", borderRadius: "3px", background: "#003B82" }} />
                          <span style={{ position: "absolute", left: "71.4%", width: "28.6%", top: "4px", bottom: "4px", borderRadius: "3px", background: "#1677E8" }} />
                        </span>
                      </div>
                    </div>
                  </>
                ) : null}
                {' '}
                {v.is?.corp ? (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 20px", background: "#F0F6FF", borderBottom: "1px solid #C9DBF3", fontWeight: "600" }}>
                      <span>Operations</span>
                      <span style={{ color: "#0F5FC2" }}>Automation runs</span>
                    </div>
                    <div style={{ padding: "16px 20px 20px", display: "flex", gap: "16px" }}>
                      <div style={{ flex: "1.2", display: "flex", alignItems: "flex-end", gap: "8px", height: "150px", padding: "12px", border: "1px solid #C9DBF3", borderRadius: "6px" }}>
                        <span style={{ flex: "1", height: "38%", background: "#1677E8" }} />
                        <span style={{ flex: "1", height: "62%", background: "#1677E8" }} />
                        <span style={{ flex: "1", height: "48%", background: "#62D9F5" }} />
                        <span style={{ flex: "1", height: "80%", background: "#1677E8" }} />
                        <span style={{ flex: "1", height: "92%", background: "#003B82" }} />
                      </div>
                      <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "10px" }}>
                        <span style={{ padding: "10px 12px", borderRadius: "6px", background: "#F0F6FF" }}>Order received</span>
                        <span style={{ padding: "10px 12px", borderRadius: "6px", background: "#F0F6FF" }}>Invoice created</span>
                        <span style={{ padding: "10px 12px", borderRadius: "6px", background: "#003B82", color: "#FFFFFF" }}>Team notified</span>
                      </div>
                    </div>
                  </>
                ) : null}
              </div>
              {' '}
              <p style={{ margin: "20px 0 0", fontSize: "13px", color: "#3D5273", textAlign: "center" }}>Sample screen, for illustration.</p>
            </div>
          </div>
        </section>
        {' '}
        <IndustriesSection id="all-industries" eyebrow="Industries we serve" title="Software shaped around how your business actually runs" intro="Pick your industry to see where teams like yours usually start, and what we put in place for them." items={v.glance} />
        {' '}
        <section>
          <div style={{ maxWidth: "var(--page)", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexDirection: "column", gap: "48px" }}>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>How a solution takes shape</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#003B82" }}>We start with how your business runs day to day.</h2>
            </div>
            <div className="rv" style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
              <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "12px", padding: "28px", background: "#EAF3FF", borderRadius: "6px" }}>
                <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#0F5FC2" }}>Step 1</span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Map the work</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>We watch how orders, fees or bookings move through your business today, and notice where they get stuck.</p>
              </div>
              <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "12px", padding: "28px", background: "#EAF3FF", borderRadius: "6px" }}>
                <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#0F5FC2" }}>Step 2</span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Start from a proven core</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Where one of our products already fits, we begin there rather than rebuilding what works.</p>
              </div>
              <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "12px", padding: "28px", background: "#EAF3FF", borderRadius: "6px" }}>
                <span style={{ fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "16px", fontWeight: "600", color: "#0F5FC2" }}>Step 3</span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Fit the edges</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Custom screens, reports and automation make the system match your business, not the other way round.</p>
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

export default SolutionsPage;
