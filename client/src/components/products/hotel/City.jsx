import Traffic from './Traffic';
import {surface} from './finishes';
import React,{useLayoutEffect,useMemo,useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as T from 'three';

// Repeatable city blocks. Near towers use a denser facade and rooftop equipment.
function blocks(compact) {
  let seed=8181;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const rows={towers:[], roofs:[], roads:[], stripes:[],trees:[],posts:[],lights:[],signs:[]};
  const add=(name,x,y,z,w,h,d,color)=>rows[name].push([x,y,z,w,h,d,color]);
  for(let i=-9;i<=9;i++) for(let j=-9;j<=9;j++){
    if(!i&&!j)continue;
    const x=i*52,z=j*52-13,r=Math.hypot(i,j);
    if(r>(compact?7:9.8))continue;
    const nearby=r<4;
    const count=nearby?2:1;
    for(let a=0;a<count;a++)for(let b=0;b<count;b++){
      const px=x+(a-.5)*(nearby?19:0), pz=z+(b-.5)*(nearby?19:0);
      const h= (r<2.3?7+rand()*24:12+rand()**2*92)*(Math.abs(px)<30?.6:1);
      const w=(nearby?10:18)+rand()*(nearby?7:16),d=w*(.75+.26*rand());
      const color=['#718aa0','#48637e','#b6b4ac','#7697ac','#8d9ca9','#506577'][Math.floor(rand()*6)];
      add('towers',px,h/2,pz,w,h,d,color);
      if(h>44 && Math.sin(h*5)>.12) {
        const crown=h*.145;
        add('towers',px,h+crown/2,pz,w*.74,crown,d*.78,color);
        add('roofs',px,h+crown+.25,pz,w*.76,.5,d*.8,'#98a6a9');
        if(h>75)add('posts',px,h+crown+4,pz,.24,8,.24,'#a6b1c1');
      }
      if(r<3.6 && !compact) {
        for(let k=0;k<2+Math.floor(h%3);k++){
          const dx=px-w*.31+k*w*.19;
          add('roofs',dx,h+.78,pz+d*.31,1.43,1.12,1.86,'#627381');
          add('posts',dx,h+1.35,pz+d*.31,1.08,.075,1.42,'#2a3944');
        }
        if(color==='#b6b4ac' || color==='#8d9ca9'){
          for(let k=3;k<h;k+=3.25){
            add('roofs',px,k,pz+d*.5+.4,w*.88,.19,1.12,'#d7d5c9');
            add('posts',px,k+1,pz+d*.5+.95,w*.88,.085,.1,'#3b5162');
          }
        } else for(let k=0;k<5;k++)add('posts',px-w*.47+k*w*.235,h/2,pz+d*.5+.07,.14,h,.18,'#768797');
      }
      if(r<6) {
        add('roofs',px,h+.14,pz,w+.24,.28,d+.24,'#9faab0');
        add('roofs',px,h+1,pz,w*.48,2,d*.5,'#81929b');
        if(rand()>.54) add('roofs',px,h+4,pz,.18,6,.18,'#82939f');
        if(rand()>.59) add('signs',px,h-1.1,pz+d*.5+.08,w*.74,.46,.14,rand()>.5?'#98eaff':'#ffb070');
      }
    }
    if(nearby) {
      add('roads',x,.1,z,39,.24,39,'#a5a6a2');
      for(const dir of [-1,1]) {
        add('roofs',x+dir*19.46,.22,z,.22,.17,38.8,'#c5c4b9');
        add('roofs',x,.22,z+dir*19.46,38.8,.17,.22,'#c5c4b9');
        if(!compact)for(let k=0;k<10;k++){
          add('stripes',x+20.5+k*1.15,.045,z+17*dir,.57,.02,2.95,'#eae9e0');
          add('stripes',x+17*dir,.045,z+20.5+k*1.15,2.95,.02,.57,'#eae9e0');
        }
        add('posts',x+dir*18.1,2.08,z+dir*18.1,.14,4,.14,'#24303e');
        add('posts',x+dir*18.1,4.1,z+dir*18.1,.5,1.3,.5,'#24303e');
        add('lights',x+dir*18.1,4.1+dir*.37,z+dir*18.1+.26,.31,.29,.065,dir===1?'#ff452f':'#27ee8a');
      }
      for(let k=-16;k<=16;k+=8){
        add('posts',x+k,2,z+18,.24,4,.24,'#534b35');
        const ht=3.9+1.16*Math.sin(k*2+j),scale=1.5+.5*Math.cos(k+i);
        for(let a=0;a<(compact?4:10);a++){
          const t=a*2.4;
          add('trees',x+k+Math.cos(t)*scale*.74,ht+Math.sin(t*3.7)*1.02,z+18+Math.sin(t)*scale*.7,
            scale*1.53,scale*1.65,scale*1.51,['#324d29','#426a38','#4f6e32','#305232','#62783f'][a%5]);
        }
        add('posts',x+19,2.6,z+k,.12,5.2,.12,'#455363');
        add('lights',x+19,5.3,z+k,.6,.3,.55,'#ffd795');
      }
    }
  }
  add('roads',0,-.12,0,1200,.2,1200,'#444d5c');
  for(let j=-4;j<=4;j++){
    for(let k=-42;k<=42;k++){
      add('stripes',j*52+26,.02,k*5,.13,.03,2.2,'#ddd7bf');
      add('stripes',k*5,.02,j*52+13,2.2,.03,.13,'#ddd7bf');
    }
  }
  return rows;
}

const skyVertex=`
varying vec3 ray;
void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const skyFragment=`
uniform vec3 horizon,zenith,sunTint,sunDir;
uniform float clockTime,night;
varying vec3 ray;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.54);}
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
void main(){
 vec3 d=normalize(ray);
 float h=max(d.y,0.);
 vec3 c=mix(horizon,zenith,smoothstep(0.,.65,pow(h,.68)));
 vec2 p=d.xz/(h+.04)*1.65+clockTime*.008;
 float clouds=noise(p)*.52+noise(2.3*p)*.28+noise(5.1*p)*.14+noise(11.7*p)*.06;
 c=mix(c,sunTint,smoothstep(.49,.76,clouds)*smoothstep(.01,.24,h)*.63*(1.-night));
 float s=max(dot(d,normalize(sunDir)),0.);
 c+=sunTint*(pow(s,27.)*.36+pow(s,500.)*.8+smoothstep(.99975,.99987,s)*3.)*(1.-night);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;

function facade(shader,weather) {
  Object.assign(shader.uniforms,weather);
  const defs='varying vec3 worldP; varying vec3 faceN; varying vec3 dims;\n';
  shader.vertexShader=defs+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    worldP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    faceN=normal;
    dims=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
  `);
  shader.fragmentShader=defs+'uniform float night;uniform vec3 horizon,zenith,sunTint,sunDir;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    if(abs(faceN.y)<.5){
      vec2 pos=vec2(dot(worldP.xz,abs(faceN.zx)),worldP.y);
      float style=fract(dims.y*21.7);
      vec2 tile=pos/vec2(style>.76?2.48:style>.29?1.54:1.09,3.25);
      float atmosphere=smoothstep(125.,430.,distance(worldP,cameraPosition));
      vec2 cell=fract(tile);
      vec2 fw=max(fwidth(tile)*(.61+atmosphere*.65),vec2(.005));
      float windowMask=smoothstep(.03-fw.x,.03+fw.x,cell.x)*smoothstep(.09-fw.y,.09+fw.y,cell.y)
        *(1.-smoothstep((style>.5?.77:.97)-fw.y,(style>.5?.77:.97)+fw.y,cell.y));
      float bevel=smoothstep(.016,.03,abs(cell.x-.047));
      diffuseColor.rgb*=mix(.56,1.,bevel);
      float occupied=fract(sin(dot(floor(tile),vec2(12.73,41.83))+dims.y)*4381.7);
      vec3 refl=reflect(normalize(worldP-cameraPosition),faceN);
      vec3 tint=mix(horizon,zenith,smoothstep(-.12,.4,refl.y));
      float glare=pow(max(dot(refl,normalize(sunDir)),0.),34.);
      vec3 glow=mix(vec3(.52,.79,1.),vec3(1.,.65,.27),step(.34,occupied));
      float shade=.32+.68*smoothstep(-31.,25.,worldP.y);
      float blind=smoothstep(occupied*.69+.19,occupied*.69+.21,cell.y);
      float blockTone=fract(sin(dot(floor(tile/vec2(4.,1.)),vec2(37.,58.)))*317.);
      vec3 pane=mix(vec3(.28,.51,.72),vec3(.89,.75,.53),step(.67,style));
      tint=mix(tint,tint*pane,.52)*shade*(.7+.3*blockTone);
      tint+=vec3(.08,.07,.055)*blind*step(.63,occupied)*(1.-night);
      totalEmissiveRadiance+=windowMask*(tint*(.10+.33*occupied)+glare*sunTint*.85*(1.-night)
          +glow*smoothstep(.96-night*.42,1.01,occupied)*night*1.8);
      diffuseColor.rgb*=mix(.62+style*.56,.12,windowMask)*shade;
      diffuseColor.rgb*=mix(vec3(.68,.75,.89),vec3(1.2,1.03,.9),step(.64,style));
    }
  `);
}

function Block({kind,rows,weather,asphalt}) {
  const ref=useRef();
  const lit=['signs','lights'].includes(kind);
  useLayoutEffect(()=>{
    const obj=new T.Object3D();
    rows.forEach(([x,y,z,w,h,d,color],i)=>{
      obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.updateMatrix();
      ref.current.setMatrixAt(i,obj.matrix);ref.current.setColorAt(i,new T.Color(color));
    });
    ref.current.instanceMatrix.needsUpdate=true;ref.current.instanceColor.needsUpdate=true;
    ref.current.computeBoundingSphere();
  },[rows]);
  useFrame(()=>{
    if(lit)ref.current.material.color.setScalar(.32+weather.night.value*2);
    if(kind==='trees')ref.current.position.x=.14*Math.sin(weather.clockTime.value*.72);
  });
  return <instancedMesh ref={ref} args={[undefined,undefined,rows.length]} castShadow={kind==='towers'} receiveShadow>
    {kind==='trees'?<icosahedronGeometry args={[.5,1]}/>:<boxGeometry/>}
    {lit?<meshBasicMaterial/>:kind==='towers'?<meshStandardMaterial roughness={.39} metalness={.32} onBeforeCompile={shader=>facade(shader,weather)}/>:<meshStandardMaterial {...(kind==="roads"?asphalt:{})}/>}
  </instancedMesh>;
}

export default function City({weather,compact,level}) {
  const asphalt=useMemo(()=>{
    const maps=surface('stone',128);
    Object.values(maps).forEach(map=>map.repeat.set(55,55));
    return maps;
  },[]);
  useLayoutEffect(()=>()=>new Set(Object.values(asphalt)).forEach(t=>t.dispose()),[asphalt]);
  const rows=useMemo(()=>blocks(compact),[compact]);
  return <>
    <mesh><sphereGeometry args={[780,48,24]}/><shaderMaterial uniforms={weather} side={T.BackSide} depthWrite={false} vertexShader={skyVertex} fragmentShader={skyFragment}/></mesh>
    <group position-y={-22-level*4}>
      {Object.entries(rows).map(([kind,data])=><Block asphalt={asphalt} key={kind} kind={kind} rows={data} weather={weather}/>)}
      <Traffic weather={weather} compact={compact}/>
    </group>
  </>;
}
