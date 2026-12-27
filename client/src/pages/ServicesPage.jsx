import React from 'react';
import { Link } from 'react-router-dom';
import Stage3D from '../components/three/Stage3D.jsx';
import AtAGlance from '../components/seo/AtAGlance.jsx';
import FaqSection from '../components/seo/FaqSection.jsx';
import { SERVICES_FAQ } from '../content/services-faq.js';
import { SERVICE_PATH_BY_NAME } from '../content/service-pages.js';
import '../styles/pages/services.css';

// Ported from the IYANEXT design source (Services.dc.html).
// renderVals() computes everything the markup needs; render() is the markup.
class ServicesPage extends React.Component {
  state = {};

  renderVals() {
  const s = this.state || {};
  const turn = s.turn || 0;
  const S = [
  { k: 'web', short: 'Websites', name: 'Website Development', desc: 'Fast, search-friendly websites that turn visitors into enquiries.', b: ['Design and build for mobile first', 'Search-ready structure and fast pages', 'Enquiry forms and WhatsApp wired in'], fit: 'Companies that want their website to actually bring in enquiries.', icon: 'M30 24h160v104H30zM30 46h160M44 60h60v50H44zM118 64h56M118 80h56M118 96h36' },
  { k: 'soft', short: 'Custom software', name: 'Custom Software Development', desc: 'Systems built around the way your business actually works, not the other way round.', b: ['Requirements mapped to your real workflow', 'Web-based systems with role-based access', 'Reports your managers can read at a glance'], fit: 'Businesses that have outgrown spreadsheets and off-the-shelf tools.', icon: 'M30 30h60v36H30zM130 30h60v36h-60zM80 92h60v36H80zM90 48h40M60 66v44h20M160 66v44h-20' },
  { k: 'mobile', short: 'Mobile apps', name: 'Mobile App Development', desc: 'Android and iOS apps your customers and staff will actually open every day.', b: ['Android and iOS from one plan', 'Screens designed for staff on the move', 'App store submission handled for you'], fit: 'Services your customers reach for on their phone.', icon: 'M90 16h40a10 10 0 0 1 10 10v98a10 10 0 0 1-10 10H90a10 10 0 0 1-10-10V26a10 10 0 0 1 10-10zM92 40h36M92 56h36M92 72h24M92 100h36' },
  { k: 'ai', short: 'AI', name: 'AI Development', desc: 'Agents and assistants that draft replies, answer questions and sort work, all from your own data.', b: ['Agents that draft replies and answer routine questions', 'Assistants grounded in your own documents and data', 'Clear limits on what the AI may do alone'], fit: 'Teams that find themselves answering the same questions every day.', icon: 'M50 40l60 35 60-35M50 110l60-35 60 35M110 60a15 15 0 1 0 0.1 0M50 31a9 9 0 1 0 0.1 0M170 31a9 9 0 1 0 0.1 0M50 101a9 9 0 1 0 0.1 0M170 101a9 9 0 1 0 0.1 0' },
  { k: 'docs', short: 'Document extraction', name: 'Document Data Extraction', desc: 'Upload a PDF floor plan or drawing, and the AI outlines every room, then hands back the areas, schedules and quantities, ready to export.', b: ['Rooms and floor areas', 'Door and window schedules', 'Bill of quantities (BOQ)', 'Title blocks and revisions', 'OCR for scanned drawings', 'Excel, JSON and BIM export'], fit: 'Teams still taking areas, schedules and quantities off drawings by hand.', icon: 'M70 16h56l28 28v90H70zM126 16v28h28M86 66h52M86 84h52M86 102h52M86 120h30' },
  { k: 'voice', short: 'Voice AI', name: 'Voice AI Assistants', desc: 'AI agents that answer the phone, hold a natural conversation and see the job through, whether that is a booking, a support call or a follow-up, day or night.', b: ['Incoming and outgoing calls', 'Multiple languages', 'Connects to your CRM', 'Books into your calendar'], fit: 'Businesses that handle bookings, support and follow-ups by phone.', icon: 'M110 20a18 18 0 0 1 18 18v32a18 18 0 0 1-36 0V38a18 18 0 0 1 18-18zM78 66a32 32 0 0 0 64 0M110 98v24M92 122h36M54 56v28M38 62v16M166 56v28M182 62v16' },
  { k: 'plate', short: 'Vehicle entry', name: 'Vehicle Entry Management for Apartment Security', desc: "Replace the paper vehicle register at your apartment gate. Guards see who is entering, record every vehicle and find any past entry by its number.", b: ['Number plate read at the gate', 'Resident list checked', 'Entry time saved'], fit: 'Apartment associations that still keep a paper vehicle register at the gate.', icon: 'M50 52h120v46H50zM66 75h14M90 75h14M114 75h14M138 75h16M30 44V28h18M190 44V28h-18M30 106v16h18M190 106v16h-18' },
  { k: 'resume', short: 'Resume analyser', name: 'Agentic AI Resume Analyser', desc: 'Pick a role and share a resume. The agent reads it, scores the match the way an ATS would, spots the missing skills and plans the fixes that lift the score.', b: ['PDF or pasted text', 'ATS-style match score', 'Missing skills report', 'Suggested rewrites'], fit: 'Anyone who wants a resume checked against a specific role.', icon: 'M70 16h56l28 28v90H70zM126 16v28h28M98 58a9 9 0 1 0 0.1 0M84 96a14 14 0 0 1 28 0M124 84l7 7 13-15M86 112h52M86 124h30' },
  { k: 'auto', short: 'Automation', name: 'Automation Solutions', desc: 'The repetitive jobs handed over to workflows that run on their own.', b: ['Workflows that link billing, stock and messaging', 'Alerts when something needs a person', 'A log of every automated step'], fit: 'Work that is repeated, rule-based and easy to get wrong.', icon: 'M24 62h40v34H24zM90 62h40v34H90zM156 62h40v34h-40zM64 79h26M130 79h26M176 62V36H44v22M39 53l5 5 5-5' },
  { k: 'mkt', short: 'Marketing', name: 'Digital Marketing', desc: 'Search, social and paid campaigns, judged by the leads they bring in.', b: ['Search and answer-engine optimisation', 'Social content and Meta ad campaigns', 'Monthly reporting tied to enquiries'], fit: 'Brands that want more customers to find them online.', icon: 'M30 124h160M42 92h22v32H42zM78 72h22v52H78zM114 50h22v74h-22zM168 26a18 18 0 1 0 0.1 0M168 38a6 6 0 1 0 0.1 0' },
  { k: 'ux', short: 'UI/UX', name: 'UI/UX Design', desc: 'Screens people understand the first time they open them.', b: ['User flows before screens', 'Clickable prototypes to test early', 'A design system your developers can build from'], fit: 'Products that feel harder to use than they should.', icon: 'M30 24h130v100H30zM30 46h130M74 46v78M88 60h58v26H88zM150 96l34 14-14 6-6 14z' },
  { k: 'care', short: 'Support', name: 'Maintenance & Support', desc: 'Updates, fixes and monitoring, long after launch day has passed.', b: ['Updates and security patches', 'Monitoring and backups', 'A named contact for fixes and changes'], fit: 'Systems that have to stay up long after launch day.', icon: 'M30 30h160v90H30zM42 78h34l10-24 16 44 12-28 8 8h56' }
  ];
  const N = S.length;
  const STEP = 360 / N;
  const sel = ((turn % N) + N) % N;
  const pad = (n) => (n < 10 ? '0' : '') + n;
  const go = (i) => {
  let d = (((i - sel) % N) + N) % N;
  if (d > N / 2) d -= N;
  this.setState({ turn: turn + d, n: (s.n || 0) + 1 });
  };
  const o = {};
  S.forEach((v, i) => {
  const on = i === sel;
  o[v.k] = {
  face: 'rotateY(' + (turn * STEP - i * STEP) + 'deg) scale(' + (on ? 1.25 : 0.84) + ')',
  lab: on ? '#62D9F5' : (Math.min((((i - sel) % N) + N) % N, (((sel - i) % N) + N) % N) <= 1 ? '#D6E6FB' : 'transparent'),
  pick: (e) => { if (e && e.preventDefault) e.preventDefault(); go(i); }
  };
  });
  const c = S[sel];
  return {
  glance: S.map((c) => ({ title: c.name, text: c.desc, points: c.b })),
  o: o,
  stage: 'translateZ(-250px) rotateY(' + (-turn * STEP) + 'deg)',
  coreFace: 'rotateY(' + (turn * STEP) + 'deg)',
  pop: (s.n || 0) % 2 ? 'services-popA' : 'services-popB',
  cur: { page: SERVICE_PATH_BY_NAME[c.name] || null, count: 'Service ' + pad(sel + 1) + ' of ' + pad(N), name: c.name, desc: c.desc, b: c.b, wide: c.b.length > 4, fit: c.fit, icon: c.icon },
  pills: S.map((v, i) => ({ name: v.short, on: i === sel, bg: i === sel ? '#62D9F5' : 'transparent', fg: i === sel ? '#012552' : '#FFFFFF', bd: i === sel ? '#62D9F5' : 'rgba(214,230,251,0.5)', pick: () => go(i) })),
  prev: () => go(sel - 1),
  next: () => go(sel + 1)
  };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
      <div style={{ fontFamily: "Inter, system-ui, sans-serif", color: "#0B2545", background: "#FFFFFF", overflowX: "clip" }}>
        {' '}
        <section style={{ backgroundColor: "#011B3D", backgroundImage: "radial-gradient(rgba(98,217,245,0.5) 1px, transparent 1.5px), radial-gradient(rgba(214,230,251,0.35) 1px, transparent 1.5px), radial-gradient(ellipse at 38% 58%, rgba(22,119,232,0.38), rgba(1,27,61,0) 60%)", backgroundSize: "120px 120px, 76px 76px, 100% 100%", backgroundPosition: "0 0, 38px 52px, 0 0", color: "#FFFFFF", overflow: "hidden" }}>
          <div style={{ maxWidth: "var(--page)", margin: "0 auto", boxSizing: "border-box", padding: "80px clamp(20px, 4vw, 40px) 88px", display: "flex", flexDirection: "column", gap: "32px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "20px 64px" }}>
              <div style={{ flex: "2 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
                <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Our services</p>
                <h1 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(44px, 7vw, 104px)", lineHeight: "0.94", letterSpacing: "-0.03em" }}>From first design to support after launch.</h1>
              </div>
              <p style={{ flex: "1 1 320px", margin: "0", fontSize: "20px", lineHeight: "1.6", color: "#D6E6FB" }}>Twelve services, one team. Pick any of them to see what's included and who it suits best.</p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 48px" }}>
              <Stage3D scene="universe" sceneProps={{ selected: v.pills.findIndex((p) => p.on), onSelect: (i) => v.pills[i].pick(), }} style={{ position: "relative", flex: "1.35 1 520px", minWidth: "0", height: "520px", perspective: "1500px" }}
              >
                <div className="cam" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d" }}>
                  <div style={{ position: "absolute", left: "50%", top: "38%", width: "0", height: "0", transformStyle: "preserve-3d", transform: "rotateX(-24deg)" }}>
                    <div style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0", transformStyle: "preserve-3d", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.stage }}>
                      <span aria-hidden="true" style={{ position: "absolute", left: "-250px", top: "-250px", width: "500px", height: "500px", boxSizing: "border-box", border: "1.5px dashed rgba(98,217,245,0.45)", borderRadius: "50%", transform: "rotateX(90deg)" }} />
                      {' '}
                      <span aria-hidden="true" style={{ position: "absolute", left: "-56px", top: "-56px", width: "112px", height: "112px", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #D8F6FF, #1677E8 46%, #012552 100%)", boxShadow: "0 0 70px rgba(98,217,245,0.75)", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.coreFace }} />
                      {' '}
                      <div style={{ position: "absolute", left: "-80px", top: "-80px", width: "160px", height: "160px", transformStyle: "preserve-3d", transform: "rotateY(0deg) translateZ(250px)" }}>
                        <span aria-hidden="true" style={{ position: "absolute", left: "80px", top: "80px", width: "250px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.6", animation: "services-dash 0.9s linear infinite" }} />
                        {' '}
                        <a href="#svc" className="ob" onClick={v.o?.web?.pick} aria-label="Website Development" style={{ position: "absolute", inset: "0", display: "block", textDecoration: "none", transformStyle: "preserve-3d", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.o?.web?.face }}>
                          <span aria-hidden="true" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-drift 5s ease-in-out infinite alternate" }}>
                            <span style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-wob 9s ease-in-out infinite alternate" }}>
                              <span style={{ position: "absolute", left: "25px", top: "42px", width: "110px", height: "76px", boxSizing: "border-box", border: "1.5px solid #62D9F5", borderRadius: "6px", background: "rgba(22,119,232,0.25)", transform: "translateZ(-28px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "25px", top: "42px", width: "110px", height: "76px", boxSizing: "border-box", border: "1.5px solid #62D9F5", borderRadius: "6px", background: "rgba(22,119,232,0.4)", transform: "translateZ(0px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "25px", top: "42px", width: "110px", height: "76px", boxSizing: "border-box", border: "1.5px solid #D8F6FF", borderRadius: "6px", background: "linear-gradient(#62D9F5, #62D9F5) 0 0 / 100% 14px no-repeat, linear-gradient(#D8F6FF, #D8F6FF) 10px 26px / 50px 8px no-repeat, linear-gradient(#D8F6FF, #D8F6FF) 10px 42px / 80px 6px no-repeat, linear-gradient(#D8F6FF, #D8F6FF) 10px 54px / 62px 6px no-repeat, #0B4FB8", transform: "translateZ(28px)" }} />
                            </span>
                          </span>
                          {' '}
                          <span style={{ position: "absolute", left: "50%", top: "100%", translate: "-50% 2px", whiteSpace: "nowrap", fontSize: "13px", fontWeight: "600", color: v.o?.web?.lab }}>Websites</span>
                        </a>
                      </div>
                      {' '}
                      <div style={{ position: "absolute", left: "-80px", top: "-80px", width: "160px", height: "160px", transformStyle: "preserve-3d", transform: "rotateY(30deg) translateZ(250px)" }}>
                        <span aria-hidden="true" style={{ position: "absolute", left: "80px", top: "80px", width: "250px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.6", animation: "services-dash 0.9s linear infinite" }} />
                        {' '}
                        <a href="#svc" className="ob" onClick={v.o?.soft?.pick} aria-label="Custom Software Development" style={{ position: "absolute", inset: "0", display: "block", textDecoration: "none", transformStyle: "preserve-3d", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.o?.soft?.face }}>
                          <span aria-hidden="true" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-drift 6s ease-in-out -1s infinite alternate" }}>
                            <span style={{ position: "absolute", left: "44px", top: "44px", width: "72px", height: "72px", transformStyle: "preserve-3d", transform: "rotateX(-24deg)" }}>
                              <span style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-turn 12s linear infinite" }}>
                                <span style={{ position: "absolute", inset: "0", border: "1px solid #D8F6FF", background: "linear-gradient(135deg, #012552, #0F5FC2 38%, #BFEFFF 50%, #1677E8 62%, #012552)", transform: "rotateY(0deg) translateZ(36px)" }} />
                                {' '}
                                <span style={{ position: "absolute", inset: "0", border: "1px solid #D8F6FF", background: "linear-gradient(45deg, #012552, #1677E8 40%, #BFEFFF 52%, #0F5FC2 64%, #012552)", transform: "rotateY(90deg) translateZ(36px)" }} />
                                {' '}
                                <span style={{ position: "absolute", inset: "0", border: "1px solid #D8F6FF", background: "linear-gradient(225deg, #012552, #0F5FC2 38%, #BFEFFF 50%, #1677E8 62%, #012552)", transform: "rotateY(180deg) translateZ(36px)" }} />
                                {' '}
                                <span style={{ position: "absolute", inset: "0", border: "1px solid #D8F6FF", background: "linear-gradient(315deg, #012552, #1677E8 40%, #BFEFFF 52%, #0F5FC2 64%, #012552)", transform: "rotateY(270deg) translateZ(36px)" }} />
                                {' '}
                                <span style={{ position: "absolute", inset: "0", border: "1px solid #D8F6FF", background: "linear-gradient(180deg, #0F5FC2, #BFEFFF 46%, #1677E8 60%, #012552)", transform: "rotateX(90deg) translateZ(36px)" }} />
                                {' '}
                                <span style={{ position: "absolute", inset: "0", border: "1px solid #D8F6FF", background: "#012552", transform: "rotateX(-90deg) translateZ(36px)" }} />
                              </span>
                            </span>
                          </span>
                          {' '}
                          <span style={{ position: "absolute", left: "50%", top: "100%", translate: "-50% 2px", whiteSpace: "nowrap", fontSize: "13px", fontWeight: "600", color: v.o?.soft?.lab }}>Custom software</span>
                        </a>
                      </div>
                      {' '}
                      <div style={{ position: "absolute", left: "-80px", top: "-80px", width: "160px", height: "160px", transformStyle: "preserve-3d", transform: "rotateY(60deg) translateZ(250px)" }}>
                        <span aria-hidden="true" style={{ position: "absolute", left: "80px", top: "80px", width: "250px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.6", animation: "services-dash 0.9s linear infinite" }} />
                        {' '}
                        <a href="#svc" className="ob" onClick={v.o?.mobile?.pick} aria-label="Mobile App Development" style={{ position: "absolute", inset: "0", display: "block", textDecoration: "none", transformStyle: "preserve-3d", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.o?.mobile?.face }}>
                          <span aria-hidden="true" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-drift 5.5s ease-in-out -2s infinite alternate" }}>
                            <span style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-wob 8s ease-in-out -3s infinite alternate" }}>
                              <span style={{ position: "absolute", left: "48px", top: "20px", width: "64px", height: "120px", borderRadius: "12px", background: "#012552", border: "1.5px solid #62D9F5", boxSizing: "border-box", transform: "translateZ(-6px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "48px", top: "20px", width: "64px", height: "120px", borderRadius: "12px", boxSizing: "border-box", border: "4px solid #0B2545", background: "linear-gradient(#62D9F5, #62D9F5) 8px 12px / 28px 7px no-repeat, linear-gradient(#EAF3FF, #EAF3FF) 8px 28px / 40px 14px no-repeat, linear-gradient(#EAF3FF, #EAF3FF) 8px 48px / 40px 14px no-repeat, linear-gradient(#1677E8, #1677E8) 8px 84px / 40px 16px no-repeat, #FFFFFF", transform: "translateZ(6px)" }} />
                            </span>
                          </span>
                          {' '}
                          <span style={{ position: "absolute", left: "50%", top: "100%", translate: "-50% 2px", whiteSpace: "nowrap", fontSize: "13px", fontWeight: "600", color: v.o?.mobile?.lab }}>Mobile apps</span>
                        </a>
                      </div>
                      {' '}
                      <div style={{ position: "absolute", left: "-80px", top: "-80px", width: "160px", height: "160px", transformStyle: "preserve-3d", transform: "rotateY(90deg) translateZ(250px)" }}>
                        <span aria-hidden="true" style={{ position: "absolute", left: "80px", top: "80px", width: "250px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.6", animation: "services-dash 0.9s linear infinite" }} />
                        {' '}
                        <a href="#svc" className="ob" onClick={v.o?.ai?.pick} aria-label="AI Development" style={{ position: "absolute", inset: "0", display: "block", textDecoration: "none", transformStyle: "preserve-3d", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.o?.ai?.face }}>
                          <span aria-hidden="true" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-drift 6.5s ease-in-out -1.5s infinite alternate" }}>
                            <span style={{ position: "absolute", left: "22px", top: "22px", width: "116px", height: "116px", transformStyle: "preserve-3d", transform: "rotateX(72deg)" }}>
                              <span style={{ position: "absolute", inset: "0", boxSizing: "border-box", border: "3px solid #62D9F5", borderRadius: "50%", animation: "services-spinz 7s linear infinite" }}>
                                <span style={{ position: "absolute", left: "-6px", top: "50%", width: "10px", height: "10px", marginTop: "-5px", borderRadius: "50%", background: "#FFFFFF" }} />
                              </span>
                            </span>
                            {' '}
                            <span style={{ position: "absolute", left: "22px", top: "22px", width: "116px", height: "116px", transformStyle: "preserve-3d", transform: "rotateY(66deg) rotateX(24deg)" }}>
                              <span style={{ position: "absolute", inset: "0", boxSizing: "border-box", border: "3px solid #1677E8", borderRadius: "50%", animation: "services-spinz 9s linear infinite reverse" }}>
                                <span style={{ position: "absolute", left: "-6px", top: "50%", width: "10px", height: "10px", marginTop: "-5px", borderRadius: "50%", background: "#FFFFFF" }} />
                              </span>
                            </span>
                            {' '}
                            <span style={{ position: "absolute", left: "22px", top: "22px", width: "116px", height: "116px", transformStyle: "preserve-3d", transform: "rotateY(-58deg) rotateX(30deg)" }}>
                              <span style={{ position: "absolute", inset: "0", boxSizing: "border-box", border: "3px solid #D8F6FF", borderRadius: "50%", animation: "services-spinz 11s linear infinite" }}>
                                <span style={{ position: "absolute", left: "-6px", top: "50%", width: "10px", height: "10px", marginTop: "-5px", borderRadius: "50%", background: "#62D9F5" }} />
                              </span>
                            </span>
                            {' '}
                            <span style={{ position: "absolute", left: "60px", top: "60px", width: "40px", height: "40px", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFFFFF, #62D9F5 50%, #1677E8)", boxShadow: "0 0 24px #62D9F5" }} />
                          </span>
                          {' '}
                          <span style={{ position: "absolute", left: "50%", top: "100%", translate: "-50% 2px", whiteSpace: "nowrap", fontSize: "13px", fontWeight: "600", color: v.o?.ai?.lab }}>AI</span>
                        </a>
                      </div>
                      {' '}
                      <div style={{ position: "absolute", left: "-80px", top: "-80px", width: "160px", height: "160px", transformStyle: "preserve-3d", transform: "rotateY(120deg) translateZ(250px)" }}>
                        <span aria-hidden="true" style={{ position: "absolute", left: "80px", top: "80px", width: "250px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.6", animation: "services-dash 0.9s linear infinite" }} />
                        {' '}
                        <a href="#svc" className="ob" onClick={v.o?.docs?.pick} aria-label="Document Data Extraction" style={{ position: "absolute", inset: "0", display: "block", textDecoration: "none", transformStyle: "preserve-3d", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.o?.docs?.face }}>
                          <span aria-hidden="true" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-drift 6s ease-in-out -1.5s infinite alternate" }}>
                            <span style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-wob 8.5s ease-in-out -2s infinite alternate" }}>
                              <span style={{ position: "absolute", left: "48px", top: "28px", width: "80px", height: "110px", borderRadius: "8px", background: "#012552", border: "1.5px solid #62D9F5", boxSizing: "border-box", transform: "translateZ(-8px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "40px", top: "22px", width: "80px", height: "110px", borderRadius: "8px", boxSizing: "border-box", border: "1.5px solid #62D9F5", background: "linear-gradient(#62D9F5, #62D9F5) 10px 12px / 34px 6px no-repeat, linear-gradient(#9CC4F5, #9CC4F5) 10px 26px / 58px 4px no-repeat, linear-gradient(#9CC4F5, #9CC4F5) 10px 36px / 44px 4px no-repeat, #FFFFFF", transform: "translateZ(8px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "50px", top: "72px", width: "60px", height: "48px", boxSizing: "border-box", border: "2px solid #0F5FC2", background: "linear-gradient(#0F5FC2, #0F5FC2) 26px 0 / 2px 26px no-repeat, linear-gradient(#0F5FC2, #0F5FC2) 0 24px / 40px 2px no-repeat, rgba(98,217,245,0.28)", transform: "translateZ(9px)" }} />
                            </span>
                          </span>
                          {' '}
                          <span style={{ position: "absolute", left: "50%", top: "100%", translate: "-50% 2px", whiteSpace: "nowrap", fontSize: "13px", fontWeight: "600", color: v.o?.docs?.lab }}>Document extraction</span>
                        </a>
                      </div>
                      {' '}
                      <div style={{ position: "absolute", left: "-80px", top: "-80px", width: "160px", height: "160px", transformStyle: "preserve-3d", transform: "rotateY(150deg) translateZ(250px)" }}>
                        <span aria-hidden="true" style={{ position: "absolute", left: "80px", top: "80px", width: "250px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.6", animation: "services-dash 0.9s linear infinite" }} />
                        {' '}
                        <a href="#svc" className="ob" onClick={v.o?.voice?.pick} aria-label="Voice AI Assistants" style={{ position: "absolute", inset: "0", display: "block", textDecoration: "none", transformStyle: "preserve-3d", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.o?.voice?.face }}>
                          <span aria-hidden="true" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-drift 5s ease-in-out -3s infinite alternate" }}>
                            <span style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-wob 7.5s ease-in-out -1s infinite alternate" }}>
                              <span style={{ position: "absolute", left: "16px", top: "36px", width: "24px", height: "44px", background: "linear-gradient(#62D9F5, #62D9F5) 0 12px / 4px 20px no-repeat, linear-gradient(#D8F6FF, #D8F6FF) 10px 0 / 4px 44px no-repeat, linear-gradient(#62D9F5, #62D9F5) 20px 14px / 4px 16px no-repeat", transform: "translateZ(-6px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "120px", top: "36px", width: "24px", height: "44px", background: "linear-gradient(#62D9F5, #62D9F5) 0 12px / 4px 20px no-repeat, linear-gradient(#D8F6FF, #D8F6FF) 10px 0 / 4px 44px no-repeat, linear-gradient(#62D9F5, #62D9F5) 20px 14px / 4px 16px no-repeat", transform: "translateZ(-6px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "62px", top: "20px", width: "36px", height: "68px", borderRadius: "18px", background: "linear-gradient(135deg, #D8F6FF, #62D9F5 45%, #1677E8)", transform: "translateZ(8px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "48px", top: "52px", width: "64px", height: "50px", boxSizing: "border-box", border: "4px solid #D8F6FF", borderTop: "0", borderRadius: "0 0 32px 32px" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "78px", top: "102px", width: "4px", height: "22px", background: "#D8F6FF" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "60px", top: "122px", width: "40px", height: "4px", borderRadius: "2px", background: "#D8F6FF" }} />
                            </span>
                          </span>
                          {' '}
                          <span style={{ position: "absolute", left: "50%", top: "100%", translate: "-50% 2px", whiteSpace: "nowrap", fontSize: "13px", fontWeight: "600", color: v.o?.voice?.lab }}>Voice AI</span>
                        </a>
                      </div>
                      {' '}
                      <div style={{ position: "absolute", left: "-80px", top: "-80px", width: "160px", height: "160px", transformStyle: "preserve-3d", transform: "rotateY(180deg) translateZ(250px)" }}>
                        <span aria-hidden="true" style={{ position: "absolute", left: "80px", top: "80px", width: "250px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.6", animation: "services-dash 0.9s linear infinite" }} />
                        {' '}
                        <a href="#svc" className="ob" onClick={v.o?.plate?.pick} aria-label="Vehicle Entry Management for Apartment Security" style={{ position: "absolute", inset: "0", display: "block", textDecoration: "none", transformStyle: "preserve-3d", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.o?.plate?.face }}>
                          <span aria-hidden="true" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-drift 5s ease-in-out -1.5s infinite alternate" }}>
                            <span style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-wob 8s ease-in-out -3s infinite alternate" }}>
                              <span style={{ position: "absolute", left: "20px", top: "50px", width: "120px", height: "56px", boxSizing: "border-box", border: "2px solid #012552", borderRadius: "8px", background: "linear-gradient(#012552, #012552) 10px 16px / 12px 20px no-repeat, linear-gradient(#012552, #012552) 27px 16px / 12px 20px no-repeat, linear-gradient(#012552, #012552) 44px 16px / 12px 20px no-repeat, linear-gradient(#012552, #012552) 62px 16px / 12px 20px no-repeat, linear-gradient(#012552, #012552) 79px 16px / 12px 20px no-repeat, linear-gradient(#012552, #012552) 96px 16px / 12px 20px no-repeat, #FFFFFF", transform: "translateZ(8px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "8px", top: "38px", width: "144px", height: "80px", boxSizing: "border-box", border: "2px dashed #62D9F5", borderRadius: "12px", transform: "translateZ(24px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "8px", top: "20px", width: "52px", height: "14px", borderRadius: "4px", background: "#62D9F5", transform: "translateZ(24px)" }} />
                            </span>
                          </span>
                          {' '}
                          <span style={{ position: "absolute", left: "50%", top: "100%", translate: "-50% 2px", whiteSpace: "nowrap", fontSize: "13px", fontWeight: "600", color: v.o?.plate?.lab }}>Vehicle entry</span>
                        </a>
                      </div>
                      {' '}
                      <div style={{ position: "absolute", left: "-80px", top: "-80px", width: "160px", height: "160px", transformStyle: "preserve-3d", transform: "rotateY(210deg) translateZ(250px)" }}>
                        <span aria-hidden="true" style={{ position: "absolute", left: "80px", top: "80px", width: "250px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.6", animation: "services-dash 0.9s linear infinite" }} />
                        {' '}
                        <a href="#svc" className="ob" onClick={v.o?.resume?.pick} aria-label="Agentic AI Resume Analyser" style={{ position: "absolute", inset: "0", display: "block", textDecoration: "none", transformStyle: "preserve-3d", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.o?.resume?.face }}>
                          <span aria-hidden="true" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-drift 5s ease-in-out -2.5s infinite alternate" }}>
                            <span style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-wob 8s ease-in-out -1.5s infinite alternate" }}>
                              <span style={{ position: "absolute", left: "36px", top: "20px", width: "84px", height: "114px", borderRadius: "8px", boxSizing: "border-box", border: "1.5px solid #62D9F5", background: "radial-gradient(circle at 20px 22px, #1677E8 0 9px, transparent 10px), linear-gradient(#62D9F5, #62D9F5) 36px 14px / 34px 5px no-repeat, linear-gradient(#9CC4F5, #9CC4F5) 36px 26px / 24px 4px no-repeat, linear-gradient(#9CC4F5, #9CC4F5) 10px 46px / 62px 4px no-repeat, linear-gradient(#9CC4F5, #9CC4F5) 10px 58px / 50px 4px no-repeat, linear-gradient(#9CC4F5, #9CC4F5) 10px 70px / 58px 4px no-repeat, #FFFFFF", transform: "translateZ(8px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "88px", top: "84px", width: "48px", height: "48px", boxSizing: "border-box", borderRadius: "50%", border: "7px solid #62D9F5", borderLeftColor: "#0B4FB8", background: "#012552", transform: "translateZ(26px)" }} />
                            </span>
                          </span>
                          {' '}
                          <span style={{ position: "absolute", left: "50%", top: "100%", translate: "-50% 2px", whiteSpace: "nowrap", fontSize: "13px", fontWeight: "600", color: v.o?.resume?.lab }}>Resume analyser</span>
                        </a>
                      </div>
                      {' '}
                      <div style={{ position: "absolute", left: "-80px", top: "-80px", width: "160px", height: "160px", transformStyle: "preserve-3d", transform: "rotateY(240deg) translateZ(250px)" }}>
                        <span aria-hidden="true" style={{ position: "absolute", left: "80px", top: "80px", width: "250px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.6", animation: "services-dash 0.9s linear infinite" }} />
                        {' '}
                        <a href="#svc" className="ob" onClick={v.o?.auto?.pick} aria-label="Automation Solutions" style={{ position: "absolute", inset: "0", display: "block", textDecoration: "none", transformStyle: "preserve-3d", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.o?.auto?.face }}>
                          <span aria-hidden="true" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-drift 5s ease-in-out -2.5s infinite alternate" }}>
                            <span style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", transform: "rotateX(48deg) rotateZ(-12deg)" }}>
                              <span style={{ position: "absolute", left: "14px", top: "34px", width: "88px", height: "88px", boxSizing: "border-box", border: "10px dashed #62D9F5", borderRadius: "50%", animation: "services-spinz 10s linear infinite" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "84px", top: "46px", width: "62px", height: "62px", boxSizing: "border-box", border: "8px dashed #1677E8", borderRadius: "50%", transform: "translateZ(14px)", animation: "services-spinz 7s linear infinite reverse" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "46px", top: "66px", width: "24px", height: "24px", borderRadius: "50%", background: "#D8F6FF", transform: "translateZ(10px)" }} />
                            </span>
                          </span>
                          {' '}
                          <span style={{ position: "absolute", left: "50%", top: "100%", translate: "-50% 2px", whiteSpace: "nowrap", fontSize: "13px", fontWeight: "600", color: v.o?.auto?.lab }}>Automation</span>
                        </a>
                      </div>
                      {' '}
                      <div style={{ position: "absolute", left: "-80px", top: "-80px", width: "160px", height: "160px", transformStyle: "preserve-3d", transform: "rotateY(270deg) translateZ(250px)" }}>
                        <span aria-hidden="true" style={{ position: "absolute", left: "80px", top: "80px", width: "250px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.6", animation: "services-dash 0.9s linear infinite" }} />
                        {' '}
                        <a href="#svc" className="ob" onClick={v.o?.mkt?.pick} aria-label="Digital Marketing" style={{ position: "absolute", inset: "0", display: "block", textDecoration: "none", transformStyle: "preserve-3d", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.o?.mkt?.face }}>
                          <span aria-hidden="true" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-drift 6s ease-in-out -0.5s infinite alternate" }}>
                            <span style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-wob 10s ease-in-out -2s infinite alternate" }}>
                              <span style={{ position: "absolute", left: "30px", top: "84px", width: "26px", height: "44px", background: "linear-gradient(90deg, #0B4FB8, #1677E8)", transform: "translateZ(-24px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "66px", top: "60px", width: "26px", height: "68px", background: "linear-gradient(90deg, #1677E8, #62D9F5)", transform: "translateZ(0px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "102px", top: "30px", width: "26px", height: "98px", background: "linear-gradient(90deg, #62D9F5, #D8F6FF)", transform: "translateZ(24px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "20px", top: "128px", width: "120px", height: "3px", background: "#D8F6FF" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "22px", top: "18px", width: "40px", height: "40px", boxSizing: "border-box", border: "4px solid #62D9F5", borderRadius: "50%", background: "radial-gradient(#FFFFFF 0 5px, transparent 6px)", transform: "translateZ(34px)" }} />
                            </span>
                          </span>
                          {' '}
                          <span style={{ position: "absolute", left: "50%", top: "100%", translate: "-50% 2px", whiteSpace: "nowrap", fontSize: "13px", fontWeight: "600", color: v.o?.mkt?.lab }}>Marketing</span>
                        </a>
                      </div>
                      {' '}
                      <div style={{ position: "absolute", left: "-80px", top: "-80px", width: "160px", height: "160px", transformStyle: "preserve-3d", transform: "rotateY(300deg) translateZ(250px)" }}>
                        <span aria-hidden="true" style={{ position: "absolute", left: "80px", top: "80px", width: "250px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.6", animation: "services-dash 0.9s linear infinite" }} />
                        {' '}
                        <a href="#svc" className="ob" onClick={v.o?.ux?.pick} aria-label="UI/UX Design" style={{ position: "absolute", inset: "0", display: "block", textDecoration: "none", transformStyle: "preserve-3d", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.o?.ux?.face }}>
                          <span aria-hidden="true" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-drift 5.5s ease-in-out -3s infinite alternate" }}>
                            <span style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", transform: "rotateX(56deg) rotateZ(-38deg)" }}>
                              <span style={{ position: "absolute", left: "30px", top: "46px", width: "100px", height: "68px", boxSizing: "border-box", border: "1.5px solid #62D9F5", borderRadius: "9px", background: "rgba(22,119,232,0.3)", transform: "translateZ(-26px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "30px", top: "46px", width: "100px", height: "68px", boxSizing: "border-box", border: "1.5px solid #62D9F5", borderRadius: "9px", background: "rgba(22,119,232,0.55)", transform: "translateZ(0px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "30px", top: "46px", width: "100px", height: "68px", boxSizing: "border-box", border: "1.5px solid #FFFFFF", borderRadius: "9px", background: "linear-gradient(#1677E8, #1677E8) 10px 10px / 34px 22px no-repeat, linear-gradient(#C9DBF3, #C9DBF3) 52px 12px / 38px 6px no-repeat, linear-gradient(#C9DBF3, #C9DBF3) 52px 24px / 26px 6px no-repeat, linear-gradient(#62D9F5, #62D9F5) 10px 44px / 80px 12px no-repeat, #FFFFFF", transform: "translateZ(26px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "104px", top: "86px", width: "26px", height: "30px", background: "#012552", clipPath: "polygon(0 0, 100% 62%, 46% 68%, 30% 100%)", transform: "translateZ(46px)" }} />
                            </span>
                          </span>
                          {' '}
                          <span style={{ position: "absolute", left: "50%", top: "100%", translate: "-50% 2px", whiteSpace: "nowrap", fontSize: "13px", fontWeight: "600", color: v.o?.ux?.lab }}>UI/UX</span>
                        </a>
                      </div>
                      {' '}
                      <div style={{ position: "absolute", left: "-80px", top: "-80px", width: "160px", height: "160px", transformStyle: "preserve-3d", transform: "rotateY(330deg) translateZ(250px)" }}>
                        <span aria-hidden="true" style={{ position: "absolute", left: "80px", top: "80px", width: "250px", height: "2px", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg, #62D9F5 0 6px, transparent 6px 16px)", opacity: "0.6", animation: "services-dash 0.9s linear infinite" }} />
                        {' '}
                        <a href="#svc" className="ob" onClick={v.o?.care?.pick} aria-label="Maintenance and Support" style={{ position: "absolute", inset: "0", display: "block", textDecoration: "none", transformStyle: "preserve-3d", transition: "transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)", transform: v.o?.care?.face }}>
                          <span aria-hidden="true" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-drift 6s ease-in-out -4s infinite alternate" }}>
                            <span style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", animation: "services-wob 9s ease-in-out -1s infinite alternate" }}>
                              <span style={{ position: "absolute", left: "32px", top: "22px", width: "96px", height: "112px", background: "#1677E8", clipPath: "polygon(50% 0, 100% 16%, 100% 58%, 50% 100%, 0 58%, 0 16%)", transform: "translateZ(-9px)" }} />
                              {' '}
                              <span style={{ position: "absolute", left: "32px", top: "22px", width: "96px", height: "112px", background: "linear-gradient(135deg, #012552, #0F5FC2 40%, #BFEFFF 52%, #1677E8 64%, #012552)", clipPath: "polygon(50% 0, 100% 16%, 100% 58%, 50% 100%, 0 58%, 0 16%)", transform: "translateZ(9px)" }} />
                              {' '}
                              <svg viewBox="0 0 96 40" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: "38px", top: "52px", width: "84px", height: "36px", transform: "translateZ(11px)" }}>
                                <path d="M6 22h18l8-16 12 30 9-20 6 6h22" />
                              </svg>
                            </span>
                          </span>
                          {' '}
                          <span style={{ position: "absolute", left: "50%", top: "100%", translate: "-50% 2px", whiteSpace: "nowrap", fontSize: "13px", fontWeight: "600", color: v.o?.care?.lab }}>Support</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Stage3D>
              <div id="svc" aria-live="polite" style={{ flex: "1 1 400px", minWidth: "0", boxSizing: "border-box", padding: "32px", border: "1px solid rgba(98,217,245,0.5)", borderRadius: "12px", background: "rgba(1,27,61,0.72)", WebkitBackdropFilter: "blur(12px)", backdropFilter: "blur(12px)", display: "flex", flexDirection: "column", gap: "18px", animation: `${v.pop} 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)` }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
                  <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>
                    {v.cur?.count}
                  </span>
                  <svg viewBox="0 0 220 150" width="88" height="60" aria-hidden="true" fill="none" stroke="#D8F6FF" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
                    <path d={v.cur?.icon} />
                  </svg>
                </div>
                <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(28px, 3vw, 40px)", lineHeight: "1.08", letterSpacing: "-0.02em" }}>
                  {v.cur?.name}
                </h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#D6E6FB" }}>
                  {v.cur?.desc}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", paddingTop: "16px", borderTop: "1px solid rgba(98,217,245,0.4)" }}>
                  <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>What you get</span>
                  <ul style={{ margin: "0", paddingLeft: "20px", display: "grid", gridTemplateColumns: v.cur?.wide ? "repeat(auto-fit, minmax(min(100%, 200px), 1fr))" : "1fr", gap: "6px 36px", fontSize: "16px", lineHeight: "1.6" }}>
                    {(v.cur?.b || []).map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Good for</span>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D6E6FB" }}>
                    {v.cur?.fit}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", paddingTop: "4px" }}>
                  <Link style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 24px", background: "#62D9F5", color: "#012552", borderRadius: "4px", fontWeight: "700", fontSize: "16px", textDecoration: "none" }} to="/contact">Discuss this service</Link>
                  {v.cur?.page ? <Link style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 8px", color: "#FFFFFF", fontWeight: "600", fontSize: "16px" }} to={v.cur.page}>Read more about {v.cur.name} →</Link> : null}
                  <span style={{ display: "inline-flex", gap: "12px" }}>
                  <button type="button" onClick={v.prev} aria-label="Previous service" style={{ width: "48px", height: "48px", border: "1.5px solid #FFFFFF", borderRadius: "50%", background: "none", color: "#FFFFFF", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 3L5 8l5 5" />
                    </svg>
                  </button>
                  <button type="button" onClick={v.next} aria-label="Next service" style={{ width: "48px", height: "48px", border: "1.5px solid #FFFFFF", borderRadius: "50%", background: "none", color: "#FFFFFF", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 3l5 5-5 5" />
                    </svg>
                  </button>
                  </span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {(v.pills || []).map((p, $index) => (
                <React.Fragment key={$index}>
                  <button type="button" onClick={p?.pick} aria-pressed={p?.on} style={{ minHeight: "44px", padding: "0 14px", borderRadius: "4px", border: `1.5px solid ${p?.bd}`, background: p?.bg, color: p?.fg, fontFamily: "inherit", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>
                    {p?.name}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        {' '}
        <AtAGlance id="all-services" eyebrow="Services" title="All twelve services at a glance." items={v.glance} />
        {' '}
        <section>
          <div style={{ maxWidth: "var(--page)", margin: "0 auto", boxSizing: "border-box", padding: "96px clamp(20px, 4vw, 40px)", display: "flex", flexDirection: "column", gap: "48px" }}>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "800px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F5FC2" }}>How the twelve connect</p>
              <h2 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "700", fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#003B82" }}>One team across the whole life of a product.</h2>
            </div>
            <div className="rv" style={{ display: "flex", flexWrap: "wrap", gap: "32px 0" }}>
              <div style={{ flex: "1 1 210px", display: "flex", flexDirection: "column", gap: "12px", paddingRight: "24px" }}>
                <span style={{ display: "flex", alignItems: "center" }}>
                  <span style={{ flex: "none", width: "18px", height: "18px", borderRadius: "50%", background: "#003B82" }} />
                  <span style={{ flex: "1", height: "2px", background: "#003B82" }} />
                </span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Design</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>UI/UX Design</p>
              </div>
              <div style={{ flex: "1 1 210px", display: "flex", flexDirection: "column", gap: "12px", paddingRight: "24px" }}>
                <span style={{ display: "flex", alignItems: "center" }}>
                  <span style={{ flex: "none", width: "18px", height: "18px", borderRadius: "50%", background: "#003B82" }} />
                  <span style={{ flex: "1", height: "2px", background: "#003B82" }} />
                </span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Build</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Websites, custom software, mobile apps, AI, document data extraction, voice AI assistants, vehicle entry management and resume analysis</p>
              </div>
              <div style={{ flex: "1 1 210px", display: "flex", flexDirection: "column", gap: "12px", paddingRight: "24px" }}>
                <span style={{ display: "flex", alignItems: "center" }}>
                  <span style={{ flex: "none", width: "18px", height: "18px", borderRadius: "50%", background: "#003B82" }} />
                  <span style={{ flex: "1", height: "2px", background: "#003B82" }} />
                </span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Connect</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Automation Solutions</p>
              </div>
              <div style={{ flex: "1 1 210px", display: "flex", flexDirection: "column", gap: "12px", paddingRight: "24px" }}>
                <span style={{ display: "flex", alignItems: "center" }}>
                  <span style={{ flex: "none", width: "18px", height: "18px", borderRadius: "50%", background: "#003B82" }} />
                  <span style={{ flex: "1", height: "2px", background: "#003B82" }} />
                </span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Grow</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>Digital Marketing</p>
              </div>
              <div style={{ flex: "1 1 210px", display: "flex", flexDirection: "column", gap: "12px", paddingRight: "24px" }}>
                <span style={{ display: "flex", alignItems: "center" }}>
                  <span style={{ flex: "none", width: "18px", height: "18px", borderRadius: "50%", background: "#62D9F5", outline: "2px solid #003B82" }} />
                </span>
                <h3 style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontSize: "24px", fontWeight: "600", color: "#003B82" }}>Keep running</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3D5273" }}>
                  {"Maintenance & Support"}
                </p>
              </div>
            </div>
          </div>
        </section>
        {' '}
        <FaqSection id="faq" eyebrow="FAQ" title="The questions we get asked most." items={SERVICES_FAQ} />
        {' '}
      </div>
      </>
    );
  }
}

export default ServicesPage;
