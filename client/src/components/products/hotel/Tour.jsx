import React,{useLayoutEffect,useMemo,useRef} from 'react';
import {useFrame,useThree} from '@react-three/fiber';
import {gsap} from 'gsap';
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {canWalk,views,compositions} from './navigation';
import City from './City';
import Suite from './Suite';

const palette=[
  ['#cfe8fb','#247ed0','#fff8e5',.72,3.8,1.12,0,.0019,.34],
  ['#ffba82','#605a99','#ffab5c',.68,2.75,1.17,.37,.0032,.17],
  ['#283956','#030b21','#a1c1ff',.21,.38,.84,1,.0035,.52],
];
function climate(){
  return {horizon:{value:new T.Color()},zenith:{value:new T.Color()},sunTint:{value:new T.Color()},
    sunDir:{value:new T.Vector3()},night:{value:0},clockTime:{value:0}};
}

// The guided path first returns to the central aisle, then crosses the door.
function route(pose,step,still,angle) {
  const target=(step===1 && compositions[angle])||views[step], outside=step>=3;
  const tl=gsap.timeline({defaults:{ease:'power2.inOut'}});
  const duration=still?0:1;
  pose.yaw=Math.atan2(Math.sin(pose.yaw),Math.cos(pose.yaw));
  pose.busy=true;pose.vx=pose.vz=0;
  if(Math.abs(pose.x)>.035)tl.to(pose,{x:0,duration:.54*duration});
  if(outside && pose.door<.99) {
    if(pose.z> -3.1)tl.to(pose,{...views[2],duration:1.32*duration});
    tl.to(pose,{door:1,duration:.75*duration});
  }
  if(target.x!==0 && pose.z<-.5)tl.to(pose,{z:1,x:0,yaw:0,duration:duration*1.2});
  tl.to(pose,{...target,duration:duration*(.8+Math.min(.95,Math.abs(target.z-pose.z)*.115))});
  if(!outside && pose.door>0)tl.to(pose,{door:0,duration:.52*duration},'>');
  tl.call(()=>{pose.busy=false;});
  if(still){tl.progress(1);pose.busy=false;}
  return tl;
}

export default function Tour({step,mood,angle,keys,active,still,paused,focus,compact,setDetail,setStep}) {
  const {gl,camera,scene}=useThree();
  const pose=useMemo(()=>({...views[1],z:4.59,fov:55,door:0,vx:0,vz:0,busy:false}),[]);
  const weather=useMemo(climate,[]);
  const ambient=useRef(),windowLight=useRef(),sun=useRef(),room=useRef(),timeline=useRef(),manual=useRef(false);
  const illumination=useMemo(()=>({level:mood}),[]);
  const fog=useMemo(()=>new T.FogExp2(),[]);
  useLayoutEffect(()=>{
    const env=new RoomEnvironment(), pmrem=new T.PMREMGenerator(gl);
    const texture=pmrem.fromScene(env,.04);
    const old=[camera.near,camera.far,camera.fov,scene.environmentIntensity];
    camera.near=.035;camera.far=1100;
    scene.environment=texture.texture;scene.fog=fog;
    pmrem.dispose();env.dispose();
    return ()=>{
      [camera.near,camera.far,camera.fov,scene.environmentIntensity]=old;
      camera.updateProjectionMatrix();scene.environment=null;scene.fog=null;
      texture.dispose();keys.current.clear();gsap.killTweensOf(pose);
    };
  },[]);
  useLayoutEffect(()=>{
    if(manual.current) {manual.current=false;return;}
    timeline.current=route(pose,step,still,angle);
    return ()=>timeline.current?.kill();
  },[step,still,angle]);
  useLayoutEffect(()=>{timeline.current?.paused(!active);},[active,step]);
  useLayoutEffect(()=>{
    if(!active)return;
    const tween=gsap.to(illumination,{level:mood,duration:still?0:1.35,ease:'sine.inOut'});
    return ()=>tween.kill();
  },[mood,still,active]);

  useLayoutEffect(()=>{
    if(!active)return;
    const el=gl.domElement,pointers=new Map();
    el.tabIndex=0;el.setAttribute('aria-label','Room tour. Drag to look, use WASD to walk and arrow keys to turn. Escape goes back.');
    const key=e=>{
      if(e.metaKey||e.ctrlKey||e.altKey||e.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
      const k=e.key.toLowerCase();
      if(!['w','s','a','d','arrowleft','arrowright','arrowup','arrowdown'].includes(k))return;
      if(e.type==='keydown'){keys.current.add(k);e.preventDefault();}else keys.current.delete(k);
    };
    const clear=()=>{keys.current.clear();pointers.clear();};
    function pointerDown(e){
      el.focus({preventScroll:true});
      pointers.set(e.pointerId,[e.clientX,e.clientY]);
    }
    const distance=()=>{const [a,b]=Array.from(pointers.values());return Math.hypot(a[0]-b[0],a[1]-b[1]);};
    const zoom=amount=>{
      if(pose.busy)return;
      gsap.to(pose,{fov:T.MathUtils.clamp(pose.fov+amount,35,90),duration:still?0:.18,overwrite:'auto'});
    };
    function move(e){
      const p=pointers.get(e.pointerId);
      if(!p||pose.busy)return;
      const before=pointers.size===2?distance():0;
      pointers.set(e.pointerId,[e.clientX,e.clientY]);
      if(before)zoom((before-distance())*.21);
      else {
        pose.yaw-=(e.clientX-p[0])*.004;
        pose.pitch=T.MathUtils.clamp(pose.pitch-(e.clientY-p[1])*.004,-1.13,1.14);
      }
    }
    const up=e=>pointers.delete(e.pointerId);
    const wheel=e=>{
      if(!pose.busy && document.activeElement===el && !e.ctrlKey){
        e.preventDefault();zoom(e.deltaY*.044);
      }
    };
    const events=[[window,'keydown',key],[window,'keyup',key],[window,'blur',clear],[el,'wheel',wheel],
      [el,'pointerdown',pointerDown],[window,'pointermove',move],[window,'pointercancel',up],[window,'pointerup',up]];
    for(const [node,event,fn] of events)node.addEventListener(event,fn,{passive:false});
    return ()=>{for(const [node,event,fn] of events)node.removeEventListener(event,fn);clear();el.removeAttribute('tabindex');el.removeAttribute('aria-label');};
  },[active,still]);

  useFrame((_,delta)=>{
    if(!active)return;
    const dt=Math.min(delta,.05),p=pose,held=k=>Number(keys.current.has(k));
    if(!p.busy) {
      p.yaw+=(held('arrowleft')-held('arrowright'))*dt*1.3;
      p.pitch=T.MathUtils.clamp(p.pitch+(held('arrowup')-held('arrowdown'))*dt,-1.13,1.14);
      const fwd=held('w')-held('s'),right=held('d')-held('a');
      const speed=2.22/Math.max(1,Math.hypot(fwd,right));
      const dx=(right*Math.cos(p.yaw)-fwd*Math.sin(p.yaw))*speed;
      const dz=(-right*Math.sin(p.yaw)-fwd*Math.cos(p.yaw))*speed;
      p.vx=T.MathUtils.damp(p.vx,dx,10,dt);p.vz=T.MathUtils.damp(p.vz,dz,10,dt);
      if(canWalk(p.x+p.vx*dt,p.z,p.door))p.x+=p.vx*dt;
      if(canWalk(p.x,p.z+p.vz*dt,p.door))p.z+=p.vz*dt;
      const region=p.z< -6.15?4:p.z< -4?3:p.z< -2.77?2:1;
      if(region!==step){manual.current=true;setStep(region);}
    }
    camera.position.set(p.x,p.y,p.z);camera.rotation.set(p.pitch,p.yaw,0,'YXZ');
    camera.fov=p.fov;camera.updateProjectionMatrix();
    if(!paused&&!still)weather.clockTime.value+=dt;
    const l=illumination.level,i=Math.floor(l),a=palette[i],b=palette[Math.min(2,i+1)];
    const mix=n=>T.MathUtils.lerp(a[n],b[n],l-i);
    for(const [j,k] of ['horizon','zenith','sunTint'].entries())weather[k].value.set(a[j]).lerp(secondary.set(b[j]),l-i);
    weather.sunDir.value.set(.39,mix(8),-1).normalize();
    weather.night.value=mix(6);
    fog.color.copy(weather.horizon.value);fog.density=mix(7);
    sun.current.color.copy(weather.sunTint.value);
    sun.current.position.copy(weather.sunDir.value).multiplyScalar(78);
    sun.current.intensity=mix(4);
    ambient.current.intensity=mix(3);
    const daylight=T.MathUtils.smoothstep(-p.z,0,5);
    scene.environmentIntensity=mix(5)*(.47-.28*daylight)*(1-.83*mix(6));
    windowLight.current.intensity=9-7.9*mix(6);
    room.current.intensity=(3.1+mix(6)*7)*(1-.68*daylight);
  });
  return <>
    <hemisphereLight ref={ambient} color="#dceaff" groundColor="#dbc6b0"/>
    <directionalLight ref={sun} castShadow={!compact} shadow-mapSize={[1536,1536]} shadow-camera-left={-40} shadow-camera-right={40}
      shadow-camera-bottom={-42} shadow-camera-top={42} shadow-camera-far={195} shadow-normalBias={.035} shadow-bias={-.00025}/>
    <pointLight ref={windowLight} position={[0,2.4,-3.72]} color="#fff4da" distance={8}/>
    <pointLight ref={room} position={[0,2.91,.4]} color="#ffd798" distance={8}/>
    <pointLight position={[-2.53,1.35,2.82]} color="#ffbe72" intensity={2.5} distance={3.4}/>
    <pointLight position={[-2.53,1.35,-.3]} color="#ffbe72" intensity={2.5} distance={3.4}/>
    <Suite {...{pose,weather,compact,setDetail}}/>
    <City {...{weather,compact}} level={focus.level}/>
  </>;
}
const secondary=new T.Color();
