// Ядро: рендер, атлас текстур, сборщик геометрии, персонажи
import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
export {T};
export const U=18;                       // игровых пикселей в одной единице 3D
export const SNOWC='#eef3ff';
export const gl=new T.WebGLRenderer({canvas:document.getElementById('gl'),antialias:true,powerPreference:'high-performance'});
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.25;
export const camera=new T.PerspectiveCamera(42,1,.1,140);
let sd=5;export const R=()=>(sd=sd*16807%2147483647)/2147483647;export const reseed=n=>{sd=n};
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
export const MAT=new T.MeshStandardMaterial({map:tA,emissiveMap:tE,emissive:'#ffffff',emissiveIntensity:.95,vertexColors:true,roughness:.95});
/* ---- сборщик геометрии ---- */
const cc={},lin=c=>cc[c]??=(q=>[q.r,q.g,q.b])(new T.Color(c));
export class GB{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[]}
  quad(a,b,c,d,n,uv,col){const k=this.p.length/3,q=lin(col);this.p.push(...a,...b,...c,...d);for(let i=0;i<4;i++){this.n.push(...n);this.c.push(...q)}this.u.push(uv.u0,uv.v0,uv.u1,uv.v0,uv.u1,uv.v1,uv.u0,uv.v1);this.i.push(k,k+1,k+2,k,k+2,k+3);return this}
  // ящик от угла до угла; o.f — текстура спереди, o.s — по бокам, o.a — везде
  box(x0,y0,z0,x1,y1,z1,col='#fff',o={}){const P=o.a||PLAIN,f=o.f||P,s=o.s||P,fc=o.f?(o.fc||'#fff'):col,sc=o.sc||col;
    this.quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],f,fc);this.quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1],P,col);
    this.quad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],s,sc);this.quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],s,sc);
    this.quad([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0],P,o.t||col);if(y0>.3)this.quad([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],P,col);return this}
  // ящик от центра
  cb(w,h,d,x,y,z,col,o){return this.box(x-w/2,y-h/2,z-d/2,x+w/2,y+h/2,z+d/2,col,o)}
  geo(g,x,y,z,col,o={}){const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(...(o.r||[0,0,0]))),new T.Vector3(...(o.s||[1,1,1])));
    g=g.index?g.toNonIndexed():g.clone();if(o.flat!==0){g.deleteAttribute('normal');g.computeVertexNormals()}g.applyMatrix4(m);const k=this.p.length/3,P=g.attributes.position,N=g.attributes.normal,q=lin(col),uv=o.a||PLAIN,u=(uv.u0+uv.u1)/2,v=(uv.v0+uv.v1)/2;
    for(let i=0;i<P.count;i++){this.p.push(P.getX(i),P.getY(i),P.getZ(i));this.n.push(N.getX(i),N.getY(i),N.getZ(i));this.u.push(u,v);this.c.push(...q);this.i.push(k+i)}return this}
  cyl(r0,r1,h,x,y,z,col,seg=8,o){return this.geo(new T.CylinderGeometry(r1,r0,h,seg),x,y+h/2,z,col,o)}
  ball(r,x,y,z,col,o={}){return this.geo(new T.SphereGeometry(r,o.seg||10,o.seg2||7),x,y,z,col,o)}
  // вывеска на стене: центр x, низ y, стена z
  sign(c,x,y,z,h){const w=c.k*h;this.box(x-w/2,y,z,x+w/2,y+h,z+.14,'#fff',{f:c});this.box(x-w/2-.04,y+h,z,x+w/2+.04,y+h+.09,z+.2,SNOWC);return this}
  build(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.i);return g}
  mesh(p,o={}){const m=new T.Mesh(this.build(),o.mat||MAT);m.castShadow=o.cast!==0;m.receiveShadow=o.recv!==0;if(p)p.add(m);return m}}
export const canvasTex=(w,h,f,near=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;if(near)t.magFilter=T.NearestFilter;return t};
const radial=(...st)=>canvasTex(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);st.forEach(([k,c])=>q.addColorStop(k,c));g.fillStyle=q;g.fillRect(0,0,64,64)},false);
export const glowTex=radial([0,'rgba(255,222,150,.85)'],[.35,'rgba(255,200,120,.25)'],[1,'rgba(255,190,110,0)']);
export const softTex=radial([0,'rgba(255,215,150,.5)'],[.6,'rgba(255,200,130,.16)'],[1,'rgba(255,190,110,0)']);
/* ---- сердечко ---- */
const hs=new T.Shape();hs.moveTo(0,-.3);hs.bezierCurveTo(-.5,.05,-.32,.42,0,.16);hs.bezierCurveTo(.32,.42,.5,.05,0,-.3);
export const heartG=new T.ExtrudeGeometry(hs,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:6});heartG.center();
export const heartM=new T.MeshStandardMaterial({color:'#ff5f86',emissive:'#ff2f66',emissiveIntensity:.75,roughness:.4});
export class Hearts{constructor(n,p){this.m=new T.InstancedMesh(heartG,heartM,n);this.m.frustumCulled=false;this.m.count=0;this.n=n;this.o=new T.Object3D();p.add(this.m)}
  begin(){this.k=0}put(x,y,z,s=1,ry=0){if(this.k>=this.n)return;this.o.position.set(x,y,z);this.o.rotation.set(0,ry,0);this.o.scale.setScalar(s);this.o.updateMatrix();this.m.setMatrixAt(this.k++,this.o.matrix)}end(){this.m.count=this.k;this.m.instanceMatrix.needsUpdate=true}}
/* ---- свет и сцена ---- */
export function stage(o={}){const S=new T.Scene();S.background=new T.Color(o.sky||'#18204a');if(o.fog!==null)S.fog=new T.Fog(o.fog||'#222b5c',o.near||26,o.far||66);
  S.add(new T.HemisphereLight(o.h1||'#9fb4ff',o.h2||'#4a4468',o.hi??1.25));const sun=new T.DirectionalLight(o.sun||'#c2d0ff',o.si??1.7);const q=o.area||17;
  sun.castShadow=true;sun.shadow.mapSize.set(...(matchMedia('(pointer:coarse)').matches?[1024,1024]:[2048,2048]));Object.assign(sun.shadow.camera,{left:-q,right:q,top:q,bottom:-q,far:70});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun,sun.target);
  S.userData.sun=sun;S.userData.dir=o.dir||[9,16,11];return S}
export function aimSun(S,x,z){const s=S.userData.sun,d=S.userData.dir;s.position.set(x+d[0],d[1],z+d[2]);s.target.position.set(x,0,z)}
/* ---- мы ---- */
const ms={};export const solid=c=>ms[c]??=new T.MeshStandardMaterial({color:c,roughness:.95});
const bx=(p,w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),typeof m==='string'?solid(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
function face(o,shut){return canvasTex(16,16,c=>{const p=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)},g=o.girl,br=g?'#4a3020':'#3a2418';p(0,0,16,16,o.skin);
  if(shut){p(3,9,3,1,br);p(10,9,3,1,br)}else{p(3,7,3,4,'#fff');p(10,7,3,4,'#fff');p(4,7,2,4,o.eye);p(10,7,2,4,o.eye);p(4,7,1,1,'#fff');p(10,7,1,1,'#fff');p(3,6,3,1,br);p(10,6,3,1,br);if(g){p(2,6,1,2,br);p(13,6,1,2,br)}}
  p(2,11,2,1,'#f59a9a');p(12,11,2,1,'#f59a9a');p(7,12,2,1,'#d8606a');if(g)p(6,12,1,1,'#d8606a')})}
export function person(o){const g=new T.Group(),b=new T.Group();g.add(b);
  const leg=s=>{const l=new T.Group();l.position.set(s*.15,.62,0);bx(l,.24,.5,.27,0,-.27,0,o.pants);bx(l,.26,.15,.36,0,-.55,.04,o.shoe);b.add(l);return l};
  const arm=s=>{const a=new T.Group();a.position.set(s*.4,1.2,0);bx(a,.19,.5,.24,0,-.2,0,o.coat);bx(a,.17,.13,.2,0,-.5,0,o.skin);b.add(a);return a};
  const L=[leg(-1),leg(1)],A=[arm(-1),arm(1)];bx(b,.6,.68,.36,0,.94,0,o.coat);
  if(o.girl){bx(b,.07,.66,.02,0,.94,.19,'#fff0c8');bx(b,.62,.1,.38,0,.64,0,'#a82832');bx(b,.64,.15,.42,0,1.27,0,'#fff3e6')}
  else if(!o.npc){bx(b,.2,.5,.02,0,1,.19,'#e8ecf6');bx(b,.07,.42,.03,0,.97,.2,'#2c3c70');bx(b,.64,.16,.42,0,1.28,0,'#7a2c3c')}
  const h=new T.Group();h.position.y=1.34;b.add(h);const f0=new T.MeshStandardMaterial({map:face(o,0),roughness:.95}),f1=new T.MeshStandardMaterial({map:face(o,1),roughness:.95}),sk=solid(o.skin);
  const hd=bx(h,.66,.62,.58,0,.33,0,[sk,sk,sk,sk,f0,sk]);bx(h,.74,.2,.68,0,.66,-.01,o.hair);bx(h,.74,.5,.16,0,.42,-.3,o.hair);
  if(o.girl){bx(h,.72,1,.17,0,.1,-.31,o.hair);bx(h,.5,.5,.18,0,-.38,-.315,o.hair2);[-1,1].forEach(s=>{bx(h,.11,.86,.4,s*.36,.16,-.06,o.hair);bx(h,.12,.34,.24,s*.36,-.2,.02,o.hair2);bx(h,.24,.12,.08,s*.22,.58,.3,o.hair)})}
  else{[-1,1].forEach(s=>bx(h,.1,.32,.42,s*.35,.48,-.06,o.hair));[-.24,-.08,.08,.24].forEach((x,i)=>bx(h,.17,i%2?.2:.13,.1,x,.57,.3,i%2?o.hair2:o.hair));bx(h,.4,.1,.4,.06,.79,.02,o.hair2)}
  return{g,b,h,hd,L,A,ph:0,face:0,v:0,bl:2+Math.random()*3,lx:null,lz:null,arm:null,
    // поставить и оживить: позиция, куда смотреть стоя, время кадра, высота
    set(x,z,idle,dt,y=0){let vx=0,vz=0;if(this.lx!==null&&dt>0){vx=(x-this.lx)/dt;vz=(z-this.lz)/dt;if(Math.hypot(vx,vz)>30)vx=vz=0}this.lx=x;this.lz=z;const fk=this.fake!=null,s=fk?this.fake:Math.hypot(vx,vz);this.v+=(s-this.v)*Math.min(1,dt*12);
      const a=s>.6&&!fk?Math.atan2(vx,vz):idle;let d=a-this.face;d=Math.atan2(Math.sin(d),Math.cos(d));this.face+=d*Math.min(1,dt*(s>.6?11:7));this.ph+=dt*Math.min(s,9)*2.1;
      const w=Math.sin(this.ph)*Math.min(1,this.v/2)*.65;L[0].rotation.x=this.sit?-1.45:w;L[1].rotation.x=this.sit?-1.45:-w;A[0].rotation.x=this.arm?this.arm[0]:-w*.8;A[1].rotation.x=this.arm?this.arm[1]:w*.8;
      b.position.y=Math.abs(Math.sin(this.ph))*.05*Math.min(1,this.v);b.scale.y=1+Math.sin(performance.now()/450+g.id)*.008;
      this.bl-=dt;if(this.bl<0)this.bl=2.5+Math.random()*3;hd.material[4]=this.bl<.12||this.shut?f1:f0;g.position.set(x,y,z);g.rotation.set(0,this.face,0)}}}
export const HERO={girl:1,skin:'#f6cfae',hair:'#b98a52',hair2:'#e6c583',coat:'#d8394a',pants:'#f2f4fb',shoe:'#e8e8f2',eye:'#4a86c8'};
export const HIMO={skin:'#eebf9c',hair:'#4a2e20',hair2:'#66422c',coat:'#262a3c',pants:'#1d2130',shoe:'#12141e',eye:'#4a3020'};
export const her=person(HERO),him=person(HIMO);her.g.scale.setScalar(.95);
/* ---- снег: привязан к миру, а не к камере ---- */
export class Snow{constructor(S,n,col='#ffffff'){this.n=n;this.a=new Float32Array(n*3);for(let i=0;i<n;i++){this.a[i*3]=(Math.random()-.5)*44;this.a[i*3+1]=Math.random()*15;this.a[i*3+2]=(Math.random()-.5)*36}
    this.g=new T.BufferGeometry();this.g.setAttribute('position',new T.BufferAttribute(this.a,3));this.m=new T.Points(this.g,new T.PointsMaterial({color:col,size:.08,transparent:true,opacity:.9}));this.m.frustumCulled=false;S.add(this.m)}
  tick(dt,x,z,wind=0){const a=this.a,q=performance.now()/1000,wr=(v,lo,n)=>lo+(((v-lo)%n)+n)%n;for(let i=0;i<this.n;i++){const k=i*3;a[k+1]-=dt*(.8+(i%5)*.14);if(a[k+1]<0)a[k+1]+=15;a[k]=wr(a[k]+(Math.sin(q+i)*.22+wind)*dt,x-22,44);a[k+2]=wr(a[k+2],z-26,36)}this.g.attributes.position.needsUpdate=true}}
