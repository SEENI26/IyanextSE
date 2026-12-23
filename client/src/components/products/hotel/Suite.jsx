import React,{useLayoutEffect,useMemo,useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

import {surface,pillowGeometry,duvetGeometry,curtainGeometry} from './finishes';
import Contact from './Contact';

const oak='#875738',walnut='#4e2e20',gold='#c19455',white='#fff9ed',sand='#d4bf9f',ink='#152735',teal='#2f6468';
const bed='King bed · Cotton duvet and four pillows',lamp='Bedside lighting · Warm reading lamps',
  lounge='Lounge · Linen sofa and stone table',desk='Work desk · Complimentary Wi-Fi',
  tv='55-inch smart TV',closet='Wardrobe · In-room safe',terrace='Private balcony · Skyline seating',
  doors='Sliding glass door · Explore Balcony to open',art='Wall art · Brushed brass and oak';

function furnish(compact) {
  const batches={};
  let label='';
  const o=new T.Object3D();
  function part(kind,x,y,z,w,h,d,color,ry=0,rz=0,rx=0){
    if(kind==='box' || kind==='soft' || kind==='cylinder') {
      if(color===oak || color===walnut) kind=kind==='soft'?'joinery':'wood';
      else if(color===gold) kind=kind==='cylinder'?'brass':'trim';
      else if(color==='#dfd8ca') kind='marble';
      else if(color==='#b8aca0') kind='rug';
    }
    o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,rz,'YXZ');o.updateMatrix();
    (batches[kind]??=[]).push({matrix:o.matrix.clone(),color:new T.Color(color),label});
  }
  const box=(...a)=>part('box',...a),soft=(...a)=>part('soft',...a),light=(...a)=>part('light',...a);
  const pole=(x,y,z,w,h,c)=>part('cylinder',x,y,z,w,h,w,c);
  const cushion=(...a)=>part('pillow',...a);
  function palm(x,z) {
    pole(x,.23,z,.44,.46,sand);
    pole(x,.467,z,.414,.019,walnut);
    pole(x,.64,z,.035,.48,'#44633a');
    for(let i=0;i<13;i++){
      const a=i*2.4,r=.095+i*.017;
      part('leaf',x+Math.sin(a)*r,.77+.17*Math.cos(i*3),z+Math.cos(a)*r,.17,.87,.068,['#305e3d','#47784a','#799450'][i%3],a,0,.22+1.62*r);
    }
  }

  // Staggered planks, recessed skirting, coffered ceiling and brass reveals.
  for(let i=0;i<32;i++)for(let j=-1;j<4;j++)
    part('wood',-3.31+i*.214,-.047,-2.8+j*2.48+(i%3)*.81,.212,.09,2.472,['#a07957','#aa805a','#9e7853','#b08d66','#ae865f'][(i*3+j+5)%5]);
  box(0,1.65,4.98,6.95,3.4,.14,sand);
  box(0,3.42,.54,7,.18,9,white);
  for(const side of [-1,1]){
    box(side*3.49,1.65,.54,.18,3.42,9,side===1?'#c2ae95':'#b6a589');
    box(side*3.38,.072,.5,.06,.145,9,walnut);
    box(side*3.06,3.23,.5,.82,.19,9,white);
    light(side*2.65,3.3,.5,.035,.04,8.85,'#ffe3ac');
    for(let k=0;k<5;k++) {
      pole(side*2.93,3.119,-3+1.8*k,.15,.04,gold);
      light(side*2.93,3.095,-3+1.8*k,.09,.012,.09,'#fff1c4');
    }
    part('curtain',side*2.88,1.65,-3.56,1.02,3.22,1,'#887c69');
    part('curtain',side*2.63,1.65,-3.74,.97,3.21,.76,'#f5e9d6');
    box(side*2.8,3.26,-3.53,1.22,.07,.14,walnut);
    box(side*2.28,.037,-3.9,2.27,.07,.12,ink);
    box(side*2.28,3.22,-3.9,2.27,.07,.12,ink);
    for(const y of [.24,2.89])pole(side*1.13,y,-3.85,.053,.15,gold);
    box(side*2.25,1.64,-3.92,.065,3.29,.09,ink);
    part('glass',side*2.29,1.64,-3.92,2.21,3.26,.024,'#bce6ef');
    box(side*1.14,1.64,-3.92,.053,3.29,.09,ink);
    box(side*3.36,1.6,-5.41,.18,3.28,3.12,white);
    light(side*3.25,1.7,-4.35,.06,.58,.12,'#ffd798');
  }
  box(0,3.31,-5.47,6.9,.19,3.21,white);
  box(0,-.099,-5.49,6.95,.19,3.2,walnut);
  for(let i=0;i<21;i++)box(0,.004,-4.02-i*.147,6.8,.025,.139,i%2?oak:'#805638');
  part('glass',0,.57,-6.94,6.85,1.16,.04,'#9cdffa');
  box(0,1.15,-6.94,6.88,.044,.062,ink);
  for(const x of [-3.35,-1.7,1.7,3.35])box(x,.56,-6.94,.04,1.15,.06,ink);
  label=terrace;
  for(const side of [-1,1]){
    const x=side*1.84;
    soft(x,.34,-5.12,1,.25,.95,walnut,-side*.35);
    soft(x,.49,-5.12,.95,.17,.94,white,-side*.35);
    soft(x+side*.15,.77,-4.74,1,.72,.18,sand,-side*.35);
    for(const dx of [-.33,.33])for(const dz of [-.3,.3])pole(x+dx,.17,-5.12+dz,.05,.32,ink);
    palm(side*2.89,-6.26);
  }
  pole(1.72,.49,-6.1,.72,.068,white);pole(1.72,.24,-6.1,.16,.48,gold);

  label=bed;
  box(-1.43,.023,1.23,4,.036,3.97,'#b8aca0');
  for(const z of [-.63,3.09])box(-1.43,.044,z,3.95,.008,.037,'#635646');
  for(let j=0;j<30;j++)box(-3.36,1.64,-.86+j*.145,.092,3.26,.131,j%3?walnut:oak);
  soft(-3.23,1,1.26,.22,1.67,4.28,'#917259');
  light(-3.245,1.86,1.26,.055,.025,4.27,'#ffc876');
  for(let k=0;k<9;k++)soft(-3.085,1.02,.04+k*.303,.13,1.36,.296,sand);
  box(-2.11,.088,1.25,2.21,.15,1.99,'#291e1a');
  soft(-2.12,.29,1.25,2.4,.37,2.15,walnut);
  soft(-2.03,.55,1.25,2.23,.31,2.09,white);
  soft(-1.87,.709,1.25,1.83,.111,2.1,white);
  part('duvet',-1.88,.808,1.25,1.88,1,1,white);
  part('duvet',-1.33,.854,1.25,.56,1.09,1.035,teal);

  for(const s of [-1,1]){


    cushion(-2.78,1.145,1.25+s*.505,.37,.71,1.01,white,0,-.32);
    cushion(-2.49,1.115,1.25+s*.48,.32,.61,.955,white,0,-.4);
    cushion(-2.2,1.094,1.25+s*.38,.31,.54,.61,s===1?teal:'#ba8543',0,-.25);
    label=lamp;
    const z=1.25+s*1.55;
    soft(-2.81,.38,z,.65,.62,.72,walnut);
    box(-2.81,.71,z,.68,.044,.75,white);
    box(-2.81,.072,z,.55,.139,.63,walnut);
    box(-2.478,.44,z,.024,.012,.694,gold);
    box(-2.46,.574,z,.018,.024,.18,gold);
    box(-3.087,.926,z,.026,.168,.35,ink);
    for(const dz of [-.095,.095]) {
      box(-3.065,.925,z+dz,.023,.105,.095,gold);
      box(-3.052,.925,z+dz,.006,.022,.054,ink);
    }
    pole(-2.78,.735,z,.26,.032,gold);pole(-2.78,.974,z,.03,.49,gold);
    part('shade',-2.78,1.24,z,.41,.39,.41,'#ffe2ae');
    label=bed;
  }
  label=art;
  for(let j=0;j<3;j++){
    const z=.35+.93*j;
    box(-3.218,2.49,z,.075,1.05,.83,gold);
    box(-3.17,2.49,z,.026,.99,.77,white);
    part('leaf',-3.142,2.54,z,.02,.52,.55,[teal,oak,ink][j]);
    box(-3.116,2.33,z,.028,.13,.72,gold,0,0,.32);
  }
  label=lounge;
  for(const dx of [-.41,.41])for(const dz of [-.88,.88])pole(-2.67+dx,.058,-2.16+dz,.086,.124,gold);
  soft(-2.67,.31,-2.16,1.12,.47,2.2,teal);
  soft(-3.14,.72,-2.16,.27,.89,2.18,teal);
  for(const s of [-1,1]){
    soft(-2.6,.56,-2.16+s*.48,.87,.17,.94,'#497678');
    soft(-2.67,.56,-2.16+s*1.04,1.07,.58,.16,teal);
    cushion(-2.88,.84,-2.16+s*.63,.35,.58,.54,s===1?sand:gold,0,-.35);
  }
  pole(-1.37,.414,-2.1,1.03,.075,white);pole(-1.37,.21,-2.1,.49,.4,gold);
  pole(-1.35,.48,-2.16,.29,.036,walnut);
  pole(-1.35,.552,-2.16,.138,.144,white);
  pole(-1.35,.626,-2.16,.112,.006,walnut);
  palm(-2.93,4.07);
  label=tv;
  box(3.32,1.67,.96,.15,3.31,3.32,'#dfd8ca');
  box(3.19,1.59,.93,.15,1.25,2.17,ink);
  part('screen',3.108,1.59,.93,.017,1.19,2.11,'#112538');
  soft(3.18,.48,.93,.55,.34,2.96,walnut);
  light(3.1,.307,.93,.3,.022,2.83,'#ffcd80');
  label=desk;
  box(2.95,.79,-2.07,.89,.085,2.2,oak);
  for(const dz of [-.98,.98])box(2.95,.39,-2.07+dz,.71,.78,.063,walnut);
  soft(2.2,.46,-2.09,.62,.14,.64,sand);soft(1.92,.72,-2.09,.094,.62,.64,sand);
  pole(2.2,.215,-2.09,.12,.43,ink);
  box(2.91,.86,-2.1,.42,.024,.6,ink);box(3.12,1.02,-2.1,.024,.35,.6,ink);
  pole(2.2,.034,-2.09,.57,.065,ink);
  for(let i=0;i<6;i++) box(2.909,.879,-2.11+i*.045,.24,.006,.025,'#61727c');
  box(3.092,1.05,-2.1,.023,.25,.54,'#407087');
  box(3.35,2.61,-2.15,.15,.33,1.4,white);
  for(let j=0;j<4;j++)box(3.267,2.49+j*.017,-2.15,.024,.012,1.24,ink);
  label=closet;
  for(let j=0;j<4;j++){
    box(2.98,1.61,2.83+j*.581,.79,3.22,.575,walnut);
    for(const y of [.21,3.07])box(2.56,y,2.83+j*.581,.05,.023,.53,gold);
    box(2.568,1.45,2.83+j*.581,.035,.77,.02,gold);
  }
  return batches;
}

function Finish({kind,rows,geo,setDetail,weather,maps}) {
  const ref=useRef(),last=useRef(-1);
  const finish=({wood:'wood',joinery:'wood',soft:'fabric',pillow:'fabric',duvet:'fabric',curtain:'fabric',rug:'fabric',marble:'marble',box:'stone'})[kind];
  const alloy=kind==='brass'||kind==='trim';
  const glow=kind==='light'||kind==='shade';
  function hover(index){
    if(last.current===index)return;
    const mesh=ref.current;
    if(last.current>=0)mesh.setColorAt(last.current,rows[last.current].color);
    if(index>=0)mesh.setColorAt(index,rows[index].color.clone().lerp(new T.Color('#81cfff'),.24));
    mesh.instanceColor.needsUpdate=true;last.current=index;
  }
  useLayoutEffect(()=>{
    const mesh=ref.current;
    rows.forEach(({matrix,color},i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color);});
    mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=true;
    mesh.computeBoundingSphere();
  },[rows]);
  useFrame(()=>{
    if(glow)ref.current.material.color.setScalar(1.3+weather.night.value);
    if(kind==='glass')ref.current.material.opacity=.095+weather.night.value*.065;
  });
  const inspect=e=>{
    e.stopPropagation();
    if(e.delta<5) setDetail(rows[e.instanceId].label);
  };
  return <instancedMesh ref={ref} args={[geo,null,rows.length]} castShadow={!glow&&kind!=='glass'} receiveShadow
    onPointerMove={e=>{e.stopPropagation();hover(rows[e.instanceId].label?e.instanceId:-1)}}
    onPointerOut={()=>hover(-1)} onClick={inspect}>
    {glow?<meshBasicMaterial/>:kind==='glass'?<meshPhysicalMaterial transparent depthWrite={false} roughness={.09} metalness={.09} ior={1.5} thickness={.02} clearcoat={.65}/>:
      <meshStandardMaterial {...maps[finish]} roughness={kind==='screen'?.14:alloy?.32:finish==='fabric'?.93:finish==='wood'?.49:kind==='marble'?.31:.67}
        side={kind==='duvet'||kind==='curtain'?T.DoubleSide:T.FrontSide} metalness={alloy?.83:kind==='screen'?.56:.025}/>}
  </instancedMesh>;
}

export default function Suite({compact,setDetail,weather,pose}) {
  const door=useRef();
  const rows=useMemo(()=>furnish(compact),[compact]);
  const maps=useMemo(()=>Object.fromEntries(['wood','stone','marble','fabric'].map(k=>[k,surface(k,compact?128:256)])),[compact]);
  useLayoutEffect(()=>()=>new Set(Object.values(maps).flatMap(Object.values)).forEach(t=>t.dispose()),[maps]);
  const geo=useMemo(()=>{
    const box=new T.BoxGeometry();
    const edge=new RoundedBoxGeometry(1,1,1,1,.014), pole=new T.CylinderGeometry(.5,.5,1,24);
    return {box,light:box,screen:edge,glass:box,wood:edge,trim:edge,rug:edge,marble:edge,joinery:edge,
      soft:new RoundedBoxGeometry(1,1,1,compact?2:3,.124),brass:pole,cylinder:pole,shade:new T.CylinderGeometry(.39,.5,1,28),
      duvet:duvetGeometry(compact),curtain:curtainGeometry(compact),leaf:new T.SphereGeometry(.5,16,12),pillow:pillowGeometry(compact)};
  },[compact]);
  useLayoutEffect(()=>()=>new Set(Object.values(geo)).forEach(g=>g.dispose()),[geo]);
  useFrame(()=>{door.current.position.x=pose.door*2.28;});
  return <>
    {[-.3,2.8].map(z=><mesh key={z} position={[-3.047,1.27,z]} rotation-y={Math.PI/2}>
      <planeGeometry args={[1.54,1.92]}/>
      <shaderMaterial transparent depthWrite={false} blending={T.AdditiveBlending}
        vertexShader="varying vec2 q; void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
        fragmentShader="varying vec2 q; void main(){float a=exp(-5.*dot(q,q));gl_FragColor=vec4(1.,.57,.22,.26*a);}"/>
    </mesh>)}
    {Object.entries(rows).map(([kind,data])=><Finish maps={maps} key={kind} kind={kind} rows={data} geo={geo[kind]} setDetail={setDetail} weather={weather}/>)}
    <Contact/>
    <group ref={door} position-z={-3.86}>
      <mesh position-y={1.64} onClick={e=>{e.stopPropagation();if(e.delta<5)setDetail(doors)}}>
        <boxGeometry args={[2.22,3.28,.025]}/><meshPhysicalMaterial color="#b2e5ff" roughness={.055} clearcoat={.7} ior={1.5} transmission={compact?0:.55} thickness={.022} transparent opacity={compact?.11:.26} depthWrite={false}/>
      </mesh>
      <mesh position={[-1.07,1.63,0]}><boxGeometry args={[.049,3.26,.07]}/><meshStandardMaterial color={ink}/></mesh>
      {[1.06,1.57].map(y=><mesh key={y} position={[-.99,y,.046]}><boxGeometry args={[.04,.04,.095]}/><meshStandardMaterial color={gold} metalness={.78}/></mesh>)}
      <mesh position={[-.99,1.31,.104]}><boxGeometry args={[.04,.54,.072]}/><meshStandardMaterial color={gold} metalness={.7}/></mesh>
    </group>
  </>;
}
