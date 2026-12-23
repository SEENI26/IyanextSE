import React,{useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {Canvas,useFrame,useThree} from '@react-three/fiber';
import {PerspectiveCamera} from '@react-three/drei/core/PerspectiveCamera.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import * as T from 'three';
import {Storey,height,lobby,resources} from './Architecture';
import Tour from './Tour';
import {roomInfo} from './rooms';

const base = n => n===0?0:lobby+(n-1)*height;
const clamp = t => T.MathUtils.clamp(t,0,1);
const curve = t => 1-(1-clamp(t))**3;
const levels=[0,1,2,3,4,5];

function Interior({still,paused,focus,hover,highlight,choose,progress,compact,active,push}) {
  const {gl,scene,size,invalidate}=useThree();
  const shared=useMemo(resources,[]);
  const hotel=useRef(), floors=useRef([]), wire=useRef(), key=useRef(), dust=useRef(), rim=useRef();
  const motion=useRef({time:0,age:0,angle:-.48,target:3.6,zoom:1,pan:0,tour:0,tilt:.31});
  const points=useMemo(()=>Float32Array.from({length:compact?66:240},(_,i)=>Math.sin(i*124.73+i*i)*[7,4,4][i%3]),[compact]);
  const edges=useMemo(()=>new T.EdgesGeometry(shared.cube),[shared]);
  useLayoutEffect(()=>{
    const env=new RoomEnvironment(), generator=new T.PMREMGenerator(gl);
    const map=generator.fromScene(env,.035);
    scene.environment=map.texture;
    scene.environmentIntensity=.52;
    env.dispose();generator.dispose();
    return ()=>{
      scene.environment=null; map.dispose(); edges.dispose();
      for(const obj of [shared.round,shared.cube,shared.sphere,...new Set([...Object.values(shared.materials),...Object.values(shared.maps)])]) obj.dispose();
    };
  },[gl,scene,shared,edges]);
  useEffect(()=>{invalidate();},[active,focus,hover,still,invalidate]);
  useFrame(({camera,pointer},dt)=>{
    if(!active) return;
    const m=motion.current, step=Math.min(dt,.05), animate=!still&&!paused;
    const smooth=(a,b)=>still?b:T.MathUtils.damp(a,b,5,step);
    m.age=still||paused?4:m.age+step;
    if(animate) m.time+=step;
    const reveal=curve((m.age-.14)/1.8);
    const light=curve((m.age-.76)/1.05);
    const t=m.time;
    wire.current.visible=m.age<1.65;
    wire.current.children.forEach(line=>{line.material.opacity=.45*(1-curve((m.age-.46)/1.2));});
    shared.materials.glass.opacity=.41*curve((m.age-.54)/.85);
    shared.materials.lit.color.setScalar(.15+.93*light);
    shared.materials.signal.color.setScalar(light*(1.15+.32*Math.sin(t*2.2)));
    key.current.intensity=1.1+light*1.28;
    rim.current.position.x=7*Math.sin(t*.35);
    m.tour=smooth(m.tour,animate&&!focus&&!hover?progress.current:0);
    const reception=Math.max(0,1-Math.abs(m.tour-.42)*3.45);
    const suites=Math.max(0,1-Math.abs(m.tour-.73)*4.1);
    floors.current.forEach((group,i)=>{
      const f=curve((m.age-(i===0?.91:.1+i*.105))/.73);
      group.visible=f>.001;
      group.position.y=base(i)+(1-f)*1.25;
      group.scale.y=Math.max(.001,f);
      const target=hover?.level??focus?.level;
      const band=group.children[0];
      band.material.opacity=smooth(band.material.opacity,target===i?.28:i===2?suites*.25:0);
    });
    if(focus) {
      const target=focus.index>=5?Math.PI-.1:-.1;
      m.angle=smooth(m.angle,m.angle+Math.atan2(Math.sin(target-m.angle),Math.cos(target-m.angle)));
    } else if(animate&&!hover) m.angle+=step*.045;
    hotel.current.rotation.y=m.angle;

    m.pan=smooth(m.pan,focus?.level?((focus.index%5)-2)*1.55:0);
    m.target=smooth(m.target,focus?base(focus.level)+(focus.level?.68:.96):3.46-1.32*reception+.14*suites);
    m.zoom=smooth(m.zoom,focus?(focus.level?1.78:1.59):1+.14*reception+.056*suites);
    const sway=animate&&!focus&&!hover;
    m.tilt=smooth(m.tilt,focus?.level?.095:focus?.14:.31-.075*reception+(sway?pointer.y*.038:0));
    const width=compact?16.2:Math.max(19.6,Math.min(22,24-size.width/350));
    const distance=Math.max(13.3,width*size.height/size.width)/(2*Math.tan(Math.PI*camera.fov/360))*(1.19-.19*reveal)/m.zoom;
    const approach=push.current.value;
    const destination=(focus?.index%5-2)*2;
    const aim=approach?T.MathUtils.lerp(m.pan,destination-.23,approach):m.pan;
    camera.position.x=smooth(camera.position.x,m.pan+(sway?pointer.x*.95+Math.sin(t*.26)*.54:0));
    camera.position.y=m.target+Math.sin(m.tilt)*distance;
    camera.position.z=Math.cos(m.tilt)*distance;
    if(approach){
      camera.position.x=T.MathUtils.lerp(camera.position.x,aim,approach);
      camera.position.z=T.MathUtils.lerp(camera.position.z,3.22,approach);
      camera.position.y=T.MathUtils.lerp(camera.position.y,m.target,approach);
    }
    camera.lookAt(aim,m.target,0);
    dust.current.rotation.y=t*.024;
    dust.current.position.y=3.7+.19*Math.sin(t*.49);
  });

  function handlers(item) {
    return {
      onPointerOver:e=>{e.stopPropagation(); if(e.pointerType!=='touch') highlight(item);},
      onPointerOut:()=>highlight(null),
      onClick:e=>{e.stopPropagation(); if(e.delta<7) choose(item);}
    };
  }
  return <>
    <PerspectiveCamera makeDefault fov={32} near={.15} far={100} position={[0,7,22]}/>
    <ambientLight intensity={.68}/>
    <directionalLight ref={key} position={[6,13,8]} castShadow={!compact} shadow-mapSize={[1024,1024]}
      shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={10} shadow-camera-bottom={-6} shadow-normalBias={.025}/>
    <directionalLight ref={rim} color="#bfe2ff" position={[-5,6,-5]} intensity={1.6}/>
    <mesh rotation-x={-Math.PI/2} position-y={-.39} receiveShadow>
      <planeGeometry args={[40,40]}/><shadowMaterial transparent opacity={.14}/>
    </mesh>
    <group ref={hotel}>
      {/* Analytic contact occlusion fades beyond the podium. */}
      <mesh rotation-x={-Math.PI/2} position-y={-.381}>
        <planeGeometry args={[17,12]}/>
        <shaderMaterial transparent depthWrite={false}
          vertexShader="varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
          fragmentShader="varying vec2 v; void main(){vec2 p=max(abs(v-.5)*vec2(17.,12.)-vec2(5.3,2.9),0.);gl_FragColor=vec4(.035,.17,.31,.32*exp(-1.32*dot(p,p)));}"/>
      </mesh>
      <group ref={wire}>{levels.map(n=><lineSegments key={n} geometry={edges} position-y={base(n)+.6} scale={[10.5,1.25,5.3]}>
        <lineBasicMaterial color="#247aba" transparent/>
      </lineSegments>)}</group>
      {levels.map(n=><group key={n} ref={el=>{floors.current[n]=el;}}>
        <mesh position-y={.05}><boxGeometry args={[10.61,.15,5.36]}/><meshBasicMaterial transparent opacity={0} depthWrite={false} color="#139dff"/></mesh>
        <Storey level={n} shared={shared} compact={compact}/>
        {n===0?<mesh position-y={.91} {...handlers({level:0})}><boxGeometry args={[10,1.8,5.8]}/><meshBasicMaterial visible={false}/></mesh>:
          n<5 && Array.from({length:10},(_,index)=>{
            const item=roomInfo(n,index), sign=index<5?1:-1;
            const selected=(hover??focus)?.number===item.number;
            return <mesh key={index} position={[sign*(index%5-2)*2,.68,sign*1.31]} {...handlers(item)}>
              <boxGeometry args={[2.01,1.37,2.62]}/><meshBasicMaterial color="#29aeff" transparent opacity={selected?.27:0} depthWrite={false} visible={selected}/>
            </mesh>;
          })}
      </group>)}
    </group>
    <points ref={dust}><bufferGeometry><bufferAttribute attach="attributes-position" args={[points,3]}/></bufferGeometry>
      <pointsMaterial color="#5daade" size={.036} transparent opacity={.48}/></points>
  </>;
}

export default function HotelCanvas(props) {
  const [compact,setCompact]=useState(()=>window.innerWidth<980);
  const [lost,setLost]=useState(false);
  useEffect(()=>{
    const query=matchMedia('(max-width:979px)');
    const resize=()=>setCompact(query.matches);
    query.addEventListener('change',resize);
    return ()=>query.removeEventListener('change',resize);
  },[]);
  useEffect(()=>{
    if(lost || !window.WebGL2RenderingContext) { props.disable(true); props.setStep(0); }
  },[lost,props.disable]);
  if(lost||!window.WebGL2RenderingContext) return props.fallback;
  return <Canvas key={String(compact)} gl={{antialias:true,alpha:true,toneMapping:T.ACESFilmicToneMapping,outputColorSpace:T.SRGBColorSpace}} shadows={compact?false:T.PCFShadowMap}
    dpr={[1,compact?1.25:1.65]} frameloop={!props.active?'never':props.still&&!props.step?'demand':'always'}
    onCreated={({gl})=>{
      gl.toneMappingExposure=.91;
      gl.domElement.addEventListener('webglcontextlost',()=>setLost(true),{once:true});
    }}
    >
    {props.step?<Tour {...props} compact={compact}/>:<Interior {...props} compact={compact}/>}
  </Canvas>;
}
