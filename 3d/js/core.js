// Ядро: рендер, атлас текстур, сборщик геометрии, персонажи
import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import {phone,post,env,sky,water,seeU} from './look.js';
export {T,sky,water};
export const U=18;                       // игровых пикселей в одной единице 3D
export const SNOWC='#eef3ff';
export const gl=new T.WebGLRenderer({canvas:document.getElementById('gl'),antialias:false,powerPreference:'high-performance'});
gl.debug.checkShaderErrors=false;
/* на телефоне край тени сглаживаем четырьмя пробами вместо двадцати пяти */
if(phone){const k='shadowmap_pars_fragment',s=T.ShaderChunk[k],a=s.indexOf('#if defined( SHADOWMAP_TYPE_PCF )'),z=s.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )');if(a<0||z<0)throw new Error('тени');T.ShaderChunk[k]=s.slice(0,a)+`#if defined( SHADOWMAP_TYPE_PCF )
vec2 q_=shadowCoord.xy*shadowMapSize-.5,f_=fract(q_);vec2 u_=(floor(q_)+.5)/shadowMapSize,e_=1./shadowMapSize;
shadow=mix(mix(texture2DCompare(shadowMap,u_,shadowCoord.z),texture2DCompare(shadowMap,u_+vec2(e_.x,0.),shadowCoord.z),f_.x),mix(texture2DCompare(shadowMap,u_+vec2(0.,e_.y),shadowCoord.z),texture2DCompare(shadowMap,u_+e_,shadowCoord.z),f_.x),f_.y);
`+s.slice(z)}
gl.shadowMap.enabled=true;gl.shadowMap.type=phone?T.PCFShadowMap:T.PCFSoftShadowMap;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.08;export const Q=post(gl);
export const camera=new T.PerspectiveCamera(42,1,.1,140);
let sd=5;export const R=()=>(sd=sd*16807%2147483647)/2147483647;export const reseed=n=>{sd=n};export const keepSeed=f=>{const q=sd;f();sd=q};
/* ---- атлас: один материал на весь мир ---- */
const AS=2048,AH=4096,ac=document.createElement('canvas'),ec=document.createElement('canvas');ac.width=ec.width=AS;ac.height=ec.height=AH;
const ag=ac.getContext('2d'),eg=ec.getContext('2d');ag.fillStyle='#fff';ag.fillRect(0,0,AS,AH);eg.fillStyle='#000';eg.fillRect(0,0,AS,AH);
let ax=2,ay=2,ah=0;
export function cell(w,h,draw){if(ax+w+4>AS){ax=2;ay+=ah+4;ah=0}if(ay+h>AH)throw new Error('атлас переполнен');const x=ax,y=ay;ax+=w+4;ah=Math.max(ah,h);
  [[ag,0],[eg,1]].forEach(([g,e])=>{g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();draw(g,e);g.restore()});
  const p=.5;return{u0:(x+p)/AS,u1:(x+w-p)/AS,v1:1-(y+p)/AH,v0:1-(y+h-p)/AH}}
export const PLAIN=cell(8,8,(g,e)=>{g.fillStyle=e?'#000':'#fff';g.fillRect(0,0,8,8)});
const glows={};export const glow=c=>glows[c]??=cell(8,8,g=>{g.fillStyle=c;g.fillRect(0,0,8,8)});
const signs={};export function sign(s,bg,fg='#fff'){return signs[s+bg]??=Object.assign(cell(s.length*16+20,30,(g,e)=>{const W=s.length*16+20;g.fillStyle=bg;if(e)g.globalAlpha=.45;g.fillRect(0,0,W,30);g.globalAlpha=1;g.fillStyle=fg;g.font='16px "Press Start 2P"';g.textAlign='center';g.fillText(s,W/2,24)}),{k:(s.length*16+20)/30})}
const tA=new T.CanvasTexture(ac),tE=new T.CanvasTexture(ec);[tA,tE].forEach(t=>{t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.anisotropy=4});
export const atlasDone=()=>{tA.needsUpdate=tE.needsUpdate=true};
export const atlasUse=()=>(ay+ah)/AH;
export const MAT=new T.MeshStandardMaterial({map:tA,emissiveMap:tE,emissive:'#ffffff',emissiveIntensity:.85,vertexColors:true,roughness:.8,envMapIntensity:.5});MAT.defines={...MAT.defines,CITY:1};
/* то же самое, но тает перед камерой: фонари, деревья, вывески */
export const SEE=MAT.clone();SEE.defines={STANDARD:'',CITY:1,SEE:1};SEE.onBeforeCompile=q=>{q.uniforms.seeU=seeU};
/* дом, к которому прижались спиной: перед героями в нём тает окошко */
export const HSE=MAT.clone();HSE.defines={STANDARD:'',CITY:1,SEE:1,HOUSE:1};HSE.onBeforeCompile=SEE.onBeforeCompile;
/* блестящая краска для машин */
export const GLOSS=MAT.clone();GLOSS.roughness=.22;GLOSS.metalness=.15;GLOSS.envMapIntensity=1.5;GLOSS.defines={STANDARD:''};
/* ящик со скруглёнными краями */
const rbs={};export function rbox(w,h,d,r=.1,s=4){return rbs[[w,h,d,r,s]]??=(()=>{const g=new T.BoxGeometry(w,h,d,s,s,s),P=g.attributes.position,N=g.attributes.normal,v=new T.Vector3(),c=new T.Vector3();r=Math.min(r,w/2,h/2,d/2);const X=w/2-r,Y=h/2-r,Z=d/2-r,
  // узлы сетки сдвигаем к краям, чтобы скругление было гладким
  k=(q,half)=>{const a=q/half;return Math.sign(a)*Math.min(1,Math.abs(a)<.99&&Math.abs(a)>.3?1-r/half*.45:Math.abs(a))*half};
  for(let i=0;i<P.count;i++){v.set(k(P.getX(i),w/2),k(P.getY(i),h/2),k(P.getZ(i),d/2));c.set(Math.max(-X,Math.min(X,v.x)),Math.max(-Y,Math.min(Y,v.y)),Math.max(-Z,Math.min(Z,v.z)));v.sub(c).normalize();if(!v.lengthSq())v.set(N.getX(i),N.getY(i),N.getZ(i));N.setXYZ(i,v.x,v.y,v.z);P.setXYZ(i,c.x+v.x*r,c.y+v.y*r,c.z+v.z*r)}return g})()}
/* ---- сборщик геометрии ---- */
const cc={},lin=c=>cc[c]??=(q=>[q.r,q.g,q.b])(new T.Color(c));
export class GB{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[]}
  quad(a,b,c,d,n,uv,col){const k=this.p.length/3,q=lin(col);this.p.push(...a,...b,...c,...d);for(let i=0;i<4;i++){this.n.push(...n);this.c.push(...q)}this.u.push(uv.u0,uv.v0,uv.u1,uv.v0,uv.u1,uv.v1,uv.u0,uv.v1);this.i.push(k,k+1,k+2,k,k+2,k+3);return this}
  // ящик от угла до угла; o.f — текстура спереди, o.s — по бокам, o.a — везде
  box(x0,y0,z0,x1,y1,z1,col='#fff',o={}){const P=o.a||PLAIN,f=o.f||P,s=o.s||P,fc=o.f?(o.fc||'#fff'):col,sc=o.sc||col;
    this.quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],f,fc);this.quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1],o.b||s,o.bc||(o.b?'#fff':sc));
    this.quad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],s,sc);this.quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],s,sc);
    this.quad([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0],P,o.t||col);if(y0>.3)this.quad([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],P,col);return this}
  // ящик от центра
  cb(w,h,d,x,y,z,col,o){return this.box(x-w/2,y-h/2,z-d/2,x+w/2,y+h/2,z+d/2,col,o)}
  geo(g,x,y,z,col,o={}){const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(...(o.r||[0,0,0]))),new T.Vector3(...(o.s||[1,1,1])));
    g=g.index?g.toNonIndexed():g.clone();if(o.flat!==0){g.deleteAttribute('normal');g.computeVertexNormals()}g.applyMatrix4(m);const k=this.p.length/3,P=g.attributes.position,N=g.attributes.normal,q=lin(col),uv=o.a||PLAIN,u=(uv.u0+uv.u1)/2,v=(uv.v0+uv.v1)/2;
    for(let i=0;i<P.count;i++){this.p.push(P.getX(i),P.getY(i),P.getZ(i));this.n.push(N.getX(i),N.getY(i),N.getZ(i));this.u.push(u,v);this.c.push(...q);this.i.push(k+i)}return this}
  cyl(r0,r1,h,x,y,z,col,seg=8,o){return this.geo(new T.CylinderGeometry(r1,r0,h,seg>7&&Math.max(r0,r1)>.2?seg+4:seg),x,y+h/2,z,col,{flat:seg>7?0:1,...o})}
  // скруглённый ящик от центра
  rb(w,h,d,x,y,z,col,r=.12,o){return this.geo(rbox(w,h,d,r,3),x,y,z,col,{flat:0,...o})}
  ball(r,x,y,z,col,o={}){return this.geo(new T.SphereGeometry(r,(o.seg||10)+(r>.25?2:-1),(o.seg2||7)+(r>.25?2:-1)),x,y,z,col,{flat:0,...o})}
  // вывеска на стене: центр x, низ y, стена z
  sign(c,x,y,z,h){const w=c.k*h;this.box(x-w/2,y,z,x+w/2,y+h,z+.14,'#fff',{f:c});this.box(x-w/2-.04,y+h,z,x+w/2+.04,y+h+.09,z+.2,SNOWC);return this}
  build(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.i);return g}
  mesh(p,o={}){const m=new T.Mesh(this.build(),o.mat||MAT);m.castShadow=o.cast!==0;m.receiveShadow=o.recv!==0;if(p)p.add(m);return m}}
export const canvasTex=(w,h,f,near=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;if(near)t.magFilter=T.NearestFilter;return t};
const radial=(...st)=>canvasTex(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);st.forEach(([k,c])=>q.addColorStop(k,c));g.fillStyle=q;g.fillRect(0,0,64,64)},false);
export const glowTex=radial([0,'rgba(255,222,150,.85)'],[.35,'rgba(255,200,120,.25)'],[1,'rgba(255,190,110,0)']);
export const softTex=radial([0,'rgba(255,215,150,.5)'],[.6,'rgba(255,200,130,.16)'],[1,'rgba(255,190,110,0)']);
const flakeTex=radial([0,'rgba(255,255,255,1)'],[.35,'rgba(255,255,255,.75)'],[1,'rgba(255,255,255,0)']);
/* ---- сердечко ---- */
const hs=new T.Shape();hs.moveTo(0,-.3);hs.bezierCurveTo(-.5,.05,-.32,.42,0,.16);hs.bezierCurveTo(.32,.42,.5,.05,0,-.3);
export const heartG=new T.ExtrudeGeometry(hs,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:6});heartG.center();
export const heartM=new T.MeshStandardMaterial({color:'#ff5f86',emissive:'#ff2f66',emissiveIntensity:.75,roughness:.4});
export class Hearts{constructor(n,p){this.m=new T.InstancedMesh(heartG,heartM,n);this.m.frustumCulled=false;this.m.count=0;this.n=n;this.o=new T.Object3D();p.add(this.m)}
  begin(){this.k=0}put(x,y,z,s=1,ry=0){if(this.k>=this.n)return;this.o.position.set(x,y,z);this.o.rotation.set(0,ry,0);this.o.scale.setScalar(s);this.o.updateMatrix();this.m.setMatrixAt(this.k++,this.o.matrix)}end(){this.m.count=this.k;this.m.instanceMatrix.needsUpdate=true}}
/* ---- свет и сцена ---- */
export function stage(o={}){const S=new T.Scene();S.background=new T.Color(o.sky||'#18204a');if(o.fog!==null)S.fog=new T.Fog(o.fog||'#222b5c',o.near||26,o.far||66);/* в помещении тумана нет, но для видеочипа материал тот же: не надо готовить его заново */else S.fog=new T.Fog('#000000',1e5,2e5);
  const out=o.fog!==null;S.environment=env(gl,out?'out':'in');S.userData.bloom=out?1:.75;
  S.add(new T.HemisphereLight(o.h1||'#8ea6ff',o.h2||'#4a4270',(o.hi??.85)*(out?.8:.92)));const sun=new T.DirectionalLight(o.sun||'#c2d0ff',o.si??1.15);const q=o.area||17;
  sun.castShadow=true;sun.shadow.mapSize.set(...(phone?[1536,1536]:[2048,2048]));Object.assign(sun.shadow.camera,{left:-q,right:q,top:q,bottom:-q,far:70});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun,sun.target);
  S.userData.sun=sun;S.userData.dir=o.dir||[9,16,11];return S}
/* карта теней едет за нами ровно по своим клеточкам, иначе края теней дрожат на ходу */
const ax_=new T.Vector3(),ay_=new T.Vector3(),az_=new T.Vector3(),at_=new T.Vector3();
export function aimSun(S,x,z){const s=S.userData.sun,d=S.userData.dir,c=s.shadow.camera,k=(c.right-c.left)/s.shadow.mapSize.x;az_.set(...d).normalize();ax_.set(0,1,0).cross(az_).normalize();ay_.copy(az_).cross(ax_);at_.set(x,0,z);const a=at_.dot(ax_),b=at_.dot(ay_);
  at_.addScaledVector(ax_,Math.round(a/k)*k-a).addScaledVector(ay_,Math.round(b/k)*k-b);s.target.position.copy(at_);s.position.set(at_.x+d[0],at_.y+d[1],at_.z+d[2])}
/* ---- мы ---- */
const HM=o=>{const m=new T.MeshStandardMaterial({roughness:.62,envMapIntensity:.8,...o});m.defines={STANDARD:'',HERO:1};return m};
const ms={};export const solid=c=>ms[c]??=HM({color:c});
const bx=(p,w,h,d,x,y,z,m,r)=>{const o=new T.Mesh(rbox(w,h,d,r??Math.min(.11,Math.min(w,h,d)*.42)),typeof m==='string'?solid(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
/* лицо: большие живые глаза с бликами, ресницы, румянец, улыбка */
function face(o,shut){return canvasTex(256,256,c=>{const g=o.girl,br=g?'#5a3a24':'#38241a',el=(x,y,a,b,k)=>{c.fillStyle=k;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()},ln=(w,k,...q)=>{c.strokeStyle=k;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[2],q[3],q[4],q[5]);c.stroke()};c.fillStyle=o.skin;c.fillRect(0,0,256,256);
  [46,210].forEach(x=>{const q=c.createRadialGradient(x,172,2,x,172,32);q.addColorStop(0,g?'rgba(255,110,120,.6)':'rgba(240,110,95,.38)');q.addColorStop(1,'rgba(255,120,120,0)');c.fillStyle=q;c.fillRect(x-34,138,68,68)});
  [-1,1].forEach(s=>{const x=128+s*50,y=126;if(shut){ln(7,br,x-20,y+4,x,y+18,x+20,y+4);if(g)ln(5,br,x+s*19,y+5,x+s*25,y+7,x+s*29,y+1)}
    else{const w=g?22:19,h=g?28:22;el(x,y,w,h,'#ffffff');c.save();c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.clip();const q=c.createLinearGradient(0,y-24,0,y+24);q.addColorStop(0,o.eye2||'#24170f');q.addColorStop(1,o.eye);el(x-s*2,y+2,g?16.5:14,g?22:18,q);el(x-s*2,y+2,g?8:7,g?11:9,'#140e14');c.fillStyle='rgba(30,20,50,.22)';c.fillRect(x-30,y-32,60,g?13:11);c.restore();el(x-s*2+6,y-7,5.5,6.5,'#fff');el(x-s*2-6,y+11,3,3.5,'rgba(255,255,255,.8)');
      ln(g?8:6,br,x-w,y-h*.45,x,y-h*1.5,x+w,y-h*.45);if(g){ln(5,br,x+s*w*.9,y-h*.5,x+s*(w+7),y-h*.55,x+s*(w+11),y-h*.95);ln(4,br,x+s*w*.6,y-h*.85,x+s*(w*.9),y-h,x+s*(w+4),y-h*1.3)}}
    ln(g?6:10,br,x-s*18,y-(g?44:36),x+s*2,y-(g?53:45),x+s*22,y-(g?43:36))});
  ln(5,'rgba(190,110,85,.6)',122,160,128,164,134,160);if(g){ln(9,'#d9566c',109,181,128,202,147,181);ln(3,'rgba(255,255,255,.55)',121,191,128,194,135,191)}else ln(6,'#a85a4c',108,184,130,200,150,181)},false)}
export function person(o){const g=new T.Group(),b=new T.Group();g.add(b);
  const leg=s=>{const l=new T.Group();l.position.set(s*.15,.62,0);bx(l,.25,.5,.29,0,-.25,0,o.pants);if(o.wide){bx(l,.295,.26,.35,0,-.39,.005,o.pants,.05);bx(l,.03,.44,.02,s*.07,-.25,.148,o.crease,.008)}else if(o.crease)bx(l,.03,.4,.02,-s*.03,-.22,.145,o.crease,.008);bx(l,.27,.17,.4,0,-.535,.05,o.shoe,.08);bx(l,.275,.05,.405,0,-.6,.05,o.sole||'#dfe3ee',.02);b.add(l);return l};
  const arm=s=>{const a=new T.Group();a.position.set(s*.39,1.2,0);bx(a,.21,.52,.25,0,-.19,0,o.coat,.1);bx(a,.22,.09,.26,0,-.42,0,o.cuff||o.coat,.04);bx(a,.16,.16,.19,0,-.51,0,o.skin,.08);b.add(a);return a};
  const L=[leg(-1),leg(1)],A=[arm(-1),arm(1)];bx(b,.62,.7,.4,0,.94,0,o.coat,.13);let bag=null;
  if(o.fit==='her'){/* красная куртка с тонкой молнией, как в первой игре, и чёрная сумочка в руке */
    bx(b,.6,.07,.415,0,.625,0,o.dark,.03);bx(b,.035,.6,.03,0,.93,.2,o.zip,.01);bx(b,.05,.07,.035,0,1.17,.21,o.zip,.012);bx(b,.5,.13,.42,0,1.285,0,o.light,.06);bx(b,.1,.15,.03,0,1.285,.205,o.skin,.02);[-1,1].forEach(s=>{bx(b,.15,.03,.03,s*.185,.8,.2,o.dark,.012);bx(b,.24,.05,.34,s*.17,1.27,-.02,o.light,.025)});
    bag=new T.Group();bag.position.set(.05,-.6,.02);A[1].add(bag);bx(bag,.13,.27,.36,0,-.2,0,o.bag,.05);bx(bag,.14,.1,.37,0,-.11,0,'#22222a',.04);[-.09,.09].forEach(z=>bx(bag,.03,.05,.045,.065,-.17,z,o.gold,.012));[-.11,.11].forEach(z=>bx(bag,.03,.16,.03,0,-.01,z,o.bag,.012));bx(bag,.03,.03,.25,0,.07,0,o.bag,.012)}
  else if(o.fit==='him'){/* чёрная куртка нараспашку, под ней тёмно-синяя футболка с рисунком */
    bx(b,.6,.07,.415,0,.625,0,o.dark,.03);bx(b,.25,.6,.03,0,.96,.195,o.tee,.012);[-1,1].forEach(s=>{const q=bx(b,.05,.64,.05,s*.145,.95,.205,o.light,.018);q.rotation.z=-s*.05;const c=bx(b,.15,.13,.05,s*.19,1.235,.195,o.light,.025);c.rotation.z=s*.35;bx(b,.13,.03,.03,s*.225,.8,.2,o.light,.012)});bx(b,.095,.19,.02,0,1.0,.213,o.print,.012);bx(b,.045,.05,.02,-.03,1.11,.213,o.print,.01);bx(b,.045,.05,.02,.03,.88,.213,'#8c90a0',.01);bx(b,.54,.12,.4,0,1.28,-.03,o.light,.055);bx(b,.24,.12,.06,0,1.285,.165,o.skin,.02)}
  else if(o.girl){bx(b,.055,.62,.03,0,.93,.2,'#fff0c8',.012);[.78,.94,1.1].forEach(y=>bx(b,.05,.05,.03,.085,y,.2,'#ffd98a',.02));bx(b,.655,.13,.44,0,.64,0,'#fff3e6',.06);bx(b,.62,.17,.46,0,1.27,0,'#fff3e6',.085);[-1,1].forEach(s=>bx(b,.13,.03,.03,s*.19,.83,.205,'#a82832',.012))}
  else if(!o.npc){bx(b,.2,.5,.03,0,1.02,.195,'#e8ecf6',.012);bx(b,.05,.46,.03,0,.97,.212,'#8d96ae',.012);bx(b,.62,.17,.47,0,1.28,0,'#8c2f43',.085);bx(b,.16,.36,.1,.16,1.08,.21,'#8c2f43',.045);bx(b,.17,.07,.105,.16,.93,.21,'#e9d9c4',.03);[-1,1].forEach(s=>bx(b,.15,.03,.03,s*.2,.82,.2,'#151826',.012))}
  const h=new T.Group();h.position.y=1.34;b.add(h);const f0=HM({map:face(o,0)}),f1=HM({map:face(o,1)}),sk=solid(o.skin);
  const hd=bx(h,.68,.62,.6,0,.33,0,[sk,sk,sk,sk,f0,sk],.15);bx(h,.77,.27,.72,0,.63,-.02,o.hair,.12);bx(h,.76,.52,.24,0,.4,-.27,o.hair,.11);
  if(o.girl){/* длинные волосы прядями */bx(h,.74,1.02,.21,0,.08,-.29,o.hair,.1);[-.24,-.08,.08,.24].forEach((x,i)=>bx(h,.185,.72+(i%3?.1:0),.15,x,-.12-(i%3?.05:0),-.335,i%2?o.hair:o.hair3||o.hair2,.07));[-1,1].forEach(s=>{bx(h,.13,.9,.34,s*.365,.15,-.09,o.hair,.065);bx(h,.125,.62,.16,s*.355,-.02,.13,o.hair2,.06);bx(h,.12,.3,.13,s*.33,-.28,.16,o.hair,.055);const q=bx(h,.33,.13,.1,s*.17,.585,.285,s>0?o.hair:o.hair2,.05);q.rotation.z=-s*.28});[-.2,-.07,.07,.2].forEach((x,i)=>{const q=bx(h,.16,.1,.62,x,.745-(i%3?0:.02),-.02,o.hair,.05);q.rotation.z=-x*.7});
    const e=[-1,1].map(s=>bx(h,.05,.05,.05,s*.36,.17,.12,'#ffe9b0',.025));void e}
  else{[-1,1].forEach(s=>{bx(h,.1,.34,.44,s*.355,.48,-.08,o.hair,.05);bx(h,.07,.15,.13,s*.365,.3,.02,o.skin,.035)});[-.25,-.09,.07,.22].forEach((x,i)=>{const q=bx(h,.21,i%2?.22:.17,.15,x,.6,.27,i%2?o.hair2:o.hair,.06);q.rotation.z=-.22+i*.07;q.rotation.x=-.15});[-.2,0,.2].forEach((x,i)=>{const q=bx(h,.24,.15,.46,x,.765,-.02,i%2?o.hair2:o.hair,.065);q.rotation.z=.12-i*.1});bx(h,.3,.12,.2,-.04,.8,.16,o.hair2,.055)}
  return{g,b,h,hd,L,A,bag,ph:0,face:0,v:0,bl:2+Math.random()*3,lx:null,lz:null,arm:null,
    // поставить и оживить: позиция, куда смотреть стоя, время кадра, высота
    set(x,z,idle,dt,y=0){let vx=0,vz=0;if(this.lx!==null&&dt>0){vx=(x-this.lx)/dt;vz=(z-this.lz)/dt;if(Math.hypot(vx,vz)>30)vx=vz=0}this.lx=x;this.lz=z;const fk=this.fake!=null,s=fk?this.fake:Math.hypot(vx,vz);this.v+=(s-this.v)*Math.min(1,dt*12);
      const a=s>.6&&!fk?Math.atan2(vx,vz):idle;let d=a-this.face;d=Math.atan2(Math.sin(d),Math.cos(d));this.face+=d*Math.min(1,dt*(s>.6?11:7));this.ph+=dt*Math.min(s,9)*2.1;
      const w=Math.sin(this.ph)*Math.min(1,this.v/2)*.65;L[0].rotation.x=this.sit?-1.45:w;L[1].rotation.x=this.sit?-1.45:-w;A[0].rotation.x=this.arm?this.arm[0]:-w*.8;A[1].rotation.x=this.arm?this.arm[1]:w*.8;
      /* руки: третье и четвёртое число — в сторону; поднятые выше плеч сами расходятся, чтобы не лезть в голову */for(let i=0;i<2;i++){const q=this.arm&&this.arm[i+2],e=Math.max(0,Math.min(1,(-A[i].rotation.x-1.8)/.7));A[i].rotation.z=q??(i?1:-1)*e*e*(3-2*e)*.55}
      b.position.y=Math.abs(Math.sin(this.ph))*.05*Math.min(1,this.v);b.scale.y=1+Math.sin(performance.now()/450+g.id)*.008;
      if(bag)bag.visible=!this.arm&&!this.sit&&!this.shut&&!this.nobag;this.bl-=dt;if(this.bl<0)this.bl=2.5+Math.random()*3;hd.material[4]=this.bl<.12||this.shut?f1:f0;g.position.set(x,y,z);g.rotation.set(0,this.face,0)}}}
export const HERO={girl:1,skin:'#f6cfae',hair:'#b98a52',hair2:'#d9b271',hair3:'#c89c60',fit:'her',coat:'#d8393a',dark:'#a82a2e',light:'#ef6a5e',zip:'#ecd89c',bag:'#141418',gold:'#d9c27a',pants:'#cdd3db',crease:'#a9b1bc',wide:1,shoe:'#f6f6f6',sole:'#e4e6ec',cuff:'#a82a2e',eye:'#6fb4ee',eye2:'#1f4a86'};
export const HIMO={skin:'#eebf9c',hair:'#4a2e20',hair2:'#66422c',fit:'him',coat:'#202027',dark:'#18181d',light:'#3d3d48',tee:'#1d2436',print:'#c8ccd8',pants:'#26262c',crease:'#3b3b44',shoe:'#0f0f12',sole:'#3a3a40',eye:'#9a6238',eye2:'#3a2012'};
export const her=person(HERO),him=person(HIMO);her.g.scale.setScalar(.95);
/* ---- снег: привязан к миру, а не к камере ---- */
const flakeMat=c=>{const m=new T.PointsMaterial({color:c,map:flakeTex,size:.15,transparent:true,opacity:.95,depthWrite:false});m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <logdepthbuf_vertex>','gl_PointSize=min(gl_PointSize,scale*.022);\n#include <logdepthbuf_vertex>')};return m};
export class Snow{constructor(S,n,col='#ffffff'){this.n=n;this.a=new Float32Array(n*3);for(let i=0;i<n;i++){this.a[i*3]=(Math.random()-.5)*44;this.a[i*3+1]=Math.random()*15;this.a[i*3+2]=(Math.random()-.5)*36}
    this.g=new T.BufferGeometry();this.g.setAttribute('position',new T.BufferAttribute(this.a,3));this.m=new T.Points(this.g,flakeMat(col));this.m.frustumCulled=false;S.add(this.m)}
  tick(dt,x,z,wind=0){const a=this.a,q=performance.now()/1000,wr=(v,lo,n)=>lo+(((v-lo)%n)+n)%n;for(let i=0;i<this.n;i++){const k=i*3;a[k+1]-=dt*(.8+(i%5)*.14);if(a[k+1]<0)a[k+1]+=15;a[k]=wr(a[k]+(Math.sin(q+i)*.22+wind)*dt,x-22,44);a[k+2]=wr(a[k+2],z-26,36)}this.g.attributes.position.needsUpdate=true}}
