import React, {useState} from 'react';
import {steps,moods} from './navigation';

export default function TourControls({step,go,angle,setAngle,mood,setMood,focus,detail,setDetail,keys,paused,setPaused,still}) {
  const [expanded,toggle]=useState(false);
  return <>
    <div className="ht-nav" aria-label="Tour stage">
      {steps.map((name,i)=><button key={name} aria-current={i===step?'step':undefined} onClick={()=>go(i)}>{name}</button>)}
    </div>
    <div className="ht-moods">{moods.map((name,i)=><button key={name} aria-pressed={mood===i} onClick={()=>setMood(i)}>{name}</button>)}</div>
    {focus ? <div className="ht-suite">
      <button onClick={()=>toggle(!expanded)} aria-expanded={expanded}>Room {focus.number} &nbsp; {expanded?'−':'+'}</button>
      {expanded && step===1 && <div className="ht-angles">{['Entrance','Bed','Corner'].map(a=><button key={a} aria-pressed={angle===a} onClick={()=>{setAngle(a);toggle(false)}}>{a}</button>)}</div>}
      {expanded && <div><b>{focus.type==='Deluxe'?'Deluxe Suite':focus.type} · ₹{focus.price} / night</b>
        <p>King-size bed · Air conditioning · Smart TV · Free Wi-Fi · Balcony · City view</p></div>}
    </div> : null}
    {detail && <button className="ht-detail" onClick={()=>setDetail('')}>{detail} &nbsp; ×</button>}
    <div className="ht-pad" aria-label="Move through the suite">
      {['w','a','s','d'].map((k,i)=><button key={k} aria-label={['Forward','Left','Backward','Right'][i]}
        onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId); keys.current.add(k);}}
        onLostPointerCapture={()=>keys.current.delete(k)} onPointerCancel={()=>keys.current.delete(k)}
        onKeyDown={e=>{if(e.key===' ')keys.current.add(k)}} onKeyUp={()=>keys.current.delete(k)}>{['↑','←','↓','→'][i]}</button>)}
    </div>
    <div className="ht-tour-actions">
      <button onClick={()=>go(0)}>Back to Hotel</button>
      {step!==1 && <button onClick={()=>go(1)}>Explore Room</button>}
      {step===1 && <button onClick={()=>go(2)}>At the window</button>}
      {step!==3 && <button onClick={()=>go(3)}>Explore Balcony</button>}
      {step!==4 && <button onClick={()=>go(4)}>View City</button>}
      {!still && <button aria-label={paused?'Resume animation':'Pause animation'} onClick={()=>setPaused(!paused)}>{paused?'▶':'Ⅱ'}</button>}
    </div>
  </>;
}
