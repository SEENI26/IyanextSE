import React,{useLayoutEffect,useRef} from 'react';
import * as T from 'three';
const contacts=[
  [-2.05,.049,1.25,3.55,3.25,.77],[-2.75,.013,-2.16,2.18,3.57,.73],[-1.37,.016,-2.1,1.56,1.47,.56],
  [2.94,.018,-2.06,2.15,3.44,.56],[2.17,.022,-2.09,1.32,1.34,.6],[3,.021,3.7,1.72,3.56,.75],
  [3.25,.018,.91,1.31,4.29,.46],[-2.81,.049,2.8,1.44,1.45,.7],[-2.81,.049,-.3,1.44,1.45,.7],
  ...[-1,1].flatMap(s=>[[1.84*s,.023,-5.12,1.85,1.7,.64],[2.89*s,.024,-6.26,1.16,1.1,.64],[3.39*s,.052,.46,1,13,.42]])
];
export default function Contact(){
  const ref=useRef();
  useLayoutEffect(()=>{
    const o=new T.Object3D();
    contacts.forEach(([x,y,z,w,d,a],i)=>{
      o.position.set(x,y,z);o.scale.set(w,d,a);o.rotation.x=-Math.PI/2;o.updateMatrix();ref.current.setMatrixAt(i,o.matrix);
    });ref.current.instanceMatrix.needsUpdate=true;
  },[]);
  return <instancedMesh ref={ref} args={[undefined,undefined,contacts.length]} renderOrder={1}>
    <planeGeometry/>
    <shaderMaterial transparent depthWrite={false} vertexShader={`
      varying vec2 v;varying float power;
      void main(){v=uv*2.-1.;power=length(instanceMatrix[2].xyz);
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`}
      fragmentShader={`varying vec2 v;varying float power;
      void main(){vec2 q=max(abs(v)-.43,0.);gl_FragColor=vec4(.09,.045,.023,power*exp(-14.*dot(q,q)));}`}/>
  </instancedMesh>
}
