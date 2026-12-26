// Город: тот же план Ростова, что и в 2D, только объёмный
import {phone,seeU} from './look.js';
import {T,U,GB,PLAIN,glow,sign,cell,R,reseed,keepSeed,SNOWC,MAT,SEE,HSE,stage,glowTex,softTex,canvasTex,rbox,sky,water} from './core.js';
import {front,storefront,house,wall,hcells,STREET} from './houses.js';
import {duma,station,cathedral,bells,market,astor,gymSenior,gymJunior} from './rostov.js';
import {kexFront} from './kex.js';
import {ours,street} from './ours.js';
import {east,towers,horizon} from './east.js';
const OWN=[[574,3,24],[470,1,25],[1800,1,26],[1569,1,6],[1024,2,23]];
const K=2/U;                              // 1x-координаты плана -> единицы 3D
export const COLS=['#e9cf9e','#e7b8a6','#bcd3d9','#cfe0c3','#efe0bd','#d9b49a','#e8c6c9','#f0d9a8','#d6c8e6'];
const LIT=['#ffd58a','#ffe3a0','#ffcf9a'];
/* фасад: рисуется один раз в атлас, окна светятся */
export function facCell(W,H,col,o){const floors=o.floors,bays=o.bays,gh=o.shop?58:0;const lit=[];for(let i=0;i<60;i++)lit.push(R());
  return cell(W,H,(c,e)=>{const C=k=>{c.fillStyle=e?'#000':k};C(col);c.fillRect(0,0,W,H);
    if(o.brick&&!e){c.fillStyle='rgba(70,45,20,.17)';for(let y=0;y<H;y+=6)for(let q=(y/6%2)*7;q<W;q+=14){c.fillRect(q,y,13,1);c.fillRect(q,y,1,6)}}
    if(!e){c.fillStyle='rgba(255,255,255,.35)';c.fillRect(0,0,W,4);c.fillStyle='rgba(0,0,0,.16)';c.fillRect(0,H-5,W,5)}
    const fh=(H-gh-8)/floors,bw=W/bays;let k=0;for(let r=0;r<floors;r++){if(!e){c.fillStyle='rgba(255,255,255,.22)';c.fillRect(0,Math.round(8+r*fh+fh-4),W,2)}for(let i=0;i<bays;i++){if(o.skip&&o.skip(i,r)){k++;continue}const wx=Math.round((i+.5)*bw-9),wy=Math.round(12+r*fh),wh=Math.round(Math.min(27,fh-14)),on=lit[k++%60]<(o.lit??.55);
      C('#fbf6ec');c.fillRect(wx-2,wy-2,22,wh+4);c.fillStyle=on?LIT[k%3]:(e?'#000':'#26305a');c.fillRect(wx,wy,18,wh);if(on){c.fillStyle='#fff3cf';c.fillRect(wx+1,wy+1,5,4)}else{C('#46548a');c.fillRect(wx+2,wy+wh-7,4,2)}C('#fbf6ec');c.fillRect(wx+8,wy,2,wh);c.fillRect(wx,wy+Math.round(wh*.35),18,2);C(SNOWC);c.fillRect(wx-3,wy+wh+1,24,3)}}
    if(gh){if(!e){c.fillStyle='rgba(60,40,50,.28)';c.fillRect(0,H-gh+12,W,gh-12)}const n=bays;for(let i=0;i<n;i++){const wx=Math.round((i+.5)*bw-13);if(i===(n>>1)){C('#4a2e22');c.fillRect(wx+2,H-42,22,42);c.fillStyle=e?'#c89040':'#ffdf9a';c.fillRect(wx+5,H-38,7,16);c.fillRect(wx+14,H-38,7,16)}else{C('#4a3a44');c.fillRect(wx-1,H-42,28,34);c.fillStyle=e?'#dca458':'#ffe3a0';c.fillRect(wx+1,H-40,24,30);C('#b98a50');for(let q=0;q<3;q++)c.fillRect(wx+3+q*7,H-18,5,7)}}}
    else if(!o.nodoor){const wx=(W>>1)-11;C('#fbf6ec');c.fillRect(wx-3,H-44,28,44);C('#5a3a28');c.fillRect(wx,H-40,22,40);c.fillStyle=e?'#b07c38':'#ffdf9a';c.fillRect(wx+4,H-35,14,9)}})}
let SIDE=null;
export function cells(){if(SIDE)return SIDE;reseed(5);
  SIDE=cell(170,150,(c,e)=>{c.fillStyle=e?'#000':'#fff';c.fillRect(0,0,170,150);for(let r=0;r<3;r++)for(let i=0;i<5;i++){const x=8+i*34,y=12+r*46,on=(i*3+r*5)%4===0;if(!e){c.fillStyle='#fbf6ec';c.fillRect(x-2,y-2,22,30)}c.fillStyle=on?'#ffd58a':(e?'#000':'#2c3764');c.fillRect(x,y,18,26)}});return SIDE}
export const roofTop=(g,x0,x1,y,z0,z1,c=SNOWC)=>{g.box(x0-.1,y,z0,x1+.1,y+.2,z1+.12,c)};
function chim(g,x,y,z){g.box(x-.25,y,z-.25,x+.25,y+.9,z+.25,'#8a5a4a');g.box(x-.32,y+.9,z-.32,x+.32,y+1.04,z+.32,SNOWC)}
export const awn=(g,x0,x1,y,z,c,d=.95,n)=>{n=n||Math.max(4,Math.round((x1-x0)/.6));for(let i=0;i<n;i++){const a=x0+(x1-x0)*i/n,b=x0+(x1-x0)*(i+1)/n,col=i%2?'#ffffff':c;g.quad([a,y-.32,z+d],[b,y-.32,z+d],[b,y,z],[a,y,z],[0,.94,.33],PLAIN,col);g.box(a,y-.5,z+d-.03,b,y-.32,z+d,col)}};
export const door=(g,x,z,w,h,col='#5a3a28')=>{g.box(x-w/2-.12,0,z,x+w/2+.12,h+.12,z+.1,'#fbf6ec');g.box(x-w/2,0,z+.02,x+w/2,h,z+.15,col);[-1,1].forEach(s=>g.box(x+s*w/4-w*.15,h*.55,z+.1,x+s*w/4+w*.15,h*.88,z+.18,'#fff',{a:glow('#e0a850')}));g.box(x-.02,0,z+.1,x+.02,h,z+.17,'#3a2418')};
const dome=(g,x,y,z,r,h,col)=>{const pts=[];for(let i=0;i<=9;i++){const k=i/9;pts.push(new T.Vector2(Math.max(.001,r*Math.sin(Math.PI*Math.min(1,.28+k*.8))*(k<.6?1:1-(k-.6)*1.6)),k*h))}g.geo(new T.LatheGeometry(pts,12),x,y,z,col,{flat:0})};
const cross=(g,x,y,z,s)=>{const c=glow('#e8b030');g.cb(.09*s,1.1*s,.09*s,x,y+.55*s,z,'#fff',{a:c});g.cb(.55*s,.09*s,.09*s,x,y+.75*s,z,'#fff',{a:c})};
/* то же самое, но на другой стене: 0 — юг, 1 — восток, 2 — север, 3 — запад */
export const turn=(g,side,f)=>keepSeed(()=>{const q=new GB(),c=[1,0,-1,0][side],s=[0,1,0,-1][side],k=g.p.length/3;f(q);for(const[a,o]of[[q.p,g.p],[q.n,g.n]])for(let i=0;i<a.length;i+=3)o.push(a[i]*c+a[i+2]*s,a[i+1],-a[i]*s+a[i+2]*c);g.u.push(...q.u);g.c.push(...q.c);q.i.forEach(i=>g.i.push(i+k))});
/* окна, цоколь и карниз по бокам и сзади */
export const around=(g,x0,x1,z0,z1,y0,y1,o,{base='#8a8494',top='#fbf6ec',back=1,dr=1}={})=>[[1,-z1,-z0,x1],[2,-x1,-x0,-z0],[3,z0,z1,-x0]].forEach(([s,a,b,z])=>{if(s===2&&!back)return;turn(g,s,q=>{const nb=Math.max(2,Math.round((b-a)/2)),mid=nb>>1,D=s===2&&dr;front(q,a,b,y0,y1,z,{...o,bays:nb,skip:D?(i,r)=>i===mid&&r===0:null});q.box(a,0,z,b,y0,z+.14,base);q.box(a,y1-.05,z,b,y1+.2,z+.16,top);if(D){const x=a+(mid+.5)*(b-a)/nb;door(q,x,z+.05,1.2,2.1);q.box(x-1,2.35,z,x+1,2.45,z+.8,top);q.box(x-1,2.45,z,x+1,2.54,z+.84,SNOWC)}})});
/* школа: кирпич, крыльцо, вывеска */
export function school(g,x0,x1,z,d,name,sub){cells();const w=x1-x0,h=8.4,cx=(x0+x1)/2;
  g.box(x0,0,z-d,x1,h,z,'#c9ad7c',{s:SIDE,sc:'#d9bf8f'});front(g,x0,x1,.5,h-.3,z,{mat:'brick',col:'#e2c48e',floors:3,bays:Math.round(w/2),win:0,hat:1,lit:.66,skip:(i,r)=>Math.abs((i+.5)*w/Math.round(w/2)-w/2)<2.9&&r<2});for(let q=1;q<Math.round(w/2);q+=2){const x=x0+q*w/Math.round(w/2);if(Math.abs(x-cx)>3.2)g.box(x-.14,.5,z,x+.14,h-.5,z+.16,'#ead7aa')}g.geo(new T.CylinderGeometry(3.4,3.4,.3,3),cx,h+.75,z-.1,'#ead7aa',{r:[Math.PI/2,Math.PI,0],s:[1,1,.5]});[-4.2,4.2].forEach(d=>{g.cyl(.05,.05,3.6,cx+d,0,z+1.1,'#c8ccd6',6);['#ff8aa8','#ffffff','#ff8aa8'].forEach((k,q)=>g.box(cx+d+.04,3.3-q*.26,z+1.08,cx+d+1.05,3.56-q*.26,z+1.12,k))});roofTop(g,x0,x1,h,z-d,z);g.box(x0,h-.5,z,x1,h-.2,z+.16,'#fbf6ec');g.box(x0,0,z,x1,.55,z+.14,'#8a8494');
  around(g,x0,x1,z-d,z,.5,h-.5,{mat:'brick',col:'#e2c48e',floors:3,win:0,hat:1,lit:.5});[x0+.3,x1-.3].forEach(x=>g.box(x-.3,0,z,x+.3,h-.5,z+.2,'#e6d2a6'));
  for(let i=0;i<3;i++)g.box(cx-2.2-i*.2,0,z+.1,cx+2.2+i*.2,.36-i*.12,z+.75+i*.28,'#b8b2c0');
  door(g,cx,z+.1,1.9,2.7);[-1.5,1.5].forEach(s=>g.cyl(.17,.17,3.1,cx+s,0,z+.65,'#fbf6ec',8));g.box(cx-2.1,3.1,z,cx+2.1,3.3,z+1.05,'#fbf6ec');g.box(cx-2.2,3.3,z,cx+2.2,3.45,z+1.12,SNOWC);
  const s=sign(name,'#2a4580');g.sign(s,cx,3.75,z+.05,Math.min(1.05,11/s.k));if(sub){const q=sign(sub,'#7a2c3c');g.sign(q,cx,5.1,z+.05,.55)}
  chim(g,x0+4,h+.2,z-2);chim(g,x1-5,h+.2,z-2.4)}
/* ---- дома, которые складываются, если стоят между камерой и нами ---- */
export class Folds{constructor(){this.a=[];this.trees=[]}add(m,z0,h){this.a.push({m,z0,h,k:1})}
  /* насколько далеко может отъехать камера от героя (px,pz) в сторону (ux,uz), пока не упрётся в дом выше hy.
     Щупаем и по бокам: угол дома камера чувствует заранее и подъезжает плавно, а не прыжком */
  block(px,pz,ux,uz,L,hy){const B=[];for(const q of this.a){let b=q.bb;if(!b){q.m.geometry.computeBoundingBox();b=q.bb=q.m.geometry.boundingBox}if(b.max.y<hy||b.min.x>px+L+1||b.max.x<px-L-1||b.min.z>pz+L+1||b.max.z<pz-L-1)continue;B.push(b)}if(!B.length)return L;
    const cut=(b,u,w,e)=>{let t0=0,t1=L+e;for(let i=0;i<2;i++){const o=i?pz:px,d=i?w:u,lo=(i?b.min.z:b.min.x)-e,hi=(i?b.max.z:b.max.x)+e;if(Math.abs(d)<1e-6){if(o<lo||o>hi)return-1;continue}let a=(lo-o)/d,c=(hi-o)/d;if(a>c){const q=a;a=c;c=q}t0=Math.max(t0,a);t1=Math.min(t1,c);if(t0>t1)return-1}return t0};
    const ray=(u,w)=>{let t=L;for(const b of B){let k=cut(b,u,w,.35);if(k<0)continue;if(k<=.05){/* стоим у самой стены */k=cut(b,u,w,0);if(k<=0)continue;k=Math.max(.05,k-.35)}if(k<t)t=k}return t};
    let t=ray(ux,uz);for(let k=1;k<8;k++)for(const s of[-1,1]){const c=Math.cos(k*.05),n=Math.sin(k*.05)*s,r=ray(ux*c-uz*n,ux*n+uz*c);if(r<L)t=Math.min(t,r+(L-r)*k/8)}return t}
  /* стена между камерой и героями: этому дому даём материал с окошком */
  near(c){if(!c&&!this.hs)return;this.hs=!!c;for(const q of this.a){const m=q.m;if(m.material!==MAT&&m.material!==HSE)continue;const b=q.bb;m.material=c&&b&&c.x>b.min.x-1.5&&c.x<b.max.x+1.5&&c.z>b.min.z-2&&c.z<b.max.z+2?HSE:MAT}}
  tick(px,pz,dt,snap,cx=px,cz=pz+10,fold=true){/* на прогулке дома стоят целиком: камеру держит block(). В мультиках и мини-играх камера стоит южнее, там дома перед ней опускаем */
    if(this.fo!==fold){this.fo=fold;snap=true}this.a.forEach(q=>{const to=fold&&q.z0>pz-.6?Math.min(1,.24/q.h):1;let k=snap?to:q.k+(to-q.k)*Math.min(1,dt*7);if(Math.abs(k-to)<.001)k=to;if(q.fix&&k===q.k)return;q.k=q.m.scale.y=k;q.fix=1;if(q.m.updateMatrix){q.m.matrixAutoUpdate=false;q.m.updateMatrix()}});const L=Math.hypot(cx-px,cz-pz)||1,ux=(cx-px)/L,uz=(cz-pz)/L;
    /* на прогулке деревья и фонари не сжимаются: они тают в шейдере (SEE) */if(!fold&&!snap)return;this.trees.forEach(q=>{const a=(q.x-px)*ux+(q.z-pz)*uz,b=Math.abs((q.x-px)*uz-(q.z-pz)*ux),near=!fold?0:a>.8&&a<Math.max(L,11)&&b<4.2;const to=near?.12:q.s;if(q.k===to)return;q.k+=(to-q.k)*(snap?1:Math.min(1,dt*7));if(Math.abs(q.k-to)<.003)q.k=to;q.o.scale.setScalar(q.k)})}}
/* ---- пропсы ---- */
export function inst(S,gb,list,o={}){if(!list.length)return null;const m=new T.InstancedMesh(gb.build(),o.mat||MAT,list.length);m.castShadow=o.cast!==0;m.receiveShadow=true;m.frustumCulled=false;const q=new T.Object3D();list.forEach((a,i)=>{q.position.set(a[0],0,a[1]);q.rotation.y=a[2]||0;q.scale.setScalar(a[3]||1);q.updateMatrix();m.setMatrixAt(i,q.matrix)});S.add(m);crowd(S,m,list);return m}
/* деревья, фонари, урны: каждый раз рисуем только те, что в кадре, а в тени — только ближние */
function crowd(S,m,list){const n=list.length,src=m.instanceMatrix.array.slice(),slot=new Int32Array(n).map((_,i)=>i),c={m,n,src,slot,near:n,all:n,x:Float32Array.from(list,a=>a[0]),z:Float32Array.from(list,a=>a[1])};m.instanceMatrix.setUsage(T.DynamicDrawUsage);
  m.userData.put=(i,q)=>{q.toArray(src,i*16);const s=slot[i];if(s>=0){q.toArray(m.instanceMatrix.array,s*16);m.instanceMatrix.needsUpdate=true}};
  m.onBeforeShadow=()=>{c.all=m.count;m.count=c.near};m.onAfterShadow=()=>{m.count=c.all};
  const L=S.userData.crowds??=[];L.push(c);if(L.length>1)return;const d=new T.Vector3(),o={x:1e9,z:0,a:0,k:0,f:0,n:0},far=phone?66:80;
  S.userData.cull=cam=>{cam.getWorldDirection(d);const px=cam.position.x,pz=cam.position.z,a=Math.atan2(d.x,d.z),t=S.userData.sun.target.position,tn=Math.tan(cam.fov*Math.PI/360)*cam.aspect*1.12;
    if(Math.abs(px-o.x)+Math.abs(pz-o.z)<1.2&&Math.abs(Math.atan2(Math.sin(a-o.a),Math.cos(a-o.a)))<.05&&Math.abs(tn-o.k)<.02&&o.n===L.length)return;Object.assign(o,{x:px,z:pz,a,k:tn,n:L.length});const sx=Math.sin(a),sz=Math.cos(a);
    for(const c of L){const A=c.m.instanceMatrix.array;let k=0;const put=i=>{const s=i*16,e=k*16;for(let j=0;j<16;j++)A[e+j]=c.src[s+j];c.slot[i]=k++};c.slot.fill(-1);
      for(let i=0;i<c.n;i++)if(Math.abs(c.x[i]-t.x)<25&&Math.abs(c.z[i]-t.z)<25)put(i);c.near=k;
      for(let i=0;i<c.n;i++){if(c.slot[i]>=0)continue;const x=c.x[i]-px,z=c.z[i]-pz,f=x*sx+z*sz;if(f<-4||f>far)continue;if(Math.abs(x*sz-z*sx)<Math.max(0,f)*tn+7)put(i)}
      c.m.count=c.all=k;c.m.instanceMatrix.needsUpdate=true}}}
export function lampG(snow=1){const g=new GB();g.cb(.36,.3,.36,0,.15,0,'#1c2038');g.cb(.11,3,.11,0,1.7,0,'#1c2038');g.cb(.34,.44,.34,0,3.35,0,'#fff',{a:glow('#ffdf9a')});g.cb(.46,.1,.46,0,3.62,0,'#1c2038');if(snow)g.cb(.4,.09,.4,0,3.72,0,SNOWC);return g}
export function benchG(snow=1){const g=new GB();g.cb(1.9,.1,.5,0,.5,0,'#8a5636');g.cb(1.9,.5,.09,0,.85,-.26,'#8a5636');[-.75,.75].forEach(d=>g.cb(.1,.5,.4,d,.25,0,'#23263a'));if(snow)g.cb(1.8,.07,.45,0,.58,0,SNOWC);return g}
export function bareG(){const g=new GB();g.cyl(.17,.1,2.4,0,0,0,'#5a4034',6);[[.5,2.1,0,.7],[-.55,2,.2,-.75],[.1,2.4,-.45,.1],[-.1,2.6,.35,-.2],[.35,1.6,.4,.8]].forEach(([x,y,z,r])=>{g.geo(new T.CylinderGeometry(.035,.075,1.5,5),x,y+.4,z,'#6a4c3c',{r:[z*1.1,0,-r]});g.geo(new T.IcosahedronGeometry(.34,0),x*1.7,y+1.05,z*1.8,SNOWC,{s:[1.25,.5,1]})});g.geo(new T.IcosahedronGeometry(.3,0),0,2.5,0,SNOWC,{s:[1.2,.5,1]});return g}
export function pineG(){const g=new GB();g.cyl(.2,.17,.9,0,0,0,'#6a4630',6);for(let i=0;i<4;i++){const r=1.4-i*.31;g.geo(new T.ConeGeometry(r,1.2,7),0,1.25+i*.7,0,i%2?'#2f6a54':'#28604a',{r:[0,i*.5,0]});g.geo(new T.ConeGeometry(r*.66,.55,7),0,1.64+i*.7,0,SNOWC,{r:[0,i*.5,0]})}return g}
/* свечение фонарей: ореол + пятно на земле */
export function halos(S,pts,y=3.35,r=4.2){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts.flatMap(([x,z])=>[x,y,z]),3));const m=new T.Points(g,new T.PointsMaterial({map:glowTex,size:3.4,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.55}));/* ореол у самой камеры гаснет, а не вспыхивает на весь экран */m.material.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('void main() {','varying float vD;void main() {').replace('#include <fog_vertex>','#include <fog_vertex>\nvD=-mvPosition.z;');q.fragmentShader=q.fragmentShader.replace('void main() {','varying float vD;void main() {').replace('#include <opaque_fragment>','diffuseColor.a*=smoothstep(2.5,8.,vD);\n#include <opaque_fragment>')};m.frustumCulled=false;S.add(m);
  const pl=new T.PlaneGeometry(r*2,r*2);pl.rotateX(-Math.PI/2);const d=new T.InstancedMesh(pl,new T.MeshBasicMaterial({map:softTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.2}),pts.length);const q=new T.Object3D();pts.forEach(([x,z],i)=>{q.position.set(x,.04,z);q.updateMatrix();d.setMatrixAt(i,q.matrix)});d.frustumCulled=false;S.add(d);crowd(S,d,pts)}
/* ближайшие фонари светят по-настоящему */
export class Lamps{constructor(S,pts,n=5,y=3,pw=13){this.p=pts.map(([x,z])=>({x,z:z+.3,y,pw,d:11,q:1.6,c:'#ffb060'}));/* отдельные огни сцены (площадь, касса) — в тот же набор */const own=S.children.filter(o=>o.isPointLight);own.forEach(o=>{S.remove(o);this.p.push({x:o.position.x,z:o.position.z,y:o.position.y,pw:o.intensity,d:o.distance,q:o.decay,c:o.color,w:o.distance/2})});if(phone)n=Math.min(n,4);
    this.l=[];for(let i=0;i<n;i++){const l=new T.PointLight('#ffb060',0,11,1.6);S.add(l);this.l.push(l)}this.a=this.p.map((q,i)=>({i,k:0}));this.x=1e9}
  tick(x,z){if(Math.abs(x-this.x)+Math.abs(z-this.z)<.12)return;this.x=x;this.z=z;const P=this.p,a=this.a;a.forEach(o=>{const q=P[o.i];o.k=Math.max(0,Math.hypot(q.x-x,q.z-z)-(q.w||0))});a.sort((a,b)=>a.k-b.k);const n=this.l.length,lim=a[n]?a[n].k:99;
    this.l.forEach((l,i)=>{const o=a[i];if(!o){l.intensity=0;return}const q=P[o.i];l.position.set(q.x,q.y,q.z);l.color.set(q.c);l.distance=q.d;l.decay=q.q;l.intensity=q.pw*Math.max(0,Math.min(1,(lim-o.k)/4))})}}
/* земля из карты игры */
export function ground(S,m,paint,shore){const W=m.W,H=m.H;if(paint)paint(m.ctx);const src=[[m.cv,0]].concat(m.cv2?[[m.cv2,m.cut]]:[]),nx=Math.ceil(W/1140),ny=Math.ceil(H/1140),tw=Math.ceil(W/nx),th=Math.ceil(H/ny);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const t=canvasTex(tw,th,k=>src.forEach(([c,x])=>{if(x<(i+1)*tw&&x+c.width>i*tw)k.drawImage(c,x-i*tw,-j*th)}));t.magFilter=T.LinearFilter;t.anisotropy=8;const gm=new T.MeshStandardMaterial({map:t,roughness:.9,envMapIntensity:.8});gm.defines={STANDARD:'',GROUND:1};if(shore)gm.defines.SHORE=shore.toFixed(2);const q=new T.Mesh(new T.PlaneGeometry(tw/U,th/U),gm);q.rotation.x=-Math.PI/2;q.position.set((i+.5)*tw/U,0,(j+.5)*th/U);q.receiveShadow=true;S.add(q)}
  if(m.cv2){m.cv.width=m.cv.height=m.cv2.width=m.cv2.height=1}}
/* ---- машина ---- */
export function carG(col){const g=new GB(),gls='#1b2a46';g.rb(3.4,.52,1.52,0,.62,0,col,.2);g.rb(3.3,.2,1.46,0,.84,0,col,.1);g.rb(3.36,.16,1.5,0,.38,0,'#1b1e28',.07);
  g.rb(1.95,.62,1.3,-.18,1.16,0,gls,.2);g.rb(1.62,.12,1.24,-.2,1.46,0,col,.06);[-1.02,-.2,.66].forEach((x,i)=>[-.63,.63].forEach(z=>g.geo(rbox(.09,.56,.07,.03,3),x+(i===2?.08:i?0:-.02),1.15,z,col,{flat:0,r:[0,0,i===2?.32:i?0:-.22]})));g.rb(1.5,.13,1.14,-.2,1.56,0,SNOWC,.06);g.rb(.72,.07,1.16,1.2,.96,0,SNOWC,.035);
  [-1.05,1.05].forEach(a=>[-.68,.68].forEach(b=>{const s=Math.sign(b);g.geo(new T.CylinderGeometry(.36,.36,.22,18),a,.36,b,'#14161d',{r:[Math.PI/2,0,0],flat:0});g.geo(new T.CylinderGeometry(.2,.2,.24,12),a,.36,b,'#c4cad8',{r:[Math.PI/2,0,0],flat:0});g.geo(new T.CylinderGeometry(.07,.07,.26,8),a,.36,b,'#5a6072',{r:[Math.PI/2,0,0],flat:0});g.rb(.9,.1,.1,a,.74,b+s*.05,col,.05)}));
  [-.52,.52].forEach(a=>{g.rb(.1,.17,.32,1.66,.72,a,'#fff',.05,{a:glow('#fff3c0')});g.rb(.1,.13,.34,-1.67,.76,a,'#fff',.05,{a:glow('#ff3030')});g.rb(.14,.12,.09,.52,1.02,a*1.52,col,.04)});g.rb(.06,.12,.5,1.69,.56,0,'#23262f',.03);g.rb(.04,.12,.42,1.71,.44,0,'#f2f4fa',.02);return g}
/* ==== Ростов ==== */
export function rostov(m){cells();const S=stage({fog:'#3a3c78',near:30,far:78}),F=new Folds(),{XB,YB}=m.geo;
  const In=(i,j)=>({x0:(XB[i][0]+14)*K,x1:(XB[i][1]-14)*K,z0:m.geo.top(j,i)*K,z1:(YB[j][1]-14)*K});
  ground(S,m,g=>{const snow=(x0,y0,x1,y1)=>{g.fillStyle='#e6ecf8';g.fillRect(x0,y0,x1-x0,y1-y0);for(let i=0;i<(x1-x0)*(y1-y0)/160;i++){g.fillStyle=i%2?'#d8e0f0':'#f4f7fd';g.fillRect(x0+R()*(x1-x0-6)|0,y0+R()*(y1-y0)|0,6,2)}};
    YB.forEach((y,j)=>XB.forEach((x,i)=>{if(m.geo.inPark(j,i)||j===2&&i>8)return;snow((x[0]+13)*2,(y[0]+13)*2,(x[1]-13)*2,(y[1]-13)*2)}));
    g.fillStyle='#a3abc2';g.fillRect(2350-70,(932-27)*2,140,54)});
  let shopN=0;const add=(g,z0,h)=>F.add(g.mesh(S),z0,h);
  const backs=(b,zf,h,col,x0=b.x0,x1=b.x1,j=4)=>{const pool=STREET[{0:0,9:2,3:9}[j]??j-1];let z=zf,zEnd=b.z0;if(zf-b.z0>.4){const D=Math.min(4.6,zf-b.z0),g=new GB();let mh=0,x=x0;while(x1-x>3){const w=Math.min(x1-x,x1-x<16?99:7+R()*5);mh=Math.max(mh,house(g,-(x+w),-x,0,D,4+R()*1.6,{shop:R()<.25?(shopN+=7)%24:null,pool}));x+=w}const ms=g.mesh(S);ms.rotation.y=Math.PI;ms.position.z=zEnd=b.z0+D;F.add(ms,b.z0,mh);F.a[F.a.length-1].bb={min:{x:x0,y:0,z:b.z0},max:{x:x1,y:mh,z:zEnd}}}while(z>zEnd+.2){const n=Math.max(zEnd,z-5.2),hh=h-R()*1.4,g=new GB();g.box(x0,0,n,x1,hh,z,col,{f:SIDE,fc:col,s:SIDE});roofTop(g,x0,x1,hh,n,z);for(let k=0;k<(x1-x0)/9;k++)chim(g,x0+1+R()*(x1-x0-2),hh+.2,n+1+R()*3);add(g,n,hh);z=n}};
  const spc=new Set(['2,9','2,10','3,9','3,10','1,1','1,2','7,1','7,2','3,0','3,5','3,3']);
  YB.forEach((y,j)=>XB.forEach((xx,i)=>{const b=In(i,j),key=j+','+i;if(key==='3,2'||j===9&&m.geo.inPark(j,i))return;
    {const hs=(m.fac||[]).filter(f=>f[0]>=xx[0]&&f[0]<xx[1]&&Math.abs(f[1]+f[3]-(y[1]-14))<1);if(hs.length){const D=Math.min(5,(b.z1-b.z0)*.55),g=new GB();let mh=0;
        hs.forEach(([x,yy,wd,FF,main],n)=>{const X0=x*K,X1=(x+wd)*K,h=4+FF*.07+(n%3)*.45+({3:1.9,2:.8,1:.5}[j]||0),z=b.z1-(n%2)*.18,shop=(OWN.find(q=>q[1]===j&&q[0]>x&&q[0]<x+wd)||[])[2]??(main||(n+i+j)%3===0?(shopN+=5)%24:null);mh=Math.max(mh,house(g,X0,X1,b.z1-D,z,h,{shop,pool:STREET[j]}))});
        add(g,b.z1-D,mh);const part=spc.has(key);backs(b,b.z1-D,5.4+R()*1.6,COLS[(i+j*3)%9],part?hs[0][0]*K:b.x0,part?Math.max(...hs.map(q=>q[0]+q[2]))*K:b.x1,j)}}
    if(key==='1,1'){ // по карте: Астор и Кекс западнее Будённовского, старшая гимназия восточнее
      const z=b.z1-.2,D=5;let g=new GB(),a=762*K,c=852*K,cx=(a+c)/2;kexFront(g,a,c,z,D,front,SIDE,around);add(g,z-D,8);
      g=new GB();a=602*K;c=758*K;astor(g,a,c,z,D);add(g,z-D,12);backs(b,z-D-1.2,6.4,'#d9c8b0',600*K,b.x1,1)}
    if(key==='1,2'){const z=b.z1-.2,sx=(XB[2][0]+41)*K,g=new GB();gymSenior(g,sx,sx+248*K,z,5);add(g,z-5,12.5);backs(b,z-5,6.4,'#d9c8b0',b.x0,(XB[2][0]+300)*K,1)}
    if(key==='7,1'){const z=b.z1-.2,sx=(XB[1][0]+16)*K;const g=new GB();gymJunior(g,sx,sx+248*K,z,5);
      for(let i=0;i<9;i++)g.ball(.26,sx+9+i*1.3,6.35+Math.sin(i*1.7)*.2,z+.55,['#e05060','#ffd36b','#7fb2ff'][i%3]);add(g,z-5,9.6);backs(b,z-5,6.2,'#d9c8b0',sx,sx+248*K,7)}
    if(key==='3,0'){const z=b.z1-.2,g=new GB();station(g,15*K,295*K,z,5);add(g,z-5,19.5);backs(b,z-5,5,'#d6c6a6',b.x0,b.x1,3)}
    if(key==='3,3'){const z=b.z1-.2,g=new GB();duma(g,b.x0,b.x1,z,5);add(g,z-5,15.5);backs(b,z-5,5.6,'#dcc698',b.x0,b.x1,3)}
    if(key==='7,2'){const z=b.z1-.4,x0=b.x1-190*K,cx=x0+101*K;let g=new GB();cathedral(g,cx,z);add(g,z-10,20);
      const mx1=b.x1/K-188,iy0=m.geo.top(7,2);g=new GB();bells(g,1224*K,(iy0+23)*K);add(g,iy0*K,27.5);g=new GB();market(g,XB[2][0]*K+14*K,1196*K,iy0*K,(iy0+38)*K);add(g,iy0*K,10);
      const st2=new GB(),sc=['#d8393a','#3f8a5a','#3f6a9a','#c97a2a'];for(let x=XB[2][0]+18,q=0;x<mx1-40;x+=50,q++){const X=(x+19)*K,Z=(iy0+96)*K;st2.cb(3.8,.9,1.5,X,.45,Z,'#8a5a3c');st2.cb(3.6,.1,1.3,X,.95,Z,'#f2e6cc');for(let k=0;k<14;k++)st2.ball(.15,X-1.5+(k%7)*.5,1.08,Z-.25+(k/7|0)*.5,['#e05a3a','#ffd36b','#7be0a0','#f28aa0'][(k+q)%4],{seg:6,seg2:5});[-1.8,1.8].forEach(d=>st2.cb(.1,2.5,.1,X+d,1.25,Z+.6,'#5a3a28'));awn(st2,X-2,X+2,2.75,Z-.7,sc[q%4],1.7,8);st2.box(X-2,2.75,Z-1.1,X+2,2.87,Z-.6,SNOWC)}
      add(st2,(iy0+76)*K+1,3)}
    if(key==='3,5'){ // наш дом
      const cx=(HX+170)/U,z=(HY+278)/U,w=6.2,g=new GB(),lg='#b9764a';const f=cell(300,110,(q,e)=>{q.fillStyle=e?'#000':'#c98a58';q.fillRect(0,0,300,110);if(!e)for(let y2=0;y2<110;y2+=11){q.fillStyle='#a86c40';q.fillRect(0,y2,300,2);q.fillStyle='#dba070';q.fillRect(0,y2+3,300,2)}[34,206].forEach(x=>{if(!e){q.fillStyle='#fff6ea';q.fillRect(x-5,25,70,54)}q.fillStyle=e?'#e0a850':'#ffdf94';q.fillRect(x,30,60,44);q.fillStyle=e?'#000':'#fff6ea';q.fillRect(x+28,30,4,44);q.fillRect(x,48,60,4);if(!e){q.fillStyle='#d8394a';q.fillRect(x-5,79,70,6)}})});
      const fs=cell(170,110,(q,e)=>{q.fillStyle=e?'#000':'#c98a58';q.fillRect(0,0,170,110);if(!e)for(let y2=0;y2<110;y2+=11){q.fillStyle='#a86c40';q.fillRect(0,y2,170,2);q.fillStyle='#dba070';q.fillRect(0,y2+3,170,2)}if(!e){q.fillStyle='#fff6ea';q.fillRect(50,25,70,54)}q.fillStyle=e?'#e0a850':'#ffdf94';q.fillRect(55,30,60,44);q.fillStyle=e?'#000':'#fff6ea';q.fillRect(83,30,4,44);q.fillRect(55,48,60,4);if(!e){q.fillStyle='#d8394a';q.fillRect(50,79,70,6)}});g.box(cx-w,0,z-7,cx+w,4.5,z,lg,{f,b:f,s:fs,sc:'#fff'});g.box(cx-w-.1,0,z-7.12,cx+w+.1,.5,z,'#8a8494');g.box(cx-w,0,z,cx+w,.5,z+.12,'#8a8494');
      const ry=4.4,rh=3.6,o=.7;g.quad([cx-w-o,ry,z+o],[cx+w+o,ry,z+o],[cx+w+o,ry+rh,z-3.5],[cx-w-o,ry+rh,z-3.5],[0,.76,.65],PLAIN,SNOWC);g.quad([cx+w+o,ry,z-7-o],[cx-w-o,ry,z-7-o],[cx-w-o,ry+rh,z-3.5],[cx+w+o,ry+rh,z-3.5],[0,.76,-.65],PLAIN,SNOWC);
      [1,-1].forEach(s=>{const X=cx+s*w,a=[X,4.4,z],b2=[X,4.4,z-7],c=[X,7.75,z-3.5];s>0?g.quad(a,b2,c,c,[1,0,0],PLAIN,lg):g.quad(b2,a,c,c,[-1,0,0],PLAIN,lg)});g.box(cx-w-o,ry-.22,z+o-.12,cx+w+o,ry+.02,z+o+.02,'#8a3f3a');g.box(cx-w-o,ry-.22,z-7-o-.02,cx+w+o,ry+.02,z-7-o+.12,'#8a3f3a');
      for(let k=0;k<26;k++){const x=cx-w-.5+k*(2*w+1)/25;g.cb(.14,.2,.14,x,ry-.36-Math.abs(Math.sin(k*.62))*.16,z+o,'#fff',{a:glow(['#ff5050','#ffd36b','#6bd0ff','#7bf0a0'][k%4])})}
      g.box(cx+3,6,z-5,cx+4,9,z-4,'#9a5a4a');g.box(cx+2.9,9,z-5.1,cx+4.1,9.2,z-3.9,SNOWC);
      g.box(cx-1.6,0,z,cx+1.6,.2,z+1.1,'#9a6a44');[-1.4,1.4].forEach(d=>g.box(cx+d-.1,0,z+.9,cx+d+.1,2.9,z+1.1,'#fff6ea'));g.quad([cx-1.9,2.8,z+1.4],[cx+1.9,2.8,z+1.4],[cx+1.9,3.5,z],[cx-1.9,3.5,z],[0,.9,.4],PLAIN,SNOWC);g.box(cx-1.9,2.7,z+1.3,cx+1.9,2.82,z+1.4,'#8a3f3a');
      door(g,cx,z,1.3,2.3,'#a8323e');g.geo(new T.TorusGeometry(.3,.1,6,12),cx,1.75,z+.24,'#2f7a54');g.cb(.16,.16,.1,cx,1.48,z+.3,'#e03048');add(g,z-7,7.5);
      const fe=new GB();[[b.x0,cx-w-.4],[cx+w+.4,b.x1]].forEach(([a,c])=>{for(let x=a;x<c;x+=.45)fe.box(x,0,z-.06,x+.22,1,z,'#fff6ea');fe.box(a,.35,z-.1,c,.45,z-.04,'#fff6ea');fe.box(a,.75,z-.1,c,.85,z-.04,'#fff6ea')});add(fe,z,1);F.house={x:cx+3.5,z:z-4.5,y:9.2}}}));
  towers(add,In,XB,YB,cells());horizon(S,m,cells());const et=east(S,add,In(9,3),In(10,3));
  /* северная часть парка Революции: ограда и арка */
  {const x0=3244*K,x1=4186*K,z0=386*K,cx=3803*K,g=new GB();[[x0,cx-20*K],[cx+20*K,x1]].forEach(([a,c])=>{for(let x=a;x<=c;x+=.6)g.box(x-.03,0,z0-.03,x+.03,1.15,z0+.03,'#23263a');g.box(a,.95,z0-.04,c,1.03,z0+.04,'#23263a');g.box(a,1.15,z0-.06,c,1.2,z0+.06,SNOWC)});[-20,20].forEach(d=>{g.box(cx+d*K-.3,0,z0-.3,cx+d*K+.3,2.2,z0+.3,'#e8dcc0');g.ball(.3,cx+d*K,2.5,z0,'#fff',{a:glow('#ffdf9a')})});g.mesh(S);
    const a=new GB(),z=486*K;[-2.6,2.6].forEach(d=>{a.box(cx+d-.35,0,z-.35,cx+d+.35,3.6,z+.35,'#e8dcc0');a.box(cx+d-.45,3.6,z-.45,cx+d+.45,3.8,z+.45,SNOWC)});a.box(cx-4.2,3.8,z-.2,cx+4.2,4.6,z+.1,'#2f5f94');a.sign(sign('ПАРК РЕВОЛЮЦИИ','#2f5f94','#fff3cf'),cx,3.9,z+.06,.58);for(let i=0;i<13;i++)a.ball(.1,cx-4.2+i*.7,4.78,z,'#fff',{a:glow(['#ff9ab4','#ffd98a','#9fd8ff'][i%3]),seg:6,seg2:4});add(a,z+.4,4.8)}
  /* парк Горького */
  {const x0=924*K,x1=1426*K,z0=558*K,z1=932*K,cx=(x0+x1)/2,cz=z1-79*K,c2=z0+122*K,gp=20*K;const g=new GB();const fence=(a,c,z)=>{for(let x=a;x<=c;x+=.5)g.box(x-.03,0,z-.03,x+.03,1.15,z+.03,'#23263a');g.box(a,.95,z-.04,c,1.03,z+.04,'#23263a');g.box(a,.2,z-.04,c,.27,z+.04,'#23263a');g.box(a,1.15,z-.06,c,1.2,z+.06,SNOWC)};
    [z0+.2,z1-.2].forEach(z=>{fence(x0,cx-gp,z);fence(cx+gp,x1,z)});[x0+.2,x1-.2].forEach(x=>[[z0,c2-14*K],[c2+14*K,cz-14*K],[cz+14*K,z1]].forEach(([a,c])=>{for(let z=a;z<c;z+=.5)g.box(x-.03,0,z-.03,x+.03,1.15,z+.03,'#23263a');g.box(x-.05,1,a,x+.05,1.1,c,'#23263a');g.box(x-.06,1.12,a,x+.06,1.18,c,SNOWC)}));
    g.cyl(2.9,2.9,.55,cx,0,cz,'#9aa4b6',18);g.cyl(2.6,2.6,.08,cx,.52,cz,'#cfe9fa',18);g.cyl(.35,.25,1.5,cx,.5,cz,'#9aa4b6',8);g.cyl(1,1.3,.25,cx,1.9,cz,'#b0b9ca',12);g.ball(.45,cx,2.3,cz,SNOWC);g.mesh(S);
    const a=new GB(),z=z1-.2;[-gp+.2,gp-.2].forEach(d=>{a.box(cx+d-.35,0,z-.35,cx+d+.35,3.5,z+.35,'#e8dcc0');a.box(cx+d-.45,3.5,z-.45,cx+d+.45,3.7,z+.45,SNOWC)});a.box(cx-gp-.3,3.7,z-.2,cx+gp+.3,4.5,z+.15,'#3f6a5a');a.sign(sign('ПАРК ГОРЬКОГО','#3f6a5a','#fff3cf'),cx,3.78,z+.1,.58);add(a,z+.4,4.5)}
  /* Дон: лёд, вода, мост */
  {const w=new T.Mesh(new T.PlaneGeometry(m.W/U,14),water('#22406e'));w.rotation.x=-Math.PI/2;w.position.set(m.W/U/2,.02,1808*K+7);w.receiveShadow=true;S.add(w);const br=new GB(),a=2000*K,c=2040*K,z=1808*K;br.box(a,0,z,c,.06,m.H/U+4,'#8f97a8');[a,c].forEach(x=>{br.box(x-.12,0,z,x+.12,1,m.H/U+4,'#5a6076');br.box(x-.16,1,z,x+.16,1.08,m.H/U+4,SNOWC)});
    const ice=new GB();for(let i=0;i<70;i++){const x=R()*m.W/U,zz=z+1+R()*11;if(x>a-2&&x<c+2)continue;ice.geo(new T.CylinderGeometry(.6+R()*1.2,.7+R()*1.3,.1,6),x,.06,zz,SNOWC,{s:[1.6,1,1]})}for(let x=0;x<m.W/U;x+=1)if(x<a-.3||x>c+.3)ice.box(x,0,z-.1,x+.08,.8,z,'#23263a');ice.box(0,.8,z-.12,a,.88,z+.02,SNOWC);ice.box(c,.8,z-.12,m.W/U,.88,z+.02,SNOWC);br.mesh(S);ice.mesh(S)}
  /* пропсы из карты */
  const big=m.solids.filter(r=>r.w>120&&r.h>70),lp=[],bare=[],bench=[],pine=[];m.props.forEach(o=>{const x=o.x/U,z=o.y/U;if(big.some(r=>o.x>r.x&&o.x<r.x+r.w&&o.y>r.y&&o.y<r.y+r.h))return;if(o.img===LAMP||o.img===LAMPT)lp.push([x,z]);else if(o.img===BARE)bare.push([x,z,(o.x*7)%6,1.05+((o.x*13)%5)*.07]);else if(o.img===BENCH)bench.push([x,z]);else if(PINE.includes(o.img))pine.push([x,z,(o.x*3)%6,.95+((o.y*7)%5)*.09]);
    else if(o.img===SNOWMAN){const g=new GB();g.ball(.62,x,.5,z,SNOWC);g.ball(.45,x,1.3,z,SNOWC);g.ball(.33,x,1.92,z,SNOWC);g.geo(new T.ConeGeometry(.07,.35,6),x,1.92,z+.42,'#ff8a3a',{r:[Math.PI/2,0,0]});[-.12,.12].forEach(d=>g.ball(.05,x+d,2.02,z+.3,'#1a1a20',{seg:5,seg2:4}));g.cb(.75,.12,.75,x,1.62,z,'#d8394a');g.cyl(.34,.34,.06,x,2.15,z,'#23263a',10);g.cyl(.23,.23,.4,x,2.2,z,'#23263a',10);g.mesh(S)}});
  const lm=inst(S,lampG(),lp,{mat:SEE});halos(S,lp);const doves=street(S,lp,(x,z)=>{const X=x*U/2,Y=z*U/2,G=m.geo;return G.HR.some(h=>Y>h[1]-2&&Y<h[2]+2&&X>0)||G.VR.some(v=>X>v[1]-2&&X<v[2]+2&&Y<1786)});const ot=ours({S});/* фонари и голые деревья — одним куском, но каждое умеет прятаться перед камерой */
  const hide=(im,list,w)=>{const q=new T.Object3D();if(im)list.forEach(([x,z,r,s],i)=>{const s0=s||1;let last=s0;F.trees.push({x,z,w,s:s0,k:s0,o:{scale:{setScalar(k){if(k===last||Math.abs(k-last)<.004&&k!==s0)return;last=k;q.position.set(x,0,z);q.rotation.y=r||0;q.scale.setScalar(k);q.updateMatrix();im.userData.put(i,q.matrix)}}}})})};
  hide(inst(S,bareG(),bare,{mat:SEE}),bare);hide(lm,lp,.75);
  {const h=new T.Mesh(F.a[0].m.geometry,HSE);h.receiveShadow=h.castShadow=true;h.visible=false;S.add(h)}/* чтобы видеокарта подготовила его заранее */
  /* беседка, экран, карусель: камера в них не заезжает */ot.big.forEach(o=>{const bb=new T.Box3().setFromObject(o);/* мелкое (вывески, арки, ларьки) просто тает, камера из-за него не дёргается */if(Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z)<4.3){if(o.material===MAT)o.material=SEE}else if(bb.max.y>2.2)F.a.push({m:o,z0:-1e9,h:1,k:1,bb})});inst(S,benchG(),bench);hide(inst(S,pineG(),pine,{mat:SEE}),pine);
  S.add(sky());
  return{S,F,L:new Lamps(S,lp),id:'rostov',wheel:et.info,parts:ot.parts,tick:(dt,tt,x,z)=>{ot(tt);et(tt,x,z);doves&&doves(tt,x,z)},zone(x,z){const a=q=>{const dx=Math.max(q.x0-x,0,x-q.x1),dz=Math.max(q.z0-z,0,z-q.z1-3);return Math.max(0,1-Math.hypot(dx,dz)/6)};const n={...In(9,9),x1:In(10,9).x1};return Math.max(a(In(9,3)),a(In(10,3)),a(n)*.6)}}}
