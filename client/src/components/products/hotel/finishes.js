import * as T from 'three';

// Seamless height fields generate matching albedo, normal, occlusion and roughness maps.
export function surface(type, size=256) {
  const h=new Float32Array(size*size), pixels=new Uint8Array(size*size*4);
  let seed=271;
  function rand(){seed=seed*16807%2147483647;return seed/2147483647}
  const tau=Math.PI*2, sin=Math.sin;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const a=tau*x/size,b=tau*y/size,i=y*size+x,f=rand()-.5;
    const warp=sin(a+2*sin(b))+sin(3*a+b)*.51+sin(6*a+4*b)*.19+sin(24*a+9*b)*.058;
    if(type==='wood'){
      const ring=18*a+2.3*sin(a*2+sin(b))+.53*sin(6*a+sin(b*2))+.2*warp;
      h[i]=.52+.11*sin(ring)+.08*sin(3*ring)+.09*sin(35*a+sin(2*b))+.11*sin(6*a+sin(b))+.27*f;
    } else if(type==='marble'){
      const vein=Math.abs(sin(a+2*b+.94*warp+.031*sin(a*45+b*32)));
      h[i]=.78-.62*Math.exp(-vein*31)-.17*Math.exp(-vein*5)+.042*warp+.042*f;
    } else if(type==='fabric'){
      h[i]=.57+.15*sin(a*64+sin(b*32))+.12*sin(b*64+sin(a*32))+.33*f;
    } else h[i]=.55+.66*f+.05*warp;
  }
  const normal=new Uint8Array(pixels.length),arm=new Uint8Array(pixels.length);
  const strength={marble:.13,wood:.53,fabric:.77,stone:.24}[type];
  const n=new T.Vector3();
  for(let i=0;i<h.length;i++){
    const x=i%size,y=Math.floor(i/size),offset=i*4;
    const fx=h[y*size+(x+1)%size]-h[y*size+(x+size-1)%size];
    const fy=h[(i+size)%h.length]-h[(i+h.length-size)%h.length];
    n.set(-fx*strength,-fy*strength,1).normalize();
    const v=Math.min(1,Math.max(0,h[i])),c=type==='marble'?90+171*v:type==='wood'?98+153*v:165+90*v;
    pixels.set([c,c,c,255],offset);
    normal.set([127+n.x*127,127+n.y*127,127+n.z*127,255],offset);
    arm.set([211+44*v,245-55*v,0,255],offset);
  }
  function map(bytes){
    const tex=new T.DataTexture(bytes,size,size);
    tex.wrapS=tex.wrapT=T.RepeatWrapping;
    tex.repeat.set(...({wood:[1,1],marble:[1,1],fabric:[5,5],stone:[4,4]}[type]));
    tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.anisotropy=4;tex.needsUpdate=true;
    return tex;
  }
  const roughnessMap=map(arm);
  return {map:map(pixels),normalMap:map(normal),roughnessMap,aoMap:roughnessMap};
}

export function pillowGeometry(compact) {
  const g=new T.BoxGeometry(1,1,1,6,compact?12:28,compact?16:36),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i)*2,y=p.getY(i)*2,z=p.getZ(i)*2;
    const inset=Math.max(0,(1-y*y)*(1-z*z));
    const creases=Math.sin(z*32+3*y)*Math.pow(Math.abs(y),6)+Math.sin(y*29-3*z)*Math.pow(Math.abs(z),6);
    p.setXYZ(i,x*(.045+.46*Math.pow(inset,.47)+.025*creases),y*(.5-.035*z*z),z*(.5-.026*y*y));
  }
  g.computeVertexNormals();return g;
}

export function duvetGeometry(compact) {
  const g=new T.PlaneGeometry(1,1,compact?24:68,compact?46:108),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const u=p.getX(i)+.5,v=p.getY(i)*2,edge=Math.max(0,(Math.abs(v)-.75)*4);
    const folds=.011*Math.sin(u*32+v*3)+.008*Math.cos(13*v+u*7)+.012*Math.sin(11*u-6*v);
    const pleats=.031*Math.sin(29*u+3*v)+.018*Math.sin(61*u+v);
    const z=Math.sign(v)*(Math.min(.75,Math.abs(v))*1.38+.097*Math.sin(edge*1.57)+edge*pleats);
    p.setXYZ(i,u-.5,folds+.034*Math.exp(-((u-.1)**2)*290)-edge**1.62*.48,z);
  }
  g.computeVertexNormals();return g;
}

export function curtainGeometry(compact){
  const g=new T.PlaneGeometry(1,1,compact?60:128,16),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const u=p.getX(i),v=p.getY(i);
    const a=u*49+.44*Math.sin(9*u+3*v);
    p.setXYZ(i,u+.023*Math.sin(6*v+u*4),v+.004*Math.cos(a),(.075*Math.sin(a)+.023*Math.cos(a*2))*(1-.3*v));
  }
  g.computeVertexNormals();return g;
}
