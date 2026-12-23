import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { colors, levels, roomInfo } from './rooms';
import TourControls from './TourControls';
import './hotel.css';

const HotelCanvas = lazy(() => import('./HotelCanvas'));
const title = 'Hotel Management System, as it really looks.';
const fallback = <p className="ht-fallback">The 3D tour needs WebGL 2. Explore reception and rooms using the controls below.</p>;

class Boundary extends React.Component {
  componentDidCatch() { this.props.onFailure(); }
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? fallback : this.props.children; }
}

function Card({ name, icon, value, label, children }) {
  return <article className="ht-card">
    <h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon}/></svg>{name}</h3>
    <small>{label}</small><strong>{value}</strong>
    {children}
  </article>;
}
function Dashboard() {
  return <>
    <Card name="Reservations" label="Total bookings" value="128" icon="M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4 M9 15l2 2 4-4">
      <div>Today’s check-ins <b>24</b></div><div>Today’s check-outs <b>18</b></div>
      <span className="ht-ok">✓ &nbsp;Booking confirmed</span>
    </Card>
    <Card name="Room management" label="Total rooms" value="80" icon="M3 20V5 M3 16h18v4 M3 12h7V8H6v4 M10 16V8h8q3 0 3 3v5">
      <span className="ht-bar"/>
      {['Available','Occupied','Reserved'].map((key,i) => <div key={key}><i style={{background:colors[key]}}/>{key}<b>{[32,42,6][i]}</b></div>)}
    </Card>
    <Card name="Revenue" label="Today’s revenue" value={<span className="ht-count">₹85,400</span>} icon="M3 4v16h18 M6 15l5-6 4 3 6-8 M16 4h5v5">
      <svg className="ht-trend" viewBox="0 0 180 32" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 29L18 21 34 24 49 14 65 17 82 8 103 14 124 9 141 13 164 4 180 2V32H0" fill="#eaf4ff"/>
        <path d="M0 29L18 21 34 24 49 14 65 17 82 8 103 14 124 9 141 13 164 4 180 2" fill="none" stroke="#1778e7" strokeWidth="2"/>
      </svg>
      <div>Monthly revenue<b>₹12,45,000</b></div><div>Occupancy rate<b>82%</b></div>
    </Card>
  </>;
}

export default function HotelShowcase() {
  const root = useRef(), stage = useRef(), progress = useRef(0);
  const [near, setNear] = useState(false), [active, setActive] = useState(false);
  const [still, setStill] = useState(true), [paused,setPaused] = useState(false);
  const [focus, select] = useState(null), [hover, highlight] = useState(null);
  const [checked, check] = useState(false);
  const item = focus ?? hover;
  const [step,setStep] = useState(0), [mood,setMood] = useState(0);
  const [angle,setAngle]=useState('Entrance');
  const [detail,setDetail] = useState(''), [unsupported,disable] = useState(false);
  const veil=useRef(), transition=useRef(), push=useRef({value:0}), keys=useRef(new Set());
  // after: what to select once back outside (Reception, or nothing for Overview).
  const changeScene = (inside, after = null) => {
    transition.current?.kill();
    const swap=()=>{
      setStep(inside?1:0);
      if(!inside) select(after);
      push.current.value=0;
    };
    if(still) { gsap.set(veil.current,{opacity:0}); swap(); return; }
    const tl=transition.current=gsap.timeline();
    if(inside) tl.to(push.current,{value:1,duration:1.42,ease:'power2.inOut'});
    tl.to(veil.current,{opacity:1,duration:.4,ease:'power2.in'},inside?1.04:0)
      .call(swap).to(veil.current,{opacity:0,duration:.65,ease:'power2.out'},'+=.12');
  };
  const choose = next => {
    transition.current?.kill();
    gsap.set(veil.current,{opacity:0});
    push.current.value=0;
    highlight(null);
    // Inside the suite, Overview and Reception lead back out to the hotel; a floor opens its room.
    if(step && !next?.level) { changeScene(false, next); return; }
    select(next);
    if(next?.level && !unsupported) changeScene(true);
  };
  const go = next => {
    keys.current.clear(); setDetail(''); setAngle('Entrance');
    if(next===0) changeScene(false);
    else setStep(next);
  };
  useEffect(()=>()=>transition.current?.kill(),[]);
  useEffect(()=>{transition.current?.paused(!active); if(!active) keys.current.clear();},[active]);
  useEffect(()=>{
    if(!step && !focus) return;
    const escape=e=>{
      if(e.key!=='Escape'||!active) return;
      if(detail) setDetail('');
      else if(step) go(step-1);
      else choose(null);
    };
    window.addEventListener('keydown',escape);
    return ()=>window.removeEventListener('keydown',escape);
  },[step,focus,detail,active]);

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setStill(media.matches);
    if(!window.WebGL2RenderingContext) disable(true);
    update();
    media.addEventListener('change', update);
    const preload = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); preload.disconnect(); }
    }, {rootMargin:'350px'});
    const visible = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    preload.observe(stage.current);
    visible.observe(stage.current);
    return () => { preload.disconnect(); visible.disconnect(); media.removeEventListener('change',update); };
  }, []);

  useEffect(() => {
    if (still) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('.ht-char', { yPercent:23, opacity:0, duration:.48, stagger:.012,
        scrollTrigger:{trigger:root.current,start:'top 90%',once:true} });
      gsap.from('.ht-copy',{opacity:0,y:10,duration:.65,scrollTrigger:{trigger:root.current,start:'top 80%',once:true}});
      ScrollTrigger.create({trigger:stage.current,start:'top 83%',end:'top 10%',
        onUpdate: t => { progress.current=t.progress; }});
    }, root);
    return () => ctx.revert();
  }, [still]);

  const entered = useRef(false);
  useEffect(() => {
    if (!active || still || entered.current) return;
    entered.current = true;
    const count = root.current.querySelector('.ht-count');
    const amount = { value:0 };
    const ctx = gsap.context(() => {
      gsap.timeline().from('.ht-card',{opacity:0,y:22,stagger:.18,duration:.65,delay:1.25})
        .to(amount,{value:85400,duration:1,onUpdate:()=>{count.textContent='₹'+Math.round(amount.value).toLocaleString('en-IN');}},'<.3');
    },root);
    return () => { ctx.revert(); count.textContent='₹85,400'; };
  },[active,still]);

  return <section id="screens" className={step?"ht ht-inside":"ht"} ref={root} aria-labelledby="ht-title" data-running={active && !paused && !still}>
    <header><p>On the screen</p>
      <h2 id="ht-title" aria-label={title}>{title.split(' ').map((word,i)=><React.Fragment key={i}><span aria-hidden="true">{[...word].map((ch,j)=><span className="ht-char" key={j}>{ch}</span>)}</span>{' '}</React.Fragment>)}</h2>
      <p className="ht-copy">Room reservations, guest check-ins, billing and housekeeping in one platform. The rooms and figures in this tour are sample data.</p>
    </header>
    <div className="ht-stage">
      <div className="ht-view" ref={stage} onPointerLeave={()=>highlight(null)}>
        {unsupported?fallback:near && <Boundary onFailure={()=>{disable(true);setStep(0)}}><Suspense fallback={null}><HotelCanvas {...{active,still,paused,focus,hover,choose,highlight,progress,fallback,step,mood,keys,push,setDetail,disable,setStep,angle}} /></Suspense></Boundary>}
        <div className="ht-veil" ref={veil}/>
        {!!step && <TourControls {...{step,go,mood,setMood,angle,setAngle,focus,detail,setDetail,keys,paused,setPaused,still}}/>}
        {!step && item && <aside className="ht-info" aria-live="polite" data-hover={!focus}>
          {focus && <button aria-label="Close details" onClick={()=>choose(null)}>×</button>}
          {item.level === 0 ? <><b>Reception · Guest check-in</b>
            <span>Room 204 · Deluxe · 2 guests</span>
            {focus && <button className="ht-check" onClick={()=>check(!checked)}>{checked?'✓ Checked in · Undo':'Confirm sample check-in'}</button>}</> :
            <><b>Room {item.number} · {item.type}</b>
            <span><i style={{background:colors[item.status]}}/>{item.status} · ₹{item.price} / night</span>
            {focus && !unsupported && <button className="ht-check" onClick={()=>changeScene(true)}>Explore Room</button>}
            {focus && <button className="ht-check" onClick={()=>choose(roomInfo(item.level,(item.index+1)%10))}>Next room →</button>}</>}
        </aside>}
      </div>
      <Dashboard/>
    </div>
    {!!step && <p className="ht-help">Drag to look around. Use WASD or the on-screen arrows to walk. Click the room number for camera views and amenities. Press Esc to go back.</p>}
    <div className="ht-controls" role="group" aria-label="Explore the hotel">
      <button aria-pressed={!focus} onClick={()=>choose(null)}>Overview</button>
      {levels.map((name,i)=><button key={name} aria-pressed={focus?.level===i} onClick={()=>choose(i?roomInfo(i,3):{level:0})}>{name}</button>)}
      {!still && <button aria-label={paused?'Resume rotation':'Pause rotation'} onClick={()=>setPaused(!paused)}>{paused?'▶':'Ⅱ'}</button>}
    </div>
  </section>;
}
