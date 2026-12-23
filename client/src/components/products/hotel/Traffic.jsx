import React,{useMemo,useRef,useLayoutEffect} from 'react';
import {useFrame} from '@react-three/fiber';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function chassis(){
  const shell=new RoundedBoxGeometry(4.42,.74,1.82,2,.23).translate(0,.69,0);
  const glass=new RoundedBoxGeometry(2.92,.71,1.62,2,.16);
  const p=glass.attributes.position;
  for(let i=0;i<p.count;i++){
    const a=(p.getY(i)+.36)/.72;
    p.setX(i,p.getX(i)*(1-a*.39)-a*.24);
    p.setZ(i,p.getZ(i)*(1-a*.145));
  }
  glass.computeVertexNormals();glass.translate(-.09,1.24,0);
  const tyres=[],head=[],tail=[];
  for(const side of [-1,1]){
    for(const x of [-1.42,1.39])tyres.push(new T.CylinderGeometry(.36,.36,.24,12).rotateX(Math.PI/2).translate(x,.36,side*.86));
    head.push(new T.BoxGeometry(.115,.18,.47).translate(2.18,.79,side*.56));
    tail.push(new T.BoxGeometry(.12,.17,.56).translate(-2.18,.79,side*.54));
  }
  return [shell,glass,mergeGeometries(tyres),mergeGeometries(head),mergeGeometries(tail)];
}

export default function Traffic({weather,compact}){
  const refs=useRef([]),count=compact?40:96;
  const shapes=useMemo(chassis,[]),o=useMemo(()=>new T.Object3D(),[]);
  useLayoutEffect(()=>{
    for(let i=0;i<count;i++)refs.current[0].setColorAt(i,new T.Color(['#d3d5d8','#1e3345','#903733','#748797','#ece9dd'][i%5]));
    refs.current[0].instanceColor.needsUpdate=true;
    return ()=>shapes.forEach(g=>g.dispose());
  },[]);
  useFrame(()=>{
    for(let i=0;i<count;i++){
      const dir=i%2?1:-1,across=i%4<2,lane=(i%7-3)*52;
      const travel=((i*71.37+weather.clockTime.value*(6+i%4))%340-170)*dir;
      o.position.set(across?travel:lane+26-dir*2.1,.035,across?lane+13+dir*2.1:travel);
      o.rotation.y=(across?0:-Math.PI/2)+(dir<0?Math.PI:0);
      o.updateMatrix();
      for(const mesh of refs.current)mesh.setMatrixAt(i,o.matrix);
    }
    refs.current.forEach(mesh=>{mesh.instanceMatrix.needsUpdate=true;});
    refs.current[3].material.color.setScalar(.4+weather.night.value*3);
  });
  return shapes.map((shape,i)=><instancedMesh key={i} ref={el=>{refs.current[i]=el}} args={[shape,undefined,count]} frustumCulled={false}>
    {i<3?<meshStandardMaterial roughness={i===1?.13:.47} color={['white','#162d3f','#17212a'][i]}/>:<meshBasicMaterial color={i===3?'white':'#ff2714'}/>}
  </instancedMesh>);
}
