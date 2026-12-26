var L3=(t,U,e)=>()=>{if(e)throw e[0];try{return t&&(U=t(t=0)),U}catch(H){throw e=[H],H}};var ca=(t,U)=>()=>{try{return U||t((U={exports:{}}).exports,U),U.exports}catch(e){throw U=0,e}};function GU(){let t=Math.random()*4294967295|0,U=Math.random()*4294967295|0,e=Math.random()*4294967295|0,H=Math.random()*4294967295|0;return(Q3[t&255]+Q3[t>>8&255]+Q3[t>>16&255]+Q3[t>>24&255]+"-"+Q3[U&255]+Q3[U>>8&255]+"-"+Q3[U>>16&15|64]+Q3[U>>24&255]+"-"+Q3[e&63|128]+Q3[e>>8&255]+"-"+Q3[e>>16&255]+Q3[e>>24&255]+Q3[H&255]+Q3[H>>8&255]+Q3[H>>16&255]+Q3[H>>24&255]).toLowerCase()}function R0(t,U,e){return Math.max(U,Math.min(e,t))}function K7(t,U){return(t%U+U)%U}function Da(t,U,e,H,p){return H+(t-U)*(p-H)/(e-U)}function la(t,U,e){return t!==U?(e-t)/(U-t):0}function at(t,U,e){return(1-e)*t+e*U}function Ga(t,U,e,H){return at(t,U,1-Math.exp(-e*H))}function ua(t,U=1){return U-Math.abs(K7(t,U*2)-U)}function da(t,U,e){return t<=U?0:t>=e?1:(t=(t-U)/(e-U),t*t*(3-2*t))}function Xa(t,U,e){return t<=U?0:t>=e?1:(t=(t-U)/(e-U),t*t*t*(t*(t*6-15)+10))}function Oa(t,U){return t+Math.floor(Math.random()*(U-t+1))}function Wa(t,U){return t+Math.random()*(U-t)}function ma(t){return t*(.5-Math.random())}function Ea(t){t!==void 0&&(c8=t);let U=c8+=1831565813;return U=Math.imul(U^U>>>15,U|1),U^=U+Math.imul(U^U>>>7,U|61),((U^U>>>14)>>>0)/4294967296}function Aa(t){return t*it}function ba(t){return t*Qe}function Ta(t){return(t&t-1)===0&&t!==0}function ya(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Sa(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Qa(t,U,e,H,p){let o=Math.cos,n=Math.sin,i=o(e/2),a=n(e/2),s=o((U+H)/2),w=n((U+H)/2),r=o((U-H)/2),B=n((U-H)/2),x=o((H-U)/2),g=n((H-U)/2);switch(p){case"XYX":t.set(i*w,a*r,a*B,i*s);break;case"YZY":t.set(a*B,i*w,a*r,i*s);break;case"ZXZ":t.set(a*r,a*B,i*w,i*s);break;case"XZX":t.set(i*w,a*g,a*x,i*s);break;case"YXY":t.set(a*x,i*w,a*g,i*s);break;case"ZYZ":t.set(a*g,a*x,i*w,i*s);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+p)}}function cU(t,U){switch(U.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Y0(t,U){switch(U.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}function q7(t){for(let U=t.length-1;U>=0;--U)if(t[U]>=65535)return!0;return!1}function _H(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Ln(){let t=_H("canvas");return t.style.display="block",t}function cH(t){t in l8||(l8[t]=!0,console.warn(t))}function In(t,U,e){return new Promise(function(H,p){function o(){switch(t.clientWaitSync(U,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:p();break;case t.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:H()}}setTimeout(o,e)})}function va(){let t={enabled:!0,workingColorSpace:T3,spaces:{},convert:function(p,o,n){return this.enabled===!1||o===n||!o||!n||(this.spaces[o].transfer===J0&&(p.r=YU(p.r),p.g=YU(p.g),p.b=YU(p.b)),this.spaces[o].primaries!==this.spaces[n].primaries&&(p.applyMatrix3(this.spaces[o].toXYZ),p.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===J0&&(p.r=gH(p.r),p.g=gH(p.g),p.b=gH(p.b))),p},workingToColorSpace:function(p,o){return this.convert(p,this.workingColorSpace,o)},colorSpaceToWorking:function(p,o){return this.convert(p,o,this.workingColorSpace)},getPrimaries:function(p){return this.spaces[p].primaries},getTransfer:function(p){return p===pe?st:this.spaces[p].transfer},getToneMappingMode:function(p){return this.spaces[p].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(p,o=this.workingColorSpace){return p.fromArray(this.spaces[o].luminanceCoefficients)},define:function(p){Object.assign(this.spaces,p)},_getMatrix:function(p,o,n){return p.copy(this.spaces[o].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(p){return this.spaces[p].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(p=this.workingColorSpace){return this.spaces[p].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(p,o){return cH("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(p,o)},toWorkingColorSpace:function(p,o){return cH("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(p,o)}},U=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],H=[.3127,.329];return t.define({[T3]:{primaries:U,whitePoint:H,transfer:st,toXYZ:G8,fromXYZ:u8,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:g3},outputColorSpaceConfig:{drawingBufferColorSpace:g3}},[g3]:{primaries:U,whitePoint:H,transfer:J0,toXYZ:G8,fromXYZ:u8,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:g3}}}),t}function YU(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function gH(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}function K1(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Gp.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function U7(t,U,e,H,p){for(let o=0,n=t.length-3;o<=n;o+=3){We.fromArray(t,o);let i=p.x*Math.abs(We.x)+p.y*Math.abs(We.y)+p.z*Math.abs(We.z),a=U.dot(We),s=e.dot(We),w=H.dot(We);if(Math.max(-Math.max(a,s,w),Math.min(a,s,w))>i)return!1}return!0}function h7(t,U,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?t+(U-t)*6*e:e<1/2?U:e<2/3?t+(U-t)*6*(2/3-e):t}function Ya(t,U,e,H,p,o,n,i){let a;if(U.side===G3?a=H.intersectTriangle(n,o,p,!0,i):a=H.intersectTriangle(p,o,n,U.side===uU,i),a===null)return null;sp.copy(i),sp.applyMatrix4(t.matrixWorld);let s=e.ray.origin.distanceTo(sp);return s<e.near||s>e.far?null:{distance:s,point:sp.clone(),object:t}}function rp(t,U,e,H,p,o,n,i,a,s){t.getVertexPosition(i,op),t.getVertexPosition(a,np),t.getVertexPosition(s,ip);let w=Ya(t,U,e,H,op,np,ip,S8);if(w){let r=new E;Be.getBarycoord(S8,op,np,ip,r),p&&(w.uv=Be.getInterpolatedAttribute(p,i,a,s,r,new O0)),o&&(w.uv1=Be.getInterpolatedAttribute(o,i,a,s,r,new O0)),n&&(w.normal=Be.getInterpolatedAttribute(n,i,a,s,r,new E),w.normal.dot(H.direction)>0&&w.normal.multiplyScalar(-1));let B={a:i,b:a,c:s,normal:new E,materialIndex:0};Be.getNormal(op,np,ip,B.normal),w.face=B,w.barycoord=r}return w}function Ne(t){let U={};for(let e in t){U[e]={};for(let H in t[e]){let p=t[e][H];p&&(p.isColor||p.isMatrix3||p.isMatrix4||p.isVector2||p.isVector3||p.isVector4||p.isTexture||p.isQuaternion)?p.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),U[e][H]=null):U[e][H]=p.clone():Array.isArray(p)?U[e][H]=p.slice():U[e][H]=p}}return U}function R3(t){let U={};for(let e=0;e<t.length;e++){let H=Ne(t[e]);for(let p in H)U[p]=H[p]}return U}function Ja(t){let U=[];for(let e=0;e<t.length;e++)U.push(t[e].clone());return U}function Uo(t){let U=t.getRenderTarget();return U===null?t.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:I0.workingColorSpace}function $p(t,U,e,H,p,o,n){let i=t.geometry.attributes.position;if(Xp.fromBufferAttribute(i,p),Op.fromBufferAttribute(i,o),e.distanceSqToSegment(Xp,Op,_7,N8)>H)return;_7.applyMatrix4(t.matrixWorld);let s=U.ray.origin.distanceTo(_7);if(!(s<U.near||s>U.far))return{distance:s,point:N8.clone().applyMatrix4(t.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:t}}function J8(t,U,e,H,p,o,n){let i=W7.distanceSqToPoint(t);if(i<e){let a=new E;W7.closestPointToPoint(t,a),a.applyMatrix4(H);let s=p.ray.origin.distanceTo(a);if(s<p.near||s>p.far)return;o.push({distance:s,distanceToRay:Math.sqrt(i),point:a,index:U,face:null,faceIndex:null,barycoord:null,object:n})}}function fp(t,U){return!t||t.constructor===U?t:typeof U.BYTES_PER_ELEMENT=="number"?new U(t):Array.prototype.slice.call(t)}function is(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function as(t){function U(p,o){return t[p]-t[o]}let e=t.length,H=new Array(e);for(let p=0;p!==e;++p)H[p]=p;return H.sort(U),H}function K8(t,U,e){let H=t.length,p=new t.constructor(H);for(let o=0,n=0;n!==H;++o){let i=e[o]*U;for(let a=0;a!==U;++a)p[n++]=t[i+a]}return p}function jn(t,U,e,H){let p=1,o=t[0];for(;o!==void 0&&o[H]===void 0;)o=t[p++];if(o===void 0)return;let n=o[H];if(n!==void 0)if(Array.isArray(n))do n=o[H],n!==void 0&&(U.push(o.time),e.push(...n)),o=t[p++];while(o!==void 0);else if(n.toArray!==void 0)do n=o[H],n!==void 0&&(U.push(o.time),n.toArray(e,e.length)),o=t[p++];while(o!==void 0);else do n=o[H],n!==void 0&&(U.push(o.time),e.push(n)),o=t[p++];while(o!==void 0)}function ss(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return SU;case"vector":case"vector2":case"vector3":case"vector4":return vU;case"color":return Wt;case"quaternion":return QU;case"bool":case"boolean":return Ue;case"string":return ee}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function rs(t){if(t.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let U=ss(t.type);if(t.times===void 0){let e=[],H=[];jn(t.keys,e,H,"value"),t.times=e,t.values=H}return U.parse!==void 0?U.parse(t):new U(t.name,t.times,t.values,t.interpolation)}function to(t,U,e,H){let p=_s(H);switch(e){case j7:return t*U;case Jp:return t*U/p.components*p.byteLength;case Kp:return t*U/p.components*p.byteLength;case N7:return t*U*2/p.components*p.byteLength;case qp:return t*U*2/p.components*p.byteLength;case z7:return t*U*3/p.components*p.byteLength;case sU:return t*U*4/p.components*p.byteLength;case U1:return t*U*4/p.components*p.byteLength;case Qt:case vt:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*8;case Ft:case Rt:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*16;case H1:case p1:return Math.max(t,16)*Math.max(U,8)/4;case e1:case t1:return Math.max(t,8)*Math.max(U,8)/2;case o1:case n1:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*8;case i1:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*16;case a1:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*16;case s1:return Math.floor((t+4)/5)*Math.floor((U+3)/4)*16;case r1:return Math.floor((t+4)/5)*Math.floor((U+4)/5)*16;case w1:return Math.floor((t+5)/6)*Math.floor((U+4)/5)*16;case B1:return Math.floor((t+5)/6)*Math.floor((U+5)/6)*16;case h1:return Math.floor((t+7)/8)*Math.floor((U+4)/5)*16;case x1:return Math.floor((t+7)/8)*Math.floor((U+5)/6)*16;case $1:return Math.floor((t+7)/8)*Math.floor((U+7)/8)*16;case g1:return Math.floor((t+9)/10)*Math.floor((U+4)/5)*16;case P1:return Math.floor((t+9)/10)*Math.floor((U+5)/6)*16;case f1:return Math.floor((t+9)/10)*Math.floor((U+7)/8)*16;case _1:return Math.floor((t+9)/10)*Math.floor((U+9)/10)*16;case c1:return Math.floor((t+11)/12)*Math.floor((U+9)/10)*16;case D1:return Math.floor((t+11)/12)*Math.floor((U+11)/12)*16;case l1:case G1:case u1:return Math.ceil(t/4)*Math.ceil(U/4)*16;case d1:case X1:return Math.ceil(t/4)*Math.ceil(U/4)*8;case O1:case W1:return Math.ceil(t/4)*Math.ceil(U/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _s(t){switch(t){case OU:case M7:return{byteLength:1,components:1};case QH:case L7:case ce:return{byteLength:2,components:1};case kp:case Yp:return{byteLength:2,components:4};case _e:case Zp:case xU:return{byteLength:4,components:1};case I7:case V7:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}var Pe,fe,Hn,y7,tn,S7,Qp,RU,uU,G3,z3,te,be,Q7,v7,F7,pn,he,on,nn,an,sn,rn,wn,Bn,hn,cp,Dp,xn,$n,gn,Pn,fn,_n,cn,Dn,ln,vp,Fp,Rp,Te,Cp,Mp,Lp,Ip,R7,Gn,un,XU,dn,Xn,On,Wn,mn,Vp,En,G7,An,C7,Ve,je,jp,zp,St,bU,EU,PH,A3,Np,ze,b3,SH,aU,OU,M7,L7,QH,Zp,_e,xU,ce,kp,Yp,vH,I7,V7,j7,z7,sU,fH,FH,Jp,Kp,N7,qp,U1,Qt,vt,Ft,Rt,e1,H1,t1,p1,o1,n1,i1,a1,s1,r1,w1,B1,h1,x1,$1,g1,P1,f1,_1,c1,D1,l1,G1,u1,d1,X1,O1,W1,ye,Se,_p,u7,d7,X7,bn,Z7,Ct,RH,Tn,m1,k7,yn,pe,g3,T3,st,J0,Ae,O7,Sn,Qn,vn,Y7,Fn,Rn,Cn,Mn,lp,J7,DU,rt,TU,Q3,c8,it,Qe,Mt,O0,V3,E,Y1,D8,y0,J1,l8,G8,u8,I0,HH,Gp,Fa,DH,Ra,q1,l3,z0,up,yU,wt,dp,nU,VU,PU,kt,tH,pH,oH,ne,ie,Oe,qH,Yt,Jt,We,Ca,Ut,e7,Z3,jU,H7,Kt,ae,t7,qt,p7,JU,Q0,nH,fU,Ma,La,se,Up,pU,d8,X8,dU,Bt,Ia,O8,iH,zU,ep,et,Va,ja,W8,m8,E8,A8,za,aH,o7,r3,_U,NU,n7,ZU,sH,rH,b8,i7,a7,s7,r7,w7,B7,Be,Vn,re,Hp,u0,v3,Na,k3,iU,f3,tp,Za,c3,ht,xt,F3,ka,BU,x7,wH,oU,Ht,W3,Y3,T8,me,pp,y8,op,np,ip,$7,ap,S8,sp,h3,xe,E1,Ka,qa,j3,$t,we,Q8,v8,_3,BH,hH,lH,gt,GH,lU,Us,uH,Pt,dH,XH,I3,OH,F8,R8,C8,es,M8,wp,g7,L8,P7,ft,WH,ve,I8,Hs,_t,$e,xH,V8,Bp,j8,ts,tt,pt,ct,f7,ps,os,hU,Ee,ns,hp,mH,EH,Xp,Op,z8,ot,xp,_7,N8,Fe,Z8,k8,Dt,lt,AH,Y8,W7,gp,Pp,Gt,ut,dt,Xt,ge,Ot,KU,J3,bH,Wp,qU,mp,Ep,Ap,K3,Ue,Wt,SU,bp,QU,ee,vU,mt,AU,Tp,zn,FU,kU,m7,TH,$H,yp,Re,Ce,Et,c7,q8,Un,At,E7,bt,en,nt,D7,A7,Me,Le,b7,Ie,He,l7,Tt,Sp,eo,ws,Ho,Bs,hs,xs,$s,gs,Ps,fs,T7,e3,Vx,yH,yt,po=L3(()=>{Pe={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fe={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hn=0,y7=1,tn=2,S7=1,Qp=2,RU=3,uU=0,G3=1,z3=2,te=0,be=1,Q7=2,v7=3,F7=4,pn=5,he=100,on=101,nn=102,an=103,sn=104,rn=200,wn=201,Bn=202,hn=203,cp=204,Dp=205,xn=206,$n=207,gn=208,Pn=209,fn=210,_n=211,cn=212,Dn=213,ln=214,vp=0,Fp=1,Rp=2,Te=3,Cp=4,Mp=5,Lp=6,Ip=7,R7=0,Gn=1,un=2,XU=0,dn=1,Xn=2,On=3,Wn=4,mn=5,Vp=6,En=7,G7="attached",An="detached",C7=300,Ve=301,je=302,jp=303,zp=304,St=306,bU=1e3,EU=1001,PH=1002,A3=1003,Np=1004,ze=1005,b3=1006,SH=1007,aU=1008,OU=1009,M7=1010,L7=1011,QH=1012,Zp=1013,_e=1014,xU=1015,ce=1016,kp=1017,Yp=1018,vH=1020,I7=35902,V7=35899,j7=1021,z7=1022,sU=1023,fH=1026,FH=1027,Jp=1028,Kp=1029,N7=1030,qp=1031,U1=1033,Qt=33776,vt=33777,Ft=33778,Rt=33779,e1=35840,H1=35841,t1=35842,p1=35843,o1=36196,n1=37492,i1=37496,a1=37808,s1=37809,r1=37810,w1=37811,B1=37812,h1=37813,x1=37814,$1=37815,g1=37816,P1=37817,f1=37818,_1=37819,c1=37820,D1=37821,l1=36492,G1=36494,u1=36495,d1=36283,X1=36284,O1=36285,W1=36286,ye=2300,Se=2301,_p=2302,u7=2400,d7=2401,X7=2402,bn=2500,Z7=0,Ct=1,RH=2,Tn=3200,m1=3201,k7=0,yn=1,pe="",g3="srgb",T3="srgb-linear",st="linear",J0="srgb",Ae=7680,O7=519,Sn=512,Qn=513,vn=514,Y7=515,Fn=516,Rn=517,Cn=518,Mn=519,lp=35044,J7="300 es",DU=2e3,rt=2001,TU=class{addEventListener(U,e){this._listeners===void 0&&(this._listeners={});let H=this._listeners;H[U]===void 0&&(H[U]=[]),H[U].indexOf(e)===-1&&H[U].push(e)}hasEventListener(U,e){let H=this._listeners;return H===void 0?!1:H[U]!==void 0&&H[U].indexOf(e)!==-1}removeEventListener(U,e){let H=this._listeners;if(H===void 0)return;let p=H[U];if(p!==void 0){let o=p.indexOf(e);o!==-1&&p.splice(o,1)}}dispatchEvent(U){let e=this._listeners;if(e===void 0)return;let H=e[U.type];if(H!==void 0){U.target=this;let p=H.slice(0);for(let o=0,n=p.length;o<n;o++)p[o].call(this,U);U.target=null}}},Q3=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],c8=1234567,it=Math.PI/180,Qe=180/Math.PI;Mt={DEG2RAD:it,RAD2DEG:Qe,generateUUID:GU,clamp:R0,euclideanModulo:K7,mapLinear:Da,inverseLerp:la,lerp:at,damp:Ga,pingpong:ua,smoothstep:da,smootherstep:Xa,randInt:Oa,randFloat:Wa,randFloatSpread:ma,seededRandom:Ea,degToRad:Aa,radToDeg:ba,isPowerOfTwo:Ta,ceilPowerOfTwo:ya,floorPowerOfTwo:Sa,setQuaternionFromProperEuler:Qa,normalize:Y0,denormalize:cU},O0=class t{constructor(U=0,e=0){t.prototype.isVector2=!0,this.x=U,this.y=e}get width(){return this.x}set width(U){this.x=U}get height(){return this.y}set height(U){this.y=U}set(U,e){return this.x=U,this.y=e,this}setScalar(U){return this.x=U,this.y=U,this}setX(U){return this.x=U,this}setY(U){return this.y=U,this}setComponent(U,e){switch(U){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+U)}return this}getComponent(U){switch(U){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+U)}}clone(){return new this.constructor(this.x,this.y)}copy(U){return this.x=U.x,this.y=U.y,this}add(U){return this.x+=U.x,this.y+=U.y,this}addScalar(U){return this.x+=U,this.y+=U,this}addVectors(U,e){return this.x=U.x+e.x,this.y=U.y+e.y,this}addScaledVector(U,e){return this.x+=U.x*e,this.y+=U.y*e,this}sub(U){return this.x-=U.x,this.y-=U.y,this}subScalar(U){return this.x-=U,this.y-=U,this}subVectors(U,e){return this.x=U.x-e.x,this.y=U.y-e.y,this}multiply(U){return this.x*=U.x,this.y*=U.y,this}multiplyScalar(U){return this.x*=U,this.y*=U,this}divide(U){return this.x/=U.x,this.y/=U.y,this}divideScalar(U){return this.multiplyScalar(1/U)}applyMatrix3(U){let e=this.x,H=this.y,p=U.elements;return this.x=p[0]*e+p[3]*H+p[6],this.y=p[1]*e+p[4]*H+p[7],this}min(U){return this.x=Math.min(this.x,U.x),this.y=Math.min(this.y,U.y),this}max(U){return this.x=Math.max(this.x,U.x),this.y=Math.max(this.y,U.y),this}clamp(U,e){return this.x=R0(this.x,U.x,e.x),this.y=R0(this.y,U.y,e.y),this}clampScalar(U,e){return this.x=R0(this.x,U,e),this.y=R0(this.y,U,e),this}clampLength(U,e){let H=this.length();return this.divideScalar(H||1).multiplyScalar(R0(H,U,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(U){return this.x*U.x+this.y*U.y}cross(U){return this.x*U.y-this.y*U.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(U){let e=Math.sqrt(this.lengthSq()*U.lengthSq());if(e===0)return Math.PI/2;let H=this.dot(U)/e;return Math.acos(R0(H,-1,1))}distanceTo(U){return Math.sqrt(this.distanceToSquared(U))}distanceToSquared(U){let e=this.x-U.x,H=this.y-U.y;return e*e+H*H}manhattanDistanceTo(U){return Math.abs(this.x-U.x)+Math.abs(this.y-U.y)}setLength(U){return this.normalize().multiplyScalar(U)}lerp(U,e){return this.x+=(U.x-this.x)*e,this.y+=(U.y-this.y)*e,this}lerpVectors(U,e,H){return this.x=U.x+(e.x-U.x)*H,this.y=U.y+(e.y-U.y)*H,this}equals(U){return U.x===this.x&&U.y===this.y}fromArray(U,e=0){return this.x=U[e],this.y=U[e+1],this}toArray(U=[],e=0){return U[e]=this.x,U[e+1]=this.y,U}fromBufferAttribute(U,e){return this.x=U.getX(e),this.y=U.getY(e),this}rotateAround(U,e){let H=Math.cos(e),p=Math.sin(e),o=this.x-U.x,n=this.y-U.y;return this.x=o*H-n*p+U.x,this.y=o*p+n*H+U.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},V3=class{constructor(U=0,e=0,H=0,p=1){this.isQuaternion=!0,this._x=U,this._y=e,this._z=H,this._w=p}static slerpFlat(U,e,H,p,o,n,i){let a=H[p+0],s=H[p+1],w=H[p+2],r=H[p+3],B=o[n+0],x=o[n+1],g=o[n+2],P=o[n+3];if(i===0){U[e+0]=a,U[e+1]=s,U[e+2]=w,U[e+3]=r;return}if(i===1){U[e+0]=B,U[e+1]=x,U[e+2]=g,U[e+3]=P;return}if(r!==P||a!==B||s!==x||w!==g){let $=1-i,h=a*B+s*x+w*g+r*P,D=h>=0?1:-1,l=1-h*h;if(l>Number.EPSILON){let X=Math.sqrt(l),O=Math.atan2(X,h*D);$=Math.sin($*O)/X,i=Math.sin(i*O)/X}let _=i*D;if(a=a*$+B*_,s=s*$+x*_,w=w*$+g*_,r=r*$+P*_,$===1-i){let X=1/Math.sqrt(a*a+s*s+w*w+r*r);a*=X,s*=X,w*=X,r*=X}}U[e]=a,U[e+1]=s,U[e+2]=w,U[e+3]=r}static multiplyQuaternionsFlat(U,e,H,p,o,n){let i=H[p],a=H[p+1],s=H[p+2],w=H[p+3],r=o[n],B=o[n+1],x=o[n+2],g=o[n+3];return U[e]=i*g+w*r+a*x-s*B,U[e+1]=a*g+w*B+s*r-i*x,U[e+2]=s*g+w*x+i*B-a*r,U[e+3]=w*g-i*r-a*B-s*x,U}get x(){return this._x}set x(U){this._x=U,this._onChangeCallback()}get y(){return this._y}set y(U){this._y=U,this._onChangeCallback()}get z(){return this._z}set z(U){this._z=U,this._onChangeCallback()}get w(){return this._w}set w(U){this._w=U,this._onChangeCallback()}set(U,e,H,p){return this._x=U,this._y=e,this._z=H,this._w=p,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(U){return this._x=U.x,this._y=U.y,this._z=U.z,this._w=U.w,this._onChangeCallback(),this}setFromEuler(U,e=!0){let H=U._x,p=U._y,o=U._z,n=U._order,i=Math.cos,a=Math.sin,s=i(H/2),w=i(p/2),r=i(o/2),B=a(H/2),x=a(p/2),g=a(o/2);switch(n){case"XYZ":this._x=B*w*r+s*x*g,this._y=s*x*r-B*w*g,this._z=s*w*g+B*x*r,this._w=s*w*r-B*x*g;break;case"YXZ":this._x=B*w*r+s*x*g,this._y=s*x*r-B*w*g,this._z=s*w*g-B*x*r,this._w=s*w*r+B*x*g;break;case"ZXY":this._x=B*w*r-s*x*g,this._y=s*x*r+B*w*g,this._z=s*w*g+B*x*r,this._w=s*w*r-B*x*g;break;case"ZYX":this._x=B*w*r-s*x*g,this._y=s*x*r+B*w*g,this._z=s*w*g-B*x*r,this._w=s*w*r+B*x*g;break;case"YZX":this._x=B*w*r+s*x*g,this._y=s*x*r+B*w*g,this._z=s*w*g-B*x*r,this._w=s*w*r-B*x*g;break;case"XZY":this._x=B*w*r-s*x*g,this._y=s*x*r-B*w*g,this._z=s*w*g+B*x*r,this._w=s*w*r+B*x*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(U,e){let H=e/2,p=Math.sin(H);return this._x=U.x*p,this._y=U.y*p,this._z=U.z*p,this._w=Math.cos(H),this._onChangeCallback(),this}setFromRotationMatrix(U){let e=U.elements,H=e[0],p=e[4],o=e[8],n=e[1],i=e[5],a=e[9],s=e[2],w=e[6],r=e[10],B=H+i+r;if(B>0){let x=.5/Math.sqrt(B+1);this._w=.25/x,this._x=(w-a)*x,this._y=(o-s)*x,this._z=(n-p)*x}else if(H>i&&H>r){let x=2*Math.sqrt(1+H-i-r);this._w=(w-a)/x,this._x=.25*x,this._y=(p+n)/x,this._z=(o+s)/x}else if(i>r){let x=2*Math.sqrt(1+i-H-r);this._w=(o-s)/x,this._x=(p+n)/x,this._y=.25*x,this._z=(a+w)/x}else{let x=2*Math.sqrt(1+r-H-i);this._w=(n-p)/x,this._x=(o+s)/x,this._y=(a+w)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(U,e){let H=U.dot(e)+1;return H<1e-8?(H=0,Math.abs(U.x)>Math.abs(U.z)?(this._x=-U.y,this._y=U.x,this._z=0,this._w=H):(this._x=0,this._y=-U.z,this._z=U.y,this._w=H)):(this._x=U.y*e.z-U.z*e.y,this._y=U.z*e.x-U.x*e.z,this._z=U.x*e.y-U.y*e.x,this._w=H),this.normalize()}angleTo(U){return 2*Math.acos(Math.abs(R0(this.dot(U),-1,1)))}rotateTowards(U,e){let H=this.angleTo(U);if(H===0)return this;let p=Math.min(1,e/H);return this.slerp(U,p),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(U){return this._x*U._x+this._y*U._y+this._z*U._z+this._w*U._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let U=this.length();return U===0?(this._x=0,this._y=0,this._z=0,this._w=1):(U=1/U,this._x=this._x*U,this._y=this._y*U,this._z=this._z*U,this._w=this._w*U),this._onChangeCallback(),this}multiply(U){return this.multiplyQuaternions(this,U)}premultiply(U){return this.multiplyQuaternions(U,this)}multiplyQuaternions(U,e){let H=U._x,p=U._y,o=U._z,n=U._w,i=e._x,a=e._y,s=e._z,w=e._w;return this._x=H*w+n*i+p*s-o*a,this._y=p*w+n*a+o*i-H*s,this._z=o*w+n*s+H*a-p*i,this._w=n*w-H*i-p*a-o*s,this._onChangeCallback(),this}slerp(U,e){if(e===0)return this;if(e===1)return this.copy(U);let H=this._x,p=this._y,o=this._z,n=this._w,i=n*U._w+H*U._x+p*U._y+o*U._z;if(i<0?(this._w=-U._w,this._x=-U._x,this._y=-U._y,this._z=-U._z,i=-i):this.copy(U),i>=1)return this._w=n,this._x=H,this._y=p,this._z=o,this;let a=1-i*i;if(a<=Number.EPSILON){let x=1-e;return this._w=x*n+e*this._w,this._x=x*H+e*this._x,this._y=x*p+e*this._y,this._z=x*o+e*this._z,this.normalize(),this}let s=Math.sqrt(a),w=Math.atan2(s,i),r=Math.sin((1-e)*w)/s,B=Math.sin(e*w)/s;return this._w=n*r+this._w*B,this._x=H*r+this._x*B,this._y=p*r+this._y*B,this._z=o*r+this._z*B,this._onChangeCallback(),this}slerpQuaternions(U,e,H){return this.copy(U).slerp(e,H)}random(){let U=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),H=Math.random(),p=Math.sqrt(1-H),o=Math.sqrt(H);return this.set(p*Math.sin(U),p*Math.cos(U),o*Math.sin(e),o*Math.cos(e))}equals(U){return U._x===this._x&&U._y===this._y&&U._z===this._z&&U._w===this._w}fromArray(U,e=0){return this._x=U[e],this._y=U[e+1],this._z=U[e+2],this._w=U[e+3],this._onChangeCallback(),this}toArray(U=[],e=0){return U[e]=this._x,U[e+1]=this._y,U[e+2]=this._z,U[e+3]=this._w,U}fromBufferAttribute(U,e){return this._x=U.getX(e),this._y=U.getY(e),this._z=U.getZ(e),this._w=U.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(U){return this._onChangeCallback=U,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class t{constructor(U=0,e=0,H=0){t.prototype.isVector3=!0,this.x=U,this.y=e,this.z=H}set(U,e,H){return H===void 0&&(H=this.z),this.x=U,this.y=e,this.z=H,this}setScalar(U){return this.x=U,this.y=U,this.z=U,this}setX(U){return this.x=U,this}setY(U){return this.y=U,this}setZ(U){return this.z=U,this}setComponent(U,e){switch(U){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+U)}return this}getComponent(U){switch(U){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+U)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(U){return this.x=U.x,this.y=U.y,this.z=U.z,this}add(U){return this.x+=U.x,this.y+=U.y,this.z+=U.z,this}addScalar(U){return this.x+=U,this.y+=U,this.z+=U,this}addVectors(U,e){return this.x=U.x+e.x,this.y=U.y+e.y,this.z=U.z+e.z,this}addScaledVector(U,e){return this.x+=U.x*e,this.y+=U.y*e,this.z+=U.z*e,this}sub(U){return this.x-=U.x,this.y-=U.y,this.z-=U.z,this}subScalar(U){return this.x-=U,this.y-=U,this.z-=U,this}subVectors(U,e){return this.x=U.x-e.x,this.y=U.y-e.y,this.z=U.z-e.z,this}multiply(U){return this.x*=U.x,this.y*=U.y,this.z*=U.z,this}multiplyScalar(U){return this.x*=U,this.y*=U,this.z*=U,this}multiplyVectors(U,e){return this.x=U.x*e.x,this.y=U.y*e.y,this.z=U.z*e.z,this}applyEuler(U){return this.applyQuaternion(D8.setFromEuler(U))}applyAxisAngle(U,e){return this.applyQuaternion(D8.setFromAxisAngle(U,e))}applyMatrix3(U){let e=this.x,H=this.y,p=this.z,o=U.elements;return this.x=o[0]*e+o[3]*H+o[6]*p,this.y=o[1]*e+o[4]*H+o[7]*p,this.z=o[2]*e+o[5]*H+o[8]*p,this}applyNormalMatrix(U){return this.applyMatrix3(U).normalize()}applyMatrix4(U){let e=this.x,H=this.y,p=this.z,o=U.elements,n=1/(o[3]*e+o[7]*H+o[11]*p+o[15]);return this.x=(o[0]*e+o[4]*H+o[8]*p+o[12])*n,this.y=(o[1]*e+o[5]*H+o[9]*p+o[13])*n,this.z=(o[2]*e+o[6]*H+o[10]*p+o[14])*n,this}applyQuaternion(U){let e=this.x,H=this.y,p=this.z,o=U.x,n=U.y,i=U.z,a=U.w,s=2*(n*p-i*H),w=2*(i*e-o*p),r=2*(o*H-n*e);return this.x=e+a*s+n*r-i*w,this.y=H+a*w+i*s-o*r,this.z=p+a*r+o*w-n*s,this}project(U){return this.applyMatrix4(U.matrixWorldInverse).applyMatrix4(U.projectionMatrix)}unproject(U){return this.applyMatrix4(U.projectionMatrixInverse).applyMatrix4(U.matrixWorld)}transformDirection(U){let e=this.x,H=this.y,p=this.z,o=U.elements;return this.x=o[0]*e+o[4]*H+o[8]*p,this.y=o[1]*e+o[5]*H+o[9]*p,this.z=o[2]*e+o[6]*H+o[10]*p,this.normalize()}divide(U){return this.x/=U.x,this.y/=U.y,this.z/=U.z,this}divideScalar(U){return this.multiplyScalar(1/U)}min(U){return this.x=Math.min(this.x,U.x),this.y=Math.min(this.y,U.y),this.z=Math.min(this.z,U.z),this}max(U){return this.x=Math.max(this.x,U.x),this.y=Math.max(this.y,U.y),this.z=Math.max(this.z,U.z),this}clamp(U,e){return this.x=R0(this.x,U.x,e.x),this.y=R0(this.y,U.y,e.y),this.z=R0(this.z,U.z,e.z),this}clampScalar(U,e){return this.x=R0(this.x,U,e),this.y=R0(this.y,U,e),this.z=R0(this.z,U,e),this}clampLength(U,e){let H=this.length();return this.divideScalar(H||1).multiplyScalar(R0(H,U,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(U){return this.x*U.x+this.y*U.y+this.z*U.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(U){return this.normalize().multiplyScalar(U)}lerp(U,e){return this.x+=(U.x-this.x)*e,this.y+=(U.y-this.y)*e,this.z+=(U.z-this.z)*e,this}lerpVectors(U,e,H){return this.x=U.x+(e.x-U.x)*H,this.y=U.y+(e.y-U.y)*H,this.z=U.z+(e.z-U.z)*H,this}cross(U){return this.crossVectors(this,U)}crossVectors(U,e){let H=U.x,p=U.y,o=U.z,n=e.x,i=e.y,a=e.z;return this.x=p*a-o*i,this.y=o*n-H*a,this.z=H*i-p*n,this}projectOnVector(U){let e=U.lengthSq();if(e===0)return this.set(0,0,0);let H=U.dot(this)/e;return this.copy(U).multiplyScalar(H)}projectOnPlane(U){return Y1.copy(this).projectOnVector(U),this.sub(Y1)}reflect(U){return this.sub(Y1.copy(U).multiplyScalar(2*this.dot(U)))}angleTo(U){let e=Math.sqrt(this.lengthSq()*U.lengthSq());if(e===0)return Math.PI/2;let H=this.dot(U)/e;return Math.acos(R0(H,-1,1))}distanceTo(U){return Math.sqrt(this.distanceToSquared(U))}distanceToSquared(U){let e=this.x-U.x,H=this.y-U.y,p=this.z-U.z;return e*e+H*H+p*p}manhattanDistanceTo(U){return Math.abs(this.x-U.x)+Math.abs(this.y-U.y)+Math.abs(this.z-U.z)}setFromSpherical(U){return this.setFromSphericalCoords(U.radius,U.phi,U.theta)}setFromSphericalCoords(U,e,H){let p=Math.sin(e)*U;return this.x=p*Math.sin(H),this.y=Math.cos(e)*U,this.z=p*Math.cos(H),this}setFromCylindrical(U){return this.setFromCylindricalCoords(U.radius,U.theta,U.y)}setFromCylindricalCoords(U,e,H){return this.x=U*Math.sin(e),this.y=H,this.z=U*Math.cos(e),this}setFromMatrixPosition(U){let e=U.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(U){let e=this.setFromMatrixColumn(U,0).length(),H=this.setFromMatrixColumn(U,1).length(),p=this.setFromMatrixColumn(U,2).length();return this.x=e,this.y=H,this.z=p,this}setFromMatrixColumn(U,e){return this.fromArray(U.elements,e*4)}setFromMatrix3Column(U,e){return this.fromArray(U.elements,e*3)}setFromEuler(U){return this.x=U._x,this.y=U._y,this.z=U._z,this}setFromColor(U){return this.x=U.r,this.y=U.g,this.z=U.b,this}equals(U){return U.x===this.x&&U.y===this.y&&U.z===this.z}fromArray(U,e=0){return this.x=U[e],this.y=U[e+1],this.z=U[e+2],this}toArray(U=[],e=0){return U[e]=this.x,U[e+1]=this.y,U[e+2]=this.z,U}fromBufferAttribute(U,e){return this.x=U.getX(e),this.y=U.getY(e),this.z=U.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let U=Math.random()*Math.PI*2,e=Math.random()*2-1,H=Math.sqrt(1-e*e);return this.x=H*Math.cos(U),this.y=e,this.z=H*Math.sin(U),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Y1=new E,D8=new V3,y0=class t{constructor(U,e,H,p,o,n,i,a,s){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],U!==void 0&&this.set(U,e,H,p,o,n,i,a,s)}set(U,e,H,p,o,n,i,a,s){let w=this.elements;return w[0]=U,w[1]=p,w[2]=i,w[3]=e,w[4]=o,w[5]=a,w[6]=H,w[7]=n,w[8]=s,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(U){let e=this.elements,H=U.elements;return e[0]=H[0],e[1]=H[1],e[2]=H[2],e[3]=H[3],e[4]=H[4],e[5]=H[5],e[6]=H[6],e[7]=H[7],e[8]=H[8],this}extractBasis(U,e,H){return U.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),H.setFromMatrix3Column(this,2),this}setFromMatrix4(U){let e=U.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(U){return this.multiplyMatrices(this,U)}premultiply(U){return this.multiplyMatrices(U,this)}multiplyMatrices(U,e){let H=U.elements,p=e.elements,o=this.elements,n=H[0],i=H[3],a=H[6],s=H[1],w=H[4],r=H[7],B=H[2],x=H[5],g=H[8],P=p[0],$=p[3],h=p[6],D=p[1],l=p[4],_=p[7],X=p[2],O=p[5],m=p[8];return o[0]=n*P+i*D+a*X,o[3]=n*$+i*l+a*O,o[6]=n*h+i*_+a*m,o[1]=s*P+w*D+r*X,o[4]=s*$+w*l+r*O,o[7]=s*h+w*_+r*m,o[2]=B*P+x*D+g*X,o[5]=B*$+x*l+g*O,o[8]=B*h+x*_+g*m,this}multiplyScalar(U){let e=this.elements;return e[0]*=U,e[3]*=U,e[6]*=U,e[1]*=U,e[4]*=U,e[7]*=U,e[2]*=U,e[5]*=U,e[8]*=U,this}determinant(){let U=this.elements,e=U[0],H=U[1],p=U[2],o=U[3],n=U[4],i=U[5],a=U[6],s=U[7],w=U[8];return e*n*w-e*i*s-H*o*w+H*i*a+p*o*s-p*n*a}invert(){let U=this.elements,e=U[0],H=U[1],p=U[2],o=U[3],n=U[4],i=U[5],a=U[6],s=U[7],w=U[8],r=w*n-i*s,B=i*a-w*o,x=s*o-n*a,g=e*r+H*B+p*x;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/g;return U[0]=r*P,U[1]=(p*s-w*H)*P,U[2]=(i*H-p*n)*P,U[3]=B*P,U[4]=(w*e-p*a)*P,U[5]=(p*o-i*e)*P,U[6]=x*P,U[7]=(H*a-s*e)*P,U[8]=(n*e-H*o)*P,this}transpose(){let U,e=this.elements;return U=e[1],e[1]=e[3],e[3]=U,U=e[2],e[2]=e[6],e[6]=U,U=e[5],e[5]=e[7],e[7]=U,this}getNormalMatrix(U){return this.setFromMatrix4(U).invert().transpose()}transposeIntoArray(U){let e=this.elements;return U[0]=e[0],U[1]=e[3],U[2]=e[6],U[3]=e[1],U[4]=e[4],U[5]=e[7],U[6]=e[2],U[7]=e[5],U[8]=e[8],this}setUvTransform(U,e,H,p,o,n,i){let a=Math.cos(o),s=Math.sin(o);return this.set(H*a,H*s,-H*(a*n+s*i)+n+U,-p*s,p*a,-p*(-s*n+a*i)+i+e,0,0,1),this}scale(U,e){return this.premultiply(J1.makeScale(U,e)),this}rotate(U){return this.premultiply(J1.makeRotation(-U)),this}translate(U,e){return this.premultiply(J1.makeTranslation(U,e)),this}makeTranslation(U,e){return U.isVector2?this.set(1,0,U.x,0,1,U.y,0,0,1):this.set(1,0,U,0,1,e,0,0,1),this}makeRotation(U){let e=Math.cos(U),H=Math.sin(U);return this.set(e,-H,0,H,e,0,0,0,1),this}makeScale(U,e){return this.set(U,0,0,0,e,0,0,0,1),this}equals(U){let e=this.elements,H=U.elements;for(let p=0;p<9;p++)if(e[p]!==H[p])return!1;return!0}fromArray(U,e=0){for(let H=0;H<9;H++)this.elements[H]=U[H+e];return this}toArray(U=[],e=0){let H=this.elements;return U[e]=H[0],U[e+1]=H[1],U[e+2]=H[2],U[e+3]=H[3],U[e+4]=H[4],U[e+5]=H[5],U[e+6]=H[6],U[e+7]=H[7],U[e+8]=H[8],U}clone(){return new this.constructor().fromArray(this.elements)}},J1=new y0;l8={};G8=new y0().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),u8=new y0().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);I0=va();Gp=class{static getDataURL(U,e="image/png"){if(/^data:/i.test(U.src)||typeof HTMLCanvasElement>"u")return U.src;let H;if(U instanceof HTMLCanvasElement)H=U;else{HH===void 0&&(HH=_H("canvas")),HH.width=U.width,HH.height=U.height;let p=HH.getContext("2d");U instanceof ImageData?p.putImageData(U,0,0):p.drawImage(U,0,0,U.width,U.height),H=HH}return H.toDataURL(e)}static sRGBToLinear(U){if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap){let e=_H("canvas");e.width=U.width,e.height=U.height;let H=e.getContext("2d");H.drawImage(U,0,0,U.width,U.height);let p=H.getImageData(0,0,U.width,U.height),o=p.data;for(let n=0;n<o.length;n++)o[n]=YU(o[n]/255)*255;return H.putImageData(p,0,0),e}else if(U.data){let e=U.data.slice(0);for(let H=0;H<e.length;H++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[H]=Math.floor(YU(e[H]/255)*255):e[H]=YU(e[H]);return{data:e,width:U.width,height:U.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),U}},Fa=0,DH=class{constructor(U=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fa++}),this.uuid=GU(),this.data=U,this.dataReady=!0,this.version=0}getSize(U){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?U.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?U.set(e.displayHeight,e.displayWidth,0):e!==null?U.set(e.width,e.height,e.depth||0):U.set(0,0,0),U}set needsUpdate(U){U===!0&&this.version++}toJSON(U){let e=U===void 0||typeof U=="string";if(!e&&U.images[this.uuid]!==void 0)return U.images[this.uuid];let H={uuid:this.uuid,url:""},p=this.data;if(p!==null){let o;if(Array.isArray(p)){o=[];for(let n=0,i=p.length;n<i;n++)p[n].isDataTexture?o.push(K1(p[n].image)):o.push(K1(p[n]))}else o=K1(p);H.url=o}return e||(U.images[this.uuid]=H),H}};Ra=0,q1=new E,l3=class t extends TU{constructor(U=t.DEFAULT_IMAGE,e=t.DEFAULT_MAPPING,H=EU,p=EU,o=b3,n=aU,i=sU,a=OU,s=t.DEFAULT_ANISOTROPY,w=pe){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ra++}),this.uuid=GU(),this.name="",this.source=new DH(U),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=H,this.wrapT=p,this.magFilter=o,this.minFilter=n,this.anisotropy=s,this.format=i,this.internalFormat=null,this.type=a,this.offset=new O0(0,0),this.repeat=new O0(1,1),this.center=new O0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new y0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=w,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(U&&U.depth&&U.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(q1).x}get height(){return this.source.getSize(q1).y}get depth(){return this.source.getSize(q1).z}get image(){return this.source.data}set image(U=null){this.source.data=U}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(U,e){this.updateRanges.push({start:U,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(U){return this.name=U.name,this.source=U.source,this.mipmaps=U.mipmaps.slice(0),this.mapping=U.mapping,this.channel=U.channel,this.wrapS=U.wrapS,this.wrapT=U.wrapT,this.magFilter=U.magFilter,this.minFilter=U.minFilter,this.anisotropy=U.anisotropy,this.format=U.format,this.internalFormat=U.internalFormat,this.type=U.type,this.offset.copy(U.offset),this.repeat.copy(U.repeat),this.center.copy(U.center),this.rotation=U.rotation,this.matrixAutoUpdate=U.matrixAutoUpdate,this.matrix.copy(U.matrix),this.generateMipmaps=U.generateMipmaps,this.premultiplyAlpha=U.premultiplyAlpha,this.flipY=U.flipY,this.unpackAlignment=U.unpackAlignment,this.colorSpace=U.colorSpace,this.renderTarget=U.renderTarget,this.isRenderTargetTexture=U.isRenderTargetTexture,this.isArrayTexture=U.isArrayTexture,this.userData=JSON.parse(JSON.stringify(U.userData)),this.needsUpdate=!0,this}setValues(U){for(let e in U){let H=U[e];if(H===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let p=this[e];if(p===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}p&&H&&p.isVector2&&H.isVector2||p&&H&&p.isVector3&&H.isVector3||p&&H&&p.isMatrix3&&H.isMatrix3?p.copy(H):this[e]=H}}toJSON(U){let e=U===void 0||typeof U=="string";if(!e&&U.textures[this.uuid]!==void 0)return U.textures[this.uuid];let H={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(U).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(H.userData=this.userData),e||(U.textures[this.uuid]=H),H}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(U){if(this.mapping!==C7)return U;if(U.applyMatrix3(this.matrix),U.x<0||U.x>1)switch(this.wrapS){case bU:U.x=U.x-Math.floor(U.x);break;case EU:U.x=U.x<0?0:1;break;case PH:Math.abs(Math.floor(U.x)%2)===1?U.x=Math.ceil(U.x)-U.x:U.x=U.x-Math.floor(U.x);break}if(U.y<0||U.y>1)switch(this.wrapT){case bU:U.y=U.y-Math.floor(U.y);break;case EU:U.y=U.y<0?0:1;break;case PH:Math.abs(Math.floor(U.y)%2)===1?U.y=Math.ceil(U.y)-U.y:U.y=U.y-Math.floor(U.y);break}return this.flipY&&(U.y=1-U.y),U}set needsUpdate(U){U===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(U){U===!0&&this.pmremVersion++}};l3.DEFAULT_IMAGE=null;l3.DEFAULT_MAPPING=C7;l3.DEFAULT_ANISOTROPY=1;z0=class t{constructor(U=0,e=0,H=0,p=1){t.prototype.isVector4=!0,this.x=U,this.y=e,this.z=H,this.w=p}get width(){return this.z}set width(U){this.z=U}get height(){return this.w}set height(U){this.w=U}set(U,e,H,p){return this.x=U,this.y=e,this.z=H,this.w=p,this}setScalar(U){return this.x=U,this.y=U,this.z=U,this.w=U,this}setX(U){return this.x=U,this}setY(U){return this.y=U,this}setZ(U){return this.z=U,this}setW(U){return this.w=U,this}setComponent(U,e){switch(U){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+U)}return this}getComponent(U){switch(U){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+U)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(U){return this.x=U.x,this.y=U.y,this.z=U.z,this.w=U.w!==void 0?U.w:1,this}add(U){return this.x+=U.x,this.y+=U.y,this.z+=U.z,this.w+=U.w,this}addScalar(U){return this.x+=U,this.y+=U,this.z+=U,this.w+=U,this}addVectors(U,e){return this.x=U.x+e.x,this.y=U.y+e.y,this.z=U.z+e.z,this.w=U.w+e.w,this}addScaledVector(U,e){return this.x+=U.x*e,this.y+=U.y*e,this.z+=U.z*e,this.w+=U.w*e,this}sub(U){return this.x-=U.x,this.y-=U.y,this.z-=U.z,this.w-=U.w,this}subScalar(U){return this.x-=U,this.y-=U,this.z-=U,this.w-=U,this}subVectors(U,e){return this.x=U.x-e.x,this.y=U.y-e.y,this.z=U.z-e.z,this.w=U.w-e.w,this}multiply(U){return this.x*=U.x,this.y*=U.y,this.z*=U.z,this.w*=U.w,this}multiplyScalar(U){return this.x*=U,this.y*=U,this.z*=U,this.w*=U,this}applyMatrix4(U){let e=this.x,H=this.y,p=this.z,o=this.w,n=U.elements;return this.x=n[0]*e+n[4]*H+n[8]*p+n[12]*o,this.y=n[1]*e+n[5]*H+n[9]*p+n[13]*o,this.z=n[2]*e+n[6]*H+n[10]*p+n[14]*o,this.w=n[3]*e+n[7]*H+n[11]*p+n[15]*o,this}divide(U){return this.x/=U.x,this.y/=U.y,this.z/=U.z,this.w/=U.w,this}divideScalar(U){return this.multiplyScalar(1/U)}setAxisAngleFromQuaternion(U){this.w=2*Math.acos(U.w);let e=Math.sqrt(1-U.w*U.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=U.x/e,this.y=U.y/e,this.z=U.z/e),this}setAxisAngleFromRotationMatrix(U){let e,H,p,o,a=U.elements,s=a[0],w=a[4],r=a[8],B=a[1],x=a[5],g=a[9],P=a[2],$=a[6],h=a[10];if(Math.abs(w-B)<.01&&Math.abs(r-P)<.01&&Math.abs(g-$)<.01){if(Math.abs(w+B)<.1&&Math.abs(r+P)<.1&&Math.abs(g+$)<.1&&Math.abs(s+x+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let l=(s+1)/2,_=(x+1)/2,X=(h+1)/2,O=(w+B)/4,m=(r+P)/4,S=(g+$)/4;return l>_&&l>X?l<.01?(H=0,p=.707106781,o=.707106781):(H=Math.sqrt(l),p=O/H,o=m/H):_>X?_<.01?(H=.707106781,p=0,o=.707106781):(p=Math.sqrt(_),H=O/p,o=S/p):X<.01?(H=.707106781,p=.707106781,o=0):(o=Math.sqrt(X),H=m/o,p=S/o),this.set(H,p,o,e),this}let D=Math.sqrt(($-g)*($-g)+(r-P)*(r-P)+(B-w)*(B-w));return Math.abs(D)<.001&&(D=1),this.x=($-g)/D,this.y=(r-P)/D,this.z=(B-w)/D,this.w=Math.acos((s+x+h-1)/2),this}setFromMatrixPosition(U){let e=U.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(U){return this.x=Math.min(this.x,U.x),this.y=Math.min(this.y,U.y),this.z=Math.min(this.z,U.z),this.w=Math.min(this.w,U.w),this}max(U){return this.x=Math.max(this.x,U.x),this.y=Math.max(this.y,U.y),this.z=Math.max(this.z,U.z),this.w=Math.max(this.w,U.w),this}clamp(U,e){return this.x=R0(this.x,U.x,e.x),this.y=R0(this.y,U.y,e.y),this.z=R0(this.z,U.z,e.z),this.w=R0(this.w,U.w,e.w),this}clampScalar(U,e){return this.x=R0(this.x,U,e),this.y=R0(this.y,U,e),this.z=R0(this.z,U,e),this.w=R0(this.w,U,e),this}clampLength(U,e){let H=this.length();return this.divideScalar(H||1).multiplyScalar(R0(H,U,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(U){return this.x*U.x+this.y*U.y+this.z*U.z+this.w*U.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(U){return this.normalize().multiplyScalar(U)}lerp(U,e){return this.x+=(U.x-this.x)*e,this.y+=(U.y-this.y)*e,this.z+=(U.z-this.z)*e,this.w+=(U.w-this.w)*e,this}lerpVectors(U,e,H){return this.x=U.x+(e.x-U.x)*H,this.y=U.y+(e.y-U.y)*H,this.z=U.z+(e.z-U.z)*H,this.w=U.w+(e.w-U.w)*H,this}equals(U){return U.x===this.x&&U.y===this.y&&U.z===this.z&&U.w===this.w}fromArray(U,e=0){return this.x=U[e],this.y=U[e+1],this.z=U[e+2],this.w=U[e+3],this}toArray(U=[],e=0){return U[e]=this.x,U[e+1]=this.y,U[e+2]=this.z,U[e+3]=this.w,U}fromBufferAttribute(U,e){return this.x=U.getX(e),this.y=U.getY(e),this.z=U.getZ(e),this.w=U.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},up=class extends TU{constructor(U=1,e=1,H={}){super(),H=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:b3,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},H),this.isRenderTarget=!0,this.width=U,this.height=e,this.depth=H.depth,this.scissor=new z0(0,0,U,e),this.scissorTest=!1,this.viewport=new z0(0,0,U,e);let p={width:U,height:e,depth:H.depth},o=new l3(p);this.textures=[];let n=H.count;for(let i=0;i<n;i++)this.textures[i]=o.clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(H),this.depthBuffer=H.depthBuffer,this.stencilBuffer=H.stencilBuffer,this.resolveDepthBuffer=H.resolveDepthBuffer,this.resolveStencilBuffer=H.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=H.depthTexture,this.samples=H.samples,this.multiview=H.multiview}_setTextureOptions(U={}){let e={minFilter:b3,generateMipmaps:!1,flipY:!1,internalFormat:null};U.mapping!==void 0&&(e.mapping=U.mapping),U.wrapS!==void 0&&(e.wrapS=U.wrapS),U.wrapT!==void 0&&(e.wrapT=U.wrapT),U.wrapR!==void 0&&(e.wrapR=U.wrapR),U.magFilter!==void 0&&(e.magFilter=U.magFilter),U.minFilter!==void 0&&(e.minFilter=U.minFilter),U.format!==void 0&&(e.format=U.format),U.type!==void 0&&(e.type=U.type),U.anisotropy!==void 0&&(e.anisotropy=U.anisotropy),U.colorSpace!==void 0&&(e.colorSpace=U.colorSpace),U.flipY!==void 0&&(e.flipY=U.flipY),U.generateMipmaps!==void 0&&(e.generateMipmaps=U.generateMipmaps),U.internalFormat!==void 0&&(e.internalFormat=U.internalFormat);for(let H=0;H<this.textures.length;H++)this.textures[H].setValues(e)}get texture(){return this.textures[0]}set texture(U){this.textures[0]=U}set depthTexture(U){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),U!==null&&(U.renderTarget=this),this._depthTexture=U}get depthTexture(){return this._depthTexture}setSize(U,e,H=1){if(this.width!==U||this.height!==e||this.depth!==H){this.width=U,this.height=e,this.depth=H;for(let p=0,o=this.textures.length;p<o;p++)this.textures[p].image.width=U,this.textures[p].image.height=e,this.textures[p].image.depth=H,this.textures[p].isArrayTexture=this.textures[p].image.depth>1;this.dispose()}this.viewport.set(0,0,U,e),this.scissor.set(0,0,U,e)}clone(){return new this.constructor().copy(this)}copy(U){this.width=U.width,this.height=U.height,this.depth=U.depth,this.scissor.copy(U.scissor),this.scissorTest=U.scissorTest,this.viewport.copy(U.viewport),this.textures.length=0;for(let e=0,H=U.textures.length;e<H;e++){this.textures[e]=U.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let p=Object.assign({},U.textures[e].image);this.textures[e].source=new DH(p)}return this.depthBuffer=U.depthBuffer,this.stencilBuffer=U.stencilBuffer,this.resolveDepthBuffer=U.resolveDepthBuffer,this.resolveStencilBuffer=U.resolveStencilBuffer,U.depthTexture!==null&&(this.depthTexture=U.depthTexture.clone()),this.samples=U.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yU=class extends up{constructor(U=1,e=1,H={}){super(U,e,H),this.isWebGLRenderTarget=!0}},wt=class extends l3{constructor(U=null,e=1,H=1,p=1){super(null),this.isDataArrayTexture=!0,this.image={data:U,width:e,height:H,depth:p},this.magFilter=A3,this.minFilter=A3,this.wrapR=EU,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(U){this.layerUpdates.add(U)}clearLayerUpdates(){this.layerUpdates.clear()}},dp=class extends l3{constructor(U=null,e=1,H=1,p=1){super(null),this.isData3DTexture=!0,this.image={data:U,width:e,height:H,depth:p},this.magFilter=A3,this.minFilter=A3,this.wrapR=EU,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nU=class{constructor(U=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=U,this.max=e}set(U,e){return this.min.copy(U),this.max.copy(e),this}setFromArray(U){this.makeEmpty();for(let e=0,H=U.length;e<H;e+=3)this.expandByPoint(PU.fromArray(U,e));return this}setFromBufferAttribute(U){this.makeEmpty();for(let e=0,H=U.count;e<H;e++)this.expandByPoint(PU.fromBufferAttribute(U,e));return this}setFromPoints(U){this.makeEmpty();for(let e=0,H=U.length;e<H;e++)this.expandByPoint(U[e]);return this}setFromCenterAndSize(U,e){let H=PU.copy(e).multiplyScalar(.5);return this.min.copy(U).sub(H),this.max.copy(U).add(H),this}setFromObject(U,e=!1){return this.makeEmpty(),this.expandByObject(U,e)}clone(){return new this.constructor().copy(this)}copy(U){return this.min.copy(U.min),this.max.copy(U.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(U){return this.isEmpty()?U.set(0,0,0):U.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(U){return this.isEmpty()?U.set(0,0,0):U.subVectors(this.max,this.min)}expandByPoint(U){return this.min.min(U),this.max.max(U),this}expandByVector(U){return this.min.sub(U),this.max.add(U),this}expandByScalar(U){return this.min.addScalar(-U),this.max.addScalar(U),this}expandByObject(U,e=!1){U.updateWorldMatrix(!1,!1);let H=U.geometry;if(H!==void 0){let o=H.getAttribute("position");if(e===!0&&o!==void 0&&U.isInstancedMesh!==!0)for(let n=0,i=o.count;n<i;n++)U.isMesh===!0?U.getVertexPosition(n,PU):PU.fromBufferAttribute(o,n),PU.applyMatrix4(U.matrixWorld),this.expandByPoint(PU);else U.boundingBox!==void 0?(U.boundingBox===null&&U.computeBoundingBox(),kt.copy(U.boundingBox)):(H.boundingBox===null&&H.computeBoundingBox(),kt.copy(H.boundingBox)),kt.applyMatrix4(U.matrixWorld),this.union(kt)}let p=U.children;for(let o=0,n=p.length;o<n;o++)this.expandByObject(p[o],e);return this}containsPoint(U){return U.x>=this.min.x&&U.x<=this.max.x&&U.y>=this.min.y&&U.y<=this.max.y&&U.z>=this.min.z&&U.z<=this.max.z}containsBox(U){return this.min.x<=U.min.x&&U.max.x<=this.max.x&&this.min.y<=U.min.y&&U.max.y<=this.max.y&&this.min.z<=U.min.z&&U.max.z<=this.max.z}getParameter(U,e){return e.set((U.x-this.min.x)/(this.max.x-this.min.x),(U.y-this.min.y)/(this.max.y-this.min.y),(U.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(U){return U.max.x>=this.min.x&&U.min.x<=this.max.x&&U.max.y>=this.min.y&&U.min.y<=this.max.y&&U.max.z>=this.min.z&&U.min.z<=this.max.z}intersectsSphere(U){return this.clampPoint(U.center,PU),PU.distanceToSquared(U.center)<=U.radius*U.radius}intersectsPlane(U){let e,H;return U.normal.x>0?(e=U.normal.x*this.min.x,H=U.normal.x*this.max.x):(e=U.normal.x*this.max.x,H=U.normal.x*this.min.x),U.normal.y>0?(e+=U.normal.y*this.min.y,H+=U.normal.y*this.max.y):(e+=U.normal.y*this.max.y,H+=U.normal.y*this.min.y),U.normal.z>0?(e+=U.normal.z*this.min.z,H+=U.normal.z*this.max.z):(e+=U.normal.z*this.max.z,H+=U.normal.z*this.min.z),e<=-U.constant&&H>=-U.constant}intersectsTriangle(U){if(this.isEmpty())return!1;this.getCenter(qH),Yt.subVectors(this.max,qH),tH.subVectors(U.a,qH),pH.subVectors(U.b,qH),oH.subVectors(U.c,qH),ne.subVectors(pH,tH),ie.subVectors(oH,pH),Oe.subVectors(tH,oH);let e=[0,-ne.z,ne.y,0,-ie.z,ie.y,0,-Oe.z,Oe.y,ne.z,0,-ne.x,ie.z,0,-ie.x,Oe.z,0,-Oe.x,-ne.y,ne.x,0,-ie.y,ie.x,0,-Oe.y,Oe.x,0];return!U7(e,tH,pH,oH,Yt)||(e=[1,0,0,0,1,0,0,0,1],!U7(e,tH,pH,oH,Yt))?!1:(Jt.crossVectors(ne,ie),e=[Jt.x,Jt.y,Jt.z],U7(e,tH,pH,oH,Yt))}clampPoint(U,e){return e.copy(U).clamp(this.min,this.max)}distanceToPoint(U){return this.clampPoint(U,PU).distanceTo(U)}getBoundingSphere(U){return this.isEmpty()?U.makeEmpty():(this.getCenter(U.center),U.radius=this.getSize(PU).length()*.5),U}intersect(U){return this.min.max(U.min),this.max.min(U.max),this.isEmpty()&&this.makeEmpty(),this}union(U){return this.min.min(U.min),this.max.max(U.max),this}applyMatrix4(U){return this.isEmpty()?this:(VU[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(U),VU[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(U),VU[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(U),VU[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(U),VU[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(U),VU[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(U),VU[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(U),VU[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(U),this.setFromPoints(VU),this)}translate(U){return this.min.add(U),this.max.add(U),this}equals(U){return U.min.equals(this.min)&&U.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(U){return this.min.fromArray(U.min),this.max.fromArray(U.max),this}},VU=[new E,new E,new E,new E,new E,new E,new E,new E],PU=new E,kt=new nU,tH=new E,pH=new E,oH=new E,ne=new E,ie=new E,Oe=new E,qH=new E,Yt=new E,Jt=new E,We=new E;Ca=new nU,Ut=new E,e7=new E,Z3=class{constructor(U=new E,e=-1){this.isSphere=!0,this.center=U,this.radius=e}set(U,e){return this.center.copy(U),this.radius=e,this}setFromPoints(U,e){let H=this.center;e!==void 0?H.copy(e):Ca.setFromPoints(U).getCenter(H);let p=0;for(let o=0,n=U.length;o<n;o++)p=Math.max(p,H.distanceToSquared(U[o]));return this.radius=Math.sqrt(p),this}copy(U){return this.center.copy(U.center),this.radius=U.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(U){return U.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(U){return U.distanceTo(this.center)-this.radius}intersectsSphere(U){let e=this.radius+U.radius;return U.center.distanceToSquared(this.center)<=e*e}intersectsBox(U){return U.intersectsSphere(this)}intersectsPlane(U){return Math.abs(U.distanceToPoint(this.center))<=this.radius}clampPoint(U,e){let H=this.center.distanceToSquared(U);return e.copy(U),H>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(U){return this.isEmpty()?(U.makeEmpty(),U):(U.set(this.center,this.center),U.expandByScalar(this.radius),U)}applyMatrix4(U){return this.center.applyMatrix4(U),this.radius=this.radius*U.getMaxScaleOnAxis(),this}translate(U){return this.center.add(U),this}expandByPoint(U){if(this.isEmpty())return this.center.copy(U),this.radius=0,this;Ut.subVectors(U,this.center);let e=Ut.lengthSq();if(e>this.radius*this.radius){let H=Math.sqrt(e),p=(H-this.radius)*.5;this.center.addScaledVector(Ut,p/H),this.radius+=p}return this}union(U){return U.isEmpty()?this:this.isEmpty()?(this.copy(U),this):(this.center.equals(U.center)===!0?this.radius=Math.max(this.radius,U.radius):(e7.subVectors(U.center,this.center).setLength(U.radius),this.expandByPoint(Ut.copy(U.center).add(e7)),this.expandByPoint(Ut.copy(U.center).sub(e7))),this)}equals(U){return U.center.equals(this.center)&&U.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(U){return this.radius=U.radius,this.center.fromArray(U.center),this}},jU=new E,H7=new E,Kt=new E,ae=new E,t7=new E,qt=new E,p7=new E,JU=class{constructor(U=new E,e=new E(0,0,-1)){this.origin=U,this.direction=e}set(U,e){return this.origin.copy(U),this.direction.copy(e),this}copy(U){return this.origin.copy(U.origin),this.direction.copy(U.direction),this}at(U,e){return e.copy(this.origin).addScaledVector(this.direction,U)}lookAt(U){return this.direction.copy(U).sub(this.origin).normalize(),this}recast(U){return this.origin.copy(this.at(U,jU)),this}closestPointToPoint(U,e){e.subVectors(U,this.origin);let H=e.dot(this.direction);return H<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,H)}distanceToPoint(U){return Math.sqrt(this.distanceSqToPoint(U))}distanceSqToPoint(U){let e=jU.subVectors(U,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(U):(jU.copy(this.origin).addScaledVector(this.direction,e),jU.distanceToSquared(U))}distanceSqToSegment(U,e,H,p){H7.copy(U).add(e).multiplyScalar(.5),Kt.copy(e).sub(U).normalize(),ae.copy(this.origin).sub(H7);let o=U.distanceTo(e)*.5,n=-this.direction.dot(Kt),i=ae.dot(this.direction),a=-ae.dot(Kt),s=ae.lengthSq(),w=Math.abs(1-n*n),r,B,x,g;if(w>0)if(r=n*a-i,B=n*i-a,g=o*w,r>=0)if(B>=-g)if(B<=g){let P=1/w;r*=P,B*=P,x=r*(r+n*B+2*i)+B*(n*r+B+2*a)+s}else B=o,r=Math.max(0,-(n*B+i)),x=-r*r+B*(B+2*a)+s;else B=-o,r=Math.max(0,-(n*B+i)),x=-r*r+B*(B+2*a)+s;else B<=-g?(r=Math.max(0,-(-n*o+i)),B=r>0?-o:Math.min(Math.max(-o,-a),o),x=-r*r+B*(B+2*a)+s):B<=g?(r=0,B=Math.min(Math.max(-o,-a),o),x=B*(B+2*a)+s):(r=Math.max(0,-(n*o+i)),B=r>0?o:Math.min(Math.max(-o,-a),o),x=-r*r+B*(B+2*a)+s);else B=n>0?-o:o,r=Math.max(0,-(n*B+i)),x=-r*r+B*(B+2*a)+s;return H&&H.copy(this.origin).addScaledVector(this.direction,r),p&&p.copy(H7).addScaledVector(Kt,B),x}intersectSphere(U,e){jU.subVectors(U.center,this.origin);let H=jU.dot(this.direction),p=jU.dot(jU)-H*H,o=U.radius*U.radius;if(p>o)return null;let n=Math.sqrt(o-p),i=H-n,a=H+n;return a<0?null:i<0?this.at(a,e):this.at(i,e)}intersectsSphere(U){return U.radius<0?!1:this.distanceSqToPoint(U.center)<=U.radius*U.radius}distanceToPlane(U){let e=U.normal.dot(this.direction);if(e===0)return U.distanceToPoint(this.origin)===0?0:null;let H=-(this.origin.dot(U.normal)+U.constant)/e;return H>=0?H:null}intersectPlane(U,e){let H=this.distanceToPlane(U);return H===null?null:this.at(H,e)}intersectsPlane(U){let e=U.distanceToPoint(this.origin);return e===0||U.normal.dot(this.direction)*e<0}intersectBox(U,e){let H,p,o,n,i,a,s=1/this.direction.x,w=1/this.direction.y,r=1/this.direction.z,B=this.origin;return s>=0?(H=(U.min.x-B.x)*s,p=(U.max.x-B.x)*s):(H=(U.max.x-B.x)*s,p=(U.min.x-B.x)*s),w>=0?(o=(U.min.y-B.y)*w,n=(U.max.y-B.y)*w):(o=(U.max.y-B.y)*w,n=(U.min.y-B.y)*w),H>n||o>p||((o>H||isNaN(H))&&(H=o),(n<p||isNaN(p))&&(p=n),r>=0?(i=(U.min.z-B.z)*r,a=(U.max.z-B.z)*r):(i=(U.max.z-B.z)*r,a=(U.min.z-B.z)*r),H>a||i>p)||((i>H||H!==H)&&(H=i),(a<p||p!==p)&&(p=a),p<0)?null:this.at(H>=0?H:p,e)}intersectsBox(U){return this.intersectBox(U,jU)!==null}intersectTriangle(U,e,H,p,o){t7.subVectors(e,U),qt.subVectors(H,U),p7.crossVectors(t7,qt);let n=this.direction.dot(p7),i;if(n>0){if(p)return null;i=1}else if(n<0)i=-1,n=-n;else return null;ae.subVectors(this.origin,U);let a=i*this.direction.dot(qt.crossVectors(ae,qt));if(a<0)return null;let s=i*this.direction.dot(t7.cross(ae));if(s<0||a+s>n)return null;let w=-i*ae.dot(p7);return w<0?null:this.at(w/n,o)}applyMatrix4(U){return this.origin.applyMatrix4(U),this.direction.transformDirection(U),this}equals(U){return U.origin.equals(this.origin)&&U.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Q0=class t{constructor(U,e,H,p,o,n,i,a,s,w,r,B,x,g,P,$){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],U!==void 0&&this.set(U,e,H,p,o,n,i,a,s,w,r,B,x,g,P,$)}set(U,e,H,p,o,n,i,a,s,w,r,B,x,g,P,$){let h=this.elements;return h[0]=U,h[4]=e,h[8]=H,h[12]=p,h[1]=o,h[5]=n,h[9]=i,h[13]=a,h[2]=s,h[6]=w,h[10]=r,h[14]=B,h[3]=x,h[7]=g,h[11]=P,h[15]=$,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(U){let e=this.elements,H=U.elements;return e[0]=H[0],e[1]=H[1],e[2]=H[2],e[3]=H[3],e[4]=H[4],e[5]=H[5],e[6]=H[6],e[7]=H[7],e[8]=H[8],e[9]=H[9],e[10]=H[10],e[11]=H[11],e[12]=H[12],e[13]=H[13],e[14]=H[14],e[15]=H[15],this}copyPosition(U){let e=this.elements,H=U.elements;return e[12]=H[12],e[13]=H[13],e[14]=H[14],this}setFromMatrix3(U){let e=U.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(U,e,H){return U.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),H.setFromMatrixColumn(this,2),this}makeBasis(U,e,H){return this.set(U.x,e.x,H.x,0,U.y,e.y,H.y,0,U.z,e.z,H.z,0,0,0,0,1),this}extractRotation(U){let e=this.elements,H=U.elements,p=1/nH.setFromMatrixColumn(U,0).length(),o=1/nH.setFromMatrixColumn(U,1).length(),n=1/nH.setFromMatrixColumn(U,2).length();return e[0]=H[0]*p,e[1]=H[1]*p,e[2]=H[2]*p,e[3]=0,e[4]=H[4]*o,e[5]=H[5]*o,e[6]=H[6]*o,e[7]=0,e[8]=H[8]*n,e[9]=H[9]*n,e[10]=H[10]*n,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(U){let e=this.elements,H=U.x,p=U.y,o=U.z,n=Math.cos(H),i=Math.sin(H),a=Math.cos(p),s=Math.sin(p),w=Math.cos(o),r=Math.sin(o);if(U.order==="XYZ"){let B=n*w,x=n*r,g=i*w,P=i*r;e[0]=a*w,e[4]=-a*r,e[8]=s,e[1]=x+g*s,e[5]=B-P*s,e[9]=-i*a,e[2]=P-B*s,e[6]=g+x*s,e[10]=n*a}else if(U.order==="YXZ"){let B=a*w,x=a*r,g=s*w,P=s*r;e[0]=B+P*i,e[4]=g*i-x,e[8]=n*s,e[1]=n*r,e[5]=n*w,e[9]=-i,e[2]=x*i-g,e[6]=P+B*i,e[10]=n*a}else if(U.order==="ZXY"){let B=a*w,x=a*r,g=s*w,P=s*r;e[0]=B-P*i,e[4]=-n*r,e[8]=g+x*i,e[1]=x+g*i,e[5]=n*w,e[9]=P-B*i,e[2]=-n*s,e[6]=i,e[10]=n*a}else if(U.order==="ZYX"){let B=n*w,x=n*r,g=i*w,P=i*r;e[0]=a*w,e[4]=g*s-x,e[8]=B*s+P,e[1]=a*r,e[5]=P*s+B,e[9]=x*s-g,e[2]=-s,e[6]=i*a,e[10]=n*a}else if(U.order==="YZX"){let B=n*a,x=n*s,g=i*a,P=i*s;e[0]=a*w,e[4]=P-B*r,e[8]=g*r+x,e[1]=r,e[5]=n*w,e[9]=-i*w,e[2]=-s*w,e[6]=x*r+g,e[10]=B-P*r}else if(U.order==="XZY"){let B=n*a,x=n*s,g=i*a,P=i*s;e[0]=a*w,e[4]=-r,e[8]=s*w,e[1]=B*r+P,e[5]=n*w,e[9]=x*r-g,e[2]=g*r-x,e[6]=i*w,e[10]=P*r+B}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(U){return this.compose(Ma,U,La)}lookAt(U,e,H){let p=this.elements;return pU.subVectors(U,e),pU.lengthSq()===0&&(pU.z=1),pU.normalize(),se.crossVectors(H,pU),se.lengthSq()===0&&(Math.abs(H.z)===1?pU.x+=1e-4:pU.z+=1e-4,pU.normalize(),se.crossVectors(H,pU)),se.normalize(),Up.crossVectors(pU,se),p[0]=se.x,p[4]=Up.x,p[8]=pU.x,p[1]=se.y,p[5]=Up.y,p[9]=pU.y,p[2]=se.z,p[6]=Up.z,p[10]=pU.z,this}multiply(U){return this.multiplyMatrices(this,U)}premultiply(U){return this.multiplyMatrices(U,this)}multiplyMatrices(U,e){let H=U.elements,p=e.elements,o=this.elements,n=H[0],i=H[4],a=H[8],s=H[12],w=H[1],r=H[5],B=H[9],x=H[13],g=H[2],P=H[6],$=H[10],h=H[14],D=H[3],l=H[7],_=H[11],X=H[15],O=p[0],m=p[4],S=p[8],u=p[12],G=p[1],A=p[5],R=p[9],M=p[13],j=p[2],Z=p[6],V=p[10],e0=p[14],C=p[3],o0=p[7],s0=p[11],l0=p[15];return o[0]=n*O+i*G+a*j+s*C,o[4]=n*m+i*A+a*Z+s*o0,o[8]=n*S+i*R+a*V+s*s0,o[12]=n*u+i*M+a*e0+s*l0,o[1]=w*O+r*G+B*j+x*C,o[5]=w*m+r*A+B*Z+x*o0,o[9]=w*S+r*R+B*V+x*s0,o[13]=w*u+r*M+B*e0+x*l0,o[2]=g*O+P*G+$*j+h*C,o[6]=g*m+P*A+$*Z+h*o0,o[10]=g*S+P*R+$*V+h*s0,o[14]=g*u+P*M+$*e0+h*l0,o[3]=D*O+l*G+_*j+X*C,o[7]=D*m+l*A+_*Z+X*o0,o[11]=D*S+l*R+_*V+X*s0,o[15]=D*u+l*M+_*e0+X*l0,this}multiplyScalar(U){let e=this.elements;return e[0]*=U,e[4]*=U,e[8]*=U,e[12]*=U,e[1]*=U,e[5]*=U,e[9]*=U,e[13]*=U,e[2]*=U,e[6]*=U,e[10]*=U,e[14]*=U,e[3]*=U,e[7]*=U,e[11]*=U,e[15]*=U,this}determinant(){let U=this.elements,e=U[0],H=U[4],p=U[8],o=U[12],n=U[1],i=U[5],a=U[9],s=U[13],w=U[2],r=U[6],B=U[10],x=U[14],g=U[3],P=U[7],$=U[11],h=U[15];return g*(+o*a*r-p*s*r-o*i*B+H*s*B+p*i*x-H*a*x)+P*(+e*a*x-e*s*B+o*n*B-p*n*x+p*s*w-o*a*w)+$*(+e*s*r-e*i*x-o*n*r+H*n*x+o*i*w-H*s*w)+h*(-p*i*w-e*a*r+e*i*B+p*n*r-H*n*B+H*a*w)}transpose(){let U=this.elements,e;return e=U[1],U[1]=U[4],U[4]=e,e=U[2],U[2]=U[8],U[8]=e,e=U[6],U[6]=U[9],U[9]=e,e=U[3],U[3]=U[12],U[12]=e,e=U[7],U[7]=U[13],U[13]=e,e=U[11],U[11]=U[14],U[14]=e,this}setPosition(U,e,H){let p=this.elements;return U.isVector3?(p[12]=U.x,p[13]=U.y,p[14]=U.z):(p[12]=U,p[13]=e,p[14]=H),this}invert(){let U=this.elements,e=U[0],H=U[1],p=U[2],o=U[3],n=U[4],i=U[5],a=U[6],s=U[7],w=U[8],r=U[9],B=U[10],x=U[11],g=U[12],P=U[13],$=U[14],h=U[15],D=r*$*s-P*B*s+P*a*x-i*$*x-r*a*h+i*B*h,l=g*B*s-w*$*s-g*a*x+n*$*x+w*a*h-n*B*h,_=w*P*s-g*r*s+g*i*x-n*P*x-w*i*h+n*r*h,X=g*r*a-w*P*a-g*i*B+n*P*B+w*i*$-n*r*$,O=e*D+H*l+p*_+o*X;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let m=1/O;return U[0]=D*m,U[1]=(P*B*o-r*$*o-P*p*x+H*$*x+r*p*h-H*B*h)*m,U[2]=(i*$*o-P*a*o+P*p*s-H*$*s-i*p*h+H*a*h)*m,U[3]=(r*a*o-i*B*o-r*p*s+H*B*s+i*p*x-H*a*x)*m,U[4]=l*m,U[5]=(w*$*o-g*B*o+g*p*x-e*$*x-w*p*h+e*B*h)*m,U[6]=(g*a*o-n*$*o-g*p*s+e*$*s+n*p*h-e*a*h)*m,U[7]=(n*B*o-w*a*o+w*p*s-e*B*s-n*p*x+e*a*x)*m,U[8]=_*m,U[9]=(g*r*o-w*P*o-g*H*x+e*P*x+w*H*h-e*r*h)*m,U[10]=(n*P*o-g*i*o+g*H*s-e*P*s-n*H*h+e*i*h)*m,U[11]=(w*i*o-n*r*o-w*H*s+e*r*s+n*H*x-e*i*x)*m,U[12]=X*m,U[13]=(w*P*p-g*r*p+g*H*B-e*P*B-w*H*$+e*r*$)*m,U[14]=(g*i*p-n*P*p-g*H*a+e*P*a+n*H*$-e*i*$)*m,U[15]=(n*r*p-w*i*p+w*H*a-e*r*a-n*H*B+e*i*B)*m,this}scale(U){let e=this.elements,H=U.x,p=U.y,o=U.z;return e[0]*=H,e[4]*=p,e[8]*=o,e[1]*=H,e[5]*=p,e[9]*=o,e[2]*=H,e[6]*=p,e[10]*=o,e[3]*=H,e[7]*=p,e[11]*=o,this}getMaxScaleOnAxis(){let U=this.elements,e=U[0]*U[0]+U[1]*U[1]+U[2]*U[2],H=U[4]*U[4]+U[5]*U[5]+U[6]*U[6],p=U[8]*U[8]+U[9]*U[9]+U[10]*U[10];return Math.sqrt(Math.max(e,H,p))}makeTranslation(U,e,H){return U.isVector3?this.set(1,0,0,U.x,0,1,0,U.y,0,0,1,U.z,0,0,0,1):this.set(1,0,0,U,0,1,0,e,0,0,1,H,0,0,0,1),this}makeRotationX(U){let e=Math.cos(U),H=Math.sin(U);return this.set(1,0,0,0,0,e,-H,0,0,H,e,0,0,0,0,1),this}makeRotationY(U){let e=Math.cos(U),H=Math.sin(U);return this.set(e,0,H,0,0,1,0,0,-H,0,e,0,0,0,0,1),this}makeRotationZ(U){let e=Math.cos(U),H=Math.sin(U);return this.set(e,-H,0,0,H,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(U,e){let H=Math.cos(e),p=Math.sin(e),o=1-H,n=U.x,i=U.y,a=U.z,s=o*n,w=o*i;return this.set(s*n+H,s*i-p*a,s*a+p*i,0,s*i+p*a,w*i+H,w*a-p*n,0,s*a-p*i,w*a+p*n,o*a*a+H,0,0,0,0,1),this}makeScale(U,e,H){return this.set(U,0,0,0,0,e,0,0,0,0,H,0,0,0,0,1),this}makeShear(U,e,H,p,o,n){return this.set(1,H,o,0,U,1,n,0,e,p,1,0,0,0,0,1),this}compose(U,e,H){let p=this.elements,o=e._x,n=e._y,i=e._z,a=e._w,s=o+o,w=n+n,r=i+i,B=o*s,x=o*w,g=o*r,P=n*w,$=n*r,h=i*r,D=a*s,l=a*w,_=a*r,X=H.x,O=H.y,m=H.z;return p[0]=(1-(P+h))*X,p[1]=(x+_)*X,p[2]=(g-l)*X,p[3]=0,p[4]=(x-_)*O,p[5]=(1-(B+h))*O,p[6]=($+D)*O,p[7]=0,p[8]=(g+l)*m,p[9]=($-D)*m,p[10]=(1-(B+P))*m,p[11]=0,p[12]=U.x,p[13]=U.y,p[14]=U.z,p[15]=1,this}decompose(U,e,H){let p=this.elements,o=nH.set(p[0],p[1],p[2]).length(),n=nH.set(p[4],p[5],p[6]).length(),i=nH.set(p[8],p[9],p[10]).length();this.determinant()<0&&(o=-o),U.x=p[12],U.y=p[13],U.z=p[14],fU.copy(this);let s=1/o,w=1/n,r=1/i;return fU.elements[0]*=s,fU.elements[1]*=s,fU.elements[2]*=s,fU.elements[4]*=w,fU.elements[5]*=w,fU.elements[6]*=w,fU.elements[8]*=r,fU.elements[9]*=r,fU.elements[10]*=r,e.setFromRotationMatrix(fU),H.x=o,H.y=n,H.z=i,this}makePerspective(U,e,H,p,o,n,i=DU,a=!1){let s=this.elements,w=2*o/(e-U),r=2*o/(H-p),B=(e+U)/(e-U),x=(H+p)/(H-p),g,P;if(a)g=o/(n-o),P=n*o/(n-o);else if(i===DU)g=-(n+o)/(n-o),P=-2*n*o/(n-o);else if(i===rt)g=-n/(n-o),P=-n*o/(n-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+i);return s[0]=w,s[4]=0,s[8]=B,s[12]=0,s[1]=0,s[5]=r,s[9]=x,s[13]=0,s[2]=0,s[6]=0,s[10]=g,s[14]=P,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(U,e,H,p,o,n,i=DU,a=!1){let s=this.elements,w=2/(e-U),r=2/(H-p),B=-(e+U)/(e-U),x=-(H+p)/(H-p),g,P;if(a)g=1/(n-o),P=n/(n-o);else if(i===DU)g=-2/(n-o),P=-(n+o)/(n-o);else if(i===rt)g=-1/(n-o),P=-o/(n-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+i);return s[0]=w,s[4]=0,s[8]=0,s[12]=B,s[1]=0,s[5]=r,s[9]=0,s[13]=x,s[2]=0,s[6]=0,s[10]=g,s[14]=P,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(U){let e=this.elements,H=U.elements;for(let p=0;p<16;p++)if(e[p]!==H[p])return!1;return!0}fromArray(U,e=0){for(let H=0;H<16;H++)this.elements[H]=U[H+e];return this}toArray(U=[],e=0){let H=this.elements;return U[e]=H[0],U[e+1]=H[1],U[e+2]=H[2],U[e+3]=H[3],U[e+4]=H[4],U[e+5]=H[5],U[e+6]=H[6],U[e+7]=H[7],U[e+8]=H[8],U[e+9]=H[9],U[e+10]=H[10],U[e+11]=H[11],U[e+12]=H[12],U[e+13]=H[13],U[e+14]=H[14],U[e+15]=H[15],U}},nH=new E,fU=new Q0,Ma=new E(0,0,0),La=new E(1,1,1),se=new E,Up=new E,pU=new E,d8=new Q0,X8=new V3,dU=class t{constructor(U=0,e=0,H=0,p=t.DEFAULT_ORDER){this.isEuler=!0,this._x=U,this._y=e,this._z=H,this._order=p}get x(){return this._x}set x(U){this._x=U,this._onChangeCallback()}get y(){return this._y}set y(U){this._y=U,this._onChangeCallback()}get z(){return this._z}set z(U){this._z=U,this._onChangeCallback()}get order(){return this._order}set order(U){this._order=U,this._onChangeCallback()}set(U,e,H,p=this._order){return this._x=U,this._y=e,this._z=H,this._order=p,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(U){return this._x=U._x,this._y=U._y,this._z=U._z,this._order=U._order,this._onChangeCallback(),this}setFromRotationMatrix(U,e=this._order,H=!0){let p=U.elements,o=p[0],n=p[4],i=p[8],a=p[1],s=p[5],w=p[9],r=p[2],B=p[6],x=p[10];switch(e){case"XYZ":this._y=Math.asin(R0(i,-1,1)),Math.abs(i)<.9999999?(this._x=Math.atan2(-w,x),this._z=Math.atan2(-n,o)):(this._x=Math.atan2(B,s),this._z=0);break;case"YXZ":this._x=Math.asin(-R0(w,-1,1)),Math.abs(w)<.9999999?(this._y=Math.atan2(i,x),this._z=Math.atan2(a,s)):(this._y=Math.atan2(-r,o),this._z=0);break;case"ZXY":this._x=Math.asin(R0(B,-1,1)),Math.abs(B)<.9999999?(this._y=Math.atan2(-r,x),this._z=Math.atan2(-n,s)):(this._y=0,this._z=Math.atan2(a,o));break;case"ZYX":this._y=Math.asin(-R0(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(B,x),this._z=Math.atan2(a,o)):(this._x=0,this._z=Math.atan2(-n,s));break;case"YZX":this._z=Math.asin(R0(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-w,s),this._y=Math.atan2(-r,o)):(this._x=0,this._y=Math.atan2(i,x));break;case"XZY":this._z=Math.asin(-R0(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(B,s),this._y=Math.atan2(i,o)):(this._x=Math.atan2(-w,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,H===!0&&this._onChangeCallback(),this}setFromQuaternion(U,e,H){return d8.makeRotationFromQuaternion(U),this.setFromRotationMatrix(d8,e,H)}setFromVector3(U,e=this._order){return this.set(U.x,U.y,U.z,e)}reorder(U){return X8.setFromEuler(this),this.setFromQuaternion(X8,U)}equals(U){return U._x===this._x&&U._y===this._y&&U._z===this._z&&U._order===this._order}fromArray(U){return this._x=U[0],this._y=U[1],this._z=U[2],U[3]!==void 0&&(this._order=U[3]),this._onChangeCallback(),this}toArray(U=[],e=0){return U[e]=this._x,U[e+1]=this._y,U[e+2]=this._z,U[e+3]=this._order,U}_onChange(U){return this._onChangeCallback=U,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dU.DEFAULT_ORDER="XYZ";Bt=class{constructor(){this.mask=1}set(U){this.mask=(1<<U|0)>>>0}enable(U){this.mask|=1<<U|0}enableAll(){this.mask=-1}toggle(U){this.mask^=1<<U|0}disable(U){this.mask&=~(1<<U|0)}disableAll(){this.mask=0}test(U){return(this.mask&U.mask)!==0}isEnabled(U){return(this.mask&(1<<U|0))!==0}},Ia=0,O8=new E,iH=new V3,zU=new Q0,ep=new E,et=new E,Va=new E,ja=new V3,W8=new E(1,0,0),m8=new E(0,1,0),E8=new E(0,0,1),A8={type:"added"},za={type:"removed"},aH={type:"childadded",child:null},o7={type:"childremoved",child:null},r3=class t extends TU{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ia++}),this.uuid=GU(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let U=new E,e=new dU,H=new V3,p=new E(1,1,1);function o(){H.setFromEuler(e,!1)}function n(){e.setFromQuaternion(H,void 0,!1)}e._onChange(o),H._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:U},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:H},scale:{configurable:!0,enumerable:!0,value:p},modelViewMatrix:{value:new Q0},normalMatrix:{value:new y0}}),this.matrix=new Q0,this.matrixWorld=new Q0,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(U){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(U),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(U){return this.quaternion.premultiply(U),this}setRotationFromAxisAngle(U,e){this.quaternion.setFromAxisAngle(U,e)}setRotationFromEuler(U){this.quaternion.setFromEuler(U,!0)}setRotationFromMatrix(U){this.quaternion.setFromRotationMatrix(U)}setRotationFromQuaternion(U){this.quaternion.copy(U)}rotateOnAxis(U,e){return iH.setFromAxisAngle(U,e),this.quaternion.multiply(iH),this}rotateOnWorldAxis(U,e){return iH.setFromAxisAngle(U,e),this.quaternion.premultiply(iH),this}rotateX(U){return this.rotateOnAxis(W8,U)}rotateY(U){return this.rotateOnAxis(m8,U)}rotateZ(U){return this.rotateOnAxis(E8,U)}translateOnAxis(U,e){return O8.copy(U).applyQuaternion(this.quaternion),this.position.add(O8.multiplyScalar(e)),this}translateX(U){return this.translateOnAxis(W8,U)}translateY(U){return this.translateOnAxis(m8,U)}translateZ(U){return this.translateOnAxis(E8,U)}localToWorld(U){return this.updateWorldMatrix(!0,!1),U.applyMatrix4(this.matrixWorld)}worldToLocal(U){return this.updateWorldMatrix(!0,!1),U.applyMatrix4(zU.copy(this.matrixWorld).invert())}lookAt(U,e,H){U.isVector3?ep.copy(U):ep.set(U,e,H);let p=this.parent;this.updateWorldMatrix(!0,!1),et.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zU.lookAt(et,ep,this.up):zU.lookAt(ep,et,this.up),this.quaternion.setFromRotationMatrix(zU),p&&(zU.extractRotation(p.matrixWorld),iH.setFromRotationMatrix(zU),this.quaternion.premultiply(iH.invert()))}add(U){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return U===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",U),this):(U&&U.isObject3D?(U.removeFromParent(),U.parent=this,this.children.push(U),U.dispatchEvent(A8),aH.child=U,this.dispatchEvent(aH),aH.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",U),this)}remove(U){if(arguments.length>1){for(let H=0;H<arguments.length;H++)this.remove(arguments[H]);return this}let e=this.children.indexOf(U);return e!==-1&&(U.parent=null,this.children.splice(e,1),U.dispatchEvent(za),o7.child=U,this.dispatchEvent(o7),o7.child=null),this}removeFromParent(){let U=this.parent;return U!==null&&U.remove(this),this}clear(){return this.remove(...this.children)}attach(U){return this.updateWorldMatrix(!0,!1),zU.copy(this.matrixWorld).invert(),U.parent!==null&&(U.parent.updateWorldMatrix(!0,!1),zU.multiply(U.parent.matrixWorld)),U.applyMatrix4(zU),U.removeFromParent(),U.parent=this,this.children.push(U),U.updateWorldMatrix(!1,!0),U.dispatchEvent(A8),aH.child=U,this.dispatchEvent(aH),aH.child=null,this}getObjectById(U){return this.getObjectByProperty("id",U)}getObjectByName(U){return this.getObjectByProperty("name",U)}getObjectByProperty(U,e){if(this[U]===e)return this;for(let H=0,p=this.children.length;H<p;H++){let n=this.children[H].getObjectByProperty(U,e);if(n!==void 0)return n}}getObjectsByProperty(U,e,H=[]){this[U]===e&&H.push(this);let p=this.children;for(let o=0,n=p.length;o<n;o++)p[o].getObjectsByProperty(U,e,H);return H}getWorldPosition(U){return this.updateWorldMatrix(!0,!1),U.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(U){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(et,U,Va),U}getWorldScale(U){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(et,ja,U),U}getWorldDirection(U){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return U.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(U){U(this);let e=this.children;for(let H=0,p=e.length;H<p;H++)e[H].traverse(U)}traverseVisible(U){if(this.visible===!1)return;U(this);let e=this.children;for(let H=0,p=e.length;H<p;H++)e[H].traverseVisible(U)}traverseAncestors(U){let e=this.parent;e!==null&&(U(e),e.traverseAncestors(U))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(U){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||U)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,U=!0);let e=this.children;for(let H=0,p=e.length;H<p;H++)e[H].updateMatrixWorld(U)}updateWorldMatrix(U,e){let H=this.parent;if(U===!0&&H!==null&&H.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let p=this.children;for(let o=0,n=p.length;o<n;o++)p[o].updateWorldMatrix(!1,!0)}}toJSON(U){let e=U===void 0||typeof U=="string",H={};e&&(U={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},H.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let p={};p.uuid=this.uuid,p.type=this.type,this.name!==""&&(p.name=this.name),this.castShadow===!0&&(p.castShadow=!0),this.receiveShadow===!0&&(p.receiveShadow=!0),this.visible===!1&&(p.visible=!1),this.frustumCulled===!1&&(p.frustumCulled=!1),this.renderOrder!==0&&(p.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(p.userData=this.userData),p.layers=this.layers.mask,p.matrix=this.matrix.toArray(),p.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(p.matrixAutoUpdate=!1),this.isInstancedMesh&&(p.type="InstancedMesh",p.count=this.count,p.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(p.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(p.type="BatchedMesh",p.perObjectFrustumCulled=this.perObjectFrustumCulled,p.sortObjects=this.sortObjects,p.drawRanges=this._drawRanges,p.reservedRanges=this._reservedRanges,p.geometryInfo=this._geometryInfo.map(i=>({...i,boundingBox:i.boundingBox?i.boundingBox.toJSON():void 0,boundingSphere:i.boundingSphere?i.boundingSphere.toJSON():void 0})),p.instanceInfo=this._instanceInfo.map(i=>({...i})),p.availableInstanceIds=this._availableInstanceIds.slice(),p.availableGeometryIds=this._availableGeometryIds.slice(),p.nextIndexStart=this._nextIndexStart,p.nextVertexStart=this._nextVertexStart,p.geometryCount=this._geometryCount,p.maxInstanceCount=this._maxInstanceCount,p.maxVertexCount=this._maxVertexCount,p.maxIndexCount=this._maxIndexCount,p.geometryInitialized=this._geometryInitialized,p.matricesTexture=this._matricesTexture.toJSON(U),p.indirectTexture=this._indirectTexture.toJSON(U),this._colorsTexture!==null&&(p.colorsTexture=this._colorsTexture.toJSON(U)),this.boundingSphere!==null&&(p.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(p.boundingBox=this.boundingBox.toJSON()));function o(i,a){return i[a.uuid]===void 0&&(i[a.uuid]=a.toJSON(U)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?p.background=this.background.toJSON():this.background.isTexture&&(p.background=this.background.toJSON(U).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(p.environment=this.environment.toJSON(U).uuid);else if(this.isMesh||this.isLine||this.isPoints){p.geometry=o(U.geometries,this.geometry);let i=this.geometry.parameters;if(i!==void 0&&i.shapes!==void 0){let a=i.shapes;if(Array.isArray(a))for(let s=0,w=a.length;s<w;s++){let r=a[s];o(U.shapes,r)}else o(U.shapes,a)}}if(this.isSkinnedMesh&&(p.bindMode=this.bindMode,p.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(U.skeletons,this.skeleton),p.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let i=[];for(let a=0,s=this.material.length;a<s;a++)i.push(o(U.materials,this.material[a]));p.material=i}else p.material=o(U.materials,this.material);if(this.children.length>0){p.children=[];for(let i=0;i<this.children.length;i++)p.children.push(this.children[i].toJSON(U).object)}if(this.animations.length>0){p.animations=[];for(let i=0;i<this.animations.length;i++){let a=this.animations[i];p.animations.push(o(U.animations,a))}}if(e){let i=n(U.geometries),a=n(U.materials),s=n(U.textures),w=n(U.images),r=n(U.shapes),B=n(U.skeletons),x=n(U.animations),g=n(U.nodes);i.length>0&&(H.geometries=i),a.length>0&&(H.materials=a),s.length>0&&(H.textures=s),w.length>0&&(H.images=w),r.length>0&&(H.shapes=r),B.length>0&&(H.skeletons=B),x.length>0&&(H.animations=x),g.length>0&&(H.nodes=g)}return H.object=p,H;function n(i){let a=[];for(let s in i){let w=i[s];delete w.metadata,a.push(w)}return a}}clone(U){return new this.constructor().copy(this,U)}copy(U,e=!0){if(this.name=U.name,this.up.copy(U.up),this.position.copy(U.position),this.rotation.order=U.rotation.order,this.quaternion.copy(U.quaternion),this.scale.copy(U.scale),this.matrix.copy(U.matrix),this.matrixWorld.copy(U.matrixWorld),this.matrixAutoUpdate=U.matrixAutoUpdate,this.matrixWorldAutoUpdate=U.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=U.matrixWorldNeedsUpdate,this.layers.mask=U.layers.mask,this.visible=U.visible,this.castShadow=U.castShadow,this.receiveShadow=U.receiveShadow,this.frustumCulled=U.frustumCulled,this.renderOrder=U.renderOrder,this.animations=U.animations.slice(),this.userData=JSON.parse(JSON.stringify(U.userData)),e===!0)for(let H=0;H<U.children.length;H++){let p=U.children[H];this.add(p.clone())}return this}};r3.DEFAULT_UP=new E(0,1,0);r3.DEFAULT_MATRIX_AUTO_UPDATE=!0;r3.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;_U=new E,NU=new E,n7=new E,ZU=new E,sH=new E,rH=new E,b8=new E,i7=new E,a7=new E,s7=new E,r7=new z0,w7=new z0,B7=new z0,Be=class t{constructor(U=new E,e=new E,H=new E){this.a=U,this.b=e,this.c=H}static getNormal(U,e,H,p){p.subVectors(H,e),_U.subVectors(U,e),p.cross(_U);let o=p.lengthSq();return o>0?p.multiplyScalar(1/Math.sqrt(o)):p.set(0,0,0)}static getBarycoord(U,e,H,p,o){_U.subVectors(p,e),NU.subVectors(H,e),n7.subVectors(U,e);let n=_U.dot(_U),i=_U.dot(NU),a=_U.dot(n7),s=NU.dot(NU),w=NU.dot(n7),r=n*s-i*i;if(r===0)return o.set(0,0,0),null;let B=1/r,x=(s*a-i*w)*B,g=(n*w-i*a)*B;return o.set(1-x-g,g,x)}static containsPoint(U,e,H,p){return this.getBarycoord(U,e,H,p,ZU)===null?!1:ZU.x>=0&&ZU.y>=0&&ZU.x+ZU.y<=1}static getInterpolation(U,e,H,p,o,n,i,a){return this.getBarycoord(U,e,H,p,ZU)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(o,ZU.x),a.addScaledVector(n,ZU.y),a.addScaledVector(i,ZU.z),a)}static getInterpolatedAttribute(U,e,H,p,o,n){return r7.setScalar(0),w7.setScalar(0),B7.setScalar(0),r7.fromBufferAttribute(U,e),w7.fromBufferAttribute(U,H),B7.fromBufferAttribute(U,p),n.setScalar(0),n.addScaledVector(r7,o.x),n.addScaledVector(w7,o.y),n.addScaledVector(B7,o.z),n}static isFrontFacing(U,e,H,p){return _U.subVectors(H,e),NU.subVectors(U,e),_U.cross(NU).dot(p)<0}set(U,e,H){return this.a.copy(U),this.b.copy(e),this.c.copy(H),this}setFromPointsAndIndices(U,e,H,p){return this.a.copy(U[e]),this.b.copy(U[H]),this.c.copy(U[p]),this}setFromAttributeAndIndices(U,e,H,p){return this.a.fromBufferAttribute(U,e),this.b.fromBufferAttribute(U,H),this.c.fromBufferAttribute(U,p),this}clone(){return new this.constructor().copy(this)}copy(U){return this.a.copy(U.a),this.b.copy(U.b),this.c.copy(U.c),this}getArea(){return _U.subVectors(this.c,this.b),NU.subVectors(this.a,this.b),_U.cross(NU).length()*.5}getMidpoint(U){return U.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(U){return t.getNormal(this.a,this.b,this.c,U)}getPlane(U){return U.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(U,e){return t.getBarycoord(U,this.a,this.b,this.c,e)}getInterpolation(U,e,H,p,o){return t.getInterpolation(U,this.a,this.b,this.c,e,H,p,o)}containsPoint(U){return t.containsPoint(U,this.a,this.b,this.c)}isFrontFacing(U){return t.isFrontFacing(this.a,this.b,this.c,U)}intersectsBox(U){return U.intersectsTriangle(this)}closestPointToPoint(U,e){let H=this.a,p=this.b,o=this.c,n,i;sH.subVectors(p,H),rH.subVectors(o,H),i7.subVectors(U,H);let a=sH.dot(i7),s=rH.dot(i7);if(a<=0&&s<=0)return e.copy(H);a7.subVectors(U,p);let w=sH.dot(a7),r=rH.dot(a7);if(w>=0&&r<=w)return e.copy(p);let B=a*r-w*s;if(B<=0&&a>=0&&w<=0)return n=a/(a-w),e.copy(H).addScaledVector(sH,n);s7.subVectors(U,o);let x=sH.dot(s7),g=rH.dot(s7);if(g>=0&&x<=g)return e.copy(o);let P=x*s-a*g;if(P<=0&&s>=0&&g<=0)return i=s/(s-g),e.copy(H).addScaledVector(rH,i);let $=w*g-x*r;if($<=0&&r-w>=0&&x-g>=0)return b8.subVectors(o,p),i=(r-w)/(r-w+(x-g)),e.copy(p).addScaledVector(b8,i);let h=1/($+P+B);return n=P*h,i=B*h,e.copy(H).addScaledVector(sH,n).addScaledVector(rH,i)}equals(U){return U.a.equals(this.a)&&U.b.equals(this.b)&&U.c.equals(this.c)}},Vn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},re={h:0,s:0,l:0},Hp={h:0,s:0,l:0};u0=class{constructor(U,e,H){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(U,e,H)}set(U,e,H){if(e===void 0&&H===void 0){let p=U;p&&p.isColor?this.copy(p):typeof p=="number"?this.setHex(p):typeof p=="string"&&this.setStyle(p)}else this.setRGB(U,e,H);return this}setScalar(U){return this.r=U,this.g=U,this.b=U,this}setHex(U,e=g3){return U=Math.floor(U),this.r=(U>>16&255)/255,this.g=(U>>8&255)/255,this.b=(U&255)/255,I0.colorSpaceToWorking(this,e),this}setRGB(U,e,H,p=I0.workingColorSpace){return this.r=U,this.g=e,this.b=H,I0.colorSpaceToWorking(this,p),this}setHSL(U,e,H,p=I0.workingColorSpace){if(U=K7(U,1),e=R0(e,0,1),H=R0(H,0,1),e===0)this.r=this.g=this.b=H;else{let o=H<=.5?H*(1+e):H+e-H*e,n=2*H-o;this.r=h7(n,o,U+1/3),this.g=h7(n,o,U),this.b=h7(n,o,U-1/3)}return I0.colorSpaceToWorking(this,p),this}setStyle(U,e=g3){function H(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+U+" will be ignored.")}let p;if(p=/^(\w+)\(([^\)]*)\)/.exec(U)){let o,n=p[1],i=p[2];switch(n){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i))return H(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i))return H(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i))return H(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+U)}}else if(p=/^\#([A-Fa-f\d]+)$/.exec(U)){let o=p[1],n=o.length;if(n===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(n===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+U)}else if(U&&U.length>0)return this.setColorName(U,e);return this}setColorName(U,e=g3){let H=Vn[U.toLowerCase()];return H!==void 0?this.setHex(H,e):console.warn("THREE.Color: Unknown color "+U),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(U){return this.r=U.r,this.g=U.g,this.b=U.b,this}copySRGBToLinear(U){return this.r=YU(U.r),this.g=YU(U.g),this.b=YU(U.b),this}copyLinearToSRGB(U){return this.r=gH(U.r),this.g=gH(U.g),this.b=gH(U.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(U=g3){return I0.workingToColorSpace(v3.copy(this),U),Math.round(R0(v3.r*255,0,255))*65536+Math.round(R0(v3.g*255,0,255))*256+Math.round(R0(v3.b*255,0,255))}getHexString(U=g3){return("000000"+this.getHex(U).toString(16)).slice(-6)}getHSL(U,e=I0.workingColorSpace){I0.workingToColorSpace(v3.copy(this),e);let H=v3.r,p=v3.g,o=v3.b,n=Math.max(H,p,o),i=Math.min(H,p,o),a,s,w=(i+n)/2;if(i===n)a=0,s=0;else{let r=n-i;switch(s=w<=.5?r/(n+i):r/(2-n-i),n){case H:a=(p-o)/r+(p<o?6:0);break;case p:a=(o-H)/r+2;break;case o:a=(H-p)/r+4;break}a/=6}return U.h=a,U.s=s,U.l=w,U}getRGB(U,e=I0.workingColorSpace){return I0.workingToColorSpace(v3.copy(this),e),U.r=v3.r,U.g=v3.g,U.b=v3.b,U}getStyle(U=g3){I0.workingToColorSpace(v3.copy(this),U);let e=v3.r,H=v3.g,p=v3.b;return U!==g3?`color(${U} ${e.toFixed(3)} ${H.toFixed(3)} ${p.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(H*255)},${Math.round(p*255)})`}offsetHSL(U,e,H){return this.getHSL(re),this.setHSL(re.h+U,re.s+e,re.l+H)}add(U){return this.r+=U.r,this.g+=U.g,this.b+=U.b,this}addColors(U,e){return this.r=U.r+e.r,this.g=U.g+e.g,this.b=U.b+e.b,this}addScalar(U){return this.r+=U,this.g+=U,this.b+=U,this}sub(U){return this.r=Math.max(0,this.r-U.r),this.g=Math.max(0,this.g-U.g),this.b=Math.max(0,this.b-U.b),this}multiply(U){return this.r*=U.r,this.g*=U.g,this.b*=U.b,this}multiplyScalar(U){return this.r*=U,this.g*=U,this.b*=U,this}lerp(U,e){return this.r+=(U.r-this.r)*e,this.g+=(U.g-this.g)*e,this.b+=(U.b-this.b)*e,this}lerpColors(U,e,H){return this.r=U.r+(e.r-U.r)*H,this.g=U.g+(e.g-U.g)*H,this.b=U.b+(e.b-U.b)*H,this}lerpHSL(U,e){this.getHSL(re),U.getHSL(Hp);let H=at(re.h,Hp.h,e),p=at(re.s,Hp.s,e),o=at(re.l,Hp.l,e);return this.setHSL(H,p,o),this}setFromVector3(U){return this.r=U.x,this.g=U.y,this.b=U.z,this}applyMatrix3(U){let e=this.r,H=this.g,p=this.b,o=U.elements;return this.r=o[0]*e+o[3]*H+o[6]*p,this.g=o[1]*e+o[4]*H+o[7]*p,this.b=o[2]*e+o[5]*H+o[8]*p,this}equals(U){return U.r===this.r&&U.g===this.g&&U.b===this.b}fromArray(U,e=0){return this.r=U[e],this.g=U[e+1],this.b=U[e+2],this}toArray(U=[],e=0){return U[e]=this.r,U[e+1]=this.g,U[e+2]=this.b,U}fromBufferAttribute(U,e){return this.r=U.getX(e),this.g=U.getY(e),this.b=U.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},v3=new u0;u0.NAMES=Vn;Na=0,k3=class extends TU{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Na++}),this.uuid=GU(),this.name="",this.type="Material",this.blending=be,this.side=uU,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cp,this.blendDst=Dp,this.blendEquation=he,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new u0(0,0,0),this.blendAlpha=0,this.depthFunc=Te,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=O7,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ae,this.stencilZFail=Ae,this.stencilZPass=Ae,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(U){this._alphaTest>0!=U>0&&this.version++,this._alphaTest=U}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(U){if(U!==void 0)for(let e in U){let H=U[e];if(H===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let p=this[e];if(p===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}p&&p.isColor?p.set(H):p&&p.isVector3&&H&&H.isVector3?p.copy(H):this[e]=H}}toJSON(U){let e=U===void 0||typeof U=="string";e&&(U={textures:{},images:{}});let H={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};H.uuid=this.uuid,H.type=this.type,this.name!==""&&(H.name=this.name),this.color&&this.color.isColor&&(H.color=this.color.getHex()),this.roughness!==void 0&&(H.roughness=this.roughness),this.metalness!==void 0&&(H.metalness=this.metalness),this.sheen!==void 0&&(H.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(H.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(H.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(H.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(H.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(H.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(H.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(H.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(H.shininess=this.shininess),this.clearcoat!==void 0&&(H.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(H.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(H.clearcoatMap=this.clearcoatMap.toJSON(U).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(H.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(U).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(H.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(U).uuid,H.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(H.sheenColorMap=this.sheenColorMap.toJSON(U).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(H.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(U).uuid),this.dispersion!==void 0&&(H.dispersion=this.dispersion),this.iridescence!==void 0&&(H.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(H.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(H.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(H.iridescenceMap=this.iridescenceMap.toJSON(U).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(H.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(U).uuid),this.anisotropy!==void 0&&(H.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(H.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(H.anisotropyMap=this.anisotropyMap.toJSON(U).uuid),this.map&&this.map.isTexture&&(H.map=this.map.toJSON(U).uuid),this.matcap&&this.matcap.isTexture&&(H.matcap=this.matcap.toJSON(U).uuid),this.alphaMap&&this.alphaMap.isTexture&&(H.alphaMap=this.alphaMap.toJSON(U).uuid),this.lightMap&&this.lightMap.isTexture&&(H.lightMap=this.lightMap.toJSON(U).uuid,H.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(H.aoMap=this.aoMap.toJSON(U).uuid,H.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(H.bumpMap=this.bumpMap.toJSON(U).uuid,H.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(H.normalMap=this.normalMap.toJSON(U).uuid,H.normalMapType=this.normalMapType,H.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(H.displacementMap=this.displacementMap.toJSON(U).uuid,H.displacementScale=this.displacementScale,H.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(H.roughnessMap=this.roughnessMap.toJSON(U).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(H.metalnessMap=this.metalnessMap.toJSON(U).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(H.emissiveMap=this.emissiveMap.toJSON(U).uuid),this.specularMap&&this.specularMap.isTexture&&(H.specularMap=this.specularMap.toJSON(U).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(H.specularIntensityMap=this.specularIntensityMap.toJSON(U).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(H.specularColorMap=this.specularColorMap.toJSON(U).uuid),this.envMap&&this.envMap.isTexture&&(H.envMap=this.envMap.toJSON(U).uuid,this.combine!==void 0&&(H.combine=this.combine)),this.envMapRotation!==void 0&&(H.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(H.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(H.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(H.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(H.gradientMap=this.gradientMap.toJSON(U).uuid),this.transmission!==void 0&&(H.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(H.transmissionMap=this.transmissionMap.toJSON(U).uuid),this.thickness!==void 0&&(H.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(H.thicknessMap=this.thicknessMap.toJSON(U).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(H.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(H.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(H.size=this.size),this.shadowSide!==null&&(H.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(H.sizeAttenuation=this.sizeAttenuation),this.blending!==be&&(H.blending=this.blending),this.side!==uU&&(H.side=this.side),this.vertexColors===!0&&(H.vertexColors=!0),this.opacity<1&&(H.opacity=this.opacity),this.transparent===!0&&(H.transparent=!0),this.blendSrc!==cp&&(H.blendSrc=this.blendSrc),this.blendDst!==Dp&&(H.blendDst=this.blendDst),this.blendEquation!==he&&(H.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(H.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(H.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(H.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(H.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(H.blendAlpha=this.blendAlpha),this.depthFunc!==Te&&(H.depthFunc=this.depthFunc),this.depthTest===!1&&(H.depthTest=this.depthTest),this.depthWrite===!1&&(H.depthWrite=this.depthWrite),this.colorWrite===!1&&(H.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(H.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==O7&&(H.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(H.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(H.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ae&&(H.stencilFail=this.stencilFail),this.stencilZFail!==Ae&&(H.stencilZFail=this.stencilZFail),this.stencilZPass!==Ae&&(H.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(H.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(H.rotation=this.rotation),this.polygonOffset===!0&&(H.polygonOffset=!0),this.polygonOffsetFactor!==0&&(H.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(H.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(H.linewidth=this.linewidth),this.dashSize!==void 0&&(H.dashSize=this.dashSize),this.gapSize!==void 0&&(H.gapSize=this.gapSize),this.scale!==void 0&&(H.scale=this.scale),this.dithering===!0&&(H.dithering=!0),this.alphaTest>0&&(H.alphaTest=this.alphaTest),this.alphaHash===!0&&(H.alphaHash=!0),this.alphaToCoverage===!0&&(H.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(H.premultipliedAlpha=!0),this.forceSinglePass===!0&&(H.forceSinglePass=!0),this.wireframe===!0&&(H.wireframe=!0),this.wireframeLinewidth>1&&(H.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(H.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(H.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(H.flatShading=!0),this.visible===!1&&(H.visible=!1),this.toneMapped===!1&&(H.toneMapped=!1),this.fog===!1&&(H.fog=!1),Object.keys(this.userData).length>0&&(H.userData=this.userData);function p(o){let n=[];for(let i in o){let a=o[i];delete a.metadata,n.push(a)}return n}if(e){let o=p(U.textures),n=p(U.images);o.length>0&&(H.textures=o),n.length>0&&(H.images=n)}return H}clone(){return new this.constructor().copy(this)}copy(U){this.name=U.name,this.blending=U.blending,this.side=U.side,this.vertexColors=U.vertexColors,this.opacity=U.opacity,this.transparent=U.transparent,this.blendSrc=U.blendSrc,this.blendDst=U.blendDst,this.blendEquation=U.blendEquation,this.blendSrcAlpha=U.blendSrcAlpha,this.blendDstAlpha=U.blendDstAlpha,this.blendEquationAlpha=U.blendEquationAlpha,this.blendColor.copy(U.blendColor),this.blendAlpha=U.blendAlpha,this.depthFunc=U.depthFunc,this.depthTest=U.depthTest,this.depthWrite=U.depthWrite,this.stencilWriteMask=U.stencilWriteMask,this.stencilFunc=U.stencilFunc,this.stencilRef=U.stencilRef,this.stencilFuncMask=U.stencilFuncMask,this.stencilFail=U.stencilFail,this.stencilZFail=U.stencilZFail,this.stencilZPass=U.stencilZPass,this.stencilWrite=U.stencilWrite;let e=U.clippingPlanes,H=null;if(e!==null){let p=e.length;H=new Array(p);for(let o=0;o!==p;++o)H[o]=e[o].clone()}return this.clippingPlanes=H,this.clipIntersection=U.clipIntersection,this.clipShadows=U.clipShadows,this.shadowSide=U.shadowSide,this.colorWrite=U.colorWrite,this.precision=U.precision,this.polygonOffset=U.polygonOffset,this.polygonOffsetFactor=U.polygonOffsetFactor,this.polygonOffsetUnits=U.polygonOffsetUnits,this.dithering=U.dithering,this.alphaTest=U.alphaTest,this.alphaHash=U.alphaHash,this.alphaToCoverage=U.alphaToCoverage,this.premultipliedAlpha=U.premultipliedAlpha,this.forceSinglePass=U.forceSinglePass,this.visible=U.visible,this.toneMapped=U.toneMapped,this.userData=JSON.parse(JSON.stringify(U.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(U){U===!0&&this.version++}},iU=class extends k3{constructor(U){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new u0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dU,this.combine=R7,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.lightMap=U.lightMap,this.lightMapIntensity=U.lightMapIntensity,this.aoMap=U.aoMap,this.aoMapIntensity=U.aoMapIntensity,this.specularMap=U.specularMap,this.alphaMap=U.alphaMap,this.envMap=U.envMap,this.envMapRotation.copy(U.envMapRotation),this.combine=U.combine,this.reflectivity=U.reflectivity,this.refractionRatio=U.refractionRatio,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.wireframeLinecap=U.wireframeLinecap,this.wireframeLinejoin=U.wireframeLinejoin,this.fog=U.fog,this}},f3=new E,tp=new O0,Za=0,c3=class{constructor(U,e,H=!1){if(Array.isArray(U))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Za++}),this.name="",this.array=U,this.itemSize=e,this.count=U!==void 0?U.length/e:0,this.normalized=H,this.usage=lp,this.updateRanges=[],this.gpuType=xU,this.version=0}onUploadCallback(){}set needsUpdate(U){U===!0&&this.version++}setUsage(U){return this.usage=U,this}addUpdateRange(U,e){this.updateRanges.push({start:U,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(U){return this.name=U.name,this.array=new U.array.constructor(U.array),this.itemSize=U.itemSize,this.count=U.count,this.normalized=U.normalized,this.usage=U.usage,this.gpuType=U.gpuType,this}copyAt(U,e,H){U*=this.itemSize,H*=e.itemSize;for(let p=0,o=this.itemSize;p<o;p++)this.array[U+p]=e.array[H+p];return this}copyArray(U){return this.array.set(U),this}applyMatrix3(U){if(this.itemSize===2)for(let e=0,H=this.count;e<H;e++)tp.fromBufferAttribute(this,e),tp.applyMatrix3(U),this.setXY(e,tp.x,tp.y);else if(this.itemSize===3)for(let e=0,H=this.count;e<H;e++)f3.fromBufferAttribute(this,e),f3.applyMatrix3(U),this.setXYZ(e,f3.x,f3.y,f3.z);return this}applyMatrix4(U){for(let e=0,H=this.count;e<H;e++)f3.fromBufferAttribute(this,e),f3.applyMatrix4(U),this.setXYZ(e,f3.x,f3.y,f3.z);return this}applyNormalMatrix(U){for(let e=0,H=this.count;e<H;e++)f3.fromBufferAttribute(this,e),f3.applyNormalMatrix(U),this.setXYZ(e,f3.x,f3.y,f3.z);return this}transformDirection(U){for(let e=0,H=this.count;e<H;e++)f3.fromBufferAttribute(this,e),f3.transformDirection(U),this.setXYZ(e,f3.x,f3.y,f3.z);return this}set(U,e=0){return this.array.set(U,e),this}getComponent(U,e){let H=this.array[U*this.itemSize+e];return this.normalized&&(H=cU(H,this.array)),H}setComponent(U,e,H){return this.normalized&&(H=Y0(H,this.array)),this.array[U*this.itemSize+e]=H,this}getX(U){let e=this.array[U*this.itemSize];return this.normalized&&(e=cU(e,this.array)),e}setX(U,e){return this.normalized&&(e=Y0(e,this.array)),this.array[U*this.itemSize]=e,this}getY(U){let e=this.array[U*this.itemSize+1];return this.normalized&&(e=cU(e,this.array)),e}setY(U,e){return this.normalized&&(e=Y0(e,this.array)),this.array[U*this.itemSize+1]=e,this}getZ(U){let e=this.array[U*this.itemSize+2];return this.normalized&&(e=cU(e,this.array)),e}setZ(U,e){return this.normalized&&(e=Y0(e,this.array)),this.array[U*this.itemSize+2]=e,this}getW(U){let e=this.array[U*this.itemSize+3];return this.normalized&&(e=cU(e,this.array)),e}setW(U,e){return this.normalized&&(e=Y0(e,this.array)),this.array[U*this.itemSize+3]=e,this}setXY(U,e,H){return U*=this.itemSize,this.normalized&&(e=Y0(e,this.array),H=Y0(H,this.array)),this.array[U+0]=e,this.array[U+1]=H,this}setXYZ(U,e,H,p){return U*=this.itemSize,this.normalized&&(e=Y0(e,this.array),H=Y0(H,this.array),p=Y0(p,this.array)),this.array[U+0]=e,this.array[U+1]=H,this.array[U+2]=p,this}setXYZW(U,e,H,p,o){return U*=this.itemSize,this.normalized&&(e=Y0(e,this.array),H=Y0(H,this.array),p=Y0(p,this.array),o=Y0(o,this.array)),this.array[U+0]=e,this.array[U+1]=H,this.array[U+2]=p,this.array[U+3]=o,this}onUpload(U){return this.onUploadCallback=U,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let U={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(U.name=this.name),this.usage!==lp&&(U.usage=this.usage),U}},ht=class extends c3{constructor(U,e,H){super(new Uint16Array(U),e,H)}},xt=class extends c3{constructor(U,e,H){super(new Uint32Array(U),e,H)}},F3=class extends c3{constructor(U,e,H){super(new Float32Array(U),e,H)}},ka=0,BU=new Q0,x7=new r3,wH=new E,oU=new nU,Ht=new nU,W3=new E,Y3=class t extends TU{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ka++}),this.uuid=GU(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(U){return Array.isArray(U)?this.index=new(q7(U)?xt:ht)(U,1):this.index=U,this}setIndirect(U){return this.indirect=U,this}getIndirect(){return this.indirect}getAttribute(U){return this.attributes[U]}setAttribute(U,e){return this.attributes[U]=e,this}deleteAttribute(U){return delete this.attributes[U],this}hasAttribute(U){return this.attributes[U]!==void 0}addGroup(U,e,H=0){this.groups.push({start:U,count:e,materialIndex:H})}clearGroups(){this.groups=[]}setDrawRange(U,e){this.drawRange.start=U,this.drawRange.count=e}applyMatrix4(U){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(U),e.needsUpdate=!0);let H=this.attributes.normal;if(H!==void 0){let o=new y0().getNormalMatrix(U);H.applyNormalMatrix(o),H.needsUpdate=!0}let p=this.attributes.tangent;return p!==void 0&&(p.transformDirection(U),p.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(U){return BU.makeRotationFromQuaternion(U),this.applyMatrix4(BU),this}rotateX(U){return BU.makeRotationX(U),this.applyMatrix4(BU),this}rotateY(U){return BU.makeRotationY(U),this.applyMatrix4(BU),this}rotateZ(U){return BU.makeRotationZ(U),this.applyMatrix4(BU),this}translate(U,e,H){return BU.makeTranslation(U,e,H),this.applyMatrix4(BU),this}scale(U,e,H){return BU.makeScale(U,e,H),this.applyMatrix4(BU),this}lookAt(U){return x7.lookAt(U),x7.updateMatrix(),this.applyMatrix4(x7.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wH).negate(),this.translate(wH.x,wH.y,wH.z),this}setFromPoints(U){let e=this.getAttribute("position");if(e===void 0){let H=[];for(let p=0,o=U.length;p<o;p++){let n=U[p];H.push(n.x,n.y,n.z||0)}this.setAttribute("position",new F3(H,3))}else{let H=Math.min(U.length,e.count);for(let p=0;p<H;p++){let o=U[p];e.setXYZ(p,o.x,o.y,o.z||0)}U.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nU);let U=this.attributes.position,e=this.morphAttributes.position;if(U&&U.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(U!==void 0){if(this.boundingBox.setFromBufferAttribute(U),e)for(let H=0,p=e.length;H<p;H++){let o=e[H];oU.setFromBufferAttribute(o),this.morphTargetsRelative?(W3.addVectors(this.boundingBox.min,oU.min),this.boundingBox.expandByPoint(W3),W3.addVectors(this.boundingBox.max,oU.max),this.boundingBox.expandByPoint(W3)):(this.boundingBox.expandByPoint(oU.min),this.boundingBox.expandByPoint(oU.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Z3);let U=this.attributes.position,e=this.morphAttributes.position;if(U&&U.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(U){let H=this.boundingSphere.center;if(oU.setFromBufferAttribute(U),e)for(let o=0,n=e.length;o<n;o++){let i=e[o];Ht.setFromBufferAttribute(i),this.morphTargetsRelative?(W3.addVectors(oU.min,Ht.min),oU.expandByPoint(W3),W3.addVectors(oU.max,Ht.max),oU.expandByPoint(W3)):(oU.expandByPoint(Ht.min),oU.expandByPoint(Ht.max))}oU.getCenter(H);let p=0;for(let o=0,n=U.count;o<n;o++)W3.fromBufferAttribute(U,o),p=Math.max(p,H.distanceToSquared(W3));if(e)for(let o=0,n=e.length;o<n;o++){let i=e[o],a=this.morphTargetsRelative;for(let s=0,w=i.count;s<w;s++)W3.fromBufferAttribute(i,s),a&&(wH.fromBufferAttribute(U,s),W3.add(wH)),p=Math.max(p,H.distanceToSquared(W3))}this.boundingSphere.radius=Math.sqrt(p),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let U=this.index,e=this.attributes;if(U===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let H=e.position,p=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new c3(new Float32Array(4*H.count),4));let n=this.getAttribute("tangent"),i=[],a=[];for(let S=0;S<H.count;S++)i[S]=new E,a[S]=new E;let s=new E,w=new E,r=new E,B=new O0,x=new O0,g=new O0,P=new E,$=new E;function h(S,u,G){s.fromBufferAttribute(H,S),w.fromBufferAttribute(H,u),r.fromBufferAttribute(H,G),B.fromBufferAttribute(o,S),x.fromBufferAttribute(o,u),g.fromBufferAttribute(o,G),w.sub(s),r.sub(s),x.sub(B),g.sub(B);let A=1/(x.x*g.y-g.x*x.y);isFinite(A)&&(P.copy(w).multiplyScalar(g.y).addScaledVector(r,-x.y).multiplyScalar(A),$.copy(r).multiplyScalar(x.x).addScaledVector(w,-g.x).multiplyScalar(A),i[S].add(P),i[u].add(P),i[G].add(P),a[S].add($),a[u].add($),a[G].add($))}let D=this.groups;D.length===0&&(D=[{start:0,count:U.count}]);for(let S=0,u=D.length;S<u;++S){let G=D[S],A=G.start,R=G.count;for(let M=A,j=A+R;M<j;M+=3)h(U.getX(M+0),U.getX(M+1),U.getX(M+2))}let l=new E,_=new E,X=new E,O=new E;function m(S){X.fromBufferAttribute(p,S),O.copy(X);let u=i[S];l.copy(u),l.sub(X.multiplyScalar(X.dot(u))).normalize(),_.crossVectors(O,u);let A=_.dot(a[S])<0?-1:1;n.setXYZW(S,l.x,l.y,l.z,A)}for(let S=0,u=D.length;S<u;++S){let G=D[S],A=G.start,R=G.count;for(let M=A,j=A+R;M<j;M+=3)m(U.getX(M+0)),m(U.getX(M+1)),m(U.getX(M+2))}}computeVertexNormals(){let U=this.index,e=this.getAttribute("position");if(e!==void 0){let H=this.getAttribute("normal");if(H===void 0)H=new c3(new Float32Array(e.count*3),3),this.setAttribute("normal",H);else for(let B=0,x=H.count;B<x;B++)H.setXYZ(B,0,0,0);let p=new E,o=new E,n=new E,i=new E,a=new E,s=new E,w=new E,r=new E;if(U)for(let B=0,x=U.count;B<x;B+=3){let g=U.getX(B+0),P=U.getX(B+1),$=U.getX(B+2);p.fromBufferAttribute(e,g),o.fromBufferAttribute(e,P),n.fromBufferAttribute(e,$),w.subVectors(n,o),r.subVectors(p,o),w.cross(r),i.fromBufferAttribute(H,g),a.fromBufferAttribute(H,P),s.fromBufferAttribute(H,$),i.add(w),a.add(w),s.add(w),H.setXYZ(g,i.x,i.y,i.z),H.setXYZ(P,a.x,a.y,a.z),H.setXYZ($,s.x,s.y,s.z)}else for(let B=0,x=e.count;B<x;B+=3)p.fromBufferAttribute(e,B+0),o.fromBufferAttribute(e,B+1),n.fromBufferAttribute(e,B+2),w.subVectors(n,o),r.subVectors(p,o),w.cross(r),H.setXYZ(B+0,w.x,w.y,w.z),H.setXYZ(B+1,w.x,w.y,w.z),H.setXYZ(B+2,w.x,w.y,w.z);this.normalizeNormals(),H.needsUpdate=!0}}normalizeNormals(){let U=this.attributes.normal;for(let e=0,H=U.count;e<H;e++)W3.fromBufferAttribute(U,e),W3.normalize(),U.setXYZ(e,W3.x,W3.y,W3.z)}toNonIndexed(){function U(i,a){let s=i.array,w=i.itemSize,r=i.normalized,B=new s.constructor(a.length*w),x=0,g=0;for(let P=0,$=a.length;P<$;P++){i.isInterleavedBufferAttribute?x=a[P]*i.data.stride+i.offset:x=a[P]*w;for(let h=0;h<w;h++)B[g++]=s[x++]}return new c3(B,w,r)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new t,H=this.index.array,p=this.attributes;for(let i in p){let a=p[i],s=U(a,H);e.setAttribute(i,s)}let o=this.morphAttributes;for(let i in o){let a=[],s=o[i];for(let w=0,r=s.length;w<r;w++){let B=s[w],x=U(B,H);a.push(x)}e.morphAttributes[i]=a}e.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let i=0,a=n.length;i<a;i++){let s=n[i];e.addGroup(s.start,s.count,s.materialIndex)}return e}toJSON(){let U={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(U.uuid=this.uuid,U.type=this.type,this.name!==""&&(U.name=this.name),Object.keys(this.userData).length>0&&(U.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let s in a)a[s]!==void 0&&(U[s]=a[s]);return U}U.data={attributes:{}};let e=this.index;e!==null&&(U.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let H=this.attributes;for(let a in H){let s=H[a];U.data.attributes[a]=s.toJSON(U.data)}let p={},o=!1;for(let a in this.morphAttributes){let s=this.morphAttributes[a],w=[];for(let r=0,B=s.length;r<B;r++){let x=s[r];w.push(x.toJSON(U.data))}w.length>0&&(p[a]=w,o=!0)}o&&(U.data.morphAttributes=p,U.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(U.data.groups=JSON.parse(JSON.stringify(n)));let i=this.boundingSphere;return i!==null&&(U.data.boundingSphere=i.toJSON()),U}clone(){return new this.constructor().copy(this)}copy(U){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=U.name;let H=U.index;H!==null&&this.setIndex(H.clone());let p=U.attributes;for(let s in p){let w=p[s];this.setAttribute(s,w.clone(e))}let o=U.morphAttributes;for(let s in o){let w=[],r=o[s];for(let B=0,x=r.length;B<x;B++)w.push(r[B].clone(e));this.morphAttributes[s]=w}this.morphTargetsRelative=U.morphTargetsRelative;let n=U.groups;for(let s=0,w=n.length;s<w;s++){let r=n[s];this.addGroup(r.start,r.count,r.materialIndex)}let i=U.boundingBox;i!==null&&(this.boundingBox=i.clone());let a=U.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=U.drawRange.start,this.drawRange.count=U.drawRange.count,this.userData=U.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},T8=new Q0,me=new JU,pp=new Z3,y8=new E,op=new E,np=new E,ip=new E,$7=new E,ap=new E,S8=new E,sp=new E,h3=class extends r3{constructor(U=new Y3,e=new iU){super(),this.isMesh=!0,this.type="Mesh",this.geometry=U,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(U,e){return super.copy(U,e),U.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=U.morphTargetInfluences.slice()),U.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},U.morphTargetDictionary)),this.material=Array.isArray(U.material)?U.material.slice():U.material,this.geometry=U.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,H=Object.keys(e);if(H.length>0){let p=e[H[0]];if(p!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,n=p.length;o<n;o++){let i=p[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[i]=o}}}}getVertexPosition(U,e){let H=this.geometry,p=H.attributes.position,o=H.morphAttributes.position,n=H.morphTargetsRelative;e.fromBufferAttribute(p,U);let i=this.morphTargetInfluences;if(o&&i){ap.set(0,0,0);for(let a=0,s=o.length;a<s;a++){let w=i[a],r=o[a];w!==0&&($7.fromBufferAttribute(r,U),n?ap.addScaledVector($7,w):ap.addScaledVector($7.sub(e),w))}e.add(ap)}return e}raycast(U,e){let H=this.geometry,p=this.material,o=this.matrixWorld;p!==void 0&&(H.boundingSphere===null&&H.computeBoundingSphere(),pp.copy(H.boundingSphere),pp.applyMatrix4(o),me.copy(U.ray).recast(U.near),!(pp.containsPoint(me.origin)===!1&&(me.intersectSphere(pp,y8)===null||me.origin.distanceToSquared(y8)>(U.far-U.near)**2))&&(T8.copy(o).invert(),me.copy(U.ray).applyMatrix4(T8),!(H.boundingBox!==null&&me.intersectsBox(H.boundingBox)===!1)&&this._computeIntersections(U,e,me)))}_computeIntersections(U,e,H){let p,o=this.geometry,n=this.material,i=o.index,a=o.attributes.position,s=o.attributes.uv,w=o.attributes.uv1,r=o.attributes.normal,B=o.groups,x=o.drawRange;if(i!==null)if(Array.isArray(n))for(let g=0,P=B.length;g<P;g++){let $=B[g],h=n[$.materialIndex],D=Math.max($.start,x.start),l=Math.min(i.count,Math.min($.start+$.count,x.start+x.count));for(let _=D,X=l;_<X;_+=3){let O=i.getX(_),m=i.getX(_+1),S=i.getX(_+2);p=rp(this,h,U,H,s,w,r,O,m,S),p&&(p.faceIndex=Math.floor(_/3),p.face.materialIndex=$.materialIndex,e.push(p))}}else{let g=Math.max(0,x.start),P=Math.min(i.count,x.start+x.count);for(let $=g,h=P;$<h;$+=3){let D=i.getX($),l=i.getX($+1),_=i.getX($+2);p=rp(this,n,U,H,s,w,r,D,l,_),p&&(p.faceIndex=Math.floor($/3),e.push(p))}}else if(a!==void 0)if(Array.isArray(n))for(let g=0,P=B.length;g<P;g++){let $=B[g],h=n[$.materialIndex],D=Math.max($.start,x.start),l=Math.min(a.count,Math.min($.start+$.count,x.start+x.count));for(let _=D,X=l;_<X;_+=3){let O=_,m=_+1,S=_+2;p=rp(this,h,U,H,s,w,r,O,m,S),p&&(p.faceIndex=Math.floor(_/3),p.face.materialIndex=$.materialIndex,e.push(p))}}else{let g=Math.max(0,x.start),P=Math.min(a.count,x.start+x.count);for(let $=g,h=P;$<h;$+=3){let D=$,l=$+1,_=$+2;p=rp(this,n,U,H,s,w,r,D,l,_),p&&(p.faceIndex=Math.floor($/3),e.push(p))}}}};xe=class t extends Y3{constructor(U=1,e=1,H=1,p=1,o=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:U,height:e,depth:H,widthSegments:p,heightSegments:o,depthSegments:n};let i=this;p=Math.floor(p),o=Math.floor(o),n=Math.floor(n);let a=[],s=[],w=[],r=[],B=0,x=0;g("z","y","x",-1,-1,H,e,U,n,o,0),g("z","y","x",1,-1,H,e,-U,n,o,1),g("x","z","y",1,1,U,H,e,p,n,2),g("x","z","y",1,-1,U,H,-e,p,n,3),g("x","y","z",1,-1,U,e,H,p,o,4),g("x","y","z",-1,-1,U,e,-H,p,o,5),this.setIndex(a),this.setAttribute("position",new F3(s,3)),this.setAttribute("normal",new F3(w,3)),this.setAttribute("uv",new F3(r,2));function g(P,$,h,D,l,_,X,O,m,S,u){let G=_/m,A=X/S,R=_/2,M=X/2,j=O/2,Z=m+1,V=S+1,e0=0,C=0,o0=new E;for(let s0=0;s0<V;s0++){let l0=s0*A-M;for(let C0=0;C0<Z;C0++){let t3=C0*G-R;o0[P]=t3*D,o0[$]=l0*l,o0[h]=j,s.push(o0.x,o0.y,o0.z),o0[P]=0,o0[$]=0,o0[h]=O>0?1:-1,w.push(o0.x,o0.y,o0.z),r.push(C0/m),r.push(1-s0/S),e0+=1}}for(let s0=0;s0<S;s0++)for(let l0=0;l0<m;l0++){let C0=B+l0+Z*s0,t3=B+l0+Z*(s0+1),i3=B+(l0+1)+Z*(s0+1),N0=B+(l0+1)+Z*s0;a.push(C0,t3,N0),a.push(t3,i3,N0),C+=6}i.addGroup(x,C,u),x+=C,B+=e0}}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.width,U.height,U.depth,U.widthSegments,U.heightSegments,U.depthSegments)}};E1={clone:Ne,merge:R3},Ka=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,j3=class extends k3{constructor(U){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ka,this.fragmentShader=qa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,U!==void 0&&this.setValues(U)}copy(U){return super.copy(U),this.fragmentShader=U.fragmentShader,this.vertexShader=U.vertexShader,this.uniforms=Ne(U.uniforms),this.uniformsGroups=Ja(U.uniformsGroups),this.defines=Object.assign({},U.defines),this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.fog=U.fog,this.lights=U.lights,this.clipping=U.clipping,this.extensions=Object.assign({},U.extensions),this.glslVersion=U.glslVersion,this}toJSON(U){let e=super.toJSON(U);e.glslVersion=this.glslVersion,e.uniforms={};for(let p in this.uniforms){let n=this.uniforms[p].value;n&&n.isTexture?e.uniforms[p]={type:"t",value:n.toJSON(U).uuid}:n&&n.isColor?e.uniforms[p]={type:"c",value:n.getHex()}:n&&n.isVector2?e.uniforms[p]={type:"v2",value:n.toArray()}:n&&n.isVector3?e.uniforms[p]={type:"v3",value:n.toArray()}:n&&n.isVector4?e.uniforms[p]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?e.uniforms[p]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?e.uniforms[p]={type:"m4",value:n.toArray()}:e.uniforms[p]={value:n}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let H={};for(let p in this.extensions)this.extensions[p]===!0&&(H[p]=!0);return Object.keys(H).length>0&&(e.extensions=H),e}},$t=class extends r3{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Q0,this.projectionMatrix=new Q0,this.projectionMatrixInverse=new Q0,this.coordinateSystem=DU,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(U,e){return super.copy(U,e),this.matrixWorldInverse.copy(U.matrixWorldInverse),this.projectionMatrix.copy(U.projectionMatrix),this.projectionMatrixInverse.copy(U.projectionMatrixInverse),this.coordinateSystem=U.coordinateSystem,this}getWorldDirection(U){return super.getWorldDirection(U).negate()}updateMatrixWorld(U){super.updateMatrixWorld(U),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(U,e){super.updateWorldMatrix(U,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},we=new E,Q8=new O0,v8=new O0,_3=class extends $t{constructor(U=50,e=1,H=.1,p=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=U,this.zoom=1,this.near=H,this.far=p,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(U,e){return super.copy(U,e),this.fov=U.fov,this.zoom=U.zoom,this.near=U.near,this.far=U.far,this.focus=U.focus,this.aspect=U.aspect,this.view=U.view===null?null:Object.assign({},U.view),this.filmGauge=U.filmGauge,this.filmOffset=U.filmOffset,this}setFocalLength(U){let e=.5*this.getFilmHeight()/U;this.fov=Qe*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let U=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/U}getEffectiveFOV(){return Qe*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(U,e,H){we.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(we.x,we.y).multiplyScalar(-U/we.z),we.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),H.set(we.x,we.y).multiplyScalar(-U/we.z)}getViewSize(U,e){return this.getViewBounds(U,Q8,v8),e.subVectors(v8,Q8)}setViewOffset(U,e,H,p,o,n){this.aspect=U/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=U,this.view.fullHeight=e,this.view.offsetX=H,this.view.offsetY=p,this.view.width=o,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let U=this.near,e=U*Math.tan(it*.5*this.fov)/this.zoom,H=2*e,p=this.aspect*H,o=-.5*p,n=this.view;if(this.view!==null&&this.view.enabled){let a=n.fullWidth,s=n.fullHeight;o+=n.offsetX*p/a,e-=n.offsetY*H/s,p*=n.width/a,H*=n.height/s}let i=this.filmOffset;i!==0&&(o+=U*i/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+p,e,e-H,U,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(U){let e=super.toJSON(U);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},BH=-90,hH=1,lH=class extends r3{constructor(U,e,H){super(),this.type="CubeCamera",this.renderTarget=H,this.coordinateSystem=null,this.activeMipmapLevel=0;let p=new _3(BH,hH,U,e);p.layers=this.layers,this.add(p);let o=new _3(BH,hH,U,e);o.layers=this.layers,this.add(o);let n=new _3(BH,hH,U,e);n.layers=this.layers,this.add(n);let i=new _3(BH,hH,U,e);i.layers=this.layers,this.add(i);let a=new _3(BH,hH,U,e);a.layers=this.layers,this.add(a);let s=new _3(BH,hH,U,e);s.layers=this.layers,this.add(s)}updateCoordinateSystem(){let U=this.coordinateSystem,e=this.children.concat(),[H,p,o,n,i,a]=e;for(let s of e)this.remove(s);if(U===DU)H.up.set(0,1,0),H.lookAt(1,0,0),p.up.set(0,1,0),p.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),i.up.set(0,1,0),i.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(U===rt)H.up.set(0,-1,0),H.lookAt(-1,0,0),p.up.set(0,-1,0),p.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),i.up.set(0,-1,0),i.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+U);for(let s of e)this.add(s),s.updateMatrixWorld()}update(U,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:H,activeMipmapLevel:p}=this;this.coordinateSystem!==U.coordinateSystem&&(this.coordinateSystem=U.coordinateSystem,this.updateCoordinateSystem());let[o,n,i,a,s,w]=this.children,r=U.getRenderTarget(),B=U.getActiveCubeFace(),x=U.getActiveMipmapLevel(),g=U.xr.enabled;U.xr.enabled=!1;let P=H.texture.generateMipmaps;H.texture.generateMipmaps=!1,U.setRenderTarget(H,0,p),U.render(e,o),U.setRenderTarget(H,1,p),U.render(e,n),U.setRenderTarget(H,2,p),U.render(e,i),U.setRenderTarget(H,3,p),U.render(e,a),U.setRenderTarget(H,4,p),U.render(e,s),H.texture.generateMipmaps=P,U.setRenderTarget(H,5,p),U.render(e,w),U.setRenderTarget(r,B,x),U.xr.enabled=g,H.texture.needsPMREMUpdate=!0}},gt=class extends l3{constructor(U=[],e=Ve,H,p,o,n,i,a,s,w){super(U,e,H,p,o,n,i,a,s,w),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(U){this.image=U}},GH=class extends yU{constructor(U=1,e={}){super(U,U,e),this.isWebGLCubeRenderTarget=!0;let H={width:U,height:U,depth:1},p=[H,H,H,H,H,H];this.texture=new gt(p),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(U,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let H={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},p=new xe(5,5,5),o=new j3({name:"CubemapFromEquirect",uniforms:Ne(H.uniforms),vertexShader:H.vertexShader,fragmentShader:H.fragmentShader,side:G3,blending:te});o.uniforms.tEquirect.value=e;let n=new h3(p,o),i=e.minFilter;return e.minFilter===aU&&(e.minFilter=b3),new lH(1,10,this).update(U,n),e.minFilter=i,n.geometry.dispose(),n.material.dispose(),this}clear(U,e=!0,H=!0,p=!0){let o=U.getRenderTarget();for(let n=0;n<6;n++)U.setRenderTarget(this,n),U.clear(e,H,p);U.setRenderTarget(o)}},lU=class extends r3{constructor(){super(),this.isGroup=!0,this.type="Group"}},Us={type:"move"},uH=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lU,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lU,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lU,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(U){return this._targetRay!==null&&this._targetRay.dispatchEvent(U),this._grip!==null&&this._grip.dispatchEvent(U),this._hand!==null&&this._hand.dispatchEvent(U),this}connect(U){if(U&&U.hand){let e=this._hand;if(e)for(let H of U.hand.values())this._getHandJoint(e,H)}return this.dispatchEvent({type:"connected",data:U}),this}disconnect(U){return this.dispatchEvent({type:"disconnected",data:U}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(U,e,H){let p=null,o=null,n=null,i=this._targetRay,a=this._grip,s=this._hand;if(U&&e.session.visibilityState!=="visible-blurred"){if(s&&U.hand){n=!0;for(let P of U.hand.values()){let $=e.getJointPose(P,H),h=this._getHandJoint(s,P);$!==null&&(h.matrix.fromArray($.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=$.radius),h.visible=$!==null}let w=s.joints["index-finger-tip"],r=s.joints["thumb-tip"],B=w.position.distanceTo(r.position),x=.02,g=.005;s.inputState.pinching&&B>x+g?(s.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:U.handedness,target:this})):!s.inputState.pinching&&B<=x-g&&(s.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:U.handedness,target:this}))}else a!==null&&U.gripSpace&&(o=e.getPose(U.gripSpace,H),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1));i!==null&&(p=e.getPose(U.targetRaySpace,H),p===null&&o!==null&&(p=o),p!==null&&(i.matrix.fromArray(p.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,p.linearVelocity?(i.hasLinearVelocity=!0,i.linearVelocity.copy(p.linearVelocity)):i.hasLinearVelocity=!1,p.angularVelocity?(i.hasAngularVelocity=!0,i.angularVelocity.copy(p.angularVelocity)):i.hasAngularVelocity=!1,this.dispatchEvent(Us)))}return i!==null&&(i.visible=p!==null),a!==null&&(a.visible=o!==null),s!==null&&(s.visible=n!==null),this}_getHandJoint(U,e){if(U.joints[e.jointName]===void 0){let H=new lU;H.matrixAutoUpdate=!1,H.visible=!1,U.joints[e.jointName]=H,U.add(H)}return U.joints[e.jointName]}},Pt=class t{constructor(U,e=1,H=1e3){this.isFog=!0,this.name="",this.color=new u0(U),this.near=e,this.far=H}clone(){return new t(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dH=class extends r3{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dU,this.environmentIntensity=1,this.environmentRotation=new dU,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(U,e){return super.copy(U,e),U.background!==null&&(this.background=U.background.clone()),U.environment!==null&&(this.environment=U.environment.clone()),U.fog!==null&&(this.fog=U.fog.clone()),this.backgroundBlurriness=U.backgroundBlurriness,this.backgroundIntensity=U.backgroundIntensity,this.backgroundRotation.copy(U.backgroundRotation),this.environmentIntensity=U.environmentIntensity,this.environmentRotation.copy(U.environmentRotation),U.overrideMaterial!==null&&(this.overrideMaterial=U.overrideMaterial.clone()),this.matrixAutoUpdate=U.matrixAutoUpdate,this}toJSON(U){let e=super.toJSON(U);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},XH=class{constructor(U,e){this.isInterleavedBuffer=!0,this.array=U,this.stride=e,this.count=U!==void 0?U.length/e:0,this.usage=lp,this.updateRanges=[],this.version=0,this.uuid=GU()}onUploadCallback(){}set needsUpdate(U){U===!0&&this.version++}setUsage(U){return this.usage=U,this}addUpdateRange(U,e){this.updateRanges.push({start:U,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(U){return this.array=new U.array.constructor(U.array),this.count=U.count,this.stride=U.stride,this.usage=U.usage,this}copyAt(U,e,H){U*=this.stride,H*=e.stride;for(let p=0,o=this.stride;p<o;p++)this.array[U+p]=e.array[H+p];return this}set(U,e=0){return this.array.set(U,e),this}clone(U){U.arrayBuffers===void 0&&(U.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=GU()),U.arrayBuffers[this.array.buffer._uuid]===void 0&&(U.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(U.arrayBuffers[this.array.buffer._uuid]),H=new this.constructor(e,this.stride);return H.setUsage(this.usage),H}onUpload(U){return this.onUploadCallback=U,this}toJSON(U){return U.arrayBuffers===void 0&&(U.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=GU()),U.arrayBuffers[this.array.buffer._uuid]===void 0&&(U.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},I3=new E,OH=class t{constructor(U,e,H,p=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=U,this.itemSize=e,this.offset=H,this.normalized=p}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(U){this.data.needsUpdate=U}applyMatrix4(U){for(let e=0,H=this.data.count;e<H;e++)I3.fromBufferAttribute(this,e),I3.applyMatrix4(U),this.setXYZ(e,I3.x,I3.y,I3.z);return this}applyNormalMatrix(U){for(let e=0,H=this.count;e<H;e++)I3.fromBufferAttribute(this,e),I3.applyNormalMatrix(U),this.setXYZ(e,I3.x,I3.y,I3.z);return this}transformDirection(U){for(let e=0,H=this.count;e<H;e++)I3.fromBufferAttribute(this,e),I3.transformDirection(U),this.setXYZ(e,I3.x,I3.y,I3.z);return this}getComponent(U,e){let H=this.array[U*this.data.stride+this.offset+e];return this.normalized&&(H=cU(H,this.array)),H}setComponent(U,e,H){return this.normalized&&(H=Y0(H,this.array)),this.data.array[U*this.data.stride+this.offset+e]=H,this}setX(U,e){return this.normalized&&(e=Y0(e,this.array)),this.data.array[U*this.data.stride+this.offset]=e,this}setY(U,e){return this.normalized&&(e=Y0(e,this.array)),this.data.array[U*this.data.stride+this.offset+1]=e,this}setZ(U,e){return this.normalized&&(e=Y0(e,this.array)),this.data.array[U*this.data.stride+this.offset+2]=e,this}setW(U,e){return this.normalized&&(e=Y0(e,this.array)),this.data.array[U*this.data.stride+this.offset+3]=e,this}getX(U){let e=this.data.array[U*this.data.stride+this.offset];return this.normalized&&(e=cU(e,this.array)),e}getY(U){let e=this.data.array[U*this.data.stride+this.offset+1];return this.normalized&&(e=cU(e,this.array)),e}getZ(U){let e=this.data.array[U*this.data.stride+this.offset+2];return this.normalized&&(e=cU(e,this.array)),e}getW(U){let e=this.data.array[U*this.data.stride+this.offset+3];return this.normalized&&(e=cU(e,this.array)),e}setXY(U,e,H){return U=U*this.data.stride+this.offset,this.normalized&&(e=Y0(e,this.array),H=Y0(H,this.array)),this.data.array[U+0]=e,this.data.array[U+1]=H,this}setXYZ(U,e,H,p){return U=U*this.data.stride+this.offset,this.normalized&&(e=Y0(e,this.array),H=Y0(H,this.array),p=Y0(p,this.array)),this.data.array[U+0]=e,this.data.array[U+1]=H,this.data.array[U+2]=p,this}setXYZW(U,e,H,p,o){return U=U*this.data.stride+this.offset,this.normalized&&(e=Y0(e,this.array),H=Y0(H,this.array),p=Y0(p,this.array),o=Y0(o,this.array)),this.data.array[U+0]=e,this.data.array[U+1]=H,this.data.array[U+2]=p,this.data.array[U+3]=o,this}clone(U){if(U===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let H=0;H<this.count;H++){let p=H*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[p+o])}return new c3(new this.array.constructor(e),this.itemSize,this.normalized)}else return U.interleavedBuffers===void 0&&(U.interleavedBuffers={}),U.interleavedBuffers[this.data.uuid]===void 0&&(U.interleavedBuffers[this.data.uuid]=this.data.clone(U)),new t(U.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(U){if(U===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let H=0;H<this.count;H++){let p=H*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[p+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return U.interleavedBuffers===void 0&&(U.interleavedBuffers={}),U.interleavedBuffers[this.data.uuid]===void 0&&(U.interleavedBuffers[this.data.uuid]=this.data.toJSON(U)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},F8=new E,R8=new z0,C8=new z0,es=new E,M8=new Q0,wp=new E,g7=new Z3,L8=new Q0,P7=new JU,ft=class extends h3{constructor(U,e){super(U,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=G7,this.bindMatrix=new Q0,this.bindMatrixInverse=new Q0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let U=this.geometry;this.boundingBox===null&&(this.boundingBox=new nU),this.boundingBox.makeEmpty();let e=U.getAttribute("position");for(let H=0;H<e.count;H++)this.getVertexPosition(H,wp),this.boundingBox.expandByPoint(wp)}computeBoundingSphere(){let U=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Z3),this.boundingSphere.makeEmpty();let e=U.getAttribute("position");for(let H=0;H<e.count;H++)this.getVertexPosition(H,wp),this.boundingSphere.expandByPoint(wp)}copy(U,e){return super.copy(U,e),this.bindMode=U.bindMode,this.bindMatrix.copy(U.bindMatrix),this.bindMatrixInverse.copy(U.bindMatrixInverse),this.skeleton=U.skeleton,U.boundingBox!==null&&(this.boundingBox=U.boundingBox.clone()),U.boundingSphere!==null&&(this.boundingSphere=U.boundingSphere.clone()),this}raycast(U,e){let H=this.material,p=this.matrixWorld;H!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),g7.copy(this.boundingSphere),g7.applyMatrix4(p),U.ray.intersectsSphere(g7)!==!1&&(L8.copy(p).invert(),P7.copy(U.ray).applyMatrix4(L8),!(this.boundingBox!==null&&P7.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(U,e,P7)))}getVertexPosition(U,e){return super.getVertexPosition(U,e),this.applyBoneTransform(U,e),e}bind(U,e){this.skeleton=U,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let U=new z0,e=this.geometry.attributes.skinWeight;for(let H=0,p=e.count;H<p;H++){U.fromBufferAttribute(e,H);let o=1/U.manhattanLength();o!==1/0?U.multiplyScalar(o):U.set(1,0,0,0),e.setXYZW(H,U.x,U.y,U.z,U.w)}}updateMatrixWorld(U){super.updateMatrixWorld(U),this.bindMode===G7?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===An?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(U,e){let H=this.skeleton,p=this.geometry;R8.fromBufferAttribute(p.attributes.skinIndex,U),C8.fromBufferAttribute(p.attributes.skinWeight,U),F8.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let o=0;o<4;o++){let n=C8.getComponent(o);if(n!==0){let i=R8.getComponent(o);M8.multiplyMatrices(H.bones[i].matrixWorld,H.boneInverses[i]),e.addScaledVector(es.copy(F8).applyMatrix4(M8),n)}}return e.applyMatrix4(this.bindMatrixInverse)}},WH=class extends r3{constructor(){super(),this.isBone=!0,this.type="Bone"}},ve=class extends l3{constructor(U=null,e=1,H=1,p,o,n,i,a,s=A3,w=A3,r,B){super(null,n,i,a,s,w,p,o,r,B),this.isDataTexture=!0,this.image={data:U,width:e,height:H},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},I8=new Q0,Hs=new Q0,_t=class t{constructor(U=[],e=[]){this.uuid=GU(),this.bones=U.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let U=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(U.length*16),e.length===0)this.calculateInverses();else if(U.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let H=0,p=this.bones.length;H<p;H++)this.boneInverses.push(new Q0)}}calculateInverses(){this.boneInverses.length=0;for(let U=0,e=this.bones.length;U<e;U++){let H=new Q0;this.bones[U]&&H.copy(this.bones[U].matrixWorld).invert(),this.boneInverses.push(H)}}pose(){for(let U=0,e=this.bones.length;U<e;U++){let H=this.bones[U];H&&H.matrixWorld.copy(this.boneInverses[U]).invert()}for(let U=0,e=this.bones.length;U<e;U++){let H=this.bones[U];H&&(H.parent&&H.parent.isBone?(H.matrix.copy(H.parent.matrixWorld).invert(),H.matrix.multiply(H.matrixWorld)):H.matrix.copy(H.matrixWorld),H.matrix.decompose(H.position,H.quaternion,H.scale))}}update(){let U=this.bones,e=this.boneInverses,H=this.boneMatrices,p=this.boneTexture;for(let o=0,n=U.length;o<n;o++){let i=U[o]?U[o].matrixWorld:Hs;I8.multiplyMatrices(i,e[o]),I8.toArray(H,o*16)}p!==null&&(p.needsUpdate=!0)}clone(){return new t(this.bones,this.boneInverses)}computeBoneTexture(){let U=Math.sqrt(this.bones.length*4);U=Math.ceil(U/4)*4,U=Math.max(U,4);let e=new Float32Array(U*U*4);e.set(this.boneMatrices);let H=new ve(e,U,U,sU,xU);return H.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=H,this}getBoneByName(U){for(let e=0,H=this.bones.length;e<H;e++){let p=this.bones[e];if(p.name===U)return p}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(U,e){this.uuid=U.uuid;for(let H=0,p=U.bones.length;H<p;H++){let o=U.bones[H],n=e[o];n===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),n=new WH),this.bones.push(n),this.boneInverses.push(new Q0().fromArray(U.boneInverses[H]))}return this.init(),this}toJSON(){let U={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};U.uuid=this.uuid;let e=this.bones,H=this.boneInverses;for(let p=0,o=e.length;p<o;p++){let n=e[p];U.bones.push(n.uuid);let i=H[p];U.boneInverses.push(i.toArray())}return U}},$e=class extends c3{constructor(U,e,H,p=1){super(U,e,H),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=p}copy(U){return super.copy(U),this.meshPerAttribute=U.meshPerAttribute,this}toJSON(){let U=super.toJSON();return U.meshPerAttribute=this.meshPerAttribute,U.isInstancedBufferAttribute=!0,U}},xH=new Q0,V8=new Q0,Bp=[],j8=new nU,ts=new Q0,tt=new h3,pt=new Z3,ct=class extends h3{constructor(U,e,H){super(U,e),this.isInstancedMesh=!0,this.instanceMatrix=new $e(new Float32Array(H*16),16),this.instanceColor=null,this.morphTexture=null,this.count=H,this.boundingBox=null,this.boundingSphere=null;for(let p=0;p<H;p++)this.setMatrixAt(p,ts)}computeBoundingBox(){let U=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new nU),U.boundingBox===null&&U.computeBoundingBox(),this.boundingBox.makeEmpty();for(let H=0;H<e;H++)this.getMatrixAt(H,xH),j8.copy(U.boundingBox).applyMatrix4(xH),this.boundingBox.union(j8)}computeBoundingSphere(){let U=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Z3),U.boundingSphere===null&&U.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let H=0;H<e;H++)this.getMatrixAt(H,xH),pt.copy(U.boundingSphere).applyMatrix4(xH),this.boundingSphere.union(pt)}copy(U,e){return super.copy(U,e),this.instanceMatrix.copy(U.instanceMatrix),U.morphTexture!==null&&(this.morphTexture=U.morphTexture.clone()),U.instanceColor!==null&&(this.instanceColor=U.instanceColor.clone()),this.count=U.count,U.boundingBox!==null&&(this.boundingBox=U.boundingBox.clone()),U.boundingSphere!==null&&(this.boundingSphere=U.boundingSphere.clone()),this}getColorAt(U,e){e.fromArray(this.instanceColor.array,U*3)}getMatrixAt(U,e){e.fromArray(this.instanceMatrix.array,U*16)}getMorphAt(U,e){let H=e.morphTargetInfluences,p=this.morphTexture.source.data.data,o=H.length+1,n=U*o+1;for(let i=0;i<H.length;i++)H[i]=p[n+i]}raycast(U,e){let H=this.matrixWorld,p=this.count;if(tt.geometry=this.geometry,tt.material=this.material,tt.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pt.copy(this.boundingSphere),pt.applyMatrix4(H),U.ray.intersectsSphere(pt)!==!1))for(let o=0;o<p;o++){this.getMatrixAt(o,xH),V8.multiplyMatrices(H,xH),tt.matrixWorld=V8,tt.raycast(U,Bp);for(let n=0,i=Bp.length;n<i;n++){let a=Bp[n];a.instanceId=o,a.object=this,e.push(a)}Bp.length=0}}setColorAt(U,e){this.instanceColor===null&&(this.instanceColor=new $e(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,U*3)}setMatrixAt(U,e){e.toArray(this.instanceMatrix.array,U*16)}setMorphAt(U,e){let H=e.morphTargetInfluences,p=H.length+1;this.morphTexture===null&&(this.morphTexture=new ve(new Float32Array(p*this.count),p,this.count,Jp,xU));let o=this.morphTexture.source.data.data,n=0;for(let s=0;s<H.length;s++)n+=H[s];let i=this.geometry.morphTargetsRelative?1:1-n,a=p*U;o[a]=i,o.set(H,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},f7=new E,ps=new E,os=new y0,hU=class{constructor(U=new E(1,0,0),e=0){this.isPlane=!0,this.normal=U,this.constant=e}set(U,e){return this.normal.copy(U),this.constant=e,this}setComponents(U,e,H,p){return this.normal.set(U,e,H),this.constant=p,this}setFromNormalAndCoplanarPoint(U,e){return this.normal.copy(U),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(U,e,H){let p=f7.subVectors(H,e).cross(ps.subVectors(U,e)).normalize();return this.setFromNormalAndCoplanarPoint(p,U),this}copy(U){return this.normal.copy(U.normal),this.constant=U.constant,this}normalize(){let U=1/this.normal.length();return this.normal.multiplyScalar(U),this.constant*=U,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(U){return this.normal.dot(U)+this.constant}distanceToSphere(U){return this.distanceToPoint(U.center)-U.radius}projectPoint(U,e){return e.copy(U).addScaledVector(this.normal,-this.distanceToPoint(U))}intersectLine(U,e){let H=U.delta(f7),p=this.normal.dot(H);if(p===0)return this.distanceToPoint(U.start)===0?e.copy(U.start):null;let o=-(U.start.dot(this.normal)+this.constant)/p;return o<0||o>1?null:e.copy(U.start).addScaledVector(H,o)}intersectsLine(U){let e=this.distanceToPoint(U.start),H=this.distanceToPoint(U.end);return e<0&&H>0||H<0&&e>0}intersectsBox(U){return U.intersectsPlane(this)}intersectsSphere(U){return U.intersectsPlane(this)}coplanarPoint(U){return U.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(U,e){let H=e||os.getNormalMatrix(U),p=this.coplanarPoint(f7).applyMatrix4(U),o=this.normal.applyMatrix3(H).normalize();return this.constant=-p.dot(o),this}translate(U){return this.constant-=U.dot(this.normal),this}equals(U){return U.normal.equals(this.normal)&&U.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ee=new Z3,ns=new O0(.5,.5),hp=new E,mH=class{constructor(U=new hU,e=new hU,H=new hU,p=new hU,o=new hU,n=new hU){this.planes=[U,e,H,p,o,n]}set(U,e,H,p,o,n){let i=this.planes;return i[0].copy(U),i[1].copy(e),i[2].copy(H),i[3].copy(p),i[4].copy(o),i[5].copy(n),this}copy(U){let e=this.planes;for(let H=0;H<6;H++)e[H].copy(U.planes[H]);return this}setFromProjectionMatrix(U,e=DU,H=!1){let p=this.planes,o=U.elements,n=o[0],i=o[1],a=o[2],s=o[3],w=o[4],r=o[5],B=o[6],x=o[7],g=o[8],P=o[9],$=o[10],h=o[11],D=o[12],l=o[13],_=o[14],X=o[15];if(p[0].setComponents(s-n,x-w,h-g,X-D).normalize(),p[1].setComponents(s+n,x+w,h+g,X+D).normalize(),p[2].setComponents(s+i,x+r,h+P,X+l).normalize(),p[3].setComponents(s-i,x-r,h-P,X-l).normalize(),H)p[4].setComponents(a,B,$,_).normalize(),p[5].setComponents(s-a,x-B,h-$,X-_).normalize();else if(p[4].setComponents(s-a,x-B,h-$,X-_).normalize(),e===DU)p[5].setComponents(s+a,x+B,h+$,X+_).normalize();else if(e===rt)p[5].setComponents(a,B,$,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(U){if(U.boundingSphere!==void 0)U.boundingSphere===null&&U.computeBoundingSphere(),Ee.copy(U.boundingSphere).applyMatrix4(U.matrixWorld);else{let e=U.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere).applyMatrix4(U.matrixWorld)}return this.intersectsSphere(Ee)}intersectsSprite(U){Ee.center.set(0,0,0);let e=ns.distanceTo(U.center);return Ee.radius=.7071067811865476+e,Ee.applyMatrix4(U.matrixWorld),this.intersectsSphere(Ee)}intersectsSphere(U){let e=this.planes,H=U.center,p=-U.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(H)<p)return!1;return!0}intersectsBox(U){let e=this.planes;for(let H=0;H<6;H++){let p=e[H];if(hp.x=p.normal.x>0?U.max.x:U.min.x,hp.y=p.normal.y>0?U.max.y:U.min.y,hp.z=p.normal.z>0?U.max.z:U.min.z,p.distanceToPoint(hp)<0)return!1}return!0}containsPoint(U){let e=this.planes;for(let H=0;H<6;H++)if(e[H].distanceToPoint(U)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},EH=class extends k3{constructor(U){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new u0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.linewidth=U.linewidth,this.linecap=U.linecap,this.linejoin=U.linejoin,this.fog=U.fog,this}},Xp=new E,Op=new E,z8=new Q0,ot=new JU,xp=new Z3,_7=new E,N8=new E,Fe=class extends r3{constructor(U=new Y3,e=new EH){super(),this.isLine=!0,this.type="Line",this.geometry=U,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(U,e){return super.copy(U,e),this.material=Array.isArray(U.material)?U.material.slice():U.material,this.geometry=U.geometry,this}computeLineDistances(){let U=this.geometry;if(U.index===null){let e=U.attributes.position,H=[0];for(let p=1,o=e.count;p<o;p++)Xp.fromBufferAttribute(e,p-1),Op.fromBufferAttribute(e,p),H[p]=H[p-1],H[p]+=Xp.distanceTo(Op);U.setAttribute("lineDistance",new F3(H,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(U,e){let H=this.geometry,p=this.matrixWorld,o=U.params.Line.threshold,n=H.drawRange;if(H.boundingSphere===null&&H.computeBoundingSphere(),xp.copy(H.boundingSphere),xp.applyMatrix4(p),xp.radius+=o,U.ray.intersectsSphere(xp)===!1)return;z8.copy(p).invert(),ot.copy(U.ray).applyMatrix4(z8);let i=o/((this.scale.x+this.scale.y+this.scale.z)/3),a=i*i,s=this.isLineSegments?2:1,w=H.index,B=H.attributes.position;if(w!==null){let x=Math.max(0,n.start),g=Math.min(w.count,n.start+n.count);for(let P=x,$=g-1;P<$;P+=s){let h=w.getX(P),D=w.getX(P+1),l=$p(this,U,ot,a,h,D,P);l&&e.push(l)}if(this.isLineLoop){let P=w.getX(g-1),$=w.getX(x),h=$p(this,U,ot,a,P,$,g-1);h&&e.push(h)}}else{let x=Math.max(0,n.start),g=Math.min(B.count,n.start+n.count);for(let P=x,$=g-1;P<$;P+=s){let h=$p(this,U,ot,a,P,P+1,P);h&&e.push(h)}if(this.isLineLoop){let P=$p(this,U,ot,a,g-1,x,g-1);P&&e.push(P)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,H=Object.keys(e);if(H.length>0){let p=e[H[0]];if(p!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,n=p.length;o<n;o++){let i=p[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[i]=o}}}}};Z8=new E,k8=new E,Dt=class extends Fe{constructor(U,e){super(U,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let U=this.geometry;if(U.index===null){let e=U.attributes.position,H=[];for(let p=0,o=e.count;p<o;p+=2)Z8.fromBufferAttribute(e,p),k8.fromBufferAttribute(e,p+1),H[p]=p===0?0:H[p-1],H[p+1]=H[p]+Z8.distanceTo(k8);U.setAttribute("lineDistance",new F3(H,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},lt=class extends Fe{constructor(U,e){super(U,e),this.isLineLoop=!0,this.type="LineLoop"}},AH=class extends k3{constructor(U){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new u0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.alphaMap=U.alphaMap,this.size=U.size,this.sizeAttenuation=U.sizeAttenuation,this.fog=U.fog,this}},Y8=new Q0,W7=new JU,gp=new Z3,Pp=new E,Gt=class extends r3{constructor(U=new Y3,e=new AH){super(),this.isPoints=!0,this.type="Points",this.geometry=U,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(U,e){return super.copy(U,e),this.material=Array.isArray(U.material)?U.material.slice():U.material,this.geometry=U.geometry,this}raycast(U,e){let H=this.geometry,p=this.matrixWorld,o=U.params.Points.threshold,n=H.drawRange;if(H.boundingSphere===null&&H.computeBoundingSphere(),gp.copy(H.boundingSphere),gp.applyMatrix4(p),gp.radius+=o,U.ray.intersectsSphere(gp)===!1)return;Y8.copy(p).invert(),W7.copy(U.ray).applyMatrix4(Y8);let i=o/((this.scale.x+this.scale.y+this.scale.z)/3),a=i*i,s=H.index,r=H.attributes.position;if(s!==null){let B=Math.max(0,n.start),x=Math.min(s.count,n.start+n.count);for(let g=B,P=x;g<P;g++){let $=s.getX(g);Pp.fromBufferAttribute(r,$),J8(Pp,$,a,p,U,e,this)}}else{let B=Math.max(0,n.start),x=Math.min(r.count,n.start+n.count);for(let g=B,P=x;g<P;g++)Pp.fromBufferAttribute(r,g),J8(Pp,g,a,p,U,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,H=Object.keys(e);if(H.length>0){let p=e[H[0]];if(p!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,n=p.length;o<n;o++){let i=p[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[i]=o}}}}};ut=class extends l3{constructor(U,e,H,p,o,n,i,a,s){super(U,e,H,p,o,n,i,a,s),this.isCanvasTexture=!0,this.needsUpdate=!0}},dt=class extends l3{constructor(U,e,H=_e,p,o,n,i=A3,a=A3,s,w=fH,r=1){if(w!==fH&&w!==FH)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let B={width:U,height:e,depth:r};super(B,p,o,n,i,a,w,H,s),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(U){return super.copy(U),this.source=new DH(Object.assign({},U.image)),this.compareFunction=U.compareFunction,this}toJSON(U){let e=super.toJSON(U);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xt=class extends l3{constructor(U=null){super(),this.sourceTexture=U,this.isExternalTexture=!0}copy(U){return super.copy(U),this.sourceTexture=U.sourceTexture,this}},ge=class t extends Y3{constructor(U=1,e=1,H=1,p=1){super(),this.type="PlaneGeometry",this.parameters={width:U,height:e,widthSegments:H,heightSegments:p};let o=U/2,n=e/2,i=Math.floor(H),a=Math.floor(p),s=i+1,w=a+1,r=U/i,B=e/a,x=[],g=[],P=[],$=[];for(let h=0;h<w;h++){let D=h*B-n;for(let l=0;l<s;l++){let _=l*r-o;g.push(_,-D,0),P.push(0,0,1),$.push(l/i),$.push(1-h/a)}}for(let h=0;h<a;h++)for(let D=0;D<i;D++){let l=D+s*h,_=D+s*(h+1),X=D+1+s*(h+1),O=D+1+s*h;x.push(l,_,O),x.push(_,X,O)}this.setIndex(x),this.setAttribute("position",new F3(g,3)),this.setAttribute("normal",new F3(P,3)),this.setAttribute("uv",new F3($,2))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.width,U.height,U.widthSegments,U.heightSegments)}},Ot=class t extends Y3{constructor(U=1,e=32,H=16,p=0,o=Math.PI*2,n=0,i=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:U,widthSegments:e,heightSegments:H,phiStart:p,phiLength:o,thetaStart:n,thetaLength:i},e=Math.max(3,Math.floor(e)),H=Math.max(2,Math.floor(H));let a=Math.min(n+i,Math.PI),s=0,w=[],r=new E,B=new E,x=[],g=[],P=[],$=[];for(let h=0;h<=H;h++){let D=[],l=h/H,_=0;h===0&&n===0?_=.5/e:h===H&&a===Math.PI&&(_=-.5/e);for(let X=0;X<=e;X++){let O=X/e;r.x=-U*Math.cos(p+O*o)*Math.sin(n+l*i),r.y=U*Math.cos(n+l*i),r.z=U*Math.sin(p+O*o)*Math.sin(n+l*i),g.push(r.x,r.y,r.z),B.copy(r).normalize(),P.push(B.x,B.y,B.z),$.push(O+_,1-l),D.push(s++)}w.push(D)}for(let h=0;h<H;h++)for(let D=0;D<e;D++){let l=w[h][D+1],_=w[h][D],X=w[h+1][D],O=w[h+1][D+1];(h!==0||n>0)&&x.push(l,_,O),(h!==H-1||a<Math.PI)&&x.push(_,X,O)}this.setIndex(x),this.setAttribute("position",new F3(g,3)),this.setAttribute("normal",new F3(P,3)),this.setAttribute("uv",new F3($,2))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.radius,U.widthSegments,U.heightSegments,U.phiStart,U.phiLength,U.thetaStart,U.thetaLength)}},KU=class extends k3{constructor(U){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new u0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new u0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=k7,this.normalScale=new O0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dU,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.defines={STANDARD:""},this.color.copy(U.color),this.roughness=U.roughness,this.metalness=U.metalness,this.map=U.map,this.lightMap=U.lightMap,this.lightMapIntensity=U.lightMapIntensity,this.aoMap=U.aoMap,this.aoMapIntensity=U.aoMapIntensity,this.emissive.copy(U.emissive),this.emissiveMap=U.emissiveMap,this.emissiveIntensity=U.emissiveIntensity,this.bumpMap=U.bumpMap,this.bumpScale=U.bumpScale,this.normalMap=U.normalMap,this.normalMapType=U.normalMapType,this.normalScale.copy(U.normalScale),this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this.roughnessMap=U.roughnessMap,this.metalnessMap=U.metalnessMap,this.alphaMap=U.alphaMap,this.envMap=U.envMap,this.envMapRotation.copy(U.envMapRotation),this.envMapIntensity=U.envMapIntensity,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.wireframeLinecap=U.wireframeLinecap,this.wireframeLinejoin=U.wireframeLinejoin,this.flatShading=U.flatShading,this.fog=U.fog,this}},J3=class extends KU{constructor(U){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new O0(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return R0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new u0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new u0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new u0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(U)}get anisotropy(){return this._anisotropy}set anisotropy(U){this._anisotropy>0!=U>0&&this.version++,this._anisotropy=U}get clearcoat(){return this._clearcoat}set clearcoat(U){this._clearcoat>0!=U>0&&this.version++,this._clearcoat=U}get iridescence(){return this._iridescence}set iridescence(U){this._iridescence>0!=U>0&&this.version++,this._iridescence=U}get dispersion(){return this._dispersion}set dispersion(U){this._dispersion>0!=U>0&&this.version++,this._dispersion=U}get sheen(){return this._sheen}set sheen(U){this._sheen>0!=U>0&&this.version++,this._sheen=U}get transmission(){return this._transmission}set transmission(U){this._transmission>0!=U>0&&this.version++,this._transmission=U}copy(U){return super.copy(U),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=U.anisotropy,this.anisotropyRotation=U.anisotropyRotation,this.anisotropyMap=U.anisotropyMap,this.clearcoat=U.clearcoat,this.clearcoatMap=U.clearcoatMap,this.clearcoatRoughness=U.clearcoatRoughness,this.clearcoatRoughnessMap=U.clearcoatRoughnessMap,this.clearcoatNormalMap=U.clearcoatNormalMap,this.clearcoatNormalScale.copy(U.clearcoatNormalScale),this.dispersion=U.dispersion,this.ior=U.ior,this.iridescence=U.iridescence,this.iridescenceMap=U.iridescenceMap,this.iridescenceIOR=U.iridescenceIOR,this.iridescenceThicknessRange=[...U.iridescenceThicknessRange],this.iridescenceThicknessMap=U.iridescenceThicknessMap,this.sheen=U.sheen,this.sheenColor.copy(U.sheenColor),this.sheenColorMap=U.sheenColorMap,this.sheenRoughness=U.sheenRoughness,this.sheenRoughnessMap=U.sheenRoughnessMap,this.transmission=U.transmission,this.transmissionMap=U.transmissionMap,this.thickness=U.thickness,this.thicknessMap=U.thicknessMap,this.attenuationDistance=U.attenuationDistance,this.attenuationColor.copy(U.attenuationColor),this.specularIntensity=U.specularIntensity,this.specularIntensityMap=U.specularIntensityMap,this.specularColor.copy(U.specularColor),this.specularColorMap=U.specularColorMap,this}},bH=class extends k3{constructor(U){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(U)}copy(U){return super.copy(U),this.depthPacking=U.depthPacking,this.map=U.map,this.alphaMap=U.alphaMap,this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this}},Wp=class extends k3{constructor(U){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(U)}copy(U){return super.copy(U),this.map=U.map,this.alphaMap=U.alphaMap,this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this}};qU=class{constructor(U,e,H,p){this.parameterPositions=U,this._cachedIndex=0,this.resultBuffer=p!==void 0?p:new e.constructor(H),this.sampleValues=e,this.valueSize=H,this.settings=null,this.DefaultSettings_={}}evaluate(U){let e=this.parameterPositions,H=this._cachedIndex,p=e[H],o=e[H-1];H:{U:{let n;e:{t:if(!(U<p)){for(let i=H+2;;){if(p===void 0){if(U<o)break t;return H=e.length,this._cachedIndex=H,this.copySampleValue_(H-1)}if(H===i)break;if(o=p,p=e[++H],U<p)break U}n=e.length;break e}if(!(U>=o)){let i=e[1];U<i&&(H=2,o=i);for(let a=H-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(H===a)break;if(p=o,o=e[--H-1],U>=o)break U}n=H,H=0;break e}break H}for(;H<n;){let i=H+n>>>1;U<e[i]?n=i:H=i+1}if(p=e[H],o=e[H-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(p===void 0)return H=e.length,this._cachedIndex=H,this.copySampleValue_(H-1)}this._cachedIndex=H,this.intervalChanged_(H,o,p)}return this.interpolate_(H,o,U,p)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(U){let e=this.resultBuffer,H=this.sampleValues,p=this.valueSize,o=U*p;for(let n=0;n!==p;++n)e[n]=H[o+n];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mp=class extends qU{constructor(U,e,H,p){super(U,e,H,p),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:u7,endingEnd:u7}}intervalChanged_(U,e,H){let p=this.parameterPositions,o=U-2,n=U+1,i=p[o],a=p[n];if(i===void 0)switch(this.getSettings_().endingStart){case d7:o=U,i=2*e-H;break;case X7:o=p.length-2,i=e+p[o]-p[o+1];break;default:o=U,i=H}if(a===void 0)switch(this.getSettings_().endingEnd){case d7:n=U,a=2*H-e;break;case X7:n=1,a=H+p[1]-p[0];break;default:n=U-1,a=e}let s=(H-e)*.5,w=this.valueSize;this._weightPrev=s/(e-i),this._weightNext=s/(a-H),this._offsetPrev=o*w,this._offsetNext=n*w}interpolate_(U,e,H,p){let o=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=U*i,s=a-i,w=this._offsetPrev,r=this._offsetNext,B=this._weightPrev,x=this._weightNext,g=(H-e)/(p-e),P=g*g,$=P*g,h=-B*$+2*B*P-B*g,D=(1+B)*$+(-1.5-2*B)*P+(-.5+B)*g+1,l=(-1-x)*$+(1.5+x)*P+.5*g,_=x*$-x*P;for(let X=0;X!==i;++X)o[X]=h*n[w+X]+D*n[s+X]+l*n[a+X]+_*n[r+X];return o}},Ep=class extends qU{constructor(U,e,H,p){super(U,e,H,p)}interpolate_(U,e,H,p){let o=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=U*i,s=a-i,w=(H-e)/(p-e),r=1-w;for(let B=0;B!==i;++B)o[B]=n[s+B]*r+n[a+B]*w;return o}},Ap=class extends qU{constructor(U,e,H,p){super(U,e,H,p)}interpolate_(U){return this.copySampleValue_(U-1)}},K3=class{constructor(U,e,H,p){if(U===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+U);this.name=U,this.times=fp(e,this.TimeBufferType),this.values=fp(H,this.ValueBufferType),this.setInterpolation(p||this.DefaultInterpolation)}static toJSON(U){let e=U.constructor,H;if(e.toJSON!==this.toJSON)H=e.toJSON(U);else{H={name:U.name,times:fp(U.times,Array),values:fp(U.values,Array)};let p=U.getInterpolation();p!==U.DefaultInterpolation&&(H.interpolation=p)}return H.type=U.ValueTypeName,H}InterpolantFactoryMethodDiscrete(U){return new Ap(this.times,this.values,this.getValueSize(),U)}InterpolantFactoryMethodLinear(U){return new Ep(this.times,this.values,this.getValueSize(),U)}InterpolantFactoryMethodSmooth(U){return new mp(this.times,this.values,this.getValueSize(),U)}setInterpolation(U){let e;switch(U){case ye:e=this.InterpolantFactoryMethodDiscrete;break;case Se:e=this.InterpolantFactoryMethodLinear;break;case _p:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let H="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(U!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(H);return console.warn("THREE.KeyframeTrack:",H),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ye;case this.InterpolantFactoryMethodLinear:return Se;case this.InterpolantFactoryMethodSmooth:return _p}}getValueSize(){return this.values.length/this.times.length}shift(U){if(U!==0){let e=this.times;for(let H=0,p=e.length;H!==p;++H)e[H]+=U}return this}scale(U){if(U!==1){let e=this.times;for(let H=0,p=e.length;H!==p;++H)e[H]*=U}return this}trim(U,e){let H=this.times,p=H.length,o=0,n=p-1;for(;o!==p&&H[o]<U;)++o;for(;n!==-1&&H[n]>e;)--n;if(++n,o!==0||n!==p){o>=n&&(n=Math.max(n,1),o=n-1);let i=this.getValueSize();this.times=H.slice(o,n),this.values=this.values.slice(o*i,n*i)}return this}validate(){let U=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),U=!1);let H=this.times,p=this.values,o=H.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),U=!1);let n=null;for(let i=0;i!==o;i++){let a=H[i];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,i,a),U=!1;break}if(n!==null&&n>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,i,a,n),U=!1;break}n=a}if(p!==void 0&&is(p))for(let i=0,a=p.length;i!==a;++i){let s=p[i];if(isNaN(s)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,i,s),U=!1;break}}return U}optimize(){let U=this.times.slice(),e=this.values.slice(),H=this.getValueSize(),p=this.getInterpolation()===_p,o=U.length-1,n=1;for(let i=1;i<o;++i){let a=!1,s=U[i],w=U[i+1];if(s!==w&&(i!==1||s!==U[0]))if(p)a=!0;else{let r=i*H,B=r-H,x=r+H;for(let g=0;g!==H;++g){let P=e[r+g];if(P!==e[B+g]||P!==e[x+g]){a=!0;break}}}if(a){if(i!==n){U[n]=U[i];let r=i*H,B=n*H;for(let x=0;x!==H;++x)e[B+x]=e[r+x]}++n}}if(o>0){U[n]=U[o];for(let i=o*H,a=n*H,s=0;s!==H;++s)e[a+s]=e[i+s];++n}return n!==U.length?(this.times=U.slice(0,n),this.values=e.slice(0,n*H)):(this.times=U,this.values=e),this}clone(){let U=this.times.slice(),e=this.values.slice(),H=this.constructor,p=new H(this.name,U,e);return p.createInterpolant=this.createInterpolant,p}};K3.prototype.ValueTypeName="";K3.prototype.TimeBufferType=Float32Array;K3.prototype.ValueBufferType=Float32Array;K3.prototype.DefaultInterpolation=Se;Ue=class extends K3{constructor(U,e,H){super(U,e,H)}};Ue.prototype.ValueTypeName="bool";Ue.prototype.ValueBufferType=Array;Ue.prototype.DefaultInterpolation=ye;Ue.prototype.InterpolantFactoryMethodLinear=void 0;Ue.prototype.InterpolantFactoryMethodSmooth=void 0;Wt=class extends K3{constructor(U,e,H,p){super(U,e,H,p)}};Wt.prototype.ValueTypeName="color";SU=class extends K3{constructor(U,e,H,p){super(U,e,H,p)}};SU.prototype.ValueTypeName="number";bp=class extends qU{constructor(U,e,H,p){super(U,e,H,p)}interpolate_(U,e,H,p){let o=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=(H-e)/(p-e),s=U*i;for(let w=s+i;s!==w;s+=4)V3.slerpFlat(o,0,n,s-i,n,s,a);return o}},QU=class extends K3{constructor(U,e,H,p){super(U,e,H,p)}InterpolantFactoryMethodLinear(U){return new bp(this.times,this.values,this.getValueSize(),U)}};QU.prototype.ValueTypeName="quaternion";QU.prototype.InterpolantFactoryMethodSmooth=void 0;ee=class extends K3{constructor(U,e,H){super(U,e,H)}};ee.prototype.ValueTypeName="string";ee.prototype.ValueBufferType=Array;ee.prototype.DefaultInterpolation=ye;ee.prototype.InterpolantFactoryMethodLinear=void 0;ee.prototype.InterpolantFactoryMethodSmooth=void 0;vU=class extends K3{constructor(U,e,H,p){super(U,e,H,p)}};vU.prototype.ValueTypeName="vector";mt=class{constructor(U="",e=-1,H=[],p=bn){this.name=U,this.tracks=H,this.duration=e,this.blendMode=p,this.uuid=GU(),this.userData={},this.duration<0&&this.resetDuration()}static parse(U){let e=[],H=U.tracks,p=1/(U.fps||1);for(let n=0,i=H.length;n!==i;++n)e.push(rs(H[n]).scale(p));let o=new this(U.name,U.duration,e,U.blendMode);return o.uuid=U.uuid,o.userData=JSON.parse(U.userData||"{}"),o}static toJSON(U){let e=[],H=U.tracks,p={name:U.name,duration:U.duration,tracks:e,uuid:U.uuid,blendMode:U.blendMode,userData:JSON.stringify(U.userData)};for(let o=0,n=H.length;o!==n;++o)e.push(K3.toJSON(H[o]));return p}static CreateFromMorphTargetSequence(U,e,H,p){let o=e.length,n=[];for(let i=0;i<o;i++){let a=[],s=[];a.push((i+o-1)%o,i,(i+1)%o),s.push(0,1,0);let w=as(a);a=K8(a,1,w),s=K8(s,1,w),!p&&a[0]===0&&(a.push(o),s.push(s[0])),n.push(new SU(".morphTargetInfluences["+e[i].name+"]",a,s).scale(1/H))}return new this(U,-1,n)}static findByName(U,e){let H=U;if(!Array.isArray(U)){let p=U;H=p.geometry&&p.geometry.animations||p.animations}for(let p=0;p<H.length;p++)if(H[p].name===e)return H[p];return null}static CreateClipsFromMorphTargetSequences(U,e,H){let p={},o=/^([\w-]*?)([\d]+)$/;for(let i=0,a=U.length;i<a;i++){let s=U[i],w=s.name.match(o);if(w&&w.length>1){let r=w[1],B=p[r];B||(p[r]=B=[]),B.push(s)}}let n=[];for(let i in p)n.push(this.CreateFromMorphTargetSequence(i,p[i],e,H));return n}static parseAnimation(U,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!U)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let H=function(r,B,x,g,P){if(x.length!==0){let $=[],h=[];jn(x,$,h,g),$.length!==0&&P.push(new r(B,$,h))}},p=[],o=U.name||"default",n=U.fps||30,i=U.blendMode,a=U.length||-1,s=U.hierarchy||[];for(let r=0;r<s.length;r++){let B=s[r].keys;if(!(!B||B.length===0))if(B[0].morphTargets){let x={},g;for(g=0;g<B.length;g++)if(B[g].morphTargets)for(let P=0;P<B[g].morphTargets.length;P++)x[B[g].morphTargets[P]]=-1;for(let P in x){let $=[],h=[];for(let D=0;D!==B[g].morphTargets.length;++D){let l=B[g];$.push(l.time),h.push(l.morphTarget===P?1:0)}p.push(new SU(".morphTargetInfluence["+P+"]",$,h))}a=x.length*n}else{let x=".bones["+e[r].name+"]";H(vU,x+".position",B,"pos",p),H(QU,x+".quaternion",B,"rot",p),H(vU,x+".scale",B,"scl",p)}}return p.length===0?null:new this(o,a,p,i)}resetDuration(){let U=this.tracks,e=0;for(let H=0,p=U.length;H!==p;++H){let o=this.tracks[H];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let U=0;U<this.tracks.length;U++)this.tracks[U].trim(0,this.duration);return this}validate(){let U=!0;for(let e=0;e<this.tracks.length;e++)U=U&&this.tracks[e].validate();return U}optimize(){for(let U=0;U<this.tracks.length;U++)this.tracks[U].optimize();return this}clone(){let U=[];for(let H=0;H<this.tracks.length;H++)U.push(this.tracks[H].clone());let e=new this.constructor(this.name,this.duration,U,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};AU={enabled:!1,files:{},add:function(t,U){this.enabled!==!1&&(this.files[t]=U)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},Tp=class{constructor(U,e,H){let p=this,o=!1,n=0,i=0,a,s=[];this.onStart=void 0,this.onLoad=U,this.onProgress=e,this.onError=H,this.abortController=new AbortController,this.itemStart=function(w){i++,o===!1&&p.onStart!==void 0&&p.onStart(w,n,i),o=!0},this.itemEnd=function(w){n++,p.onProgress!==void 0&&p.onProgress(w,n,i),n===i&&(o=!1,p.onLoad!==void 0&&p.onLoad())},this.itemError=function(w){p.onError!==void 0&&p.onError(w)},this.resolveURL=function(w){return a?a(w):w},this.setURLModifier=function(w){return a=w,this},this.addHandler=function(w,r){return s.push(w,r),this},this.removeHandler=function(w){let r=s.indexOf(w);return r!==-1&&s.splice(r,2),this},this.getHandler=function(w){for(let r=0,B=s.length;r<B;r+=2){let x=s[r],g=s[r+1];if(x.global&&(x.lastIndex=0),x.test(w))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zn=new Tp,FU=class{constructor(U){this.manager=U!==void 0?U:zn,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(U,e){let H=this;return new Promise(function(p,o){H.load(U,p,e,o)})}parse(){}setCrossOrigin(U){return this.crossOrigin=U,this}setWithCredentials(U){return this.withCredentials=U,this}setPath(U){return this.path=U,this}setResourcePath(U){return this.resourcePath=U,this}setRequestHeader(U){return this.requestHeader=U,this}abort(){return this}};FU.DEFAULT_MATERIAL_NAME="__DEFAULT";kU={},m7=class extends Error{constructor(U,e){super(U),this.response=e}},TH=class extends FU{constructor(U){super(U),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(U,e,H,p){U===void 0&&(U=""),this.path!==void 0&&(U=this.path+U),U=this.manager.resolveURL(U);let o=AU.get(`file:${U}`);if(o!==void 0)return this.manager.itemStart(U),setTimeout(()=>{e&&e(o),this.manager.itemEnd(U)},0),o;if(kU[U]!==void 0){kU[U].push({onLoad:e,onProgress:H,onError:p});return}kU[U]=[],kU[U].push({onLoad:e,onProgress:H,onError:p});let n=new Request(U,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),i=this.mimeType,a=this.responseType;fetch(n).then(s=>{if(s.status===200||s.status===0){if(s.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||s.body===void 0||s.body.getReader===void 0)return s;let w=kU[U],r=s.body.getReader(),B=s.headers.get("X-File-Size")||s.headers.get("Content-Length"),x=B?parseInt(B):0,g=x!==0,P=0,$=new ReadableStream({start(h){D();function D(){r.read().then(({done:l,value:_})=>{if(l)h.close();else{P+=_.byteLength;let X=new ProgressEvent("progress",{lengthComputable:g,loaded:P,total:x});for(let O=0,m=w.length;O<m;O++){let S=w[O];S.onProgress&&S.onProgress(X)}h.enqueue(_),D()}},l=>{h.error(l)})}}});return new Response($)}else throw new m7(`fetch for "${s.url}" responded with ${s.status}: ${s.statusText}`,s)}).then(s=>{switch(a){case"arraybuffer":return s.arrayBuffer();case"blob":return s.blob();case"document":return s.text().then(w=>new DOMParser().parseFromString(w,i));case"json":return s.json();default:if(i==="")return s.text();{let r=/charset="?([^;"\s]*)"?/i.exec(i),B=r&&r[1]?r[1].toLowerCase():void 0,x=new TextDecoder(B);return s.arrayBuffer().then(g=>x.decode(g))}}}).then(s=>{AU.add(`file:${U}`,s);let w=kU[U];delete kU[U];for(let r=0,B=w.length;r<B;r++){let x=w[r];x.onLoad&&x.onLoad(s)}}).catch(s=>{let w=kU[U];if(w===void 0)throw this.manager.itemError(U),s;delete kU[U];for(let r=0,B=w.length;r<B;r++){let x=w[r];x.onError&&x.onError(s)}this.manager.itemError(U)}).finally(()=>{this.manager.itemEnd(U)}),this.manager.itemStart(U)}setResponseType(U){return this.responseType=U,this}setMimeType(U){return this.mimeType=U,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},$H=new WeakMap,yp=class extends FU{constructor(U){super(U)}load(U,e,H,p){this.path!==void 0&&(U=this.path+U),U=this.manager.resolveURL(U);let o=this,n=AU.get(`image:${U}`);if(n!==void 0){if(n.complete===!0)o.manager.itemStart(U),setTimeout(function(){e&&e(n),o.manager.itemEnd(U)},0);else{let r=$H.get(n);r===void 0&&(r=[],$H.set(n,r)),r.push({onLoad:e,onError:p})}return n}let i=_H("img");function a(){w(),e&&e(this);let r=$H.get(this)||[];for(let B=0;B<r.length;B++){let x=r[B];x.onLoad&&x.onLoad(this)}$H.delete(this),o.manager.itemEnd(U)}function s(r){w(),p&&p(r),AU.remove(`image:${U}`);let B=$H.get(this)||[];for(let x=0;x<B.length;x++){let g=B[x];g.onError&&g.onError(r)}$H.delete(this),o.manager.itemError(U),o.manager.itemEnd(U)}function w(){i.removeEventListener("load",a,!1),i.removeEventListener("error",s,!1)}return i.addEventListener("load",a,!1),i.addEventListener("error",s,!1),U.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(i.crossOrigin=this.crossOrigin),AU.add(`image:${U}`,i),o.manager.itemStart(U),i.src=U,i}},Re=class extends FU{constructor(U){super(U)}load(U,e,H,p){let o=new l3,n=new yp(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(U,function(i){o.image=i,o.needsUpdate=!0,e!==void 0&&e(o)},H,p),o}},Ce=class extends r3{constructor(U,e=1){super(),this.isLight=!0,this.type="Light",this.color=new u0(U),this.intensity=e}dispose(){}copy(U,e){return super.copy(U,e),this.color.copy(U.color),this.intensity=U.intensity,this}toJSON(U){let e=super.toJSON(U);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Et=class extends Ce{constructor(U,e,H){super(U,H),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(r3.DEFAULT_UP),this.updateMatrix(),this.groundColor=new u0(e)}copy(U,e){return super.copy(U,e),this.groundColor.copy(U.groundColor),this}},c7=new Q0,q8=new E,Un=new E,At=class{constructor(U){this.camera=U,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new O0(512,512),this.mapType=OU,this.map=null,this.mapPass=null,this.matrix=new Q0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mH,this._frameExtents=new O0(1,1),this._viewportCount=1,this._viewports=[new z0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(U){let e=this.camera,H=this.matrix;q8.setFromMatrixPosition(U.matrixWorld),e.position.copy(q8),Un.setFromMatrixPosition(U.target.matrixWorld),e.lookAt(Un),e.updateMatrixWorld(),c7.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(c7,e.coordinateSystem,e.reversedDepth),e.reversedDepth?H.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):H.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),H.multiply(c7)}getViewport(U){return this._viewports[U]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(U){return this.camera=U.camera.clone(),this.intensity=U.intensity,this.bias=U.bias,this.radius=U.radius,this.autoUpdate=U.autoUpdate,this.needsUpdate=U.needsUpdate,this.normalBias=U.normalBias,this.blurSamples=U.blurSamples,this.mapSize.copy(U.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let U={};return this.intensity!==1&&(U.intensity=this.intensity),this.bias!==0&&(U.bias=this.bias),this.normalBias!==0&&(U.normalBias=this.normalBias),this.radius!==1&&(U.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(U.mapSize=this.mapSize.toArray()),U.camera=this.camera.toJSON(!1).object,delete U.camera.matrix,U}},E7=class extends At{constructor(){super(new _3(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(U){let e=this.camera,H=Qe*2*U.angle*this.focus,p=this.mapSize.width/this.mapSize.height*this.aspect,o=U.distance||e.far;(H!==e.fov||p!==e.aspect||o!==e.far)&&(e.fov=H,e.aspect=p,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(U)}copy(U){return super.copy(U),this.focus=U.focus,this}},bt=class extends Ce{constructor(U,e,H=0,p=Math.PI/3,o=0,n=2){super(U,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(r3.DEFAULT_UP),this.updateMatrix(),this.target=new r3,this.distance=H,this.angle=p,this.penumbra=o,this.decay=n,this.map=null,this.shadow=new E7}get power(){return this.intensity*Math.PI}set power(U){this.intensity=U/Math.PI}dispose(){this.shadow.dispose()}copy(U,e){return super.copy(U,e),this.distance=U.distance,this.angle=U.angle,this.penumbra=U.penumbra,this.decay=U.decay,this.target=U.target.clone(),this.shadow=U.shadow.clone(),this}},en=new Q0,nt=new E,D7=new E,A7=class extends At{constructor(){super(new _3(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new O0(4,2),this._viewportCount=6,this._viewports=[new z0(2,1,1,1),new z0(0,1,1,1),new z0(3,1,1,1),new z0(1,1,1,1),new z0(3,0,1,1),new z0(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(U,e=0){let H=this.camera,p=this.matrix,o=U.distance||H.far;o!==H.far&&(H.far=o,H.updateProjectionMatrix()),nt.setFromMatrixPosition(U.matrixWorld),H.position.copy(nt),D7.copy(H.position),D7.add(this._cubeDirections[e]),H.up.copy(this._cubeUps[e]),H.lookAt(D7),H.updateMatrixWorld(),p.makeTranslation(-nt.x,-nt.y,-nt.z),en.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),this._frustum.setFromProjectionMatrix(en,H.coordinateSystem,H.reversedDepth)}},Me=class extends Ce{constructor(U,e,H=0,p=2){super(U,e),this.isPointLight=!0,this.type="PointLight",this.distance=H,this.decay=p,this.shadow=new A7}get power(){return this.intensity*4*Math.PI}set power(U){this.intensity=U/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(U,e){return super.copy(U,e),this.distance=U.distance,this.decay=U.decay,this.shadow=U.shadow.clone(),this}},Le=class extends $t{constructor(U=-1,e=1,H=1,p=-1,o=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=U,this.right=e,this.top=H,this.bottom=p,this.near=o,this.far=n,this.updateProjectionMatrix()}copy(U,e){return super.copy(U,e),this.left=U.left,this.right=U.right,this.top=U.top,this.bottom=U.bottom,this.near=U.near,this.far=U.far,this.zoom=U.zoom,this.view=U.view===null?null:Object.assign({},U.view),this}setViewOffset(U,e,H,p,o,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=U,this.view.fullHeight=e,this.view.offsetX=H,this.view.offsetY=p,this.view.width=o,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let U=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),H=(this.right+this.left)/2,p=(this.top+this.bottom)/2,o=H-U,n=H+U,i=p+e,a=p-e;if(this.view!==null&&this.view.enabled){let s=(this.right-this.left)/this.view.fullWidth/this.zoom,w=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=s*this.view.offsetX,n=o+s*this.view.width,i-=w*this.view.offsetY,a=i-w*this.view.height}this.projectionMatrix.makeOrthographic(o,n,i,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(U){let e=super.toJSON(U);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},b7=class extends At{constructor(){super(new Le(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ie=class extends Ce{constructor(U,e){super(U,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(r3.DEFAULT_UP),this.updateMatrix(),this.target=new r3,this.shadow=new b7}dispose(){this.shadow.dispose()}copy(U){return super.copy(U),this.target=U.target.clone(),this.shadow=U.shadow.clone(),this}},He=class{static extractUrlBase(U){let e=U.lastIndexOf("/");return e===-1?"./":U.slice(0,e+1)}static resolveURL(U,e){return typeof U!="string"||U===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(U)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(U)||/^data:.*,.*$/i.test(U)||/^blob:.*$/i.test(U)?U:e+U)}},l7=new WeakMap,Tt=class extends FU{constructor(U){super(U),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(U){return this.options=U,this}load(U,e,H,p){U===void 0&&(U=""),this.path!==void 0&&(U=this.path+U),U=this.manager.resolveURL(U);let o=this,n=AU.get(`image-bitmap:${U}`);if(n!==void 0){if(o.manager.itemStart(U),n.then){n.then(s=>{if(l7.has(n)===!0)p&&p(l7.get(n)),o.manager.itemError(U),o.manager.itemEnd(U);else return e&&e(s),o.manager.itemEnd(U),s});return}return setTimeout(function(){e&&e(n),o.manager.itemEnd(U)},0),n}let i={};i.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",i.headers=this.requestHeader,i.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(U,i).then(function(s){return s.blob()}).then(function(s){return createImageBitmap(s,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(s){return AU.add(`image-bitmap:${U}`,s),e&&e(s),o.manager.itemEnd(U),s}).catch(function(s){p&&p(s),l7.set(a,s),AU.remove(`image-bitmap:${U}`),o.manager.itemError(U),o.manager.itemEnd(U)});AU.add(`image-bitmap:${U}`,a),o.manager.itemStart(U)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Sp=class extends _3{constructor(U=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=U}},eo="\\[\\]\\.:\\/",ws=new RegExp("["+eo+"]","g"),Ho="[^"+eo+"]",Bs="[^"+eo.replace("\\.","")+"]",hs=/((?:WC+[\/:])*)/.source.replace("WC",Ho),xs=/(WCOD+)?/.source.replace("WCOD",Bs),$s=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ho),gs=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ho),Ps=new RegExp("^"+hs+xs+$s+gs+"$"),fs=["material","materials","bones","map"],T7=class{constructor(U,e,H){let p=H||e3.parseTrackName(e);this._targetGroup=U,this._bindings=U.subscribe_(e,p)}getValue(U,e){this.bind();let H=this._targetGroup.nCachedObjects_,p=this._bindings[H];p!==void 0&&p.getValue(U,e)}setValue(U,e){let H=this._bindings;for(let p=this._targetGroup.nCachedObjects_,o=H.length;p!==o;++p)H[p].setValue(U,e)}bind(){let U=this._bindings;for(let e=this._targetGroup.nCachedObjects_,H=U.length;e!==H;++e)U[e].bind()}unbind(){let U=this._bindings;for(let e=this._targetGroup.nCachedObjects_,H=U.length;e!==H;++e)U[e].unbind()}},e3=class t{constructor(U,e,H){this.path=e,this.parsedPath=H||t.parseTrackName(e),this.node=t.findNode(U,this.parsedPath.nodeName),this.rootNode=U,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(U,e,H){return U&&U.isAnimationObjectGroup?new t.Composite(U,e,H):new t(U,e,H)}static sanitizeNodeName(U){return U.replace(/\s/g,"_").replace(ws,"")}static parseTrackName(U){let e=Ps.exec(U);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+U);let H={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},p=H.nodeName&&H.nodeName.lastIndexOf(".");if(p!==void 0&&p!==-1){let o=H.nodeName.substring(p+1);fs.indexOf(o)!==-1&&(H.nodeName=H.nodeName.substring(0,p),H.objectName=o)}if(H.propertyName===null||H.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+U);return H}static findNode(U,e){if(e===void 0||e===""||e==="."||e===-1||e===U.name||e===U.uuid)return U;if(U.skeleton){let H=U.skeleton.getBoneByName(e);if(H!==void 0)return H}if(U.children){let H=function(o){for(let n=0;n<o.length;n++){let i=o[n];if(i.name===e||i.uuid===e)return i;let a=H(i.children);if(a)return a}return null},p=H(U.children);if(p)return p}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(U,e){U[e]=this.targetObject[this.propertyName]}_getValue_array(U,e){let H=this.resolvedProperty;for(let p=0,o=H.length;p!==o;++p)U[e++]=H[p]}_getValue_arrayElement(U,e){U[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(U,e){this.resolvedProperty.toArray(U,e)}_setValue_direct(U,e){this.targetObject[this.propertyName]=U[e]}_setValue_direct_setNeedsUpdate(U,e){this.targetObject[this.propertyName]=U[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(U,e){this.targetObject[this.propertyName]=U[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(U,e){let H=this.resolvedProperty;for(let p=0,o=H.length;p!==o;++p)H[p]=U[e++]}_setValue_array_setNeedsUpdate(U,e){let H=this.resolvedProperty;for(let p=0,o=H.length;p!==o;++p)H[p]=U[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(U,e){let H=this.resolvedProperty;for(let p=0,o=H.length;p!==o;++p)H[p]=U[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(U,e){this.resolvedProperty[this.propertyIndex]=U[e]}_setValue_arrayElement_setNeedsUpdate(U,e){this.resolvedProperty[this.propertyIndex]=U[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(U,e){this.resolvedProperty[this.propertyIndex]=U[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(U,e){this.resolvedProperty.fromArray(U,e)}_setValue_fromArray_setNeedsUpdate(U,e){this.resolvedProperty.fromArray(U,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(U,e){this.resolvedProperty.fromArray(U,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(U,e){this.bind(),this.getValue(U,e)}_setValue_unbound(U,e){this.bind(),this.setValue(U,e)}bind(){let U=this.node,e=this.parsedPath,H=e.objectName,p=e.propertyName,o=e.propertyIndex;if(U||(U=t.findNode(this.rootNode,e.nodeName),this.node=U),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!U){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(H){let s=e.objectIndex;switch(H){case"materials":if(!U.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!U.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}U=U.material.materials;break;case"bones":if(!U.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}U=U.skeleton.bones;for(let w=0;w<U.length;w++)if(U[w].name===s){s=w;break}break;case"map":if("map"in U){U=U.map;break}if(!U.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!U.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}U=U.material.map;break;default:if(U[H]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}U=U[H]}if(s!==void 0){if(U[s]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,U);return}U=U[s]}}let n=U[p];if(n===void 0){let s=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+s+"."+p+" but it wasn't found.",U);return}let i=this.Versioning.None;this.targetObject=U,U.isMaterial===!0?i=this.Versioning.NeedsUpdate:U.isObject3D===!0&&(i=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(o!==void 0){if(p==="morphTargetInfluences"){if(!U.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!U.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}U.morphTargetDictionary[o]!==void 0&&(o=U.morphTargetDictionary[o])}a=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=o}else n.fromArray!==void 0&&n.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(a=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=p;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][i]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};e3.Composite=T7;e3.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};e3.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};e3.prototype.GetterByBindingType=[e3.prototype._getValue_direct,e3.prototype._getValue_array,e3.prototype._getValue_arrayElement,e3.prototype._getValue_toArray];e3.prototype.SetterByBindingTypeAndVersioning=[[e3.prototype._setValue_direct,e3.prototype._setValue_direct_setNeedsUpdate,e3.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[e3.prototype._setValue_array,e3.prototype._setValue_array_setNeedsUpdate,e3.prototype._setValue_array_setMatrixWorldNeedsUpdate],[e3.prototype._setValue_arrayElement,e3.prototype._setValue_arrayElement_setNeedsUpdate,e3.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[e3.prototype._setValue_fromArray,e3.prototype._setValue_fromArray_setNeedsUpdate,e3.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Vx=new Float32Array(1),yH=class{constructor(U=1,e=0,H=0){this.radius=U,this.phi=e,this.theta=H}set(U,e,H){return this.radius=U,this.phi=e,this.theta=H,this}copy(U){return this.radius=U.radius,this.phi=U.phi,this.theta=U.theta,this}makeSafe(){return this.phi=R0(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(U){return this.setFromCartesianCoords(U.x,U.y,U.z)}setFromCartesianCoords(U,e,H){return this.radius=Math.sqrt(U*U+e*e+H*H),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(U,H),this.phi=Math.acos(R0(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},yt=class extends TU{constructor(U,e=null){super(),this.object=U,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(U){if(U===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=U}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function gi(){let t=null,U=!1,e=null,H=null;function p(o,n){e(o,n),H=t.requestAnimationFrame(p)}return{start:function(){U!==!0&&e!==null&&(H=t.requestAnimationFrame(p),U=!0)},stop:function(){t.cancelAnimationFrame(H),U=!1},setAnimationLoop:function(o){e=o},setContext:function(o){t=o}}}function Ds(t){let U=new WeakMap;function e(i,a){let s=i.array,w=i.usage,r=s.byteLength,B=t.createBuffer();t.bindBuffer(a,B),t.bufferData(a,s,w),i.onUploadCallback();let x;if(s instanceof Float32Array)x=t.FLOAT;else if(typeof Float16Array<"u"&&s instanceof Float16Array)x=t.HALF_FLOAT;else if(s instanceof Uint16Array)i.isFloat16BufferAttribute?x=t.HALF_FLOAT:x=t.UNSIGNED_SHORT;else if(s instanceof Int16Array)x=t.SHORT;else if(s instanceof Uint32Array)x=t.UNSIGNED_INT;else if(s instanceof Int32Array)x=t.INT;else if(s instanceof Int8Array)x=t.BYTE;else if(s instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(s instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+s);return{buffer:B,type:x,bytesPerElement:s.BYTES_PER_ELEMENT,version:i.version,size:r}}function H(i,a,s){let w=a.array,r=a.updateRanges;if(t.bindBuffer(s,i),r.length===0)t.bufferSubData(s,0,w);else{r.sort((x,g)=>x.start-g.start);let B=0;for(let x=1;x<r.length;x++){let g=r[B],P=r[x];P.start<=g.start+g.count+1?g.count=Math.max(g.count,P.start+P.count-g.start):(++B,r[B]=P)}r.length=B+1;for(let x=0,g=r.length;x<g;x++){let P=r[x];t.bufferSubData(s,P.start*w.BYTES_PER_ELEMENT,w,P.start,P.count)}a.clearUpdateRanges()}a.onUploadCallback()}function p(i){return i.isInterleavedBufferAttribute&&(i=i.data),U.get(i)}function o(i){i.isInterleavedBufferAttribute&&(i=i.data);let a=U.get(i);a&&(t.deleteBuffer(a.buffer),U.delete(i))}function n(i,a){if(i.isInterleavedBufferAttribute&&(i=i.data),i.isGLBufferAttribute){let w=U.get(i);(!w||w.version<i.version)&&U.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version});return}let s=U.get(i);if(s===void 0)U.set(i,e(i,a));else if(s.version<i.version){if(s.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");H(s.buffer,i,a),s.version=i.version}}return{get:p,remove:o,update:n}}function HB(t,U,e,H,p,o,n){let i=new u0(0),a=o===!0?0:1,s,w,r=null,B=0,x=null;function g(l){let _=l.isScene===!0?l.background:null;return _&&_.isTexture&&(_=(l.backgroundBlurriness>0?e:U).get(_)),_}function P(l){let _=!1,X=g(l);X===null?h(i,a):X&&X.isColor&&(h(X,1),_=!0);let O=t.xr.getEnvironmentBlendMode();O==="additive"?H.buffers.color.setClear(0,0,0,1,n):O==="alpha-blend"&&H.buffers.color.setClear(0,0,0,0,n),(t.autoClear||_)&&(H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function $(l,_){let X=g(_);X&&(X.isCubeTexture||X.mapping===St)?(w===void 0&&(w=new h3(new xe(1,1,1),new j3({name:"BackgroundCubeMaterial",uniforms:Ne(CU.backgroundCube.uniforms),vertexShader:CU.backgroundCube.vertexShader,fragmentShader:CU.backgroundCube.fragmentShader,side:G3,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),w.geometry.deleteAttribute("normal"),w.geometry.deleteAttribute("uv"),w.onBeforeRender=function(O,m,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(w.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),p.update(w)),Ze.copy(_.backgroundRotation),Ze.x*=-1,Ze.y*=-1,Ze.z*=-1,X.isCubeTexture&&X.isRenderTargetTexture===!1&&(Ze.y*=-1,Ze.z*=-1),w.material.uniforms.envMap.value=X,w.material.uniforms.flipEnvMap.value=X.isCubeTexture&&X.isRenderTargetTexture===!1?-1:1,w.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,w.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,w.material.uniforms.backgroundRotation.value.setFromMatrix4(eB.makeRotationFromEuler(Ze)),w.material.toneMapped=I0.getTransfer(X.colorSpace)!==J0,(r!==X||B!==X.version||x!==t.toneMapping)&&(w.material.needsUpdate=!0,r=X,B=X.version,x=t.toneMapping),w.layers.enableAll(),l.unshift(w,w.geometry,w.material,0,0,null)):X&&X.isTexture&&(s===void 0&&(s=new h3(new ge(2,2),new j3({name:"BackgroundMaterial",uniforms:Ne(CU.background.uniforms),vertexShader:CU.background.vertexShader,fragmentShader:CU.background.fragmentShader,side:uU,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),s.geometry.deleteAttribute("normal"),Object.defineProperty(s.material,"map",{get:function(){return this.uniforms.t2D.value}}),p.update(s)),s.material.uniforms.t2D.value=X,s.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,s.material.toneMapped=I0.getTransfer(X.colorSpace)!==J0,X.matrixAutoUpdate===!0&&X.updateMatrix(),s.material.uniforms.uvTransform.value.copy(X.matrix),(r!==X||B!==X.version||x!==t.toneMapping)&&(s.material.needsUpdate=!0,r=X,B=X.version,x=t.toneMapping),s.layers.enableAll(),l.unshift(s,s.geometry,s.material,0,0,null))}function h(l,_){l.getRGB(A1,Uo(t)),H.buffers.color.setClear(A1.r,A1.g,A1.b,_,n)}function D(){w!==void 0&&(w.geometry.dispose(),w.material.dispose(),w=void 0),s!==void 0&&(s.geometry.dispose(),s.material.dispose(),s=void 0)}return{getClearColor:function(){return i},setClearColor:function(l,_=1){i.set(l),a=_,h(i,a)},getClearAlpha:function(){return a},setClearAlpha:function(l){a=l,h(i,a)},render:P,addToRenderList:$,dispose:D}}function tB(t,U){let e=t.getParameter(t.MAX_VERTEX_ATTRIBS),H={},p=B(null),o=p,n=!1;function i(G,A,R,M,j){let Z=!1,V=r(M,R,A);o!==V&&(o=V,s(o.object)),Z=x(G,M,R,j),Z&&g(G,M,R,j),j!==null&&U.update(j,t.ELEMENT_ARRAY_BUFFER),(Z||n)&&(n=!1,_(G,A,R,M),j!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,U.get(j).buffer))}function a(){return t.createVertexArray()}function s(G){return t.bindVertexArray(G)}function w(G){return t.deleteVertexArray(G)}function r(G,A,R){let M=R.wireframe===!0,j=H[G.id];j===void 0&&(j={},H[G.id]=j);let Z=j[A.id];Z===void 0&&(Z={},j[A.id]=Z);let V=Z[M];return V===void 0&&(V=B(a()),Z[M]=V),V}function B(G){let A=[],R=[],M=[];for(let j=0;j<e;j++)A[j]=0,R[j]=0,M[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:M,object:G,attributes:{},index:null}}function x(G,A,R,M){let j=o.attributes,Z=A.attributes,V=0,e0=R.getAttributes();for(let C in e0)if(e0[C].location>=0){let s0=j[C],l0=Z[C];if(l0===void 0&&(C==="instanceMatrix"&&G.instanceMatrix&&(l0=G.instanceMatrix),C==="instanceColor"&&G.instanceColor&&(l0=G.instanceColor)),s0===void 0||s0.attribute!==l0||l0&&s0.data!==l0.data)return!0;V++}return o.attributesNum!==V||o.index!==M}function g(G,A,R,M){let j={},Z=A.attributes,V=0,e0=R.getAttributes();for(let C in e0)if(e0[C].location>=0){let s0=Z[C];s0===void 0&&(C==="instanceMatrix"&&G.instanceMatrix&&(s0=G.instanceMatrix),C==="instanceColor"&&G.instanceColor&&(s0=G.instanceColor));let l0={};l0.attribute=s0,s0&&s0.data&&(l0.data=s0.data),j[C]=l0,V++}o.attributes=j,o.attributesNum=V,o.index=M}function P(){let G=o.newAttributes;for(let A=0,R=G.length;A<R;A++)G[A]=0}function $(G){h(G,0)}function h(G,A){let R=o.newAttributes,M=o.enabledAttributes,j=o.attributeDivisors;R[G]=1,M[G]===0&&(t.enableVertexAttribArray(G),M[G]=1),j[G]!==A&&(t.vertexAttribDivisor(G,A),j[G]=A)}function D(){let G=o.newAttributes,A=o.enabledAttributes;for(let R=0,M=A.length;R<M;R++)A[R]!==G[R]&&(t.disableVertexAttribArray(R),A[R]=0)}function l(G,A,R,M,j,Z,V){V===!0?t.vertexAttribIPointer(G,A,R,j,Z):t.vertexAttribPointer(G,A,R,M,j,Z)}function _(G,A,R,M){P();let j=M.attributes,Z=R.getAttributes(),V=A.defaultAttributeValues;for(let e0 in Z){let C=Z[e0];if(C.location>=0){let o0=j[e0];if(o0===void 0&&(e0==="instanceMatrix"&&G.instanceMatrix&&(o0=G.instanceMatrix),e0==="instanceColor"&&G.instanceColor&&(o0=G.instanceColor)),o0!==void 0){let s0=o0.normalized,l0=o0.itemSize,C0=U.get(o0);if(C0===void 0)continue;let t3=C0.buffer,i3=C0.type,N0=C0.bytesPerElement,z=i3===t.INT||i3===t.UNSIGNED_INT||o0.gpuType===Zp;if(o0.isInterleavedBufferAttribute){let Y=o0.data,B0=Y.stride,A0=o0.offset;if(Y.isInstancedInterleavedBuffer){for(let D0=0;D0<C.locationSize;D0++)h(C.location+D0,Y.meshPerAttribute);G.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let D0=0;D0<C.locationSize;D0++)$(C.location+D0);t.bindBuffer(t.ARRAY_BUFFER,t3);for(let D0=0;D0<C.locationSize;D0++)l(C.location+D0,l0/C.locationSize,i3,s0,B0*N0,(A0+l0/C.locationSize*D0)*N0,z)}else{if(o0.isInstancedBufferAttribute){for(let Y=0;Y<C.locationSize;Y++)h(C.location+Y,o0.meshPerAttribute);G.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=o0.meshPerAttribute*o0.count)}else for(let Y=0;Y<C.locationSize;Y++)$(C.location+Y);t.bindBuffer(t.ARRAY_BUFFER,t3);for(let Y=0;Y<C.locationSize;Y++)l(C.location+Y,l0/C.locationSize,i3,s0,l0*N0,l0/C.locationSize*Y*N0,z)}}else if(V!==void 0){let s0=V[e0];if(s0!==void 0)switch(s0.length){case 2:t.vertexAttrib2fv(C.location,s0);break;case 3:t.vertexAttrib3fv(C.location,s0);break;case 4:t.vertexAttrib4fv(C.location,s0);break;default:t.vertexAttrib1fv(C.location,s0)}}}}D()}function X(){S();for(let G in H){let A=H[G];for(let R in A){let M=A[R];for(let j in M)w(M[j].object),delete M[j];delete A[R]}delete H[G]}}function O(G){if(H[G.id]===void 0)return;let A=H[G.id];for(let R in A){let M=A[R];for(let j in M)w(M[j].object),delete M[j];delete A[R]}delete H[G.id]}function m(G){for(let A in H){let R=H[A];if(R[G.id]===void 0)continue;let M=R[G.id];for(let j in M)w(M[j].object),delete M[j];delete R[G.id]}}function S(){u(),n=!0,o!==p&&(o=p,s(o.object))}function u(){p.geometry=null,p.program=null,p.wireframe=!1}return{setup:i,reset:S,resetDefaultState:u,dispose:X,releaseStatesOfGeometry:O,releaseStatesOfProgram:m,initAttributes:P,enableAttribute:$,disableUnusedAttributes:D}}function pB(t,U,e){let H;function p(s){H=s}function o(s,w){t.drawArrays(H,s,w),e.update(w,H,1)}function n(s,w,r){r!==0&&(t.drawArraysInstanced(H,s,w,r),e.update(w,H,r))}function i(s,w,r){if(r===0)return;U.get("WEBGL_multi_draw").multiDrawArraysWEBGL(H,s,0,w,0,r);let x=0;for(let g=0;g<r;g++)x+=w[g];e.update(x,H,1)}function a(s,w,r,B){if(r===0)return;let x=U.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<s.length;g++)n(s[g],w[g],B[g]);else{x.multiDrawArraysInstancedWEBGL(H,s,0,w,0,B,0,r);let g=0;for(let P=0;P<r;P++)g+=w[P]*B[P];e.update(g,H,1)}}this.setMode=p,this.render=o,this.renderInstances=n,this.renderMultiDraw=i,this.renderMultiDrawInstances=a}function oB(t,U,e,H){let p;function o(){if(p!==void 0)return p;if(U.has("EXT_texture_filter_anisotropic")===!0){let m=U.get("EXT_texture_filter_anisotropic");p=t.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else p=0;return p}function n(m){return!(m!==sU&&H.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function i(m){let S=m===ce&&(U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float"));return!(m!==OU&&H.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&m!==xU&&!S)}function a(m){if(m==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=e.precision!==void 0?e.precision:"highp",w=a(s);w!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",w,"instead."),s=w);let r=e.logarithmicDepthBuffer===!0,B=e.reversedDepthBuffer===!0&&U.has("EXT_clip_control"),x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=t.getParameter(t.MAX_TEXTURE_SIZE),$=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),D=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),l=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),X=g>0,O=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:a,textureFormatReadable:n,textureTypeReadable:i,precision:s,logarithmicDepthBuffer:r,reversedDepthBuffer:B,maxTextures:x,maxVertexTextures:g,maxTextureSize:P,maxCubemapSize:$,maxAttributes:h,maxVertexUniforms:D,maxVaryings:l,maxFragmentUniforms:_,vertexTextures:X,maxSamples:O}}function nB(t){let U=this,e=null,H=0,p=!1,o=!1,n=new hU,i=new y0,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(r,B){let x=r.length!==0||B||H!==0||p;return p=B,H=r.length,x},this.beginShadows=function(){o=!0,w(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(r,B){e=w(r,B,0)},this.setState=function(r,B,x){let g=r.clippingPlanes,P=r.clipIntersection,$=r.clipShadows,h=t.get(r);if(!p||g===null||g.length===0||o&&!$)o?w(null):s();else{let D=o?0:H,l=D*4,_=h.clippingState||null;a.value=_,_=w(g,B,l,x);for(let X=0;X!==l;++X)_[X]=e[X];h.clippingState=_,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=D}};function s(){a.value!==e&&(a.value=e,a.needsUpdate=H>0),U.numPlanes=H,U.numIntersection=0}function w(r,B,x,g){let P=r!==null?r.length:0,$=null;if(P!==0){if($=a.value,g!==!0||$===null){let h=x+P*4,D=B.matrixWorldInverse;i.getNormalMatrix(D),($===null||$.length<h)&&($=new Float32Array(h));for(let l=0,_=x;l!==P;++l,_+=4)n.copy(r[l]).applyMatrix4(D,i),n.normal.toArray($,_),$[_+3]=n.constant}a.value=$,a.needsUpdate=!0}return U.numPlanes=P,U.numIntersection=0,$}}function iB(t){let U=new WeakMap;function e(n,i){return i===jp?n.mapping=Ve:i===zp&&(n.mapping=je),n}function H(n){if(n&&n.isTexture){let i=n.mapping;if(i===jp||i===zp)if(U.has(n)){let a=U.get(n).texture;return e(a,n.mapping)}else{let a=n.image;if(a&&a.height>0){let s=new GH(a.height);return s.fromEquirectangularTexture(t,n),U.set(n,s),n.addEventListener("dispose",p),e(s.texture,n.mapping)}else return null}}return n}function p(n){let i=n.target;i.removeEventListener("dispose",p);let a=U.get(i);a!==void 0&&(U.delete(i),a.dispose())}function o(){U=new WeakMap}return{get:H,dispose:o}}function sB(t){let U=[],e=[],H=[],p=t,o=t-MH+1+Nn.length;for(let n=0;n<o;n++){let i=Math.pow(2,p);e.push(i);let a=1/i;n>t-MH?a=Nn[n-t+MH-1]:n===0&&(a=0),H.push(a);let s=1/(i-2),w=-s,r=1+s,B=[w,w,r,w,r,r,w,w,r,r,w,r],x=6,g=6,P=3,$=2,h=1,D=new Float32Array(P*g*x),l=new Float32Array($*g*x),_=new Float32Array(h*g*x);for(let O=0;O<x;O++){let m=O%3*2/3-1,S=O>2?0:-1,u=[m,S,0,m+2/3,S,0,m+2/3,S+1,0,m,S,0,m+2/3,S+1,0,m,S+1,0];D.set(u,P*g*O),l.set(B,$*g*O);let G=[O,O,O,O,O,O];_.set(G,h*g*O)}let X=new Y3;X.setAttribute("position",new c3(D,P)),X.setAttribute("uv",new c3(l,$)),X.setAttribute("faceIndex",new c3(_,h)),U.push(X),p>MH&&p--}return{lodPlanes:U,sizeLods:e,sigmas:H}}function Yn(t,U,e){let H=new yU(t,U,e);return H.texture.mapping=St,H.texture.name="PMREM.cubeUv",H.scissorTest=!0,H}function b1(t,U,e,H,p){t.viewport.set(U,e,H,p),t.scissor.set(U,e,H,p)}function rB(t,U,e){let H=new Float32Array(Je),p=new E(0,1,0);return new j3({name:"SphericalGaussianBlur",defines:{n:Je,CUBEUV_TEXEL_WIDTH:1/U,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:H},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:p}},vertexShader:_o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:te,depthTest:!1,depthWrite:!1})}function Jn(){return new j3({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:te,depthTest:!1,depthWrite:!1})}function Kn(){return new j3({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:te,depthTest:!1,depthWrite:!1})}function _o(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function wB(t){let U=new WeakMap,e=null;function H(i){if(i&&i.isTexture){let a=i.mapping,s=a===jp||a===zp,w=a===Ve||a===je;if(s||w){let r=U.get(i),B=r!==void 0?r.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==B)return e===null&&(e=new IH(t)),r=s?e.fromEquirectangular(i,r):e.fromCubemap(i,r),r.texture.pmremVersion=i.pmremVersion,U.set(i,r),r.texture;if(r!==void 0)return r.texture;{let x=i.image;return s&&x&&x.height>0||w&&x&&p(x)?(e===null&&(e=new IH(t)),r=s?e.fromEquirectangular(i):e.fromCubemap(i),r.texture.pmremVersion=i.pmremVersion,U.set(i,r),i.addEventListener("dispose",o),r.texture):null}}}return i}function p(i){let a=0,s=6;for(let w=0;w<s;w++)i[w]!==void 0&&a++;return a===s}function o(i){let a=i.target;a.removeEventListener("dispose",o);let s=U.get(a);s!==void 0&&(U.delete(a),s.dispose())}function n(){U=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:H,dispose:n}}function BB(t){let U={};function e(H){if(U[H]!==void 0)return U[H];let p;switch(H){case"WEBGL_depth_texture":p=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":p=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":p=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":p=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:p=t.getExtension(H)}return U[H]=p,p}return{has:function(H){return e(H)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(H){let p=e(H);return p===null&&cH("THREE.WebGLRenderer: "+H+" extension not supported."),p}}}function hB(t,U,e,H){let p={},o=new WeakMap;function n(r){let B=r.target;B.index!==null&&U.remove(B.index);for(let g in B.attributes)U.remove(B.attributes[g]);B.removeEventListener("dispose",n),delete p[B.id];let x=o.get(B);x&&(U.remove(x),o.delete(B)),H.releaseStatesOfGeometry(B),B.isInstancedBufferGeometry===!0&&delete B._maxInstanceCount,e.memory.geometries--}function i(r,B){return p[B.id]===!0||(B.addEventListener("dispose",n),p[B.id]=!0,e.memory.geometries++),B}function a(r){let B=r.attributes;for(let x in B)U.update(B[x],t.ARRAY_BUFFER)}function s(r){let B=[],x=r.index,g=r.attributes.position,P=0;if(x!==null){let D=x.array;P=x.version;for(let l=0,_=D.length;l<_;l+=3){let X=D[l+0],O=D[l+1],m=D[l+2];B.push(X,O,O,m,m,X)}}else if(g!==void 0){let D=g.array;P=g.version;for(let l=0,_=D.length/3-1;l<_;l+=3){let X=l+0,O=l+1,m=l+2;B.push(X,O,O,m,m,X)}}else return;let $=new(q7(B)?xt:ht)(B,1);$.version=P;let h=o.get(r);h&&U.remove(h),o.set(r,$)}function w(r){let B=o.get(r);if(B){let x=r.index;x!==null&&B.version<x.version&&s(r)}else s(r);return o.get(r)}return{get:i,update:a,getWireframeAttribute:w}}function xB(t,U,e){let H;function p(B){H=B}let o,n;function i(B){o=B.type,n=B.bytesPerElement}function a(B,x){t.drawElements(H,x,o,B*n),e.update(x,H,1)}function s(B,x,g){g!==0&&(t.drawElementsInstanced(H,x,o,B*n,g),e.update(x,H,g))}function w(B,x,g){if(g===0)return;U.get("WEBGL_multi_draw").multiDrawElementsWEBGL(H,x,0,o,B,0,g);let $=0;for(let h=0;h<g;h++)$+=x[h];e.update($,H,1)}function r(B,x,g,P){if(g===0)return;let $=U.get("WEBGL_multi_draw");if($===null)for(let h=0;h<B.length;h++)s(B[h]/n,x[h],P[h]);else{$.multiDrawElementsInstancedWEBGL(H,x,0,o,B,0,P,0,g);let h=0;for(let D=0;D<g;D++)h+=x[D]*P[D];e.update(h,H,1)}}this.setMode=p,this.setIndex=i,this.render=a,this.renderInstances=s,this.renderMultiDraw=w,this.renderMultiDrawInstances=r}function $B(t){let U={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function H(o,n,i){switch(e.calls++,n){case t.TRIANGLES:e.triangles+=i*(o/3);break;case t.LINES:e.lines+=i*(o/2);break;case t.LINE_STRIP:e.lines+=i*(o-1);break;case t.LINE_LOOP:e.lines+=i*o;break;case t.POINTS:e.points+=i*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n);break}}function p(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:U,render:e,programs:null,autoReset:!0,reset:p,update:H}}function gB(t,U,e){let H=new WeakMap,p=new z0;function o(n,i,a){let s=n.morphTargetInfluences,w=i.morphAttributes.position||i.morphAttributes.normal||i.morphAttributes.color,r=w!==void 0?w.length:0,B=H.get(i);if(B===void 0||B.count!==r){let u=function(){m.dispose(),H.delete(i),i.removeEventListener("dispose",u)};B!==void 0&&B.texture.dispose();let x=i.morphAttributes.position!==void 0,g=i.morphAttributes.normal!==void 0,P=i.morphAttributes.color!==void 0,$=i.morphAttributes.position||[],h=i.morphAttributes.normal||[],D=i.morphAttributes.color||[],l=0;x===!0&&(l=1),g===!0&&(l=2),P===!0&&(l=3);let _=i.attributes.position.count*l,X=1;_>U.maxTextureSize&&(X=Math.ceil(_/U.maxTextureSize),_=U.maxTextureSize);let O=new Float32Array(_*X*4*r),m=new wt(O,_,X,r);m.type=xU,m.needsUpdate=!0;let S=l*4;for(let G=0;G<r;G++){let A=$[G],R=h[G],M=D[G],j=_*X*4*G;for(let Z=0;Z<A.count;Z++){let V=Z*S;x===!0&&(p.fromBufferAttribute(A,Z),O[j+V+0]=p.x,O[j+V+1]=p.y,O[j+V+2]=p.z,O[j+V+3]=0),g===!0&&(p.fromBufferAttribute(R,Z),O[j+V+4]=p.x,O[j+V+5]=p.y,O[j+V+6]=p.z,O[j+V+7]=0),P===!0&&(p.fromBufferAttribute(M,Z),O[j+V+8]=p.x,O[j+V+9]=p.y,O[j+V+10]=p.z,O[j+V+11]=M.itemSize===4?p.w:1)}}B={count:r,texture:m,size:new O0(_,X)},H.set(i,B),i.addEventListener("dispose",u)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)a.getUniforms().setValue(t,"morphTexture",n.morphTexture,e);else{let x=0;for(let P=0;P<s.length;P++)x+=s[P];let g=i.morphTargetsRelative?1:1-x;a.getUniforms().setValue(t,"morphTargetBaseInfluence",g),a.getUniforms().setValue(t,"morphTargetInfluences",s)}a.getUniforms().setValue(t,"morphTargetsTexture",B.texture,e),a.getUniforms().setValue(t,"morphTargetsTextureSize",B.size)}return{update:o}}function PB(t,U,e,H){let p=new WeakMap;function o(a){let s=H.render.frame,w=a.geometry,r=U.get(a,w);if(p.get(r)!==s&&(U.update(r),p.set(r,s)),a.isInstancedMesh&&(a.hasEventListener("dispose",i)===!1&&a.addEventListener("dispose",i),p.get(a)!==s&&(e.update(a.instanceMatrix,t.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,t.ARRAY_BUFFER),p.set(a,s))),a.isSkinnedMesh){let B=a.skeleton;p.get(B)!==s&&(B.update(),p.set(B,s))}return r}function n(){p=new WeakMap}function i(a){let s=a.target;s.removeEventListener("dispose",i),e.remove(s.instanceMatrix),s.instanceColor!==null&&e.remove(s.instanceColor)}return{update:o,dispose:n}}function VH(t,U,e){let H=t[0];if(H<=0||H>0)return t;let p=U*e,o=Ui[p];if(o===void 0&&(o=new Float32Array(p),Ui[p]=o),U!==0){H.toArray(o,0);for(let n=1,i=0;n!==U;++n)i+=e,t[n].toArray(o,i)}return o}function u3(t,U){if(t.length!==U.length)return!1;for(let e=0,H=t.length;e<H;e++)if(t[e]!==U[e])return!1;return!0}function d3(t,U){for(let e=0,H=U.length;e<H;e++)t[e]=U[e]}function S1(t,U){let e=ei[U];e===void 0&&(e=new Int32Array(U),ei[U]=e);for(let H=0;H!==U;++H)e[H]=t.allocateTextureUnit();return e}function fB(t,U){let e=this.cache;e[0]!==U&&(t.uniform1f(this.addr,U),e[0]=U)}function _B(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y)&&(t.uniform2f(this.addr,U.x,U.y),e[0]=U.x,e[1]=U.y);else{if(u3(e,U))return;t.uniform2fv(this.addr,U),d3(e,U)}}function cB(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z)&&(t.uniform3f(this.addr,U.x,U.y,U.z),e[0]=U.x,e[1]=U.y,e[2]=U.z);else if(U.r!==void 0)(e[0]!==U.r||e[1]!==U.g||e[2]!==U.b)&&(t.uniform3f(this.addr,U.r,U.g,U.b),e[0]=U.r,e[1]=U.g,e[2]=U.b);else{if(u3(e,U))return;t.uniform3fv(this.addr,U),d3(e,U)}}function DB(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z||e[3]!==U.w)&&(t.uniform4f(this.addr,U.x,U.y,U.z,U.w),e[0]=U.x,e[1]=U.y,e[2]=U.z,e[3]=U.w);else{if(u3(e,U))return;t.uniform4fv(this.addr,U),d3(e,U)}}function lB(t,U){let e=this.cache,H=U.elements;if(H===void 0){if(u3(e,U))return;t.uniformMatrix2fv(this.addr,!1,U),d3(e,U)}else{if(u3(e,H))return;pi.set(H),t.uniformMatrix2fv(this.addr,!1,pi),d3(e,H)}}function GB(t,U){let e=this.cache,H=U.elements;if(H===void 0){if(u3(e,U))return;t.uniformMatrix3fv(this.addr,!1,U),d3(e,U)}else{if(u3(e,H))return;ti.set(H),t.uniformMatrix3fv(this.addr,!1,ti),d3(e,H)}}function uB(t,U){let e=this.cache,H=U.elements;if(H===void 0){if(u3(e,U))return;t.uniformMatrix4fv(this.addr,!1,U),d3(e,U)}else{if(u3(e,H))return;Hi.set(H),t.uniformMatrix4fv(this.addr,!1,Hi),d3(e,H)}}function dB(t,U){let e=this.cache;e[0]!==U&&(t.uniform1i(this.addr,U),e[0]=U)}function XB(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y)&&(t.uniform2i(this.addr,U.x,U.y),e[0]=U.x,e[1]=U.y);else{if(u3(e,U))return;t.uniform2iv(this.addr,U),d3(e,U)}}function OB(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z)&&(t.uniform3i(this.addr,U.x,U.y,U.z),e[0]=U.x,e[1]=U.y,e[2]=U.z);else{if(u3(e,U))return;t.uniform3iv(this.addr,U),d3(e,U)}}function WB(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z||e[3]!==U.w)&&(t.uniform4i(this.addr,U.x,U.y,U.z,U.w),e[0]=U.x,e[1]=U.y,e[2]=U.z,e[3]=U.w);else{if(u3(e,U))return;t.uniform4iv(this.addr,U),d3(e,U)}}function mB(t,U){let e=this.cache;e[0]!==U&&(t.uniform1ui(this.addr,U),e[0]=U)}function EB(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y)&&(t.uniform2ui(this.addr,U.x,U.y),e[0]=U.x,e[1]=U.y);else{if(u3(e,U))return;t.uniform2uiv(this.addr,U),d3(e,U)}}function AB(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z)&&(t.uniform3ui(this.addr,U.x,U.y,U.z),e[0]=U.x,e[1]=U.y,e[2]=U.z);else{if(u3(e,U))return;t.uniform3uiv(this.addr,U),d3(e,U)}}function bB(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z||e[3]!==U.w)&&(t.uniform4ui(this.addr,U.x,U.y,U.z,U.w),e[0]=U.x,e[1]=U.y,e[2]=U.z,e[3]=U.w);else{if(u3(e,U))return;t.uniform4uiv(this.addr,U),d3(e,U)}}function TB(t,U,e){let H=this.cache,p=e.allocateTextureUnit();H[0]!==p&&(t.uniform1i(this.addr,p),H[0]=p);let o;this.type===t.SAMPLER_2D_SHADOW?(qn.compareFunction=Y7,o=qn):o=Pi,e.setTexture2D(U||o,p)}function yB(t,U,e){let H=this.cache,p=e.allocateTextureUnit();H[0]!==p&&(t.uniform1i(this.addr,p),H[0]=p),e.setTexture3D(U||_i,p)}function SB(t,U,e){let H=this.cache,p=e.allocateTextureUnit();H[0]!==p&&(t.uniform1i(this.addr,p),H[0]=p),e.setTextureCube(U||ci,p)}function QB(t,U,e){let H=this.cache,p=e.allocateTextureUnit();H[0]!==p&&(t.uniform1i(this.addr,p),H[0]=p),e.setTexture2DArray(U||fi,p)}function vB(t){switch(t){case 5126:return fB;case 35664:return _B;case 35665:return cB;case 35666:return DB;case 35674:return lB;case 35675:return GB;case 35676:return uB;case 5124:case 35670:return dB;case 35667:case 35671:return XB;case 35668:case 35672:return OB;case 35669:case 35673:return WB;case 5125:return mB;case 36294:return EB;case 36295:return AB;case 36296:return bB;case 35678:case 36198:case 36298:case 36306:case 35682:return TB;case 35679:case 36299:case 36307:return yB;case 35680:case 36300:case 36308:case 36293:return SB;case 36289:case 36303:case 36311:case 36292:return QB}}function FB(t,U){t.uniform1fv(this.addr,U)}function RB(t,U){let e=VH(U,this.size,2);t.uniform2fv(this.addr,e)}function CB(t,U){let e=VH(U,this.size,3);t.uniform3fv(this.addr,e)}function MB(t,U){let e=VH(U,this.size,4);t.uniform4fv(this.addr,e)}function LB(t,U){let e=VH(U,this.size,4);t.uniformMatrix2fv(this.addr,!1,e)}function IB(t,U){let e=VH(U,this.size,9);t.uniformMatrix3fv(this.addr,!1,e)}function VB(t,U){let e=VH(U,this.size,16);t.uniformMatrix4fv(this.addr,!1,e)}function jB(t,U){t.uniform1iv(this.addr,U)}function zB(t,U){t.uniform2iv(this.addr,U)}function NB(t,U){t.uniform3iv(this.addr,U)}function ZB(t,U){t.uniform4iv(this.addr,U)}function kB(t,U){t.uniform1uiv(this.addr,U)}function YB(t,U){t.uniform2uiv(this.addr,U)}function JB(t,U){t.uniform3uiv(this.addr,U)}function KB(t,U){t.uniform4uiv(this.addr,U)}function qB(t,U,e){let H=this.cache,p=U.length,o=S1(e,p);u3(H,o)||(t.uniform1iv(this.addr,o),d3(H,o));for(let n=0;n!==p;++n)e.setTexture2D(U[n]||Pi,o[n])}function Uh(t,U,e){let H=this.cache,p=U.length,o=S1(e,p);u3(H,o)||(t.uniform1iv(this.addr,o),d3(H,o));for(let n=0;n!==p;++n)e.setTexture3D(U[n]||_i,o[n])}function eh(t,U,e){let H=this.cache,p=U.length,o=S1(e,p);u3(H,o)||(t.uniform1iv(this.addr,o),d3(H,o));for(let n=0;n!==p;++n)e.setTextureCube(U[n]||ci,o[n])}function Hh(t,U,e){let H=this.cache,p=U.length,o=S1(e,p);u3(H,o)||(t.uniform1iv(this.addr,o),d3(H,o));for(let n=0;n!==p;++n)e.setTexture2DArray(U[n]||fi,o[n])}function th(t){switch(t){case 5126:return FB;case 35664:return RB;case 35665:return CB;case 35666:return MB;case 35674:return LB;case 35675:return IB;case 35676:return VB;case 5124:case 35670:return jB;case 35667:case 35671:return zB;case 35668:case 35672:return NB;case 35669:case 35673:return ZB;case 5125:return kB;case 36294:return YB;case 36295:return JB;case 36296:return KB;case 35678:case 36198:case 36298:case 36306:case 35682:return qB;case 35679:case 36299:case 36307:return Uh;case 35680:case 36300:case 36308:case 36293:return eh;case 36289:case 36303:case 36311:case 36292:return Hh}}function oi(t,U){t.seq.push(U),t.map[U.id]=U}function ph(t,U,e){let H=t.name,p=H.length;for(ro.lastIndex=0;;){let o=ro.exec(H),n=ro.lastIndex,i=o[1],a=o[2]==="]",s=o[3];if(a&&(i=i|0),s===void 0||s==="["&&n+2===p){oi(e,s===void 0?new wo(i,t,U):new Bo(i,t,U));break}else{let r=e.map[i];r===void 0&&(r=new ho(i),oi(e,r)),e=r}}}function ni(t,U,e){let H=t.createShader(U);return t.shaderSource(H,e),t.compileShader(H),H}function ih(t,U){let e=t.split(`
`),H=[],p=Math.max(U-6,0),o=Math.min(U+6,e.length);for(let n=p;n<o;n++){let i=n+1;H.push(`${i===U?">":" "} ${i}: ${e[n]}`)}return H.join(`
`)}function ah(t){I0._getMatrix(ii,I0.workingColorSpace,t);let U=`mat3( ${ii.elements.map(e=>e.toFixed(4))} )`;switch(I0.getTransfer(t)){case st:return[U,"LinearTransferOETF"];case J0:return[U,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[U,"LinearTransferOETF"]}}function ai(t,U,e){let H=t.getShaderParameter(U,t.COMPILE_STATUS),o=(t.getShaderInfoLog(U)||"").trim();if(H&&o==="")return"";let n=/ERROR: 0:(\d+)/.exec(o);if(n){let i=parseInt(n[1]);return e.toUpperCase()+`

`+o+`

`+ih(t.getShaderSource(U),i)}else return o}function sh(t,U){let e=ah(U);return[`vec4 ${t}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rh(t,U){let e;switch(U){case dn:e="Linear";break;case Xn:e="Reinhard";break;case On:e="Cineon";break;case Wn:e="ACESFilmic";break;case Vp:e="AgX";break;case En:e="Neutral";break;case mn:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",U),e="Linear"}return"vec3 "+t+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function wh(){I0.getLuminanceCoefficients(T1);let t=T1.x.toFixed(4),U=T1.y.toFixed(4),e=T1.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${U}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bh(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lt).join(`
`)}function hh(t){let U=[];for(let e in t){let H=t[e];H!==!1&&U.push("#define "+e+" "+H)}return U.join(`
`)}function xh(t,U){let e={},H=t.getProgramParameter(U,t.ACTIVE_ATTRIBUTES);for(let p=0;p<H;p++){let o=t.getActiveAttrib(U,p),n=o.name,i=1;o.type===t.FLOAT_MAT2&&(i=2),o.type===t.FLOAT_MAT3&&(i=3),o.type===t.FLOAT_MAT4&&(i=4),e[n]={type:o.type,location:t.getAttribLocation(U,n),locationSize:i}}return e}function Lt(t){return t!==""}function si(t,U){let e=U.numSpotLightShadows+U.numSpotLightMaps-U.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,U.numDirLights).replace(/NUM_SPOT_LIGHTS/g,U.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,U.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,U.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,U.numPointLights).replace(/NUM_HEMI_LIGHTS/g,U.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,U.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,U.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,U.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,U.numPointLightShadows)}function ri(t,U){return t.replace(/NUM_CLIPPING_PLANES/g,U.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,U.numClippingPlanes-U.numClipIntersection)}function xo(t){return t.replace($h,Ph)}function Ph(t,U){let e=F0[U];if(e===void 0){let H=gh.get(U);if(H!==void 0)e=F0[H],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',U,H);else throw new Error("Can not resolve #include <"+U+">")}return xo(e)}function wi(t){return t.replace(fh,_h)}function _h(t,U,e,H){let p="";for(let o=parseInt(U);o<parseInt(e);o++)p+=H.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return p}function Bi(t){let U=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?U+=`
#define HIGH_PRECISION`:t.precision==="mediump"?U+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(U+=`
#define LOW_PRECISION`),U}function ch(t){let U="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===S7?U="SHADOWMAP_TYPE_PCF":t.shadowMapType===Qp?U="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===RU&&(U="SHADOWMAP_TYPE_VSM"),U}function Dh(t){let U="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ve:case je:U="ENVMAP_TYPE_CUBE";break;case St:U="ENVMAP_TYPE_CUBE_UV";break}return U}function lh(t){let U="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===je&&(U="ENVMAP_MODE_REFRACTION"),U}function Gh(t){let U="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case R7:U="ENVMAP_BLENDING_MULTIPLY";break;case Gn:U="ENVMAP_BLENDING_MIX";break;case un:U="ENVMAP_BLENDING_ADD";break}return U}function uh(t){let U=t.envMapCubeUVHeight;if(U===null)return null;let e=Math.log2(U)-2,H=1/U;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:H,maxMip:e}}function dh(t,U,e,H){let p=t.getContext(),o=e.defines,n=e.vertexShader,i=e.fragmentShader,a=ch(e),s=Dh(e),w=lh(e),r=Gh(e),B=uh(e),x=Bh(e),g=hh(o),P=p.createProgram(),$,h,D=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?($=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lt).join(`
`),$.length>0&&($+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lt).join(`
`),h.length>0&&(h+=`
`)):($=[Bi(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+w:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lt).join(`
`),h=[Bi(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+s:"",e.envMap?"#define "+w:"",e.envMap?"#define "+r:"",B?"#define CUBEUV_TEXEL_WIDTH "+B.texelWidth:"",B?"#define CUBEUV_TEXEL_HEIGHT "+B.texelHeight:"",B?"#define CUBEUV_MAX_MIP "+B.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==XU?"#define TONE_MAPPING":"",e.toneMapping!==XU?F0.tonemapping_pars_fragment:"",e.toneMapping!==XU?rh("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",F0.colorspace_pars_fragment,sh("linearToOutputTexel",e.outputColorSpace),wh(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lt).join(`
`)),n=xo(n),n=si(n,e),n=ri(n,e),i=xo(i),i=si(i,e),i=ri(i,e),n=wi(n),i=wi(i),e.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,$=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+$,h=["#define varying in",e.glslVersion===J7?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===J7?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let l=D+$+n,_=D+h+i,X=ni(p,p.VERTEX_SHADER,l),O=ni(p,p.FRAGMENT_SHADER,_);p.attachShader(P,X),p.attachShader(P,O),e.index0AttributeName!==void 0?p.bindAttribLocation(P,0,e.index0AttributeName):e.morphTargets===!0&&p.bindAttribLocation(P,0,"position"),p.linkProgram(P);function m(A){if(t.debug.checkShaderErrors){let R=p.getProgramInfoLog(P)||"",M=p.getShaderInfoLog(X)||"",j=p.getShaderInfoLog(O)||"",Z=R.trim(),V=M.trim(),e0=j.trim(),C=!0,o0=!0;if(p.getProgramParameter(P,p.LINK_STATUS)===!1)if(C=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(p,P,X,O);else{let s0=ai(p,X,"vertex"),l0=ai(p,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+p.getError()+" - VALIDATE_STATUS "+p.getProgramParameter(P,p.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+Z+`
`+s0+`
`+l0)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(V===""||e0==="")&&(o0=!1);o0&&(A.diagnostics={runnable:C,programLog:Z,vertexShader:{log:V,prefix:$},fragmentShader:{log:e0,prefix:h}})}p.deleteShader(X),p.deleteShader(O),S=new LH(p,P),u=xh(p,P)}let S;this.getUniforms=function(){return S===void 0&&m(this),S};let u;this.getAttributes=function(){return u===void 0&&m(this),u};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=p.getProgramParameter(P,oh)),G},this.destroy=function(){H.releaseStatesOfProgram(this),p.deleteProgram(P),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nh++,this.cacheKey=U,this.usedTimes=1,this.program=P,this.vertexShader=X,this.fragmentShader=O,this}function Oh(t,U,e,H,p,o,n){let i=new Bt,a=new $o,s=new Set,w=[],r=p.logarithmicDepthBuffer,B=p.vertexTextures,x=p.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function P(u){return s.add(u),u===0?"uv":`uv${u}`}function $(u,G,A,R,M){let j=R.fog,Z=M.geometry,V=u.isMeshStandardMaterial?R.environment:null,e0=(u.isMeshStandardMaterial?e:U).get(u.envMap||V),C=e0&&e0.mapping===St?e0.image.height:null,o0=g[u.type];u.precision!==null&&(x=p.getMaxPrecision(u.precision),x!==u.precision&&console.warn("THREE.WebGLProgram.getParameters:",u.precision,"not supported, using",x,"instead."));let s0=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,l0=s0!==void 0?s0.length:0,C0=0;Z.morphAttributes.position!==void 0&&(C0=1),Z.morphAttributes.normal!==void 0&&(C0=2),Z.morphAttributes.color!==void 0&&(C0=3);let t3,i3,N0,z;if(o0){let Z0=CU[o0];t3=Z0.vertexShader,i3=Z0.fragmentShader}else t3=u.vertexShader,i3=u.fragmentShader,a.update(u),N0=a.getVertexShaderID(u),z=a.getFragmentShaderID(u);let Y=t.getRenderTarget(),B0=t.state.buffers.depth.getReversed(),A0=M.isInstancedMesh===!0,D0=M.isBatchedMesh===!0,V0=!!u.map,S3=!!u.matcap,W=!!e0,a3=!!u.aoMap,T0=!!u.lightMap,m0=!!u.bumpMap,$0=!!u.normalMap,s3=!!u.displacementMap,g0=!!u.emissiveMap,v0=!!u.metalnessMap,O3=!!u.roughnessMap,$3=u.anisotropy>0,d=u.clearcoat>0,f=u.dispersion>0,Q=u.iridescence>0,I=u.sheen>0,k=u.transmission>0,L=$3&&!!u.anisotropyMap,c0=d&&!!u.clearcoatMap,H0=d&&!!u.clearcoatNormalMap,P0=d&&!!u.clearcoatRoughnessMap,f0=Q&&!!u.iridescenceMap,q=Q&&!!u.iridescenceThicknessMap,a0=I&&!!u.sheenColorMap,W0=I&&!!u.sheenRoughnessMap,_0=!!u.specularMap,n0=!!u.specularColorMap,S0=!!u.specularIntensityMap,b=k&&!!u.transmissionMap,U0=k&&!!u.thicknessMap,t0=!!u.gradientMap,w0=!!u.alphaMap,J=u.alphaTest>0,N=!!u.alphaHash,x0=!!u.extensions,b0=XU;u.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(b0=t.toneMapping);let p3={shaderID:o0,shaderType:u.type,shaderName:u.name,vertexShader:t3,fragmentShader:i3,defines:u.defines,customVertexShaderID:N0,customFragmentShaderID:z,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:x,batching:D0,batchingColor:D0&&M._colorsTexture!==null,instancing:A0,instancingColor:A0&&M.instanceColor!==null,instancingMorph:A0&&M.morphTexture!==null,supportsVertexTextures:B,outputColorSpace:Y===null?t.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:T3,alphaToCoverage:!!u.alphaToCoverage,map:V0,matcap:S3,envMap:W,envMapMode:W&&e0.mapping,envMapCubeUVHeight:C,aoMap:a3,lightMap:T0,bumpMap:m0,normalMap:$0,displacementMap:B&&s3,emissiveMap:g0,normalMapObjectSpace:$0&&u.normalMapType===yn,normalMapTangentSpace:$0&&u.normalMapType===k7,metalnessMap:v0,roughnessMap:O3,anisotropy:$3,anisotropyMap:L,clearcoat:d,clearcoatMap:c0,clearcoatNormalMap:H0,clearcoatRoughnessMap:P0,dispersion:f,iridescence:Q,iridescenceMap:f0,iridescenceThicknessMap:q,sheen:I,sheenColorMap:a0,sheenRoughnessMap:W0,specularMap:_0,specularColorMap:n0,specularIntensityMap:S0,transmission:k,transmissionMap:b,thicknessMap:U0,gradientMap:t0,opaque:u.transparent===!1&&u.blending===be&&u.alphaToCoverage===!1,alphaMap:w0,alphaTest:J,alphaHash:N,combine:u.combine,mapUv:V0&&P(u.map.channel),aoMapUv:a3&&P(u.aoMap.channel),lightMapUv:T0&&P(u.lightMap.channel),bumpMapUv:m0&&P(u.bumpMap.channel),normalMapUv:$0&&P(u.normalMap.channel),displacementMapUv:s3&&P(u.displacementMap.channel),emissiveMapUv:g0&&P(u.emissiveMap.channel),metalnessMapUv:v0&&P(u.metalnessMap.channel),roughnessMapUv:O3&&P(u.roughnessMap.channel),anisotropyMapUv:L&&P(u.anisotropyMap.channel),clearcoatMapUv:c0&&P(u.clearcoatMap.channel),clearcoatNormalMapUv:H0&&P(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P0&&P(u.clearcoatRoughnessMap.channel),iridescenceMapUv:f0&&P(u.iridescenceMap.channel),iridescenceThicknessMapUv:q&&P(u.iridescenceThicknessMap.channel),sheenColorMapUv:a0&&P(u.sheenColorMap.channel),sheenRoughnessMapUv:W0&&P(u.sheenRoughnessMap.channel),specularMapUv:_0&&P(u.specularMap.channel),specularColorMapUv:n0&&P(u.specularColorMap.channel),specularIntensityMapUv:S0&&P(u.specularIntensityMap.channel),transmissionMapUv:b&&P(u.transmissionMap.channel),thicknessMapUv:U0&&P(u.thicknessMap.channel),alphaMapUv:w0&&P(u.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&($0||$3),vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!Z.attributes.uv&&(V0||w0),fog:!!j,useFog:u.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:u.flatShading===!0&&u.wireframe===!1,sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:r,reversedDepthBuffer:B0,skinning:M.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:l0,morphTextureStride:C0,numDirLights:G.directional.length,numPointLights:G.point.length,numSpotLights:G.spot.length,numSpotLightMaps:G.spotLightMap.length,numRectAreaLights:G.rectArea.length,numHemiLights:G.hemi.length,numDirLightShadows:G.directionalShadowMap.length,numPointLightShadows:G.pointShadowMap.length,numSpotLightShadows:G.spotShadowMap.length,numSpotLightShadowsWithMaps:G.numSpotLightShadowsWithMaps,numLightProbes:G.numLightProbes,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:u.dithering,shadowMapEnabled:t.shadowMap.enabled&&A.length>0,shadowMapType:t.shadowMap.type,toneMapping:b0,decodeVideoTexture:V0&&u.map.isVideoTexture===!0&&I0.getTransfer(u.map.colorSpace)===J0,decodeVideoTextureEmissive:g0&&u.emissiveMap.isVideoTexture===!0&&I0.getTransfer(u.emissiveMap.colorSpace)===J0,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===z3,flipSided:u.side===G3,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:x0&&u.extensions.clipCullDistance===!0&&H.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(x0&&u.extensions.multiDraw===!0||D0)&&H.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:H.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return p3.vertexUv1s=s.has(1),p3.vertexUv2s=s.has(2),p3.vertexUv3s=s.has(3),s.clear(),p3}function h(u){let G=[];if(u.shaderID?G.push(u.shaderID):(G.push(u.customVertexShaderID),G.push(u.customFragmentShaderID)),u.defines!==void 0)for(let A in u.defines)G.push(A),G.push(u.defines[A]);return u.isRawShaderMaterial===!1&&(D(G,u),l(G,u),G.push(t.outputColorSpace)),G.push(u.customProgramCacheKey),G.join()}function D(u,G){u.push(G.precision),u.push(G.outputColorSpace),u.push(G.envMapMode),u.push(G.envMapCubeUVHeight),u.push(G.mapUv),u.push(G.alphaMapUv),u.push(G.lightMapUv),u.push(G.aoMapUv),u.push(G.bumpMapUv),u.push(G.normalMapUv),u.push(G.displacementMapUv),u.push(G.emissiveMapUv),u.push(G.metalnessMapUv),u.push(G.roughnessMapUv),u.push(G.anisotropyMapUv),u.push(G.clearcoatMapUv),u.push(G.clearcoatNormalMapUv),u.push(G.clearcoatRoughnessMapUv),u.push(G.iridescenceMapUv),u.push(G.iridescenceThicknessMapUv),u.push(G.sheenColorMapUv),u.push(G.sheenRoughnessMapUv),u.push(G.specularMapUv),u.push(G.specularColorMapUv),u.push(G.specularIntensityMapUv),u.push(G.transmissionMapUv),u.push(G.thicknessMapUv),u.push(G.combine),u.push(G.fogExp2),u.push(G.sizeAttenuation),u.push(G.morphTargetsCount),u.push(G.morphAttributeCount),u.push(G.numDirLights),u.push(G.numPointLights),u.push(G.numSpotLights),u.push(G.numSpotLightMaps),u.push(G.numHemiLights),u.push(G.numRectAreaLights),u.push(G.numDirLightShadows),u.push(G.numPointLightShadows),u.push(G.numSpotLightShadows),u.push(G.numSpotLightShadowsWithMaps),u.push(G.numLightProbes),u.push(G.shadowMapType),u.push(G.toneMapping),u.push(G.numClippingPlanes),u.push(G.numClipIntersection),u.push(G.depthPacking)}function l(u,G){i.disableAll(),G.supportsVertexTextures&&i.enable(0),G.instancing&&i.enable(1),G.instancingColor&&i.enable(2),G.instancingMorph&&i.enable(3),G.matcap&&i.enable(4),G.envMap&&i.enable(5),G.normalMapObjectSpace&&i.enable(6),G.normalMapTangentSpace&&i.enable(7),G.clearcoat&&i.enable(8),G.iridescence&&i.enable(9),G.alphaTest&&i.enable(10),G.vertexColors&&i.enable(11),G.vertexAlphas&&i.enable(12),G.vertexUv1s&&i.enable(13),G.vertexUv2s&&i.enable(14),G.vertexUv3s&&i.enable(15),G.vertexTangents&&i.enable(16),G.anisotropy&&i.enable(17),G.alphaHash&&i.enable(18),G.batching&&i.enable(19),G.dispersion&&i.enable(20),G.batchingColor&&i.enable(21),G.gradientMap&&i.enable(22),u.push(i.mask),i.disableAll(),G.fog&&i.enable(0),G.useFog&&i.enable(1),G.flatShading&&i.enable(2),G.logarithmicDepthBuffer&&i.enable(3),G.reversedDepthBuffer&&i.enable(4),G.skinning&&i.enable(5),G.morphTargets&&i.enable(6),G.morphNormals&&i.enable(7),G.morphColors&&i.enable(8),G.premultipliedAlpha&&i.enable(9),G.shadowMapEnabled&&i.enable(10),G.doubleSided&&i.enable(11),G.flipSided&&i.enable(12),G.useDepthPacking&&i.enable(13),G.dithering&&i.enable(14),G.transmission&&i.enable(15),G.sheen&&i.enable(16),G.opaque&&i.enable(17),G.pointsUvs&&i.enable(18),G.decodeVideoTexture&&i.enable(19),G.decodeVideoTextureEmissive&&i.enable(20),G.alphaToCoverage&&i.enable(21),u.push(i.mask)}function _(u){let G=g[u.type],A;if(G){let R=CU[G];A=E1.clone(R.uniforms)}else A=u.uniforms;return A}function X(u,G){let A;for(let R=0,M=w.length;R<M;R++){let j=w[R];if(j.cacheKey===G){A=j,++A.usedTimes;break}}return A===void 0&&(A=new dh(t,G,u,o),w.push(A)),A}function O(u){if(--u.usedTimes===0){let G=w.indexOf(u);w[G]=w[w.length-1],w.pop(),u.destroy()}}function m(u){a.remove(u)}function S(){a.dispose()}return{getParameters:$,getProgramCacheKey:h,getUniforms:_,acquireProgram:X,releaseProgram:O,releaseShaderCache:m,programs:w,dispose:S}}function Wh(){let t=new WeakMap;function U(n){return t.has(n)}function e(n){let i=t.get(n);return i===void 0&&(i={},t.set(n,i)),i}function H(n){t.delete(n)}function p(n,i,a){t.get(n)[i]=a}function o(){t=new WeakMap}return{has:U,get:e,remove:H,update:p,dispose:o}}function mh(t,U){return t.groupOrder!==U.groupOrder?t.groupOrder-U.groupOrder:t.renderOrder!==U.renderOrder?t.renderOrder-U.renderOrder:t.material.id!==U.material.id?t.material.id-U.material.id:t.z!==U.z?t.z-U.z:t.id-U.id}function hi(t,U){return t.groupOrder!==U.groupOrder?t.groupOrder-U.groupOrder:t.renderOrder!==U.renderOrder?t.renderOrder-U.renderOrder:t.z!==U.z?U.z-t.z:t.id-U.id}function xi(){let t=[],U=0,e=[],H=[],p=[];function o(){U=0,e.length=0,H.length=0,p.length=0}function n(r,B,x,g,P,$){let h=t[U];return h===void 0?(h={id:r.id,object:r,geometry:B,material:x,groupOrder:g,renderOrder:r.renderOrder,z:P,group:$},t[U]=h):(h.id=r.id,h.object=r,h.geometry=B,h.material=x,h.groupOrder=g,h.renderOrder=r.renderOrder,h.z=P,h.group=$),U++,h}function i(r,B,x,g,P,$){let h=n(r,B,x,g,P,$);x.transmission>0?H.push(h):x.transparent===!0?p.push(h):e.push(h)}function a(r,B,x,g,P,$){let h=n(r,B,x,g,P,$);x.transmission>0?H.unshift(h):x.transparent===!0?p.unshift(h):e.unshift(h)}function s(r,B){e.length>1&&e.sort(r||mh),H.length>1&&H.sort(B||hi),p.length>1&&p.sort(B||hi)}function w(){for(let r=U,B=t.length;r<B;r++){let x=t[r];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:H,transparent:p,init:o,push:i,unshift:a,finish:w,sort:s}}function Eh(){let t=new WeakMap;function U(H,p){let o=t.get(H),n;return o===void 0?(n=new xi,t.set(H,[n])):p>=o.length?(n=new xi,o.push(n)):n=o[p],n}function e(){t=new WeakMap}return{get:U,dispose:e}}function Ah(){let t={};return{get:function(U){if(t[U.id]!==void 0)return t[U.id];let e;switch(U.type){case"DirectionalLight":e={direction:new E,color:new u0};break;case"SpotLight":e={position:new E,direction:new E,color:new u0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new u0,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new u0,groundColor:new u0};break;case"RectAreaLight":e={color:new u0,position:new E,halfWidth:new E,halfHeight:new E};break}return t[U.id]=e,e}}}function bh(){let t={};return{get:function(U){if(t[U.id]!==void 0)return t[U.id];let e;switch(U.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new O0};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new O0};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new O0,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[U.id]=e,e}}}function yh(t,U){return(U.castShadow?2:0)-(t.castShadow?2:0)+(U.map?1:0)-(t.map?1:0)}function Sh(t){let U=new Ah,e=bh(),H={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let s=0;s<9;s++)H.probe.push(new E);let p=new E,o=new Q0,n=new Q0;function i(s){let w=0,r=0,B=0;for(let u=0;u<9;u++)H.probe[u].set(0,0,0);let x=0,g=0,P=0,$=0,h=0,D=0,l=0,_=0,X=0,O=0,m=0;s.sort(yh);for(let u=0,G=s.length;u<G;u++){let A=s[u],R=A.color,M=A.intensity,j=A.distance,Z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)w+=R.r*M,r+=R.g*M,B+=R.b*M;else if(A.isLightProbe){for(let V=0;V<9;V++)H.probe[V].addScaledVector(A.sh.coefficients[V],M);m++}else if(A.isDirectionalLight){let V=U.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let e0=A.shadow,C=e.get(A);C.shadowIntensity=e0.intensity,C.shadowBias=e0.bias,C.shadowNormalBias=e0.normalBias,C.shadowRadius=e0.radius,C.shadowMapSize=e0.mapSize,H.directionalShadow[x]=C,H.directionalShadowMap[x]=Z,H.directionalShadowMatrix[x]=A.shadow.matrix,D++}H.directional[x]=V,x++}else if(A.isSpotLight){let V=U.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(R).multiplyScalar(M),V.distance=j,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,H.spot[P]=V;let e0=A.shadow;if(A.map&&(H.spotLightMap[X]=A.map,X++,e0.updateMatrices(A),A.castShadow&&O++),H.spotLightMatrix[P]=e0.matrix,A.castShadow){let C=e.get(A);C.shadowIntensity=e0.intensity,C.shadowBias=e0.bias,C.shadowNormalBias=e0.normalBias,C.shadowRadius=e0.radius,C.shadowMapSize=e0.mapSize,H.spotShadow[P]=C,H.spotShadowMap[P]=Z,_++}P++}else if(A.isRectAreaLight){let V=U.get(A);V.color.copy(R).multiplyScalar(M),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),H.rectArea[$]=V,$++}else if(A.isPointLight){let V=U.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){let e0=A.shadow,C=e.get(A);C.shadowIntensity=e0.intensity,C.shadowBias=e0.bias,C.shadowNormalBias=e0.normalBias,C.shadowRadius=e0.radius,C.shadowMapSize=e0.mapSize,C.shadowCameraNear=e0.camera.near,C.shadowCameraFar=e0.camera.far,H.pointShadow[g]=C,H.pointShadowMap[g]=Z,H.pointShadowMatrix[g]=A.shadow.matrix,l++}H.point[g]=V,g++}else if(A.isHemisphereLight){let V=U.get(A);V.skyColor.copy(A.color).multiplyScalar(M),V.groundColor.copy(A.groundColor).multiplyScalar(M),H.hemi[h]=V,h++}}$>0&&(t.has("OES_texture_float_linear")===!0?(H.rectAreaLTC1=p0.LTC_FLOAT_1,H.rectAreaLTC2=p0.LTC_FLOAT_2):(H.rectAreaLTC1=p0.LTC_HALF_1,H.rectAreaLTC2=p0.LTC_HALF_2)),H.ambient[0]=w,H.ambient[1]=r,H.ambient[2]=B;let S=H.hash;(S.directionalLength!==x||S.pointLength!==g||S.spotLength!==P||S.rectAreaLength!==$||S.hemiLength!==h||S.numDirectionalShadows!==D||S.numPointShadows!==l||S.numSpotShadows!==_||S.numSpotMaps!==X||S.numLightProbes!==m)&&(H.directional.length=x,H.spot.length=P,H.rectArea.length=$,H.point.length=g,H.hemi.length=h,H.directionalShadow.length=D,H.directionalShadowMap.length=D,H.pointShadow.length=l,H.pointShadowMap.length=l,H.spotShadow.length=_,H.spotShadowMap.length=_,H.directionalShadowMatrix.length=D,H.pointShadowMatrix.length=l,H.spotLightMatrix.length=_+X-O,H.spotLightMap.length=X,H.numSpotLightShadowsWithMaps=O,H.numLightProbes=m,S.directionalLength=x,S.pointLength=g,S.spotLength=P,S.rectAreaLength=$,S.hemiLength=h,S.numDirectionalShadows=D,S.numPointShadows=l,S.numSpotShadows=_,S.numSpotMaps=X,S.numLightProbes=m,H.version=Th++)}function a(s,w){let r=0,B=0,x=0,g=0,P=0,$=w.matrixWorldInverse;for(let h=0,D=s.length;h<D;h++){let l=s[h];if(l.isDirectionalLight){let _=H.directional[r];_.direction.setFromMatrixPosition(l.matrixWorld),p.setFromMatrixPosition(l.target.matrixWorld),_.direction.sub(p),_.direction.transformDirection($),r++}else if(l.isSpotLight){let _=H.spot[x];_.position.setFromMatrixPosition(l.matrixWorld),_.position.applyMatrix4($),_.direction.setFromMatrixPosition(l.matrixWorld),p.setFromMatrixPosition(l.target.matrixWorld),_.direction.sub(p),_.direction.transformDirection($),x++}else if(l.isRectAreaLight){let _=H.rectArea[g];_.position.setFromMatrixPosition(l.matrixWorld),_.position.applyMatrix4($),n.identity(),o.copy(l.matrixWorld),o.premultiply($),n.extractRotation(o),_.halfWidth.set(l.width*.5,0,0),_.halfHeight.set(0,l.height*.5,0),_.halfWidth.applyMatrix4(n),_.halfHeight.applyMatrix4(n),g++}else if(l.isPointLight){let _=H.point[B];_.position.setFromMatrixPosition(l.matrixWorld),_.position.applyMatrix4($),B++}else if(l.isHemisphereLight){let _=H.hemi[P];_.direction.setFromMatrixPosition(l.matrixWorld),_.direction.transformDirection($),P++}}}return{setup:i,setupView:a,state:H}}function $i(t){let U=new Sh(t),e=[],H=[];function p(w){s.camera=w,e.length=0,H.length=0}function o(w){e.push(w)}function n(w){H.push(w)}function i(){U.setup(e)}function a(w){U.setupView(e,w)}let s={lightsArray:e,shadowsArray:H,camera:null,lights:U,transmissionRenderTarget:{}};return{init:p,state:s,setupLights:i,setupLightsView:a,pushLight:o,pushShadow:n}}function Qh(t){let U=new WeakMap;function e(p,o=0){let n=U.get(p),i;return n===void 0?(i=new $i(t),U.set(p,[i])):o>=n.length?(i=new $i(t),n.push(i)):i=n[o],i}function H(){U=new WeakMap}return{get:e,dispose:H}}function Rh(t,U,e){let H=new mH,p=new O0,o=new O0,n=new z0,i=new bH({depthPacking:m1}),a=new Wp,s={},w=e.maxTextureSize,r={[uU]:G3,[G3]:uU,[z3]:z3},B=new j3({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new O0},radius:{value:4}},vertexShader:vh,fragmentShader:Fh}),x=B.clone();x.defines.HORIZONTAL_PASS=1;let g=new Y3;g.setAttribute("position",new c3(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new h3(g,B),$=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=S7;let h=this.type;this.render=function(O,m,S){if($.enabled===!1||$.autoUpdate===!1&&$.needsUpdate===!1||O.length===0)return;let u=t.getRenderTarget(),G=t.getActiveCubeFace(),A=t.getActiveMipmapLevel(),R=t.state;R.setBlending(te),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let M=h!==RU&&this.type===RU,j=h===RU&&this.type!==RU;for(let Z=0,V=O.length;Z<V;Z++){let e0=O[Z],C=e0.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",e0,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;p.copy(C.mapSize);let o0=C.getFrameExtents();if(p.multiply(o0),o.copy(C.mapSize),(p.x>w||p.y>w)&&(p.x>w&&(o.x=Math.floor(w/o0.x),p.x=o.x*o0.x,C.mapSize.x=o.x),p.y>w&&(o.y=Math.floor(w/o0.y),p.y=o.y*o0.y,C.mapSize.y=o.y)),C.map===null||M===!0||j===!0){let l0=this.type!==RU?{minFilter:A3,magFilter:A3}:{};C.map!==null&&C.map.dispose(),C.map=new yU(p.x,p.y,l0),C.map.texture.name=e0.name+".shadowMap",C.camera.updateProjectionMatrix()}t.setRenderTarget(C.map),t.clear();let s0=C.getViewportCount();for(let l0=0;l0<s0;l0++){let C0=C.getViewport(l0);n.set(o.x*C0.x,o.y*C0.y,o.x*C0.z,o.y*C0.w),R.viewport(n),C.updateMatrices(e0,l0),H=C.getFrustum(),_(m,S,C.camera,e0,this.type)}C.isPointLightShadow!==!0&&this.type===RU&&D(C,S),C.needsUpdate=!1}h=this.type,$.needsUpdate=!1,t.setRenderTarget(u,G,A)};function D(O,m){let S=U.update(P);B.defines.VSM_SAMPLES!==O.blurSamples&&(B.defines.VSM_SAMPLES=O.blurSamples,x.defines.VSM_SAMPLES=O.blurSamples,B.needsUpdate=!0,x.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new yU(p.x,p.y)),B.uniforms.shadow_pass.value=O.map.texture,B.uniforms.resolution.value=O.mapSize,B.uniforms.radius.value=O.radius,t.setRenderTarget(O.mapPass),t.clear(),t.renderBufferDirect(m,null,S,B,P,null),x.uniforms.shadow_pass.value=O.mapPass.texture,x.uniforms.resolution.value=O.mapSize,x.uniforms.radius.value=O.radius,t.setRenderTarget(O.map),t.clear(),t.renderBufferDirect(m,null,S,x,P,null)}function l(O,m,S,u){let G=null,A=S.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(A!==void 0)G=A;else if(G=S.isPointLight===!0?a:i,t.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let R=G.uuid,M=m.uuid,j=s[R];j===void 0&&(j={},s[R]=j);let Z=j[M];Z===void 0&&(Z=G.clone(),j[M]=Z,m.addEventListener("dispose",X)),G=Z}if(G.visible=m.visible,G.wireframe=m.wireframe,u===RU?G.side=m.shadowSide!==null?m.shadowSide:m.side:G.side=m.shadowSide!==null?m.shadowSide:r[m.side],G.alphaMap=m.alphaMap,G.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,G.map=m.map,G.clipShadows=m.clipShadows,G.clippingPlanes=m.clippingPlanes,G.clipIntersection=m.clipIntersection,G.displacementMap=m.displacementMap,G.displacementScale=m.displacementScale,G.displacementBias=m.displacementBias,G.wireframeLinewidth=m.wireframeLinewidth,G.linewidth=m.linewidth,S.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let R=t.properties.get(G);R.light=S}return G}function _(O,m,S,u,G){if(O.visible===!1)return;if(O.layers.test(m.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&G===RU)&&(!O.frustumCulled||H.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,O.matrixWorld);let M=U.update(O),j=O.material;if(Array.isArray(j)){let Z=M.groups;for(let V=0,e0=Z.length;V<e0;V++){let C=Z[V],o0=j[C.materialIndex];if(o0&&o0.visible){let s0=l(O,o0,u,G);O.onBeforeShadow(t,O,m,S,M,s0,C),t.renderBufferDirect(S,null,M,s0,O,C),O.onAfterShadow(t,O,m,S,M,s0,C)}}}else if(j.visible){let Z=l(O,j,u,G);O.onBeforeShadow(t,O,m,S,M,Z,null),t.renderBufferDirect(S,null,M,Z,O,null),O.onAfterShadow(t,O,m,S,M,Z,null)}}let R=O.children;for(let M=0,j=R.length;M<j;M++)_(R[M],m,S,u,G)}function X(O){O.target.removeEventListener("dispose",X);for(let S in s){let u=s[S],G=O.target.uuid;G in u&&(u[G].dispose(),delete u[G])}}}function Mh(t,U){function e(){let b=!1,U0=new z0,t0=null,w0=new z0(0,0,0,0);return{setMask:function(J){t0!==J&&!b&&(t.colorMask(J,J,J,J),t0=J)},setLocked:function(J){b=J},setClear:function(J,N,x0,b0,p3){p3===!0&&(J*=b0,N*=b0,x0*=b0),U0.set(J,N,x0,b0),w0.equals(U0)===!1&&(t.clearColor(J,N,x0,b0),w0.copy(U0))},reset:function(){b=!1,t0=null,w0.set(-1,0,0,0)}}}function H(){let b=!1,U0=!1,t0=null,w0=null,J=null;return{setReversed:function(N){if(U0!==N){let x0=U.get("EXT_clip_control");N?x0.clipControlEXT(x0.LOWER_LEFT_EXT,x0.ZERO_TO_ONE_EXT):x0.clipControlEXT(x0.LOWER_LEFT_EXT,x0.NEGATIVE_ONE_TO_ONE_EXT),U0=N;let b0=J;J=null,this.setClear(b0)}},getReversed:function(){return U0},setTest:function(N){N?Y(t.DEPTH_TEST):B0(t.DEPTH_TEST)},setMask:function(N){t0!==N&&!b&&(t.depthMask(N),t0=N)},setFunc:function(N){if(U0&&(N=Ch[N]),w0!==N){switch(N){case vp:t.depthFunc(t.NEVER);break;case Fp:t.depthFunc(t.ALWAYS);break;case Rp:t.depthFunc(t.LESS);break;case Te:t.depthFunc(t.LEQUAL);break;case Cp:t.depthFunc(t.EQUAL);break;case Mp:t.depthFunc(t.GEQUAL);break;case Lp:t.depthFunc(t.GREATER);break;case Ip:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}w0=N}},setLocked:function(N){b=N},setClear:function(N){J!==N&&(U0&&(N=1-N),t.clearDepth(N),J=N)},reset:function(){b=!1,t0=null,w0=null,J=null,U0=!1}}}function p(){let b=!1,U0=null,t0=null,w0=null,J=null,N=null,x0=null,b0=null,p3=null;return{setTest:function(Z0){b||(Z0?Y(t.STENCIL_TEST):B0(t.STENCIL_TEST))},setMask:function(Z0){U0!==Z0&&!b&&(t.stencilMask(Z0),U0=Z0)},setFunc:function(Z0,IU,mU){(t0!==Z0||w0!==IU||J!==mU)&&(t.stencilFunc(Z0,IU,mU),t0=Z0,w0=IU,J=mU)},setOp:function(Z0,IU,mU){(N!==Z0||x0!==IU||b0!==mU)&&(t.stencilOp(Z0,IU,mU),N=Z0,x0=IU,b0=mU)},setLocked:function(Z0){b=Z0},setClear:function(Z0){p3!==Z0&&(t.clearStencil(Z0),p3=Z0)},reset:function(){b=!1,U0=null,t0=null,w0=null,J=null,N=null,x0=null,b0=null,p3=null}}}let o=new e,n=new H,i=new p,a=new WeakMap,s=new WeakMap,w={},r={},B=new WeakMap,x=[],g=null,P=!1,$=null,h=null,D=null,l=null,_=null,X=null,O=null,m=new u0(0,0,0),S=0,u=!1,G=null,A=null,R=null,M=null,j=null,Z=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,e0=0,C=t.getParameter(t.VERSION);C.indexOf("WebGL")!==-1?(e0=parseFloat(/^WebGL (\d)/.exec(C)[1]),V=e0>=1):C.indexOf("OpenGL ES")!==-1&&(e0=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),V=e0>=2);let o0=null,s0={},l0=t.getParameter(t.SCISSOR_BOX),C0=t.getParameter(t.VIEWPORT),t3=new z0().fromArray(l0),i3=new z0().fromArray(C0);function N0(b,U0,t0,w0){let J=new Uint8Array(4),N=t.createTexture();t.bindTexture(b,N),t.texParameteri(b,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(b,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let x0=0;x0<t0;x0++)b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY?t.texImage3D(U0,0,t.RGBA,1,1,w0,0,t.RGBA,t.UNSIGNED_BYTE,J):t.texImage2D(U0+x0,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,J);return N}let z={};z[t.TEXTURE_2D]=N0(t.TEXTURE_2D,t.TEXTURE_2D,1),z[t.TEXTURE_CUBE_MAP]=N0(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[t.TEXTURE_2D_ARRAY]=N0(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),z[t.TEXTURE_3D]=N0(t.TEXTURE_3D,t.TEXTURE_3D,1,1),o.setClear(0,0,0,1),n.setClear(1),i.setClear(0),Y(t.DEPTH_TEST),n.setFunc(Te),m0(!1),$0(y7),Y(t.CULL_FACE),a3(te);function Y(b){w[b]!==!0&&(t.enable(b),w[b]=!0)}function B0(b){w[b]!==!1&&(t.disable(b),w[b]=!1)}function A0(b,U0){return r[b]!==U0?(t.bindFramebuffer(b,U0),r[b]=U0,b===t.DRAW_FRAMEBUFFER&&(r[t.FRAMEBUFFER]=U0),b===t.FRAMEBUFFER&&(r[t.DRAW_FRAMEBUFFER]=U0),!0):!1}function D0(b,U0){let t0=x,w0=!1;if(b){t0=B.get(U0),t0===void 0&&(t0=[],B.set(U0,t0));let J=b.textures;if(t0.length!==J.length||t0[0]!==t.COLOR_ATTACHMENT0){for(let N=0,x0=J.length;N<x0;N++)t0[N]=t.COLOR_ATTACHMENT0+N;t0.length=J.length,w0=!0}}else t0[0]!==t.BACK&&(t0[0]=t.BACK,w0=!0);w0&&t.drawBuffers(t0)}function V0(b){return g!==b?(t.useProgram(b),g=b,!0):!1}let S3={[he]:t.FUNC_ADD,[on]:t.FUNC_SUBTRACT,[nn]:t.FUNC_REVERSE_SUBTRACT};S3[an]=t.MIN,S3[sn]=t.MAX;let W={[rn]:t.ZERO,[wn]:t.ONE,[Bn]:t.SRC_COLOR,[cp]:t.SRC_ALPHA,[fn]:t.SRC_ALPHA_SATURATE,[gn]:t.DST_COLOR,[xn]:t.DST_ALPHA,[hn]:t.ONE_MINUS_SRC_COLOR,[Dp]:t.ONE_MINUS_SRC_ALPHA,[Pn]:t.ONE_MINUS_DST_COLOR,[$n]:t.ONE_MINUS_DST_ALPHA,[_n]:t.CONSTANT_COLOR,[cn]:t.ONE_MINUS_CONSTANT_COLOR,[Dn]:t.CONSTANT_ALPHA,[ln]:t.ONE_MINUS_CONSTANT_ALPHA};function a3(b,U0,t0,w0,J,N,x0,b0,p3,Z0){if(b===te){P===!0&&(B0(t.BLEND),P=!1);return}if(P===!1&&(Y(t.BLEND),P=!0),b!==pn){if(b!==$||Z0!==u){if((h!==he||_!==he)&&(t.blendEquation(t.FUNC_ADD),h=he,_=he),Z0)switch(b){case be:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Q7:t.blendFunc(t.ONE,t.ONE);break;case v7:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case F7:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case be:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Q7:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case v7:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case F7:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}D=null,l=null,X=null,O=null,m.set(0,0,0),S=0,$=b,u=Z0}return}J=J||U0,N=N||t0,x0=x0||w0,(U0!==h||J!==_)&&(t.blendEquationSeparate(S3[U0],S3[J]),h=U0,_=J),(t0!==D||w0!==l||N!==X||x0!==O)&&(t.blendFuncSeparate(W[t0],W[w0],W[N],W[x0]),D=t0,l=w0,X=N,O=x0),(b0.equals(m)===!1||p3!==S)&&(t.blendColor(b0.r,b0.g,b0.b,p3),m.copy(b0),S=p3),$=b,u=!1}function T0(b,U0){b.side===z3?B0(t.CULL_FACE):Y(t.CULL_FACE);let t0=b.side===G3;U0&&(t0=!t0),m0(t0),b.blending===be&&b.transparent===!1?a3(te):a3(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),o.setMask(b.colorWrite);let w0=b.stencilWrite;i.setTest(w0),w0&&(i.setMask(b.stencilWriteMask),i.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),i.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),g0(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?Y(t.SAMPLE_ALPHA_TO_COVERAGE):B0(t.SAMPLE_ALPHA_TO_COVERAGE)}function m0(b){G!==b&&(b?t.frontFace(t.CW):t.frontFace(t.CCW),G=b)}function $0(b){b!==Hn?(Y(t.CULL_FACE),b!==A&&(b===y7?t.cullFace(t.BACK):b===tn?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):B0(t.CULL_FACE),A=b}function s3(b){b!==R&&(V&&t.lineWidth(b),R=b)}function g0(b,U0,t0){b?(Y(t.POLYGON_OFFSET_FILL),(M!==U0||j!==t0)&&(t.polygonOffset(U0,t0),M=U0,j=t0)):B0(t.POLYGON_OFFSET_FILL)}function v0(b){b?Y(t.SCISSOR_TEST):B0(t.SCISSOR_TEST)}function O3(b){b===void 0&&(b=t.TEXTURE0+Z-1),o0!==b&&(t.activeTexture(b),o0=b)}function $3(b,U0,t0){t0===void 0&&(o0===null?t0=t.TEXTURE0+Z-1:t0=o0);let w0=s0[t0];w0===void 0&&(w0={type:void 0,texture:void 0},s0[t0]=w0),(w0.type!==b||w0.texture!==U0)&&(o0!==t0&&(t.activeTexture(t0),o0=t0),t.bindTexture(b,U0||z[b]),w0.type=b,w0.texture=U0)}function d(){let b=s0[o0];b!==void 0&&b.type!==void 0&&(t.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function f(){try{t.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Q(){try{t.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function I(){try{t.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function k(){try{t.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function L(){try{t.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function c0(){try{t.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function H0(){try{t.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function P0(){try{t.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function f0(){try{t.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function q(){try{t.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function a0(b){t3.equals(b)===!1&&(t.scissor(b.x,b.y,b.z,b.w),t3.copy(b))}function W0(b){i3.equals(b)===!1&&(t.viewport(b.x,b.y,b.z,b.w),i3.copy(b))}function _0(b,U0){let t0=s.get(U0);t0===void 0&&(t0=new WeakMap,s.set(U0,t0));let w0=t0.get(b);w0===void 0&&(w0=t.getUniformBlockIndex(U0,b.name),t0.set(b,w0))}function n0(b,U0){let w0=s.get(U0).get(b);a.get(U0)!==w0&&(t.uniformBlockBinding(U0,w0,b.__bindingPointIndex),a.set(U0,w0))}function S0(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),n.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),w={},o0=null,s0={},r={},B=new WeakMap,x=[],g=null,P=!1,$=null,h=null,D=null,l=null,_=null,X=null,O=null,m=new u0(0,0,0),S=0,u=!1,G=null,A=null,R=null,M=null,j=null,t3.set(0,0,t.canvas.width,t.canvas.height),i3.set(0,0,t.canvas.width,t.canvas.height),o.reset(),n.reset(),i.reset()}return{buffers:{color:o,depth:n,stencil:i},enable:Y,disable:B0,bindFramebuffer:A0,drawBuffers:D0,useProgram:V0,setBlending:a3,setMaterial:T0,setFlipSided:m0,setCullFace:$0,setLineWidth:s3,setPolygonOffset:g0,setScissorTest:v0,activeTexture:O3,bindTexture:$3,unbindTexture:d,compressedTexImage2D:f,compressedTexImage3D:Q,texImage2D:f0,texImage3D:q,updateUBOMapping:_0,uniformBlockBinding:n0,texStorage2D:H0,texStorage3D:P0,texSubImage2D:I,texSubImage3D:k,compressedTexSubImage2D:L,compressedTexSubImage3D:c0,scissor:a0,viewport:W0,reset:S0}}function Lh(t,U,e,H,p,o,n){let i=U.has("WEBGL_multisampled_render_to_texture")?U.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),s=new O0,w=new WeakMap,r,B=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(d,f){return x?new OffscreenCanvas(d,f):_H("canvas")}function P(d,f,Q){let I=1,k=$3(d);if((k.width>Q||k.height>Q)&&(I=Q/Math.max(k.width,k.height)),I<1)if(typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&d instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&d instanceof ImageBitmap||typeof VideoFrame<"u"&&d instanceof VideoFrame){let L=Math.floor(I*k.width),c0=Math.floor(I*k.height);r===void 0&&(r=g(L,c0));let H0=f?g(L,c0):r;return H0.width=L,H0.height=c0,H0.getContext("2d").drawImage(d,0,0,L,c0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+L+"x"+c0+")."),H0}else return"data"in d&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),d;return d}function $(d){return d.generateMipmaps}function h(d){t.generateMipmap(d)}function D(d){return d.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:d.isWebGL3DRenderTarget?t.TEXTURE_3D:d.isWebGLArrayRenderTarget||d.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function l(d,f,Q,I,k=!1){if(d!==null){if(t[d]!==void 0)return t[d];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+d+"'")}let L=f;if(f===t.RED&&(Q===t.FLOAT&&(L=t.R32F),Q===t.HALF_FLOAT&&(L=t.R16F),Q===t.UNSIGNED_BYTE&&(L=t.R8)),f===t.RED_INTEGER&&(Q===t.UNSIGNED_BYTE&&(L=t.R8UI),Q===t.UNSIGNED_SHORT&&(L=t.R16UI),Q===t.UNSIGNED_INT&&(L=t.R32UI),Q===t.BYTE&&(L=t.R8I),Q===t.SHORT&&(L=t.R16I),Q===t.INT&&(L=t.R32I)),f===t.RG&&(Q===t.FLOAT&&(L=t.RG32F),Q===t.HALF_FLOAT&&(L=t.RG16F),Q===t.UNSIGNED_BYTE&&(L=t.RG8)),f===t.RG_INTEGER&&(Q===t.UNSIGNED_BYTE&&(L=t.RG8UI),Q===t.UNSIGNED_SHORT&&(L=t.RG16UI),Q===t.UNSIGNED_INT&&(L=t.RG32UI),Q===t.BYTE&&(L=t.RG8I),Q===t.SHORT&&(L=t.RG16I),Q===t.INT&&(L=t.RG32I)),f===t.RGB_INTEGER&&(Q===t.UNSIGNED_BYTE&&(L=t.RGB8UI),Q===t.UNSIGNED_SHORT&&(L=t.RGB16UI),Q===t.UNSIGNED_INT&&(L=t.RGB32UI),Q===t.BYTE&&(L=t.RGB8I),Q===t.SHORT&&(L=t.RGB16I),Q===t.INT&&(L=t.RGB32I)),f===t.RGBA_INTEGER&&(Q===t.UNSIGNED_BYTE&&(L=t.RGBA8UI),Q===t.UNSIGNED_SHORT&&(L=t.RGBA16UI),Q===t.UNSIGNED_INT&&(L=t.RGBA32UI),Q===t.BYTE&&(L=t.RGBA8I),Q===t.SHORT&&(L=t.RGBA16I),Q===t.INT&&(L=t.RGBA32I)),f===t.RGB&&(Q===t.UNSIGNED_INT_5_9_9_9_REV&&(L=t.RGB9_E5),Q===t.UNSIGNED_INT_10F_11F_11F_REV&&(L=t.R11F_G11F_B10F)),f===t.RGBA){let c0=k?st:I0.getTransfer(I);Q===t.FLOAT&&(L=t.RGBA32F),Q===t.HALF_FLOAT&&(L=t.RGBA16F),Q===t.UNSIGNED_BYTE&&(L=c0===J0?t.SRGB8_ALPHA8:t.RGBA8),Q===t.UNSIGNED_SHORT_4_4_4_4&&(L=t.RGBA4),Q===t.UNSIGNED_SHORT_5_5_5_1&&(L=t.RGB5_A1)}return(L===t.R16F||L===t.R32F||L===t.RG16F||L===t.RG32F||L===t.RGBA16F||L===t.RGBA32F)&&U.get("EXT_color_buffer_float"),L}function _(d,f){let Q;return d?f===null||f===_e||f===vH?Q=t.DEPTH24_STENCIL8:f===xU?Q=t.DEPTH32F_STENCIL8:f===QH&&(Q=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):f===null||f===_e||f===vH?Q=t.DEPTH_COMPONENT24:f===xU?Q=t.DEPTH_COMPONENT32F:f===QH&&(Q=t.DEPTH_COMPONENT16),Q}function X(d,f){return $(d)===!0||d.isFramebufferTexture&&d.minFilter!==A3&&d.minFilter!==b3?Math.log2(Math.max(f.width,f.height))+1:d.mipmaps!==void 0&&d.mipmaps.length>0?d.mipmaps.length:d.isCompressedTexture&&Array.isArray(d.image)?f.mipmaps.length:1}function O(d){let f=d.target;f.removeEventListener("dispose",O),S(f),f.isVideoTexture&&w.delete(f)}function m(d){let f=d.target;f.removeEventListener("dispose",m),G(f)}function S(d){let f=H.get(d);if(f.__webglInit===void 0)return;let Q=d.source,I=B.get(Q);if(I){let k=I[f.__cacheKey];k.usedTimes--,k.usedTimes===0&&u(d),Object.keys(I).length===0&&B.delete(Q)}H.remove(d)}function u(d){let f=H.get(d);t.deleteTexture(f.__webglTexture);let Q=d.source,I=B.get(Q);delete I[f.__cacheKey],n.memory.textures--}function G(d){let f=H.get(d);if(d.depthTexture&&(d.depthTexture.dispose(),H.remove(d.depthTexture)),d.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(f.__webglFramebuffer[I]))for(let k=0;k<f.__webglFramebuffer[I].length;k++)t.deleteFramebuffer(f.__webglFramebuffer[I][k]);else t.deleteFramebuffer(f.__webglFramebuffer[I]);f.__webglDepthbuffer&&t.deleteRenderbuffer(f.__webglDepthbuffer[I])}else{if(Array.isArray(f.__webglFramebuffer))for(let I=0;I<f.__webglFramebuffer.length;I++)t.deleteFramebuffer(f.__webglFramebuffer[I]);else t.deleteFramebuffer(f.__webglFramebuffer);if(f.__webglDepthbuffer&&t.deleteRenderbuffer(f.__webglDepthbuffer),f.__webglMultisampledFramebuffer&&t.deleteFramebuffer(f.__webglMultisampledFramebuffer),f.__webglColorRenderbuffer)for(let I=0;I<f.__webglColorRenderbuffer.length;I++)f.__webglColorRenderbuffer[I]&&t.deleteRenderbuffer(f.__webglColorRenderbuffer[I]);f.__webglDepthRenderbuffer&&t.deleteRenderbuffer(f.__webglDepthRenderbuffer)}let Q=d.textures;for(let I=0,k=Q.length;I<k;I++){let L=H.get(Q[I]);L.__webglTexture&&(t.deleteTexture(L.__webglTexture),n.memory.textures--),H.remove(Q[I])}H.remove(d)}let A=0;function R(){A=0}function M(){let d=A;return d>=p.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+d+" texture units while this GPU supports only "+p.maxTextures),A+=1,d}function j(d){let f=[];return f.push(d.wrapS),f.push(d.wrapT),f.push(d.wrapR||0),f.push(d.magFilter),f.push(d.minFilter),f.push(d.anisotropy),f.push(d.internalFormat),f.push(d.format),f.push(d.type),f.push(d.generateMipmaps),f.push(d.premultiplyAlpha),f.push(d.flipY),f.push(d.unpackAlignment),f.push(d.colorSpace),f.join()}function Z(d,f){let Q=H.get(d);if(d.isVideoTexture&&v0(d),d.isRenderTargetTexture===!1&&d.isExternalTexture!==!0&&d.version>0&&Q.__version!==d.version){let I=d.image;if(I===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(Q,d,f);return}}else d.isExternalTexture&&(Q.__webglTexture=d.sourceTexture?d.sourceTexture:null);e.bindTexture(t.TEXTURE_2D,Q.__webglTexture,t.TEXTURE0+f)}function V(d,f){let Q=H.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&Q.__version!==d.version){z(Q,d,f);return}e.bindTexture(t.TEXTURE_2D_ARRAY,Q.__webglTexture,t.TEXTURE0+f)}function e0(d,f){let Q=H.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&Q.__version!==d.version){z(Q,d,f);return}e.bindTexture(t.TEXTURE_3D,Q.__webglTexture,t.TEXTURE0+f)}function C(d,f){let Q=H.get(d);if(d.version>0&&Q.__version!==d.version){Y(Q,d,f);return}e.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture,t.TEXTURE0+f)}let o0={[bU]:t.REPEAT,[EU]:t.CLAMP_TO_EDGE,[PH]:t.MIRRORED_REPEAT},s0={[A3]:t.NEAREST,[Np]:t.NEAREST_MIPMAP_NEAREST,[ze]:t.NEAREST_MIPMAP_LINEAR,[b3]:t.LINEAR,[SH]:t.LINEAR_MIPMAP_NEAREST,[aU]:t.LINEAR_MIPMAP_LINEAR},l0={[Sn]:t.NEVER,[Mn]:t.ALWAYS,[Qn]:t.LESS,[Y7]:t.LEQUAL,[vn]:t.EQUAL,[Cn]:t.GEQUAL,[Fn]:t.GREATER,[Rn]:t.NOTEQUAL};function C0(d,f){if(f.type===xU&&U.has("OES_texture_float_linear")===!1&&(f.magFilter===b3||f.magFilter===SH||f.magFilter===ze||f.magFilter===aU||f.minFilter===b3||f.minFilter===SH||f.minFilter===ze||f.minFilter===aU)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(d,t.TEXTURE_WRAP_S,o0[f.wrapS]),t.texParameteri(d,t.TEXTURE_WRAP_T,o0[f.wrapT]),(d===t.TEXTURE_3D||d===t.TEXTURE_2D_ARRAY)&&t.texParameteri(d,t.TEXTURE_WRAP_R,o0[f.wrapR]),t.texParameteri(d,t.TEXTURE_MAG_FILTER,s0[f.magFilter]),t.texParameteri(d,t.TEXTURE_MIN_FILTER,s0[f.minFilter]),f.compareFunction&&(t.texParameteri(d,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(d,t.TEXTURE_COMPARE_FUNC,l0[f.compareFunction])),U.has("EXT_texture_filter_anisotropic")===!0){if(f.magFilter===A3||f.minFilter!==ze&&f.minFilter!==aU||f.type===xU&&U.has("OES_texture_float_linear")===!1)return;if(f.anisotropy>1||H.get(f).__currentAnisotropy){let Q=U.get("EXT_texture_filter_anisotropic");t.texParameterf(d,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,p.getMaxAnisotropy())),H.get(f).__currentAnisotropy=f.anisotropy}}}function t3(d,f){let Q=!1;d.__webglInit===void 0&&(d.__webglInit=!0,f.addEventListener("dispose",O));let I=f.source,k=B.get(I);k===void 0&&(k={},B.set(I,k));let L=j(f);if(L!==d.__cacheKey){k[L]===void 0&&(k[L]={texture:t.createTexture(),usedTimes:0},n.memory.textures++,Q=!0),k[L].usedTimes++;let c0=k[d.__cacheKey];c0!==void 0&&(k[d.__cacheKey].usedTimes--,c0.usedTimes===0&&u(f)),d.__cacheKey=L,d.__webglTexture=k[L].texture}return Q}function i3(d,f,Q){return Math.floor(Math.floor(d/Q)/f)}function N0(d,f,Q,I){let L=d.updateRanges;if(L.length===0)e.texSubImage2D(t.TEXTURE_2D,0,0,0,f.width,f.height,Q,I,f.data);else{L.sort((q,a0)=>q.start-a0.start);let c0=0;for(let q=1;q<L.length;q++){let a0=L[c0],W0=L[q],_0=a0.start+a0.count,n0=i3(W0.start,f.width,4),S0=i3(a0.start,f.width,4);W0.start<=_0+1&&n0===S0&&i3(W0.start+W0.count-1,f.width,4)===n0?a0.count=Math.max(a0.count,W0.start+W0.count-a0.start):(++c0,L[c0]=W0)}L.length=c0+1;let H0=t.getParameter(t.UNPACK_ROW_LENGTH),P0=t.getParameter(t.UNPACK_SKIP_PIXELS),f0=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,f.width);for(let q=0,a0=L.length;q<a0;q++){let W0=L[q],_0=Math.floor(W0.start/4),n0=Math.ceil(W0.count/4),S0=_0%f.width,b=Math.floor(_0/f.width),U0=n0,t0=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,S0),t.pixelStorei(t.UNPACK_SKIP_ROWS,b),e.texSubImage2D(t.TEXTURE_2D,0,S0,b,U0,t0,Q,I,f.data)}d.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,H0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,P0),t.pixelStorei(t.UNPACK_SKIP_ROWS,f0)}}function z(d,f,Q){let I=t.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(I=t.TEXTURE_2D_ARRAY),f.isData3DTexture&&(I=t.TEXTURE_3D);let k=t3(d,f),L=f.source;e.bindTexture(I,d.__webglTexture,t.TEXTURE0+Q);let c0=H.get(L);if(L.version!==c0.__version||k===!0){e.activeTexture(t.TEXTURE0+Q);let H0=I0.getPrimaries(I0.workingColorSpace),P0=f.colorSpace===pe?null:I0.getPrimaries(f.colorSpace),f0=f.colorSpace===pe||H0===P0?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,f.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,f0);let q=P(f.image,!1,p.maxTextureSize);q=O3(f,q);let a0=o.convert(f.format,f.colorSpace),W0=o.convert(f.type),_0=l(f.internalFormat,a0,W0,f.colorSpace,f.isVideoTexture);C0(I,f);let n0,S0=f.mipmaps,b=f.isVideoTexture!==!0,U0=c0.__version===void 0||k===!0,t0=L.dataReady,w0=X(f,q);if(f.isDepthTexture)_0=_(f.format===FH,f.type),U0&&(b?e.texStorage2D(t.TEXTURE_2D,1,_0,q.width,q.height):e.texImage2D(t.TEXTURE_2D,0,_0,q.width,q.height,0,a0,W0,null));else if(f.isDataTexture)if(S0.length>0){b&&U0&&e.texStorage2D(t.TEXTURE_2D,w0,_0,S0[0].width,S0[0].height);for(let J=0,N=S0.length;J<N;J++)n0=S0[J],b?t0&&e.texSubImage2D(t.TEXTURE_2D,J,0,0,n0.width,n0.height,a0,W0,n0.data):e.texImage2D(t.TEXTURE_2D,J,_0,n0.width,n0.height,0,a0,W0,n0.data);f.generateMipmaps=!1}else b?(U0&&e.texStorage2D(t.TEXTURE_2D,w0,_0,q.width,q.height),t0&&N0(f,q,a0,W0)):e.texImage2D(t.TEXTURE_2D,0,_0,q.width,q.height,0,a0,W0,q.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){b&&U0&&e.texStorage3D(t.TEXTURE_2D_ARRAY,w0,_0,S0[0].width,S0[0].height,q.depth);for(let J=0,N=S0.length;J<N;J++)if(n0=S0[J],f.format!==sU)if(a0!==null)if(b){if(t0)if(f.layerUpdates.size>0){let x0=to(n0.width,n0.height,f.format,f.type);for(let b0 of f.layerUpdates){let p3=n0.data.subarray(b0*x0/n0.data.BYTES_PER_ELEMENT,(b0+1)*x0/n0.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,b0,n0.width,n0.height,1,a0,p3)}f.clearLayerUpdates()}else e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,n0.width,n0.height,q.depth,a0,n0.data)}else e.compressedTexImage3D(t.TEXTURE_2D_ARRAY,J,_0,n0.width,n0.height,q.depth,0,n0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else b?t0&&e.texSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,n0.width,n0.height,q.depth,a0,W0,n0.data):e.texImage3D(t.TEXTURE_2D_ARRAY,J,_0,n0.width,n0.height,q.depth,0,a0,W0,n0.data)}else{b&&U0&&e.texStorage2D(t.TEXTURE_2D,w0,_0,S0[0].width,S0[0].height);for(let J=0,N=S0.length;J<N;J++)n0=S0[J],f.format!==sU?a0!==null?b?t0&&e.compressedTexSubImage2D(t.TEXTURE_2D,J,0,0,n0.width,n0.height,a0,n0.data):e.compressedTexImage2D(t.TEXTURE_2D,J,_0,n0.width,n0.height,0,n0.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):b?t0&&e.texSubImage2D(t.TEXTURE_2D,J,0,0,n0.width,n0.height,a0,W0,n0.data):e.texImage2D(t.TEXTURE_2D,J,_0,n0.width,n0.height,0,a0,W0,n0.data)}else if(f.isDataArrayTexture)if(b){if(U0&&e.texStorage3D(t.TEXTURE_2D_ARRAY,w0,_0,q.width,q.height,q.depth),t0)if(f.layerUpdates.size>0){let J=to(q.width,q.height,f.format,f.type);for(let N of f.layerUpdates){let x0=q.data.subarray(N*J/q.data.BYTES_PER_ELEMENT,(N+1)*J/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,N,q.width,q.height,1,a0,W0,x0)}f.clearLayerUpdates()}else e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,a0,W0,q.data)}else e.texImage3D(t.TEXTURE_2D_ARRAY,0,_0,q.width,q.height,q.depth,0,a0,W0,q.data);else if(f.isData3DTexture)b?(U0&&e.texStorage3D(t.TEXTURE_3D,w0,_0,q.width,q.height,q.depth),t0&&e.texSubImage3D(t.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,a0,W0,q.data)):e.texImage3D(t.TEXTURE_3D,0,_0,q.width,q.height,q.depth,0,a0,W0,q.data);else if(f.isFramebufferTexture){if(U0)if(b)e.texStorage2D(t.TEXTURE_2D,w0,_0,q.width,q.height);else{let J=q.width,N=q.height;for(let x0=0;x0<w0;x0++)e.texImage2D(t.TEXTURE_2D,x0,_0,J,N,0,a0,W0,null),J>>=1,N>>=1}}else if(S0.length>0){if(b&&U0){let J=$3(S0[0]);e.texStorage2D(t.TEXTURE_2D,w0,_0,J.width,J.height)}for(let J=0,N=S0.length;J<N;J++)n0=S0[J],b?t0&&e.texSubImage2D(t.TEXTURE_2D,J,0,0,a0,W0,n0):e.texImage2D(t.TEXTURE_2D,J,_0,a0,W0,n0);f.generateMipmaps=!1}else if(b){if(U0){let J=$3(q);e.texStorage2D(t.TEXTURE_2D,w0,_0,J.width,J.height)}t0&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,a0,W0,q)}else e.texImage2D(t.TEXTURE_2D,0,_0,a0,W0,q);$(f)&&h(I),c0.__version=L.version,f.onUpdate&&f.onUpdate(f)}d.__version=f.version}function Y(d,f,Q){if(f.image.length!==6)return;let I=t3(d,f),k=f.source;e.bindTexture(t.TEXTURE_CUBE_MAP,d.__webglTexture,t.TEXTURE0+Q);let L=H.get(k);if(k.version!==L.__version||I===!0){e.activeTexture(t.TEXTURE0+Q);let c0=I0.getPrimaries(I0.workingColorSpace),H0=f.colorSpace===pe?null:I0.getPrimaries(f.colorSpace),P0=f.colorSpace===pe||c0===H0?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,f.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,P0);let f0=f.isCompressedTexture||f.image[0].isCompressedTexture,q=f.image[0]&&f.image[0].isDataTexture,a0=[];for(let N=0;N<6;N++)!f0&&!q?a0[N]=P(f.image[N],!0,p.maxCubemapSize):a0[N]=q?f.image[N].image:f.image[N],a0[N]=O3(f,a0[N]);let W0=a0[0],_0=o.convert(f.format,f.colorSpace),n0=o.convert(f.type),S0=l(f.internalFormat,_0,n0,f.colorSpace),b=f.isVideoTexture!==!0,U0=L.__version===void 0||I===!0,t0=k.dataReady,w0=X(f,W0);C0(t.TEXTURE_CUBE_MAP,f);let J;if(f0){b&&U0&&e.texStorage2D(t.TEXTURE_CUBE_MAP,w0,S0,W0.width,W0.height);for(let N=0;N<6;N++){J=a0[N].mipmaps;for(let x0=0;x0<J.length;x0++){let b0=J[x0];f.format!==sU?_0!==null?b?t0&&e.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+N,x0,0,0,b0.width,b0.height,_0,b0.data):e.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+N,x0,S0,b0.width,b0.height,0,b0.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):b?t0&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+N,x0,0,0,b0.width,b0.height,_0,n0,b0.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+N,x0,S0,b0.width,b0.height,0,_0,n0,b0.data)}}}else{if(J=f.mipmaps,b&&U0){J.length>0&&w0++;let N=$3(a0[0]);e.texStorage2D(t.TEXTURE_CUBE_MAP,w0,S0,N.width,N.height)}for(let N=0;N<6;N++)if(q){b?t0&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,a0[N].width,a0[N].height,_0,n0,a0[N].data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,S0,a0[N].width,a0[N].height,0,_0,n0,a0[N].data);for(let x0=0;x0<J.length;x0++){let p3=J[x0].image[N].image;b?t0&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+N,x0+1,0,0,p3.width,p3.height,_0,n0,p3.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+N,x0+1,S0,p3.width,p3.height,0,_0,n0,p3.data)}}else{b?t0&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,_0,n0,a0[N]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,S0,_0,n0,a0[N]);for(let x0=0;x0<J.length;x0++){let b0=J[x0];b?t0&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+N,x0+1,0,0,_0,n0,b0.image[N]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+N,x0+1,S0,_0,n0,b0.image[N])}}}$(f)&&h(t.TEXTURE_CUBE_MAP),L.__version=k.version,f.onUpdate&&f.onUpdate(f)}d.__version=f.version}function B0(d,f,Q,I,k,L){let c0=o.convert(Q.format,Q.colorSpace),H0=o.convert(Q.type),P0=l(Q.internalFormat,c0,H0,Q.colorSpace),f0=H.get(f),q=H.get(Q);if(q.__renderTarget=f,!f0.__hasExternalTextures){let a0=Math.max(1,f.width>>L),W0=Math.max(1,f.height>>L);k===t.TEXTURE_3D||k===t.TEXTURE_2D_ARRAY?e.texImage3D(k,L,P0,a0,W0,f.depth,0,c0,H0,null):e.texImage2D(k,L,P0,a0,W0,0,c0,H0,null)}e.bindFramebuffer(t.FRAMEBUFFER,d),g0(f)?i.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,I,k,q.__webglTexture,0,s3(f)):(k===t.TEXTURE_2D||k>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,I,k,q.__webglTexture,L),e.bindFramebuffer(t.FRAMEBUFFER,null)}function A0(d,f,Q){if(t.bindRenderbuffer(t.RENDERBUFFER,d),f.depthBuffer){let I=f.depthTexture,k=I&&I.isDepthTexture?I.type:null,L=_(f.stencilBuffer,k),c0=f.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,H0=s3(f);g0(f)?i.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,H0,L,f.width,f.height):Q?t.renderbufferStorageMultisample(t.RENDERBUFFER,H0,L,f.width,f.height):t.renderbufferStorage(t.RENDERBUFFER,L,f.width,f.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,c0,t.RENDERBUFFER,d)}else{let I=f.textures;for(let k=0;k<I.length;k++){let L=I[k],c0=o.convert(L.format,L.colorSpace),H0=o.convert(L.type),P0=l(L.internalFormat,c0,H0,L.colorSpace),f0=s3(f);Q&&g0(f)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,f0,P0,f.width,f.height):g0(f)?i.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,f0,P0,f.width,f.height):t.renderbufferStorage(t.RENDERBUFFER,P0,f.width,f.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function D0(d,f){if(f&&f.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(t.FRAMEBUFFER,d),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let I=H.get(f.depthTexture);I.__renderTarget=f,(!I.__webglTexture||f.depthTexture.image.width!==f.width||f.depthTexture.image.height!==f.height)&&(f.depthTexture.image.width=f.width,f.depthTexture.image.height=f.height,f.depthTexture.needsUpdate=!0),Z(f.depthTexture,0);let k=I.__webglTexture,L=s3(f);if(f.depthTexture.format===fH)g0(f)?i.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,k,0,L):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,k,0);else if(f.depthTexture.format===FH)g0(f)?i.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,k,0,L):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function V0(d){let f=H.get(d),Q=d.isWebGLCubeRenderTarget===!0;if(f.__boundDepthTexture!==d.depthTexture){let I=d.depthTexture;if(f.__depthDisposeCallback&&f.__depthDisposeCallback(),I){let k=()=>{delete f.__boundDepthTexture,delete f.__depthDisposeCallback,I.removeEventListener("dispose",k)};I.addEventListener("dispose",k),f.__depthDisposeCallback=k}f.__boundDepthTexture=I}if(d.depthTexture&&!f.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let I=d.texture.mipmaps;I&&I.length>0?D0(f.__webglFramebuffer[0],d):D0(f.__webglFramebuffer,d)}else if(Q){f.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(e.bindFramebuffer(t.FRAMEBUFFER,f.__webglFramebuffer[I]),f.__webglDepthbuffer[I]===void 0)f.__webglDepthbuffer[I]=t.createRenderbuffer(),A0(f.__webglDepthbuffer[I],d,!1);else{let k=d.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,L=f.__webglDepthbuffer[I];t.bindRenderbuffer(t.RENDERBUFFER,L),t.framebufferRenderbuffer(t.FRAMEBUFFER,k,t.RENDERBUFFER,L)}}else{let I=d.texture.mipmaps;if(I&&I.length>0?e.bindFramebuffer(t.FRAMEBUFFER,f.__webglFramebuffer[0]):e.bindFramebuffer(t.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer===void 0)f.__webglDepthbuffer=t.createRenderbuffer(),A0(f.__webglDepthbuffer,d,!1);else{let k=d.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,L=f.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,L),t.framebufferRenderbuffer(t.FRAMEBUFFER,k,t.RENDERBUFFER,L)}}e.bindFramebuffer(t.FRAMEBUFFER,null)}function S3(d,f,Q){let I=H.get(d);f!==void 0&&B0(I.__webglFramebuffer,d,d.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Q!==void 0&&V0(d)}function W(d){let f=d.texture,Q=H.get(d),I=H.get(f);d.addEventListener("dispose",m);let k=d.textures,L=d.isWebGLCubeRenderTarget===!0,c0=k.length>1;if(c0||(I.__webglTexture===void 0&&(I.__webglTexture=t.createTexture()),I.__version=f.version,n.memory.textures++),L){Q.__webglFramebuffer=[];for(let H0=0;H0<6;H0++)if(f.mipmaps&&f.mipmaps.length>0){Q.__webglFramebuffer[H0]=[];for(let P0=0;P0<f.mipmaps.length;P0++)Q.__webglFramebuffer[H0][P0]=t.createFramebuffer()}else Q.__webglFramebuffer[H0]=t.createFramebuffer()}else{if(f.mipmaps&&f.mipmaps.length>0){Q.__webglFramebuffer=[];for(let H0=0;H0<f.mipmaps.length;H0++)Q.__webglFramebuffer[H0]=t.createFramebuffer()}else Q.__webglFramebuffer=t.createFramebuffer();if(c0)for(let H0=0,P0=k.length;H0<P0;H0++){let f0=H.get(k[H0]);f0.__webglTexture===void 0&&(f0.__webglTexture=t.createTexture(),n.memory.textures++)}if(d.samples>0&&g0(d)===!1){Q.__webglMultisampledFramebuffer=t.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(t.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let H0=0;H0<k.length;H0++){let P0=k[H0];Q.__webglColorRenderbuffer[H0]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Q.__webglColorRenderbuffer[H0]);let f0=o.convert(P0.format,P0.colorSpace),q=o.convert(P0.type),a0=l(P0.internalFormat,f0,q,P0.colorSpace,d.isXRRenderTarget===!0),W0=s3(d);t.renderbufferStorageMultisample(t.RENDERBUFFER,W0,a0,d.width,d.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+H0,t.RENDERBUFFER,Q.__webglColorRenderbuffer[H0])}t.bindRenderbuffer(t.RENDERBUFFER,null),d.depthBuffer&&(Q.__webglDepthRenderbuffer=t.createRenderbuffer(),A0(Q.__webglDepthRenderbuffer,d,!0)),e.bindFramebuffer(t.FRAMEBUFFER,null)}}if(L){e.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture),C0(t.TEXTURE_CUBE_MAP,f);for(let H0=0;H0<6;H0++)if(f.mipmaps&&f.mipmaps.length>0)for(let P0=0;P0<f.mipmaps.length;P0++)B0(Q.__webglFramebuffer[H0][P0],d,f,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+H0,P0);else B0(Q.__webglFramebuffer[H0],d,f,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+H0,0);$(f)&&h(t.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(c0){for(let H0=0,P0=k.length;H0<P0;H0++){let f0=k[H0],q=H.get(f0),a0=t.TEXTURE_2D;(d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(a0=d.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),e.bindTexture(a0,q.__webglTexture),C0(a0,f0),B0(Q.__webglFramebuffer,d,f0,t.COLOR_ATTACHMENT0+H0,a0,0),$(f0)&&h(a0)}e.unbindTexture()}else{let H0=t.TEXTURE_2D;if((d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(H0=d.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),e.bindTexture(H0,I.__webglTexture),C0(H0,f),f.mipmaps&&f.mipmaps.length>0)for(let P0=0;P0<f.mipmaps.length;P0++)B0(Q.__webglFramebuffer[P0],d,f,t.COLOR_ATTACHMENT0,H0,P0);else B0(Q.__webglFramebuffer,d,f,t.COLOR_ATTACHMENT0,H0,0);$(f)&&h(H0),e.unbindTexture()}d.depthBuffer&&V0(d)}function a3(d){let f=d.textures;for(let Q=0,I=f.length;Q<I;Q++){let k=f[Q];if($(k)){let L=D(d),c0=H.get(k).__webglTexture;e.bindTexture(L,c0),h(L),e.unbindTexture()}}}let T0=[],m0=[];function $0(d){if(d.samples>0){if(g0(d)===!1){let f=d.textures,Q=d.width,I=d.height,k=t.COLOR_BUFFER_BIT,L=d.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,c0=H.get(d),H0=f.length>1;if(H0)for(let f0=0;f0<f.length;f0++)e.bindFramebuffer(t.FRAMEBUFFER,c0.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+f0,t.RENDERBUFFER,null),e.bindFramebuffer(t.FRAMEBUFFER,c0.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+f0,t.TEXTURE_2D,null,0);e.bindFramebuffer(t.READ_FRAMEBUFFER,c0.__webglMultisampledFramebuffer);let P0=d.texture.mipmaps;P0&&P0.length>0?e.bindFramebuffer(t.DRAW_FRAMEBUFFER,c0.__webglFramebuffer[0]):e.bindFramebuffer(t.DRAW_FRAMEBUFFER,c0.__webglFramebuffer);for(let f0=0;f0<f.length;f0++){if(d.resolveDepthBuffer&&(d.depthBuffer&&(k|=t.DEPTH_BUFFER_BIT),d.stencilBuffer&&d.resolveStencilBuffer&&(k|=t.STENCIL_BUFFER_BIT)),H0){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,c0.__webglColorRenderbuffer[f0]);let q=H.get(f[f0]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,q,0)}t.blitFramebuffer(0,0,Q,I,0,0,Q,I,k,t.NEAREST),a===!0&&(T0.length=0,m0.length=0,T0.push(t.COLOR_ATTACHMENT0+f0),d.depthBuffer&&d.resolveDepthBuffer===!1&&(T0.push(L),m0.push(L),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,m0)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,T0))}if(e.bindFramebuffer(t.READ_FRAMEBUFFER,null),e.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),H0)for(let f0=0;f0<f.length;f0++){e.bindFramebuffer(t.FRAMEBUFFER,c0.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+f0,t.RENDERBUFFER,c0.__webglColorRenderbuffer[f0]);let q=H.get(f[f0]).__webglTexture;e.bindFramebuffer(t.FRAMEBUFFER,c0.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+f0,t.TEXTURE_2D,q,0)}e.bindFramebuffer(t.DRAW_FRAMEBUFFER,c0.__webglMultisampledFramebuffer)}else if(d.depthBuffer&&d.resolveDepthBuffer===!1&&a){let f=d.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[f])}}}function s3(d){return Math.min(p.maxSamples,d.samples)}function g0(d){let f=H.get(d);return d.samples>0&&U.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function v0(d){let f=n.render.frame;w.get(d)!==f&&(w.set(d,f),d.update())}function O3(d,f){let Q=d.colorSpace,I=d.format,k=d.type;return d.isCompressedTexture===!0||d.isVideoTexture===!0||Q!==T3&&Q!==pe&&(I0.getTransfer(Q)===J0?(I!==sU||k!==OU)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),f}function $3(d){return typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement?(s.width=d.naturalWidth||d.width,s.height=d.naturalHeight||d.height):typeof VideoFrame<"u"&&d instanceof VideoFrame?(s.width=d.displayWidth,s.height=d.displayHeight):(s.width=d.width,s.height=d.height),s}this.allocateTextureUnit=M,this.resetTextureUnits=R,this.setTexture2D=Z,this.setTexture2DArray=V,this.setTexture3D=e0,this.setTextureCube=C,this.rebindTextures=S3,this.setupRenderTarget=W,this.updateRenderTargetMipmap=a3,this.updateMultisampleRenderTarget=$0,this.setupDepthRenderbuffer=V0,this.setupFrameBufferTexture=B0,this.useMultisampledRTT=g0}function Ih(t,U){function e(H,p=pe){let o,n=I0.getTransfer(p);if(H===OU)return t.UNSIGNED_BYTE;if(H===kp)return t.UNSIGNED_SHORT_4_4_4_4;if(H===Yp)return t.UNSIGNED_SHORT_5_5_5_1;if(H===I7)return t.UNSIGNED_INT_5_9_9_9_REV;if(H===V7)return t.UNSIGNED_INT_10F_11F_11F_REV;if(H===M7)return t.BYTE;if(H===L7)return t.SHORT;if(H===QH)return t.UNSIGNED_SHORT;if(H===Zp)return t.INT;if(H===_e)return t.UNSIGNED_INT;if(H===xU)return t.FLOAT;if(H===ce)return t.HALF_FLOAT;if(H===j7)return t.ALPHA;if(H===z7)return t.RGB;if(H===sU)return t.RGBA;if(H===fH)return t.DEPTH_COMPONENT;if(H===FH)return t.DEPTH_STENCIL;if(H===Jp)return t.RED;if(H===Kp)return t.RED_INTEGER;if(H===N7)return t.RG;if(H===qp)return t.RG_INTEGER;if(H===U1)return t.RGBA_INTEGER;if(H===Qt||H===vt||H===Ft||H===Rt)if(n===J0)if(o=U.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(H===Qt)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(H===vt)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(H===Ft)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(H===Rt)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=U.get("WEBGL_compressed_texture_s3tc"),o!==null){if(H===Qt)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(H===vt)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(H===Ft)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(H===Rt)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(H===e1||H===H1||H===t1||H===p1)if(o=U.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(H===e1)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(H===H1)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(H===t1)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(H===p1)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(H===o1||H===n1||H===i1)if(o=U.get("WEBGL_compressed_texture_etc"),o!==null){if(H===o1||H===n1)return n===J0?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(H===i1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(H===a1||H===s1||H===r1||H===w1||H===B1||H===h1||H===x1||H===$1||H===g1||H===P1||H===f1||H===_1||H===c1||H===D1)if(o=U.get("WEBGL_compressed_texture_astc"),o!==null){if(H===a1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(H===s1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(H===r1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(H===w1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(H===B1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(H===h1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(H===x1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(H===$1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(H===g1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(H===P1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(H===f1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(H===_1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(H===c1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(H===D1)return n===J0?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(H===l1||H===G1||H===u1)if(o=U.get("EXT_texture_compression_bptc"),o!==null){if(H===l1)return n===J0?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(H===G1)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(H===u1)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(H===d1||H===X1||H===O1||H===W1)if(o=U.get("EXT_texture_compression_rgtc"),o!==null){if(H===d1)return o.COMPRESSED_RED_RGTC1_EXT;if(H===X1)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(H===O1)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(H===W1)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return H===vH?t.UNSIGNED_INT_24_8:t[H]!==void 0?t[H]:null}return{convert:e}}function Nh(t,U){function e($,h){$.matrixAutoUpdate===!0&&$.updateMatrix(),h.value.copy($.matrix)}function H($,h){h.color.getRGB($.fogColor.value,Uo(t)),h.isFog?($.fogNear.value=h.near,$.fogFar.value=h.far):h.isFogExp2&&($.fogDensity.value=h.density)}function p($,h,D,l,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o($,h):h.isMeshToonMaterial?(o($,h),r($,h)):h.isMeshPhongMaterial?(o($,h),w($,h)):h.isMeshStandardMaterial?(o($,h),B($,h),h.isMeshPhysicalMaterial&&x($,h,_)):h.isMeshMatcapMaterial?(o($,h),g($,h)):h.isMeshDepthMaterial?o($,h):h.isMeshDistanceMaterial?(o($,h),P($,h)):h.isMeshNormalMaterial?o($,h):h.isLineBasicMaterial?(n($,h),h.isLineDashedMaterial&&i($,h)):h.isPointsMaterial?a($,h,D,l):h.isSpriteMaterial?s($,h):h.isShadowMaterial?($.color.value.copy(h.color),$.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o($,h){$.opacity.value=h.opacity,h.color&&$.diffuse.value.copy(h.color),h.emissive&&$.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&($.map.value=h.map,e(h.map,$.mapTransform)),h.alphaMap&&($.alphaMap.value=h.alphaMap,e(h.alphaMap,$.alphaMapTransform)),h.bumpMap&&($.bumpMap.value=h.bumpMap,e(h.bumpMap,$.bumpMapTransform),$.bumpScale.value=h.bumpScale,h.side===G3&&($.bumpScale.value*=-1)),h.normalMap&&($.normalMap.value=h.normalMap,e(h.normalMap,$.normalMapTransform),$.normalScale.value.copy(h.normalScale),h.side===G3&&$.normalScale.value.negate()),h.displacementMap&&($.displacementMap.value=h.displacementMap,e(h.displacementMap,$.displacementMapTransform),$.displacementScale.value=h.displacementScale,$.displacementBias.value=h.displacementBias),h.emissiveMap&&($.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,$.emissiveMapTransform)),h.specularMap&&($.specularMap.value=h.specularMap,e(h.specularMap,$.specularMapTransform)),h.alphaTest>0&&($.alphaTest.value=h.alphaTest);let D=U.get(h),l=D.envMap,_=D.envMapRotation;l&&($.envMap.value=l,ke.copy(_),ke.x*=-1,ke.y*=-1,ke.z*=-1,l.isCubeTexture&&l.isRenderTargetTexture===!1&&(ke.y*=-1,ke.z*=-1),$.envMapRotation.value.setFromMatrix4(zh.makeRotationFromEuler(ke)),$.flipEnvMap.value=l.isCubeTexture&&l.isRenderTargetTexture===!1?-1:1,$.reflectivity.value=h.reflectivity,$.ior.value=h.ior,$.refractionRatio.value=h.refractionRatio),h.lightMap&&($.lightMap.value=h.lightMap,$.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,$.lightMapTransform)),h.aoMap&&($.aoMap.value=h.aoMap,$.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,$.aoMapTransform))}function n($,h){$.diffuse.value.copy(h.color),$.opacity.value=h.opacity,h.map&&($.map.value=h.map,e(h.map,$.mapTransform))}function i($,h){$.dashSize.value=h.dashSize,$.totalSize.value=h.dashSize+h.gapSize,$.scale.value=h.scale}function a($,h,D,l){$.diffuse.value.copy(h.color),$.opacity.value=h.opacity,$.size.value=h.size*D,$.scale.value=l*.5,h.map&&($.map.value=h.map,e(h.map,$.uvTransform)),h.alphaMap&&($.alphaMap.value=h.alphaMap,e(h.alphaMap,$.alphaMapTransform)),h.alphaTest>0&&($.alphaTest.value=h.alphaTest)}function s($,h){$.diffuse.value.copy(h.color),$.opacity.value=h.opacity,$.rotation.value=h.rotation,h.map&&($.map.value=h.map,e(h.map,$.mapTransform)),h.alphaMap&&($.alphaMap.value=h.alphaMap,e(h.alphaMap,$.alphaMapTransform)),h.alphaTest>0&&($.alphaTest.value=h.alphaTest)}function w($,h){$.specular.value.copy(h.specular),$.shininess.value=Math.max(h.shininess,1e-4)}function r($,h){h.gradientMap&&($.gradientMap.value=h.gradientMap)}function B($,h){$.metalness.value=h.metalness,h.metalnessMap&&($.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,$.metalnessMapTransform)),$.roughness.value=h.roughness,h.roughnessMap&&($.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,$.roughnessMapTransform)),h.envMap&&($.envMapIntensity.value=h.envMapIntensity)}function x($,h,D){$.ior.value=h.ior,h.sheen>0&&($.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),$.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&($.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,$.sheenColorMapTransform)),h.sheenRoughnessMap&&($.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,$.sheenRoughnessMapTransform))),h.clearcoat>0&&($.clearcoat.value=h.clearcoat,$.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&($.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,$.clearcoatMapTransform)),h.clearcoatRoughnessMap&&($.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,$.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&($.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,$.clearcoatNormalMapTransform),$.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===G3&&$.clearcoatNormalScale.value.negate())),h.dispersion>0&&($.dispersion.value=h.dispersion),h.iridescence>0&&($.iridescence.value=h.iridescence,$.iridescenceIOR.value=h.iridescenceIOR,$.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],$.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&($.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,$.iridescenceMapTransform)),h.iridescenceThicknessMap&&($.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,$.iridescenceThicknessMapTransform))),h.transmission>0&&($.transmission.value=h.transmission,$.transmissionSamplerMap.value=D.texture,$.transmissionSamplerSize.value.set(D.width,D.height),h.transmissionMap&&($.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,$.transmissionMapTransform)),$.thickness.value=h.thickness,h.thicknessMap&&($.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,$.thicknessMapTransform)),$.attenuationDistance.value=h.attenuationDistance,$.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&($.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&($.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,$.anisotropyMapTransform))),$.specularIntensity.value=h.specularIntensity,$.specularColor.value.copy(h.specularColor),h.specularColorMap&&($.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,$.specularColorMapTransform)),h.specularIntensityMap&&($.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,$.specularIntensityMapTransform))}function g($,h){h.matcap&&($.matcap.value=h.matcap)}function P($,h){let D=U.get(h).light;$.referencePosition.value.setFromMatrixPosition(D.matrixWorld),$.nearDistance.value=D.shadow.camera.near,$.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:H,refreshMaterialUniforms:p}}function Zh(t,U,e,H){let p={},o={},n=[],i=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function a(D,l){let _=l.program;H.uniformBlockBinding(D,_)}function s(D,l){let _=p[D.id];_===void 0&&(g(D),_=w(D),p[D.id]=_,D.addEventListener("dispose",$));let X=l.program;H.updateUBOMapping(D,X);let O=U.render.frame;o[D.id]!==O&&(B(D),o[D.id]=O)}function w(D){let l=r();D.__bindingPointIndex=l;let _=t.createBuffer(),X=D.__size,O=D.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,X,O),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,l,_),_}function r(){for(let D=0;D<i;D++)if(n.indexOf(D)===-1)return n.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function B(D){let l=p[D.id],_=D.uniforms,X=D.__cache;t.bindBuffer(t.UNIFORM_BUFFER,l);for(let O=0,m=_.length;O<m;O++){let S=Array.isArray(_[O])?_[O]:[_[O]];for(let u=0,G=S.length;u<G;u++){let A=S[u];if(x(A,O,u,X)===!0){let R=A.__offset,M=Array.isArray(A.value)?A.value:[A.value],j=0;for(let Z=0;Z<M.length;Z++){let V=M[Z],e0=P(V);typeof V=="number"||typeof V=="boolean"?(A.__data[0]=V,t.bufferSubData(t.UNIFORM_BUFFER,R+j,A.__data)):V.isMatrix3?(A.__data[0]=V.elements[0],A.__data[1]=V.elements[1],A.__data[2]=V.elements[2],A.__data[3]=0,A.__data[4]=V.elements[3],A.__data[5]=V.elements[4],A.__data[6]=V.elements[5],A.__data[7]=0,A.__data[8]=V.elements[6],A.__data[9]=V.elements[7],A.__data[10]=V.elements[8],A.__data[11]=0):(V.toArray(A.__data,j),j+=e0.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,R,A.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function x(D,l,_,X){let O=D.value,m=l+"_"+_;if(X[m]===void 0)return typeof O=="number"||typeof O=="boolean"?X[m]=O:X[m]=O.clone(),!0;{let S=X[m];if(typeof O=="number"||typeof O=="boolean"){if(S!==O)return X[m]=O,!0}else if(S.equals(O)===!1)return S.copy(O),!0}return!1}function g(D){let l=D.uniforms,_=0,X=16;for(let m=0,S=l.length;m<S;m++){let u=Array.isArray(l[m])?l[m]:[l[m]];for(let G=0,A=u.length;G<A;G++){let R=u[G],M=Array.isArray(R.value)?R.value:[R.value];for(let j=0,Z=M.length;j<Z;j++){let V=M[j],e0=P(V),C=_%X,o0=C%e0.boundary,s0=C+o0;_+=o0,s0!==0&&X-s0<e0.storage&&(_+=X-s0),R.__data=new Float32Array(e0.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=e0.storage}}}let O=_%X;return O>0&&(_+=X-O),D.__size=_,D.__cache={},this}function P(D){let l={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(l.boundary=4,l.storage=4):D.isVector2?(l.boundary=8,l.storage=8):D.isVector3||D.isColor?(l.boundary=16,l.storage=12):D.isVector4?(l.boundary=16,l.storage=16):D.isMatrix3?(l.boundary=48,l.storage=48):D.isMatrix4?(l.boundary=64,l.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),l}function $(D){let l=D.target;l.removeEventListener("dispose",$);let _=n.indexOf(l.__bindingPointIndex);n.splice(_,1),t.deleteBuffer(p[l.id]),delete p[l.id],delete o[l.id]}function h(){for(let D in p)t.deleteBuffer(p[D]);n=[],p={},o={}}return{bind:a,update:s,dispose:h}}var ls,Gs,us,ds,Xs,Os,Ws,ms,Es,As,bs,Ts,ys,Ss,Qs,vs,Fs,Rs,Cs,Ms,Ls,Is,Vs,js,zs,Ns,Zs,ks,Ys,Js,Ks,qs,Ur,er,Hr,tr,pr,or,nr,ir,ar,sr,rr,wr,Br,hr,xr,$r,gr,Pr,fr,_r,cr,Dr,lr,Gr,ur,dr,Xr,Or,Wr,mr,Er,Ar,br,Tr,yr,Sr,Qr,vr,Fr,Rr,Cr,Mr,Lr,Ir,Vr,jr,zr,Nr,Zr,kr,Yr,Jr,Kr,qr,Uw,ew,Hw,tw,pw,ow,nw,iw,aw,sw,rw,ww,Bw,hw,xw,$w,gw,Pw,fw,_w,cw,Dw,lw,Gw,uw,dw,Xw,Ow,Ww,mw,Ew,Aw,bw,Tw,yw,Sw,Qw,vw,Fw,Rw,Cw,Mw,Lw,Iw,Vw,jw,zw,Nw,Zw,kw,Yw,Jw,Kw,qw,UB,F0,p0,CU,A1,Ze,eB,MH,Nn,Je,oo,Zn,no,io,ao,so,Ye,CH,kn,aB,IH,Pi,qn,fi,_i,ci,Ui,ei,Hi,ti,pi,wo,Bo,ho,ro,LH,oh,nh,ii,T1,$h,gh,fh,Xh,$o,go,Th,vh,Fh,Ch,Vh,jh,Po,fo,ke,zh,y1,jH=L3(()=>{po();po();ls=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gs=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,us=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ds=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Os=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ws=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ms=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Es=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,As=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ts=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ys=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ss=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Qs=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vs=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Fs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ms=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ls=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Is=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vs=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,js=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zs=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ns=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ks=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ys=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Js=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ks="gl_FragColor = linearToOutputTexel( gl_FragColor );",qs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ur=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,er=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hr=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,tr=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pr=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,or=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ir=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ar=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sr=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Br=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hr=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,xr=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$r=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gr=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fr=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_r=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cr=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dr=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lr=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gr=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ur=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Or=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wr=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Er=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ar=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,br=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tr=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yr=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sr=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qr=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vr=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fr=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rr=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cr=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ir=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vr=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,jr=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zr=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nr=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zr=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kr=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yr=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jr=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kr=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qr=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ew=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,pw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ow=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,nw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,iw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aw=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,sw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ww=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$w=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Pw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_w=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uw=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ow=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ww=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ew=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Aw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Qw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vw=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Lw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Iw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,UB=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,F0={alphahash_fragment:ls,alphahash_pars_fragment:Gs,alphamap_fragment:us,alphamap_pars_fragment:ds,alphatest_fragment:Xs,alphatest_pars_fragment:Os,aomap_fragment:Ws,aomap_pars_fragment:ms,batching_pars_vertex:Es,batching_vertex:As,begin_vertex:bs,beginnormal_vertex:Ts,bsdfs:ys,iridescence_fragment:Ss,bumpmap_pars_fragment:Qs,clipping_planes_fragment:vs,clipping_planes_pars_fragment:Fs,clipping_planes_pars_vertex:Rs,clipping_planes_vertex:Cs,color_fragment:Ms,color_pars_fragment:Ls,color_pars_vertex:Is,color_vertex:Vs,common:js,cube_uv_reflection_fragment:zs,defaultnormal_vertex:Ns,displacementmap_pars_vertex:Zs,displacementmap_vertex:ks,emissivemap_fragment:Ys,emissivemap_pars_fragment:Js,colorspace_fragment:Ks,colorspace_pars_fragment:qs,envmap_fragment:Ur,envmap_common_pars_fragment:er,envmap_pars_fragment:Hr,envmap_pars_vertex:tr,envmap_physical_pars_fragment:xr,envmap_vertex:pr,fog_vertex:or,fog_pars_vertex:nr,fog_fragment:ir,fog_pars_fragment:ar,gradientmap_pars_fragment:sr,lightmap_pars_fragment:rr,lights_lambert_fragment:wr,lights_lambert_pars_fragment:Br,lights_pars_begin:hr,lights_toon_fragment:$r,lights_toon_pars_fragment:gr,lights_phong_fragment:Pr,lights_phong_pars_fragment:fr,lights_physical_fragment:_r,lights_physical_pars_fragment:cr,lights_fragment_begin:Dr,lights_fragment_maps:lr,lights_fragment_end:Gr,logdepthbuf_fragment:ur,logdepthbuf_pars_fragment:dr,logdepthbuf_pars_vertex:Xr,logdepthbuf_vertex:Or,map_fragment:Wr,map_pars_fragment:mr,map_particle_fragment:Er,map_particle_pars_fragment:Ar,metalnessmap_fragment:br,metalnessmap_pars_fragment:Tr,morphinstance_vertex:yr,morphcolor_vertex:Sr,morphnormal_vertex:Qr,morphtarget_pars_vertex:vr,morphtarget_vertex:Fr,normal_fragment_begin:Rr,normal_fragment_maps:Cr,normal_pars_fragment:Mr,normal_pars_vertex:Lr,normal_vertex:Ir,normalmap_pars_fragment:Vr,clearcoat_normal_fragment_begin:jr,clearcoat_normal_fragment_maps:zr,clearcoat_pars_fragment:Nr,iridescence_pars_fragment:Zr,opaque_fragment:kr,packing:Yr,premultiplied_alpha_fragment:Jr,project_vertex:Kr,dithering_fragment:qr,dithering_pars_fragment:Uw,roughnessmap_fragment:ew,roughnessmap_pars_fragment:Hw,shadowmap_pars_fragment:tw,shadowmap_pars_vertex:pw,shadowmap_vertex:ow,shadowmask_pars_fragment:nw,skinbase_vertex:iw,skinning_pars_vertex:aw,skinning_vertex:sw,skinnormal_vertex:rw,specularmap_fragment:ww,specularmap_pars_fragment:Bw,tonemapping_fragment:hw,tonemapping_pars_fragment:xw,transmission_fragment:$w,transmission_pars_fragment:gw,uv_pars_fragment:Pw,uv_pars_vertex:fw,uv_vertex:_w,worldpos_vertex:cw,background_vert:Dw,background_frag:lw,backgroundCube_vert:Gw,backgroundCube_frag:uw,cube_vert:dw,cube_frag:Xw,depth_vert:Ow,depth_frag:Ww,distanceRGBA_vert:mw,distanceRGBA_frag:Ew,equirect_vert:Aw,equirect_frag:bw,linedashed_vert:Tw,linedashed_frag:yw,meshbasic_vert:Sw,meshbasic_frag:Qw,meshlambert_vert:vw,meshlambert_frag:Fw,meshmatcap_vert:Rw,meshmatcap_frag:Cw,meshnormal_vert:Mw,meshnormal_frag:Lw,meshphong_vert:Iw,meshphong_frag:Vw,meshphysical_vert:jw,meshphysical_frag:zw,meshtoon_vert:Nw,meshtoon_frag:Zw,points_vert:kw,points_frag:Yw,shadow_vert:Jw,shadow_frag:Kw,sprite_vert:qw,sprite_frag:UB},p0={common:{diffuse:{value:new u0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new y0},alphaMap:{value:null},alphaMapTransform:{value:new y0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new y0}},envmap:{envMap:{value:null},envMapRotation:{value:new y0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new y0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new y0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new y0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new y0},normalScale:{value:new O0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new y0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new y0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new y0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new y0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new u0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new u0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new y0},alphaTest:{value:0},uvTransform:{value:new y0}},sprite:{diffuse:{value:new u0(16777215)},opacity:{value:1},center:{value:new O0(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new y0},alphaMap:{value:null},alphaMapTransform:{value:new y0},alphaTest:{value:0}}},CU={basic:{uniforms:R3([p0.common,p0.specularmap,p0.envmap,p0.aomap,p0.lightmap,p0.fog]),vertexShader:F0.meshbasic_vert,fragmentShader:F0.meshbasic_frag},lambert:{uniforms:R3([p0.common,p0.specularmap,p0.envmap,p0.aomap,p0.lightmap,p0.emissivemap,p0.bumpmap,p0.normalmap,p0.displacementmap,p0.fog,p0.lights,{emissive:{value:new u0(0)}}]),vertexShader:F0.meshlambert_vert,fragmentShader:F0.meshlambert_frag},phong:{uniforms:R3([p0.common,p0.specularmap,p0.envmap,p0.aomap,p0.lightmap,p0.emissivemap,p0.bumpmap,p0.normalmap,p0.displacementmap,p0.fog,p0.lights,{emissive:{value:new u0(0)},specular:{value:new u0(1118481)},shininess:{value:30}}]),vertexShader:F0.meshphong_vert,fragmentShader:F0.meshphong_frag},standard:{uniforms:R3([p0.common,p0.envmap,p0.aomap,p0.lightmap,p0.emissivemap,p0.bumpmap,p0.normalmap,p0.displacementmap,p0.roughnessmap,p0.metalnessmap,p0.fog,p0.lights,{emissive:{value:new u0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:F0.meshphysical_vert,fragmentShader:F0.meshphysical_frag},toon:{uniforms:R3([p0.common,p0.aomap,p0.lightmap,p0.emissivemap,p0.bumpmap,p0.normalmap,p0.displacementmap,p0.gradientmap,p0.fog,p0.lights,{emissive:{value:new u0(0)}}]),vertexShader:F0.meshtoon_vert,fragmentShader:F0.meshtoon_frag},matcap:{uniforms:R3([p0.common,p0.bumpmap,p0.normalmap,p0.displacementmap,p0.fog,{matcap:{value:null}}]),vertexShader:F0.meshmatcap_vert,fragmentShader:F0.meshmatcap_frag},points:{uniforms:R3([p0.points,p0.fog]),vertexShader:F0.points_vert,fragmentShader:F0.points_frag},dashed:{uniforms:R3([p0.common,p0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:F0.linedashed_vert,fragmentShader:F0.linedashed_frag},depth:{uniforms:R3([p0.common,p0.displacementmap]),vertexShader:F0.depth_vert,fragmentShader:F0.depth_frag},normal:{uniforms:R3([p0.common,p0.bumpmap,p0.normalmap,p0.displacementmap,{opacity:{value:1}}]),vertexShader:F0.meshnormal_vert,fragmentShader:F0.meshnormal_frag},sprite:{uniforms:R3([p0.sprite,p0.fog]),vertexShader:F0.sprite_vert,fragmentShader:F0.sprite_frag},background:{uniforms:{uvTransform:{value:new y0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:F0.background_vert,fragmentShader:F0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new y0}},vertexShader:F0.backgroundCube_vert,fragmentShader:F0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:F0.cube_vert,fragmentShader:F0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:F0.equirect_vert,fragmentShader:F0.equirect_frag},distanceRGBA:{uniforms:R3([p0.common,p0.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:F0.distanceRGBA_vert,fragmentShader:F0.distanceRGBA_frag},shadow:{uniforms:R3([p0.lights,p0.fog,{color:{value:new u0(0)},opacity:{value:1}}]),vertexShader:F0.shadow_vert,fragmentShader:F0.shadow_frag}};CU.physical={uniforms:R3([CU.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new y0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new y0},clearcoatNormalScale:{value:new O0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new y0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new y0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new y0},sheen:{value:0},sheenColor:{value:new u0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new y0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new y0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new y0},transmissionSamplerSize:{value:new O0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new y0},attenuationDistance:{value:0},attenuationColor:{value:new u0(0)},specularColor:{value:new u0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new y0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new y0},anisotropyVector:{value:new O0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new y0}}]),vertexShader:F0.meshphysical_vert,fragmentShader:F0.meshphysical_frag};A1={r:0,b:0,g:0},Ze=new dU,eB=new Q0;MH=4,Nn=[.125,.215,.35,.446,.526,.582],Je=20,oo=new Le,Zn=new u0,no=null,io=0,ao=0,so=!1,Ye=(1+Math.sqrt(5))/2,CH=1/Ye,kn=[new E(-Ye,CH,0),new E(Ye,CH,0),new E(-CH,0,Ye),new E(CH,0,Ye),new E(0,Ye,-CH),new E(0,Ye,CH),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],aB=new E,IH=class{constructor(U){this._renderer=U,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(U,e=0,H=.1,p=100,o={}){let{size:n=256,position:i=aB}=o;no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(U,H,p,a,i),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(U,e=null){return this._fromTexture(U,e)}fromCubemap(U,e=null){return this._fromTexture(U,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(U){this._lodMax=Math.floor(Math.log2(U)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let U=0;U<this._lodPlanes.length;U++)this._lodPlanes[U].dispose()}_cleanup(U){this._renderer.setRenderTarget(no,io,ao),this._renderer.xr.enabled=so,U.scissorTest=!1,b1(U,0,0,U.width,U.height)}_fromTexture(U,e){U.mapping===Ve||U.mapping===je?this._setSize(U.image.length===0?16:U.image[0].width||U.image[0].image.width):this._setSize(U.image.width/4),no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let H=e||this._allocateTargets();return this._textureToCubeUV(U,H),this._applyPMREM(H),this._cleanup(H),H}_allocateTargets(){let U=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,H={magFilter:b3,minFilter:b3,generateMipmaps:!1,type:ce,format:sU,colorSpace:T3,depthBuffer:!1},p=Yn(U,e,H);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==U||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yn(U,e,H);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sB(o)),this._blurMaterial=rB(o,U,e)}return p}_compileMaterial(U){let e=new h3(this._lodPlanes[0],U);this._renderer.compile(e,oo)}_sceneToCubeUV(U,e,H,p,o){let a=new _3(90,1,e,H),s=[1,-1,1,1,1,1],w=[1,1,1,-1,-1,-1],r=this._renderer,B=r.autoClear,x=r.toneMapping;r.getClearColor(Zn),r.toneMapping=XU,r.autoClear=!1,r.state.buffers.depth.getReversed()&&(r.setRenderTarget(p),r.clearDepth(),r.setRenderTarget(null));let P=new iU({name:"PMREM.Background",side:G3,depthWrite:!1,depthTest:!1}),$=new h3(new xe,P),h=!1,D=U.background;D?D.isColor&&(P.color.copy(D),U.background=null,h=!0):(P.color.copy(Zn),h=!0);for(let l=0;l<6;l++){let _=l%3;_===0?(a.up.set(0,s[l],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x+w[l],o.y,o.z)):_===1?(a.up.set(0,0,s[l]),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y+w[l],o.z)):(a.up.set(0,s[l],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y,o.z+w[l]));let X=this._cubeSize;b1(p,_*X,l>2?X:0,X,X),r.setRenderTarget(p),h&&r.render($,a),r.render(U,a)}$.geometry.dispose(),$.material.dispose(),r.toneMapping=x,r.autoClear=B,U.background=D}_textureToCubeUV(U,e){let H=this._renderer,p=U.mapping===Ve||U.mapping===je;p?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kn()),this._cubemapMaterial.uniforms.flipEnvMap.value=U.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jn());let o=p?this._cubemapMaterial:this._equirectMaterial,n=new h3(this._lodPlanes[0],o),i=o.uniforms;i.envMap.value=U;let a=this._cubeSize;b1(e,0,0,3*a,2*a),H.setRenderTarget(e),H.render(n,oo)}_applyPMREM(U){let e=this._renderer,H=e.autoClear;e.autoClear=!1;let p=this._lodPlanes.length;for(let o=1;o<p;o++){let n=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),i=kn[(p-o-1)%kn.length];this._blur(U,o-1,o,n,i)}e.autoClear=H}_blur(U,e,H,p,o){let n=this._pingPongRenderTarget;this._halfBlur(U,n,e,H,p,"latitudinal",o),this._halfBlur(n,U,H,H,p,"longitudinal",o)}_halfBlur(U,e,H,p,o,n,i){let a=this._renderer,s=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let w=3,r=new h3(this._lodPlanes[p],s),B=s.uniforms,x=this._sizeLods[H]-1,g=isFinite(o)?Math.PI/(2*x):2*Math.PI/(2*Je-1),P=o/g,$=isFinite(o)?1+Math.floor(w*P):Je;$>Je&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${$} samples when the maximum is set to ${Je}`);let h=[],D=0;for(let m=0;m<Je;++m){let S=m/P,u=Math.exp(-S*S/2);h.push(u),m===0?D+=u:m<$&&(D+=2*u)}for(let m=0;m<h.length;m++)h[m]=h[m]/D;B.envMap.value=U.texture,B.samples.value=$,B.weights.value=h,B.latitudinal.value=n==="latitudinal",i&&(B.poleAxis.value=i);let{_lodMax:l}=this;B.dTheta.value=g,B.mipInt.value=l-H;let _=this._sizeLods[p],X=3*_*(p>l-MH?p-l+MH:0),O=4*(this._cubeSize-_);b1(e,X,O,3*_,2*_),a.setRenderTarget(e),a.render(r,oo)}};Pi=new l3,qn=new dt(1,1),fi=new wt,_i=new dp,ci=new gt,Ui=[],ei=[],Hi=new Float32Array(16),ti=new Float32Array(9),pi=new Float32Array(4);wo=class{constructor(U,e,H){this.id=U,this.addr=H,this.cache=[],this.type=e.type,this.setValue=vB(e.type)}},Bo=class{constructor(U,e,H){this.id=U,this.addr=H,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=th(e.type)}},ho=class{constructor(U){this.id=U,this.seq=[],this.map={}}setValue(U,e,H){let p=this.seq;for(let o=0,n=p.length;o!==n;++o){let i=p[o];i.setValue(U,e[i.id],H)}}},ro=/(\w+)(\])?(\[|\.)?/g;LH=class{constructor(U,e){this.seq=[],this.map={};let H=U.getProgramParameter(e,U.ACTIVE_UNIFORMS);for(let p=0;p<H;++p){let o=U.getActiveUniform(e,p),n=U.getUniformLocation(e,o.name);ph(o,n,this)}}setValue(U,e,H,p){let o=this.map[e];o!==void 0&&o.setValue(U,H,p)}setOptional(U,e,H){let p=e[H];p!==void 0&&this.setValue(U,H,p)}static upload(U,e,H,p){for(let o=0,n=e.length;o!==n;++o){let i=e[o],a=H[i.id];a.needsUpdate!==!1&&i.setValue(U,a.value,p)}}static seqWithValue(U,e){let H=[];for(let p=0,o=U.length;p!==o;++p){let n=U[p];n.id in e&&H.push(n)}return H}};oh=37297,nh=0;ii=new y0;T1=new E;$h=/^[ \t]*#include +<([\w\d./]+)>/gm;gh=new Map;fh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Xh=0,$o=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(U){let e=U.vertexShader,H=U.fragmentShader,p=this._getShaderStage(e),o=this._getShaderStage(H),n=this._getShaderCacheForMaterial(U);return n.has(p)===!1&&(n.add(p),p.usedTimes++),n.has(o)===!1&&(n.add(o),o.usedTimes++),this}remove(U){let e=this.materialCache.get(U);for(let H of e)H.usedTimes--,H.usedTimes===0&&this.shaderCache.delete(H.code);return this.materialCache.delete(U),this}getVertexShaderID(U){return this._getShaderStage(U.vertexShader).id}getFragmentShaderID(U){return this._getShaderStage(U.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(U){let e=this.materialCache,H=e.get(U);return H===void 0&&(H=new Set,e.set(U,H)),H}_getShaderStage(U){let e=this.shaderCache,H=e.get(U);return H===void 0&&(H=new go(U),e.set(U,H)),H}},go=class{constructor(U){this.id=Xh++,this.code=U,this.usedTimes=0}};Th=0;vh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fh=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;Ch={[vp]:Fp,[Rp]:Lp,[Cp]:Ip,[Te]:Mp,[Fp]:vp,[Lp]:Rp,[Ip]:Cp,[Mp]:Te};Vh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jh=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Po=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(U,e){if(this.texture===null){let H=new Xt(U.texture);(U.depthNear!==e.depthNear||U.depthFar!==e.depthFar)&&(this.depthNear=U.depthNear,this.depthFar=U.depthFar),this.texture=H}}getMesh(U){if(this.texture!==null&&this.mesh===null){let e=U.cameras[0].viewport,H=new j3({vertexShader:Vh,fragmentShader:jh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new h3(new ge(20,20),H)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fo=class extends TU{constructor(U,e){super();let H=this,p=null,o=1,n=null,i="local-floor",a=1,s=null,w=null,r=null,B=null,x=null,g=null,P=typeof XRWebGLBinding<"u",$=new Po,h={},D=e.getContextAttributes(),l=null,_=null,X=[],O=[],m=new O0,S=null,u=new _3;u.viewport=new z0;let G=new _3;G.viewport=new z0;let A=[u,G],R=new Sp,M=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Y=X[z];return Y===void 0&&(Y=new uH,X[z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(z){let Y=X[z];return Y===void 0&&(Y=new uH,X[z]=Y),Y.getGripSpace()},this.getHand=function(z){let Y=X[z];return Y===void 0&&(Y=new uH,X[z]=Y),Y.getHandSpace()};function Z(z){let Y=O.indexOf(z.inputSource);if(Y===-1)return;let B0=X[Y];B0!==void 0&&(B0.update(z.inputSource,z.frame,s||n),B0.dispatchEvent({type:z.type,data:z.inputSource}))}function V(){p.removeEventListener("select",Z),p.removeEventListener("selectstart",Z),p.removeEventListener("selectend",Z),p.removeEventListener("squeeze",Z),p.removeEventListener("squeezestart",Z),p.removeEventListener("squeezeend",Z),p.removeEventListener("end",V),p.removeEventListener("inputsourceschange",e0);for(let z=0;z<X.length;z++){let Y=O[z];Y!==null&&(O[z]=null,X[z].disconnect(Y))}M=null,j=null,$.reset();for(let z in h)delete h[z];U.setRenderTarget(l),x=null,B=null,r=null,p=null,_=null,N0.stop(),H.isPresenting=!1,U.setPixelRatio(S),U.setSize(m.width,m.height,!1),H.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){o=z,H.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){i=z,H.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return s||n},this.setReferenceSpace=function(z){s=z},this.getBaseLayer=function(){return B!==null?B:x},this.getBinding=function(){return r===null&&P&&(r=new XRWebGLBinding(p,e)),r},this.getFrame=function(){return g},this.getSession=function(){return p},this.setSession=async function(z){if(p=z,p!==null){if(l=U.getRenderTarget(),p.addEventListener("select",Z),p.addEventListener("selectstart",Z),p.addEventListener("selectend",Z),p.addEventListener("squeeze",Z),p.addEventListener("squeezestart",Z),p.addEventListener("squeezeend",Z),p.addEventListener("end",V),p.addEventListener("inputsourceschange",e0),D.xrCompatible!==!0&&await e.makeXRCompatible(),S=U.getPixelRatio(),U.getSize(m),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let B0=null,A0=null,D0=null;D.depth&&(D0=D.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,B0=D.stencil?FH:fH,A0=D.stencil?vH:_e);let V0={colorFormat:e.RGBA8,depthFormat:D0,scaleFactor:o};r=this.getBinding(),B=r.createProjectionLayer(V0),p.updateRenderState({layers:[B]}),U.setPixelRatio(1),U.setSize(B.textureWidth,B.textureHeight,!1),_=new yU(B.textureWidth,B.textureHeight,{format:sU,type:OU,depthTexture:new dt(B.textureWidth,B.textureHeight,A0,void 0,void 0,void 0,void 0,void 0,void 0,B0),stencilBuffer:D.stencil,colorSpace:U.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:B.ignoreDepthValues===!1,resolveStencilBuffer:B.ignoreDepthValues===!1})}else{let B0={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(p,e,B0),p.updateRenderState({baseLayer:x}),U.setPixelRatio(1),U.setSize(x.framebufferWidth,x.framebufferHeight,!1),_=new yU(x.framebufferWidth,x.framebufferHeight,{format:sU,type:OU,colorSpace:U.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),s=null,n=await p.requestReferenceSpace(i),N0.setContext(p),N0.start(),H.isPresenting=!0,H.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(p!==null)return p.environmentBlendMode},this.getDepthTexture=function(){return $.getDepthTexture()};function e0(z){for(let Y=0;Y<z.removed.length;Y++){let B0=z.removed[Y],A0=O.indexOf(B0);A0>=0&&(O[A0]=null,X[A0].disconnect(B0))}for(let Y=0;Y<z.added.length;Y++){let B0=z.added[Y],A0=O.indexOf(B0);if(A0===-1){for(let V0=0;V0<X.length;V0++)if(V0>=O.length){O.push(B0),A0=V0;break}else if(O[V0]===null){O[V0]=B0,A0=V0;break}if(A0===-1)break}let D0=X[A0];D0&&D0.connect(B0)}}let C=new E,o0=new E;function s0(z,Y,B0){C.setFromMatrixPosition(Y.matrixWorld),o0.setFromMatrixPosition(B0.matrixWorld);let A0=C.distanceTo(o0),D0=Y.projectionMatrix.elements,V0=B0.projectionMatrix.elements,S3=D0[14]/(D0[10]-1),W=D0[14]/(D0[10]+1),a3=(D0[9]+1)/D0[5],T0=(D0[9]-1)/D0[5],m0=(D0[8]-1)/D0[0],$0=(V0[8]+1)/V0[0],s3=S3*m0,g0=S3*$0,v0=A0/(-m0+$0),O3=v0*-m0;if(Y.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(O3),z.translateZ(v0),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),D0[10]===-1)z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let $3=S3+v0,d=W+v0,f=s3-O3,Q=g0+(A0-O3),I=a3*W/d*$3,k=T0*W/d*$3;z.projectionMatrix.makePerspective(f,Q,I,k,$3,d),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function l0(z,Y){Y===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Y.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(p===null)return;let Y=z.near,B0=z.far;$.texture!==null&&($.depthNear>0&&(Y=$.depthNear),$.depthFar>0&&(B0=$.depthFar)),R.near=G.near=u.near=Y,R.far=G.far=u.far=B0,(M!==R.near||j!==R.far)&&(p.updateRenderState({depthNear:R.near,depthFar:R.far}),M=R.near,j=R.far),R.layers.mask=z.layers.mask|6,u.layers.mask=R.layers.mask&3,G.layers.mask=R.layers.mask&5;let A0=z.parent,D0=R.cameras;l0(R,A0);for(let V0=0;V0<D0.length;V0++)l0(D0[V0],A0);D0.length===2?s0(R,u,G):R.projectionMatrix.copy(u.projectionMatrix),C0(z,R,A0)};function C0(z,Y,B0){B0===null?z.matrix.copy(Y.matrixWorld):(z.matrix.copy(B0.matrixWorld),z.matrix.invert(),z.matrix.multiply(Y.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Qe*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(B===null&&x===null))return a},this.setFoveation=function(z){a=z,B!==null&&(B.fixedFoveation=z),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=z)},this.hasDepthSensing=function(){return $.texture!==null},this.getDepthSensingMesh=function(){return $.getMesh(R)},this.getCameraTexture=function(z){return h[z]};let t3=null;function i3(z,Y){if(w=Y.getViewerPose(s||n),g=Y,w!==null){let B0=w.views;x!==null&&(U.setRenderTargetFramebuffer(_,x.framebuffer),U.setRenderTarget(_));let A0=!1;B0.length!==R.cameras.length&&(R.cameras.length=0,A0=!0);for(let W=0;W<B0.length;W++){let a3=B0[W],T0=null;if(x!==null)T0=x.getViewport(a3);else{let $0=r.getViewSubImage(B,a3);T0=$0.viewport,W===0&&(U.setRenderTargetTextures(_,$0.colorTexture,$0.depthStencilTexture),U.setRenderTarget(_))}let m0=A[W];m0===void 0&&(m0=new _3,m0.layers.enable(W),m0.viewport=new z0,A[W]=m0),m0.matrix.fromArray(a3.transform.matrix),m0.matrix.decompose(m0.position,m0.quaternion,m0.scale),m0.projectionMatrix.fromArray(a3.projectionMatrix),m0.projectionMatrixInverse.copy(m0.projectionMatrix).invert(),m0.viewport.set(T0.x,T0.y,T0.width,T0.height),W===0&&(R.matrix.copy(m0.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),A0===!0&&R.cameras.push(m0)}let D0=p.enabledFeatures;if(D0&&D0.includes("depth-sensing")&&p.depthUsage=="gpu-optimized"&&P){r=H.getBinding();let W=r.getDepthInformation(B0[0]);W&&W.isValid&&W.texture&&$.init(W,p.renderState)}if(D0&&D0.includes("camera-access")&&P){U.state.unbindTexture(),r=H.getBinding();for(let W=0;W<B0.length;W++){let a3=B0[W].camera;if(a3){let T0=h[a3];T0||(T0=new Xt,h[a3]=T0);let m0=r.getCameraImage(a3);T0.sourceTexture=m0}}}}for(let B0=0;B0<X.length;B0++){let A0=O[B0],D0=X[B0];A0!==null&&D0!==void 0&&D0.update(A0,Y,s||n)}t3&&t3(z,Y),Y.detectedPlanes&&H.dispatchEvent({type:"planesdetected",data:Y}),g=null}let N0=new gi;N0.setAnimationLoop(i3),this.setAnimationLoop=function(z){t3=z},this.dispose=function(){}}},ke=new dU,zh=new Q0;y1=class{constructor(U={}){let{canvas:e=Ln(),context:H=null,depth:p=!0,stencil:o=!1,alpha:n=!1,antialias:i=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:s=!1,powerPreference:w="default",failIfMajorPerformanceCaveat:r=!1,reversedDepthBuffer:B=!1}=U;this.isWebGLRenderer=!0;let x;if(H!==null){if(typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=H.getContextAttributes().alpha}else x=n;let g=new Uint32Array(4),P=new Int32Array(4),$=null,h=null,D=[],l=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=XU,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,X=!1;this._outputColorSpace=g3;let O=0,m=0,S=null,u=-1,G=null,A=new z0,R=new z0,M=null,j=new u0(0),Z=0,V=e.width,e0=e.height,C=1,o0=null,s0=null,l0=new z0(0,0,V,e0),C0=new z0(0,0,V,e0),t3=!1,i3=new mH,N0=!1,z=!1,Y=new Q0,B0=new E,A0=new z0,D0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V0=!1;function S3(){return S===null?C:1}let W=H;function a3(c,T){return e.getContext(c,T)}try{let c={alpha:!0,depth:p,stencil:o,antialias:i,premultipliedAlpha:a,preserveDrawingBuffer:s,powerPreference:w,failIfMajorPerformanceCaveat:r};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",t0,!1),e.addEventListener("webglcontextrestored",w0,!1),e.addEventListener("webglcontextcreationerror",J,!1),W===null){let T="webgl2";if(W=a3(T,c),W===null)throw a3(T)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(c){throw console.error("THREE.WebGLRenderer: "+c.message),c}let T0,m0,$0,s3,g0,v0,O3,$3,d,f,Q,I,k,L,c0,H0,P0,f0,q,a0,W0,_0,n0,S0;function b(){T0=new BB(W),T0.init(),_0=new Ih(W,T0),m0=new oB(W,T0,U,_0),$0=new Mh(W,T0),m0.reversedDepthBuffer&&B&&$0.buffers.depth.setReversed(!0),s3=new $B(W),g0=new Wh,v0=new Lh(W,T0,$0,g0,m0,_0,s3),O3=new iB(_),$3=new wB(_),d=new Ds(W),n0=new tB(W,d),f=new hB(W,d,s3,n0),Q=new PB(W,f,d,s3),q=new gB(W,m0,v0),H0=new nB(g0),I=new Oh(_,O3,$3,T0,m0,n0,H0),k=new Nh(_,g0),L=new Eh,c0=new Qh(T0),f0=new HB(_,O3,$3,$0,Q,x,a),P0=new Rh(_,Q,m0),S0=new Zh(W,s3,m0,$0),a0=new pB(W,T0,s3),W0=new xB(W,T0,s3),s3.programs=I.programs,_.capabilities=m0,_.extensions=T0,_.properties=g0,_.renderLists=L,_.shadowMap=P0,_.state=$0,_.info=s3}b();let U0=new fo(_,W);this.xr=U0,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let c=T0.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){let c=T0.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(c){c!==void 0&&(C=c,this.setSize(V,e0,!1))},this.getSize=function(c){return c.set(V,e0)},this.setSize=function(c,T,v=!0){if(U0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=c,e0=T,e.width=Math.floor(c*C),e.height=Math.floor(T*C),v===!0&&(e.style.width=c+"px",e.style.height=T+"px"),this.setViewport(0,0,c,T)},this.getDrawingBufferSize=function(c){return c.set(V*C,e0*C).floor()},this.setDrawingBufferSize=function(c,T,v){V=c,e0=T,C=v,e.width=Math.floor(c*v),e.height=Math.floor(T*v),this.setViewport(0,0,c,T)},this.getCurrentViewport=function(c){return c.copy(A)},this.getViewport=function(c){return c.copy(l0)},this.setViewport=function(c,T,v,F){c.isVector4?l0.set(c.x,c.y,c.z,c.w):l0.set(c,T,v,F),$0.viewport(A.copy(l0).multiplyScalar(C).round())},this.getScissor=function(c){return c.copy(C0)},this.setScissor=function(c,T,v,F){c.isVector4?C0.set(c.x,c.y,c.z,c.w):C0.set(c,T,v,F),$0.scissor(R.copy(C0).multiplyScalar(C).round())},this.getScissorTest=function(){return t3},this.setScissorTest=function(c){$0.setScissorTest(t3=c)},this.setOpaqueSort=function(c){o0=c},this.setTransparentSort=function(c){s0=c},this.getClearColor=function(c){return c.copy(f0.getClearColor())},this.setClearColor=function(){f0.setClearColor(...arguments)},this.getClearAlpha=function(){return f0.getClearAlpha()},this.setClearAlpha=function(){f0.setClearAlpha(...arguments)},this.clear=function(c=!0,T=!0,v=!0){let F=0;if(c){let y=!1;if(S!==null){let K=S.texture.format;y=K===U1||K===qp||K===Kp}if(y){let K=S.texture.type,i0=K===OU||K===_e||K===QH||K===vH||K===kp||K===Yp,h0=f0.getClearColor(),r0=f0.getClearAlpha(),X0=h0.r,E0=h0.g,G0=h0.b;i0?(g[0]=X0,g[1]=E0,g[2]=G0,g[3]=r0,W.clearBufferuiv(W.COLOR,0,g)):(P[0]=X0,P[1]=E0,P[2]=G0,P[3]=r0,W.clearBufferiv(W.COLOR,0,P))}else F|=W.COLOR_BUFFER_BIT}T&&(F|=W.DEPTH_BUFFER_BIT),v&&(F|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",t0,!1),e.removeEventListener("webglcontextrestored",w0,!1),e.removeEventListener("webglcontextcreationerror",J,!1),f0.dispose(),L.dispose(),c0.dispose(),g0.dispose(),O3.dispose(),$3.dispose(),Q.dispose(),n0.dispose(),S0.dispose(),I.dispose(),U0.dispose(),U0.removeEventListener("sessionstart",mU),U0.removeEventListener("sessionend",x8),de.stop()};function t0(c){c.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function w0(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;let c=s3.autoReset,T=P0.enabled,v=P0.autoUpdate,F=P0.needsUpdate,y=P0.type;b(),s3.autoReset=c,P0.enabled=T,P0.autoUpdate=v,P0.needsUpdate=F,P0.type=y}function J(c){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function N(c){let T=c.target;T.removeEventListener("dispose",N),x0(T)}function x0(c){b0(c),g0.remove(c)}function b0(c){let T=g0.get(c).programs;T!==void 0&&(T.forEach(function(v){I.releaseProgram(v)}),c.isShaderMaterial&&I.releaseShaderCache(c))}this.renderBufferDirect=function(c,T,v,F,y,K){T===null&&(T=D0);let i0=y.isMesh&&y.matrixWorld.determinant()<0,h0=xa(c,T,v,F,y);$0.setMaterial(F,i0);let r0=v.index,X0=1;if(F.wireframe===!0){if(r0=f.getWireframeAttribute(v),r0===void 0)return;X0=2}let E0=v.drawRange,G0=v.attributes.position,L0=E0.start*X0,K0=(E0.start+E0.count)*X0;K!==null&&(L0=Math.max(L0,K.start*X0),K0=Math.min(K0,(K.start+K.count)*X0)),r0!==null?(L0=Math.max(L0,0),K0=Math.min(K0,r0.count)):G0!=null&&(L0=Math.max(L0,0),K0=Math.min(K0,G0.count));let x3=K0-L0;if(x3<0||x3===1/0)return;n0.setup(y,F,h0,v,r0);let o3,U3=a0;if(r0!==null&&(o3=d.get(r0),U3=W0,U3.setIndex(o3)),y.isMesh)F.wireframe===!0?($0.setLineWidth(F.wireframeLinewidth*S3()),U3.setMode(W.LINES)):U3.setMode(W.TRIANGLES);else if(y.isLine){let d0=F.linewidth;d0===void 0&&(d0=1),$0.setLineWidth(d0*S3()),y.isLineSegments?U3.setMode(W.LINES):y.isLineLoop?U3.setMode(W.LINE_LOOP):U3.setMode(W.LINE_STRIP)}else y.isPoints?U3.setMode(W.POINTS):y.isSprite&&U3.setMode(W.TRIANGLES);if(y.isBatchedMesh)if(y._multiDrawInstances!==null)cH("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),U3.renderMultiDrawInstances(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount,y._multiDrawInstances);else if(T0.get("WEBGL_multi_draw"))U3.renderMultiDraw(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount);else{let d0=y._multiDrawStarts,w3=y._multiDrawCounts,j0=y._multiDrawCount,HU=r0?d.get(r0).bytesPerElement:1,eH=g0.get(F).currentProgram.getUniforms();for(let tU=0;tU<j0;tU++)eH.setValue(W,"_gl_DrawID",tU),U3.render(d0[tU]/HU,w3[tU])}else if(y.isInstancedMesh)U3.renderInstances(L0,x3,y.count);else if(v.isInstancedBufferGeometry){let d0=v._maxInstanceCount!==void 0?v._maxInstanceCount:1/0,w3=Math.min(v.instanceCount,d0);U3.renderInstances(L0,x3,w3)}else U3.render(L0,x3)};function p3(c,T,v){c.transparent===!0&&c.side===z3&&c.forceSinglePass===!1?(c.side=G3,c.needsUpdate=!0,Zt(c,T,v),c.side=uU,c.needsUpdate=!0,Zt(c,T,v),c.side=z3):Zt(c,T,v)}this.compile=function(c,T,v=null){v===null&&(v=c),h=c0.get(v),h.init(T),l.push(h),v.traverseVisible(function(y){y.isLight&&y.layers.test(T.layers)&&(h.pushLight(y),y.castShadow&&h.pushShadow(y))}),c!==v&&c.traverseVisible(function(y){y.isLight&&y.layers.test(T.layers)&&(h.pushLight(y),y.castShadow&&h.pushShadow(y))}),h.setupLights();let F=new Set;return c.traverse(function(y){if(!(y.isMesh||y.isPoints||y.isLine||y.isSprite))return;let K=y.material;if(K)if(Array.isArray(K))for(let i0=0;i0<K.length;i0++){let h0=K[i0];p3(h0,v,y),F.add(h0)}else p3(K,v,y),F.add(K)}),h=l.pop(),F},this.compileAsync=function(c,T,v=null){let F=this.compile(c,T,v);return new Promise(y=>{function K(){if(F.forEach(function(i0){g0.get(i0).currentProgram.isReady()&&F.delete(i0)}),F.size===0){y(c);return}setTimeout(K,10)}T0.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let Z0=null;function IU(c){Z0&&Z0(c)}function mU(){de.stop()}function x8(){de.start()}let de=new gi;de.setAnimationLoop(IU),typeof self<"u"&&de.setContext(self),this.setAnimationLoop=function(c){Z0=c,U0.setAnimationLoop(c),c===null?de.stop():de.start()},U0.addEventListener("sessionstart",mU),U0.addEventListener("sessionend",x8),this.render=function(c,T){if(T!==void 0&&T.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U0.enabled===!0&&U0.isPresenting===!0&&(U0.cameraAutoUpdate===!0&&U0.updateCamera(T),T=U0.getCamera()),c.isScene===!0&&c.onBeforeRender(_,c,T,S),h=c0.get(c,l.length),h.init(T),l.push(h),Y.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),i3.setFromProjectionMatrix(Y,DU,T.reversedDepth),z=this.localClippingEnabled,N0=H0.init(this.clippingPlanes,z),$=L.get(c,D.length),$.init(),D.push($),U0.enabled===!0&&U0.isPresenting===!0){let K=_.xr.getDepthSensingMesh();K!==null&&Z1(K,T,-1/0,_.sortObjects)}Z1(c,T,0,_.sortObjects),$.finish(),_.sortObjects===!0&&$.sort(o0,s0),V0=U0.enabled===!1||U0.isPresenting===!1||U0.hasDepthSensing()===!1,V0&&f0.addToRenderList($,c),this.info.render.frame++,N0===!0&&H0.beginShadows();let v=h.state.shadowsArray;P0.render(v,c,T),N0===!0&&H0.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=$.opaque,y=$.transmissive;if(h.setupLights(),T.isArrayCamera){let K=T.cameras;if(y.length>0)for(let i0=0,h0=K.length;i0<h0;i0++){let r0=K[i0];g8(F,y,c,r0)}V0&&f0.render(c);for(let i0=0,h0=K.length;i0<h0;i0++){let r0=K[i0];$8($,c,r0,r0.viewport)}}else y.length>0&&g8(F,y,c,T),V0&&f0.render(c),$8($,c,T);S!==null&&m===0&&(v0.updateMultisampleRenderTarget(S),v0.updateRenderTargetMipmap(S)),c.isScene===!0&&c.onAfterRender(_,c,T),n0.resetDefaultState(),u=-1,G=null,l.pop(),l.length>0?(h=l[l.length-1],N0===!0&&H0.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,D.pop(),D.length>0?$=D[D.length-1]:$=null};function Z1(c,T,v,F){if(c.visible===!1)return;if(c.layers.test(T.layers)){if(c.isGroup)v=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(T);else if(c.isLight)h.pushLight(c),c.castShadow&&h.pushShadow(c);else if(c.isSprite){if(!c.frustumCulled||i3.intersectsSprite(c)){F&&A0.setFromMatrixPosition(c.matrixWorld).applyMatrix4(Y);let i0=Q.update(c),h0=c.material;h0.visible&&$.push(c,i0,h0,v,A0.z,null)}}else if((c.isMesh||c.isLine||c.isPoints)&&(!c.frustumCulled||i3.intersectsObject(c))){let i0=Q.update(c),h0=c.material;if(F&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),A0.copy(c.boundingSphere.center)):(i0.boundingSphere===null&&i0.computeBoundingSphere(),A0.copy(i0.boundingSphere.center)),A0.applyMatrix4(c.matrixWorld).applyMatrix4(Y)),Array.isArray(h0)){let r0=i0.groups;for(let X0=0,E0=r0.length;X0<E0;X0++){let G0=r0[X0],L0=h0[G0.materialIndex];L0&&L0.visible&&$.push(c,i0,L0,v,A0.z,G0)}}else h0.visible&&$.push(c,i0,h0,v,A0.z,null)}}let K=c.children;for(let i0=0,h0=K.length;i0<h0;i0++)Z1(K[i0],T,v,F)}function $8(c,T,v,F){let y=c.opaque,K=c.transmissive,i0=c.transparent;h.setupLightsView(v),N0===!0&&H0.setGlobalState(_.clippingPlanes,v),F&&$0.viewport(A.copy(F)),y.length>0&&Nt(y,T,v),K.length>0&&Nt(K,T,v),i0.length>0&&Nt(i0,T,v),$0.buffers.depth.setTest(!0),$0.buffers.depth.setMask(!0),$0.buffers.color.setMask(!0),$0.setPolygonOffset(!1)}function g8(c,T,v,F){if((v.isScene===!0?v.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[F.id]===void 0&&(h.state.transmissionRenderTarget[F.id]=new yU(1,1,{generateMipmaps:!0,type:T0.has("EXT_color_buffer_half_float")||T0.has("EXT_color_buffer_float")?ce:OU,minFilter:aU,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:I0.workingColorSpace}));let K=h.state.transmissionRenderTarget[F.id],i0=F.viewport||A;K.setSize(i0.z*_.transmissionResolutionScale,i0.w*_.transmissionResolutionScale);let h0=_.getRenderTarget(),r0=_.getActiveCubeFace(),X0=_.getActiveMipmapLevel();_.setRenderTarget(K),_.getClearColor(j),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),V0&&f0.render(v);let E0=_.toneMapping;_.toneMapping=XU;let G0=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),h.setupLightsView(F),N0===!0&&H0.setGlobalState(_.clippingPlanes,F),Nt(c,v,F),v0.updateMultisampleRenderTarget(K),v0.updateRenderTargetMipmap(K),T0.has("WEBGL_multisampled_render_to_texture")===!1){let L0=!1;for(let K0=0,x3=T.length;K0<x3;K0++){let o3=T[K0],U3=o3.object,d0=o3.geometry,w3=o3.material,j0=o3.group;if(w3.side===z3&&U3.layers.test(F.layers)){let HU=w3.side;w3.side=G3,w3.needsUpdate=!0,P8(U3,v,F,d0,w3,j0),w3.side=HU,w3.needsUpdate=!0,L0=!0}}L0===!0&&(v0.updateMultisampleRenderTarget(K),v0.updateRenderTargetMipmap(K))}_.setRenderTarget(h0,r0,X0),_.setClearColor(j,Z),G0!==void 0&&(F.viewport=G0),_.toneMapping=E0}function Nt(c,T,v){let F=T.isScene===!0?T.overrideMaterial:null;for(let y=0,K=c.length;y<K;y++){let i0=c[y],h0=i0.object,r0=i0.geometry,X0=i0.group,E0=i0.material;E0.allowOverride===!0&&F!==null&&(E0=F),h0.layers.test(v.layers)&&P8(h0,T,v,r0,E0,X0)}}function P8(c,T,v,F,y,K){c.onBeforeRender(_,T,v,F,y,K),c.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),y.onBeforeRender(_,T,v,F,c,K),y.transparent===!0&&y.side===z3&&y.forceSinglePass===!1?(y.side=G3,y.needsUpdate=!0,_.renderBufferDirect(v,T,F,y,c,K),y.side=uU,y.needsUpdate=!0,_.renderBufferDirect(v,T,F,y,c,K),y.side=z3):_.renderBufferDirect(v,T,F,y,c,K),c.onAfterRender(_,T,v,F,y,K)}function Zt(c,T,v){T.isScene!==!0&&(T=D0);let F=g0.get(c),y=h.state.lights,K=h.state.shadowsArray,i0=y.state.version,h0=I.getParameters(c,y.state,K,T,v),r0=I.getProgramCacheKey(h0),X0=F.programs;F.environment=c.isMeshStandardMaterial?T.environment:null,F.fog=T.fog,F.envMap=(c.isMeshStandardMaterial?$3:O3).get(c.envMap||F.environment),F.envMapRotation=F.environment!==null&&c.envMap===null?T.environmentRotation:c.envMapRotation,X0===void 0&&(c.addEventListener("dispose",N),X0=new Map,F.programs=X0);let E0=X0.get(r0);if(E0!==void 0){if(F.currentProgram===E0&&F.lightsStateVersion===i0)return _8(c,h0),E0}else h0.uniforms=I.getUniforms(c),c.onBeforeCompile(h0,_),E0=I.acquireProgram(h0,r0),X0.set(r0,E0),F.uniforms=h0.uniforms;let G0=F.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(G0.clippingPlanes=H0.uniform),_8(c,h0),F.needsLights=ga(c),F.lightsStateVersion=i0,F.needsLights&&(G0.ambientLightColor.value=y.state.ambient,G0.lightProbe.value=y.state.probe,G0.directionalLights.value=y.state.directional,G0.directionalLightShadows.value=y.state.directionalShadow,G0.spotLights.value=y.state.spot,G0.spotLightShadows.value=y.state.spotShadow,G0.rectAreaLights.value=y.state.rectArea,G0.ltc_1.value=y.state.rectAreaLTC1,G0.ltc_2.value=y.state.rectAreaLTC2,G0.pointLights.value=y.state.point,G0.pointLightShadows.value=y.state.pointShadow,G0.hemisphereLights.value=y.state.hemi,G0.directionalShadowMap.value=y.state.directionalShadowMap,G0.directionalShadowMatrix.value=y.state.directionalShadowMatrix,G0.spotShadowMap.value=y.state.spotShadowMap,G0.spotLightMatrix.value=y.state.spotLightMatrix,G0.spotLightMap.value=y.state.spotLightMap,G0.pointShadowMap.value=y.state.pointShadowMap,G0.pointShadowMatrix.value=y.state.pointShadowMatrix),F.currentProgram=E0,F.uniformsList=null,E0}function f8(c){if(c.uniformsList===null){let T=c.currentProgram.getUniforms();c.uniformsList=LH.seqWithValue(T.seq,c.uniforms)}return c.uniformsList}function _8(c,T){let v=g0.get(c);v.outputColorSpace=T.outputColorSpace,v.batching=T.batching,v.batchingColor=T.batchingColor,v.instancing=T.instancing,v.instancingColor=T.instancingColor,v.instancingMorph=T.instancingMorph,v.skinning=T.skinning,v.morphTargets=T.morphTargets,v.morphNormals=T.morphNormals,v.morphColors=T.morphColors,v.morphTargetsCount=T.morphTargetsCount,v.numClippingPlanes=T.numClippingPlanes,v.numIntersection=T.numClipIntersection,v.vertexAlphas=T.vertexAlphas,v.vertexTangents=T.vertexTangents,v.toneMapping=T.toneMapping}function xa(c,T,v,F,y){T.isScene!==!0&&(T=D0),v0.resetTextureUnits();let K=T.fog,i0=F.isMeshStandardMaterial?T.environment:null,h0=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:T3,r0=(F.isMeshStandardMaterial?$3:O3).get(F.envMap||i0),X0=F.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,E0=!!v.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),G0=!!v.morphAttributes.position,L0=!!v.morphAttributes.normal,K0=!!v.morphAttributes.color,x3=XU;F.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(x3=_.toneMapping);let o3=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,U3=o3!==void 0?o3.length:0,d0=g0.get(F),w3=h.state.lights;if(N0===!0&&(z===!0||c!==G)){let M3=c===G&&F.id===u;H0.setState(F,c,M3)}let j0=!1;F.version===d0.__version?(d0.needsLights&&d0.lightsStateVersion!==w3.state.version||d0.outputColorSpace!==h0||y.isBatchedMesh&&d0.batching===!1||!y.isBatchedMesh&&d0.batching===!0||y.isBatchedMesh&&d0.batchingColor===!0&&y.colorTexture===null||y.isBatchedMesh&&d0.batchingColor===!1&&y.colorTexture!==null||y.isInstancedMesh&&d0.instancing===!1||!y.isInstancedMesh&&d0.instancing===!0||y.isSkinnedMesh&&d0.skinning===!1||!y.isSkinnedMesh&&d0.skinning===!0||y.isInstancedMesh&&d0.instancingColor===!0&&y.instanceColor===null||y.isInstancedMesh&&d0.instancingColor===!1&&y.instanceColor!==null||y.isInstancedMesh&&d0.instancingMorph===!0&&y.morphTexture===null||y.isInstancedMesh&&d0.instancingMorph===!1&&y.morphTexture!==null||d0.envMap!==r0||F.fog===!0&&d0.fog!==K||d0.numClippingPlanes!==void 0&&(d0.numClippingPlanes!==H0.numPlanes||d0.numIntersection!==H0.numIntersection)||d0.vertexAlphas!==X0||d0.vertexTangents!==E0||d0.morphTargets!==G0||d0.morphNormals!==L0||d0.morphColors!==K0||d0.toneMapping!==x3||d0.morphTargetsCount!==U3)&&(j0=!0):(j0=!0,d0.__version=F.version);let HU=d0.currentProgram;j0===!0&&(HU=Zt(F,T,y));let eH=!1,tU=!1,KH=!1,B3=HU.getUniforms(),rU=d0.uniforms;if($0.useProgram(HU.program)&&(eH=!0,tU=!0,KH=!0),F.id!==u&&(u=F.id,tU=!0),eH||G!==c){$0.buffers.depth.getReversed()&&c.reversedDepth!==!0&&(c._reversedDepth=!0,c.updateProjectionMatrix()),B3.setValue(W,"projectionMatrix",c.projectionMatrix),B3.setValue(W,"viewMatrix",c.matrixWorldInverse);let N3=B3.map.cameraPosition;N3!==void 0&&N3.setValue(W,B0.setFromMatrixPosition(c.matrixWorld)),m0.logarithmicDepthBuffer&&B3.setValue(W,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&B3.setValue(W,"isOrthographic",c.isOrthographicCamera===!0),G!==c&&(G=c,tU=!0,KH=!0)}if(y.isSkinnedMesh){B3.setOptional(W,y,"bindMatrix"),B3.setOptional(W,y,"bindMatrixInverse");let M3=y.skeleton;M3&&(M3.boneTexture===null&&M3.computeBoneTexture(),B3.setValue(W,"boneTexture",M3.boneTexture,v0))}y.isBatchedMesh&&(B3.setOptional(W,y,"batchingTexture"),B3.setValue(W,"batchingTexture",y._matricesTexture,v0),B3.setOptional(W,y,"batchingIdTexture"),B3.setValue(W,"batchingIdTexture",y._indirectTexture,v0),B3.setOptional(W,y,"batchingColorTexture"),y._colorsTexture!==null&&B3.setValue(W,"batchingColorTexture",y._colorsTexture,v0));let wU=v.morphAttributes;if((wU.position!==void 0||wU.normal!==void 0||wU.color!==void 0)&&q.update(y,v,HU),(tU||d0.receiveShadow!==y.receiveShadow)&&(d0.receiveShadow=y.receiveShadow,B3.setValue(W,"receiveShadow",y.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(rU.envMap.value=r0,rU.flipEnvMap.value=r0.isCubeTexture&&r0.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&T.environment!==null&&(rU.envMapIntensity.value=T.environmentIntensity),tU&&(B3.setValue(W,"toneMappingExposure",_.toneMappingExposure),d0.needsLights&&$a(rU,KH),K&&F.fog===!0&&k.refreshFogUniforms(rU,K),k.refreshMaterialUniforms(rU,F,C,e0,h.state.transmissionRenderTarget[c.id]),LH.upload(W,f8(d0),rU,v0)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(LH.upload(W,f8(d0),rU,v0),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&B3.setValue(W,"center",y.center),B3.setValue(W,"modelViewMatrix",y.modelViewMatrix),B3.setValue(W,"normalMatrix",y.normalMatrix),B3.setValue(W,"modelMatrix",y.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let M3=F.uniformsGroups;for(let N3=0,k1=M3.length;N3<k1;N3++){let Xe=M3[N3];S0.update(Xe,HU),S0.bind(Xe,HU)}}return HU}function $a(c,T){c.ambientLightColor.needsUpdate=T,c.lightProbe.needsUpdate=T,c.directionalLights.needsUpdate=T,c.directionalLightShadows.needsUpdate=T,c.pointLights.needsUpdate=T,c.pointLightShadows.needsUpdate=T,c.spotLights.needsUpdate=T,c.spotLightShadows.needsUpdate=T,c.rectAreaLights.needsUpdate=T,c.hemisphereLights.needsUpdate=T}function ga(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return m},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(c,T,v){let F=g0.get(c);F.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),g0.get(c.texture).__webglTexture=T,g0.get(c.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:v,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,T){let v=g0.get(c);v.__webglFramebuffer=T,v.__useDefaultFramebuffer=T===void 0};let Pa=W.createFramebuffer();this.setRenderTarget=function(c,T=0,v=0){S=c,O=T,m=v;let F=!0,y=null,K=!1,i0=!1;if(c){let r0=g0.get(c);if(r0.__useDefaultFramebuffer!==void 0)$0.bindFramebuffer(W.FRAMEBUFFER,null),F=!1;else if(r0.__webglFramebuffer===void 0)v0.setupRenderTarget(c);else if(r0.__hasExternalTextures)v0.rebindTextures(c,g0.get(c.texture).__webglTexture,g0.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){let G0=c.depthTexture;if(r0.__boundDepthTexture!==G0){if(G0!==null&&g0.has(G0)&&(c.width!==G0.image.width||c.height!==G0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v0.setupDepthRenderbuffer(c)}}let X0=c.texture;(X0.isData3DTexture||X0.isDataArrayTexture||X0.isCompressedArrayTexture)&&(i0=!0);let E0=g0.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(E0[T])?y=E0[T][v]:y=E0[T],K=!0):c.samples>0&&v0.useMultisampledRTT(c)===!1?y=g0.get(c).__webglMultisampledFramebuffer:Array.isArray(E0)?y=E0[v]:y=E0,A.copy(c.viewport),R.copy(c.scissor),M=c.scissorTest}else A.copy(l0).multiplyScalar(C).floor(),R.copy(C0).multiplyScalar(C).floor(),M=t3;if(v!==0&&(y=Pa),$0.bindFramebuffer(W.FRAMEBUFFER,y)&&F&&$0.drawBuffers(c,y),$0.viewport(A),$0.scissor(R),$0.setScissorTest(M),K){let r0=g0.get(c.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+T,r0.__webglTexture,v)}else if(i0){let r0=T;for(let X0=0;X0<c.textures.length;X0++){let E0=g0.get(c.textures[X0]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+X0,E0.__webglTexture,v,r0)}}else if(c!==null&&v!==0){let r0=g0.get(c.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,r0.__webglTexture,v)}u=-1},this.readRenderTargetPixels=function(c,T,v,F,y,K,i0,h0=0){if(!(c&&c.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let r0=g0.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&i0!==void 0&&(r0=r0[i0]),r0){$0.bindFramebuffer(W.FRAMEBUFFER,r0);try{let X0=c.textures[h0],E0=X0.format,G0=X0.type;if(!m0.textureFormatReadable(E0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!m0.textureTypeReadable(G0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=c.width-F&&v>=0&&v<=c.height-y&&(c.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+h0),W.readPixels(T,v,F,y,_0.convert(E0),_0.convert(G0),K))}finally{let X0=S!==null?g0.get(S).__webglFramebuffer:null;$0.bindFramebuffer(W.FRAMEBUFFER,X0)}}},this.readRenderTargetPixelsAsync=async function(c,T,v,F,y,K,i0,h0=0){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let r0=g0.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&i0!==void 0&&(r0=r0[i0]),r0)if(T>=0&&T<=c.width-F&&v>=0&&v<=c.height-y){$0.bindFramebuffer(W.FRAMEBUFFER,r0);let X0=c.textures[h0],E0=X0.format,G0=X0.type;if(!m0.textureFormatReadable(E0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!m0.textureTypeReadable(G0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let L0=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,L0),W.bufferData(W.PIXEL_PACK_BUFFER,K.byteLength,W.STREAM_READ),c.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+h0),W.readPixels(T,v,F,y,_0.convert(E0),_0.convert(G0),0);let K0=S!==null?g0.get(S).__webglFramebuffer:null;$0.bindFramebuffer(W.FRAMEBUFFER,K0);let x3=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await In(W,x3,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,L0),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,K),W.deleteBuffer(L0),W.deleteSync(x3),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,T=null,v=0){let F=Math.pow(2,-v),y=Math.floor(c.image.width*F),K=Math.floor(c.image.height*F),i0=T!==null?T.x:0,h0=T!==null?T.y:0;v0.setTexture2D(c,0),W.copyTexSubImage2D(W.TEXTURE_2D,v,0,0,i0,h0,y,K),$0.unbindTexture()};let fa=W.createFramebuffer(),_a=W.createFramebuffer();this.copyTextureToTexture=function(c,T,v=null,F=null,y=0,K=null){K===null&&(y!==0?(cH("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),K=y,y=0):K=0);let i0,h0,r0,X0,E0,G0,L0,K0,x3,o3=c.isCompressedTexture?c.mipmaps[K]:c.image;if(v!==null)i0=v.max.x-v.min.x,h0=v.max.y-v.min.y,r0=v.isBox3?v.max.z-v.min.z:1,X0=v.min.x,E0=v.min.y,G0=v.isBox3?v.min.z:0;else{let wU=Math.pow(2,-y);i0=Math.floor(o3.width*wU),h0=Math.floor(o3.height*wU),c.isDataArrayTexture?r0=o3.depth:c.isData3DTexture?r0=Math.floor(o3.depth*wU):r0=1,X0=0,E0=0,G0=0}F!==null?(L0=F.x,K0=F.y,x3=F.z):(L0=0,K0=0,x3=0);let U3=_0.convert(T.format),d0=_0.convert(T.type),w3;T.isData3DTexture?(v0.setTexture3D(T,0),w3=W.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(v0.setTexture2DArray(T,0),w3=W.TEXTURE_2D_ARRAY):(v0.setTexture2D(T,0),w3=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,T.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,T.unpackAlignment);let j0=W.getParameter(W.UNPACK_ROW_LENGTH),HU=W.getParameter(W.UNPACK_IMAGE_HEIGHT),eH=W.getParameter(W.UNPACK_SKIP_PIXELS),tU=W.getParameter(W.UNPACK_SKIP_ROWS),KH=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,o3.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,o3.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,X0),W.pixelStorei(W.UNPACK_SKIP_ROWS,E0),W.pixelStorei(W.UNPACK_SKIP_IMAGES,G0);let B3=c.isDataArrayTexture||c.isData3DTexture,rU=T.isDataArrayTexture||T.isData3DTexture;if(c.isDepthTexture){let wU=g0.get(c),M3=g0.get(T),N3=g0.get(wU.__renderTarget),k1=g0.get(M3.__renderTarget);$0.bindFramebuffer(W.READ_FRAMEBUFFER,N3.__webglFramebuffer),$0.bindFramebuffer(W.DRAW_FRAMEBUFFER,k1.__webglFramebuffer);for(let Xe=0;Xe<r0;Xe++)B3&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,g0.get(c).__webglTexture,y,G0+Xe),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,g0.get(T).__webglTexture,K,x3+Xe)),W.blitFramebuffer(X0,E0,i0,h0,L0,K0,i0,h0,W.DEPTH_BUFFER_BIT,W.NEAREST);$0.bindFramebuffer(W.READ_FRAMEBUFFER,null),$0.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(y!==0||c.isRenderTargetTexture||g0.has(c)){let wU=g0.get(c),M3=g0.get(T);$0.bindFramebuffer(W.READ_FRAMEBUFFER,fa),$0.bindFramebuffer(W.DRAW_FRAMEBUFFER,_a);for(let N3=0;N3<r0;N3++)B3?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,wU.__webglTexture,y,G0+N3):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,wU.__webglTexture,y),rU?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,M3.__webglTexture,K,x3+N3):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,M3.__webglTexture,K),y!==0?W.blitFramebuffer(X0,E0,i0,h0,L0,K0,i0,h0,W.COLOR_BUFFER_BIT,W.NEAREST):rU?W.copyTexSubImage3D(w3,K,L0,K0,x3+N3,X0,E0,i0,h0):W.copyTexSubImage2D(w3,K,L0,K0,X0,E0,i0,h0);$0.bindFramebuffer(W.READ_FRAMEBUFFER,null),$0.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else rU?c.isDataTexture||c.isData3DTexture?W.texSubImage3D(w3,K,L0,K0,x3,i0,h0,r0,U3,d0,o3.data):T.isCompressedArrayTexture?W.compressedTexSubImage3D(w3,K,L0,K0,x3,i0,h0,r0,U3,o3.data):W.texSubImage3D(w3,K,L0,K0,x3,i0,h0,r0,U3,d0,o3):c.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,K,L0,K0,i0,h0,U3,d0,o3.data):c.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,K,L0,K0,o3.width,o3.height,U3,o3.data):W.texSubImage2D(W.TEXTURE_2D,K,L0,K0,i0,h0,U3,d0,o3);W.pixelStorei(W.UNPACK_ROW_LENGTH,j0),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,HU),W.pixelStorei(W.UNPACK_SKIP_PIXELS,eH),W.pixelStorei(W.UNPACK_SKIP_ROWS,tU),W.pixelStorei(W.UNPACK_SKIP_IMAGES,KH),K===0&&T.generateMipmaps&&W.generateMipmap(w3),$0.unbindTexture()},this.initRenderTarget=function(c){g0.get(c).__webglFramebuffer===void 0&&v0.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?v0.setTextureCube(c,0):c.isData3DTexture?v0.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?v0.setTexture2DArray(c,0):v0.setTexture2D(c,0),$0.unbindTexture()},this.resetState=function(){O=0,m=0,S=null,$0.reset(),n0.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return DU}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(U){this._outputColorSpace=U;let e=this.getContext();e.drawingBufferColorSpace=I0._getDrawingBufferColorSpace(U),e.unpackColorSpace=I0._getUnpackColorSpace()}}});function co(t,U){if(U===Z7)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(U===RH||U===Ct){let e=t.getIndex();if(e===null){let n=[],i=t.getAttribute("position");if(i!==void 0){for(let a=0;a<i.count;a++)n.push(a);t.setIndex(n),e=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let H=e.count-2,p=[];if(U===RH)for(let n=1;n<=H;n++)p.push(e.getX(0)),p.push(e.getX(n)),p.push(e.getX(n+1));else for(let n=0;n<H;n++)n%2===0?(p.push(e.getX(n)),p.push(e.getX(n+1)),p.push(e.getX(n+2))):(p.push(e.getX(n+2)),p.push(e.getX(n+1)),p.push(e.getX(n)));p.length/3!==H&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let o=t.clone();return o.setIndex(p),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",U),t}var Di=L3(()=>{jH()});function Yh(){let t={};return{get:function(U){return t[U]},add:function(U,e){t[U]=e},remove:function(U){delete t[U]},removeAll:function(){t={}}}}function qh(t){return t.DefaultMaterial===void 0&&(t.DefaultMaterial=new KU({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:uU})),t.DefaultMaterial}function Ke(t,U,e){for(let H in e.extensions)t[H]===void 0&&(U.userData.gltfExtensions=U.userData.gltfExtensions||{},U.userData.gltfExtensions[H]=e.extensions[H])}function MU(t,U){U.extras!==void 0&&(typeof U.extras=="object"?Object.assign(t.userData,U.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+U.extras))}function Ux(t,U,e){let H=!1,p=!1,o=!1;for(let s=0,w=U.length;s<w;s++){let r=U[s];if(r.POSITION!==void 0&&(H=!0),r.NORMAL!==void 0&&(p=!0),r.COLOR_0!==void 0&&(o=!0),H&&p&&o)break}if(!H&&!p&&!o)return Promise.resolve(t);let n=[],i=[],a=[];for(let s=0,w=U.length;s<w;s++){let r=U[s];if(H){let B=r.POSITION!==void 0?e.getDependency("accessor",r.POSITION):t.attributes.position;n.push(B)}if(p){let B=r.NORMAL!==void 0?e.getDependency("accessor",r.NORMAL):t.attributes.normal;i.push(B)}if(o){let B=r.COLOR_0!==void 0?e.getDependency("accessor",r.COLOR_0):t.attributes.color;a.push(B)}}return Promise.all([Promise.all(n),Promise.all(i),Promise.all(a)]).then(function(s){let w=s[0],r=s[1],B=s[2];return H&&(t.morphAttributes.position=w),p&&(t.morphAttributes.normal=r),o&&(t.morphAttributes.color=B),t.morphTargetsRelative=!0,t})}function ex(t,U){if(t.updateMorphTargets(),U.weights!==void 0)for(let e=0,H=U.weights.length;e<H;e++)t.morphTargetInfluences[e]=U.weights[e];if(U.extras&&Array.isArray(U.extras.targetNames)){let e=U.extras.targetNames;if(t.morphTargetInfluences.length===e.length){t.morphTargetDictionary={};for(let H=0,p=e.length;H<p;H++)t.morphTargetDictionary[e[H]]=H}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Hx(t){let U,e=t.extensions&&t.extensions[M0.KHR_DRACO_MESH_COMPRESSION];if(e?U="draco:"+e.bufferView+":"+e.indices+":"+Go(e.attributes):U=t.indices+":"+Go(t.attributes)+":"+t.mode,t.targets!==void 0)for(let H=0,p=t.targets.length;H<p;H++)U+=":"+Go(t.targets[H]);return U}function Go(t){let U="",e=Object.keys(t).sort();for(let H=0,p=e.length;H<p;H++)U+=e[H]+":"+t[e[H]]+";";return U}function ko(t){switch(t){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tx(t){return t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?"image/jpeg":t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?"image/webp":t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function ox(t,U,e){let H=U.attributes,p=new nU;if(H.POSITION!==void 0){let i=e.json.accessors[H.POSITION],a=i.min,s=i.max;if(a!==void 0&&s!==void 0){if(p.set(new E(a[0],a[1],a[2]),new E(s[0],s[1],s[2])),i.normalized){let w=ko(zH[i.componentType]);p.min.multiplyScalar(w),p.max.multiplyScalar(w)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=U.targets;if(o!==void 0){let i=new E,a=new E;for(let s=0,w=o.length;s<w;s++){let r=o[s];if(r.POSITION!==void 0){let B=e.json.accessors[r.POSITION],x=B.min,g=B.max;if(x!==void 0&&g!==void 0){if(a.setX(Math.max(Math.abs(x[0]),Math.abs(g[0]))),a.setY(Math.max(Math.abs(x[1]),Math.abs(g[1]))),a.setZ(Math.max(Math.abs(x[2]),Math.abs(g[2]))),B.normalized){let P=ko(zH[B.componentType]);a.multiplyScalar(P)}i.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}p.expandByVector(i)}t.boundingBox=p;let n=new Z3;p.getCenter(n.center),n.radius=p.min.distanceTo(p.max)/2,t.boundingSphere=n}function di(t,U,e){let H=U.attributes,p=[];function o(n,i){return e.getDependency("accessor",n).then(function(a){t.setAttribute(i,a)})}for(let n in H){let i=Zo[n]||n.toLowerCase();i in t.attributes||p.push(o(H[n],i))}if(U.indices!==void 0&&!t.index){let n=e.getDependency("accessor",U.indices).then(function(i){t.setIndex(i)});p.push(n)}return I0.workingColorSpace!==T3&&"COLOR_0"in H&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${I0.workingColorSpace}" not supported.`),MU(t,U),ox(t,U,e),Promise.all(p).then(function(){return U.targets!==void 0?Ux(t,U.targets,e):t})}var Q1,M0,uo,Xo,Oo,Wo,mo,Eo,Ao,bo,To,yo,So,Qo,vo,Fo,Ro,Co,Mo,Lo,Xi,It,li,Io,Vo,jo,zo,v1,Jh,No,$U,zH,Gi,ui,Do,Zo,De,Kh,lo,px,Yo,Oi=L3(()=>{jH();Di();Q1=class extends FU{constructor(U){super(U),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Wo(e)}),this.register(function(e){return new mo(e)}),this.register(function(e){return new Fo(e)}),this.register(function(e){return new Ro(e)}),this.register(function(e){return new Co(e)}),this.register(function(e){return new Ao(e)}),this.register(function(e){return new bo(e)}),this.register(function(e){return new To(e)}),this.register(function(e){return new yo(e)}),this.register(function(e){return new Oo(e)}),this.register(function(e){return new So(e)}),this.register(function(e){return new Eo(e)}),this.register(function(e){return new vo(e)}),this.register(function(e){return new Qo(e)}),this.register(function(e){return new uo(e)}),this.register(function(e){return new Mo(e)}),this.register(function(e){return new Lo(e)})}load(U,e,H,p){let o=this,n;if(this.resourcePath!=="")n=this.resourcePath;else if(this.path!==""){let s=He.extractUrlBase(U);n=He.resolveURL(s,this.path)}else n=He.extractUrlBase(U);this.manager.itemStart(U);let i=function(s){p?p(s):console.error(s),o.manager.itemError(U),o.manager.itemEnd(U)},a=new TH(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(U,function(s){try{o.parse(s,n,function(w){e(w),o.manager.itemEnd(U)},i)}catch(w){i(w)}},H,i)}setDRACOLoader(U){return this.dracoLoader=U,this}setKTX2Loader(U){return this.ktx2Loader=U,this}setMeshoptDecoder(U){return this.meshoptDecoder=U,this}register(U){return this.pluginCallbacks.indexOf(U)===-1&&this.pluginCallbacks.push(U),this}unregister(U){return this.pluginCallbacks.indexOf(U)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(U),1),this}parse(U,e,H,p){let o,n={},i={},a=new TextDecoder;if(typeof U=="string")o=JSON.parse(U);else if(U instanceof ArrayBuffer)if(a.decode(new Uint8Array(U,0,4))===Xi){try{n[M0.KHR_BINARY_GLTF]=new Io(U)}catch(r){p&&p(r);return}o=JSON.parse(n[M0.KHR_BINARY_GLTF].content)}else o=JSON.parse(a.decode(U));else o=U;if(o.asset===void 0||o.asset.version[0]<2){p&&p(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let s=new Yo(o,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});s.fileLoader.setRequestHeader(this.requestHeader);for(let w=0;w<this.pluginCallbacks.length;w++){let r=this.pluginCallbacks[w](s);r.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),i[r.name]=r,n[r.name]=!0}if(o.extensionsUsed)for(let w=0;w<o.extensionsUsed.length;++w){let r=o.extensionsUsed[w],B=o.extensionsRequired||[];switch(r){case M0.KHR_MATERIALS_UNLIT:n[r]=new Xo;break;case M0.KHR_DRACO_MESH_COMPRESSION:n[r]=new Vo(o,this.dracoLoader);break;case M0.KHR_TEXTURE_TRANSFORM:n[r]=new jo;break;case M0.KHR_MESH_QUANTIZATION:n[r]=new zo;break;default:B.indexOf(r)>=0&&i[r]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+r+'".')}}s.setExtensions(n),s.setPlugins(i),s.parse(H,p)}parseAsync(U,e){let H=this;return new Promise(function(p,o){H.parse(U,e,p,o)})}};M0={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},uo=class{constructor(U){this.parser=U,this.name=M0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let U=this.parser,e=this.parser.json.nodes||[];for(let H=0,p=e.length;H<p;H++){let o=e[H];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&U._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(U){let e=this.parser,H="light:"+U,p=e.cache.get(H);if(p)return p;let o=e.json,a=((o.extensions&&o.extensions[this.name]||{}).lights||[])[U],s,w=new u0(16777215);a.color!==void 0&&w.setRGB(a.color[0],a.color[1],a.color[2],T3);let r=a.range!==void 0?a.range:0;switch(a.type){case"directional":s=new Ie(w),s.target.position.set(0,0,-1),s.add(s.target);break;case"point":s=new Me(w),s.distance=r;break;case"spot":s=new bt(w),s.distance=r,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,s.angle=a.spot.outerConeAngle,s.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,s.target.position.set(0,0,-1),s.add(s.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return s.position.set(0,0,0),MU(s,a),a.intensity!==void 0&&(s.intensity=a.intensity),s.name=e.createUniqueName(a.name||"light_"+U),p=Promise.resolve(s),e.cache.add(H,p),p}getDependency(U,e){if(U==="light")return this._loadLight(e)}createNodeAttachment(U){let e=this,H=this.parser,o=H.json.nodes[U],i=(o.extensions&&o.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(a){return H._getNodeRef(e.cache,i,a)})}},Xo=class{constructor(){this.name=M0.KHR_MATERIALS_UNLIT}getMaterialType(){return iU}extendParams(U,e,H){let p=[];U.color=new u0(1,1,1),U.opacity=1;let o=e.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let n=o.baseColorFactor;U.color.setRGB(n[0],n[1],n[2],T3),U.opacity=n[3]}o.baseColorTexture!==void 0&&p.push(H.assignTexture(U,"map",o.baseColorTexture,g3))}return Promise.all(p)}},Oo=class{constructor(U){this.parser=U,this.name=M0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(U,e){let p=this.parser.json.materials[U];if(!p.extensions||!p.extensions[this.name])return Promise.resolve();let o=p.extensions[this.name].emissiveStrength;return o!==void 0&&(e.emissiveIntensity=o),Promise.resolve()}},Wo=class{constructor(U){this.parser=U,this.name=M0.KHR_MATERIALS_CLEARCOAT}getMaterialType(U){let H=this.parser.json.materials[U];return!H.extensions||!H.extensions[this.name]?null:J3}extendMaterialParams(U,e){let H=this.parser,p=H.json.materials[U];if(!p.extensions||!p.extensions[this.name])return Promise.resolve();let o=[],n=p.extensions[this.name];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&o.push(H.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&o.push(H.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(o.push(H.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let i=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new O0(i,i)}return Promise.all(o)}},mo=class{constructor(U){this.parser=U,this.name=M0.KHR_MATERIALS_DISPERSION}getMaterialType(U){let H=this.parser.json.materials[U];return!H.extensions||!H.extensions[this.name]?null:J3}extendMaterialParams(U,e){let p=this.parser.json.materials[U];if(!p.extensions||!p.extensions[this.name])return Promise.resolve();let o=p.extensions[this.name];return e.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}},Eo=class{constructor(U){this.parser=U,this.name=M0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(U){let H=this.parser.json.materials[U];return!H.extensions||!H.extensions[this.name]?null:J3}extendMaterialParams(U,e){let H=this.parser,p=H.json.materials[U];if(!p.extensions||!p.extensions[this.name])return Promise.resolve();let o=[],n=p.extensions[this.name];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&o.push(H.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&o.push(H.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(o)}},Ao=class{constructor(U){this.parser=U,this.name=M0.KHR_MATERIALS_SHEEN}getMaterialType(U){let H=this.parser.json.materials[U];return!H.extensions||!H.extensions[this.name]?null:J3}extendMaterialParams(U,e){let H=this.parser,p=H.json.materials[U];if(!p.extensions||!p.extensions[this.name])return Promise.resolve();let o=[];e.sheenColor=new u0(0,0,0),e.sheenRoughness=0,e.sheen=1;let n=p.extensions[this.name];if(n.sheenColorFactor!==void 0){let i=n.sheenColorFactor;e.sheenColor.setRGB(i[0],i[1],i[2],T3)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&o.push(H.assignTexture(e,"sheenColorMap",n.sheenColorTexture,g3)),n.sheenRoughnessTexture!==void 0&&o.push(H.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(o)}},bo=class{constructor(U){this.parser=U,this.name=M0.KHR_MATERIALS_TRANSMISSION}getMaterialType(U){let H=this.parser.json.materials[U];return!H.extensions||!H.extensions[this.name]?null:J3}extendMaterialParams(U,e){let H=this.parser,p=H.json.materials[U];if(!p.extensions||!p.extensions[this.name])return Promise.resolve();let o=[],n=p.extensions[this.name];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&o.push(H.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(o)}},To=class{constructor(U){this.parser=U,this.name=M0.KHR_MATERIALS_VOLUME}getMaterialType(U){let H=this.parser.json.materials[U];return!H.extensions||!H.extensions[this.name]?null:J3}extendMaterialParams(U,e){let H=this.parser,p=H.json.materials[U];if(!p.extensions||!p.extensions[this.name])return Promise.resolve();let o=[],n=p.extensions[this.name];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&o.push(H.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return e.attenuationColor=new u0().setRGB(i[0],i[1],i[2],T3),Promise.all(o)}},yo=class{constructor(U){this.parser=U,this.name=M0.KHR_MATERIALS_IOR}getMaterialType(U){let H=this.parser.json.materials[U];return!H.extensions||!H.extensions[this.name]?null:J3}extendMaterialParams(U,e){let p=this.parser.json.materials[U];if(!p.extensions||!p.extensions[this.name])return Promise.resolve();let o=p.extensions[this.name];return e.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}},So=class{constructor(U){this.parser=U,this.name=M0.KHR_MATERIALS_SPECULAR}getMaterialType(U){let H=this.parser.json.materials[U];return!H.extensions||!H.extensions[this.name]?null:J3}extendMaterialParams(U,e){let H=this.parser,p=H.json.materials[U];if(!p.extensions||!p.extensions[this.name])return Promise.resolve();let o=[],n=p.extensions[this.name];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&o.push(H.assignTexture(e,"specularIntensityMap",n.specularTexture));let i=n.specularColorFactor||[1,1,1];return e.specularColor=new u0().setRGB(i[0],i[1],i[2],T3),n.specularColorTexture!==void 0&&o.push(H.assignTexture(e,"specularColorMap",n.specularColorTexture,g3)),Promise.all(o)}},Qo=class{constructor(U){this.parser=U,this.name=M0.EXT_MATERIALS_BUMP}getMaterialType(U){let H=this.parser.json.materials[U];return!H.extensions||!H.extensions[this.name]?null:J3}extendMaterialParams(U,e){let H=this.parser,p=H.json.materials[U];if(!p.extensions||!p.extensions[this.name])return Promise.resolve();let o=[],n=p.extensions[this.name];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&o.push(H.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(o)}},vo=class{constructor(U){this.parser=U,this.name=M0.KHR_MATERIALS_ANISOTROPY}getMaterialType(U){let H=this.parser.json.materials[U];return!H.extensions||!H.extensions[this.name]?null:J3}extendMaterialParams(U,e){let H=this.parser,p=H.json.materials[U];if(!p.extensions||!p.extensions[this.name])return Promise.resolve();let o=[],n=p.extensions[this.name];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&o.push(H.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(o)}},Fo=class{constructor(U){this.parser=U,this.name=M0.KHR_TEXTURE_BASISU}loadTexture(U){let e=this.parser,H=e.json,p=H.textures[U];if(!p.extensions||!p.extensions[this.name])return null;let o=p.extensions[this.name],n=e.options.ktx2Loader;if(!n){if(H.extensionsRequired&&H.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(U,o.source,n)}},Ro=class{constructor(U){this.parser=U,this.name=M0.EXT_TEXTURE_WEBP}loadTexture(U){let e=this.name,H=this.parser,p=H.json,o=p.textures[U];if(!o.extensions||!o.extensions[e])return null;let n=o.extensions[e],i=p.images[n.source],a=H.textureLoader;if(i.uri){let s=H.options.manager.getHandler(i.uri);s!==null&&(a=s)}return H.loadTextureImage(U,n.source,a)}},Co=class{constructor(U){this.parser=U,this.name=M0.EXT_TEXTURE_AVIF}loadTexture(U){let e=this.name,H=this.parser,p=H.json,o=p.textures[U];if(!o.extensions||!o.extensions[e])return null;let n=o.extensions[e],i=p.images[n.source],a=H.textureLoader;if(i.uri){let s=H.options.manager.getHandler(i.uri);s!==null&&(a=s)}return H.loadTextureImage(U,n.source,a)}},Mo=class{constructor(U){this.name=M0.EXT_MESHOPT_COMPRESSION,this.parser=U}loadBufferView(U){let e=this.parser.json,H=e.bufferViews[U];if(H.extensions&&H.extensions[this.name]){let p=H.extensions[this.name],o=this.parser.getDependency("buffer",p.buffer),n=this.parser.options.meshoptDecoder;if(!n||!n.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(i){let a=p.byteOffset||0,s=p.byteLength||0,w=p.count,r=p.byteStride,B=new Uint8Array(i,a,s);return n.decodeGltfBufferAsync?n.decodeGltfBufferAsync(w,r,B,p.mode,p.filter).then(function(x){return x.buffer}):n.ready.then(function(){let x=new ArrayBuffer(w*r);return n.decodeGltfBuffer(new Uint8Array(x),w,r,B,p.mode,p.filter),x})})}else return null}},Lo=class{constructor(U){this.name=M0.EXT_MESH_GPU_INSTANCING,this.parser=U}createNodeMesh(U){let e=this.parser.json,H=e.nodes[U];if(!H.extensions||!H.extensions[this.name]||H.mesh===void 0)return null;let p=e.meshes[H.mesh];for(let s of p.primitives)if(s.mode!==$U.TRIANGLES&&s.mode!==$U.TRIANGLE_STRIP&&s.mode!==$U.TRIANGLE_FAN&&s.mode!==void 0)return null;let n=H.extensions[this.name].attributes,i=[],a={};for(let s in n)i.push(this.parser.getDependency("accessor",n[s]).then(w=>(a[s]=w,a[s])));return i.length<1?null:(i.push(this.parser.createNodeMesh(U)),Promise.all(i).then(s=>{let w=s.pop(),r=w.isGroup?w.children:[w],B=s[0].count,x=[];for(let g of r){let P=new Q0,$=new E,h=new V3,D=new E(1,1,1),l=new ct(g.geometry,g.material,B);for(let _=0;_<B;_++)a.TRANSLATION&&$.fromBufferAttribute(a.TRANSLATION,_),a.ROTATION&&h.fromBufferAttribute(a.ROTATION,_),a.SCALE&&D.fromBufferAttribute(a.SCALE,_),l.setMatrixAt(_,P.compose($,h,D));for(let _ in a)if(_==="_COLOR_0"){let X=a[_];l.instanceColor=new $e(X.array,X.itemSize,X.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,a[_]);r3.prototype.copy.call(l,g),this.parser.assignFinalMaterial(l),x.push(l)}return w.isGroup?(w.clear(),w.add(...x),w):x[0]}))}},Xi="glTF",It=12,li={JSON:1313821514,BIN:5130562},Io=class{constructor(U){this.name=M0.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(U,0,It),H=new TextDecoder;if(this.header={magic:H.decode(new Uint8Array(U.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Xi)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let p=this.header.length-It,o=new DataView(U,It),n=0;for(;n<p;){let i=o.getUint32(n,!0);n+=4;let a=o.getUint32(n,!0);if(n+=4,a===li.JSON){let s=new Uint8Array(U,It+n,i);this.content=H.decode(s)}else if(a===li.BIN){let s=It+n;this.body=U.slice(s,s+i)}n+=i}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vo=class{constructor(U,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=M0.KHR_DRACO_MESH_COMPRESSION,this.json=U,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(U,e){let H=this.json,p=this.dracoLoader,o=U.extensions[this.name].bufferView,n=U.extensions[this.name].attributes,i={},a={},s={};for(let w in n){let r=Zo[w]||w.toLowerCase();i[r]=n[w]}for(let w in U.attributes){let r=Zo[w]||w.toLowerCase();if(n[w]!==void 0){let B=H.accessors[U.attributes[w]],x=zH[B.componentType];s[r]=x.name,a[r]=B.normalized===!0}}return e.getDependency("bufferView",o).then(function(w){return new Promise(function(r,B){p.decodeDracoFile(w,function(x){for(let g in x.attributes){let P=x.attributes[g],$=a[g];$!==void 0&&(P.normalized=$)}r(x)},i,s,T3,B)})})}},jo=class{constructor(){this.name=M0.KHR_TEXTURE_TRANSFORM}extendTexture(U,e){return(e.texCoord===void 0||e.texCoord===U.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(U=U.clone(),e.texCoord!==void 0&&(U.channel=e.texCoord),e.offset!==void 0&&U.offset.fromArray(e.offset),e.rotation!==void 0&&(U.rotation=e.rotation),e.scale!==void 0&&U.repeat.fromArray(e.scale),U.needsUpdate=!0),U}},zo=class{constructor(){this.name=M0.KHR_MESH_QUANTIZATION}},v1=class extends qU{constructor(U,e,H,p){super(U,e,H,p)}copySampleValue_(U){let e=this.resultBuffer,H=this.sampleValues,p=this.valueSize,o=U*p*3+p;for(let n=0;n!==p;n++)e[n]=H[o+n];return e}interpolate_(U,e,H,p){let o=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=i*2,s=i*3,w=p-e,r=(H-e)/w,B=r*r,x=B*r,g=U*s,P=g-s,$=-2*x+3*B,h=x-B,D=1-$,l=h-B+r;for(let _=0;_!==i;_++){let X=n[P+_+i],O=n[P+_+a]*w,m=n[g+_+i],S=n[g+_]*w;o[_]=D*X+l*O+$*m+h*S}return o}},Jh=new V3,No=class extends v1{interpolate_(U,e,H,p){let o=super.interpolate_(U,e,H,p);return Jh.fromArray(o).normalize().toArray(o),o}},$U={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zH={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gi={9728:A3,9729:b3,9984:Np,9985:SH,9986:ze,9987:aU},ui={33071:EU,33648:PH,10497:bU},Do={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},De={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Kh={CUBICSPLINE:void 0,LINEAR:Se,STEP:ye},lo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};px=new Q0,Yo=class{constructor(U={},e={}){this.json=U,this.extensions={},this.plugins={},this.options=e,this.cache=new Yh,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let H=!1,p=-1,o=!1,n=-1;if(typeof navigator<"u"){let i=navigator.userAgent;H=/^((?!chrome|android).)*safari/i.test(i)===!0;let a=i.match(/Version\/(\d+)/);p=H&&a?parseInt(a[1],10):-1,o=i.indexOf("Firefox")>-1,n=o?i.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||H&&p<17||o&&n<98?this.textureLoader=new Re(this.options.manager):this.textureLoader=new Tt(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new TH(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(U){this.extensions=U}setPlugins(U){this.plugins=U}parse(U,e){let H=this,p=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(n){return n._markDefs&&n._markDefs()}),Promise.all(this._invokeAll(function(n){return n.beforeRoot&&n.beforeRoot()})).then(function(){return Promise.all([H.getDependencies("scene"),H.getDependencies("animation"),H.getDependencies("camera")])}).then(function(n){let i={scene:n[0][p.scene||0],scenes:n[0],animations:n[1],cameras:n[2],asset:p.asset,parser:H,userData:{}};return Ke(o,i,p),MU(i,p),Promise.all(H._invokeAll(function(a){return a.afterRoot&&a.afterRoot(i)})).then(function(){for(let a of i.scenes)a.updateMatrixWorld();U(i)})}).catch(e)}_markDefs(){let U=this.json.nodes||[],e=this.json.skins||[],H=this.json.meshes||[];for(let p=0,o=e.length;p<o;p++){let n=e[p].joints;for(let i=0,a=n.length;i<a;i++)U[n[i]].isBone=!0}for(let p=0,o=U.length;p<o;p++){let n=U[p];n.mesh!==void 0&&(this._addNodeRef(this.meshCache,n.mesh),n.skin!==void 0&&(H[n.mesh].isSkinnedMesh=!0)),n.camera!==void 0&&this._addNodeRef(this.cameraCache,n.camera)}}_addNodeRef(U,e){e!==void 0&&(U.refs[e]===void 0&&(U.refs[e]=U.uses[e]=0),U.refs[e]++)}_getNodeRef(U,e,H){if(U.refs[e]<=1)return H;let p=H.clone(),o=(n,i)=>{let a=this.associations.get(n);a!=null&&this.associations.set(i,a);for(let[s,w]of n.children.entries())o(w,i.children[s])};return o(H,p),p.name+="_instance_"+U.uses[e]++,p}_invokeOne(U){let e=Object.values(this.plugins);e.push(this);for(let H=0;H<e.length;H++){let p=U(e[H]);if(p)return p}return null}_invokeAll(U){let e=Object.values(this.plugins);e.unshift(this);let H=[];for(let p=0;p<e.length;p++){let o=U(e[p]);o&&H.push(o)}return H}getDependency(U,e){let H=U+":"+e,p=this.cache.get(H);if(!p){switch(U){case"scene":p=this.loadScene(e);break;case"node":p=this._invokeOne(function(o){return o.loadNode&&o.loadNode(e)});break;case"mesh":p=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(e)});break;case"accessor":p=this.loadAccessor(e);break;case"bufferView":p=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(e)});break;case"buffer":p=this.loadBuffer(e);break;case"material":p=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(e)});break;case"texture":p=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(e)});break;case"skin":p=this.loadSkin(e);break;case"animation":p=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(e)});break;case"camera":p=this.loadCamera(e);break;default:if(p=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(U,e)}),!p)throw new Error("Unknown type: "+U);break}this.cache.add(H,p)}return p}getDependencies(U){let e=this.cache.get(U);if(!e){let H=this,p=this.json[U+(U==="mesh"?"es":"s")]||[];e=Promise.all(p.map(function(o,n){return H.getDependency(U,n)})),this.cache.add(U,e)}return e}loadBuffer(U){let e=this.json.buffers[U],H=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&U===0)return Promise.resolve(this.extensions[M0.KHR_BINARY_GLTF].body);let p=this.options;return new Promise(function(o,n){H.load(He.resolveURL(e.uri,p.path),o,void 0,function(){n(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(U){let e=this.json.bufferViews[U];return this.getDependency("buffer",e.buffer).then(function(H){let p=e.byteLength||0,o=e.byteOffset||0;return H.slice(o,o+p)})}loadAccessor(U){let e=this,H=this.json,p=this.json.accessors[U];if(p.bufferView===void 0&&p.sparse===void 0){let n=Do[p.type],i=zH[p.componentType],a=p.normalized===!0,s=new i(p.count*n);return Promise.resolve(new c3(s,n,a))}let o=[];return p.bufferView!==void 0?o.push(this.getDependency("bufferView",p.bufferView)):o.push(null),p.sparse!==void 0&&(o.push(this.getDependency("bufferView",p.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",p.sparse.values.bufferView))),Promise.all(o).then(function(n){let i=n[0],a=Do[p.type],s=zH[p.componentType],w=s.BYTES_PER_ELEMENT,r=w*a,B=p.byteOffset||0,x=p.bufferView!==void 0?H.bufferViews[p.bufferView].byteStride:void 0,g=p.normalized===!0,P,$;if(x&&x!==r){let h=Math.floor(B/x),D="InterleavedBuffer:"+p.bufferView+":"+p.componentType+":"+h+":"+p.count,l=e.cache.get(D);l||(P=new s(i,h*x,p.count*x/w),l=new XH(P,x/w),e.cache.add(D,l)),$=new OH(l,a,B%x/w,g)}else i===null?P=new s(p.count*a):P=new s(i,B,p.count*a),$=new c3(P,a,g);if(p.sparse!==void 0){let h=Do.SCALAR,D=zH[p.sparse.indices.componentType],l=p.sparse.indices.byteOffset||0,_=p.sparse.values.byteOffset||0,X=new D(n[1],l,p.sparse.count*h),O=new s(n[2],_,p.sparse.count*a);i!==null&&($=new c3($.array.slice(),$.itemSize,$.normalized)),$.normalized=!1;for(let m=0,S=X.length;m<S;m++){let u=X[m];if($.setX(u,O[m*a]),a>=2&&$.setY(u,O[m*a+1]),a>=3&&$.setZ(u,O[m*a+2]),a>=4&&$.setW(u,O[m*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}$.normalized=g}return $})}loadTexture(U){let e=this.json,H=this.options,o=e.textures[U].source,n=e.images[o],i=this.textureLoader;if(n.uri){let a=H.manager.getHandler(n.uri);a!==null&&(i=a)}return this.loadTextureImage(U,o,i)}loadTextureImage(U,e,H){let p=this,o=this.json,n=o.textures[U],i=o.images[e],a=(i.uri||i.bufferView)+":"+n.sampler;if(this.textureCache[a])return this.textureCache[a];let s=this.loadImageSource(e,H).then(function(w){w.flipY=!1,w.name=n.name||i.name||"",w.name===""&&typeof i.uri=="string"&&i.uri.startsWith("data:image/")===!1&&(w.name=i.uri);let B=(o.samplers||{})[n.sampler]||{};return w.magFilter=Gi[B.magFilter]||b3,w.minFilter=Gi[B.minFilter]||aU,w.wrapS=ui[B.wrapS]||bU,w.wrapT=ui[B.wrapT]||bU,w.generateMipmaps=!w.isCompressedTexture&&w.minFilter!==A3&&w.minFilter!==b3,p.associations.set(w,{textures:U}),w}).catch(function(){return null});return this.textureCache[a]=s,s}loadImageSource(U,e){let H=this,p=this.json,o=this.options;if(this.sourceCache[U]!==void 0)return this.sourceCache[U].then(r=>r.clone());let n=p.images[U],i=self.URL||self.webkitURL,a=n.uri||"",s=!1;if(n.bufferView!==void 0)a=H.getDependency("bufferView",n.bufferView).then(function(r){s=!0;let B=new Blob([r],{type:n.mimeType});return a=i.createObjectURL(B),a});else if(n.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+U+" is missing URI and bufferView");let w=Promise.resolve(a).then(function(r){return new Promise(function(B,x){let g=B;e.isImageBitmapLoader===!0&&(g=function(P){let $=new l3(P);$.needsUpdate=!0,B($)}),e.load(He.resolveURL(r,o.path),g,void 0,x)})}).then(function(r){return s===!0&&i.revokeObjectURL(a),MU(r,n),r.userData.mimeType=n.mimeType||tx(n.uri),r}).catch(function(r){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),r});return this.sourceCache[U]=w,w}assignTexture(U,e,H,p){let o=this;return this.getDependency("texture",H.index).then(function(n){if(!n)return null;if(H.texCoord!==void 0&&H.texCoord>0&&(n=n.clone(),n.channel=H.texCoord),o.extensions[M0.KHR_TEXTURE_TRANSFORM]){let i=H.extensions!==void 0?H.extensions[M0.KHR_TEXTURE_TRANSFORM]:void 0;if(i){let a=o.associations.get(n);n=o.extensions[M0.KHR_TEXTURE_TRANSFORM].extendTexture(n,i),o.associations.set(n,a)}}return p!==void 0&&(n.colorSpace=p),U[e]=n,n})}assignFinalMaterial(U){let e=U.geometry,H=U.material,p=e.attributes.tangent===void 0,o=e.attributes.color!==void 0,n=e.attributes.normal===void 0;if(U.isPoints){let i="PointsMaterial:"+H.uuid,a=this.cache.get(i);a||(a=new AH,k3.prototype.copy.call(a,H),a.color.copy(H.color),a.map=H.map,a.sizeAttenuation=!1,this.cache.add(i,a)),H=a}else if(U.isLine){let i="LineBasicMaterial:"+H.uuid,a=this.cache.get(i);a||(a=new EH,k3.prototype.copy.call(a,H),a.color.copy(H.color),a.map=H.map,this.cache.add(i,a)),H=a}if(p||o||n){let i="ClonedMaterial:"+H.uuid+":";p&&(i+="derivative-tangents:"),o&&(i+="vertex-colors:"),n&&(i+="flat-shading:");let a=this.cache.get(i);a||(a=H.clone(),o&&(a.vertexColors=!0),n&&(a.flatShading=!0),p&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(i,a),this.associations.set(a,this.associations.get(H))),H=a}U.material=H}getMaterialType(){return KU}loadMaterial(U){let e=this,H=this.json,p=this.extensions,o=H.materials[U],n,i={},a=o.extensions||{},s=[];if(a[M0.KHR_MATERIALS_UNLIT]){let r=p[M0.KHR_MATERIALS_UNLIT];n=r.getMaterialType(),s.push(r.extendParams(i,o,e))}else{let r=o.pbrMetallicRoughness||{};if(i.color=new u0(1,1,1),i.opacity=1,Array.isArray(r.baseColorFactor)){let B=r.baseColorFactor;i.color.setRGB(B[0],B[1],B[2],T3),i.opacity=B[3]}r.baseColorTexture!==void 0&&s.push(e.assignTexture(i,"map",r.baseColorTexture,g3)),i.metalness=r.metallicFactor!==void 0?r.metallicFactor:1,i.roughness=r.roughnessFactor!==void 0?r.roughnessFactor:1,r.metallicRoughnessTexture!==void 0&&(s.push(e.assignTexture(i,"metalnessMap",r.metallicRoughnessTexture)),s.push(e.assignTexture(i,"roughnessMap",r.metallicRoughnessTexture))),n=this._invokeOne(function(B){return B.getMaterialType&&B.getMaterialType(U)}),s.push(Promise.all(this._invokeAll(function(B){return B.extendMaterialParams&&B.extendMaterialParams(U,i)})))}o.doubleSided===!0&&(i.side=z3);let w=o.alphaMode||lo.OPAQUE;if(w===lo.BLEND?(i.transparent=!0,i.depthWrite=!1):(i.transparent=!1,w===lo.MASK&&(i.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&n!==iU&&(s.push(e.assignTexture(i,"normalMap",o.normalTexture)),i.normalScale=new O0(1,1),o.normalTexture.scale!==void 0)){let r=o.normalTexture.scale;i.normalScale.set(r,r)}if(o.occlusionTexture!==void 0&&n!==iU&&(s.push(e.assignTexture(i,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(i.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&n!==iU){let r=o.emissiveFactor;i.emissive=new u0().setRGB(r[0],r[1],r[2],T3)}return o.emissiveTexture!==void 0&&n!==iU&&s.push(e.assignTexture(i,"emissiveMap",o.emissiveTexture,g3)),Promise.all(s).then(function(){let r=new n(i);return o.name&&(r.name=o.name),MU(r,o),e.associations.set(r,{materials:U}),o.extensions&&Ke(p,r,o),r})}createUniqueName(U){let e=e3.sanitizeNodeName(U||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(U){let e=this,H=this.extensions,p=this.primitiveCache;function o(i){return H[M0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(i,e).then(function(a){return di(a,i,e)})}let n=[];for(let i=0,a=U.length;i<a;i++){let s=U[i],w=Hx(s),r=p[w];if(r)n.push(r.promise);else{let B;s.extensions&&s.extensions[M0.KHR_DRACO_MESH_COMPRESSION]?B=o(s):B=di(new Y3,s,e),p[w]={primitive:s,promise:B},n.push(B)}}return Promise.all(n)}loadMesh(U){let e=this,H=this.json,p=this.extensions,o=H.meshes[U],n=o.primitives,i=[];for(let a=0,s=n.length;a<s;a++){let w=n[a].material===void 0?qh(this.cache):this.getDependency("material",n[a].material);i.push(w)}return i.push(e.loadGeometries(n)),Promise.all(i).then(function(a){let s=a.slice(0,a.length-1),w=a[a.length-1],r=[];for(let x=0,g=w.length;x<g;x++){let P=w[x],$=n[x],h,D=s[x];if($.mode===$U.TRIANGLES||$.mode===$U.TRIANGLE_STRIP||$.mode===$U.TRIANGLE_FAN||$.mode===void 0)h=o.isSkinnedMesh===!0?new ft(P,D):new h3(P,D),h.isSkinnedMesh===!0&&h.normalizeSkinWeights(),$.mode===$U.TRIANGLE_STRIP?h.geometry=co(h.geometry,Ct):$.mode===$U.TRIANGLE_FAN&&(h.geometry=co(h.geometry,RH));else if($.mode===$U.LINES)h=new Dt(P,D);else if($.mode===$U.LINE_STRIP)h=new Fe(P,D);else if($.mode===$U.LINE_LOOP)h=new lt(P,D);else if($.mode===$U.POINTS)h=new Gt(P,D);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+$.mode);Object.keys(h.geometry.morphAttributes).length>0&&ex(h,o),h.name=e.createUniqueName(o.name||"mesh_"+U),MU(h,o),$.extensions&&Ke(p,h,$),e.assignFinalMaterial(h),r.push(h)}for(let x=0,g=r.length;x<g;x++)e.associations.set(r[x],{meshes:U,primitives:x});if(r.length===1)return o.extensions&&Ke(p,r[0],o),r[0];let B=new lU;o.extensions&&Ke(p,B,o),e.associations.set(B,{meshes:U});for(let x=0,g=r.length;x<g;x++)B.add(r[x]);return B})}loadCamera(U){let e,H=this.json.cameras[U],p=H[H.type];if(!p){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return H.type==="perspective"?e=new _3(Mt.radToDeg(p.yfov),p.aspectRatio||1,p.znear||1,p.zfar||2e6):H.type==="orthographic"&&(e=new Le(-p.xmag,p.xmag,p.ymag,-p.ymag,p.znear,p.zfar)),H.name&&(e.name=this.createUniqueName(H.name)),MU(e,H),Promise.resolve(e)}loadSkin(U){let e=this.json.skins[U],H=[];for(let p=0,o=e.joints.length;p<o;p++)H.push(this._loadNodeShallow(e.joints[p]));return e.inverseBindMatrices!==void 0?H.push(this.getDependency("accessor",e.inverseBindMatrices)):H.push(null),Promise.all(H).then(function(p){let o=p.pop(),n=p,i=[],a=[];for(let s=0,w=n.length;s<w;s++){let r=n[s];if(r){i.push(r);let B=new Q0;o!==null&&B.fromArray(o.array,s*16),a.push(B)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[s])}return new _t(i,a)})}loadAnimation(U){let e=this.json,H=this,p=e.animations[U],o=p.name?p.name:"animation_"+U,n=[],i=[],a=[],s=[],w=[];for(let r=0,B=p.channels.length;r<B;r++){let x=p.channels[r],g=p.samplers[x.sampler],P=x.target,$=P.node,h=p.parameters!==void 0?p.parameters[g.input]:g.input,D=p.parameters!==void 0?p.parameters[g.output]:g.output;P.node!==void 0&&(n.push(this.getDependency("node",$)),i.push(this.getDependency("accessor",h)),a.push(this.getDependency("accessor",D)),s.push(g),w.push(P))}return Promise.all([Promise.all(n),Promise.all(i),Promise.all(a),Promise.all(s),Promise.all(w)]).then(function(r){let B=r[0],x=r[1],g=r[2],P=r[3],$=r[4],h=[];for(let l=0,_=B.length;l<_;l++){let X=B[l],O=x[l],m=g[l],S=P[l],u=$[l];if(X===void 0)continue;X.updateMatrix&&X.updateMatrix();let G=H._createAnimationTracks(X,O,m,S,u);if(G)for(let A=0;A<G.length;A++)h.push(G[A])}let D=new mt(o,void 0,h);return MU(D,p),D})}createNodeMesh(U){let e=this.json,H=this,p=e.nodes[U];return p.mesh===void 0?null:H.getDependency("mesh",p.mesh).then(function(o){let n=H._getNodeRef(H.meshCache,p.mesh,o);return p.weights!==void 0&&n.traverse(function(i){if(i.isMesh)for(let a=0,s=p.weights.length;a<s;a++)i.morphTargetInfluences[a]=p.weights[a]}),n})}loadNode(U){let e=this.json,H=this,p=e.nodes[U],o=H._loadNodeShallow(U),n=[],i=p.children||[];for(let s=0,w=i.length;s<w;s++)n.push(H.getDependency("node",i[s]));let a=p.skin===void 0?Promise.resolve(null):H.getDependency("skin",p.skin);return Promise.all([o,Promise.all(n),a]).then(function(s){let w=s[0],r=s[1],B=s[2];B!==null&&w.traverse(function(x){x.isSkinnedMesh&&x.bind(B,px)});for(let x=0,g=r.length;x<g;x++)w.add(r[x]);return w})}_loadNodeShallow(U){let e=this.json,H=this.extensions,p=this;if(this.nodeCache[U]!==void 0)return this.nodeCache[U];let o=e.nodes[U],n=o.name?p.createUniqueName(o.name):"",i=[],a=p._invokeOne(function(s){return s.createNodeMesh&&s.createNodeMesh(U)});return a&&i.push(a),o.camera!==void 0&&i.push(p.getDependency("camera",o.camera).then(function(s){return p._getNodeRef(p.cameraCache,o.camera,s)})),p._invokeAll(function(s){return s.createNodeAttachment&&s.createNodeAttachment(U)}).forEach(function(s){i.push(s)}),this.nodeCache[U]=Promise.all(i).then(function(s){let w;if(o.isBone===!0?w=new WH:s.length>1?w=new lU:s.length===1?w=s[0]:w=new r3,w!==s[0])for(let r=0,B=s.length;r<B;r++)w.add(s[r]);if(o.name&&(w.userData.name=o.name,w.name=n),MU(w,o),o.extensions&&Ke(H,w,o),o.matrix!==void 0){let r=new Q0;r.fromArray(o.matrix),w.applyMatrix4(r)}else o.translation!==void 0&&w.position.fromArray(o.translation),o.rotation!==void 0&&w.quaternion.fromArray(o.rotation),o.scale!==void 0&&w.scale.fromArray(o.scale);if(!p.associations.has(w))p.associations.set(w,{});else if(o.mesh!==void 0&&p.meshCache.refs[o.mesh]>1){let r=p.associations.get(w);p.associations.set(w,{...r})}return p.associations.get(w).nodes=U,w}),this.nodeCache[U]}loadScene(U){let e=this.extensions,H=this.json.scenes[U],p=this,o=new lU;H.name&&(o.name=p.createUniqueName(H.name)),MU(o,H),H.extensions&&Ke(e,o,H);let n=H.nodes||[],i=[];for(let a=0,s=n.length;a<s;a++)i.push(p.getDependency("node",n[a]));return Promise.all(i).then(function(a){for(let w=0,r=a.length;w<r;w++)o.add(a[w]);let s=w=>{let r=new Map;for(let[B,x]of p.associations)(B instanceof k3||B instanceof l3)&&r.set(B,x);return w.traverse(B=>{let x=p.associations.get(B);x!=null&&r.set(B,x)}),r};return p.associations=s(o),o})}_createAnimationTracks(U,e,H,p,o){let n=[],i=U.name?U.name:U.uuid,a=[];De[o.path]===De.weights?U.traverse(function(B){B.morphTargetInfluences&&a.push(B.name?B.name:B.uuid)}):a.push(i);let s;switch(De[o.path]){case De.weights:s=SU;break;case De.rotation:s=QU;break;case De.translation:case De.scale:s=vU;break;default:H.itemSize===1?s=SU:s=vU;break}let w=p.interpolation!==void 0?Kh[p.interpolation]:Se,r=this._getArrayFromAccessor(H);for(let B=0,x=a.length;B<x;B++){let g=new s(a[B]+"."+De[o.path],e.array,r,w);p.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),n.push(g)}return n}_getArrayFromAccessor(U){let e=U.array;if(U.normalized){let H=ko(e.constructor),p=new Float32Array(e.length);for(let o=0,n=e.length;o<n;o++)p[o]=e[o]*H;e=p}return e}_createCubicSplineTrackInterpolant(U){U.createInterpolant=function(H){let p=this instanceof QU?No:v1;return new p(this.times,this.values,this.getValueSize()/3,H)},U.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var Wi,mi=L3(()=>{Wi=(function(){var t="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",U="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),H=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var p=WebAssembly.validate(e)?i(U):i(t),o,n=WebAssembly.instantiate(p,{}).then(function(h){o=h.instance,o.exports.__wasm_call_ctors()});function i(h){for(var D=new Uint8Array(h.length),l=0;l<h.length;++l){var _=h.charCodeAt(l);D[l]=_>96?_-97:_>64?_-39:_+4}for(var X=0,l=0;l<h.length;++l)D[X++]=D[l]<60?H[D[l]]:(D[l]-60)*64+D[++l];return D.buffer.slice(0,X)}function a(h,D,l,_,X,O,m){var S=h.exports.sbrk,u=_+3&-4,G=S(u*X),A=S(O.length),R=new Uint8Array(h.exports.memory.buffer);R.set(O,A);var M=D(G,_,X,A,O.length);if(M==0&&m&&m(G,u,X),l.set(R.subarray(G,G+_*X)),S(G-S(0)),M!=0)throw new Error("Malformed buffer data: "+M)}var s={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},w={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},r=[],B=0;function x(h){var D={object:new Worker(h),pending:0,requests:{}};return D.object.onmessage=function(l){var _=l.data;D.pending-=_.count,D.requests[_.id][_.action](_.value),delete D.requests[_.id]},D}function g(h){for(var D="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(p)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+$.name+";"+a.toString()+$.toString(),l=new Blob([D],{type:"text/javascript"}),_=URL.createObjectURL(l),X=r.length;X<h;++X)r[X]=x(_);for(var X=h;X<r.length;++X)r[X].object.postMessage({});r.length=h,URL.revokeObjectURL(_)}function P(h,D,l,_,X){for(var O=r[0],m=1;m<r.length;++m)r[m].pending<O.pending&&(O=r[m]);return new Promise(function(S,u){var G=new Uint8Array(l),A=++B;O.pending+=h,O.requests[A]={resolve:S,reject:u},O.object.postMessage({id:A,count:h,size:D,source:G,mode:_,filter:X},[G.buffer])})}function $(h){var D=h.data;if(!D.id)return self.close();self.ready.then(function(l){try{var _=new Uint8Array(D.count*D.size);a(l,l.exports[D.mode],_,D.count,D.size,D.source,l.exports[D.filter]),self.postMessage({id:D.id,count:D.count,action:"resolve",value:_},[_.buffer])}catch(X){self.postMessage({id:D.id,count:D.count,action:"reject",value:X})}})}return{ready:n,supported:!0,useWorkers:function(h){g(h)},decodeVertexBuffer:function(h,D,l,_,X){a(o,o.exports.meshopt_decodeVertexBuffer,h,D,l,_,o.exports[s[X]])},decodeIndexBuffer:function(h,D,l,_){a(o,o.exports.meshopt_decodeIndexBuffer,h,D,l,_)},decodeIndexSequence:function(h,D,l,_){a(o,o.exports.meshopt_decodeIndexSequence,h,D,l,_)},decodeGltfBuffer:function(h,D,l,_,X,O){a(o,o.exports[w[X]],h,D,l,_,o.exports[s[O]])},decodeGltfBufferAsync:function(h,D,l,_,X){return r.length>0?P(h,D,l,w[_],s[X]):n.then(function(){var O=new Uint8Array(h*D);return a(o,o.exports[w[_]],O,h,D,l,o.exports[s[X]]),O})}}})()});function ix(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))}function ax(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function sx(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bi),this.state=q0.NONE;break;case 1:let U=this._pointers[0],e=this._pointerPositions[U];this._onTouchStart({pointerId:U,pageX:e.x,pageY:e.y});break}}function rx(t){let U;switch(t.button){case 0:U=this.mouseButtons.LEFT;break;case 1:U=this.mouseButtons.MIDDLE;break;case 2:U=this.mouseButtons.RIGHT;break;default:U=-1}switch(U){case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=q0.DOLLY;break;case Pe.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=q0.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=q0.ROTATE}break;case Pe.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=q0.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=q0.PAN}break;default:this.state=q0.NONE}this.state!==q0.NONE&&this.dispatchEvent(Ko)}function wx(t){switch(this.state){case q0.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case q0.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case q0.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function Bx(t){this.enabled===!1||this.enableZoom===!1||this.state!==q0.NONE||(t.preventDefault(),this.dispatchEvent(Ko),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(bi))}function hx(t){this.enabled!==!1&&this._handleKeyDown(t)}function xx(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=q0.TOUCH_ROTATE;break;case fe.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=q0.TOUCH_PAN;break;default:this.state=q0.NONE}break;case 2:switch(this.touches.TWO){case fe.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=q0.TOUCH_DOLLY_PAN;break;case fe.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=q0.TOUCH_DOLLY_ROTATE;break;default:this.state=q0.NONE}break;default:this.state=q0.NONE}this.state!==q0.NONE&&this.dispatchEvent(Ko)}function $x(t){switch(this._trackPointer(t),this.state){case q0.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case q0.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case q0.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case q0.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=q0.NONE}}function gx(t){this.enabled!==!1&&t.preventDefault()}function Px(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fx(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ei,Ko,bi,F1,Ai,nx,X3,q3,q0,Jo,R1,Ti=L3(()=>{jH();Ei={type:"change"},Ko={type:"start"},bi={type:"end"},F1=new JU,Ai=new hU,nx=Math.cos(70*Mt.DEG2RAD),X3=new E,q3=2*Math.PI,q0={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jo=1e-6,R1=class extends yt{constructor(U,e=null){super(U,e),this.state=q0.NONE,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pe.ROTATE,MIDDLE:Pe.DOLLY,RIGHT:Pe.PAN},this.touches={ONE:fe.ROTATE,TWO:fe.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new E,this._lastQuaternion=new V3,this._lastTargetPosition=new E,this._quat=new V3().setFromUnitVectors(U.up,new E(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yH,this._sphericalDelta=new yH,this._scale=1,this._panOffset=new E,this._rotateStart=new O0,this._rotateEnd=new O0,this._rotateDelta=new O0,this._panStart=new O0,this._panEnd=new O0,this._panDelta=new O0,this._dollyStart=new O0,this._dollyEnd=new O0,this._dollyDelta=new O0,this._dollyDirection=new E,this._mouse=new O0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ax.bind(this),this._onPointerDown=ix.bind(this),this._onPointerUp=sx.bind(this),this._onContextMenu=gx.bind(this),this._onMouseWheel=Bx.bind(this),this._onKeyDown=hx.bind(this),this._onTouchStart=xx.bind(this),this._onTouchMove=$x.bind(this),this._onMouseDown=rx.bind(this),this._onMouseMove=wx.bind(this),this._interceptControlDown=Px.bind(this),this._interceptControlUp=fx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(U){super.connect(U),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(U){U.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=U}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ei),this.update(),this.state=q0.NONE}update(U=null){let e=this.object.position;X3.copy(e).sub(this.target),X3.applyQuaternion(this._quat),this._spherical.setFromVector3(X3),this.autoRotate&&this.state===q0.NONE&&this._rotateLeft(this._getAutoRotationAngle(U)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let H=this.minAzimuthAngle,p=this.maxAzimuthAngle;isFinite(H)&&isFinite(p)&&(H<-Math.PI?H+=q3:H>Math.PI&&(H-=q3),p<-Math.PI?p+=q3:p>Math.PI&&(p-=q3),H<=p?this._spherical.theta=Math.max(H,Math.min(p,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(H+p)/2?Math.max(H,this._spherical.theta):Math.min(p,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let n=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=n!=this._spherical.radius}if(X3.setFromSpherical(this._spherical),X3.applyQuaternion(this._quatInverse),e.copy(this.target).add(X3),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let n=null;if(this.object.isPerspectiveCamera){let i=X3.length();n=this._clampDistance(i*this._scale);let a=i-n;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),o=!!a}else if(this.object.isOrthographicCamera){let i=new E(this._mouse.x,this._mouse.y,0);i.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=a!==this.object.zoom;let s=new E(this._mouse.x,this._mouse.y,0);s.unproject(this.object),this.object.position.sub(s).add(i),this.object.updateMatrixWorld(),n=X3.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;n!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(n).add(this.object.position):(F1.origin.copy(this.object.position),F1.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(F1.direction))<nx?this.object.lookAt(this.target):(Ai.setFromNormalAndCoplanarPoint(this.object.up,this.target),F1.intersectPlane(Ai,this.target))))}else if(this.object.isOrthographicCamera){let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),n!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Jo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jo||this._lastTargetPosition.distanceToSquared(this.target)>Jo?(this.dispatchEvent(Ei),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(U){return U!==null?q3/60*this.autoRotateSpeed*U:q3/60/60*this.autoRotateSpeed}_getZoomScale(U){let e=Math.abs(U*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(U){this._sphericalDelta.theta-=U}_rotateUp(U){this._sphericalDelta.phi-=U}_panLeft(U,e){X3.setFromMatrixColumn(e,0),X3.multiplyScalar(-U),this._panOffset.add(X3)}_panUp(U,e){this.screenSpacePanning===!0?X3.setFromMatrixColumn(e,1):(X3.setFromMatrixColumn(e,0),X3.crossVectors(this.object.up,X3)),X3.multiplyScalar(U),this._panOffset.add(X3)}_pan(U,e){let H=this.domElement;if(this.object.isPerspectiveCamera){let p=this.object.position;X3.copy(p).sub(this.target);let o=X3.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*U*o/H.clientHeight,this.object.matrix),this._panUp(2*e*o/H.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(U*(this.object.right-this.object.left)/this.object.zoom/H.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/H.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(U){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=U:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(U){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=U:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(U,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let H=this.domElement.getBoundingClientRect(),p=U-H.left,o=e-H.top,n=H.width,i=H.height;this._mouse.x=p/n*2-1,this._mouse.y=-(o/i)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(U){return Math.max(this.minDistance,Math.min(this.maxDistance,U))}_handleMouseDownRotate(U){this._rotateStart.set(U.clientX,U.clientY)}_handleMouseDownDolly(U){this._updateZoomParameters(U.clientX,U.clientX),this._dollyStart.set(U.clientX,U.clientY)}_handleMouseDownPan(U){this._panStart.set(U.clientX,U.clientY)}_handleMouseMoveRotate(U){this._rotateEnd.set(U.clientX,U.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(q3*this._rotateDelta.x/e.clientHeight),this._rotateUp(q3*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(U){this._dollyEnd.set(U.clientX,U.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(U){this._panEnd.set(U.clientX,U.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(U){this._updateZoomParameters(U.clientX,U.clientY),U.deltaY<0?this._dollyIn(this._getZoomScale(U.deltaY)):U.deltaY>0&&this._dollyOut(this._getZoomScale(U.deltaY)),this.update()}_handleKeyDown(U){let e=!1;switch(U.code){case this.keys.UP:U.ctrlKey||U.metaKey||U.shiftKey?this.enableRotate&&this._rotateUp(q3*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:U.ctrlKey||U.metaKey||U.shiftKey?this.enableRotate&&this._rotateUp(-q3*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:U.ctrlKey||U.metaKey||U.shiftKey?this.enableRotate&&this._rotateLeft(q3*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:U.ctrlKey||U.metaKey||U.shiftKey?this.enableRotate&&this._rotateLeft(-q3*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(U.preventDefault(),this.update())}_handleTouchStartRotate(U){if(this._pointers.length===1)this._rotateStart.set(U.pageX,U.pageY);else{let e=this._getSecondPointerPosition(U),H=.5*(U.pageX+e.x),p=.5*(U.pageY+e.y);this._rotateStart.set(H,p)}}_handleTouchStartPan(U){if(this._pointers.length===1)this._panStart.set(U.pageX,U.pageY);else{let e=this._getSecondPointerPosition(U),H=.5*(U.pageX+e.x),p=.5*(U.pageY+e.y);this._panStart.set(H,p)}}_handleTouchStartDolly(U){let e=this._getSecondPointerPosition(U),H=U.pageX-e.x,p=U.pageY-e.y,o=Math.sqrt(H*H+p*p);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(U){this.enableZoom&&this._handleTouchStartDolly(U),this.enablePan&&this._handleTouchStartPan(U)}_handleTouchStartDollyRotate(U){this.enableZoom&&this._handleTouchStartDolly(U),this.enableRotate&&this._handleTouchStartRotate(U)}_handleTouchMoveRotate(U){if(this._pointers.length==1)this._rotateEnd.set(U.pageX,U.pageY);else{let H=this._getSecondPointerPosition(U),p=.5*(U.pageX+H.x),o=.5*(U.pageY+H.y);this._rotateEnd.set(p,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(q3*this._rotateDelta.x/e.clientHeight),this._rotateUp(q3*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(U){if(this._pointers.length===1)this._panEnd.set(U.pageX,U.pageY);else{let e=this._getSecondPointerPosition(U),H=.5*(U.pageX+e.x),p=.5*(U.pageY+e.y);this._panEnd.set(H,p)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(U){let e=this._getSecondPointerPosition(U),H=U.pageX-e.x,p=U.pageY-e.y,o=Math.sqrt(H*H+p*p);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let n=(U.pageX+e.x)*.5,i=(U.pageY+e.y)*.5;this._updateZoomParameters(n,i)}_handleTouchMoveDollyPan(U){this.enableZoom&&this._handleTouchMoveDolly(U),this.enablePan&&this._handleTouchMovePan(U)}_handleTouchMoveDollyRotate(U){this.enableZoom&&this._handleTouchMoveDolly(U),this.enableRotate&&this._handleTouchMoveRotate(U)}_addPointer(U){this._pointers.push(U.pointerId)}_removePointer(U){delete this._pointerPositions[U.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==U.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(U){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==U.pointerId)return!0;return!1}_trackPointer(U){let e=this._pointerPositions[U.pointerId];e===void 0&&(e=new O0,this._pointerPositions[U.pointerId]=e),e.set(U.pageX,U.pageY)}_getSecondPointerPosition(U){let e=U.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(U){let e=U.deltaMode,H={clientX:U.clientX,clientY:U.clientY,deltaY:U.deltaY};switch(e){case 1:H.deltaY*=16;break;case 2:H.deltaY*=100;break}return U.ctrlKey&&!this._controlActive&&(H.deltaY*=10),H}}});var Vt,yi=L3(()=>{jH();Vt=class t extends h3{constructor(){let U=t.SkyShader,e=new j3({name:U.name,uniforms:E1.clone(U.uniforms),vertexShader:U.vertexShader,fragmentShader:U.fragmentShader,side:G3,depthWrite:!1});super(new xe(1,1,1),e),this.isSky=!0}};Vt.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new E},up:{value:new E(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`}});var Qi,Si=L3(()=>{Qi="/anpr/static.o-XSB64JMG.glb"});var Fi,vi=L3(()=>{Fi="/anpr/veg.o-I35L5CYZ.glb"});var Ci,Ri=L3(()=>{Ci="/anpr/cars.o-3MXWIPMX.glb"});var Li,Mi=L3(()=>{Li="/anpr/parked.o-NHD2SIAH.glb"});var Vi,Ii=L3(()=>{Vi="/anpr/mask_far-Y6CCOEVQ.png"});var zi,ji=L3(()=>{zi="/anpr/mask_near-YDETHCW4.png"});var Zi,Ni=L3(()=>{Zi="/anpr/map-5FLQHVLK.webp"});var jt,ki=L3(()=>{jt={fps:30,T:{track:6.1,stopshot:7.25,anpr:9.5,close:10.35,panel:11.75,barrier:13.35,enter:15.3,exit:19.2,exitwide:20.95,street:22.55,end:25.5},f:[[-55.1573,-8.3736,-.0737,13.6231,-0,-0,-0,-.0018,14.74,20.6,3.1416,-24.9982,0,-0,0,-4e-4,0,0,34,-112,72,-4,6,0,28],[-54.9047,-8.3922,-.0737,13.8764,-0,-.0921,-0,-.0027,14.74,20.6,3.1416,-24.9116,0,-.0315,0,-4e-4,0,0,33.659,-111.163,71.309,-3.98,5.893,.018,28.03],[-54.652,-8.4109,-.0737,14.1297,0,-.1594,0,-.0015,14.74,20.6,3.1416,-24.8249,0,-.0545,0,-5e-4,0,0,33.313,-110.317,70.611,-3.959,5.785,.036,28.07],[-54.3994,-8.4295,-.0737,14.3831,0,-.199,0,-7e-4,14.74,20.6,3.1416,-24.7382,0,-.0681,0,-5e-4,0,0,32.964,-109.462,69.904,-3.939,5.676,.055,28.1],[-54.1467,-8.4482,-.0737,14.6364,0,-.2124,0,-.0014,14.74,20.6,3.1416,-24.6516,0,-.0727,0,-7e-4,0,0,32.611,-108.597,69.191,-3.918,5.566,.073,28.14],[-53.8941,-8.4668,-.0737,14.8897,-0,-.2033,-0,-.0017,14.74,20.6,3.1416,-24.5649,0,-.0695,0,-.001,0,0,32.255,-107.723,68.47,-3.897,5.455,.092,28.17],[-53.6414,-8.4855,-.0737,15.1431,-0,-.1767,-0,3e-4,14.74,20.6,3.1416,-24.4782,0,-.0604,0,-.0014,0,0,31.895,-106.841,67.742,-3.875,5.342,.111,28.21],[-53.3888,-8.5041,-.0737,15.3964,-0,-.1384,-0,.0029,14.74,20.6,3.1416,-24.3916,0,-.0473,0,-.0016,0,0,31.532,-105.952,67.007,-3.854,5.229,.13,28.24],[-53.1361,-8.5227,-.0737,15.6497,0,-.0942,0,.0033,14.74,20.6,3.1416,-24.3049,0,-.0322,0,-.0018,0,0,31.166,-105.054,66.266,-3.832,5.114,.149,28.28],[-52.8835,-8.5414,-.0737,15.9031,-0,-.0495,-0,.0014,14.74,20.6,3.1416,-24.2182,0,-.0169,0,-.0017,0,0,30.796,-104.149,65.519,-3.81,4.999,.169,28.32],[-52.6309,-8.56,-.0737,16.1564,-0,-.0085,-0,-1e-4,14.74,20.6,3.1416,-24.1316,0,-.0029,0,-.0014,0,0,30.424,-103.237,64.766,-3.788,4.883,.188,28.35],[-52.3782,-8.5787,-.0737,16.4097,0,.0257,0,2e-4,14.74,20.6,3.1416,-24.0449,0,.0088,0,-.001,0,0,30.049,-102.319,64.008,-3.766,4.765,.208,28.39],[-52.1256,-8.5973,-.0737,16.6631,0,.051,0,4e-4,14.74,20.6,3.1416,-23.9582,0,.0174,0,-3e-4,0,0,29.672,-101.394,63.244,-3.744,4.648,.228,28.43],[-51.8729,-8.616,-.0737,16.9164,0,.0667,0,-.0012,14.74,20.6,3.1416,-23.8716,0,.0228,0,3e-4,0,0,29.292,-100.463,62.476,-3.721,4.529,.248,28.46],[-51.6203,-8.6346,-.0737,17.1697,-0,.0732,-0,-.0033,14.74,20.6,3.1416,-23.7849,0,.0251,0,.001,0,0,28.91,-99.526,61.703,-3.699,4.409,.268,28.5],[-51.3676,-8.6533,-.0737,17.4231,-0,.0716,-0,-.0031,14.74,20.6,3.1416,-23.6982,0,.0245,0,.0015,0,0,28.526,-98.584,60.925,-3.676,4.289,.288,28.54],[-51.115,-8.6719,-.0737,17.6764,0,.0635,0,-6e-4,14.74,20.6,3.1416,-23.6116,0,.0217,0,.0018,0,0,28.139,-97.638,60.144,-3.653,4.169,.308,28.58],[-50.8623,-8.6906,-.0737,17.9297,0,.051,0,.0013,14.74,20.6,3.1416,-23.5249,0,.0174,0,.0019,0,0,27.751,-96.686,59.358,-3.63,4.047,.329,28.62],[-50.6097,-8.7092,-.0737,18.1831,0,.036,0,.0011,14.74,20.6,3.1416,-23.4382,0,.0123,0,.0018,0,0,27.361,-95.731,58.57,-3.607,3.925,.349,28.66],[-50.357,-8.7279,-.0737,18.4364,-0,.0204,-0,5e-4,14.74,20.6,3.1416,-23.3516,0,.007,0,.0016,0,0,26.97,-94.771,57.777,-3.584,3.803,.37,28.69],[-50.1044,-8.7465,-.0737,18.6897,-0,.0058,-0,.0016,14.74,20.6,3.1416,-23.2649,0,.002,0,.0012,0,0,26.577,-93.808,56.982,-3.56,3.68,.391,28.73],[-49.8517,-8.7652,-.0737,18.9431,0,-.0066,0,.003,14.74,20.6,3.1416,-23.1782,0,-.0023,0,9e-4,0,0,26.182,-92.842,56.185,-3.537,3.557,.411,28.77],[-49.5991,-8.7838,-.0737,19.1964,0,-.016,0,.0022,14.74,20.6,3.1416,-23.0916,0,-.0055,0,6e-4,0,0,25.787,-91.872,55.385,-3.514,3.433,.432,28.81],[-49.3465,-8.8024,-.0737,19.4497,0,-.0222,0,-6e-4,14.74,20.6,3.1416,-23.0049,0,-.0076,0,4e-4,0,0,25.39,-90.901,54.582,-3.49,3.309,.453,28.85],[-49.0938,-8.8211,-.0737,19.7031,-0,-.0251,-0,-.0025,14.74,20.6,3.1416,-22.9182,0,-.0086,0,4e-4,0,0,24.993,-89.927,53.778,-3.467,3.185,.474,28.89],[-48.8412,-8.8397,-.0737,19.9564,-0,-.0251,-0,-.002,14.74,20.6,3.1416,-22.8316,0,-.0086,0,5e-4,0,0,24.595,-88.951,52.973,-3.443,3.061,.495,28.93],[-48.5885,-8.8584,-.0737,20.2097,-0,-.0227,-0,-9e-4,14.74,20.6,3.1416,-22.7449,0,-.0078,0,7e-4,0,0,24.196,-87.974,52.166,-3.42,2.936,.516,28.97],[-48.3359,-8.877,-.0737,20.4631,0,-.0187,0,-.0012,14.74,20.6,3.1416,-22.6582,0,-.0064,0,9e-4,0,0,23.797,-86.995,51.359,-3.396,2.811,.537,29.01],[-48.0832,-8.8957,-.0737,20.7164,0,-.0136,0,-.0021,14.74,20.6,3.1416,-22.5716,0,-.0047,0,.001,0,0,23.397,-86.016,50.55,-3.372,2.687,.558,29.05],[-47.8306,-8.9143,-.0737,20.9697,0,-.0082,0,-.001,14.74,20.6,3.1416,-22.4849,0,-.0028,0,.001,0,0,22.997,-85.037,49.742,-3.349,2.562,.579,29.09],[-47.5779,-8.933,-.0737,21.2231,-0,-.003,-0,.0017,14.74,20.6,3.1416,-22.3982,0,-.001,0,8e-4,0,0,22.598,-84.057,48.933,-3.325,2.437,.6,29.13],[-47.3253,-8.9516,-.0737,21.4764,-0,.0014,-0,.0034,14.74,20.6,3.1416,-22.3116,0,5e-4,0,4e-4,0,0,22.198,-83.077,48.124,-3.301,2.312,.621,29.16],[-47.0726,-8.9703,-.0737,21.7297,-0,.0049,-0,.0023,14.74,20.6,3.1416,-22.2249,0,.0017,0,-1e-4,0,0,21.799,-82.099,47.316,-3.278,2.187,.642,29.2],[-46.82,-8.9889,-.0737,21.9831,0,.0073,0,5e-4,14.74,20.6,3.1416,-22.1382,0,.0025,0,-8e-4,0,0,21.4,-81.121,46.509,-3.254,2.062,.663,29.24],[-46.5673,-9.0076,-.0737,22.2364,-0,.0086,-0,2e-4,14.74,20.6,3.1416,-22.0516,0,.0029,0,-.0014,0,0,21.001,-80.144,45.703,-3.23,1.938,.684,29.28],[-46.3147,-9.0262,-.0737,22.4897,-0,.0088,-0,8e-4,14.74,20.6,3.1416,-21.9649,0,.003,0,-.0019,0,0,20.603,-79.169,44.898,-3.207,1.814,.705,29.32],[-46.0621,-9.0449,-.0737,22.7431,-0,.0081,-0,-1e-4,14.74,20.6,3.1416,-21.8782,0,.0028,0,-.0022,0,0,20.206,-78.197,44.095,-3.183,1.69,.726,29.36],[-45.8094,-9.0635,-.0737,22.9964,0,.0068,0,-.0025,14.74,20.6,3.1416,-21.7916,0,.0023,0,-.0023,0,0,19.81,-77.226,43.294,-3.16,1.566,.747,29.4],[-45.5568,-9.0822,-.0737,23.2497,0,.0051,0,-.0036,14.74,20.6,3.1416,-21.7049,0,.0017,0,-.0022,0,0,19.416,-76.258,42.495,-3.136,1.442,.768,29.44],[-45.3041,-9.1008,-.0737,23.5031,0,.0032,0,-.0019,14.74,20.6,3.1416,-21.6182,0,.0011,0,-.0018,0,0,19.022,-75.294,41.699,-3.113,1.319,.788,29.48],[-45.0515,-9.1194,-.0737,23.7564,-0,.0014,-0,5e-4,14.74,20.6,3.1416,-21.5316,0,5e-4,0,-.0014,0,0,18.63,-74.333,40.906,-3.09,1.197,.809,29.52],[-44.7988,-9.1381,-.0737,24.0097,-0,-2e-4,-0,.0011,14.74,20.6,3.1416,-21.4449,0,-1e-4,0,-9e-4,0,0,18.239,-73.375,40.115,-3.067,1.075,.83,29.56],[-44.5462,-9.1567,-.0737,24.2631,0,0,0,4e-4,14.74,20.6,3.1416,-21.3582,0,-0,0,-4e-4,0,0,17.85,-72.422,39.328,-3.044,.953,.85,29.59],[-44.2935,-9.1754,-.0737,24.5164,0,0,0,9e-4,14.74,20.6,3.1416,-21.2716,0,0,0,-0,0,0,17.463,-71.473,38.545,-3.021,.832,.87,29.63],[-44.0409,-9.194,-.0737,24.7697,-0,0,-0,.0026,14.74,20.6,3.1416,-21.1849,0,0,0,2e-4,0,0,17.078,-70.53,37.766,-2.998,.712,.891,29.67],[-43.7882,-9.2127,-.0737,25.0231,-0,0,-0,.0031,14.74,20.6,3.1416,-21.0982,0,-0,0,2e-4,0,0,16.695,-69.591,36.991,-2.975,.592,.911,29.71],[-43.5356,-9.2313,-.0737,25.2764,0,0,0,9e-4,14.74,20.6,3.1416,-21.0116,0,0,0,2e-4,0,0,16.314,-68.658,36.221,-2.953,.473,.931,29.75],[-43.2829,-9.25,-.0737,25.5297,0,0,0,-.0018,14.74,20.6,3.1416,-20.9249,0,0,0,0,0,0,15.936,-67.731,35.456,-2.93,.355,.951,29.78],[-43.0303,-9.2686,-.0737,25.7831,0,0,0,-.0022,14.74,20.6,3.1416,-20.8382,0,-0,0,-1e-4,0,0,15.56,-66.81,34.696,-2.908,.238,.971,29.82],[-42.7777,-9.2873,-.0737,26.0364,0,0,0,-.0011,14.74,20.6,3.1416,-20.7516,0,0,0,-2e-4,0,0,15.187,-65.896,33.941,-2.886,.121,.99,29.86],[-42.525,-9.3059,-.0737,26.2897,-0,0,-0,-9e-4,14.74,20.6,3.1416,-20.6649,0,-0,0,-1e-4,0,0,14.817,-64.989,33.193,-2.864,.005,1.01,29.89],[-42.2724,-9.3246,-.0737,26.5431,-0,-0,-0,-.002,14.74,20.6,3.1416,-20.5782,0,-0,0,1e-4,0,0,14.45,-64.09,32.45,-2.842,-.109,1.029,29.93],[-42.0197,-9.3432,-.0737,26.7964,-0,-0,-0,-.002,14.74,20.6,3.1416,-20.4916,0,0,0,5e-4,0,0,14.086,-63.198,31.714,-2.821,-.223,1.048,29.97],[-41.7671,-9.3619,-.0737,27.0497,0,-0,0,3e-4,14.74,20.6,3.1416,-20.4049,0,-0,0,.001,0,0,13.726,-62.315,30.985,-2.8,-.336,1.067,30],[-41.5144,-9.3805,-.0737,27.3031,0,-0,0,.0029,14.74,20.6,3.1416,-20.3182,0,-0,0,.0015,0,0,13.369,-61.44,30.262,-2.778,-.447,1.086,30.04],[-41.2618,-9.3991,-.0737,27.5564,0,0,0,.0029,14.74,20.6,3.1416,-20.2316,0,0,0,.0019,0,0,13.015,-60.573,29.547,-2.757,-.558,1.104,30.07],[-41.0091,-9.4178,-.0737,27.8097,0,0,0,.0012,14.74,20.6,3.1416,-20.1449,0,-0,0,.0022,0,0,12.666,-59.717,28.84,-2.737,-.667,1.123,30.11],[-40.7565,-9.4364,-.0737,28.0631,0,0,0,3e-4,14.74,20.6,3.1416,-20.0582,0,-0,0,.0023,0,0,12.32,-58.869,28.141,-2.716,-.775,1.141,30.14],[-40.5038,-9.4551,-.0737,28.3164,-0,-0,-0,9e-4,14.74,20.6,3.1416,-19.9716,0,0,0,.0021,0,0,11.978,-58.032,27.449,-2.696,-.882,1.159,30.17],[-40.2512,-9.4737,-.0737,28.5697,-0,-0,-0,7e-4,14.74,20.6,3.1416,-19.8849,0,-0,0,.0017,0,0,11.641,-57.205,26.767,-2.676,-.987,1.177,30.21],[-39.9985,-9.4924,-.0737,28.8231,0,-0,0,-.0014,14.74,20.6,3.1416,-19.7982,0,-0,0,.0012,0,0,11.308,-56.389,26.093,-2.656,-1.091,1.194,30.24],[-39.7459,-9.511,-.0737,29.0764,-0,0,-0,-.0034,14.74,20.6,3.1416,-19.7116,0,0,0,6e-4,0,0,10.979,-55.585,25.429,-2.637,-1.194,1.212,30.27],[-39.4933,-9.5297,-.0737,29.3297,-0,0,-0,-.0029,14.74,20.6,3.1416,-19.6249,0,-0,0,-0,0,0,10.656,-54.791,24.774,-2.618,-1.295,1.229,30.3],[-39.2406,-9.5483,-.0737,29.5831,0,0,0,-5e-4,14.74,20.6,3.1416,-19.5382,0,-0,0,-5e-4,0,0,10.337,-54.01,24.129,-2.599,-1.395,1.245,30.34],[-38.988,-9.567,-.0737,29.8364,0,0,0,9e-4,14.74,20.6,3.1416,-19.4516,0,0,0,-9e-4,0,0,10.023,-53.241,23.494,-2.58,-1.493,1.262,30.37],[-38.7353,-9.5856,-.0737,30.0897,-0,0,-0,4e-4,14.74,20.6,3.1416,-19.3649,0,-0,0,-.0011,0,0,9.714,-52.484,22.87,-2.562,-1.589,1.278,30.4],[-38.4827,-9.6043,-.0737,30.3431,-0,0,-0,3e-4,14.74,20.6,3.1416,-19.2782,0,-0,0,-.001,0,0,9.411,-51.741,22.256,-2.544,-1.684,1.294,30.43],[-38.23,-9.6229,-.0737,30.5964,-0,0,-0,.0019,14.74,20.6,3.1416,-19.1916,0,0,0,-9e-4,0,0,9.113,-51.011,21.654,-2.526,-1.777,1.31,30.46],[-37.9774,-9.6416,-.0737,30.8497,-0,-0,-0,.0033,14.74,20.6,3.1416,-19.1049,0,-0,0,-7e-4,0,0,8.821,-50.296,21.063,-2.509,-1.868,1.325,30.48],[-37.7247,-9.6602,-.0737,31.1031,0,0,0,.0022,14.74,20.6,3.1416,-19.0182,0,-0,0,-5e-4,0,0,8.535,-49.594,20.484,-2.492,-1.958,1.34,30.51],[-37.4721,-9.6788,-.0737,31.3564,0,0,0,-6e-4,14.74,20.6,3.1416,-18.9316,0,0,0,-4e-4,0,0,8.255,-48.907,19.917,-2.476,-2.045,1.355,30.54],[-37.2194,-9.6975,-.0737,31.6097,-0,0,-0,-.0021,14.74,20.6,3.1416,-18.8449,0,-0,0,-5e-4,0,0,7.981,-48.235,19.362,-2.459,-2.131,1.369,30.57],[-36.9668,-9.7161,-.0737,31.8631,-0,-0,-0,-.0015,14.74,20.6,3.1416,-18.7582,0,-0,0,-6e-4,0,0,7.713,-47.579,18.82,-2.444,-2.215,1.384,30.59],[-36.7141,-9.7348,-.0737,32.1164,-0,-0,-0,-8e-4,14.74,20.6,3.1416,-18.6716,0,0,0,-9e-4,0,0,7.452,-46.939,18.292,-2.428,-2.296,1.397,30.62],[-36.4615,-9.7534,-.0737,32.3697,0,-0,0,-.0017,14.74,20.6,3.1416,-18.5849,0,-0,0,-.0013,0,0,7.197,-46.315,17.777,-2.413,-2.376,1.411,30.65],[-36.2089,-9.7721,-.0737,32.6231,0,-0,0,-.0025,14.74,20.6,3.1416,-18.4982,0,-0,0,-.0016,0,0,6.949,-45.708,17.276,-2.398,-2.453,1.424,30.67],[-35.9562,-9.7907,-.0737,32.8764,-0,-0,-0,-.001,14.74,20.6,3.1416,-18.4116,0,0,0,-.0018,0,0,6.709,-45.118,16.789,-2.384,-2.529,1.436,30.69],[-35.7036,-9.8094,-.0737,33.1297,0,0,0,.0018,14.74,20.6,3.1416,-18.3249,0,-0,0,-.0019,0,0,6.475,-44.546,16.316,-2.37,-2.602,1.449,30.72],[-35.4509,-9.828,-.0737,33.3831,0,0,0,.0031,14.74,20.6,3.1416,-18.2382,0,-0,0,-.0017,0,0,6.249,-43.991,15.859,-2.357,-2.672,1.461,30.74],[-35.1983,-9.8467,-.0737,33.6364,0,0,0,.0019,14.74,20.6,3.1416,-18.1516,0,-0,0,-.0013,0,0,6.03,-43.456,15.417,-2.344,-2.741,1.472,30.76],[-34.9456,-9.8653,-.0737,33.8897,-0,0,-0,5e-4,14.74,20.6,3.1416,-18.0649,0,-0,0,-8e-4,0,0,5.82,-42.939,14.99,-2.331,-2.806,1.483,30.78],[-34.693,-9.884,-.0737,34.1431,-0,0,-0,8e-4,14.74,20.6,3.1416,-17.9782,0,-0,0,-1e-4,0,0,5.617,-42.442,14.58,-2.319,-2.87,1.494,30.8],[-34.4403,-9.9026,-.0737,34.3964,-0,0,-0,.0013,14.74,20.6,3.1416,-17.8916,0,-0,0,6e-4,0,0,5.422,-41.965,14.186,-2.308,-2.931,1.504,30.82],[-34.1877,-9.9213,-.0737,34.6497,0,-0,0,-2e-4,14.74,20.6,3.1416,-17.8049,0,-0,0,.0011,0,0,5.236,-41.508,13.809,-2.297,-2.989,1.514,30.84],[-33.935,-9.9399,-.0737,34.9031,0,0,0,-.0027,14.74,20.6,3.1416,-17.7182,0,-0,0,.0016,0,0,5.058,-41.073,13.449,-2.286,-3.044,1.523,30.86],[-33.6824,-9.9586,-.0737,35.1564,0,0,0,-.0035,14.74,20.6,3.1416,-17.6316,0,-0,0,.0018,0,0,4.889,-40.658,13.107,-2.276,-3.097,1.532,30.87],[-33.4297,-9.9772,-.0737,35.4097,-0,0,-0,-.0016,14.74,20.6,3.1416,-17.5449,0,-0,0,.0018,0,0,4.729,-40.266,12.783,-2.267,-3.147,1.541,30.89],[-33.1771,-9.9958,-.0737,35.6631,-0,-0,-0,3e-4,14.74,20.6,3.1416,-17.4582,0,-0,0,.0016,0,0,4.578,-39.896,12.478,-2.258,-3.194,1.549,30.9],[-32.9245,-10.0145,-.0737,35.9164,-0,-0,-0,4e-4,14.74,20.6,3.1416,-17.3716,0,-0,0,.0013,0,0,4.436,-39.55,12.192,-2.25,-3.239,1.556,30.92],[-32.6718,-10.0331,-.0737,36.1697,0,-0,0,-1e-4,14.74,20.6,3.1416,-17.2849,0,-0,0,.001,0,0,4.305,-39.227,11.926,-2.242,-3.28,1.563,30.93],[-32.4192,-10.0518,-.0737,36.4231,0,-0,0,.001,14.74,20.6,3.1416,-17.1982,0,0,0,7e-4,0,0,4.183,-38.929,11.68,-2.235,-3.318,1.569,30.94],[-32.1665,-10.0704,-.0737,36.6764,-0,-0,-0,.003,14.74,20.6,3.1416,-17.1116,0,0,0,5e-4,0,0,4.072,-38.656,11.454,-2.228,-3.353,1.575,30.95],[-31.9139,-10.0891,-.0737,36.9297,-0,0,-0,.0031,14.74,20.6,3.1416,-17.0249,0,0,0,5e-4,0,0,3.971,-38.409,11.25,-2.222,-3.384,1.58,30.96],[-31.6612,-10.1077,-.0737,37.1831,0,0,0,8e-4,14.74,20.6,3.1416,-16.9382,0,0,0,6e-4,0,0,3.881,-38.188,11.068,-2.217,-3.412,1.585,30.97],[-31.4086,-10.1264,-.0737,37.4364,0,0,0,-.0016,14.74,20.6,3.1416,-16.8516,0,0,0,7e-4,0,0,3.802,-37.995,10.909,-2.212,-3.437,1.589,30.98],[-31.1559,-10.145,-.0737,37.6897,0,0,0,-.0017,14.74,20.6,3.1416,-16.7649,0,0,0,.001,0,0,3.735,-37.831,10.773,-2.208,-3.458,1.593,30.99],[-30.9033,-10.1637,-.0737,37.9431,0,0,0,-8e-4,14.74,20.6,3.1416,-16.6782,0,0,0,.0011,0,0,3.681,-37.697,10.663,-2.205,-3.475,1.596,30.99],[-30.6506,-10.1823,-.0737,38.1964,-0,0,-0,-.0012,14.74,20.6,3.1416,-16.5916,0,0,0,.0012,0,0,3.639,-37.595,10.579,-2.202,-3.488,1.598,31],[-30.398,-10.201,-.0737,38.4497,0,-0,0,-.0025,14.74,20.6,3.1416,-16.5049,0,0,0,.0011,0,0,3.611,-37.528,10.523,-2.201,-3.496,1.599,31],[-30.1453,-10.2196,-.0737,38.7031,0,-0,0,-.0022,14.74,20.6,3.1416,-16.4182,0,-0,0,7e-4,0,0,2.6,-18,.74,-11.5,-7.6,1.45,36],[-29.8927,-10.2383,-.0737,38.9564,0,0,0,5e-4,14.74,20.6,3.1416,-16.3316,0,-0,0,2e-4,0,0,2.599,-18,.74,-11.499,-7.6,1.45,36],[-29.6401,-10.2569,-.0737,39.2097,0,0,0,.0027,14.74,20.6,3.1416,-16.2449,0,0,0,-4e-4,0,0,2.597,-17.999,.74,-11.495,-7.602,1.45,35.99],[-29.3874,-10.2755,-.0737,39.4631,-0,-0,-0,.0025,14.74,20.6,3.1416,-16.1582,0,-0,0,-.001,0,0,2.593,-17.998,.74,-11.489,-7.604,1.449,35.99],[-29.1348,-10.2942,-.0737,39.7164,-0,-0,-0,.001,14.74,20.6,3.1416,-16.0716,0,-0,0,-.0016,0,0,2.587,-17.997,.739,-11.481,-7.607,1.448,35.97],[-28.8821,-10.3128,-.0737,39.9697,-0,-0,-0,7e-4,14.74,20.6,3.1416,-15.9849,0,-0,0,-.002,0,0,2.58,-17.995,.739,-11.47,-7.61,1.447,35.96],[-28.6295,-10.3315,-.0737,40.2231,0,-0,0,.0015,14.74,20.6,3.1416,-15.8982,0,-0,0,-.0022,0,0,2.571,-17.993,.739,-11.458,-7.615,1.446,35.94],[-28.3768,-10.3501,-.0737,40.4764,0,-0,0,9e-4,14.74,20.6,3.1416,-15.8116,0,0,0,-.0022,0,0,2.561,-17.99,.738,-11.443,-7.62,1.445,35.92],[-28.1242,-10.3688,-.0737,40.7297,0,0,0,-.0016,14.74,20.6,3.1416,-15.7249,0,-0,0,-.002,0,0,2.549,-17.987,.738,-11.426,-7.625,1.444,35.9],[-27.8715,-10.3874,-.0737,40.9831,-0,0,-0,-.0035,14.74,20.6,3.1416,-15.6382,0,-0,0,-.0016,0,0,2.536,-17.984,.737,-11.407,-7.632,1.442,35.87],[-27.6189,-10.4061,-.0737,41.2364,-0,0,-0,-.0026,14.74,20.6,3.1416,-15.5516,0,-0,0,-.0011,0,0,2.522,-17.98,.737,-11.386,-7.639,1.44,35.84],[-27.3662,-10.4247,-.0737,41.4897,-0,0,-0,-5e-4,14.74,20.6,3.1416,-15.4649,0,-0,0,-6e-4,0,0,2.506,-17.977,.736,-11.364,-7.647,1.438,35.81],[-27.1136,-10.4434,-.0737,41.7431,0,0,0,4e-4,14.74,20.6,3.1416,-15.3782,0,0,0,-3e-4,0,0,2.489,-17.972,.736,-11.339,-7.655,1.436,35.78],[-26.8609,-10.462,-.0737,41.9964,0,0,0,-2e-4,14.74,20.6,3.1416,-15.2916,0,0,0,-0,0,0,2.471,-17.968,.735,-11.313,-7.664,1.434,35.74],[-26.6083,-10.4807,-.0737,42.2497,0,0,0,2e-4,14.74,20.6,3.1416,-15.2049,0,0,0,1e-4,0,0,2.452,-17.963,.734,-11.285,-7.674,1.431,35.7],[-26.3557,-10.4993,-.0737,42.5031,0,0,0,.0022,14.74,20.6,3.1416,-15.1182,0,-0,0,0,0,0,2.431,-17.958,.733,-11.256,-7.684,1.429,35.66],[-26.103,-10.518,-.0737,42.7564,-0,0,-0,.0035,14.74,20.6,3.1416,-15.0316,0,-0,0,-1e-4,0,0,2.41,-17.952,.732,-11.224,-7.695,1.426,35.62],[-25.8504,-10.5366,-.0737,43.0097,0,0,0,.0021,14.74,20.6,3.1416,-14.9449,0,0,0,-3e-4,0,0,2.387,-17.947,.731,-11.192,-7.706,1.423,35.57],[-25.5977,-10.5552,-.0737,43.2631,-0,0,-0,-6e-4,14.74,20.6,3.1416,-14.8582,0,0,0,-3e-4,0,0,2.364,-17.941,.731,-11.158,-7.718,1.42,35.53],[-25.3451,-10.5739,-.0737,43.5164,-0,-0,-0,-.0016,14.74,20.6,3.1416,-14.7716,0,0,0,-3e-4,0,0,2.339,-17.935,.73,-11.122,-7.73,1.417,35.48],[-25.0924,-10.5925,-.0737,43.7697,-0,-0,-0,-9e-4,14.74,20.6,3.1416,-14.6849,0,-0,0,-1e-4,0,0,2.314,-17.928,.729,-11.085,-7.743,1.414,35.43],[-24.8398,-10.6112,-.0737,44.0231,-0,-0,-0,-8e-4,14.74,20.6,3.1416,-14.5982,0,-0,0,2e-4,0,0,2.287,-17.922,.727,-11.047,-7.756,1.411,35.37],[-24.5871,-10.6298,-.0737,44.2764,0,-0,0,-.0022,14.74,20.6,3.1416,-14.5116,0,0,0,7e-4,0,0,2.26,-17.915,.726,-11.007,-7.77,1.408,35.32],[-24.3345,-10.6485,-.0737,44.5297,0,-0,0,-.0029,14.74,20.6,3.1416,-14.4249,0,0,0,.0012,0,0,2.232,-17.908,.725,-10.967,-7.784,1.404,35.26],[-24.0818,-10.6671,-.0737,44.7831,0,-0,0,-.001,14.74,20.6,3.1416,-14.3382,0,0,0,.0017,0,0,2.203,-17.901,.724,-10.925,-7.798,1.4,35.21],[-23.8292,-10.6858,-.0737,45.0364,-0,-0,-0,.0018,14.74,20.6,3.1416,-14.2516,0,-0,0,.0021,0,0,2.174,-17.893,.723,-10.882,-7.813,1.397,35.15],[-23.5765,-10.7044,-.0737,45.2897,-0,-0,-0,.0027,14.74,20.6,3.1416,-14.1649,0,-0,0,.0023,0,0,2.144,-17.886,.722,-10.838,-7.828,1.393,35.09],[-23.3239,-10.7231,-.0737,45.5431,-0,-0,-0,.0015,14.74,20.6,3.1416,-14.0782,0,0,0,.0023,0,0,2.113,-17.878,.721,-10.794,-7.844,1.389,35.03],[-23.0713,-10.7417,-.0737,45.7964,0,-0,0,7e-4,14.74,20.6,3.1416,-13.9916,0,0,0,.002,0,0,2.081,-17.87,.719,-10.748,-7.859,1.385,34.96],[-22.8186,-10.7604,-.0737,46.0497,0,-0,0,.0014,14.74,20.6,3.1416,-13.9049,0,0,0,.0015,0,0,2.049,-17.862,.718,-10.702,-7.875,1.381,34.9],[-22.566,-10.779,-.0737,46.3031,0,0,0,.0017,14.74,20.6,3.1416,-13.8182,0,0,0,.001,0,0,2.017,-17.854,.717,-10.655,-7.892,1.377,34.83],[-22.3133,-10.7977,-.0737,46.5564,0,0,0,-2e-4,14.74,20.6,3.1416,-13.7316,0,-0,0,3e-4,0,0,1.984,-17.846,.715,-10.607,-7.908,1.373,34.77],[-22.0607,-10.8163,-.0737,46.8097,0,0,0,-.0028,14.74,20.6,3.1416,-13.6449,0,0,0,-2e-4,0,0,1.95,-17.838,.714,-10.558,-7.925,1.369,34.7],[-21.808,-10.835,-.0737,47.0631,-0,0,-0,-.0033,14.74,20.6,3.1416,-13.5582,0,0,0,-6e-4,0,0,1.917,-17.829,.713,-10.509,-7.942,1.365,34.63],[-21.5554,-10.8536,-.0737,47.3164,-0,0,-0,-.0014,14.74,20.6,3.1416,-13.4716,0,-0,0,-9e-4,0,0,1.882,-17.821,.711,-10.459,-7.959,1.36,34.56],[-21.3027,-10.8722,-.0737,47.5697,0,0,0,1e-4,14.74,20.6,3.1416,-13.3849,0,-0,0,-9e-4,0,0,1.848,-17.812,.71,-10.409,-7.976,1.356,34.5],[-21.0501,-10.8909,-.0737,47.8231,0,0,0,-2e-4,14.74,20.6,3.1416,-13.2982,0,-0,0,-8e-4,0,0,1.813,-17.803,.709,-10.359,-7.994,1.352,34.43],[-20.7974,-10.9095,-.0737,48.0764,0,0,0,-4e-4,14.74,20.6,3.1416,-13.2116,0,0,0,-6e-4,0,0,1.778,-17.794,.707,-10.308,-8.011,1.347,34.36],[-20.5448,-10.9282,-.0737,48.3297,0,0,0,.0012,14.74,20.6,3.1416,-13.1249,0,0,0,-5e-4,0,0,1.742,-17.786,.706,-10.257,-8.029,1.343,34.28],[-20.2921,-10.9468,-.0737,48.5831,0,0,0,.0033,14.74,20.6,3.1416,-13.0382,0,0,0,-3e-4,0,0,1.707,-17.777,.704,-10.205,-8.047,1.338,34.21],[-20.0395,-10.9655,-.0737,48.8364,-0,0,-0,.0031,14.74,20.6,3.1416,-12.9516,0,-0,0,-4e-4,0,0,1.671,-17.768,.703,-10.153,-8.064,1.334,34.14],[-19.7869,-10.9841,-.0737,49.0897,0,-0,0,6e-4,14.74,20.6,3.1416,-12.8649,0,-0,0,-5e-4,0,0,1.636,-17.759,.701,-10.102,-8.082,1.329,34.07],[-19.5342,-11.0028,-.0737,49.3431,-0,-0,-0,-.0013,14.74,20.6,3.1416,-12.7782,0,0,0,-8e-4,0,0,1.6,-17.75,.7,-10.05,-8.1,1.325,34],[-19.2816,-11.0214,-.0737,49.5964,-0,-0,-0,-.0011,14.74,20.6,3.1416,-12.6916,0,0,0,-.0012,0,0,1.564,-17.741,.699,-9.998,-8.118,1.321,33.93],[-19.0289,-11.0401,-.0737,49.8497,0,-0,0,-5e-4,14.74,20.6,3.1416,-12.6049,0,-0,0,-.0015,0,0,1.529,-17.732,.697,-9.947,-8.136,1.316,33.86],[-18.7763,-11.0587,-.0737,50.1031,-0,0,-0,-.0015,14.74,20.6,3.1416,-12.5182,0,-0,0,-.0018,0,0,1.493,-17.723,.696,-9.895,-8.153,1.312,33.79],[-18.5236,-11.0774,-.0737,50.3564,-0,-0,-0,-.003,14.74,20.6,3.1416,-12.4316,0,-0,0,-.002,0,0,1.458,-17.714,.694,-9.843,-8.171,1.307,33.72],[-18.271,-11.096,-.0737,50.6097,-0,0,-0,-.0023,14.74,20.6,3.1416,-12.3449,0,0,0,-.0019,0,0,1.422,-17.706,.693,-9.792,-8.189,1.303,33.64],[-18.0183,-11.1147,-.0737,50.8631,0,-0,0,5e-4,14.74,20.6,3.1416,-12.2582,0,0,0,-.0016,0,0,1.387,-17.697,.691,-9.741,-8.206,1.298,33.57],[-17.7657,-11.1333,-.0737,51.1164,-0,-0,-0,.0025,14.74,20.6,3.1416,-12.1716,0,0,0,-.0012,0,0,1.352,-17.688,.69,-9.691,-8.224,1.294,33.5],[-17.513,-11.1519,-.0737,51.3697,-0,0,-0,.002,14.74,20.6,3.1416,-12.0849,0,-0,0,-5e-4,0,0,1.318,-17.679,.689,-9.641,-8.241,1.29,33.44],[-17.2604,-11.1706,-.0737,51.6231,-0,-0,-0,9e-4,14.74,20.6,3.1416,-11.9982,0,-0,0,1e-4,0,0,1.283,-17.671,.687,-9.591,-8.258,1.285,33.37],[-17.0077,-11.1892,-.0737,51.8764,-0,0,-0,.0012,14.74,20.6,3.1416,-11.9116,0,0,0,8e-4,0,0,1.25,-17.662,.686,-9.542,-8.275,1.281,33.3],[-16.7551,-11.2079,-.0737,52.1297,0,0,0,.0021,14.74,20.6,3.1416,-11.8249,0,0,0,.0013,0,0,1.216,-17.654,.685,-9.493,-8.292,1.277,33.23],[-16.5025,-11.2265,-.0737,52.3831,0,-0,0,.001,14.74,20.6,3.1416,-11.7382,0,0,0,.0016,0,0,1.183,-17.646,.683,-9.445,-8.308,1.273,33.17],[-16.2498,-11.2452,-.0737,52.6364,-0,0,-0,-.0017,14.74,20.6,3.1416,-11.6516,0,-0,0,.0017,0,0,1.151,-17.638,.682,-9.398,-8.325,1.269,33.1],[-15.9972,-11.2638,-.0737,52.8897,0,-0,0,-.0034,14.74,20.6,3.1416,-11.5649,0,-0,0,.0016,0,0,1.119,-17.63,.681,-9.352,-8.341,1.265,33.04],[-15.7445,-11.2825,-.0737,53.1431,-0,0,-0,-.0023,14.74,20.6,3.1416,-11.4782,0,0,0,.0014,0,0,1.087,-17.622,.679,-9.306,-8.356,1.261,32.97],[-15.4919,-11.3011,-.0737,53.3964,-0,-0,-0,-5e-4,14.74,20.6,3.1416,-11.3916,0,0,0,.0011,0,0,1.056,-17.614,.678,-9.262,-8.372,1.257,32.91],[-15.2392,-11.3198,-.0737,53.6497,0,-0,0,-2e-4,14.74,20.6,3.1416,-11.3049,0,-0,0,8e-4,0,0,1.026,-17.607,.677,-9.218,-8.387,1.253,32.85],[-14.9866,-11.3384,-.0737,53.9031,0,0,0,-8e-4,14.74,20.6,3.1416,-11.2182,0,-0,0,6e-4,0,0,.997,-17.599,.676,-9.175,-8.402,1.25,32.79],[-14.7339,-11.3571,-.0737,54.1564,-0,0,-0,1e-4,14.74,20.6,3.1416,-11.1316,0,-0,0,5e-4,0,0,.968,-17.592,.675,-9.133,-8.416,1.246,32.74],[-14.4813,-11.3757,-.0737,54.4097,0,0,0,.0025,14.74,20.6,3.1416,-11.0449,0,0,0,6e-4,0,0,.94,-17.585,.674,-9.093,-8.43,1.242,32.68],[-14.2286,-11.3944,-.0737,54.6631,0,-0,0,.0036,14.74,20.6,3.1416,-10.9582,0,0,0,8e-4,0,0,.912,-17.578,.672,-9.053,-8.444,1.239,32.62],[-13.976,-11.413,-.0737,54.9164,0,-0,0,.0019,14.74,20.6,3.1416,-10.8716,0,-0,0,.001,0,0,.886,-17.572,.671,-9.015,-8.457,1.236,32.57],[-13.7233,-11.4316,-.0737,55.1697,-0,-0,-0,-5e-4,14.74,20.6,3.1416,-10.7849,0,-0,0,.0012,0,0,.861,-17.565,.67,-8.978,-8.47,1.233,32.52],[-13.4707,-11.4503,-.0737,55.4231,-0,-0,-0,-.0011,14.74,20.6,3.1416,-10.6982,0,-0,0,.0013,0,0,.836,-17.559,.669,-8.942,-8.482,1.23,32.47],[-13.2181,-11.4689,-.0737,55.6764,-0,0,-0,-4e-4,14.74,20.6,3.1416,-10.6116,0,0,0,.0013,0,0,.813,-17.553,.669,-8.908,-8.494,1.227,32.43],[-12.9654,-11.4876,-.0737,55.9297,-0,0,-0,-9e-4,14.74,20.6,3.1416,-10.5249,0,0,0,.0011,0,0,.79,-17.548,.668,-8.876,-8.505,1.224,32.38],[-12.7128,-11.5062,-.0737,56.1831,0,-0,0,-.0026,14.74,20.6,3.1416,-10.4382,0,0,0,6e-4,0,0,.769,-17.542,.667,-8.844,-8.516,1.221,32.34],[-12.4602,-11.5249,-.0737,56.4363,0,0,0,-.0031,14.74,20.6,3.1416,-10.3516,0,-0,0,0,0,0,.748,-17.537,.666,-8.815,-8.526,1.219,32.3],[-12.2079,-11.5435,-.0737,56.6893,-0,1e-4,-0,-9e-4,14.74,20.6,3.1416,-10.2649,0,-0,0,-6e-4,0,0,.729,-17.532,.665,-8.787,-8.536,1.216,32.26],[-11.9561,-11.5621,-.0737,56.9418,-0,4e-4,-0,.0017,14.74,20.6,3.1416,-10.1782,0,0,0,-.0012,0,0,.711,-17.528,.664,-8.761,-8.545,1.214,32.22],[-11.7052,-11.5806,-.0737,57.1934,0,9e-4,0,.0023,14.74,20.6,3.1416,-10.0916,0,0,0,-.0017,0,0,.694,-17.523,.664,-8.736,-8.553,1.212,32.19],[-11.4553,-11.599,-.0737,57.4439,0,.0016,0,.0012,14.74,20.6,3.1416,-10.0049,0,-0,0,-.0021,0,0,.678,-17.52,.663,-8.714,-8.561,1.21,32.16],[-11.2067,-11.6174,-.0737,57.6932,0,.0025,0,9e-4,14.74,20.6,3.1416,-9.9182,0,-0,0,-.0022,0,0,.664,-17.516,.663,-8.693,-8.568,1.208,32.13],[-10.9596,-11.6356,-.0737,57.941,-0,.0036,-0,.0019,14.74,20.6,3.1416,-9.8316,0,-0,0,-.0021,0,0,.651,-17.513,.662,-8.674,-8.575,1.206,32.1],[-10.7142,-11.6537,-.0737,58.1871,-0,.0047,-0,.0021,14.74,20.6,3.1416,-9.7449,0,0,0,-.0018,0,0,.639,-17.51,.662,-8.657,-8.58,1.205,32.08],[-10.4706,-11.6717,-.0737,58.4313,0,.0059,0,1e-4,14.74,20.6,3.1416,-9.6582,0,0,0,-.0013,0,0,.629,-17.507,.661,-8.642,-8.585,1.204,32.06],[-10.2291,-11.6895,-.0737,58.6735,0,.007,0,-.0025,14.74,20.6,3.1416,-9.5716,0,-0,0,-9e-4,0,0,.62,-17.505,.661,-8.63,-8.59,1.203,32.04],[-9.9898,-11.7072,-.0737,58.9134,0,.0081,0,-.0032,14.74,20.6,3.1416,-9.4849,0,-0,0,-5e-4,0,0,.613,-17.503,.661,-8.619,-8.593,1.202,32.03],[-9.7528,-11.7247,-.0737,59.151,0,.0091,0,-.0017,14.74,20.6,3.1416,-9.3982,0,-0,0,-2e-4,0,0,.607,-17.502,.66,-8.611,-8.596,1.201,32.01],[-9.5183,-11.742,-.0737,59.3862,-0,.01,-0,-4e-4,14.74,20.6,3.1416,-9.3116,0,0,0,-1e-4,0,0,.603,-17.501,.66,-8.605,-8.598,1.2,32.01],[-9.2864,-11.7591,-.0737,59.6188,-0,.0107,-0,-5e-4,14.74,20.6,3.1416,-9.2249,0,0,0,-1e-4,0,0,.601,-17.5,.66,-8.601,-8.6,1.2,32],[-9.0571,-11.776,-.0737,59.8487,0,.0112,0,-.0011,14.74,20.6,3.1416,-9.1382,0,0,0,-2e-4,0,0,-12.657,-16.776,1.25,-7.557,-11.476,.86,30],[-8.8306,-11.7928,-.0737,60.0758,-0,.0117,-0,-2e-4,14.74,20.6,3.1416,-9.0516,0,-0,0,-4e-4,0,0,-12.431,-16.793,1.25,-7.331,-11.493,.86,30],[-8.6069,-11.8093,-.0737,60.3001,-0,.0119,-0,.002,14.74,20.6,3.1416,-8.9649,0,-0,0,-5e-4,0,0,-12.207,-16.809,1.25,-7.107,-11.509,.86,30],[-8.3861,-11.8256,-.0737,60.5215,-0,.0121,-0,.0035,14.74,20.6,3.1416,-8.8782,0,0,0,-5e-4,0,0,-11.986,-16.826,1.25,-6.886,-11.526,.86,30],[-8.1682,-11.8417,-.0737,60.74,.0058,.0122,7e-4,.0029,14.74,20.6,3.1416,-8.7916,0,0,0,-4e-4,0,0,-11.768,-16.842,1.25,-6.668,-11.542,.86,30],[-7.9532,-11.8575,-.0737,60.9556,.067,.0122,.0079,9e-4,14.74,20.6,3.1416,-8.7049,0,0,0,-1e-4,0,0,-11.553,-16.858,1.25,-6.453,-11.558,.86,30],[-7.7411,-11.8724,-.073,61.1681,.2037,.0122,.0237,-6e-4,14.74,20.6,3.1416,-8.6182,0,0,0,4e-4,0,0,-11.341,-16.872,1.25,-6.241,-11.572,.86,30],[-7.5297,-11.8468,-.0426,61.3778,.3443,.0121,.03,-8e-4,14.74,20.6,3.1416,-8.5316,0,-0,0,9e-4,0,0,-11.13,-16.847,1.25,-6.03,-11.547,.86,30],[-7.322,-11.8053,-.0057,61.5844,.4213,.0119,.03,-2e-4,14.74,20.6,3.1416,-8.4449,0,0,0,.0015,0,0,-10.922,-16.805,1.25,-5.822,-11.505,.86,30],[-7.1188,-11.7569,.0307,61.7882,.4374,.0118,.03,-4e-4,14.74,20.6,3.1416,-8.3582,0,-0,0,.002,0,0,-10.719,-16.757,1.25,-5.619,-11.457,.86,30],[-6.9203,-11.702,.0666,61.9891,.4376,.0116,.03,-.0017,14.74,20.6,3.1416,-8.2716,0,-0,0,.0023,0,0,-10.52,-16.702,1.25,-5.42,-11.402,.86,30],[-6.7267,-11.6409,.1019,62.1872,.4376,.0114,.03,-.0031,14.74,20.6,3.1416,-8.1849,0,0,0,.0023,0,0,-10.327,-16.641,1.25,-5.227,-11.341,.86,30],[-6.538,-11.574,.1368,62.3826,.4376,.0112,.03,-.0032,14.74,20.6,3.1416,-8.0982,0,-0,0,.0022,0,0,-10.138,-16.574,1.25,-5.038,-11.274,.86,30],[-6.3542,-11.5016,.1712,62.5753,.4376,.0109,.03,-.0016,14.74,20.6,3.1416,-8.0116,0,0,0,.0018,0,0,-9.954,-16.502,1.25,-4.854,-11.202,.86,30],[-6.1754,-11.424,.2052,62.7655,.4376,.0106,.03,5e-4,14.74,20.6,3.1416,-7.9249,0,0,0,.0013,0,0,-9.775,-16.424,1.25,-4.675,-11.124,.86,30],[-6.0015,-11.3415,.2387,62.9533,.4376,.0103,.03,.002,14.74,20.6,3.1416,-7.8382,0,-0,0,7e-4,0,0,-9.601,-16.341,1.25,-4.501,-11.041,.86,30],[-5.8326,-11.2542,.2719,63.1387,.4376,.0099,.03,.002,14.74,20.6,3.1416,-7.7516,0,0,0,1e-4,0,0,-9.433,-16.254,1.25,-4.333,-10.954,.86,30],[-5.6688,-11.1627,.3045,63.3218,.4376,.0095,.03,.0013,14.74,20.6,3.1416,-7.6649,0,-0,0,-3e-4,0,0,-9.269,-16.163,1.25,-4.169,-10.863,.86,30],[-5.5101,-11.0672,.3368,63.5025,.4376,.0092,.03,8e-4,14.74,20.6,3.1416,-7.5782,0,0,0,-6e-4,0,0,-9.11,-16.067,1.25,-4.01,-10.767,.86,30],[-5.3568,-10.968,.3686,63.6807,.4376,.009,.03,.0012,14.74,20.6,3.1416,-7.4916,0,-0,0,-7e-4,0,0,-8.957,-15.968,1.25,-3.857,-10.668,.86,30],[-5.2087,-10.8655,.4,63.8564,.4376,.0089,.03,.002,14.74,20.6,3.1416,-7.4049,0,0,0,-7e-4,0,0,-8.809,-15.866,1.25,-3.709,-10.566,.86,30],[-5.0661,-10.76,.4309,64.0295,.4376,.0089,.03,.0025,14.74,20.6,3.1416,-7.3182,0,0,0,-6e-4,0,0,-8.666,-15.76,1.25,-3.566,-10.46,.86,30],[-4.9288,-10.6518,.4614,64.2001,.4376,.0091,.03,.0019,14.74,20.6,3.1416,-7.2316,0,-0,0,-4e-4,0,0,-8.529,-15.652,1.25,-3.429,-10.352,.86,30],[-4.7968,-10.5412,.4914,64.368,.4376,.0093,.03,2e-4,14.74,20.6,3.1416,-7.1449,0,0,0,-3e-4,0,0,-8.397,-15.541,1.25,-3.297,-10.241,.86,30],[-4.6703,-10.4284,.5209,64.5334,.4376,.0096,.03,-.0017,14.74,20.6,3.1416,-7.0582,0,-0,0,-2e-4,0,0,-8.27,-15.428,1.25,-3.17,-10.128,.86,30],[-4.549,-10.3139,.55,64.6961,.4376,.0098,.03,-.0029,14.74,20.6,3.1416,-6.9716,0,-0,0,-4e-4,0,0,-8.149,-15.314,1.25,-3.049,-10.014,.86,30],[-4.4329,-10.1979,.5786,64.8563,.4376,.0101,.03,-.003,14.74,20.6,3.1416,-6.8849,0,0,0,-6e-4,0,0,-8.033,-15.198,1.25,-2.933,-9.898,.86,30],[-4.322,-10.0804,.6067,65.0139,.4376,.0103,.0294,-.0022,14.74,20.6,3.1416,-6.7982,0,-0,0,-.001,0,0,-7.922,-15.08,1.25,-2.822,-9.78,.86,30],[-4.2162,-9.9619,.6344,65.1689,.4376,.0105,.0285,-.0011,14.74,20.6,3.1416,-6.7116,0,0,0,-.0014,0,0,-7.816,-14.962,1.25,-2.716,-9.662,.86,30],[-4.1153,-9.8425,.6616,65.3214,.4376,.0105,.0276,-5e-4,14.74,20.6,3.1416,-6.6249,0,0,0,-.0018,0,0,-7.715,-14.843,1.25,-2.615,-9.543,.86,30],[-4.0193,-9.7224,.6884,65.4714,.4376,.0105,.0267,-6e-4,14.74,20.6,3.1416,-6.5382,0,-0,0,-.002,0,0,-7.619,-14.722,1.25,-2.519,-9.422,.86,30],[-3.928,-9.6019,.7147,65.6189,.4376,.0104,.0258,-.001,14.74,20.6,3.1416,-6.4516,0,0,0,-.0021,0,0,-7.528,-14.602,1.25,-2.428,-9.302,.86,30],[-3.8414,-9.4809,.7407,65.7641,.4376,.0102,.025,-.0013,14.74,20.6,3.1416,-6.3649,0,-0,0,-.0019,0,0,-7.441,-14.481,1.25,-2.341,-9.181,.86,30],[-3.7591,-9.3598,.7662,65.907,.4376,.0099,.0242,-.001,14.74,20.6,3.1416,-6.2782,0,-0,0,-.0015,0,0,-7.359,-14.36,1.25,-2.259,-9.06,.86,30],[-3.6813,-9.2384,.7913,66.0476,.4376,.0096,.0235,-0,14.74,20.6,3.1416,-6.1916,0,-0,0,-.001,0,0,-7.281,-14.238,1.25,-2.181,-8.938,.86,30],[-3.6076,-9.1171,.816,66.186,.4376,.0092,.0228,.0014,14.74,20.6,3.1416,-6.1049,0,0,0,-3e-4,0,0,-.55,1.45,2.15,-2.6,-7.2,.95,25],[-3.538,-8.9959,.8404,66.3224,.4376,.0088,.0221,.0028,14.74,20.6,3.1416,-6.0182,0,0,0,3e-4,0,0,-.551,1.45,2.149,-2.6,-7.196,.95,25],[-3.4723,-8.8749,.8644,66.4568,.4376,.0083,.0215,.0035,14.74,20.6,3.1416,-5.9316,0,0,0,9e-4,0,0,-.552,1.449,2.148,-2.601,-7.19,.949,25.01],[-3.4104,-8.7539,.888,66.5894,.4376,.0079,.0209,.0034,14.74,20.6,3.1416,-5.8449,0,-0,0,.0013,0,0,-.553,1.448,2.147,-2.601,-7.18,.948,25.02],[-3.3521,-8.6332,.9114,66.7202,.4376,.0074,.0204,.0026,14.74,20.6,3.1416,-5.7582,0,0,0,.0015,0,0,-.555,1.446,2.145,-2.602,-7.167,.947,25.04],[-3.2973,-8.5127,.9345,66.8493,.4376,.0069,.0199,.0014,14.74,20.6,3.1416,-5.6716,0,-0,0,.0015,0,0,-.558,1.444,2.142,-2.603,-7.151,.946,25.06],[-3.246,-8.3924,.9572,66.977,.4376,.0064,.0194,3e-4,14.74,20.6,3.1416,-5.5849,0,0,0,.0014,0,0,-.56,1.442,2.14,-2.604,-7.132,.944,25.08],[-3.1978,-8.2723,.9798,67.1031,.4376,.0059,.019,-4e-4,14.74,20.6,3.1416,-5.4982,0,0,0,.0011,0,0,-.564,1.44,2.136,-2.605,-7.111,.942,25.1],[-3.153,-8.1525,1.0021,67.228,.4376,.0054,.0186,-6e-4,14.74,20.6,3.1416,-5.4116,0,-0,0,8e-4,0,0,-.567,1.437,2.133,-2.607,-7.087,.94,25.13],[-3.1112,-8.033,1.0241,67.3515,.4376,.005,.0182,-4e-4,14.74,20.6,3.1416,-5.3249,0,0,0,6e-4,0,0,-.572,1.434,2.128,-2.608,-7.06,.938,25.16],[-3.0724,-7.9137,1.046,67.4738,.4376,.0046,.0179,-1e-4,14.74,20.6,3.1416,-5.2382,0,-0,0,5e-4,0,0,-.576,1.43,2.124,-2.61,-7.031,.935,25.2],[-3.0366,-7.7949,1.0676,67.595,.4376,.0043,.0175,0,14.74,20.6,3.1416,-5.1516,0,0,0,6e-4,0,0,-.581,1.427,2.119,-2.612,-6.999,.932,25.23],[-3.0036,-7.6763,1.089,67.715,.4376,.004,.0172,-2e-4,14.74,20.6,3.1416,-5.0649,0,-0,0,7e-4,0,0,-.586,1.423,2.114,-2.614,-6.966,.929,25.27],[-2.9735,-7.5582,1.1103,67.8339,.4376,.0038,.0169,-9e-4,14.74,20.6,3.1416,-4.9782,0,-0,0,.001,0,0,-.592,1.419,2.108,-2.616,-6.93,.926,25.31],[-2.9461,-7.4405,1.1313,67.9518,.4376,.0036,.0166,-.0017,14.74,20.6,3.1416,-4.8916,0,-0,0,.0013,0,0,-.597,1.414,2.103,-2.618,-6.892,.923,25.36],[-2.9214,-7.3232,1.1522,68.0687,.4376,.0035,.0163,-.0025,14.74,20.6,3.1416,-4.8049,0,0,0,.0014,0,0,-.604,1.41,2.096,-2.62,-6.852,.919,25.4],[-2.8993,-7.2065,1.1729,68.1846,.4376,.0035,.0161,-.0029,14.74,20.6,3.1416,-4.7182,0,0,0,.0015,0,0,-.61,1.405,2.09,-2.623,-6.81,.915,25.45],[-2.8798,-7.0904,1.1934,68.2995,.4376,.0034,.0158,-.0029,14.74,20.6,3.1416,-4.6316,0,0,0,.0013,0,0,-.617,1.4,2.083,-2.625,-6.766,.912,25.5],[-2.8628,-6.9749,1.2138,68.4134,.4376,.0034,.0155,-.0023,14.74,20.6,3.1416,-4.5449,0,-0,0,.001,0,0,-.624,1.395,2.076,-2.628,-6.721,.908,25.55],[-2.8483,-6.86,1.2339,68.5264,.4376,.0035,.0152,-.0013,14.74,20.6,3.1416,-4.4582,0,0,0,5e-4,0,0,-.631,1.389,2.069,-2.63,-6.674,.904,25.61],[-2.8362,-6.746,1.2539,68.6383,.4376,.0035,.015,-3e-4,14.74,20.6,3.1416,-4.3716,0,-0,0,-2e-4,0,0,-.638,1.384,2.062,-2.633,-6.626,.899,25.66],[-2.8265,-6.6328,1.2737,68.7491,.4376,.0036,.0147,7e-4,14.74,20.6,3.1416,-4.2849,0,0,0,-8e-4,0,0,-.646,1.378,2.054,-2.636,-6.577,.895,25.72],[-2.8191,-6.5205,1.2933,68.8589,.4376,.0037,.0144,.0013,14.74,20.6,3.1416,-4.1982,0,-0,0,-.0014,0,0,-.654,1.372,2.046,-2.639,-6.526,.89,25.78],[-2.8139,-6.4092,1.3127,68.9676,.4376,.0039,.0141,.0015,14.74,20.6,3.1416,-4.1116,0,-0,0,-.0019,0,0,-.662,1.366,2.038,-2.642,-6.474,.886,25.84],[-2.8109,-6.299,1.3319,69.0752,.4376,.004,.0138,.0014,14.74,20.6,3.1416,-4.0249,0,-0,0,-.0021,0,0,-.67,1.36,2.03,-2.645,-6.421,.881,25.9],[-2.8101,-6.19,1.3509,69.1815,.4376,.0042,.0135,.0011,14.74,20.6,3.1416,-3.9382,0,-0,0,-.0021,0,0,-.678,1.354,2.022,-2.648,-6.367,.876,25.96],[-2.8112,-6.0823,1.3697,69.2866,.4376,.0044,.0131,8e-4,14.74,20.6,3.1416,-3.8516,0,0,0,-.0019,0,0,-.687,1.348,2.013,-2.651,-6.312,.871,26.02],[-2.8144,-5.976,1.3882,69.3903,.4376,.0047,.0128,6e-4,14.74,20.6,3.1416,-3.7649,0,0,0,-.0015,0,0,-.695,1.341,2.005,-2.654,-6.257,.867,26.09],[-2.8194,-5.8713,1.4065,69.4926,.4376,.0049,.0124,6e-4,14.74,20.6,3.1416,-3.6782,0,-0,0,-.0011,0,0,-.704,1.335,1.996,-2.658,-6.201,.862,26.15],[-2.8262,-5.7682,1.4245,69.5934,.4376,.0052,.012,8e-4,14.74,20.6,3.1416,-3.5916,0,0,0,-7e-4,0,0,-.712,1.328,1.988,-2.661,-6.144,.857,26.22],[-2.8347,-5.6668,1.4422,69.6927,.4376,.0055,.0117,.0012,14.74,20.6,3.1416,-3.5049,0,-0,0,-4e-4,0,0,-.721,1.322,1.979,-2.664,-6.087,.852,26.28],[-2.8448,-5.5674,1.4596,69.7902,.4376,.0059,.0112,.0016,14.74,20.6,3.1416,-3.4182,0,0,0,-2e-4,0,0,-.73,1.315,1.97,-2.668,-6.03,.846,26.35],[-2.8564,-5.47,1.4767,69.8858,.4363,.0063,.0107,.0018,14.74,20.6,3.1416,-3.3316,0,-0,0,-2e-4,0,0,-.739,1.308,1.961,-2.671,-5.972,.841,26.42],[-2.8694,-5.3749,1.4934,69.9795,.4296,.0068,.0101,.0019,14.74,20.6,3.1416,-3.2449,0,-0,0,-3e-4,0,0,-.748,1.302,1.952,-2.674,-5.914,.836,26.48],[-2.8836,-5.2823,1.5097,70.0709,.4127,.0073,.0092,.0017,14.74,20.6,3.1416,-3.1582,0,-0,0,-5e-4,0,0,-.757,1.295,1.943,-2.677,-5.857,.831,26.55],[-2.8988,-5.1924,1.5256,70.1599,.383,.008,.008,.0012,14.74,20.6,3.1416,-3.0716,0,-0,0,-6e-4,0,0,-.766,1.288,1.934,-2.681,-5.799,.826,26.62],[-2.915,-5.1054,1.541,70.2462,.3403,.0087,.0066,7e-4,14.74,20.6,3.1416,-2.9849,0,-0,0,-7e-4,0,0,-.774,1.282,1.926,-2.684,-5.741,.821,26.68],[-2.932,-5.0214,1.556,70.3298,.2884,.0095,.0052,0,14.74,20.6,3.1416,-2.8982,0,-0,0,-6e-4,0,0,-.783,1.275,1.917,-2.687,-5.684,.816,26.75],[-2.9468,-4.9406,1.5683,70.4105,.2315,.0103,.0038,-5e-4,14.74,20.6,3.1416,-2.8116,0,-0,0,-4e-4,0,0,-.792,1.269,1.908,-2.691,-5.627,.811,26.81],[-2.95,-4.8629,1.5708,70.4882,.1751,.0111,.0026,-.001,14.74,20.6,3.1416,-2.7249,0,-0,0,1e-4,0,0,-.801,1.262,1.899,-2.694,-5.571,.806,26.88],[-2.95,-4.7884,1.5708,70.5626,.1237,.0119,.0017,-.0013,14.74,20.6,3.1416,-2.6382,0,0,0,6e-4,0,0,-.809,1.256,1.891,-2.697,-5.515,.801,26.94],[-2.95,-4.7172,1.5708,70.6339,.0818,.0126,.001,-.0014,14.74,20.6,3.1416,-2.5516,0,0,0,.0012,0,0,-.818,1.249,1.882,-2.7,-5.46,.796,27.01],[-2.95,-4.6493,1.5708,70.7017,.0493,.0132,6e-4,-.0015,14.74,20.6,3.1416,-2.4649,0,0,0,.0017,0,0,-.826,1.243,1.874,-2.704,-5.406,.791,27.07],[-2.95,-4.5849,1.5708,70.7662,.0265,.0137,3e-4,-.0014,14.74,20.6,3.1416,-2.3782,0,-0,0,.0021,0,0,-.834,1.237,1.866,-2.707,-5.352,.787,27.13],[-2.95,-4.5239,1.5708,70.8272,.0128,.0141,1e-4,-.0012,14.74,20.6,3.1416,-2.2916,0,0,0,.0023,0,0,-.842,1.231,1.858,-2.71,-5.3,.782,27.19],[-2.95,-4.4664,1.5708,70.8847,.0052,.0144,0,-.001,14.74,20.6,3.1416,-2.2049,0,-0,0,.0023,0,0,-.85,1.225,1.85,-2.713,-5.249,.777,27.25],[-2.95,-4.4124,1.5708,70.9386,.0016,.0145,0,-8e-4,14.74,20.6,3.1416,-2.1182,0,0,0,.002,0,0,-.858,1.219,1.842,-2.715,-5.198,.773,27.31],[-2.95,-4.362,1.5708,70.989,4e-4,.0146,0,-7e-4,14.74,20.6,3.1416,-2.0316,0,0,0,.0016,0,0,-.865,1.213,1.835,-2.718,-5.15,.769,27.37],[-2.95,-4.3152,1.5708,71.0359,0,.0146,0,-5e-4,14.74,20.6,3.1416,-1.9449,0,-0,0,.0011,0,0,-.873,1.208,1.827,-2.721,-5.102,.764,27.42],[-2.95,-4.2718,1.5708,71.0792,0,.0145,0,-4e-4,14.74,20.6,3.1416,-1.8582,0,-0,0,5e-4,0,0,-.88,1.203,1.82,-2.724,-5.056,.76,27.47],[-2.95,-4.2322,1.5708,71.1189,0,.0144,0,-3e-4,14.74,20.6,3.1416,-1.7716,0,-0,0,-0,0,0,-.887,1.198,1.813,-2.726,-5.012,.756,27.52],[-2.95,-4.1968,1.5708,71.1543,0,.0146,0,-2e-4,14.74,20.6,3.1416,-1.6849,0,-0,0,-4e-4,0,0,-.893,1.193,1.807,-2.729,-4.969,.753,27.57],[-2.95,-4.1663,1.5708,71.1848,0,.0151,0,-2e-4,14.74,20.6,3.1416,-1.5982,0,-0,0,-5e-4,0,0,-.9,1.188,1.8,-2.731,-4.928,.749,27.62],[-2.95,-4.141,1.5708,71.2101,0,.0161,0,-1e-4,14.74,20.6,3.1416,-1.5116,0,-0,0,-6e-4,0,0,-.906,1.183,1.794,-2.733,-4.889,.746,27.67],[-2.95,-4.121,1.5708,71.2301,0,.0173,0,-1e-4,14.74,20.6,3.1416,-1.4249,0,-0,0,-5e-4,0,0,-.911,1.179,1.789,-2.735,-4.852,.742,27.71],[-2.95,-4.1061,1.5708,71.245,0,.0185,0,-1e-4,14.74,20.6,3.1416,-1.3382,0,0,0,-3e-4,0,0,-.917,1.175,1.783,-2.737,-4.817,.739,27.75],[-2.95,-4.096,1.5708,71.2551,0,.0195,0,-0,14.74,20.6,3.1416,-1.2516,0,0,0,-2e-4,0,0,-.922,1.171,1.778,-2.739,-4.785,.736,27.79],[-2.95,-4.0899,1.5708,71.2612,0,.02,0,-0,14.74,20.6,3.1416,-1.1649,0,0,0,-1e-4,0,0,-.926,1.168,1.774,-2.741,-4.754,.734,27.82],[-2.95,-4.087,1.5708,71.264,0,.0197,0,-0,14.74,20.6,3.1416,-1.0782,0,-0,0,-2e-4,0,0,-.931,1.165,1.769,-2.743,-4.726,.731,27.85],[-2.95,-4.0862,1.5708,71.2648,0,.0183,0,-0,14.74,20.6,3.1416,-.9916,0,0,0,-4e-4,0,0,-.934,1.162,1.766,-2.744,-4.701,.729,27.88],[-2.95,-4.0862,1.5708,71.2648,0,.0158,0,-0,14.74,20.6,3.1416,-.9049,0,-0,0,-8e-4,0,0,-.938,1.159,1.762,-2.745,-4.678,.727,27.91],[-2.95,-4.0862,1.5708,71.2648,0,.0122,0,-0,14.74,20.6,3.1416,-.8182,0,0,0,-.0012,0,0,-.941,1.157,1.759,-2.747,-4.658,.725,27.93],[-2.95,-4.0862,1.5708,71.2648,0,.0082,0,0,14.74,20.6,3.1416,-.7316,0,0,0,-.0017,0,0,-.944,1.155,1.756,-2.748,-4.641,.724,27.95],[-2.95,-4.0862,1.5708,71.2648,0,.0041,0,0,14.74,20.6,3.1416,-.6449,0,-0,0,-.002,0,0,-.946,1.153,1.754,-2.748,-4.626,.722,27.97],[-2.95,-4.0862,1.5708,71.2648,0,4e-4,0,0,14.74,20.6,3.1416,-.5582,0,-0,0,-.0022,0,0,-.948,1.152,1.752,-2.749,-4.615,.721,27.98],[-2.95,-4.0862,1.5708,71.2648,0,-.0026,0,0,14.74,20.6,3.1416,-.4716,0,-0,0,-.0021,0,0,-.949,1.151,1.751,-2.75,-4.607,.721,27.99],[-2.95,-4.0862,1.5708,71.2648,0,-.0049,0,0,14.74,20.6,3.1416,-.3849,0,-0,0,-.0018,0,0,-.95,1.15,1.75,-2.75,-4.602,.72,28],[-2.95,-4.0862,1.5708,71.2648,0,-.0062,0,0,14.74,20.6,3.1416,-.2982,0,-0,0,-.0013,0,0,-.623,1.043,2.947,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-.0068,0,0,14.74,20.6,3.1416,-.2116,0,-0,0,-7e-4,0,0,-.625,1.038,2.946,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-.0066,0,0,14.74,20.6,3.1416,-.1249,0,-0,0,-1e-4,0,0,-.627,1.031,2.943,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-.0058,0,0,14.74,20.6,3.1416,-.0382,0,0,0,5e-4,0,0,-.63,1.024,2.941,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-.0046,0,0,14.6916,20.6,3.1416,.0484,0,0,0,.001,0,0,-.634,1.016,2.938,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-.0032,0,0,14.6049,20.6,3.1416,.1351,0,0,0,.0013,0,0,-.638,1.006,2.934,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-.0018,0,0,14.5182,20.6,3.1416,.2218,0,-0,0,.0014,0,0,-.642,.996,2.931,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-5e-4,0,0,14.4316,20.6,3.1416,.3084,0,0,0,.0013,0,0,-.646,.985,2.927,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,6e-4,0,0,14.3449,20.6,3.1416,.3951,0,-0,0,.0011,0,0,-.65,.974,2.923,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,.0014,0,0,14.2582,20.6,3.1416,.4818,0,0,0,8e-4,0,0,-.655,.962,2.918,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,.0019,0,0,14.1716,20.6,3.1416,.5684,-0,-0,-0,6e-4,0,0,-.66,.95,2.914,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,.0022,0,0,14.0849,20.6,3.1416,.6551,0,-0,0,5e-4,0,0,-.665,.937,2.909,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,.0021,0,0,13.9982,20.6,3.1416,.7418,0,-0,0,5e-4,0,0,-.67,.925,2.905,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,.0019,0,0,13.9116,20.6,3.1416,.8284,-0,-0,-0,7e-4,0,0,-.675,.913,2.901,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,.0015,0,0,13.8249,20.6,3.1416,.9151,0,-0,0,.001,0,0,-.68,.9,2.896,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,.001,0,0,13.7382,20.6,3.1416,1.0018,-0,-0,-0,.0013,0,0,-.685,.888,2.892,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,5e-4,0,0,13.6516,20.6,3.1416,1.0884,-0,-0,-0,.0015,0,0,-.69,.876,2.887,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,1e-4,0,0,13.5649,20.6,3.1416,1.1751,0,-0,0,.0016,0,0,-.694,.865,2.883,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-4e-4,0,0,13.4782,20.6,3.1416,1.2618,-0,0,-0,.0016,0,0,-.698,.854,2.879,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-7e-4,0,0,13.3916,20.6,3.1416,1.3484,-0,0,-0,.0013,0,0,-.702,.844,2.876,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-9e-4,0,0,13.3049,20.6,3.1416,1.4351,-0,0,-0,8e-4,0,0,-.706,.834,2.872,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-.001,0,0,13.2182,20.6,3.1416,1.5218,-0,-0,-0,2e-4,0,0,-.71,.826,2.869,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-.001,0,0,13.1316,20.6,3.1416,1.6084,-0,0,-0,-4e-4,0,0,-.713,.819,2.867,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-9e-4,0,0,13.0449,20.6,3.1416,1.6951,0,-0,0,-.0011,0,0,-.715,.812,2.864,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-8e-4,0,0,12.9582,20.6,3.1416,1.7818,0,0,0,-.0016,0,0,-.717,.807,2.863,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-6e-4,0,0,12.8716,20.6,3.1416,1.8684,0,-0,0,-.0019,0,0,-.719,.803,2.861,-1.95,-2.9,.95,30],[-2.95,-4.0862,1.5708,71.2648,0,-5e-4,0,0,12.7849,20.6,3.1416,1.9551,0,-0,0,-.002,0,0,-2.35,-.1,.8,-2.95,-2.35,.5,38],[-2.95,-4.0862,1.5708,71.2648,0,-3e-4,0,0,12.6982,20.6,3.1416,2.0418,0,-0,0,-.0019,0,0,-2.352,-.103,.799,-2.95,-2.35,.5,38.02],[-2.95,-4.0862,1.5708,71.2648,0,-2e-4,0,0,12.6116,20.6,3.1416,2.1284,0,-0,0,-.0016,0,0,-2.356,-.108,.797,-2.95,-2.35,.5,38.05],[-2.95,-4.0862,1.5708,71.2648,0,-1e-4,0,0,12.5249,20.6,3.1416,2.2151,0,-0,0,-.0013,0,0,-2.361,-.115,.795,-2.95,-2.35,.5,38.1],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,12.4382,20.6,3.1416,2.3018,-0,-0,-0,-9e-4,0,0,-2.368,-.125,.792,-2.95,-2.35,.5,38.16],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,12.3516,20.6,3.1416,2.3884,-0,0,-0,-6e-4,0,0,-2.376,-.136,.788,-2.95,-2.35,.5,38.23],[-2.95,-4.0862,1.5708,71.2648,0,0,0,0,12.2649,20.6,3.1416,2.4751,-0,0,-0,-4e-4,0,0,-2.386,-.149,.784,-2.95,-2.35,.5,38.32],[-2.95,-4.0862,1.5708,71.2648,0,0,0,0,12.1782,20.6,3.1416,2.5618,-0,0,-0,-3e-4,0,0,-2.397,-.164,.779,-2.95,-2.35,.5,38.42],[-2.95,-4.0862,1.5708,71.2648,0,0,0,0,12.0916,20.6,3.1416,2.6484,0,0,0,-4e-4,0,0,-2.409,-.181,.774,-2.95,-2.35,.5,38.52],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,12.0049,20.6,3.1416,2.7351,0,0,0,-5e-4,0,0,-2.422,-.199,.768,-2.95,-2.35,.5,38.64],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,11.9182,20.6,3.1416,2.8218,-0,0,-0,-7e-4,0,0,-2.436,-.219,.762,-2.95,-2.35,.5,38.77],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,11.8316,20.6,3.1416,2.9084,0,0,0,-8e-4,0,0,-2.451,-.239,.755,-2.95,-2.35,.5,38.9],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,11.7449,20.6,3.1416,2.9951,0,0,0,-8e-4,0,0,-2.467,-.261,.748,-2.95,-2.35,.5,39.04],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,11.6582,20.6,3.1416,3.0818,-0,0,-0,-6e-4,0,0,-2.483,-.283,.741,-2.95,-2.35,.5,39.18],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,11.5716,20.6,3.1416,3.1684,0,0,0,-3e-4,0,0,-2.5,-.306,.733,-2.95,-2.35,.5,39.33],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,11.4849,20.6,3.1416,3.2551,-0,-0,-0,2e-4,0,0,-2.517,-.33,.726,-2.95,-2.35,.5,39.49],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,11.3982,20.6,3.1416,3.3418,-0,-0,-0,8e-4,0,0,-2.535,-.354,.718,-2.95,-2.35,.5,39.64],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,11.3116,20.6,3.1416,3.4284,0,-0,0,.0014,0,0,-2.553,-.379,.71,-2.95,-2.35,.5,39.8],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,11.2249,20.6,3.1416,3.5151,-0,-0,-0,.0019,0,0,-2.571,-.404,.702,-2.95,-2.35,.5,39.96],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,11.1382,20.6,3.1416,3.6018,-0,-0,-0,.0022,0,0,-2.588,-.429,.694,-2.95,-2.35,.5,40.12],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,11.0516,20.6,3.1416,3.6884,-0,-0,-0,.0023,0,0,-2.606,-.453,.686,-2.95,-2.35,.5,40.28],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,10.9649,20.6,3.1416,3.7751,-0,-0,-0,.0022,0,0,-2.624,-.478,.678,-2.95,-2.35,.5,40.44],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,10.8782,20.6,3.1416,3.8618,-0,-0,-0,.0018,0,0,-2.642,-.502,.67,-2.95,-2.35,.5,40.59],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,10.7916,20.6,3.1416,3.9484,0,-0,0,.0014,0,0,-2.659,-.525,.663,-2.95,-2.35,.5,40.74],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,10.7049,20.6,3.1416,4.0351,-0,-0,-0,8e-4,0,0,-2.675,-.548,.655,-2.95,-2.35,.5,40.89],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,10.6182,20.6,3.1416,4.1218,0,0,0,3e-4,0,0,-2.691,-.57,.648,-2.95,-2.35,.5,41.03],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,10.5316,20.6,3.1416,4.2084,0,0,0,-1e-4,0,0,-2.707,-.591,.642,-2.95,-2.35,.5,41.17],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,10.4449,20.6,3.1416,4.2951,0,0,0,-3e-4,0,0,-2.721,-.611,.635,-2.95,-2.35,.5,41.3],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,10.3582,20.6,3.1416,4.3818,0,0,0,-4e-4,0,0,-2.735,-.63,.629,-2.95,-2.35,.5,41.42],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,10.2716,20.6,3.1416,4.4684,0,0,0,-3e-4,0,0,-2.747,-.647,.623,-2.95,-2.35,.5,41.53],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,10.1849,20.6,3.1416,4.5551,-0,0,-0,-2e-4,0,0,-2.759,-.663,.618,-2.95,-2.35,.5,41.63],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,10.0982,20.6,3.1416,4.6418,-0,0,-0,-0,0,0,-2.769,-.677,.614,-2.95,-2.35,.5,41.73],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,10.0116,20.6,3.1416,4.7284,0,0,0,0,0,0,-2.778,-.69,.61,-2.95,-2.35,.5,41.81],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,9.9249,20.6,3.1416,4.8151,-0,0,-0,-0,0,0,-2.786,-.7,.606,-2.95,-2.35,.5,41.87],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,9.8382,20.6,3.1416,4.9018,0,0,0,-2e-4,0,0,-2.792,-.709,.604,-2.95,-2.35,.5,41.93],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,9.7516,20.6,3.1416,4.9884,0,-0,0,-6e-4,0,0,-2.796,-.715,.602,-2.95,-2.35,.5,41.97],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,9.6649,20.6,3.1416,5.0751,-0,-0,-0,-.001,0,0,-2.799,-.719,.6,-2.95,-2.35,.5,41.99],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,9.5782,20.6,3.1416,5.1618,0,-0,0,-.0015,0,0,-2.8,-.72,.6,-2.95,-2.35,.5,42],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,9.4916,20.6,3.1416,5.2484,0,-0,0,-.0019,0,0,-2.8,-.72,.6,-2.95,-2.35,.5,42],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,9.4049,20.6,3.1416,5.3351,-0,-0,-0,-.0022,0,0,-2.8,-.72,.6,-2.95,-2.35,.5,42],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,9.3182,20.6,3.1416,5.4218,0,-0,0,-.0022,0,0,-2.8,-.72,.6,-2.95,-2.35,.5,42],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,9.2316,20.6,3.1416,5.5084,0,-0,0,-.0021,0,0,-2.8,-.72,.6,-2.95,-2.35,.5,42],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,9.1449,20.6,3.1416,5.5951,-0,-0,-0,-.0017,0,0,-1.15,1,1.55,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,9.0582,20.6,3.1416,5.6818,0,-0,0,-.0011,0,0,-1.15,1,1.55,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,8.9716,20.6,3.1416,5.7684,0,0,0,-5e-4,0,0,-1.151,.999,1.55,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,8.8849,20.6,3.1416,5.8551,-0,-0,-0,1e-4,0,0,-1.152,.997,1.549,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,8.7982,20.6,3.1416,5.9418,0,0,0,7e-4,0,0,-1.153,.996,1.549,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,8.7116,20.6,3.1416,6.0284,-0,-0,-0,.001,0,0,-1.154,.994,1.549,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,8.6249,20.6,3.1416,6.1151,-0,-0,-0,.0012,0,0,-1.156,.992,1.548,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,8.5382,20.6,3.1416,6.2018,0,-0,0,.0012,0,0,-1.157,.989,1.548,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,8.4516,20.6,3.1416,6.2884,-0,0,-0,.0011,0,0,-1.159,.986,1.547,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,8.3649,20.6,3.1416,6.3751,-0,0,-0,8e-4,0,0,-1.162,.983,1.546,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,8.2782,20.6,3.1416,6.4618,2e-4,0,0,6e-4,0,0,-1.164,.979,1.545,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,8.1916,20.6,3.1416,6.5484,.0024,0,0,5e-4,0,0,-1.167,.976,1.544,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,8.1049,20.6,3.1416,6.6351,.0118,-0,2e-4,5e-4,0,0,-1.169,.972,1.544,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,8.0182,20.6,3.1416,6.7218,.0323,0,6e-4,6e-4,0,0,-1.172,.967,1.543,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,7.9316,20.6,3.1416,6.8084,.0659,-0,.0013,9e-4,0,0,-1.175,.963,1.542,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,7.8449,20.6,3.1416,6.8951,.1124,0,.0022,.0012,0,0,-1.179,.958,1.54,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,7.7582,20.6,3.1416,6.9818,.1684,-0,.0033,.0015,0,0,-1.182,.953,1.539,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,7.6716,20.5944,3.146,7.0684,.2275,0,.0045,.0017,0,0,-1.185,.948,1.538,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,7.5851,20.577,3.1591,7.1551,.2839,0,.0056,.0018,0,0,-1.189,.943,1.537,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,7.4989,20.5566,3.1736,7.2418,.3321,-0,.0067,.0016,0,0,-1.193,.938,1.536,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,7.413,20.535,3.188,7.3284,.3686,-0,.0075,.0012,0,0,-1.196,.932,1.535,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,7.3275,20.5122,3.2024,7.4151,.393,-0,.008,7e-4,0,0,-1.2,.927,1.533,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,7.2422,20.4882,3.2169,7.5018,.4062,-0,.0083,0,0,0,-1.204,.921,1.532,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,7.1574,20.4629,3.2313,7.5884,.4108,0,.0084,-7e-4,0,0,-1.208,.915,1.531,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,7.0729,20.4364,3.2458,7.6751,.4117,0,.0084,-.0012,0,0,-1.212,.909,1.529,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,6.9888,20.4087,3.2602,7.7618,.4117,0,.0085,-.0017,0,0,-1.216,.903,1.528,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,6.9051,20.3798,3.2747,7.8484,.4117,-0,.0085,-.0019,0,0,-1.22,.897,1.527,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,6.8218,20.3496,3.2891,7.9351,.4117,-0,.0085,-.0019,0,0,-1.224,.891,1.525,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,6.739,20.3182,3.3036,8.0218,.4117,0,.0085,-.0017,0,0,-1.228,.886,1.524,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,6.6566,20.2857,3.318,8.1084,.4117,0,.0085,-.0014,0,0,-1.232,.88,1.523,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,6.5747,20.252,3.3324,8.1951,.4117,-0,.0085,-.001,0,0,-1.236,.874,1.521,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,6.4933,20.2171,3.3469,8.2818,.4117,-0,.0085,-7e-4,0,0,-1.24,.868,1.52,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,6.4125,20.181,3.3613,8.3684,.4117,0,.0085,-5e-4,0,0,-1.244,.862,1.519,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,6.3321,20.1438,3.3758,8.4551,.4117,0,.0085,-4e-4,0,0,-1.248,.856,1.517,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,6.2523,20.1054,3.3902,8.5418,.4117,-0,.0085,-4e-4,0,0,-1.252,.851,1.516,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,6.1731,20.0659,3.4047,8.6284,.4117,-0,.0085,-6e-4,0,0,-1.256,.845,1.515,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,6.0944,20.0252,3.4191,8.7151,.4117,-0,.0085,-8e-4,0,0,-1.259,.84,1.514,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,6.0163,19.9834,3.4336,8.8018,.4117,-0,.0085,-.001,0,0,-1.263,.834,1.512,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,5.9389,19.9404,3.448,8.8884,.4117,0,.0085,-.001,0,0,-1.266,.829,1.511,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,5.8621,19.8964,3.4624,8.9751,.4117,0,.0085,-9e-4,0,0,-1.27,.824,1.51,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,5.7859,19.8513,3.4769,9.0618,.4117,0,.0085,-6e-4,0,0,-1.273,.82,1.509,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,5.7104,19.805,3.4913,9.1484,.4117,-0,.0085,-1e-4,0,0,-1.276,.815,1.508,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,5.6355,19.7576,3.5058,9.2351,.4117,-0,.0085,5e-4,0,0,-1.279,.811,1.507,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,5.5614,19.7092,3.5202,9.3218,.4117,0,.0085,.0011,0,0,-1.282,.806,1.506,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,5.4879,19.6598,3.5347,9.4084,.4117,0,.0085,.0016,0,0,-1.285,.803,1.505,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,5.4152,19.6092,3.5491,9.4951,.4117,-0,.0085,.0021,0,0,-1.287,.799,1.504,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,5.3432,19.5576,3.5636,9.5818,.4117,-0,.0085,.0023,0,0,-1.289,.795,1.504,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,5.272,19.505,3.578,9.6684,.4117,0,.0085,.0023,0,0,-1.292,.792,1.503,-2.15,-4.3,.92,26],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,5.2015,19.4514,3.5924,9.7551,.4117,0,.0085,.002,0,0,-10.4,-9.2,1.75,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,5.1318,19.3967,3.6069,9.8418,.4117,-0,.0085,.0016,0,0,-10.399,-9.199,1.75,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,5.063,19.3411,3.6213,9.9284,.4117,-0,.0085,.0011,0,0,-10.396,-9.197,1.75,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.9949,19.2845,3.6358,10.0151,.4117,-0,.0085,6e-4,0,0,-10.393,-9.194,1.749,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.9276,19.2269,3.6502,10.1018,.4117,-0,.0085,2e-4,0,0,-10.388,-9.19,1.749,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.8612,19.1683,3.6647,10.1884,.4117,0,.0085,-1e-4,0,0,-10.383,-9.185,1.749,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.7957,19.1087,3.6791,10.2751,.4117,0,.0085,-2e-4,0,0,-10.376,-9.179,1.748,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.731,19.0483,3.6936,10.3618,.4117,0,.0085,-2e-4,.001,0,-10.368,-9.173,1.748,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.6672,18.9869,3.708,10.4484,.4117,-0,.0085,-1e-4,.003,0,-10.36,-9.166,1.747,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.6043,18.9245,3.7224,10.5351,.4117,-0,.0085,1e-4,.007,0,-10.351,-9.158,1.746,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.5422,18.8613,3.7369,10.6218,.4117,0,.0085,2e-4,.014,0,-10.34,-9.149,1.746,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.4811,18.7972,3.7513,10.7084,.4117,0,.0085,2e-4,.025,0,-10.329,-9.14,1.745,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.421,18.7322,3.7658,10.7951,.4117,-0,.0085,0,.04,0,-10.318,-9.13,1.744,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.3618,18.6664,3.7802,10.8818,.4117,-0,.0085,-3e-4,.059,0,-10.305,-9.119,1.743,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.3035,18.5997,3.7947,10.9684,.4117,0,.0085,-8e-4,.083,0,-10.292,-9.108,1.742,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.2462,18.5322,3.8091,11.0551,.4117,0,.0085,-.0013,.111,0,-10.279,-9.096,1.741,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.1899,18.4638,3.8236,11.1418,.4117,-0,.0085,-.0017,.144,0,-10.264,-9.084,1.74,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.1346,18.3946,3.838,11.2284,.4117,-0,.0085,-.0021,.181,0,-10.25,-9.071,1.739,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.0803,18.3247,3.8524,11.3151,.4117,-0,.0085,-.0023,.223,0,-10.234,-9.058,1.738,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,4.027,18.254,3.8669,11.4018,.4117,-0,.0085,-.0022,.269,0,-10.219,-9.044,1.737,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.9748,18.1825,3.8813,11.4884,.4117,0,.0085,-.0019,.319,0,-10.202,-9.031,1.736,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.9235,18.1102,3.8958,11.5751,.4117,0,.0085,-.0015,.372,0,-10.186,-9.016,1.735,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.8733,18.0373,3.9102,11.6618,.4117,0,.0085,-9e-4,.429,0,-10.169,-9.002,1.734,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.8242,17.9636,3.9247,11.7484,.4117,-0,.0085,-3e-4,.488,0,-10.152,-8.987,1.732,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.7762,17.8892,3.9391,11.8351,.4117,-0,.0085,3e-4,.55,0,-10.135,-8.972,1.731,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.7292,17.8141,3.9536,11.9218,.4117,0,.0085,8e-4,.613,0,-10.117,-8.957,1.73,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.6833,17.7384,3.968,12.0084,.4117,0,.0085,.001,.678,0,-10.099,-8.942,1.729,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.6386,17.662,3.9824,12.0951,.4117,-0,.0085,.0011,.743,0,-10.081,-8.927,1.727,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.5949,17.5849,3.9969,12.1818,.4117,-0,.0085,.001,.808,0,-10.063,-8.912,1.726,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.5523,17.5073,4.0113,12.2684,.4117,0,.0085,8e-4,.873,0,-10.046,-8.896,1.725,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.5109,17.429,4.0258,12.3551,.4117,0,.0085,6e-4,.937,0,-10.028,-8.881,1.723,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.4706,17.3501,4.0402,12.4418,.4117,-0,.0085,4e-4,1,0,-10.01,-8.865,1.722,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.4315,17.2707,4.0547,12.5284,.4117,-0,.0085,4e-4,1.06,0,-9.992,-8.85,1.721,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.3934,17.1908,4.0691,12.6151,.4117,-0,.0085,5e-4,1.118,0,-9.974,-8.835,1.72,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.3566,17.1102,4.0836,12.7018,.4117,-0,.0085,8e-4,1.173,0,-9.957,-8.82,1.718,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.3209,17.0291,4.098,12.7884,.4117,0,.0085,.0011,1.225,0,-9.94,-8.805,1.717,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.2864,16.9476,4.1124,12.8751,.4117,0,.0085,.0015,1.273,0,-9.923,-8.791,1.716,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.2531,16.8656,4.1269,12.9618,.4117,0,.0085,.0017,1.317,0,-9.906,-8.776,1.715,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.221,16.783,4.1413,13.0484,.4117,-0,.0085,.0019,1.357,0,-9.89,-8.762,1.714,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.1901,16.7,4.1558,13.1351,.4117,-0,.0085,.0018,1.392,0,-9.874,-8.749,1.712,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.1603,16.6166,4.1702,13.2218,.4117,0,.0085,.0015,1.422,0,-9.858,-8.735,1.711,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.1318,16.5328,4.1847,13.3084,.4117,0,.0085,.0011,1.448,0,-9.843,-8.723,1.71,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.1045,16.4485,4.1991,13.3951,.4117,-0,.0085,4e-4,1.469,0,-9.828,-8.71,1.709,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.0784,16.3639,4.2136,13.4818,.4117,-0,.0085,-2e-4,1.486,0,-9.814,-8.698,1.708,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.0535,16.2789,4.228,13.5684,.4117,0,.0085,-9e-4,1.499,0,-9.801,-8.687,1.707,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.0299,16.1936,4.2424,13.6551,.4117,0,.0085,-.0014,1.508,0,-9.788,-8.676,1.706,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,3.0075,16.1079,4.2569,13.7418,.4117,-0,.0085,-.0017,1.514,0,-9.776,-8.665,1.705,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,0,2.9863,16.0219,4.2713,13.8284,.4117,-0,.0085,-.0018,1.517,0,-9.765,-8.656,1.705,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,-0,2.9664,15.9356,4.2858,13.9151,.4117,-0,.0085,-.0017,1.518,0,-9.754,-8.647,1.704,-2.2,-1.2,1.75,30],[-2.95,-4.0862,1.5708,71.2648,0,-0,0,-0,2.9478,15.8491,4.3002,14.0018,.4117,-0,.0085,-.0015,1.518,0,-9.745,-8.638,1.703,-2.2,-1.2,1.75,30],[-2.95,-4.0861,1.5708,71.2649,0,-0,0,-0,2.9303,15.7622,4.3147,14.0884,.4117,0,.0085,-.0011,1.526,0,-9.736,-8.631,1.703,-2.2,-1.2,1.75,30],[-2.95,-4.0855,1.5708,71.2656,0,-3e-4,0,-0,2.9142,15.6752,4.3291,14.1751,.4117,0,.0085,-8e-4,1.53,0,-9.728,-8.624,1.702,-2.2,-1.2,1.75,30],[-2.95,-4.0837,1.5708,71.2673,0,-8e-4,0,-0,2.8993,15.5879,4.3436,14.2618,.4117,0,.0085,-6e-4,1.53,0,-9.721,-8.618,1.701,-2.2,-1.2,1.75,30],[-2.95,-4.0805,1.5708,71.2705,0,-.0017,0,-0,2.8857,15.5004,4.358,14.3484,.4117,-0,.0085,-5e-4,1.529,0,-9.714,-8.612,1.701,-2.2,-1.2,1.75,30],[-2.95,-4.0755,1.5708,71.2756,0,-.003,0,-0,2.8733,15.4127,4.3724,14.4351,.4117,-0,.0085,-5e-4,1.525,0,-9.709,-8.608,1.701,-2.2,-1.2,1.75,30],[-2.95,-4.0682,1.5708,71.2828,0,-.0046,0,-0,2.8621,15.3248,4.3869,14.5218,.4117,0,.0085,-6e-4,1.521,0,-9.705,-8.605,1.7,-2.2,-1.2,1.75,30],[-2.95,-4.0585,1.5708,71.2925,0,-.0063,0,-1e-4,2.8523,15.2368,4.4013,14.6084,.4117,0,.0085,-9e-4,1.518,0,-9.702,-8.602,1.7,-2.2,-1.2,1.75,30],[-2.95,-4.0461,1.5708,71.3049,0,-.0081,0,-1e-4,2.8438,15.1487,4.4158,14.6951,.4117,-0,.0085,-.0011,1.515,0,-9.701,-8.601,1.7,-2.2,-1.2,1.75,30],[-2.95,-4.0309,1.5708,71.3201,0,-.0099,0,-1e-4,2.8365,15.0604,4.4302,14.7818,.4117,-0,.0085,-.0012,1.514,0,-6.3,-14.5,4.3,-2.965,-2.831,1,29],[-2.95,-4.0128,1.5708,71.3382,0,-.0115,0,-1e-4,2.8304,14.9721,4.4447,14.8684,.4117,0,.0085,-.0011,1.514,0,-6.299,-14.498,4.3,-2.965,-2.813,1,29],[-2.95,-3.9918,1.5708,71.3593,0,-.0127,0,-1e-4,2.8257,14.8836,4.4591,14.9551,.4117,0,.0085,-9e-4,1.515,0,-6.297,-14.491,4.299,-2.965,-2.792,1,29],[-2.95,-3.9677,1.5708,71.3833,0,-.0137,0,-1e-4,2.8223,14.7952,4.4736,15.0418,.4117,-0,.0085,-5e-4,1.516,0,-6.294,-14.481,4.299,-2.965,-2.768,1,29],[-2.95,-3.9408,1.5708,71.4102,0,-.0142,0,-2e-4,2.8201,14.7066,4.488,15.1284,.4117,-0,.0085,1e-4,1.518,0,-6.289,-14.466,4.298,-2.965,-2.741,1,29],[-2.95,-3.9112,1.5708,71.4399,0,-.0143,0,-2e-4,2.8192,14.6181,4.5024,15.2151,.4117,-0,.0085,7e-4,1.519,0,-6.282,-14.447,4.297,-2.965,-2.711,.999,29],[-2.95,-3.879,1.5708,71.472,0,-.014,0,-2e-4,2.8196,14.5295,4.5169,15.3018,.4117,-0,.0085,.0013,1.52,0,-6.275,-14.425,4.295,-2.965,-2.679,.999,29],[-2.95,-3.8445,1.5708,71.5066,0,-.0133,0,-3e-4,2.8212,14.441,4.5313,15.3884,.4117,0,.0085,.0018,1.52,0,-6.266,-14.398,4.294,-2.965,-2.644,.999,29],[-2.95,-3.8074,1.5708,71.5436,0,-.0124,0,-4e-4,2.8241,14.3525,4.5458,15.4751,.4117,0,.0085,.0021,1.52,0,-6.255,-14.368,4.292,-2.965,-2.607,.999,29],[-2.95,-3.7679,1.5708,71.5832,0,-.0114,0,-4e-4,2.8284,14.264,4.5602,15.5618,.4117,0,.0085,.0023,1.52,0,-6.244,-14.334,4.29,-2.965,-2.568,.998,29],[-2.95,-3.7258,1.5708,71.6253,0,-.0105,0,-5e-4,2.8339,14.1756,4.5747,15.6484,.4117,-0,.0085,.0021,1.519,0,-6.231,-14.296,4.287,-2.965,-2.526,.998,29],[-2.95,-3.681,1.5708,71.6701,0,-.0098,0,-5e-4,2.8406,14.0873,4.5891,15.7351,.4117,-0,.0085,.0018,1.519,0,-6.217,-14.255,4.285,-2.965,-2.481,.997,29],[-2.95,-3.6334,1.5708,71.7177,0,-.0093,0,-6e-4,2.8486,13.9991,4.6036,15.8218,.4117,0,.0085,.0014,1.518,0,-6.202,-14.21,4.282,-2.965,-2.433,.997,29],[-2.95,-3.5831,1.5708,71.768,-0,-.009,-0,-6e-4,2.858,13.9111,4.618,15.9084,.4113,0,.0084,9e-4,1.518,0,-6.186,-14.162,4.279,-2.965,-2.383,.996,29],[-2.95,-3.5299,1.5708,71.8212,-0,-.009,-0,-5e-4,2.8686,13.8232,4.6324,15.9951,.4082,-0,.0084,4e-4,1.518,0,-6.169,-14.111,4.276,-2.965,-2.33,.996,29],[-2.95,-3.4739,1.5708,71.8772,-0,-.0092,-0,-4e-4,2.8804,13.7354,4.6469,16.0818,.3984,-0,.0081,1e-4,1.518,0,-6.15,-14.056,4.273,-2.965,-2.274,.995,29],[-2.95,-3.415,1.5708,71.9361,-0,-.0096,-0,-3e-4,2.8935,13.6478,4.6613,16.1684,.3781,-0,.0077,-1e-4,1.518,0,-6.131,-13.999,4.269,-2.965,-2.215,.994,29],[-2.95,-3.3532,1.5708,71.9978,-0,-.01,-0,-0,2.908,13.5604,4.6758,16.2551,.3451,0,.007,-1e-4,1.518,0,-6.11,-13.938,4.265,-2.965,-2.153,.994,29],[-2.95,-3.2886,1.5708,72.0624,-0,-.0105,-0,3e-4,2.9236,13.4733,4.6902,16.3418,.3004,-0,.006,0,1.518,0,-6.089,-13.874,4.261,-2.965,-2.089,.993,29],[-2.95,-3.2212,1.5708,72.1299,-0,-.0109,-0,7e-4,2.9403,13.3864,4.7045,16.4284,.2463,-0,.0049,2e-4,1.519,0,-6.066,-13.807,4.257,-2.965,-2.021,.992,29],[-2.95,-3.1509,1.5708,72.2002,-0,-.0113,-0,.0012,2.9495,13.2996,4.712,16.5151,.1873,0,.0037,3e-4,1.519,0,-6.043,-13.737,4.253,-2.965,-1.951,.991,29],[-2.95,-3.0778,1.5708,72.2732,-0,-.0116,-0,.0016,2.95,13.213,4.7124,16.6018,.1299,-0,.0025,3e-4,1.519,0,-6.018,-13.665,4.248,-2.965,-1.878,.991,29],[-2.95,-3.002,1.5708,72.349,-0,-.0117,-0,.0019,2.95,13.1263,4.7124,16.6884,.0798,-0,.0015,2e-4,1.519,0,-5.993,-13.59,4.244,-2.965,-1.802,.99,29],[-2.95,-2.9236,1.5708,72.4275,-0,-.0117,-0,.0021,2.95,13.0396,4.7124,16.7751,.0412,-0,8e-4,-0,1.519,0,-5.967,-13.512,4.239,-2.965,-1.724,.989,29],[-2.95,-2.8425,1.5708,72.5086,0,-.0116,0,.0021,2.95,12.953,4.7124,16.8618,.017,0,3e-4,-5e-4,1.519,0,-5.94,-13.432,4.234,-2.965,-1.643,.988,29],[-2.95,-2.7589,1.5708,72.5921,0,-.0113,0,.002,2.95,12.8663,4.7124,16.9484,.0046,-0,1e-4,-.001,1.518,0,-5.912,-13.349,4.229,-2.965,-1.559,.987,29],[-2.95,-2.6729,1.5708,72.6781,0,-.0109,0,.0016,2.95,12.7796,4.7124,17.0351,5e-4,-0,0,-.0015,1.518,0,-5.883,-13.264,4.224,-2.965,-1.473,.986,29],[-2.95,-2.5846,1.5708,72.7664,0,-.0104,0,.0011,2.95,12.693,4.7124,17.1218,0,-0,0,-.002,1.518,0,-5.854,-13.176,4.218,-2.965,-1.385,.985,29],[-2.95,-2.4941,1.5708,72.8569,0,-.0098,0,6e-4,2.95,12.6063,4.7124,17.2084,0,0,0,-.0022,1.518,0,-5.824,-13.087,4.213,-2.965,-1.294,.984,29],[-2.95,-2.4016,1.5708,72.9495,0,-.0092,0,1e-4,2.95,12.5196,4.7124,17.2951,0,0,0,-.0023,1.518,0,-5.793,-12.995,4.207,-2.965,-1.202,.983,29],[-2.95,-2.3071,1.5708,73.044,0,-.0085,0,-2e-4,2.95,12.433,4.7124,17.3818,0,-0,0,-.0022,1.518,0,-5.761,-12.901,4.201,-2.965,-1.107,.982,29],[-2.95,-2.2108,1.5708,73.1403,0,-.0079,0,-3e-4,2.95,12.3463,4.7124,17.4684,0,0,0,-.0018,1.518,0,-5.729,-12.805,4.195,-2.965,-1.011,.981,29],[-2.95,-2.1129,1.5708,73.2382,0,-.0072,0,-2e-4,2.95,12.2596,4.7124,17.5551,0,0,0,-.0012,1.518,0,-5.696,-12.707,4.189,-2.965,-.913,.98,29],[-2.95,-2.0135,1.5708,73.3376,0,-.0065,0,0,2.95,12.173,4.7124,17.6418,0,0,0,-6e-4,1.518,0,-5.662,-12.608,4.183,-2.965,-.813,.979,29],[-2.95,-1.9128,1.5708,73.4382,0,-.0058,0,2e-4,2.95,12.0863,4.7124,17.7284,0,-0,0,-1e-4,1.518,0,-5.628,-12.506,4.177,-2.965,-.713,.978,29],[-2.95,-1.8109,1.5708,73.5402,0,-.0051,0,2e-4,2.95,11.9996,4.7124,17.8151,0,0,0,4e-4,1.518,0,-5.593,-12.403,4.17,-2.965,-.611,.976,29],[-2.95,-1.7077,1.5708,73.6433,0,-.0046,0,-0,2.95,11.913,4.7124,17.9018,0,-0,0,8e-4,1.518,0,-5.558,-12.299,4.164,-2.965,-.508,.975,29],[-2.95,-1.6033,1.5708,73.7477,0,-.0041,0,-6e-4,2.95,11.8263,4.7124,17.9884,0,0,0,9e-4,1.518,0,-5.522,-12.193,4.157,-2.965,-.403,.974,29],[-2.95,-1.4977,1.5708,73.8533,0,-.0038,0,-.0013,2.95,11.7396,4.7124,18.0751,0,-0,0,9e-4,1.518,0,-5.486,-12.085,4.151,-2.965,-.298,.973,29],[-2.95,-1.391,1.5708,73.9601,0,-.0036,0,-.0021,2.95,11.653,4.7124,18.1618,0,0,0,7e-4,1.518,0,-5.449,-11.976,4.144,-2.965,-.191,.972,29],[-2.95,-1.283,1.5708,74.068,0,-.0035,0,-.0027,2.95,11.5663,4.7124,18.2484,0,-0,0,5e-4,1.518,0,-5.412,-11.866,4.137,-2.965,-.083,.97,29],[-2.95,-1.1739,1.5708,74.1771,0,-.0036,0,-.0029,2.95,11.4796,4.7124,18.3351,0,-0,0,4e-4,1.518,0,-5.374,-11.754,4.13,-2.965,.026,.969,29],[-2.95,-1.0637,1.5708,74.2873,0,-.0036,0,-.0027,2.95,11.393,4.7124,18.4218,0,0,0,3e-4,1.518,0,-5.337,-11.642,4.123,-2.965,.136,.968,29],[-2.95,-.9524,1.5708,74.3986,0,-.0037,0,-.002,2.95,11.3063,4.7124,18.5084,0,0,0,4e-4,1.518,0,-5.298,-11.528,4.116,-2.965,.248,.967,29],[-2.95,-.84,1.5708,74.511,0,-.0039,0,-.001,2.95,11.2196,4.7124,18.5951,0,0,0,6e-4,1.518,0,-5.26,-11.413,4.109,-2.965,.36,.965,29],[-2.95,-.7266,1.5708,74.6245,0,-.004,0,1e-4,2.95,11.133,4.7124,18.6818,0,-0,0,.001,1.518,0,-5.221,-11.298,4.102,-2.965,.473,.964,29],[-2.95,-.6122,1.5708,74.7389,0,-.0041,0,9e-4,2.95,11.0463,4.7124,18.7684,0,0,0,.0014,1.518,0,-5.181,-11.181,4.095,-2.965,.588,.963,29],[-2.95,-.4967,1.5708,74.8544,0,-.0041,0,.0014,2.95,10.9596,4.7124,18.8551,0,-0,0,.0017,1.518,0,-5.142,-11.064,4.088,-2.965,.703,.961,29],[-2.95,-.3802,1.5708,74.9708,0,-.0041,0,.0014,2.95,10.873,4.7124,18.9418,0,0,0,.0019,1.518,0,-5.102,-10.947,4.08,-2.965,.82,.96,29],[-2.95,-.2628,1.5708,75.0882,0,-.004,0,.0011,2.95,10.7863,4.7124,19.0284,0,-0,0,.002,1.518,0,-5.062,-10.828,4.073,-2.965,.937,.959,29],[-2.95,-.1445,1.5708,75.2065,0,-.004,0,8e-4,2.95,10.6996,4.7124,19.1151,0,0,0,.0018,1.518,0,-5.022,-10.709,4.066,-2.965,1.055,.957,29],[-2.95,-.0253,1.5708,75.3258,0,-.0038,0,6e-4,2.95,10.613,4.7124,19.2018,0,-0,0,.0014,1.518,0,-4.982,-10.59,4.058,-2.965,1.175,.956,29],[-2.95,.0948,1.5708,75.4458,0,-.0037,0,7e-4,2.95,10.5263,4.7124,19.2884,0,-0,0,9e-4,1.518,0,-4.942,-10.47,4.051,-2.965,1.295,.955,29],[-2.95,.2157,1.5708,75.5668,0,-.0035,0,.0013,2.95,10.4396,4.7124,19.3751,0,-0,0,2e-4,1.518,0,-4.901,-10.35,4.044,-2.965,1.416,.953,29],[-2.95,.3374,1.5708,75.6885,0,-.0033,0,.002,2.95,10.353,4.7124,19.4618,0,0,0,-5e-4,1.518,0,-4.861,-10.23,4.036,-2.965,1.537,.952,29],[-2.95,.4599,1.5708,75.811,0,-.0031,0,.0025,2.95,10.2663,4.7124,19.5484,0,-0,0,-.001,1.518,0,-4.82,-10.11,4.029,-2.965,1.66,.951,29],[-2.95,.5832,1.5708,75.9343,-0,-.0029,-0,.0027,2.95,10.1796,4.7124,19.6351,0,-0,0,-.0014,1.518,0,-4.78,-9.99,4.021,-2.965,1.783,.949,29],[-2.95,.7072,1.5708,76.0583,-0,-.0028,-0,.0022,2.95,10.093,4.7124,19.7218,0,0,0,-.0017,1.518,0,-4.739,-9.87,4.014,-2.965,1.907,.948,29],[-2.95,.8319,1.5708,76.1829,-0,-.0026,-0,.0011,2.95,10.0063,4.7124,19.8084,0,0,0,-.0017,1.518,0,-4.699,-9.75,4.006,-2.965,2.032,.947,29],[-2.95,.9572,1.5708,76.3082,-0,-.0024,-0,-3e-4,2.95,9.9196,4.7124,19.8951,0,0,0,-.0015,1.518,0,-4.658,-9.63,3.999,-2.965,2.157,.945,29],[-2.95,1.0831,1.5708,76.4342,-0,-.0023,-0,-.0016,2.95,9.833,4.7124,19.9818,0,-0,0,-.0012,1.518,0,-4.618,-9.51,3.992,-2.965,2.283,.944,29],[-2.95,1.2096,1.5708,76.5607,0,-.0022,0,-.0024,2.95,9.7463,4.7124,20.0684,0,0,0,-9e-4,1.518,0,-4.578,-9.391,3.984,-2.965,2.41,.943,29],[-2.95,1.3367,1.5708,76.6878,0,-.0021,0,-.0026,2.95,9.6596,4.7124,20.1551,0,0,0,-7e-4,1.518,0,-4.538,-9.272,3.977,-2.965,2.537,.941,29],[-2.95,1.4643,1.5708,76.8153,0,-.0019,0,-.0022,2.95,9.573,4.7124,20.2418,0,0,0,-5e-4,1.518,0,-4.498,-9.153,3.97,-2.965,2.664,.94,29],[-2.95,1.5923,1.5708,76.9434,0,-.0018,0,-.0016,2.95,9.4863,4.7124,20.3284,0,-0,0,-5e-4,1.518,0,-4.458,-9.036,3.962,-2.965,2.792,.939,29],[-2.95,1.7208,1.5708,77.0719,0,-.0017,0,-9e-4,2.95,9.3996,4.7124,20.4151,0,0,0,-7e-4,1.518,0,-4.419,-8.919,3.955,-2.965,2.921,.937,29],[-2.95,1.8497,1.5708,77.2008,0,-.0016,0,-7e-4,2.95,9.313,4.7124,20.5018,0,-0,0,-9e-4,1.518,0,-4.379,-8.802,3.948,-2.965,3.05,.936,29],[-2.95,1.979,1.5708,77.3301,0,-.0015,0,-9e-4,2.95,9.2263,4.7124,20.5884,0,-0,0,-.0011,1.518,0,-4.34,-8.687,3.941,-2.965,3.179,.935,29],[-2.95,2.1086,1.5708,77.4597,0,-.0013,0,-.0014,2.95,9.1396,4.7124,20.6751,0,-0,0,-.0013,1.518,0,-4.302,-8.572,3.934,-2.965,3.309,.933,29],[-2.95,2.2385,1.5708,77.5895,0,-.0012,0,-.0017,2.95,9.053,4.7124,20.7618,0,0,0,-.0013,1.518,0,-4.263,-8.458,3.927,-2.965,3.438,.932,29],[-2.95,2.3686,1.5708,77.7197,0,-.0011,0,-.0017,2.95,8.9663,4.7124,20.8484,0,-0,0,-.0012,1.518,0,-4.226,-8.346,3.92,-2.965,3.569,.931,29],[-2.95,2.499,1.5708,77.85,0,-9e-4,0,-9e-4,2.95,8.8796,4.7124,20.9351,0,-0,0,-9e-4,1.518,0,-4.188,-8.234,3.913,-2.965,3.699,.93,29],[-2.95,2.6296,1.5708,77.9806,0,-8e-4,0,3e-4,2.95,8.793,4.7124,21.0218,0,0,0,-3e-4,1.518,0,-4.151,-8.124,3.906,-2.965,3.83,.928,29],[-2.95,2.7604,1.5708,78.1115,0,-7e-4,0,.0018,2.95,8.7063,4.7124,21.1084,0,0,0,3e-4,1.518,0,-4.114,-8.015,3.899,-2.965,3.96,.927,29],[-2.95,2.8915,1.5708,78.2426,0,-7e-4,0,.0029,2.95,8.6196,4.7124,21.1951,0,0,0,9e-4,1.518,0,-4.078,-7.907,3.893,-2.965,4.092,.926,29],[-2.95,3.0228,1.5708,78.3739,0,-6e-4,0,.0034,2.95,8.533,4.7124,21.2818,0,-0,0,.0015,1.518,0,-4.042,-7.801,3.886,-2.965,4.223,.925,29],[-2.95,3.1544,1.5708,78.5054,0,-6e-4,0,.0031,2.95,8.4463,4.7124,21.3684,0,0,0,.0019,1.518,0,-4.007,-7.697,3.88,-2.965,4.354,.924,29],[-2.95,3.2861,1.5708,78.6372,0,-6e-4,0,.0022,2.95,8.3596,4.7124,21.4551,0,0,0,.0022,1.518,0,-3.972,-7.594,3.873,-2.965,4.486,.922,29],[-2.95,3.4181,1.5708,78.7692,0,-6e-4,0,.0011,2.95,8.273,4.7124,21.5418,0,0,0,.0022,1.518,0,-3.938,-7.492,3.867,-2.965,4.618,.921,29],[-2.95,3.5503,1.5708,78.9014,0,-7e-4,0,2e-4,2.95,8.1863,4.7124,21.6284,0,-0,0,.0019,1.518,0,-3.904,-7.393,3.861,-2.965,4.75,.92,29],[-2.95,3.6827,1.5708,79.0338,0,-7e-4,0,-1e-4,2.95,8.0996,4.7124,21.7151,0,0,0,.0016,1.518,0,-3.871,-7.295,3.855,-2.965,4.883,.919,29],[-2.95,3.8153,1.5708,79.1664,0,-7e-4,0,0,2.95,8.013,4.7124,21.8018,-0,-0,-0,.0011,1.518,0,-3.839,-7.199,3.849,-2.965,5.015,.918,29],[-2.95,3.9481,1.5708,79.2992,0,-8e-4,0,4e-4,2.95,7.9263,4.7124,21.8884,-0,-0,-0,7e-4,1.516,0,-3.807,-7.105,3.843,-2.965,5.148,.917,29],[-2.95,4.0811,1.5708,79.4322,0,-8e-4,0,5e-4,2.95,7.8396,4.7124,21.9751,-0,-0,-0,3e-4,1.512,0,-3.776,-7.013,3.837,-2.965,5.281,.916,29],[-2.95,4.2143,1.5708,79.5654,0,-8e-4,0,2e-4,2.95,7.753,4.7124,22.0618,-0,0,-0,1e-4,1.505,0,-3.746,-6.924,3.832,-2.965,5.414,.915,29],[-2.95,4.3477,1.5708,79.6988,0,-8e-4,0,-8e-4,2.95,7.6663,4.7124,22.1484,-0,-0,-0,1e-4,1.496,0,-3.717,-6.836,3.826,-2.965,5.548,.914,29],[-2.95,4.4813,1.5708,79.8324,0,-8e-4,0,-.002,2.95,7.5796,4.7124,22.2351,-0,-0,-0,1e-4,1.482,0,-3.688,-6.751,3.821,-2.965,5.681,.913,29],[-2.95,4.615,1.5708,79.9661,-0,-7e-4,-0,-.0031,2.95,7.493,4.7124,22.3218,-0,0,-0,3e-4,1.465,0,-3.66,-6.668,3.816,-2.965,5.815,.912,29],[-2.95,4.749,1.5708,80.1,-0,-7e-4,-0,-.0036,2.95,7.4063,4.7124,22.4084,0,0,0,4e-4,1.443,0,-3.633,-6.588,3.811,-2.965,5.949,.911,29],[-2.95,4.8831,1.5708,80.2342,-0,-7e-4,-0,-.0032,2.95,7.3196,4.7124,22.4951,0,0,0,5e-4,1.417,0,-3.607,-6.51,3.806,-2.965,6.083,.91,29],[-2.95,5.0174,1.5708,80.3684,-0,-6e-4,-0,-.0021,2.95,7.233,4.7124,22.5818,0,-0,0,5e-4,1.387,0,-3.582,-6.435,3.802,-2.965,6.217,.909,29],[-2.95,5.1518,1.5708,80.5029,-0,-6e-4,-0,-7e-4,2.95,7.1463,4.7124,22.6684,0,0,0,2e-4,1.352,0,-3.557,-6.363,3.797,-2.965,6.352,.909,29],[-2.95,5.2864,1.5708,80.6374,0,-6e-4,0,6e-4,2.95,7.0596,4.7124,22.7551,0,0,0,-2e-4,1.314,0,-3.534,-6.293,3.793,-2.965,6.486,.908,29],[-2.95,5.4211,1.5708,80.7722,0,-6e-4,0,.0013,2.95,6.973,4.7124,22.8418,-0,0,-0,-7e-4,1.271,0,-3.511,-6.226,3.789,-2.965,6.621,.907,29],[-2.95,5.556,1.5708,80.9071,0,-5e-4,0,.0013,2.95,6.8863,4.7124,22.9284,-0,-0,-0,-.0012,1.224,0,-3.49,-6.162,3.785,-2.965,6.756,.906,29],[-2.95,5.691,1.5708,81.0421,0,-5e-4,0,.001,2.95,6.7996,4.7124,23.0151,-0,0,-0,-.0017,1.174,0,-3.469,-6.101,3.781,-2.965,6.891,.906,29],[-2.95,5.8262,1.5708,81.1773,0,-5e-4,0,6e-4,2.95,6.713,4.7124,23.1018,-0,-0,-0,-.0021,1.121,0,-3.45,-6.044,3.777,-2.965,7.026,.905,29],[-2.95,5.9615,1.5708,81.3126,0,-5e-4,0,6e-4,2.95,6.6263,4.7124,23.1884,-0,-0,-0,-.0023,1.065,0,-3.431,-5.989,3.774,-2.965,7.162,.904,29],[-2.95,6.0969,1.5708,81.448,0,-5e-4,0,.0011,2.95,6.5396,4.7124,23.2751,-0,-0,-0,-.0023,1.007,0,-3.414,-5.938,3.771,-2.965,7.297,.904,29],[-2.95,6.2325,1.5708,81.5835,0,-4e-4,0,.002,2.95,6.453,4.7124,23.3618,-0,0,-0,-.002,.947,0,-3.398,-5.89,3.768,-2.965,7.432,.903,29],[-2.95,6.3681,1.5708,81.7192,0,-4e-4,0,.0028,2.95,6.3664,4.7124,23.4484,-0,0,-0,-.0016,.885,0,-3.383,-5.845,3.765,-2.965,7.568,.903,29],[-2.95,6.5039,1.5708,81.855,0,-4e-4,0,.0031,2.95,6.28,4.7124,23.5347,-0,1e-4,-0,-.001,.822,0,-3.369,-5.804,3.763,-2.965,7.704,.902,29],[-2.95,6.6398,1.5708,81.9908,0,-4e-4,0,.0025,2.95,6.1942,4.7124,23.6206,0,4e-4,0,-4e-4,.759,0,-3.356,-5.766,3.76,-2.965,7.84,.902,29],[-2.95,6.7757,1.5708,82.1268,0,-4e-4,0,.0013,2.95,6.1091,4.7124,23.7057,0,9e-4,0,1e-4,.696,0,-3.345,-5.732,3.758,-2.965,7.976,.901,29],[-2.95,6.9118,1.5708,82.2628,0,-4e-4,0,-4e-4,2.95,6.025,4.7124,23.7898,0,.0015,0,5e-4,.633,0,-3.334,-5.702,3.756,-2.965,8.112,.901,29],[-2.95,7.0479,1.5708,82.399,0,-3e-4,0,-.0017,2.95,5.942,4.7124,23.8727,0,.0023,0,6e-4,.572,0,-3.325,-5.675,3.755,-2.965,8.248,.901,29],[-2.95,7.1841,1.5708,82.5352,0,-3e-4,0,-.0025,2.95,5.8604,4.7124,23.9543,-0,.0033,-0,7e-4,.511,0,-3.318,-5.653,3.753,-2.965,8.384,.901,29],[-2.95,7.3204,1.5708,82.6715,0,-3e-4,0,-.0025,2.95,5.7804,4.7124,24.0344,-0,.0043,-0,6e-4,.453,0,-3.311,-5.634,3.752,-2.965,8.52,.9,29],[-2.95,7.4568,1.5708,82.8079,0,-3e-4,0,-.0019,2.95,5.702,4.7124,24.1127,0,.0054,0,5e-4,.397,0,-3.306,-5.619,3.751,-2.965,8.657,.9,29],[-2.95,7.5932,1.5708,82.9443,0,-3e-4,0,-.0012,2.95,5.6255,4.7124,24.1893,-0,.0064,-0,3e-4,.344,0,-3.303,-5.609,3.751,-2.965,8.793,.9,29],[-2.95,7.7297,1.5708,83.0808,0,-2e-4,0,-8e-4,2.95,5.5509,4.7124,24.2639,-0,.0074,-0,2e-4,.294,0,-3.301,-5.602,3.75,-2.965,8.93,.9,29],[-2.95,7.8662,1.5708,83.2173,0,-2e-4,0,-9e-4,2.95,5.4784,4.7124,24.3364,-0,.0082,-0,2e-4,.248,0,-3.3,-5.6,3.75,-2.965,9.066,.9,29],[-2.95,8.0028,1.5708,83.3538,0,-2e-4,0,-.0014,2.95,5.4081,4.7124,24.4067,-0,.0089,-0,2e-4,.205,0,-3.3,-5.6,3.75,-2.965,9.203,.9,29],[-2.95,8.1394,1.5708,83.4904,0,-1e-4,0,-.002,2.95,5.34,4.7124,24.4748,0,.0095,0,3e-4,.166,0,-3.3,-5.6,3.75,-2.965,9.339,.9,29],[-2.95,8.276,1.5708,83.6271,0,-1e-4,0,-.002,2.95,5.2742,4.7124,24.5406,-0,.0099,-0,5e-4,.132,0,-3.3,-5.6,3.75,-2.965,9.476,.9,29],[-2.95,8.4126,1.5708,83.7637,0,-1e-4,0,-.0013,2.95,5.2108,4.7124,24.604,-0,.0102,-0,7e-4,.101,0,-3.3,-5.6,3.75,-2.965,9.613,.9,29],[-2.95,8.5493,1.5708,83.9004,0,-1e-4,0,-0,2.95,5.1498,4.7124,24.665,-0,.0104,-0,8e-4,.076,0,-3.3,-5.6,3.75,-2.965,9.749,.9,29],[-2.95,8.686,1.5708,84.037,-0,-0,-0,.0015,2.95,5.0912,4.7124,24.7235,0,.0104,0,.001,.054,0,1.55,10,1.55,2.95,6.35,.72,32],[-2.95,8.8226,1.5708,84.1737,-0,-0,-0,.0028,2.95,5.0351,4.7124,24.7797,0,.0104,0,.0011,.036,0,1.551,9.998,1.549,2.95,6.35,.72,32.01],[-2.95,8.9593,1.5708,84.3103,-0,0,-0,.0034,2.95,4.9814,4.7124,24.8334,0,.0103,0,.0012,.023,0,1.555,9.991,1.547,2.95,6.35,.72,32.05],[-2.95,9.0959,1.5708,84.447,-0,0,-0,.0031,2.95,4.9301,4.7124,24.8847,0,.0101,0,.0012,.013,0,1.56,9.979,1.543,2.95,6.35,.72,32.1],[-2.95,9.2325,1.5708,84.5836,-0,1e-4,-0,.0021,2.95,4.8812,4.7124,24.9336,0,.0099,0,.0012,.006,0,1.568,9.963,1.538,2.95,6.35,.72,32.18],[-2.95,9.369,1.5708,84.7201,0,1e-4,0,.001,2.95,4.8345,4.7124,24.9802,0,.0096,0,.0011,.002,0,1.577,9.943,1.532,2.95,6.35,.72,32.27],[-2.95,9.5055,1.5708,84.8566,0,2e-4,0,3e-4,2.95,4.7902,4.7124,25.0246,0,.0094,0,.001,.001,0,1.589,9.92,1.524,2.95,6.35,.72,32.39],[-2.95,9.6419,1.5708,84.993,0,2e-4,0,1e-4,2.95,4.748,4.7124,25.0667,0,.0091,0,9e-4,0,0,1.602,9.893,1.516,2.95,6.35,.72,32.52],[-2.95,9.7782,1.5708,85.1293,0,3e-4,0,4e-4,2.95,4.7085,4.7124,25.1063,0,.0089,0,7e-4,0,0,1.617,9.862,1.506,2.95,6.35,.72,32.67],[-2.95,9.9144,1.5708,85.2655,0,3e-4,0,7e-4,2.95,4.6718,4.7124,25.1429,0,.0091,0,6e-4,0,0,1.633,9.828,1.495,2.95,6.35,.72,32.83],[-2.95,10.0505,1.5708,85.4016,0,4e-4,0,7e-4,2.95,4.6383,4.7124,25.1765,0,.0095,0,5e-4,0,0,1.651,9.792,1.483,2.95,6.35,.72,33.01],[-2.95,10.1865,1.5708,85.5376,0,4e-4,0,1e-4,2.95,4.6081,4.7124,25.2066,0,.0101,0,4e-4,0,0,1.67,9.752,1.47,2.95,6.35,.72,33.2],[-2.95,10.3224,1.5708,85.6734,0,5e-4,0,-.001,2.95,4.5814,4.7124,25.2334,0,.011,0,3e-4,0,0,1.69,9.711,1.457,2.95,6.35,.72,33.4],[-2.95,10.4581,1.5708,85.8092,0,5e-4,0,-.0023,2.95,4.5582,4.7124,25.2566,0,.012,0,2e-4,0,0,1.712,9.666,1.443,2.95,6.35,.72,33.62],[-2.95,10.5936,1.5708,85.9447,0,6e-4,0,-.0033,2.95,4.5385,4.7124,25.2763,0,.0129,0,1e-4,0,0,1.734,9.62,1.428,2.95,6.35,.72,33.84],[-2.95,10.729,1.5708,86.0801,0,6e-4,0,-.0036,2.95,4.5222,4.7124,25.2925,0,.0138,0,1e-4,0,0,1.757,9.572,1.413,2.95,6.35,.72,34.07],[-2.95,10.8642,1.5708,86.2153,0,7e-4,0,-.003,2.95,4.5092,4.7124,25.3055,0,.0143,0,0,0,0,1.781,9.523,1.397,2.95,6.35,.72,34.31],[-2.95,10.9993,1.5708,86.3503,0,7e-4,0,-.0017,2.95,4.4993,4.7124,25.3155,0,.0146,0,0,0,0,1.806,9.471,1.38,2.95,6.35,.72,34.56],[-2.95,11.1341,1.5708,86.4852,0,8e-4,0,-3e-4,2.95,4.4921,4.7124,25.3227,0,.0144,0,0,0,0,1.832,9.419,1.363,2.95,6.35,.72,34.82],[-2.95,11.2687,1.5708,86.6198,0,8e-4,0,7e-4,2.95,4.4873,4.7124,25.3275,0,.0139,0,0,0,0,1.857,9.366,1.346,2.95,6.35,.72,35.07],[-2.95,11.4031,1.5708,86.7542,0,8e-4,0,.0011,2.95,4.4845,4.7124,25.3303,0,.0128,0,0,0,0,1.884,9.312,1.329,2.95,6.35,.72,35.34],[-2.95,11.5373,1.5708,86.8883,0,9e-4,0,.001,2.95,4.4832,4.7124,25.3315,0,.0113,0,0,0,0,1.91,9.257,1.311,2.95,6.35,.72,35.6],[-2.95,11.6712,1.5708,87.0223,0,9e-4,0,6e-4,2.95,4.4829,4.7124,25.3319,0,.0094,0,0,0,0,1.937,9.202,1.294,2.95,6.35,.72,35.87],[-2.95,11.8049,1.5708,87.1559,0,9e-4,0,3e-4,2.95,4.4829,4.7124,25.3319,0,.007,0,0,0,0,1.963,9.148,1.276,2.95,6.35,.72,36.13],[-2.95,11.9383,1.5708,87.2894,0,.001,0,6e-4,2.95,4.4829,4.7124,25.3319,0,.0045,0,0,0,0,1.99,9.093,1.259,2.95,6.35,.72,36.4],[-2.95,12.0715,1.5708,87.4225,0,.001,0,.0013,2.95,4.4829,4.7124,25.3319,0,.002,0,0,0,0,2.016,9.038,1.241,2.95,6.35,.72,36.66],[-2.95,12.2043,1.5708,87.5554,0,.0011,0,.0023,2.95,4.4829,4.7124,25.3319,0,-2e-4,0,0,0,0,2.043,8.984,1.224,2.95,6.35,.72,36.93],[-2.95,12.3369,1.5708,87.688,0,.0011,0,.003,2.95,4.4829,4.7124,25.3319,0,-.002,0,0,0,0,2.068,8.931,1.207,2.95,6.35,.72,37.18],[-2.95,12.4692,1.5708,87.8203,0,.0011,0,.0031,2.95,4.4829,4.7124,25.3319,0,-.0033,0,0,0,0,2.094,8.879,1.19,2.95,6.35,.72,37.44],[-2.95,12.6012,1.5708,87.9522,0,.0012,0,.0024,2.95,4.4829,4.7124,25.3319,0,-.004,0,0,0,0,2.119,8.827,1.173,2.95,6.35,.72,37.69],[-2.95,12.7328,1.5708,88.0839,-0,.0012,-0,.0011,2.95,4.4829,4.7124,25.3319,0,-.0042,0,0,0,0,2.143,8.778,1.157,2.95,6.35,.72,37.93],[-2.95,12.8642,1.5708,88.2152,-0,.0012,-0,-4e-4,2.95,4.4829,4.7124,25.3319,0,-.004,0,0,0,0,2.166,8.73,1.142,2.95,6.35,.72,38.16],[-2.95,12.9952,1.5708,88.3462,-0,.0013,-0,-.0016,2.95,4.4829,4.7124,25.3319,0,-.0035,0,0,0,0,2.188,8.684,1.127,2.95,6.35,.72,38.38],[-2.95,13.1258,1.5708,88.4769,-0,.0013,-0,-.0023,2.95,4.4829,4.7124,25.3319,0,-.0027,0,0,0,0,2.21,8.639,1.113,2.95,6.35,.72,38.6],[-2.95,13.2562,1.5708,88.6072,-0,.0014,-0,-.0022,2.95,4.4829,4.7124,25.3319,0,-.0018,0,0,0,0,2.23,8.598,1.1,2.95,6.35,.72,38.8],[-2.95,13.3861,1.5708,88.7372,0,.0014,0,-.0017,2.95,4.4829,4.7124,25.3319,0,-.001,0,0,0,0,2.249,8.558,1.087,2.95,6.35,.72,38.99],[-2.95,13.5157,1.5708,88.8668,0,.0014,0,-.0011,2.95,4.4829,4.7124,25.3319,0,-2e-4,0,0,0,0,2.267,8.522,1.075,2.95,6.35,.72,39.17],[-2.95,13.6449,1.5708,88.996,0,.0015,0,-8e-4,2.95,4.4829,4.7124,25.3319,0,5e-4,0,0,0,0,2.283,8.488,1.064,2.95,6.35,.72,39.33],[-2.95,13.7737,1.5708,89.1248,0,.0015,0,-9e-4,2.95,4.4829,4.7124,25.3319,0,9e-4,0,0,0,0,2.298,8.457,1.054,2.95,6.35,.72,39.48],[-2.95,13.9022,1.5708,89.2532,0,.0015,0,-.0014,2.95,4.4829,4.7124,25.3319,0,.0012,0,0,0,0,2.311,8.43,1.046,2.95,6.35,.72,39.61],[-2.95,14.0302,1.5708,89.3813,0,.0015,0,-.002,2.95,4.4829,4.7124,25.3319,0,.0013,0,0,0,0,2.323,8.407,1.038,2.95,6.35,.72,39.73],[-2.95,14.1578,1.5708,89.5089,0,.0016,0,-.0022,2.95,4.4829,4.7124,25.3319,0,.0013,0,0,0,0,2.332,8.387,1.032,2.95,6.35,.72,39.82],[-2.95,14.285,1.5708,89.6361,0,.0016,0,-.0019,2.95,4.4829,4.7124,25.3319,0,.0011,0,0,0,0,2.34,8.371,1.027,2.95,6.35,.72,39.9],[-2.95,14.4118,1.5708,89.7629,0,.0016,0,-9e-4,2.95,4.4829,4.7124,25.3319,0,8e-4,0,0,0,0,2.345,8.359,1.023,2.95,6.35,.72,39.95],[-2.95,14.5382,1.5708,89.8892,-0,.0017,-0,4e-4,2.95,4.4829,4.7124,25.3319,0,5e-4,0,0,0,0,2.349,8.352,1.021,2.95,6.35,.72,39.99],[-2.95,14.6641,1.5708,90.0152,-0,.0017,-0,.0018,2.95,4.4829,4.7124,25.3319,0,2e-4,0,0,0,0,2.35,8.35,1.02,2.95,6.35,.72,40],[-2.95,14.7896,1.5708,90.1406,4e-4,.0017,0,.0027,2.95,4.4829,4.7124,25.3319,0,-1e-4,0,0,0,0,2.35,8.35,1.02,2.95,6.35,.72,40],[-2.95,14.9146,1.5708,90.2657,.0068,.0017,3e-4,.003,2.95,4.4829,4.7124,25.3319,0,-3e-4,0,0,0,0,2.35,8.35,1.02,2.95,6.35,.72,40],[-2.95,15.0392,1.5708,90.3902,.0322,.0018,.0013,.0027,2.95,4.4829,4.7124,25.3319,0,-5e-4,0,0,0,0,2.35,8.35,1.02,2.95,6.35,.72,40],[-2.95,15.1633,1.5708,90.5143,.0819,.0018,.0032,.002,2.95,4.4829,4.7124,25.3319,0,-6e-4,0,0,0,0,2.35,8.35,1.02,2.95,6.35,.72,40],[-2.95,15.2869,1.5708,90.638,.1527,.0018,.006,.0011,2.95,4.4829,4.7124,25.3319,0,-6e-4,0,0,0,0,2.35,8.35,1.02,2.95,6.35,.72,40],[-2.9599,15.41,1.5785,90.7611,.2304,.0018,.0091,5e-4,2.95,4.4829,4.7124,25.3319,0,-6e-4,0,0,0,0,2.35,8.35,1.02,2.95,6.35,.72,40],[-2.9858,15.5323,1.5974,90.8838,.2991,.0019,.0119,3e-4,2.95,4.4829,4.7124,25.3319,0,-6e-4,0,0,0,0,2.35,8.35,1.02,2.95,6.35,.72,40],[-3.0139,15.6535,1.6162,91.006,.3482,.0019,.0139,4e-4,2.95,4.4829,4.7124,25.3319,0,-5e-4,0,0,0,0,-2.6,10.4,2.25,1.75,3.2,1.15,27],[-3.0441,15.7737,1.6349,91.1277,.3739,.0019,.0149,7e-4,2.95,4.4829,4.7124,25.3319,0,-4e-4,0,0,0,.001,-2.599,10.398,2.25,1.75,3.2,1.15,27],[-3.0764,15.8928,1.6535,91.2488,.3823,.0019,.0151,.001,2.95,4.4829,4.7124,25.3319,0,-3e-4,0,0,0,.003,-2.597,10.395,2.249,1.75,3.2,1.15,27],[-3.1108,16.0109,1.6721,91.3695,.3832,.002,.0151,8e-4,2.95,4.4829,4.7124,25.3319,0,-2e-4,0,0,0,.007,-2.594,10.39,2.249,1.75,3.2,1.15,27],[-3.1472,16.1277,1.6906,91.4897,.3832,.002,.0149,2e-4,2.95,4.4829,4.7124,25.3319,0,-2e-4,0,0,0,.014,-2.591,10.384,2.248,1.75,3.2,1.15,27],[-3.1855,16.2434,1.709,91.6093,.3832,.002,.0148,-8e-4,2.95,4.4829,4.7124,25.3319,0,-1e-4,0,0,0,.025,-2.586,10.376,2.247,1.75,3.2,1.15,27],[-3.2259,16.3578,1.7273,91.7284,.3832,.002,.0147,-.0019,2.95,4.4829,4.7124,25.3319,0,-1e-4,0,0,0,.04,-2.581,10.367,2.245,1.75,3.2,1.15,27],[-3.2681,16.471,1.7456,91.847,.3832,.0021,.0145,-.0028,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.059,-2.575,10.357,2.244,1.75,3.2,1.15,27],[-3.3122,16.5829,1.7637,91.9651,.3832,.0021,.0144,-.0032,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.083,-2.569,10.345,2.242,1.75,3.2,1.15,27],[-3.3581,16.6934,1.7818,92.0826,.3832,.0021,.0143,-.003,2.95,4.4829,4.7124,25.3319,0,0,0,0,0,.111,-2.561,10.333,2.24,1.75,3.2,1.15,27],[-3.4057,16.8026,1.7998,92.1996,.3832,.0021,.0141,-.0023,2.95,4.4829,4.7124,25.3319,0,0,0,0,0,.144,-2.554,10.319,2.238,1.75,3.2,1.15,27],[-3.4551,16.9104,1.8177,92.316,.3832,.0021,.014,-.0013,2.95,4.4829,4.7124,25.3319,0,0,0,0,0,.181,-2.545,10.304,2.236,1.75,3.2,1.15,27],[-3.5062,17.0168,1.8355,92.4318,.3832,.0021,.0139,-3e-4,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.223,-2.536,10.289,2.234,1.75,3.2,1.15,27],[-3.5588,17.1218,1.8533,92.5472,.3832,.0022,.0137,4e-4,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.269,-2.527,10.272,2.232,1.75,3.2,1.15,27],[-3.6131,17.2254,1.8709,92.6619,.3832,.0022,.0136,7e-4,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.319,-2.517,10.255,2.229,1.75,3.2,1.15,27],[-3.6689,17.3274,1.8885,92.7761,.3832,.0022,.0135,7e-4,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.372,-2.507,10.237,2.227,1.75,3.2,1.15,27],[-3.7262,17.4279,1.906,92.8897,.3832,.0022,.0133,4e-4,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.429,-2.496,10.219,2.224,1.75,3.2,1.15,27],[-3.7849,17.5269,1.9234,93.0027,.3832,.0022,.0132,2e-4,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.488,-2.485,10.199,2.221,1.75,3.2,1.15,27],[-3.8449,17.6243,1.9406,93.115,.3832,.0023,.013,2e-4,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.55,-2.474,10.18,2.219,1.75,3.2,1.15,27],[-3.9062,17.7199,1.9578,93.2264,.3832,.0025,.0128,4e-4,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.613,-2.463,10.16,2.216,1.75,3.2,1.15,27],[-3.9686,17.8136,1.9748,93.3369,.3832,.0027,.0125,.001,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.678,-2.451,10.139,2.213,1.75,3.2,1.15,27],[-4.0318,17.9053,1.9916,93.4464,.3832,.003,.0123,.0017,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.743,-2.439,10.119,2.21,1.75,3.2,1.15,27],[-4.0959,17.995,2.0083,93.5546,.3832,.0035,.012,.0023,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.808,-2.427,10.098,2.207,1.75,3.2,1.15,27],[-4.1607,18.0826,2.0247,93.6615,.3832,.004,.0117,.0026,2.95,4.4829,4.7124,25.3319,0,-0,0,0,0,.873,-2.415,10.076,2.204,1.75,3.2,1.15,27],[-4.226,18.1679,2.0409,93.767,.3832,.0045,.0114,.0026,2.95,4.4828,4.7124,25.3319,0,-0,0,0,0,.937,-2.403,10.055,2.201,1.75,3.2,1.15,27],[-4.2918,18.2509,2.0569,93.871,.3832,.0051,.0111,.0021,2.95,4.482,4.7124,25.3328,0,-3e-4,0,0,0,1,-2.391,10.034,2.198,1.75,3.2,1.15,27],[-4.3578,18.3317,2.0727,93.9734,.3832,.0057,.0107,.0014,2.95,4.4789,4.7124,25.3358,0,-.0014,0,0,0,1.06,-2.379,10.013,2.195,1.75,3.2,1.15,27],[-4.424,18.4101,2.0882,94.0741,.3832,.0063,.0103,5e-4,2.95,4.4726,4.7124,25.3422,0,-.0033,0,0,0,1.118,-2.367,9.992,2.192,1.75,3.2,1.15,27],[-4.4902,18.486,2.1034,94.173,.3832,.0068,.01,-3e-4,2.95,4.4621,4.7124,25.3527,0,-.0061,0,-0,0,1.173,-2.355,9.971,2.189,1.75,3.2,1.15,27],[-4.5562,18.5596,2.1183,94.27,.3832,.0073,.0096,-.001,2.95,4.4467,4.7124,25.3681,0,-.0096,0,-0,0,1.225,-2.343,9.95,2.186,1.75,3.2,1.15,27],[-4.622,18.6307,2.133,94.3652,.3832,.0077,.0092,-.0014,2.95,4.426,4.7124,25.3888,-0,-.0135,-0,-1e-4,0,1.273,-2.332,9.93,2.183,1.75,3.2,1.15,27],[-4.6873,18.6994,2.1473,94.4582,.3832,.008,.0088,-.0015,2.95,4.3998,4.7124,25.415,-0,-.0174,-0,-2e-4,0,1.317,-2.32,9.91,2.18,1.75,3.2,1.15,27],[-4.7522,18.7656,2.1613,94.5492,.3832,.0083,.0084,-.0014,2.95,4.3682,4.7124,25.4465,-0,-.021,-0,-3e-4,0,1.357,-2.309,9.891,2.177,1.75,3.2,1.15,27],[-4.8164,18.8294,2.175,94.6381,.3832,.0086,.008,-.0011,2.95,4.3315,4.7124,25.4833,-0,-.0238,-0,-4e-4,0,1.392,-2.298,9.872,2.175,1.75,3.2,1.15,27],[-4.8799,18.8907,2.1883,94.7247,.3832,.0088,.0076,-9e-4,2.95,4.2901,4.7124,25.5246,-0,-.0256,-0,-6e-4,0,1.422,-2.288,9.854,2.172,1.75,3.2,1.15,27],[-4.9425,18.9497,2.2013,94.8091,.3832,.009,.0072,-6e-4,2.95,4.2447,4.7124,25.57,-0,-.0261,-0,-7e-4,0,1.448,-2.278,9.836,2.169,1.75,3.2,1.15,27],[-5.0041,19.0062,2.2139,94.8912,.3832,.0091,.0068,-5e-4,2.95,4.1953,4.7124,25.6195,-0,-.0255,-0,-9e-4,0,1.469,-2.268,9.819,2.167,1.75,3.2,1.15,27],[-5.0646,19.0604,2.2262,94.9709,.3832,.0093,.0064,-5e-4,2.95,4.1418,4.7124,25.673,-0,-.0242,-0,-.001,0,1.486,-2.259,9.803,2.165,1.75,3.2,1.15,27],[-5.1239,19.1122,2.2381,95.0482,.3832,.0094,.006,-6e-4,2.95,4.0841,4.7124,25.7307,0,-.0223,0,-.0011,0,1.499,-2.25,9.788,2.163,1.75,3.2,1.15,27],[-5.1819,19.1617,2.2496,95.1231,.3832,.0095,.0056,-7e-4,2.95,4.0222,4.7124,25.7926,0,-.0203,0,-.0011,0,1.508,-2.242,9.774,2.161,1.75,3.2,1.15,27],[-5.2386,19.2089,2.2607,95.1955,.3832,.0096,.0053,-9e-4,2.95,3.9561,4.7124,25.8587,0,-.0183,0,-.001,0,1.514,-2.235,9.761,2.159,1.75,3.2,1.15,27],[-5.2937,19.2539,2.2715,95.2654,.3832,.0097,.0049,-.001,2.95,3.8857,4.7124,25.9291,0,-.0165,0,-9e-4,0,1.517,-2.228,9.749,2.157,1.75,3.2,1.15,27],[-5.3474,19.2967,2.2818,95.3328,.3832,.0098,.0045,-.0011,2.95,3.811,4.7124,26.0037,0,-.0151,0,-7e-4,0,1.518,-2.222,9.738,2.155,1.75,3.2,1.15,27],[-5.3995,19.3374,2.2918,95.3977,.3832,.0099,.0042,-.0012,2.95,3.7322,4.7124,26.0826,0,-.0141,0,-6e-4,0,1.518,-2.216,9.728,2.154,1.75,3.2,1.15,27],[-5.4499,19.376,2.3014,95.46,.3832,.01,.0039,-.0011,2.95,3.6492,4.7124,26.1655,0,-.0135,0,-5e-4,0,1.526,-2.211,9.72,2.153,1.75,3.2,1.15,27],[-5.4985,19.4126,2.3106,95.5198,.3832,.01,.0036,-.001,2.95,3.5622,4.7124,26.2526,0,-.0132,0,-6e-4,0,1.53,-2.207,9.713,2.152,1.75,3.2,1.15,27],[-5.5454,19.4471,2.3194,95.577,.3832,.0101,.0032,-9e-4,2.95,3.4711,4.7124,26.3436,-0,-.0132,-0,-8e-4,0,1.53,-2.204,9.707,2.151,1.75,3.2,1.15,27],[-5.5905,19.4797,2.3278,95.6316,.3832,.0101,.003,-7e-4,2.95,3.3763,4.7124,26.4385,-0,-.0134,-0,-.0011,0,1.529,-2.202,9.703,2.15,1.75,3.2,1.15,27],[-5.6337,19.5105,2.3358,95.6837,.3832,.0102,.0027,-5e-4,2.95,3.2777,4.7124,26.5371,-0,-.0136,-0,-.0015,0,1.525,7.2,-18,1,2.6,-4.001,1.55,33],[-5.6751,19.5394,2.3434,95.7332,.3832,.0102,.0024,-3e-4,2.95,3.1755,4.7124,26.6393,-0,-.0139,-0,-.0018,0,1.521,7.203,-18,1,2.604,-4.006,1.55,33],[-5.7145,19.5665,2.3507,95.7802,.3832,.0101,.0022,-1e-4,2.95,3.0699,4.7124,26.7448,-0,-.014,-0,-.0018,0,1.518,7.208,-18,1,2.61,-4.015,1.549,32.99],[-5.752,19.592,2.3575,95.8247,.3832,.0101,.0019,1e-4,2.95,2.9612,4.7124,26.8535,0,-.014,0,-.0014,0,1.515,7.216,-17.999,1,2.62,-4.03,1.548,32.98],[-5.7875,19.6158,2.364,95.8666,.3832,.01,.0017,2e-4,2.95,2.8495,4.7124,26.9652,0,-.0138,0,-5e-4,0,1.514,7.225,-17.999,1,2.633,-4.049,1.546,32.96],[-5.8211,19.6379,2.37,95.9062,.3832,.0099,.0015,4e-4,2.95,2.7351,4.7124,27.0796,-0,-.0133,-0,6e-4,0,1.514,7.238,-17.998,1.001,2.649,-4.072,1.544,32.94],[-5.8528,19.6585,2.3757,95.9432,.3832,.0098,.0013,4e-4,2.95,2.6182,4.7124,27.1965,-0,-.0125,-0,.0018,0,1.515,7.252,-17.997,1.001,2.668,-4.1,1.542,32.92],[-5.8825,19.6776,2.3811,95.9779,.3832,.0097,.0012,5e-4,2.95,2.4992,4.7124,27.3156,-0,-.0116,-0,.0026,0,1.516,7.269,-17.996,1.001,2.689,-4.132,1.54,32.9],[-5.9103,19.6953,2.3861,96.0102,.3832,.0095,.001,5e-4,2.95,2.3782,4.7124,27.4366,-0,-.0104,-0,.003,0,1.518,7.288,-17.995,1.001,2.714,-4.168,1.537,32.87],[-5.9362,19.7116,2.3907,96.0403,.3832,.0094,9e-4,5e-4,2.95,2.2554,4.7124,27.5593,0,-.0091,0,.0027,0,1.519,7.309,-17.994,1.002,2.741,-4.209,1.534,32.84],[-5.9601,19.7266,2.3949,96.068,.3832,.0092,7e-4,5e-4,2.95,2.131,4.7124,27.6838,0,-.0079,0,.002,0,1.52,7.332,-17.992,1.002,2.771,-4.253,1.531,32.81],[-5.9823,19.7402,2.3989,96.0936,.3832,.009,6e-4,5e-4,2.95,2.0048,4.7124,27.8099,0,-.0067,0,.0011,0,1.52,7.357,-17.991,1.002,2.804,-4.301,1.527,32.77],[-6.0026,19.7527,2.4025,96.117,.3832,.0088,5e-4,5e-4,2.95,1.8772,4.7124,27.9376,0,-.0057,0,5e-4,0,1.52,7.384,-17.989,1.003,2.839,-4.352,1.523,32.73],[-6.0212,19.7639,2.4058,96.1383,.3832,.0085,4e-4,5e-4,2.95,1.748,4.7124,28.0667,-0,-.0049,-0,3e-4,0,1.52,7.413,-17.987,1.003,2.876,-4.408,1.519,32.69],[-6.038,19.7741,2.4087,96.1576,.3832,.0083,4e-4,4e-4,2.95,1.6175,4.7124,28.1973,-0,-.0043,-0,5e-4,0,1.519,7.444,-17.986,1.004,2.916,-4.466,1.514,32.64],[-6.0532,19.7832,2.4114,96.175,.3832,.008,3e-4,4e-4,2.95,1.4855,4.7124,28.3292,-0,-.0039,-0,9e-4,0,1.519,7.476,-17.984,1.004,2.958,-4.528,1.509,32.59],[-6.0668,19.7913,2.4138,96.1905,.3832,.0077,2e-4,3e-4,2.95,1.3523,4.7124,28.4624,-0,-.0037,-0,.001,0,1.518,7.51,-17.982,1.005,3.002,-4.594,1.504,32.54],[-6.0788,19.7984,2.4159,96.2042,.3832,.0074,2e-4,3e-4,2.95,1.2179,4.7124,28.5969,0,-.0037,0,6e-4,0,1.518,7.546,-17.98,1.005,3.048,-4.662,1.499,32.49],[-6.0893,19.8047,2.4177,96.2162,.3832,.007,1e-4,3e-4,2.95,1.0822,4.7124,28.7326,0,-.0037,0,-5e-4,0,1.518,7.584,-17.977,1.006,3.096,-4.733,1.494,32.44],[-6.0985,19.8101,2.4194,96.2267,.3832,.0067,1e-4,2e-4,2.95,.9454,4.7124,28.8694,0,-.0038,0,-.0019,0,1.518,7.622,-17.975,1.006,3.147,-4.808,1.488,32.38],[-6.1064,19.8146,2.4207,96.2356,.3832,.0063,1e-4,2e-4,2.95,.8074,4.7124,29.0074,0,-.004,0,-.0031,0,1.518,7.663,-17.973,1.007,3.199,-4.885,1.482,32.32],[-6.113,19.8185,2.4219,96.2431,.3832,.0059,0,2e-4,2.95,.6683,4.7124,29.1464,-0,-.0041,-0,-.0036,0,1.518,7.704,-17.97,1.007,3.253,-4.964,1.476,32.26],[-6.1185,19.8217,2.4228,96.2494,.3832,.0055,0,1e-4,2.95,.5282,4.7124,29.2865,0,-.0042,0,-.0032,0,1.518,7.748,-17.968,1.008,3.309,-5.047,1.469,32.19],[-6.1229,19.8243,2.4236,96.2544,.3832,.0051,0,1e-4,2.95,.3871,4.7124,29.4277,0,-.0042,0,-.002,0,1.519,7.792,-17.965,1.009,3.366,-5.132,1.463,32.13],[-6.1264,19.8263,2.4242,96.2584,.3832,.0047,0,1e-4,2.95,.2449,4.7124,29.5699,0,-.0042,0,-6e-4,0,1.519,7.837,-17.963,1.009,3.425,-5.219,1.456,32.06],[-6.129,19.8279,2.4247,96.2614,.3832,.0042,0,1e-4,2.95,.1017,4.7124,29.713,0,-.0041,0,5e-4,0,1.519,7.884,-17.96,1.01,3.485,-5.308,1.449,31.99],[-6.1309,19.829,2.425,96.2636,.3832,.0038,0,0,2.95,-.0425,4.7124,29.8572,-0,-.004,-0,9e-4,0,1.519,7.932,-17.957,1.011,3.547,-5.399,1.442,31.92],[-6.1322,19.8297,2.4253,96.265,.3832,.0033,0,0,2.95,-.1877,4.7124,30.0024,-0,-.0039,-0,7e-4,0,1.519,7.981,-17.954,1.011,3.611,-5.493,1.435,31.85],[-6.133,19.8302,2.4254,96.2659,.3832,.0028,0,0,2.95,-.3339,4.7124,30.1486,-0,-.0038,-0,3e-4,0,1.519,8.031,-17.951,1.012,3.675,-5.588,1.428,31.78],[-6.1334,19.8304,2.4255,96.2664,.3832,.0023,0,0,2.95,-.4811,4.7124,30.2958,0,-.0037,0,2e-4,0,1.518,8.081,-17.948,1.013,3.741,-5.685,1.42,31.7],[-6.1336,19.8305,2.4255,96.2666,.3832,.0017,0,0,2.95,-.6293,4.7124,30.4441,0,-.0036,0,8e-4,0,1.518,8.133,-17.945,1.014,3.808,-5.784,1.413,31.63],[-6.1336,19.8305,2.4255,96.2666,.3832,.0012,0,0,2.95,-.7786,4.7124,30.5933,0,-.0036,0,.0019,0,1.518,8.186,-17.942,1.014,3.875,-5.884,1.405,31.55],[-6.1336,19.8305,2.4255,96.2666,.3832,6e-4,0,0,2.95,-.9289,4.7124,30.7436,0,-.0036,0,.0029,0,1.518,8.239,-17.939,1.015,3.944,-5.986,1.397,31.47],[-6.1336,19.8305,2.4255,96.2666,.3832,1e-4,0,0,2.95,-1.0803,4.7124,30.895,-0,-.0037,-0,.0033,0,1.518,8.293,-17.936,1.016,4.014,-6.089,1.389,31.39],[-6.1336,19.8305,2.4255,96.2666,.3832,-4e-4,0,0,2.95,-1.2328,4.7124,31.0475,0,-.0037,0,.0027,0,1.518,8.347,-17.933,1.017,4.085,-6.193,1.381,31.31],[-6.1336,19.8305,2.4255,96.2666,.3832,-7e-4,0,0,2.95,-1.3864,4.7124,31.2012,0,-.0038,0,.0012,0,1.518,8.402,-17.929,1.018,4.156,-6.299,1.373,31.23],[-6.1336,19.8305,2.4255,96.2666,.3832,-9e-4,0,0,2.95,-1.5412,4.7124,31.356,0,-.004,0,-6e-4,0,1.518,8.458,-17.926,1.018,4.228,-6.405,1.365,31.15],[-6.1336,19.8305,2.4255,96.2666,.3832,-.001,0,0,2.95,-1.6973,4.7124,31.5121,-0,-.0042,-0,-.0018,0,1.518,8.514,-17.923,1.019,4.301,-6.512,1.357,31.07],[-6.1336,19.8305,2.4255,96.2666,.3832,-.001,0,0,2.95,-1.8547,4.7124,31.6694,-0,-.0044,-0,-.0021,0,1.518,8.571,-17.919,1.02,4.374,-6.62,1.348,30.98],[-6.1336,19.8305,2.4255,96.2666,.3832,-.001,0,0,2.95,-2.0133,4.7124,31.8281,-0,-.0046,-0,-.0016,0,1.518,8.627,-17.916,1.021,4.447,-6.729,1.34,30.9],[-6.1336,19.8305,2.4255,96.2666,.3832,-8e-4,0,0,2.95,-2.1733,4.7124,31.9881,0,-.0048,0,-.001,0,1.518,8.684,-17.913,1.022,4.521,-6.838,1.332,30.82],[-6.1336,19.8305,2.4255,96.2666,.3832,-6e-4,0,0,2.95,-2.3348,4.7124,32.1495,0,-.0051,0,-8e-4,0,1.518,8.742,-17.909,1.023,4.595,-6.947,1.323,30.73],[-6.1336,19.8305,2.4255,96.2666,.3832,-4e-4,0,0,2.95,-2.4976,4.7124,32.3124,0,-.0053,0,-.0014,0,1.518,8.799,-17.906,1.024,4.67,-7.057,1.315,30.65],[-6.1336,19.8305,2.4255,96.2666,.3832,-2e-4,0,0,2.95,-2.6619,4.7124,32.4767,0,-.0055,0,-.0022,0,1.518,8.857,-17.903,1.024,4.744,-7.167,1.306,30.56],[-6.1336,19.8305,2.4255,96.2666,.3832,-1e-4,0,0,2.95,-2.8277,4.7124,32.6424,-0,-.0057,-0,-.0025,0,1.518,8.914,-17.899,1.025,4.819,-7.278,1.298,30.48],[-6.1336,19.8305,2.4255,96.2666,.3832,0,0,0,2.95,-2.995,4.7124,32.8097,-0,-.0058,-0,-.0017,0,1.518,8.972,-17.896,1.026,4.893,-7.388,1.289,30.39],[-6.1336,19.8305,2.4255,96.2666,.3832,1e-4,0,0,2.95,-3.1638,4.7124,32.9785,-0,-.0059,-0,1e-4,0,1.518,9.03,-17.892,1.027,4.968,-7.498,1.281,30.31],[-6.1336,19.8305,2.4255,96.2666,.3832,2e-4,0,0,2.95,-3.3341,4.7124,33.1489,0,-.006,0,.002,0,1.518,9.087,-17.889,1.028,5.042,-7.607,1.273,30.23],[-6.1336,19.8305,2.4255,96.2666,.3832,2e-4,0,0,2.95,-3.506,4.7124,33.3208,0,-.0061,0,.0031,0,1.518,9.144,-17.886,1.029,5.116,-7.717,1.264,30.14],[-6.1336,19.8305,2.4255,96.2666,.3832,2e-4,0,0,2.95,-3.6795,4.7124,33.4943,0,-.0062,0,.0028,0,1.518,9.201,-17.882,1.029,5.19,-7.826,1.256,30.06],[-6.1336,19.8305,2.4255,96.2666,.3832,1e-4,0,0,2.95,-3.8546,4.7124,33.6693,0,-.0062,0,.0017,0,1.518,9.258,-17.879,1.03,5.263,-7.934,1.247,29.97],[-6.1336,19.8305,2.4255,96.2666,.3832,1e-4,0,0,2.95,-4.0312,4.7124,33.846,0,-.0063,0,7e-4,0,1.518,9.314,-17.876,1.031,5.336,-8.042,1.239,29.89],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,2.95,-4.2095,4.7124,34.0242,0,-.0063,0,5e-4,0,1.518,9.37,-17.872,1.032,5.408,-8.148,1.231,29.81],[-6.1336,19.8305,2.4255,96.2666,.3832,-1e-4,0,0,2.95,-4.3893,4.7124,34.2041,0,-.0063,0,.001,0,1.518,9.425,-17.869,1.033,5.48,-8.254,1.223,29.73],[-6.1336,19.8305,2.4255,96.2666,.3832,-1e-4,0,0,2.95,-4.5708,4.7124,34.3855,0,-.0063,0,.0013,0,1.518,9.48,-17.866,1.034,5.551,-8.359,1.215,29.65],[-6.1336,19.8305,2.4255,96.2666,.3832,-2e-4,0,0,2.95,-4.7538,4.7124,34.5685,0,-.0063,0,5e-4,0,1.518,9.534,-17.863,1.034,5.621,-8.463,1.207,29.57],[-6.1336,19.8305,2.4255,96.2666,.3832,-2e-4,0,0,2.95,-4.9384,4.7124,34.7532,0,-.0062,0,-.0012,0,1.518,9.588,-17.86,1.035,5.69,-8.565,1.199,29.49],[-6.1336,19.8305,2.4255,96.2666,.3832,-2e-4,0,0,2.95,-5.1246,4.7124,34.9394,0,-.0062,0,-.003,0,1.518,9.641,-17.856,1.036,5.759,-8.666,1.191,29.41],[-6.1336,19.8305,2.4255,96.2666,.3832,-2e-4,0,0,2.95,-5.3124,4.7124,35.1271,0,-.0062,0,-.0036,0,1.518,9.693,-17.853,1.037,5.826,-8.766,1.183,29.33],[-6.1336,19.8305,2.4255,96.2666,.3832,-2e-4,0,0,2.95,-5.5017,4.7124,35.3164,0,-.0061,0,-.0025,0,1.518,9.744,-17.85,1.037,5.892,-8.864,1.176,29.26],[-6.1336,19.8305,2.4255,96.2666,.3832,-2e-4,0,0,2.95,-5.6925,4.7124,35.5073,0,-.0061,0,-7e-4,0,1.518,9.794,-17.847,1.038,5.957,-8.96,1.168,29.18],[-6.1336,19.8305,2.4255,96.2666,.3832,-2e-4,0,0,2.95,-5.8849,4.7124,35.6996,0,-.006,0,5e-4,0,1.518,9.844,-17.844,1.039,6.021,-9.054,1.161,29.11],[-6.1336,19.8305,2.4255,96.2666,.3832,-1e-4,0,0,2.95,-6.0787,4.7124,35.8935,0,-.006,0,5e-4,0,1.518,9.892,-17.842,1.04,6.084,-9.147,1.154,29.04],[-6.1336,19.8305,2.4255,96.2666,.3832,-1e-4,0,0,2.95,-6.2741,4.7124,36.0888,-0,-.0059,-0,0,0,1.517,9.939,-17.839,1.04,6.145,-9.237,1.147,28.97],[-6.1336,19.8305,2.4255,96.2666,.3832,-1e-4,0,0,2.95,-6.4708,4.7124,36.2856,-0,-.0058,-0,2e-4,0,1.514,9.985,-17.836,1.041,6.205,-9.325,1.14,28.9],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,2.95,-6.669,4.7124,36.4837,-0,-.0057,-0,.0015,0,1.509,10.03,-17.834,1.042,6.263,-9.411,1.134,28.84],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,2.95,-6.8685,4.7124,36.6832,-0,-.0056,-0,.003,0,1.501,10.074,-17.831,1.042,6.319,-9.495,1.127,28.77],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,2.95,-7.0693,4.7124,36.8841,-0,-.0054,-0,.0033,0,1.489,10.117,-17.828,1.043,6.374,-9.576,1.121,28.71],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,2.95,-7.2715,4.7124,37.0863,0,-.0053,0,.0018,0,1.474,10.158,-17.826,1.043,6.427,-9.654,1.115,28.65],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,2.95,-7.4749,4.7124,37.2897,.0022,-.0051,2e-4,-4e-4,0,1.454,10.197,-17.824,1.044,6.479,-9.73,1.109,28.59],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,2.95,-7.6795,4.7124,37.4943,.0396,-.005,.0043,-.0018,0,1.43,10.235,-17.821,1.045,6.528,-9.803,1.104,28.54],[-6.1336,19.8305,2.4255,96.2666,.3832,0,0,0,2.95,-7.8853,4.7124,37.7001,.1431,-.0048,.0158,-.0016,0,1.402,10.272,-17.819,1.045,6.575,-9.873,1.098,28.48],[-6.1336,19.8305,2.4255,96.2666,.3832,0,0,0,2.9737,-8.092,4.7304,37.907,.2725,-.0046,.03,-9e-4,0,1.37,10.307,-17.817,1.046,6.621,-9.939,1.093,28.43],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,3.0218,-8.2984,4.7629,38.1149,.3607,-.0044,.03,-9e-4,0,1.333,10.34,-17.815,1.046,6.664,-10.003,1.088,28.38],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,3.0767,-8.5041,4.7955,38.3239,.3875,-.0042,.03,-.0019,0,1.293,10.372,-17.813,1.047,6.705,-10.063,1.084,28.34],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,3.1387,-8.7089,4.8283,38.5337,.3886,-.004,.03,-.0027,0,1.248,10.401,-17.812,1.047,6.743,-10.12,1.079,28.29],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,3.2076,-8.9123,4.8612,38.7445,.3886,-.0037,.03,-.0019,0,1.2,10.429,-17.81,1.047,6.779,-10.174,1.075,28.25],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,3.2836,-9.1142,4.8943,38.9561,.3886,-.0035,.03,4e-4,0,1.148,10.455,-17.809,1.048,6.813,-10.224,1.071,28.21],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,3.3664,-9.3141,4.9275,39.1685,.3886,-.0032,.03,.0025,0,1.094,10.48,-17.807,1.048,6.844,-10.27,1.068,28.18],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,3.4562,-9.5118,4.9608,39.3815,.3886,-.003,.03,.0028,0,1.036,10.502,-17.806,1.049,6.873,-10.312,1.064,28.14],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,3.5527,-9.707,4.9941,39.5952,.3886,-.0027,.03,.0017,0,.977,10.522,-17.805,1.049,6.899,-10.35,1.062,28.12],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,3.656,-9.8993,5.0276,39.8094,.3886,-.0024,.03,7e-4,0,.916,10.54,-17.804,1.049,6.922,-10.384,1.059,28.09],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,3.7661,-10.0886,5.0612,40.0243,.3886,-.0022,.03,9e-4,0,.854,10.555,-17.803,1.049,6.942,-10.414,1.057,28.07],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,3.8827,-10.2747,5.0949,40.2397,.3886,-.002,.03,.0015,0,.791,10.569,-17.802,1.05,6.959,-10.44,1.055,28.05],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,4.0058,-10.4571,5.1286,40.4557,.3886,-.0019,.03,.0011,0,.728,10.58,-17.801,1.05,6.974,-10.461,1.053,28.03],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,4.1355,-10.6358,5.1624,40.6723,.3886,-.0018,.03,-9e-4,0,.665,10.589,-17.801,1.05,6.985,-10.478,1.052,28.02],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,4.2714,-10.8104,5.1964,40.8894,.3886,-.0018,.03,-.003,0,.602,10.595,-17.8,1.05,6.993,-10.49,1.051,28.01],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,4.4135,-10.9808,5.2304,41.1071,.3886,-.0018,.03,-.0034,0,.541,10.599,-17.8,1.05,6.998,-10.498,1.05,28],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,4.5617,-11.1466,5.2645,41.3253,.3886,-.0018,.03,-.0019,0,.482,3.4,-34,8,.4,-3,2.4,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,4.7159,-11.3077,5.2987,41.5441,.3886,-.0018,.03,-1e-4,0,.425,3.814,-35.175,8.823,.438,-3.141,2.344,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,4.8759,-11.4637,5.3329,41.7634,.3886,-.0019,.03,3e-4,0,.37,4.222,-36.335,9.635,.475,-3.28,2.288,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,5.0415,-11.6145,5.3673,41.9832,.3886,-.0019,.03,-2e-4,0,.319,4.625,-37.48,10.436,.511,-3.418,2.233,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,5.2126,-11.76,5.4017,42.2035,.3886,-.002,.03,-0,0,.27,5.023,-38.609,11.227,.548,-3.553,2.179,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,5.3891,-11.8997,5.4362,42.4244,.3886,-.002,.03,.0015,0,.226,5.415,-39.724,12.007,.583,-3.687,2.125,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,5.5706,-12.0335,5.4708,42.6457,.3886,-.002,.03,.0032,0,.185,5.802,-40.823,12.776,.618,-3.819,2.072,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,5.7571,-12.1613,5.5054,42.8675,.3886,-.002,.03,.0032,0,.148,6.183,-41.908,13.535,.653,-3.949,2.02,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,5.9483,-12.2828,5.5402,43.0898,.3886,-.002,.03,.0012,0,.116,6.56,-42.977,14.284,.687,-4.077,1.969,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,6.144,-12.3978,5.575,43.3125,.3886,-.0019,.03,-.001,0,.088,6.931,-44.031,15.022,.721,-4.204,1.919,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,6.3441,-12.5061,5.6099,43.5358,.3886,-.0019,.03,-.0016,0,.064,7.297,-45.07,15.749,.754,-4.328,1.869,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,6.5482,-12.6076,5.6448,43.7595,.3886,-.0018,.03,-.001,0,.045,7.657,-46.095,16.466,.787,-4.451,1.819,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,6.7562,-12.7021,5.6798,43.9836,.3886,-.0018,.03,-7e-4,0,.029,8.013,-47.104,17.173,.819,-4.573,1.771,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,6.9677,-12.7894,5.7149,44.2082,.3886,-.0017,.03,-.0017,0,.018,8.363,-48.099,17.869,.851,-4.692,1.723,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,7.1827,-12.8694,5.7501,44.4332,.3886,-.0017,.03,-.0029,0,.009,8.708,-49.079,18.555,.883,-4.809,1.676,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,7.4007,-12.942,5.7853,44.6587,.3886,-.0016,.03,-.0022,0,.004,9.048,-50.044,19.231,.913,-4.925,1.63,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,7.6216,-13.0068,5.8206,44.8846,.3886,-.0016,.03,2e-4,0,.001,9.382,-50.994,19.896,.944,-5.039,1.584,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,7.845,-13.064,5.856,45.1109,.3886,-.0015,.03,.0024,0,0,9.711,-51.93,20.551,.974,-5.152,1.539,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,8.0708,-13.1133,5.8914,45.3376,.3886,-.0015,.03,.0026,0,0,10.036,-52.851,21.196,1.003,-5.262,1.495,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,8.2985,-13.1547,5.9269,45.5647,.3886,-.0015,.03,.0014,0,0,10.355,-53.758,21.83,1.032,-5.371,1.452,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,8.528,-13.188,5.9624,45.7923,.3886,-.0015,.03,7e-4,0,0,10.669,-54.649,22.455,1.061,-5.478,1.409,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,8.7589,-13.2132,5.9981,46.0202,.3886,-.0015,.03,.0013,0,0,10.977,-55.527,23.069,1.089,-5.583,1.367,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,8.991,-13.2301,6.0337,46.2485,.3886,-.0015,.03,.0018,0,0,11.281,-56.389,23.673,1.116,-5.687,1.325,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,9.2239,-13.2388,6.0695,46.4772,.3886,-.0015,.03,6e-4,0,0,11.58,-57.238,24.266,1.144,-5.789,1.285,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,9.4574,-13.2391,6.1053,46.7063,.3886,-.0014,.03,-.0019,0,0,11.873,-58.072,24.85,1.17,-5.889,1.245,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,9.6911,-13.2311,6.1411,46.9358,.3817,-.0014,.03,-.0034,0,0,12.162,-58.891,25.424,1.197,-5.987,1.205,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,9.9248,-13.2147,6.177,47.1656,.3201,-.0014,.03,-.0027,0,0,12.445,-59.696,25.987,1.222,-6.084,1.167,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,10.1576,-13.1956,6.2084,47.3958,.1875,-.0014,.0259,-8e-4,0,0,12.724,-60.487,26.541,1.248,-6.178,1.129,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,10.3877,-13.2112,6.2095,47.6264,.0568,-.0014,.0078,1e-4,0,0,12.997,-61.264,27.085,1.272,-6.272,1.091,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,10.6179,-13.2282,6.2095,47.8573,.0035,-.0014,5e-4,-3e-4,0,0,13.265,-62.026,27.618,1.297,-6.363,1.055,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,10.8486,-13.2452,6.2095,48.0885,-0,-.0014,-0,-4e-4,0,0,13.529,-62.775,28.142,1.321,-6.453,1.019,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,11.0796,-13.2623,6.2095,48.3201,0,-.0013,0,.0011,0,0,13.787,-63.509,28.656,1.344,-6.541,.984,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,11.3109,-13.2793,6.2095,48.5521,-0,-.0013,-0,.0031,0,0,14.041,-64.229,29.16,1.367,-6.627,.949,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,11.5425,-13.2964,6.2095,48.7844,-0,-.0013,-0,.0034,0,0,14.289,-64.935,29.654,1.39,-6.712,.915,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,11.7745,-13.3135,6.2095,49.017,0,-.0013,0,.0014,0,0,14.533,-65.627,30.139,1.412,-6.795,.882,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,12.0069,-13.3307,6.2095,49.25,0,-.0013,0,-8e-4,0,0,14.771,-66.305,30.614,1.434,-6.877,.849,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,12.2395,-13.3479,6.2095,49.4832,-0,-.0013,-0,-.0014,0,0,15.005,-66.969,31.079,1.455,-6.956,.817,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,12.4725,-13.3651,6.2095,49.7168,-0,-.0012,-0,-7e-4,0,0,15.234,-67.62,31.534,1.476,-7.034,.786,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,12.7058,-13.3823,6.2095,49.9508,0,-.0012,0,-7e-4,0,0,15.458,-68.256,31.979,1.496,-7.111,.756,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,12.9393,-13.3995,6.2095,50.185,0,-.0012,0,-.0021,0,0,15.677,-68.879,32.415,1.516,-7.186,.726,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,13.1733,-13.4168,6.2095,50.4195,-0,-.0012,-0,-.0031,0,0,15.892,-69.488,32.842,1.536,-7.259,.697,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,13.4075,-13.4341,6.2095,50.6544,-0,-.0012,-0,-.0018,0,0,16.102,-70.084,33.259,1.555,-7.33,.668,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,13.642,-13.4514,6.2095,50.8895,0,-.0012,0,8e-4,0,0,16.306,-70.666,33.666,1.573,-7.4,.64,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,13.8768,-13.4687,6.2095,51.125,-0,-.0012,-0,.0025,0,0,16.507,-71.234,34.064,1.592,-7.468,.613,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,14.1119,-13.4861,6.2095,51.3607,-0,-.0012,-0,.0021,0,0,16.702,-71.789,34.453,1.609,-7.535,.586,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,14.3473,-13.5034,6.2095,51.5968,0,-.0011,0,9e-4,0,0,16.892,-72.331,34.832,1.627,-7.6,.56,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,14.583,-13.5208,6.2095,51.8331,0,-.0011,0,.001,0,0,17.078,-72.859,35.201,1.643,-7.663,.535,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,14.819,-13.5383,6.2095,52.0698,-0,-.0011,-0,.0019,0,0,17.26,-73.374,35.562,1.66,-7.725,.51,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,15.0553,-13.5557,6.2095,52.3067,0,-.0011,0,.0016,0,0,17.436,-73.875,35.913,1.676,-7.785,.486,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,15.2919,-13.5731,6.2095,52.5439,0,-.0011,0,-7e-4,0,0,17.608,-74.364,36.255,1.692,-7.844,.463,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,15.5287,-13.5906,6.2095,52.7814,-0,-.0011,-0,-.003,0,0,17.775,-74.839,36.587,1.707,-7.901,.44,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,15.7658,-13.6081,6.2095,53.0192,-0,-.0011,-0,-.0031,0,0,17.938,-75.301,36.911,1.722,-7.956,.418,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,16.0032,-13.6257,6.2095,53.2572,0,-.0011,0,-.0014,0,0,18.096,-75.75,37.225,1.736,-8.01,.396,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,16.2409,-13.6432,6.2095,53.4955,0,-.0011,0,-1e-4,0,0,18.25,-76.187,37.531,1.75,-8.062,.375,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,16.4789,-13.6608,6.2095,53.7341,-0,-.0011,-0,-4e-4,0,0,18.399,-76.61,37.827,1.764,-8.113,.355,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,16.7171,-13.6783,6.2095,53.973,-0,-.0011,-0,-8e-4,0,0,18.543,-77.02,38.114,1.777,-8.162,.335,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,16.9556,-13.6959,6.2095,54.2122,0,-.001,0,6e-4,0,0,18.683,-77.418,38.393,1.789,-8.21,.316,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,17.1944,-13.7136,6.2095,54.4516,0,-.001,0,.0028,0,0,18.819,-77.803,38.662,1.802,-8.256,.297,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,17.4334,-13.7312,6.2095,54.6913,-0,-.001,-0,.0035,0,0,18.95,-78.176,38.923,1.814,-8.301,.28,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,17.6727,-13.7489,6.2095,54.9312,0,-.001,0,.0017,0,0,19.076,-78.535,39.175,1.825,-8.344,.262,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,17.9123,-13.7666,6.2095,55.1715,0,-.001,0,-5e-4,0,0,19.199,-78.883,39.418,1.836,-8.386,.246,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,18.1521,-13.7843,6.2095,55.412,-0,-.001,-0,-.0011,0,0,19.317,-79.218,39.652,1.847,-8.426,.23,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,18.3923,-13.802,6.2095,55.6527,-0,-.001,-0,-5e-4,0,0,19.43,-79.54,39.878,1.857,-8.465,.214,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,18.6326,-13.8197,6.2095,55.8937,0,-.001,0,-7e-4,0,0,19.539,-79.851,40.096,1.867,-8.502,.199,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,18.8733,-13.8375,6.2095,56.135,0,-.001,0,-.0023,0,0,19.644,-80.149,40.304,1.877,-8.538,.185,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,19.1142,-13.8553,6.2095,56.3766,0,-.001,0,-.0032,0,0,19.745,-80.435,40.505,1.886,-8.572,.171,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,19.3553,-13.8731,6.2095,56.6184,-0,-.001,-0,-.0017,0,0,19.842,-80.709,40.696,1.895,-8.605,.158,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,19.5967,-13.8909,6.2095,56.8605,0,-.001,0,.001,0,0,19.934,-80.971,40.88,1.903,-8.637,.145,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,19.8384,-13.9087,6.2095,57.1028,-0,-.001,-0,.0024,0,0,20.022,-81.222,41.055,1.911,-8.667,.133,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,20.0804,-13.9266,6.2095,57.3454,-0,-.001,-0,.0016,0,0,20.106,-81.46,41.222,1.919,-8.695,.122,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,20.3226,-13.9444,6.2095,57.5883,-0,-.001,-0,8e-4,0,0,20.186,-81.687,41.381,1.926,-8.722,.111,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,20.5651,-13.9623,6.2095,57.8315,0,-.001,0,.0014,0,0,20.262,-81.903,41.532,1.933,-8.748,.101,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,20.8078,-13.9803,6.2095,58.0749,-0,-.001,-0,.0023,0,0,20.334,-82.107,41.675,1.939,-8.773,.091,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,21.0508,-13.9982,6.2095,58.3185,-0,-.001,-0,.0012,0,0,20.401,-82.3,41.81,1.946,-8.796,.082,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,21.2941,-14.0162,6.2095,58.5625,0,-.001,0,-.0015,0,0,20.465,-82.481,41.937,1.951,-8.818,.073,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,21.5376,-14.0341,6.2095,58.8067,0,-.001,0,-.0032,0,0,20.525,-82.651,42.056,1.957,-8.838,.065,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,21.7814,-14.0521,6.2095,59.0511,0,-.001,0,-.0025,0,0,20.581,-82.811,42.167,1.962,-8.857,.057,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,22.0255,-14.0701,6.2095,59.2959,0,-.001,0,-7e-4,0,0,20.634,-82.959,42.271,1.967,-8.875,.05,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,22.2699,-14.0882,6.2095,59.5409,-0,-.001,-0,-4e-4,0,0,20.682,-83.097,42.368,1.971,-8.892,.043,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,22.5145,-14.1062,6.2095,59.7861,-0,-.001,-0,-.001,0,0,20.727,-83.224,42.457,1.975,-8.907,.037,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,22.7594,-14.1243,6.2095,60.0317,0,-.001,0,-5e-4,0,0,20.768,-83.341,42.539,1.979,-8.921,.032,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,23.0045,-14.1424,6.2095,60.2775,-0,-.001,-0,.0018,0,0,20.805,-83.447,42.613,1.982,-8.934,.027,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,23.2499,-14.1605,6.2095,60.5236,-0,-.0011,-0,.0035,0,0,20.839,-83.544,42.681,1.985,-8.945,.022,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,23.4957,-14.1786,6.2095,60.77,0,-.0011,0,.0027,0,0,20.87,-83.63,42.741,1.988,-8.956,.018,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,23.7416,-14.1968,6.2095,61.0167,0,-.0011,0,4e-4,0,0,20.897,-83.706,42.795,1.991,-8.965,.014,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,23.9879,-14.215,6.2095,61.2636,-0,-.0011,-0,-9e-4,0,0,20.92,-83.773,42.841,1.993,-8.973,.011,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,24.2345,-14.2332,6.2095,61.5108,-0,-.0011,-0,-4e-4,0,0,20.941,-83.831,42.882,1.995,-8.98,.008,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,24.4813,-14.2514,6.2095,61.7583,0,-.0011,0,-3e-4,0,0,20.958,-83.88,42.916,1.996,-8.986,.006,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,24.7284,-14.2696,6.2095,62.0061,0,-.0011,0,-.0018,0,0,20.972,-83.919,42.944,1.997,-8.99,.004,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,24.9758,-14.2879,6.2095,62.2542,-0,-.0011,-0,-.0033,0,0,20.983,-83.951,42.965,1.998,-8.994,.002,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,25.2235,-14.3062,6.2095,62.5026,0,-.0011,0,-.0024,0,0,20.991,-83.974,42.982,1.999,-8.997,.001,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,25.4715,-14.3245,6.2095,62.7513,0,-.0011,0,4e-4,0,0,20.996,-83.989,42.992,2,-8.999,.001,30],[-6.1336,19.8305,2.4255,96.2666,.3832,-0,0,0,25.7198,-14.3428,6.2095,63.0002,-0,-.0011,-0,.0021,0,0,20.999,-83.998,42.998,2,-9,0,30]]}});var Lx=ca(()=>{jH();Oi();mi();Ti();yi();Si();vi();Ri();Mi();Ii();ji();Ni();ki();var y3=t=>document.querySelector(t),z1=(t,U=0,e=1)=>Math.min(e,Math.max(U,t)),JH=(t,U,e)=>(e=z1((e-t)/(U-t)),e*e*(3-2*e)),zt=(t,U,e)=>t+(U-t)*e,UH=location.hash.includes("film"),N1=location.hash.includes("embed"),s8=location.hash.includes("demo"),n3=jt.T,r8=jt.fps,na=(jt.f.length-1)/r8;UH&&document.body.classList.add("film");N1&&document.body.classList.add("embed");s8&&document.body.classList.add("demo");var n8=t=>{(N1||s8)&&parent!==window&&parent.postMessage({anpr:t},location.origin)},ue={plateEntry:"TN 45 AB 1234",plateExit:"TN 45 CD 5678",timeEntry:"10:42:18 AM",timeExit:"10:44:05 AM",dprMax:1.75,shadow:matchMedia("(max-width:800px)").matches?1024:2048},YH={film:[0,na],entry:[3.3,n3.exit-.02],exit:[n3.exit,n3.end-.02]},Ox=[[0,"LOCATION_REVEAL"],[3.3,"VEHICLE_APPROACHING"],[n3.track,"VEHICLE_TRACKING"],[n3.stopshot,"VEHICLE_STOPPING"],[9.6,"ANPR_SCANNING"],[11.24,"NUMBER_PLATE_DETECTED"],[13.55,"BARRIER_OPENING"],[15,"VEHICLE_ENTERING"],[17.95,"BARRIER_CLOSING"],[n3.exit,"VEHICLE_STOPPING"],[20,"ANPR_SCANNING"],[20.58,"NUMBER_PLATE_DETECTED"],[20.95,"BARRIER_OPENING"],[21.8,"VEHICLE_EXITING"],[24.6,"BARRIER_CLOSING"],[n3.end,"ENTRY_COMPLETED"]],LU=y3("#stage"),ia=y3("#gl"),D3;try{D3=new y1({canvas:ia,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:UH})}catch(t){throw document.body.classList.add("nogl"),n8("fail"),t}D3.toneMapping=Vp;D3.toneMappingExposure=1;D3.shadowMap.enabled=!0;D3.shadowMap.type=Qp;D3.shadowMap.autoUpdate=!1;var m3=new dH,C3=new _3(40,16/9,.05,3e3),j1={uT:{value:9},uReal:{value:1}},UU=new Ie(16777215,3);UU.castShadow=!0;UU.shadow.mapSize.set(UH?4096:ue.shadow,UH?4096:ue.shadow);UU.shadow.bias=-4e-4;UU.shadow.normalBias=.03;m3.add(UU,UU.target);var aa=new Et(12571886,9273196,.35);m3.add(aa);var Wx=new Vt;Wx.scale.setScalar(2500);var Yi=new dH,Ji=new IH(D3),qo,U8,M1=new h3(new Ot(2400,32,20),new j3({side:G3,depthWrite:!1,fog:!1,uniforms:{a:{value:new u0},b:{value:new u0},s:{value:new E},g:{value:new u0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b,s,g;varying vec3 d;void main(){vec3 n=normalize(d);float h=clamp(n.y,0.,1.);vec3 c=mix(b,a,pow(h,.48));c+=g*(pow(max(dot(n,s),0.),6.)*.35+pow(max(dot(n,s),0.),90.)*1.2);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));m3.add(M1);var mx={day:{az:122,el:44,sun:[1,.93,.83],si:5.2,top:"#2f6fc0",hor:"#bcd4ea",glow:"#fff1d8",hemi:.8,env:.8,exp:1.42,fog:"#c9d6e2"},evening:{az:244,el:13,sun:[1,.62,.34],si:4.2,top:"#4a6a9c",hor:"#f0c79a",glow:"#ffb066",hemi:1.15,env:.95,exp:1.95,fog:"#e4c4a2"}};m3.fog=new Pt(13227746,140,900);var Ex="float rs(float d){float x=clamp((uT-.42-d*.0042)/.75,0.,1.);return x<=0.?.0015:1.+2.35*pow(x-1.,3.)+1.35*pow(x-1.,2.);}";function i8(t,U){let e=H=>{H.uniforms.uT=j1.uT,H.vertexShader=`uniform float uT;
`+Ex+`
`+H.vertexShader.replace("#include <project_vertex>",`
 vec4 wq=vec4(transformed,1.);
 #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;
 #endif
 wq=modelMatrix*wq; float dd=${U?"length((modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xz)":"length(wq.xz)"}; if(uT<4.)wq.y=wq.y*rs(dd)-(uT<.42+dd*.0042?.7:0.);
 vec4 mvPosition=viewMatrix*wq; gl_Position=projectionMatrix*mvPosition;`)};return t.onBeforeCompile=e,t.customProgramCacheKey=()=>"lift"+U,t}var Ki=(t,U)=>i8(new bH({depthPacking:m1,side:t.side}),U);function Ax(t,U,e,H){let p=H,o=()=>(p=Math.imul(p^p>>>15,2246822507)+1831565813|0,((p^p>>>13)>>>0)/4294967296),n=new Float32Array(t*t),i=1,a=0;for(let r=0;r<e;r++){let B=U<<r,x=Float32Array.from({length:B*B},o);for(let g=0;g<t;g++)for(let P=0;P<t;P++){let $=P/t*B,h=g/t*B,D=$|0,l=h|0,_=($-D)**2*(3-2*($-D)),X=(h-l)**2*(3-2*(h-l)),O=(D+1)%B,m=(l+1)%B;n[g*t+P]+=i*((x[l*B+D]*(1-_)+x[l*B+O]*_)*(1-X)+(x[m*B+D]*(1-_)+x[m*B+O]*_)*X)}a+=i,i*=.6}let s=new Uint8Array(t*t*4);for(let r=0;r<t*t;r++)s[r*4]=s[r*4+1]=s[r*4+2]=n[r]/a*255,s[r*4+3]=255;let w=new ve(s,t,t);return w.wrapS=w.wrapT=bU,w.magFilter=b3,w.minFilter=aU,w.generateMipmaps=!0,w.anisotropy=8,w.needsUpdate=!0,w}var e8=(t,U,e)=>new Re().loadAsync(t).then(H=>(H.anisotropy=D3.capabilities.getMaxAnisotropy(),e&&(H.colorSpace=g3),H));function bx(t,U,e){let H=Ax(512,8,6,77),p=new KU({roughness:.9,metalness:0,envMapIntensity:.5});p.onBeforeCompile=n=>{Object.assign(n.uniforms,{uReal:j1.uReal,mf:{value:t},mn:{value:U},mp:{value:e},nz:{value:H}}),n.vertexShader=`varying vec3 vw;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vw=(modelMatrix*vec4(transformed,1.)).xyz;`),n.fragmentShader=`varying vec3 vw;uniform sampler2D mf,mn,mp,nz;uniform float uReal;
vec3 L(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
`+n.fragmentShader.replace("#include <map_fragment>",`
  vec2 p=vec2(vw.x,-vw.z);vec2 un=(p-vec2(0.,-4.))/64.+.5;vec3 k=texture2D(mf,p/680.+.5).rgb;
  if(max(abs(un.x-.5),abs(un.y-.5))<.498)k=texture2D(mn,un).rgb; if(max(abs(p.x),abs(p.y))>338.)k=vec3(0.);
  float n1=texture2D(nz,p*.11).r,n2=texture2D(nz,p*.9).r,n3=texture2D(nz,p*.012).r,n4=texture2D(nz,p*4.).r;
  vec3 asp=mix(L(74.,73.,71.),L(108.,104.,98.),smoothstep(.35,.68,n3*.55+n1*.45))*(.80+.4*n2)*(.86+.28*n4);
  vec2 bq=p*vec2(2.6,5.2);bq.x+=.5*mod(floor(bq.y),2.);vec2 bf=abs(fract(bq)-.5);float mo=smoothstep(.46,.49,max(bf.x,bf.y*.98));float fd=clamp(1.-length(vw-cameraPosition)/45.,0.,1.);
  vec3 pav=mix(L(184.,164.,142.),L(158.,139.,120.),fract(sin(dot(floor(bq),vec2(12.9,78.2)))*43758.5))*(.82+.36*n1);pav=mix(pav,pav*.62,mo*fd);
  vec3 dirt=mix(L(142.,118.,90.),L(178.,154.,122.),n1)*(.82+.36*n2);dirt=mix(dirt,mix(L(74.,88.,40.),L(112.,110.,60.),n2)*(.75+.5*n4),.75*smoothstep(.55,.68,n3));
  vec3 g=mix(dirt,pav,k.g);g=mix(g,asp,k.r);g=mix(g,L(232.,230.,222.),k.b*(.55+.5*n2));
  vec2 mu=p/460.+.5;vec3 mc=(max(abs(mu.x-.5),abs(mu.y-.5))<.5)?texture2D(mp,mu).rgb:L(243.,245.,248.);
  diffuseColor.rgb=mix(mc*1.05,g,uReal);`)};let o=new h3(new ge(6e3,6e3).rotateX(-Math.PI/2),p);o.receiveShadow=!0,o.position.y=.001,m3.add(o)}try{window.createImageBitmap=void 0}catch{}var Tx=y3("#bar i"),qi=0,L1=t=>t.then(U=>(qi++,Tx.style.width=qi/7*100+"%",U)),yx=new Q1().setMeshoptDecoder(Wi),C1=t=>L1(fetch(t).then(U=>U.arrayBuffer()).then(U=>yx.parseAsync(U,""))),P3={};function Ua(t){/paint/.test(t.name)&&(t.transparent=!1,t.alphaTest=.5,t.depthWrite=!0,t.clearcoat=1,t.clearcoatRoughness=.03,t.side=z3,t.emissiveIntensity=1.4),t.envMapIntensity=1.15}async function Sx(){let[t,U,e,H,p,o,n]=await Promise.all([C1(Qi),C1(Fi),C1(Ci),C1(Li),L1(e8(Vi,"image/png")),L1(e8(zi,"image/png")),L1(e8(Zi,"image/webp",!0))]);bx(p,o,n),t.scene.traverse(r=>{if(!r.isMesh)return;let B=r.material;r.castShadow=!/glass|led|lamp|sign|green/.test(B.name),r.receiveShadow=!0;let x=r.parent&&/^arm|counter|hub|stripes/.test(r.name)||(()=>{let g=r;for(;g;){if(g.name==="armA"||g.name==="armB")return!0;g=g.parent}return!1})();(B.name==="win_glass"||B.name==="win_curtain")&&(B.envMapIntensity=1.3),x||(i8(B,!1),r.customDepthMaterial=Ki(B,!1)),r.frustumCulled=!1}),m3.add(t.scene),P3.armA=t.scene.getObjectByName("armA"),P3.armB=t.scene.getObjectByName("armB"),P3.st=t.scene,U.scene.traverse(r=>{if(!r.isMesh)return;let B=r.material;B.side=z3;let x=/leaf/.test(B.name);x&&(B.color.set(/palm/.test(B.name)?"#6f8f42":"#648a36"),B.roughness=.7),r.castShadow=r.receiveShadow=!0;let g=r.isInstancedMesh;if(i8(B,g),x){let P=B.onBeforeCompile;B.onBeforeCompile=$=>{P($),$.vertexShader=`varying float vl;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vl=fract(sin(float(gl_VertexID/4)*12.9898)*43758.5453);`),$.fragmentShader=`varying float vl;
`+$.fragmentShader.replace("#include <map_fragment>","diffuseColor.rgb*=mix(.62,1.42,vl);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*.16;`)},B.customProgramCacheKey=()=>"leaf"+g}r.customDepthMaterial=Ki(B,g),r.frustumCulled=!1}),m3.add(U.scene),e.scene.traverse(r=>{r.isMesh&&(Ua(r.material),r.castShadow=!0,r.receiveShadow=!/paint/.test(r.material.name))}),m3.add(e.scene);for(let r of["A","B"]){let B=P3[r]={root:e.scene.getObjectByName("Car"+r),body:e.scene.getObjectByName(`Car${r}_body`),w:[],s:[]};for(let $ of["FL","FR","RL","RR"])B.w.push([e.scene.getObjectByName(`Car${r}_wheel${$}`),$[1]==="L"?1:-1]),$[0]==="F"&&B.s.push(e.scene.getObjectByName(`Car${r}_steer${$}`));B.pl=e.scene.getObjectByName(`Car${r}_plate${r==="A"?"F":"R"}`);let x=document.createElement("canvas");x.width=128,x.height=256;let g=x.getContext("2d");g.filter="blur(13px)",g.fillStyle="rgba(0,0,0,.92)",g.fillRect(26,26,76,204);let P=new h3(new ge(2.5,5.2).rotateX(-Math.PI/2),new iU({map:new ut(x),transparent:!0,depthWrite:!1,toneMapped:!1}));P.position.y=.014,P.renderOrder=1,B.root.add(P)}let i=H.scene.getObjectByName("Park0");H.scene.traverse(r=>{r.isMesh&&(Ua(r.material),r.castShadow=!0)});let a=[-71.8,-8.9],s=[.99729,-.0736],w=Math.atan2(s[1],s[0]);[[-47,"#ffffff"],[-37.5,"#b3262a"],[26,"#9aa1a6"]].forEach(([r,B],x)=>{let g=x?i.clone(!0):i,P=(r-a[0])/s[0],$=a[0]+s[0]*P-.0736*-2.55,h=a[1]+s[1]*P-2.55;g.position.set($,0,-h),g.scale.setScalar(1),g.rotation.set(0,w+Math.PI/2,0),x&&g.traverse(D=>{D.isMesh&&/paint|solid/.test(D.material.name)&&(D.material=D.material.clone(),D.material.color.set(B))}),m3.add(g)}),w8("day")}function w8(t){let U=P3.l=mx[t],e=U.az*Math.PI/180,H=U.el*Math.PI/180,p=P3.sd=new E(Math.sin(e)*Math.cos(H),Math.sin(H),-Math.cos(e)*Math.cos(H));UU.color.setRGB(...U.sun),UU.intensity=U.si,aa.intensity=U.hemi;let o=M1.material.uniforms;o.a.value.set(U.top),o.b.value.set(U.hor),o.s.value.copy(p),o.g.value.set(U.glow),m3.fog.color.set(U.fog),P3.exp=U.exp,D3.toneMappingExposure=U.exp,qo?.dispose(),Yi.add(M1);let n=D3.toneMapping;D3.toneMapping=XU,qo=Ji.fromScene(Yi,.02),m3.add(M1),m3.environment=qo.texture,m3.environmentIntensity=U.env,sa(200),P3.A.root.visible=P3.B.root.visible=!1,B8(new E(-3,0,6),45);let i=new lH(.3,1500,new GH(256,{type:ce,generateMipmaps:!0}));i.position.set(-4,1.1,8),i.update(D3,m3),U8?.dispose(),U8=Ji.fromCubemap(i.renderTarget.texture),D3.toneMapping=n,P3.A.root.visible=P3.B.root.visible=!0,m3.traverse(a=>{a.isMesh&&/paint|solid|chrome|mirror|alloy|win_|rail_glass|g_glass/.test(a.material.name)&&(a.material.envMap=U8.texture,a.material.envMapIntensity=/win_/.test(a.material.name)?.9:/glass/.test(a.material.name)?.7:.95,a.material.needsUpdate=!0),a.isMesh&&/g_lamp/.test(a.material.name)&&(a.material.emissiveIntensity=t==="day"?1.2:3.2)}),oe=!0}var Qx=.312,H8=jt.f,vx=null;function Fx(t){let U=z1(t*r8,0,H8.length-1.001),e=U|0,H=U-e,p=H8[e],o=H8[e+1],n=Math.hypot(p[18]-o[18],p[19]-o[19],p[20]-o[20])>1.2;return p.map((i,a)=>a>=18&&n?(H<.5,i):i+(o[a]-i)*H)}function sa(t){let U=vx=Fx(t);[["A",0],["B",8]].forEach(([H,p])=>{let o=P3[H];o.root.position.set(U[p],0,-U[p+1]),o.root.rotation.set(0,U[p+2]-Math.PI/2,0),o.body.position.y=U[p+7],o.body.rotation.set(-U[p+5],0,-U[p+6]);for(let n of o.s)n.rotation.set(0,U[p+4],0);for(let[n,i]of o.w)n.rotation.set(i*U[p+3]/Qx,0,0)}),P3.B.root.visible=t>18.85,P3.A.root.visible=gU!=="exit",P3.armA.rotation.set(0,0,U[16]),P3.armB.rotation.set(0,0,U[17]),j1.uT.value=t,j1.uReal.value=JH(.75,2,t);let e=t<4?z1((t-.63)/.75):1;return P3.A.root.scale.y=Math.max(.002,e),U}function B8(t,U){let e=UU.shadow.camera;e.left=e.bottom=-U,e.right=e.top=U,e.near=1,e.far=420,e.updateProjectionMatrix();let H=U*2/UU.shadow.mapSize.x;t.x=Math.round(t.x/H)*H,t.z=Math.round(t.z/H)*H,UU.target.position.copy(t),UU.position.copy(t).addScaledVector(P3.sd,200),UU.target.updateMatrixWorld(),UU.shadow.radius=U<30?2.2:1.4,D3.shadowMap.needsUpdate=!0}var le=new E,t8=new E;function Rx(t,U){C3.position.set(t[18],t[20],-t[19]),t8.set(t[21],t[23],-t[22]),C3.lookAt(t8);let e=2*Math.atan(18/t[24]),H=C3.aspect,p=H<1.45?Math.min(e*(H<.9?.82:.95),1.5):e;C3.fov=2*Math.atan(Math.tan(p/2)/H)*180/Math.PI,C3.updateProjectionMatrix();let o=U<3.3?zt(100,30,JH(0,3.3,U)):U>=n3.end?zt(32,75,JH(n3.end,na,U)):U<n3.track?38:U<n3.barrier?17:U<n3.exit?24:U<n3.street?22:34,n=o*.72;le.copy(t8).sub(C3.position).setY(0).normalize(),B8(new E(C3.position.x+le.x*n,0,C3.position.z+le.z*n),o)}var a8=y3("#hud"),k0=a8.getContext("2d"),ea=y3("#panel"),NH=1,ZH=1,kH=1;function Ha(t){let U=t.pl.geometry.attributes.position,e=[],H=[];for(let n=0;n<U.count;n++)le.fromBufferAttribute(U,n),t.pl.localToWorld(le),le.project(C3),H.push([(le.x*.5+.5)*NH,(-le.y*.5+.5)*ZH]);let p=H.map(n=>n[0]),o=H.map(n=>n[1]);return[Math.min(...p),Math.min(...o),Math.max(...p),Math.max(...o)]}var p8=(t,U,e)=>1-Math.pow(1-z1((e-t)/(U-t)),4);function ta(t,U,e,H,p,o,n){if(U<e||U>n)return;let[i,a,s,w]=t,r=s-i,B=w-a,x=p8(e,e+.3,U)*(1-JH(n-.15,n,U)),g=JH(o,o+.12,U),P=.055*r*(1+.7*(1-p8(e,e+.4,U)));if(U>H&&U<p){let h=(U-H)/(p-H);h=p-H>.6?.5-.5*Math.cos(h*Math.PI*2):h;let D=a+B*h,l=Math.pow(Math.sin(Math.PI*(U-H)/(p-H)),.35);for(let _ of[-1,1]){let X=k0.createLinearGradient(0,D,0,D+_*B*.18);X.addColorStop(0,`rgba(98,217,245,${.42*l})`),X.addColorStop(1,"rgba(98,217,245,0)"),k0.fillStyle=X,k0.fillRect(i,Math.min(D,D+_*B*.18),r,B*.18)}k0.strokeStyle=`rgba(217,250,255,${.95*l})`,k0.lineWidth=Math.max(1.5,r*.004),k0.beginPath(),k0.moveTo(i,D),k0.lineTo(s,D),k0.stroke()}i-=P,s+=P,a-=P,w+=P;let $=.085*r+6;k0.lineCap="round",k0.lineWidth=Math.max(2,r*.0055),k0.strokeStyle=`rgba(${zt(255,64,g)},${zt(255,235,g)},${zt(255,133,g)},${x})`;for(let[h,D,l,_]of[[i,a,1,1],[s,a,-1,1],[i,w,1,-1],[s,w,-1,-1]])k0.beginPath(),k0.moveTo(h+l*$,D),k0.lineTo(h,D),k0.lineTo(h,D+_*$),k0.stroke();if(g){let h=Math.max(10,r*.028)*(.6+.4*p8(o,o+.3,U));k0.fillStyle=`rgba(23,168,92,${x*g})`,k0.beginPath(),k0.arc(s,a,h,0,7),k0.fill(),k0.strokeStyle=`rgba(255,255,255,${x*g})`,k0.lineWidth=h*.2,k0.beginPath(),k0.moveTo(s-h*.42,a+h*.02),k0.lineTo(s-h*.1,a+h*.34),k0.lineTo(s+h*.44,a-h*.32),k0.stroke()}}var pa="";function Cx(t){if(k0.setTransform(kH,0,0,kH,0,0),k0.clearRect(0,0,NH,ZH),UH)return;eU||(m3.updateMatrixWorld(),t>10.35&&t<n3.panel&&ta(Ha(P3.A),t,10.38,10.45,11.2,11.24,11.75),t>19.9&&t<n3.exitwide&&ta(Ha(P3.B),t,19.9,20.06,20.56,20.58,20.95));let U=!eU&&t>n3.panel+.1&&t<n3.barrier?"e":!eU&&t>n3.exitwide+.07&&t<n3.street?"x":"";U!==pa&&(pa=U,U?(y3("#pn").textContent=U==="e"?ue.plateEntry:ue.plateExit,y3("#pm").textContent=U==="e"?"ENTRY":"EXIT",y3("#pt").textContent=U==="e"?ue.timeEntry:ue.timeExit,ea.className=U==="e"?"on left":"on right"):ea.classList.remove("on")),y3("#osm").classList.toggle("on",t<3.3||t>n3.end)}var gU="film",H3=0,WU=!1,eU=!1,oe=!0,ra=!0,oa=0,I1="IDLE";function h8(t){if(t===I1)return;let U=I1;I1=t,LU.dataset.state=t,LU.dispatchEvent(new CustomEvent("anpr:state",{bubbles:!0,detail:{from:U,to:t,time:H3}}))}function Mx(t){let U="IDLE";for(let[e,H]of Ox)t>=e&&(U=H);return U}function qe(){y3("#play").textContent=WU?"Pause":H3>=YH[gU][1]-.02?"Play again":"Play";for(let t of["entry","exit"])y3("#"+t).setAttribute("aria-pressed",gU===t);y3("#explore").setAttribute("aria-pressed",eU),LU.style.touchAction=eU?"none":"pan-y",LU.style.cursor=eU?"grab":""}function Ge(t){gU=t,H3=YH[t][0],eU=!1,E3.enabled=!1,WU=!0,oe=!0,qe()}var E3=new R1(C3,LU);E3.enabled=!1;E3.enableDamping=!0;E3.maxPolarAngle=1.5;E3.minPolarAngle=.5;E3.minDistance=7;E3.maxDistance=19;E3.minAzimuthAngle=-.62;E3.maxAzimuthAngle=.62;E3.enablePan=!1;E3.addEventListener("change",()=>oe=!0);LU.style.touchAction="pan-y";var o8=window.IYANEXT_ANPR={config:ue,get state(){return I1},get time(){return H3},entry:()=>Ge("entry"),exit:()=>Ge("exit"),replay:()=>Ge(gU),pause(){WU=!1,qe()},resume(){H3>=YH[gU][1]-.02?Ge(gU):(eU=!1,E3.enabled=!1,WU=!0,qe())},reset(){Ge("film"),WU=!1,h8("IDLE"),qe()},light:t=>w8(t),info:()=>({...D3.info.render,...D3.info.memory})},V1=new Me(16774892,0,7,1.6);m3.add(V1);function wa(){let t=sa(H3);D3.toneMappingExposure=(P3.exp||1.4)*(eU||H3<15.8||H3>=n3.street?1:H3<n3.exit?1+.18*JH(15.8,18.2,H3):1.28);let U=H3>9.5&&H3<n3.barrier,e=H3>n3.exit&&H3<n3.exitwide;V1.intensity=U?9:e?8:0,U&&V1.position.set(-2.2,2.1,-.6),e&&V1.position.set(2.2,2.4,-10),eU?(C3.fov=C3.aspect<1?62:42,C3.updateProjectionMatrix(),B8(E3.target.clone().setY(0),46)):Rx(t,H3),D3.render(m3,C3),Cx(H3),h8(Mx(H3))}function Ba(t){requestAnimationFrame(Ba);let U=Math.min(.05,(t-oa)/1e3);oa=t,!(!ra||document.hidden)&&(WU&&(H3+=U,H3>=YH[gU][1]&&(N1&&gU==="entry"?H3=YH.entry[0]:(H3=YH[gU][1],WU=!1,h8("ENTRY_COMPLETED"),qe())),oe=!0),eU&&E3.update(),oe&&(oe=!1,wa()))}function ha(){NH=LU.clientWidth,ZH=LU.clientHeight,kH=UH?1:Math.min(devicePixelRatio||1,ue.dprMax),D3.setPixelRatio(kH),D3.setSize(NH,ZH,!1),a8.width=NH*kH,a8.height=ZH*kH,C3.aspect=NH/ZH,oe=!0}new ResizeObserver(ha).observe(LU);new IntersectionObserver(t=>{ra=t[0].isIntersecting},{threshold:.05}).observe(LU);ha();Sx().then(()=>{if(document.body.classList.add("ready"),UH){window.filmFrame=(t,U=0)=>(H3=(t+U)/r8,gU="film",wa(),ia.toDataURL("image/jpeg",.95)),window.READY=!0;return}y3("#play").onclick=()=>WU?o8.pause():o8.resume(),y3("#replay").onclick=()=>o8.replay(),y3("#entry").onclick=()=>Ge("entry"),y3("#exit").onclick=()=>Ge("exit");for(let t of document.querySelectorAll("[data-light]"))t.onclick=()=>{w8(t.dataset.light),document.querySelectorAll("[data-light]").forEach(U=>U.setAttribute("aria-pressed",U===t))};y3("#explore").onclick=()=>{eU=!eU,eU?(WU=!1,gU==="exit"?H3=20.6:(H3<9.3||H3>=13.3)&&(H3=12.6),E3.enabled=!0,E3.target.set(-.8,1.5,.5),C3.position.set(2.5,5.2,17.5),E3.update()):E3.enabled=!1,oe=!0,qe()},matchMedia("(prefers-reduced-motion:reduce)").matches?(H3=12.6,WU=!1,oe=!0):N1||s8?Ge("entry"):WU=!0,qe(),requestAnimationFrame(Ba),n8("ready")}).catch(t=>{console.error(t),document.body.classList.add("nogl"),n8("fail")})});export default Lx();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
