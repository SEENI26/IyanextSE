import React from 'react';
import ProductShowcase from '../components/products/ProductShowcase.jsx';
import AtAGlance from '../components/seo/AtAGlance.jsx';
import { PRODUCT_BY_KEY, productPath } from '../content/products.js';
import '../styles/pages/products.css';

// What the showcase adds to each product: category, industry, an icon per feature,
// real screenshots where they exist, and where its buttons lead. Nothing here is
// guessed: a product with no screenshot or live site simply has none listed.
const SHOW = {
  glee: {
    cat: 'School ERP', industry: 'Education', icons: ['userPlus', 'wallet', 'calendarCheck', 'fileText'],
    shot: { src: '/images/gleedesks/gleedesks-website.jpg', aspect: 1600 / 824, bg: '#F7F7FE' },
    phones: ['/images/gleedesks/app-parent.jpg', '/images/gleedesks/app-teacher.jpg', '/images/gleedesks/app-driver.jpg'],
    live: { href: 'https://www.gleedesks.com' }, caseKey: 'glee',
  },
  off: {
    cat: 'Billing software', industry: 'Retail', icons: ['receipt', 'barcode', 'box', 'wifiOff'], caseKey: 'bill',
    shot: { src: '/images/billing/billing-screen.jpg', aspect: 1600 / 914, bg: '#F0F0F0' },
  },
  on: { cat: 'Billing software', industry: 'Retail', icons: ['cloud'], caseKey: 'bill' },
  bout: {
    cat: 'Management software', industry: 'Fashion boutiques', icons: ['bag', 'ruler', 'scissors', 'calendar'],
    shot: { src: '/images/boutique/boutique-pos.jpg', aspect: 1600 / 1000, bg: '#F6F4F3' },
  },
  rest: { cat: 'Ordering system', industry: 'Restaurants', icons: ['utensils', 'globe', 'bell'] },
  hotel: {
    cat: 'Hotel Management Software', industry: 'Hospitality', deploy: 'Online', who: null,
    icons: ['calendarCheck', 'userPlus', 'receipt', 'bed'],
    // No real screenshot yet, so the laptop shows an illustrated sample dashboard.
    screen: 'hotel-dashboard', explore: '#screens',
  },
};

// Ported from the IYANEXT design source (Products.dc.html).
// renderVals() computes everything the markup needs; render() is the markup.
class ProductsPage extends React.Component {
  state = {};

  renderVals() {
  const s = this.state || {};
  const key = s.p || 'glee';
  const F = (n) => '[FEATURE ' + n + ' — FROM YOUR PRODUCT SHEET]';
  const P = {
  glee: { name: 'GleeDesks', tag: '01 · School ERP', acc: '#62D9F5', glow: 'rgba(98,217,245,0.55)', w: '470px', sum: 'A school ERP that keeps admissions, fees, attendance and parent updates in one system.', f: ['Admissions and student records', 'Fee collection', 'Daily attendance', 'Report cards and parent updates'], platform: 'Apps for administrators, teachers, parents and drivers', who: 'Private schools', works: '[ONLINE / OFFLINE]' },
  off: { name: 'Offline Billing Software', tag: '02 · Windows desktop', acc: '#003B82', glow: 'rgba(0,59,130,0.35)', w: '470px', sum: 'Billing software installed on a Windows desktop. It keeps working without an internet connection.', f: ['GST-ready invoices', 'Barcode scanning at the counter', 'Stock tracking', 'Works without an internet connection'], platform: 'Windows desktop', who: 'Shops that bill at the counter', works: 'Offline' },
  on: { name: 'Online Billing Software', tag: '03 · Cloud', acc: '#1677E8', glow: 'rgba(22,119,232,0.42)', w: '470px', sum: 'Billing software that runs in the cloud. You open it online.', f: ['Runs in the cloud and opens online'], platform: 'Cloud', who: 'Shops that bill at the counter', works: 'Online' },
  bout: { name: 'Boutique Management Software', tag: '04 · Boutiques', acc: '#4B5FD9', glow: 'rgba(75,95,217,0.4)', w: '430px', sum: 'Keeps every customer\u2019s order, measurements and delivery date on record.', f: ['Orders for each customer', 'Saved measurements', 'Stitching status, from cutting to ready', 'Delivery dates'], platform: '[PLATFORM]', who: 'Boutiques', works: '[ONLINE / OFFLINE]' },
  rest: { name: 'Restaurant Ordering System', tag: '05 · Restaurants', acc: '#0E8FA8', glow: 'rgba(14,143,168,0.4)', w: '200px', sum: 'Takes table and online orders on one screen and sends each one straight to the kitchen.', f: ['Table orders', 'Online orders on the same screen', 'Orders sent straight to the kitchen board'], platform: '[PLATFORM]', who: 'Restaurants', works: '[ONLINE / OFFLINE]' },
  hotel: { name: 'Hotel Management System', tag: '06 · Hotels', acc: '#2F6FD0', glow: 'rgba(47,111,208,0.4)', w: '470px', sum: 'Manage hotel operations in one platform, from room reservations and guest check-ins to billing, housekeeping and daily business management.', f: ['Room reservations', 'Guest check-ins', 'Billing', 'Housekeeping'], platform: 'Web Application', who: 'Hotels', works: '[ONLINE / OFFLINE]' }
  };
  const keys = Object.keys(P);
  const pick = (k) => () => {
  this.setState({ p: k, n: (s.n || 0) + 1 });
  };
  const is = {};
  keys.forEach((k) => { is[k] = key === k; });
  const c = P[key];
  const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  return {
  glance: keys.map((k) => ({ href: productPath(PRODUCT_BY_KEY[k]), ...P[k] })).map((c) => ({ href: c.href, title: c.name, meta: [c.who, c.platform].filter((x) => x && !x.startsWith('[')).join(' · '), text: c.sum, points: c.f || [] })),
  is: is,
  show: { k: key, ...c, ...SHOW[key], page: productPath(PRODUCT_BY_KEY[key]) },
  cur: { name: c.name, tag: c.tag, acc: c.acc, glow: c.glow, w: c.w, sum: c.sum, platform: c.platform, who: c.who, works: c.works, f0: (c.f && c.f[0]) || F(1), f1: (c.f && c.f[1]) || F(2), f2: (c.f && c.f[2]) || F(3), f3: (c.f && c.f[3]) || F(4) },
  tags: keys.map((k) => ({ name: P[k].name, acc: P[k].acc, on: key === k, bg: key === k ? '#003B82' : '#FFFFFF', fg: key === k ? '#FFFFFF' : '#003B82', bd: key === k ? '#003B82' : '#B9D0EE', pick: pick(k) })),
  goOff: () => { pick('off')(); const el = document.getElementById('lab'); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); },
  goOn: () => { pick('on')(); const el = document.getElementById('lab'); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); }
  };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
      <div style={{ fontFamily: "Inter, system-ui, sans-serif", color: "#0B2545", background: "#FFFFFF", overflowX: "clip" }}>
        {' '}
        <section id="lab" style={{ backgroundColor: "#EAF3FF", backgroundImage: "linear-gradient(rgba(0,59,130,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,59,130,0.07) 1px, transparent 1px)", backgroundSize: "32px 32px", overflow: "hidden" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "80px clamp(20px, 4vw, 40px) 88px", display: "flex", flexDirection: "column", gap: "36px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "20px 64px" }}>
              <div style={{ flex: "2 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
                <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>Our products</p>
                <h1 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "clamp(44px, 7vw, 104px)", lineHeight: "0.94", letterSpacing: "-0.03em", color: "#003B82" }}>Software we build and run ourselves.</h1>
              </div>
              <p style={{ flex: "1 1 320px", margin: "0", fontSize: "20px", lineHeight: "1.6", color: "#3D5273" }}>Six products for schools, shops, boutiques, restaurants and hotels. Pick one to see what it does and who it is for.</p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {(v.tags || []).map((t, $index) => (
                <React.Fragment key={$index}>
                  <button type="button" onClick={t?.pick} aria-pressed={t?.on} style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 16px 0 12px", borderRadius: "4px", border: `1.5px solid ${t?.bd}`, background: t?.bg, color: t?.fg, fontFamily: "inherit", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>
                    <span aria-hidden="true" style={{ width: "10px", height: "26px", borderRadius: "2px", background: t?.acc }} />
                    {t?.name}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <ProductShowcase product={v.show}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
                <div style={{ position: "relative", width: "100%", minHeight: "380px", display: "flex", alignItems: "center", justifyContent: "center", perspective: "1500px" }} className="fit-phone">
                  <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", width: "460px", height: "460px", margin: "-230px 0 0 -230px", borderRadius: "50%", background: `radial-gradient(closest-side, ${v.cur?.glow}, rgba(255,255,255,0))`, filter: "blur(18px)" }} />
                  <div style={{ position: "relative", width: v.cur?.w, maxWidth: "100%", transformStyle: "preserve-3d", transform: "rotateY(-14deg) rotateX(4deg)", animation: "products-sway 9s ease-in-out infinite alternate" }}>
                    {v.is?.glee ? (
                      <>
                        <div style={{ boxSizing: "border-box", border: "12px solid #0B2545", borderRadius: "14px 14px 0 0", background: "#FFFFFF", boxShadow: "0 40px 80px rgba(0,59,130,0.25)" }}>
                          <div data-picture-slot="contain" style={{ width: "100%", aspectRatio: "16 / 10", background: "#F4F8FF", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "15px", overflow: "hidden" }}><img src="/images/gleedesks/gleedesks-apps.jpg" alt="The GleeDesks Parent, Teacher and Driver apps side by side" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></div>
                        </div>
                        <div style={{ height: "16px", margin: "0 -7%", borderRadius: "0 0 14px 14px", background: "#1B3A66" }} />
                      </>
                    ) : null}
                    {' '}
                    {v.is?.off ? (
                      <>
                        <div style={{ boxSizing: "border-box", border: "12px solid #0B2545", borderRadius: "12px", background: "#FFFFFF", boxShadow: "0 40px 80px rgba(0,59,130,0.25)" }}>
                          <div data-picture-slot="contain" style={{ width: "100%", aspectRatio: "16 / 9", background: "#F0F0F0", overflow: "hidden" }}><img src="/images/billing/billing-screen.jpg" alt="The Offline Billing Software billing screen, with items, weights, Cash and UPI payment and change" width="1600" height="914" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></div>
                        </div>
                        <div style={{ width: "14%", height: "46px", margin: "0 auto", background: "#0B2545" }} />
                        <div style={{ width: "38%", height: "12px", margin: "0 auto", borderRadius: "6px", background: "#0B2545" }} />
                      </>
                    ) : null}
                    {' '}
                    {v.is?.on ? (
                      <>
                        <div style={{ border: "1px solid #B9D0EE", borderRadius: "12px", background: "#FFFFFF", overflow: "hidden", boxShadow: "0 40px 80px rgba(0,59,130,0.25)" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 16px", background: "#F4F8FF", borderBottom: "1px solid #C9DBF3" }}>
                            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#7FA8E0" }} />
                            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#7FA8E0" }} />
                            <span style={{ flex: "1", marginLeft: "8px", padding: "6px 12px", borderRadius: "4px", background: "#FFFFFF", color: "#3D5273", fontSize: "12px" }}>Cloud · online</span>
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1677E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5 4.25 4.25 0 0 1 17.5 18z" />
                            </svg>
                          </div>
                          {' '}
                          <div data-picture-slot="contain" style={{ width: "100%", aspectRatio: "16 / 10", background: "#F4F8FF", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "15px" }}>Online Billing screenshot</div>
                        </div>
                      </>
                    ) : null}
                    {' '}
                    {v.is?.bout ? (
                      <>
                        <div style={{ boxSizing: "border-box", border: "16px solid #0B2545", borderRadius: "30px", background: "#FFFFFF", boxShadow: "0 40px 80px rgba(0,59,130,0.25)" }}>
                          <div data-picture-slot="contain" style={{ width: "100%", aspectRatio: "4 / 3", background: "#F6F4F3", overflow: "hidden" }}><img src="/images/boutique/boutique-pos.jpg" alt="The Boutique Management Software point of sale, with product photos and a bill showing GST" width="1600" height="1000" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></div>
                        </div>
                      </>
                    ) : null}
                    {' '}
                    {v.is?.rest ? (
                      <>
                        <div style={{ boxSizing: "border-box", border: "9px solid #0B2545", borderRadius: "38px", background: "#FFFFFF", overflow: "hidden", boxShadow: "0 40px 80px rgba(0,59,130,0.25)" }}>
                          <div data-picture-slot="contain" style={{ width: "100%", aspectRatio: "9 / 18", background: "#F4F8FF", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", color: "#3D5273", fontSize: "14px" }}>Restaurant Ordering screenshot</div>
                        </div>
                      </>
                    ) : null}
                    {' '}
                    {v.is?.hotel ? (
                      <>
                        <div style={{ border: "1px solid #B9D0EE", borderRadius: "12px", background: "#FFFFFF", overflow: "hidden", boxShadow: "0 40px 80px rgba(0,59,130,0.25)" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 16px", background: "#F4F8FF", borderBottom: "1px solid #C9DBF3" }}>
                            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#7FA8E0" }} />
                            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#7FA8E0" }} />
                            <span style={{ flex: "1", marginLeft: "8px", padding: "6px 12px", borderRadius: "4px", background: "#FFFFFF", color: "#3D5273", fontSize: "12px" }}>Hotel Management System</span>
                          </div>
                          {' '}
                          <div data-picture-slot="contain" style={{ width: "100%", aspectRatio: "16 / 10", background: "#F4F8FF", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "15px" }}>Hotel Management screenshot</div>
                        </div>
                      </>
                    ) : null}
                  </div>
                </div>
                <div aria-hidden="true" style={{ position: "relative", width: "min(100%, 520px)", height: "70px", marginTop: "6px", perspective: "900px" }}>
                  <div style={{ position: "absolute", inset: "0", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(0,59,130,0.26), rgba(0,59,130,0))" }} />
                  {' '}
                  <div style={{ position: "absolute", left: "50%", top: "50%", width: "420px", height: "420px", margin: "-210px 0 0 -210px", transform: "rotateX(80deg)" }}>
                    <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", border: `3px dashed ${v.cur?.acc}`, borderRadius: "50%", animation: "products-spinz 24s linear infinite" }} />
                  </div>
                </div>
              </div>
            </ProductShowcase>
          </div>
        </section>
        {' '}
        <section id="screens" style={{ scrollMarginTop: "80px" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexDirection: "column", gap: "40px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "800px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>On the screen</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#003B82" }}>
                {v.cur?.name}
                , as it really looks.
              </h2>
            </div>
            {v.is?.glee ? (
              <>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
                  <figure data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", margin: "0", background: "#EAF3FF", border: "1px solid #C9DBF3", borderRadius: "8px", overflow: "hidden" }}><img src="/images/gleedesks/gleedesks-dashboard.jpg" alt="The GleeDesks admin dashboard, with totals for students, teachers, vehicles, attendance and fee arrears, and live bus tracking on a map" width="1200" height="750" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></figure>
                  <figure data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", margin: "0", background: "#EAF3FF", border: "1px solid #C9DBF3", borderRadius: "8px", overflow: "hidden" }}><img src="/images/gleedesks/gleedesks-parent-app.jpg" alt="The GleeDesks Parent App, where a parent asks the school assistant about their child" width="800" height="1000" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></figure>
                  <figure data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", margin: "0", background: "#EAF3FF", border: "1px solid #C9DBF3", borderRadius: "8px", overflow: "hidden" }}><img src="/images/gleedesks/gleedesks-website.jpg" alt="The gleedesks.com home page: One platform to run your entire school, with a phone showing attendance, fees and live bus tracking" width="1600" height="824" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></figure>
                </div>
              </>
            ) : null}
            {v.is?.off ? (
              <>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
                  <figure data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", margin: "0", background: "#F0F0F0", border: "1px solid #C9DBF3", borderRadius: "8px", overflow: "hidden" }}><img src="/images/billing/billing-screen.jpg" alt="The Offline Billing Software billing screen, with items, weights, Cash and UPI payment and change" width="1600" height="914" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></figure>
                  <figure data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", margin: "0", background: "#F0F0F0", border: "1px solid #C9DBF3", borderRadius: "8px", overflow: "hidden" }}><img src="/images/billing/billing-tamil-search.jpg" alt="Searching products in Tamil or English on the billing screen, with matching products listed with price and stock" width="1600" height="914" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></figure>
                  <figure data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", margin: "0", background: "#F0F0F0", border: "1px solid #C9DBF3", borderRadius: "8px", overflow: "hidden" }}><img src="/images/billing/billing-dashboard.jpg" alt="The Offline Billing Software dashboard, with today’s sales, cash, UPI and credit, recent invoices and low stock" width="1600" height="914" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></figure>
                </div>
              </>
            ) : null}
            {v.is?.on ? (
              <>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
                  <div data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", background: "#EAF3FF", border: "1px dashed #7FA8E0", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "14px" }}>Online Billing — screen 1</div>
                  <div data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", background: "#EAF3FF", border: "1px dashed #7FA8E0", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "14px" }}>Online Billing — screen 2</div>
                  <div data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", background: "#EAF3FF", border: "1px dashed #7FA8E0", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "14px" }}>Online Billing — screen 3</div>
                </div>
              </>
            ) : null}
            {v.is?.bout ? (
              <>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
                  <figure data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", margin: "0", background: "#F6F4F3", border: "1px solid #C9DBF3", borderRadius: "8px", overflow: "hidden" }}><img src="/images/boutique/boutique-pos.jpg" alt="The Boutique Management Software point of sale, with product photos and a bill showing GST" width="1600" height="1000" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></figure>
                  <figure data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", margin: "0", background: "#F6F4F3", border: "1px solid #C9DBF3", borderRadius: "8px", overflow: "hidden" }}><img src="/images/boutique/boutique-products.jpg" alt="The Products screen, listing each boutique item with its price, GST, stock and whether it is published to the website" width="1600" height="1000" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></figure>
                  <figure data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", margin: "0", background: "#F6F4F3", border: "1px solid #C9DBF3", borderRadius: "8px", overflow: "hidden" }}><img src="/images/boutique/boutique-catalogue.jpg" alt="The public catalogue customers see, with each item’s price and an Enquire on WhatsApp button" width="1600" height="1000" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></figure>
                </div>
              </>
            ) : null}
            {v.is?.rest ? (
              <>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
                  <div data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", background: "#EAF3FF", border: "1px dashed #7FA8E0", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "14px" }}>Restaurant Ordering — screen 1</div>
                  <div data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", background: "#EAF3FF", border: "1px dashed #7FA8E0", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "14px" }}>Restaurant Ordering — screen 2</div>
                  <div data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", background: "#EAF3FF", border: "1px dashed #7FA8E0", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "14px" }}>Restaurant Ordering — screen 3</div>
                </div>
              </>
            ) : null}
            {v.is?.hotel ? (
              <>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
                  <div data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", background: "#EAF3FF", border: "1px dashed #7FA8E0", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "14px" }}>Hotel Management — screen 1</div>
                  <div data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", background: "#EAF3FF", border: "1px dashed #7FA8E0", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "14px" }}>Hotel Management — screen 2</div>
                  <div data-picture-slot="contain" style={{ flex: "1 1 300px", aspectRatio: "16 / 10", background: "#EAF3FF", border: "1px dashed #7FA8E0", display: "flex", alignItems: "center", justifyContent: "center", color: "#3D5273", fontSize: "14px" }}>Hotel Management — screen 3</div>
                </div>
              </>
            ) : null}
          </div>
        </section>
        {' '}
        <AtAGlance id="all-products" eyebrow="Products" title="All six products at a glance." items={v.glance} />
        {' '}
        <section style={{ background: "#012552", color: "#FFFFFF" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexDirection: "column", gap: "48px" }}>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "800px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Billing, two ways</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>Two separate products: one installed on your desktop, one in the cloud.</h2>
            </div>
            <div className="rv" style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
              <div style={{ flex: "1 1 380px", minWidth: "0", boxSizing: "border-box", padding: "32px", border: "1px solid rgba(98,217,245,0.5)", borderTop: "6px solid #D8F6FF", borderRadius: "10px", background: "rgba(1,27,61,0.7)", display: "flex", flexDirection: "column", gap: "16px" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Windows desktop</span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "32px", fontWeight: "600", lineHeight: "1.1" }}>Offline Billing Software</h3>
                <ul style={{ margin: "0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "18px", lineHeight: "1.6", color: "#D6E6FB" }}>
                  <li>Installed on a Windows desktop</li>
                  <li>Works without an internet connection</li>
                  <li>[WHAT ELSE SETS IT APART]</li>
                </ul>
                <button type="button" onClick={v.goOff} style={{ alignSelf: "flex-start", minHeight: "48px", padding: "0 22px", border: "1.5px solid #FFFFFF", borderRadius: "4px", background: "none", color: "#FFFFFF", fontFamily: "inherit", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>View this product</button>
              </div>
              <div style={{ flex: "1 1 380px", minWidth: "0", boxSizing: "border-box", padding: "32px", border: "1px solid rgba(98,217,245,0.5)", borderTop: "6px solid #1677E8", borderRadius: "10px", background: "rgba(1,27,61,0.7)", display: "flex", flexDirection: "column", gap: "16px" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Cloud</span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "32px", fontWeight: "600", lineHeight: "1.1" }}>Online Billing Software</h3>
                <ul style={{ margin: "0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "18px", lineHeight: "1.6", color: "#D6E6FB" }}>
                  <li>Runs in the cloud</li>
                  <li>Reached online</li>
                  <li>[WHAT ELSE SETS IT APART]</li>
                </ul>
                <button type="button" onClick={v.goOn} style={{ alignSelf: "flex-start", minHeight: "48px", padding: "0 22px", border: "1.5px solid #FFFFFF", borderRadius: "4px", background: "none", color: "#FFFFFF", fontFamily: "inherit", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>View this product</button>
              </div>
            </div>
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

export default ProductsPage;
