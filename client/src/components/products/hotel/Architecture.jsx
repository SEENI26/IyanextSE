import React, { useMemo, useLayoutEffect, useRef } from 'react';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {surface} from './finishes';
import { colors, roomInfo } from './rooms';

export const height = 1.38;
export const lobby = 1.85;
const stone='#f7f4ed', metal='#22435a', brass='#d6a366', wood='#9e6440', linen='#fff5df';
const lamp='#ffcc79', plant='#267058';

// All repeated details on a storey share one instance buffer per surface finish.
function plan(level, compact) {
  const batches = {};
  const transform = new T.Object3D();
  let side = 1;
  function part(kind,x,y,z,w,h,d,color,angle=0) {
    if(kind==='matte' && color===wood)kind='wood';
    if(kind==='matte' && color===brass)kind='brass';
    transform.position.set(x*side,y,z*side);
    transform.rotation.y = angle;
    transform.scale.set(w,h,d);
    transform.updateMatrix();
    (batches[kind] ??= []).push([transform.matrix.clone(),new T.Color(color)]);
  }
  const box=(...a)=>part('matte',...a);
  const glow=(...a)=>part('lit',...a);
  const glass=(...a)=>part('glass',...a);
  const slab=(...a)=>part('slab',...a);
  function shrub(x,y,z,size) {
    box(x,y+.08,z,size*.85,.16,size*.85,metal);
    box(x,y+size*.59,z,.065,size,.065,wood);
    for(let j=0;j<(compact?9:17);j++){
      const a=j*2.4,r=size*(.18+.19*Math.cos(a*2));
      part('leaf',x+Math.sin(a)*r,y+size*(1.05+.34*Math.sin(j*8)),z+Math.cos(a)*r,size*.47,size*.42,size*.34,['#254831','#506b33','#829456'][j%3]);
    }
    if(!compact) for(let i=0;i<7;i++)
      part('leaf',x+Math.cos(i*5)*size*.32,y+size*(.56+i*.044),z+Math.sin(i*5)*size*.32,size*.51,size*.76,size*.5,['#47855b','#175f50','#78a066'][i%3]);
  }
  if(level===0) {
    slab(0,-.24,0,11.65,.26,6.8,'#9ab1c2');
    slab(0,-.08,0,11.55,.16,6.7,stone);
    box(0,.84,0,9.6,1.68,.16,wood);
    for(side of [1,-1]) {
      for(let i=0;i<3;i++) box(0,.045*i,3.1-i*.25,4.1,.05,.5,stone);
      for(let i=-4;i<=4;i++) {
        box(i*1.12,.92,.13,.055,1.84,.12,brass);
        if(!compact) for(let j=1;j<6;j++) box(i*1.12+j*.18,.92,.11,.042,1.84,.1,'#683e2b');
      }
      box(0,.48,1.38,3.4,.79,.6,wood);
      box(0,.88,1.38,3.57,.09,.68,linen);
      glow(0,.17,1.69,3.35,.045,.025,lamp);
      for(const x of [-.81,.81]) {
        box(x,1,1.36,.05,.23,.05,metal);
        box(x,1.17,1.36,.49,.31,.064,'#12293b');
        box(x,1.17,1.398,.44,.26,.01,'#639fca');
        box(x,.95,1.59,.44,.028,.14,metal);
      }
      for(const s of [-1,1]) {
        box(s*4.94,.92,0,.16,1.84,4.4,metal);
        box(s*3.5,.24,1.01,1.6,.38,.74,'#326687');
        box(s*3.5,.52,.74,1.6,.36,.22,'#326687');
        box(s*3.5,.28,1.89,1,.095,.49,brass);
        box(s*3.5,.14,1.89,.48,.28,.22,metal);
        for(const x of [2.16,4.88]) box(x*s,.93,2.23,.15,1.86,.17,brass);
        glass(3.52*s,.93,2.21,2.52,1.76,.026,'#b5e8ff');
        shrub(4.89*s,0,2.83,.77);
        shrub(2.51*s,0,2.86,.44);
      }
      for(let i=-2;i<=2;i++){
        box(i*.57,1.68,.83,.014,.34,.014,brass);
        part('bulb',i*.57,1.49,.83,.145,.19,.145,lamp);
      }
      box(0,1.71,2.68,4.57,.14,1.18,metal);
      glow(0,1.665,3.28,4.54,.028,.025,lamp);
      for(let k=-6;k<=6;k++)box(k*.347,1.81,2.71,.024,.064,1.03,brass);
      for(let k=-2;k<=2;k++)box(k*.41,1.26,.15,.34,.29,.031,brass);
    }
  } else {
    slab(0,.01,0,10.54,.145,5.3,stone);
    slab(0,-.087,0,10.31,.064,5.08,metal);
    if(level===5) {
      slab(0,.12,0,10,.12,4.9,wood);
      box(-1.65,.205,0,5.65,.1,3.6,linen);
      part('water',-1.65,.267,0,5.38,.05,3.31,'#24bdd0');
      for(const x of [1.62,4.45]) for(const z of [-1.5,1.5]) box(x,.77,z,.08,1.21,.08,metal);
      for(let i=0;i<16;i++) box(1.51+i*.205,1.39,0,.115,.088,3.34,wood);
      for(const z of [-.94,0,.94]) {
        box(3,.34,z,1.9,.22,.65,linen);
        box(3.79,.51,z,.36,.24,.65,linen);
      }
      for(side of [1,-1]){
        glass(0,.42,2.39,9.83,.47,.028,'#89c4db');
        box(0,.66,2.39,9.84,.026,.035,metal);
        for(let x=-4;x<=4;x+=2) shrub(x,.18,2.05,.37);
      }
    } else {
      box(0,.675,0,10,1.21,.11,metal);
      for(side of [1,-1]){
        for(let i=0;i<5;i++) {
          const x=(i-2)*2, room=roomInfo(level,i+(side===1?0:5));
          const warm=room.status!=='Available';
          box(x,.69,.085,1.98,1.2,.05,warm?'#c18a58':'#7d95a9');
          box(x,.45,.17,1.37,.61,.1,wood);
          box(x,.235,.84,1.28,.29,1.46,metal);
          box(x,.39,.84,1.29,.16,1.45,linen);
          box(x,.48,1.28,1.3,.031,.36,warm?'#ca8645':'#47789d');
          for(const s of [-1,1]) {
            box(x+s*.31,.51,.42,.5,.096,.32,stone);
            box(x+s*.967,.68,1.26,.066,1.21,2.46,stone);
            if(!compact) {
              box(x+s*.79,.29,.35,.26,.34,.32,wood);
              glow(x+s*.79,.62,.36,.17,.23,.17,lamp);
              for(let k=0;k<3;k++)box(x+s*(.9-.062*k),.68,1.77,.063,1.17,.093+(k%2)*.06,linen);
            }
          }
          glass(x,.69,1.87,1.89,1.19,.028,warm?'#ffce90':'#63bfea');
          box(x,.69,1.89,.04,1.21,.06,metal);
          glow(x,1.225,1.81,1.84,.04,.034,warm?lamp:'#b2eaff');
          glass(x,.32,2.46,1.94,.445,.026,'#73bcd9');
          box(x,.55,2.46,1.98,.035,.043,metal);
          box(x,.34,2.49,.24,.16,.054,metal);
          box(x+.958,.69,2.47,.042,1.23,.067,brass);
          box(x,.114,2.537,1.94,.019,.02,brass);
          box(x,1.265,2.468,1.98,.055,.11,wood);
          if(!compact){
            for(let j=0;j<4;j++)box(x+.62+j*.083,.698,2.32,.034,1.15,.082,wood);
            glow(x-.55,1.197,2.24,.085,.027,.075,lamp);
            if((i+level)%3===0)shrub(x-.66,.065,2.15,.285);
          }
          part('signal',x,.34,2.54,.111,.111,.059,colors[room.status]);
        }
        glass(5,.69,0,.035,1.2,4.76,'#4382a8');
        for(let j=0;j<11;j++)box(5.07,.68,-2.27+j*.454,.18,1.22,.088,j%3?wood:brass);
      }
    }
  }
  return batches;
}

function Batch({kind, rows, resources}) {
  const ref = useRef();
  useLayoutEffect(()=>{
    rows.forEach(([m,c],i)=>{ref.current.setMatrixAt(i,m);ref.current.setColorAt(i,c);});
    ref.current.instanceMatrix.needsUpdate=true;
    ref.current.instanceColor.needsUpdate=true;
    ref.current.computeBoundingSphere();
  },[rows]);
  const {round,sphere,cube,materials}=resources;
  const geo=kind==='slab'?round:['leaf','bulb','signal'].includes(kind)?sphere:cube;
  return <instancedMesh ref={ref} args={[geo,materials[kind],rows.length]} castShadow={['slab','matte','leaf'].includes(kind)} receiveShadow/>;
}

export function resources() {
  const maps=surface("wood",128);
  const matte = new T.MeshStandardMaterial({roughness:.56,metalness:.12});
  const lit = new T.MeshBasicMaterial({toneMapped:false});
  return {
    round:new RoundedBoxGeometry(1,1,1,3,.047), cube:new T.BoxGeometry(),sphere:new T.SphereGeometry(.5,10,8),
    maps,materials:{matte,wood:new T.MeshStandardMaterial({...maps,roughness:.48}),brass:new T.MeshStandardMaterial({roughness:.31,metalness:.72}),slab:new T.MeshPhysicalMaterial({roughness:.35,clearcoat:.25}),leaf:new T.MeshStandardMaterial(),
      glass:new T.MeshPhysicalMaterial({transparent:true,opacity:.31,roughness:.09,metalness:.18,clearcoat:1,depthWrite:false}),
      water:new T.MeshPhysicalMaterial({roughness:.1,clearcoat:1,metalness:.24}),
      lit,bulb:lit,signal:new T.MeshBasicMaterial({toneMapped:false})}
  };
}

export function Storey({level,compact,shared}) {
  const batches=useMemo(()=>plan(level,compact),[level,compact]);
  return <>{Object.entries(batches).map(([kind,rows])=><Batch key={kind} {...{kind,rows}} resources={shared}/>)}</>;
}
