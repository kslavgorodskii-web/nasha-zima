// Город: тот же план Ростова, что и в 2D, только объёмный
import {T,U,GB,PLAIN,glow,sign,cell,R,reseed,SNOWC,MAT,stage,glowTex,softTex,canvasTex} from './core.js';
import {front,storefront,house,wall,hcells} from './houses.js';
import {kexFront} from './kex.js';
import {ours,street} from './ours.js';
import {east,towers,horizon} from './east.js';
const OWN=[[574,3,24],[994,1,25],[1600,1,26],[1369,1,6],[1024,2,23]];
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
/* школа: кирпич, крыльцо, вывеска */
export function school(g,x0,x1,z,d,name,sub){cells();const w=x1-x0,h=8.4,cx=(x0+x1)/2;
  g.box(x0,0,z-d,x1,h,z,'#c9ad7c',{s:SIDE,sc:'#d9bf8f'});front(g,x0,x1,.5,h-.3,z,{mat:'brick',col:'#e2c48e',floors:3,bays:Math.round(w/2),win:0,hat:1,lit:.66,skip:(i,r)=>Math.abs((i+.5)*w/Math.round(w/2)-w/2)<2.9&&r<2});for(let q=1;q<Math.round(w/2);q+=2){const x=x0+q*w/Math.round(w/2);if(Math.abs(x-cx)>3.2)g.box(x-.14,.5,z,x+.14,h-.5,z+.16,'#ead7aa')}g.geo(new T.CylinderGeometry(3.4,3.4,.3,3),cx,h+.75,z-.1,'#ead7aa',{r:[Math.PI/2,Math.PI,0],s:[1,1,.5]});[-4.2,4.2].forEach(d=>{g.cyl(.05,.05,3.6,cx+d,0,z+1.1,'#c8ccd6',6);['#ff8aa8','#ffffff','#ff8aa8'].forEach((k,q)=>g.box(cx+d+.04,3.3-q*.26,z+1.08,cx+d+1.05,3.56-q*.26,z+1.12,k))});roofTop(g,x0,x1,h,z-d,z);g.box(x0,h-.5,z,x1,h-.2,z+.16,'#fbf6ec');g.box(x0,0,z,x1,.55,z+.14,'#8a8494');
  [x0+.3,x1-.3].forEach(x=>g.box(x-.3,0,z,x+.3,h-.5,z+.2,'#e6d2a6'));
  for(let i=0;i<3;i++)g.box(cx-2.2-i*.2,0,z+.1,cx+2.2+i*.2,.36-i*.12,z+.75+i*.28,'#b8b2c0');
  door(g,cx,z+.1,1.9,2.7);[-1.5,1.5].forEach(s=>g.cyl(.17,.17,3.1,cx+s,0,z+.65,'#fbf6ec',8));g.box(cx-2.1,3.1,z,cx+2.1,3.3,z+1.05,'#fbf6ec');g.box(cx-2.2,3.3,z,cx+2.2,3.45,z+1.12,SNOWC);
  const s=sign(name,'#2a4580');g.sign(s,cx,3.75,z+.05,Math.min(1.05,11/s.k));if(sub){const q=sign(sub,'#7a2c3c');g.sign(q,cx,5.1,z+.05,.55)}
  chim(g,x0+4,h+.2,z-2);chim(g,x1-5,h+.2,z-2.4)}
/* ---- дома, которые складываются, если стоят между камерой и нами ---- */
export class Folds{constructor(){this.a=[];this.trees=[]}add(m,z0,h){this.a.push({m,z0,h,k:1})}
  tick(px,pz,dt,snap){this.a.forEach(q=>{const to=q.z0>pz-.6?Math.min(1,.24/q.h):1;q.k=snap?to:q.k+(to-q.k)*Math.min(1,dt*7);q.m.scale.y=q.k});
    this.trees.forEach(q=>{const near=q.z>pz+.8&&q.z<pz+11&&Math.abs(q.x-px)<4.2;q.k+=((near?.12:q.s)-q.k)*(snap?1:Math.min(1,dt*7));q.o.scale.setScalar(q.k)})}}
/* ---- пропсы ---- */
export function inst(S,gb,list,o={}){if(!list.length)return null;const m=new T.InstancedMesh(gb.build(),o.mat||MAT,list.length);m.castShadow=o.cast!==0;m.receiveShadow=true;m.frustumCulled=false;const q=new T.Object3D();list.forEach((a,i)=>{q.position.set(a[0],0,a[1]);q.rotation.y=a[2]||0;q.scale.setScalar(a[3]||1);q.updateMatrix();m.setMatrixAt(i,q.matrix)});S.add(m);return m}
export function lampG(snow=1){const g=new GB();g.cb(.36,.3,.36,0,.15,0,'#1c2038');g.cb(.11,3,.11,0,1.7,0,'#1c2038');g.cb(.34,.44,.34,0,3.35,0,'#fff',{a:glow('#ffdf9a')});g.cb(.46,.1,.46,0,3.62,0,'#1c2038');if(snow)g.cb(.4,.09,.4,0,3.72,0,SNOWC);return g}
export function benchG(snow=1){const g=new GB();g.cb(1.9,.1,.5,0,.5,0,'#8a5636');g.cb(1.9,.5,.09,0,.85,-.26,'#8a5636');[-.75,.75].forEach(d=>g.cb(.1,.5,.4,d,.25,0,'#23263a'));if(snow)g.cb(1.8,.07,.45,0,.58,0,SNOWC);return g}
export function bareG(){const g=new GB();g.cyl(.17,.1,2.4,0,0,0,'#5a4034',6);[[.5,2.1,0,.7],[-.55,2,.2,-.75],[.1,2.4,-.45,.1],[-.1,2.6,.35,-.2],[.35,1.6,.4,.8]].forEach(([x,y,z,r])=>{g.geo(new T.CylinderGeometry(.035,.075,1.5,5),x,y+.4,z,'#6a4c3c',{r:[z*1.1,0,-r]});g.geo(new T.IcosahedronGeometry(.34,0),x*1.7,y+1.05,z*1.8,SNOWC,{s:[1.25,.5,1]})});g.geo(new T.IcosahedronGeometry(.3,0),0,2.5,0,SNOWC,{s:[1.2,.5,1]});return g}
export function pineG(){const g=new GB();g.cyl(.2,.17,.9,0,0,0,'#6a4630',6);for(let i=0;i<4;i++){const r=1.4-i*.31;g.geo(new T.ConeGeometry(r,1.2,7),0,1.25+i*.7,0,i%2?'#2f6a54':'#28604a',{r:[0,i*.5,0]});g.geo(new T.ConeGeometry(r*.66,.55,7),0,1.64+i*.7,0,SNOWC,{r:[0,i*.5,0]})}return g}
/* свечение фонарей: ореол + пятно на земле */
export function halos(S,pts,y=3.35,r=4.2){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts.flatMap(([x,z])=>[x,y,z]),3));const m=new T.Points(g,new T.PointsMaterial({map:glowTex,size:3.4,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.frustumCulled=false;S.add(m);
  const pl=new T.PlaneGeometry(r*2,r*2);pl.rotateX(-Math.PI/2);const d=new T.InstancedMesh(pl,new T.MeshBasicMaterial({map:softTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.55}),pts.length);const q=new T.Object3D();pts.forEach(([x,z],i)=>{q.position.set(x,.04,z);q.updateMatrix();d.setMatrixAt(i,q.matrix)});d.frustumCulled=false;S.add(d)}
/* ближайшие фонари светят по-настоящему */
export class Lamps{constructor(S,pts,n=5,y=3,pw=17){this.p=pts;this.l=[];this.pw=pw;for(let i=0;i<n;i++){const l=new T.PointLight('#ffbf70',0,9,1.7);S.add(l);this.l.push(l)}this.y=y}
  tick(x,z){const a=this.p.map(q=>[Math.hypot(q[0]-x,q[1]-z),q]).sort((a,b)=>a[0]-b[0]);const lim=a[this.l.length]?a[this.l.length][0]:99;this.l.forEach((l,i)=>{const q=a[i];if(!q){l.intensity=0;return}l.position.set(q[1][0],this.y,q[1][1]+.3);l.intensity=this.pw*Math.max(0,Math.min(1,(lim-q[0])/4))})}}
/* земля из карты игры */
export function ground(S,m,paint){const W=m.W,H=m.H;if(paint)paint(m.ctx);const src=[[m.cv,0]].concat(m.cv2?[[m.cv2,m.cut]]:[]),nx=Math.ceil(W/1140),ny=Math.ceil(H/1140),tw=Math.ceil(W/nx),th=Math.ceil(H/ny);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const t=canvasTex(tw,th,k=>src.forEach(([c,x])=>{if(x<(i+1)*tw&&x+c.width>i*tw)k.drawImage(c,x-i*tw,-j*th)}));t.anisotropy=8;const q=new T.Mesh(new T.PlaneGeometry(tw/U,th/U),new T.MeshStandardMaterial({map:t,roughness:.9}));q.rotation.x=-Math.PI/2;q.position.set((i+.5)*tw/U,0,(j+.5)*th/U);q.receiveShadow=true;S.add(q)}
  if(m.cv2){m.cv.width=m.cv.height=m.cv2.width=m.cv2.height=1}}
/* ---- машина ---- */
export function carG(col){const g=new GB();g.cb(3.3,.6,1.45,0,.62,0,col);g.cb(3.34,.12,1.49,0,.36,0,'#23262f');g.cb(1.8,.55,1.3,-.15,1.18,0,'#35507c');[-1.06,.76].forEach(x=>g.cb(.1,.55,1.32,x,1.18,0,col));g.cb(1.8,.08,1.34,-.15,1.49,0,col);g.cb(1.7,.1,1.28,-.15,1.57,0,SNOWC);g.cb(.7,.05,1.2,1.2,.94,0,SNOWC);
  [-1.05,1.05].forEach(a=>[-.66,.66].forEach(b=>{g.geo(new T.CylinderGeometry(.34,.34,.2,10),a,.34,b,'#15171f',{r:[Math.PI/2,0,0]});g.geo(new T.CylinderGeometry(.16,.16,.22,8),a,.34,b,'#9aa0ac',{r:[Math.PI/2,0,0]})}));
  [-.5,.5].forEach(a=>{g.cb(.06,.2,.28,1.66,.7,a,'#fff',{a:glow('#fff3c0')});g.cb(.06,.18,.28,-1.66,.7,a,'#fff',{a:glow('#ff3030')})});return g}
/* ==== Ростов ==== */
export function rostov(m){cells();const S=stage(),F=new Folds(),{XB,YB}=m.geo;
  const In=(i,j)=>({x0:(XB[i][0]+14)*K,x1:(XB[i][1]-14)*K,z0:(YB[j][0]+14)*K,z1:(YB[j][1]-14)*K});
  ground(S,m,g=>{const snow=(x0,y0,x1,y1)=>{g.fillStyle='#e6ecf8';g.fillRect(x0,y0,x1-x0,y1-y0);for(let i=0;i<(x1-x0)*(y1-y0)/160;i++){g.fillStyle=i%2?'#d8e0f0':'#f4f7fd';g.fillRect(x0+R()*(x1-x0-6)|0,y0+R()*(y1-y0)|0,6,2)}};
    YB.forEach((y,j)=>XB.forEach((x,i)=>{if(j===3&&(i===2||i>8))return;snow((x[0]+13)*2,(y[0]+13)*2,(x[1]-13)*2,(y[1]-13)*2)}));
    g.fillStyle='#a3abc2';g.fillRect(2150-70,(716-27)*2,140,54)});
  let shopN=0;const add=(g,z0,h)=>F.add(g.mesh(S),z0,h);
  const backs=(b,zf,h,col,x0=b.x0,x1=b.x1)=>{let z=zf;while(z>b.z0+.2){const n=Math.max(b.z0,z-5.2),hh=h-R()*1.4,g=new GB();g.box(x0,0,n,x1,hh,z,col,{s:SIDE});roofTop(g,x0,x1,hh,n,z);for(let k=0;k<(x1-x0)/9;k++)chim(g,x0+1+R()*(x1-x0-2),hh+.2,n+1+R()*3);add(g,n,hh);z=n}};
  const spc=new Set(['3,9','3,10','1,1','7,2','3,0','3,5','3,3','6,1']);
  YB.forEach((y,j)=>XB.forEach((xx,i)=>{const b=In(i,j),key=j+','+i;if(key==='3,2')return;
    if(!spc.has(key)){const hs=(m.fac||[]).filter(f=>f[0]>=xx[0]&&f[0]<xx[1]&&Math.abs(f[1]+f[3]-(y[1]-14))<1);if(hs.length){const D=Math.min(5,b.z1-b.z0),g=new GB();let mh=0;
        hs.forEach(([x,yy,wd,FF,main],n)=>{const X0=x*K,X1=(x+wd)*K,h=4+FF*.07+(n%3)*.45,z=b.z1-(n%2)*.18,shop=(OWN.find(q=>q[1]===j&&q[0]>x&&q[0]<x+wd)||[])[2]??(main||(n+i+j)%3===0?(shopN+=5)%24:null);mh=Math.max(mh,house(g,X0,X1,b.z1-D,z,h,{shop}))});
        add(g,b.z1-D,mh);backs(b,b.z1-D,5.4+R()*1.6,COLS[(i+j*3)%9])}}
    if(key==='1,1'){ // Кекс, старшая гимназия, Астор
      const z=b.z1-.2,D=5;let g=new GB(),a=350*K,c=440*K,cx=(a+c)/2;kexFront(g,a,c,z,D,front,SIDE);add(g,z-D,8);
      g=new GB();school(g,444*K,692*K,z,D,'ГИМНАЗИЯ №36','СТАРШАЯ · 10–11 КЛАССЫ');add(g,z-D,8.6);
      g=new GB();a=696*K;c=852*K;cx=(a+c)/2;const af=cell(420,230,(q,e)=>{const C=k=>{q.fillStyle=e?'#000':k};C('#7f94b0');q.fillRect(0,0,420,230);for(let r=0;r<7;r++)for(let i=0;i<13;i++){const on=(i*7+r*3)%5<3;q.fillStyle=on?'#ffe0a0':e?'#000':'#4a6494';q.fillRect(6+i*32,8+r*23,27,18);if(!e){q.fillStyle='rgba(255,255,255,.25)';q.fillRect(6+i*32,8+r*23,27,3)}}q.fillStyle=e?'#c89850':'#ffe3a8';q.fillRect(10,176,400,48);C('#2e3a52');for(let i=0;i<9;i++)q.fillRect(8+i*50,174,4,56)});
      g.box(a,0,z-D,c,10,z,'#7f94b0',{f:af,s:SIDE});roofTop(g,a,c,10,z-D,z);g.sign(sign('АСТОР','#c2385a'),cx,2.75,z,1.35);g.box(cx-3,2.4,z,cx+3,2.6,z+1.1,'#c2385a');g.box(cx-3.05,2.6,z,cx+3.05,2.7,z+1.15,SNOWC);storefront(g,a+.05,cx-1.5,z,['','#34435e',['wear','toy','shoe','gift'],0,0],{n:4,door:-1});storefront(g,cx+1.5,c-.05,z,['','#34435e',['glas','hair','film','wear'],0,0],{n:4,door:-1});door(g,cx,z,2.6,2.2,'#2e3a52');for(let q=0;q<=12;q++){const x=a+q*(c-a)/12;if(Math.abs(x-cx)>3.4)g.box(x-.06,2.8,z,x+.06,9.9,z+.28,'#dfe6f2')}[4.6,6.5,8.3].forEach(y=>g.box(a,y,z,c,y+.08,z+.2,'#c8d2e2'));[['КИНО','#8a2438',-1],['ФУДКОРТ','#c97a2a',1]].forEach(([t,k,s])=>g.sign(sign(t,k),cx+s*5.1,5,z+.2,.62));g.box(a,9.8,z,c,10.15,z+.35,'#c2385a');add(g,z-D,10);backs(b,z-D,6.4,'#d9c8b0')}
    if(key==='7,2'){const z=b.z1-.2,sx=(XB[2][0]+41)*K;const g=new GB();school(g,sx,sx+248*K,z,5,'МЛАДШАЯ ГИМНАЗИЯ','ТУРГЕНЕВСКАЯ');
      for(let i=0;i<9;i++)g.ball(.26,sx+9+i*1.3,6.6+Math.sin(i*1.7)*.2,z+.5,['#e05060','#ffd36b','#7fb2ff'][i%3]);add(g,z-5,8.6);backs(b,z-5,6.2,'#d9c8b0',sx,sx+248*K)}
    if(key==='3,0'){const z=b.z1-.2,a=15*K,c=295*K,cx=(a+c)/2,g=new GB();g.box(a,0,z-5,c,6.6,z,'#e6d2a2',{s:SIDE});front(g,a,c,.5,6.1,z,{mat:'stone',col:'#ead6a4',floors:2,bays:16,win:1,hat:1,lit:.78,skip:i=>i>5&&i<10});g.box(a,0,z,c,.5,z+.16,'#8a8494');for(let q=0;q<=16;q+=2){const x=a+q*(c-a)/16;if(Math.abs(x-cx)>3.6)g.box(x-.16,.5,z,x+.16,6.1,z+.18,'#fbf6ec')}roofTop(g,a,c,6.6,z-5,z);g.box(a,6.1,z,c,6.4,z+.16,'#fbf6ec');
      g.box(cx-3.3,0,z-5,cx+3.3,10.5,z+.6,'#d9c08a');wall(g,cx-3.3,cx+3.3,0,10.5,z+.62,'stone','#e2ca94');[-3.1,3.1].forEach(d=>g.box(cx+d-.2,0,z+.6,cx+d+.2,10.3,z+.82,'#fbf6ec'));g.box(cx-3.4,10.2,z+.5,cx+3.4,10.5,z+.95,'#fbf6ec');roofTop(g,cx-3.3,cx+3.3,10.5,z-5,z+.6);g.geo(new T.ConeGeometry(3.2,3,4),cx,12.2,z-2.2,'#4f7a74',{r:[0,Math.PI/4,0]});g.geo(new T.ConeGeometry(1.6,1.5,4),cx,13.1,z-2.2,SNOWC,{r:[0,Math.PI/4,0]});
      const ck=cell(64,64,(q,e)=>{q.fillStyle=e?'#000':'#d9c08a';q.fillRect(0,0,64,64);q.fillStyle=e?'#b8a878':'#fff8e4';q.beginPath();q.arc(32,32,30,0,7);q.fill();q.fillStyle='#3a2a24';for(let i=0;i<12;i++)q.fillRect(30+Math.round(Math.cos(i/12*6.283)*25),30+Math.round(Math.sin(i/12*6.283)*25),4,4);q.fillRect(30,14,4,20);q.fillRect(30,30,16,4)});g.box(cx-1.6,6.6,z+.6,cx+1.6,9.8,z+.75,'#d9c08a',{f:ck});
      g.sign(sign('ВОКЗАЛ','#2f4a7a'),cx,4.4,z+.6,1.1);door(g,cx,z+.6,3,3);for(let q=0;q<3;q++)g.box(cx-2.6,0,z+.6,cx+2.6,.36-q*.12,z+1+q*.2,'#b8b2c0');add(g,z-5,11);backs(b,z-5,5,'#d6c6a6')}
    if(key==='3,3'){const z=b.z1-.2,a=b.x0,c=b.x1,cx=(a+c)/2,g=new GB();g.box(a,0,z-5,c,7,z,'#e9b7b0',{s:SIDE});front(g,a,c,.5,6.5,z,{mat:'stone',col:'#efbdb6',floors:2,bays:13,win:1,hat:1,bal:.25,trim:'#fff8f0',lit:.76,skip:(q,r)=>Math.abs(q-6)<2&&r===0});g.box(a,0,z,c,.5,z+.2,'#a89aa4');for(let x=a+.3;x<c;x+=.6)g.box(x-.1,6.25,z,x+.1,6.5,z+.26,'#fff8f0');roofTop(g,a,c,7,z-5,z);g.box(a,6.5,z,c,6.8,z+.18,'#fff8f0');for(let x=a+.12;x<c;x+=(c-a-.24)/13)g.box(x-.12,0,z,x+.12,6.5,z+.14,'#fff8f0');
      const tw=cell(64,180,(q,e)=>{q.fillStyle=e?'#000':'#e9b7b0';q.fillRect(0,0,64,180);[16,78,130].forEach(y2=>{if(!e){q.fillStyle='#fff8f0';q.fillRect(19,y2-3,26,36)}q.fillStyle='#ffdf9a';q.fillRect(22,y2,20,30)})});
      [a+1.9,c-1.9].forEach(x=>{g.box(x-1.6,0,z-3.4,x+1.6,9,z+.25,'#e9b7b0',{f:tw});g.box(x-1.75,9,z-3.5,x+1.75,9.25,z+.4,'#fff8f0');dome(g,x,9.2,z-1.6,1.9,3.2,'#4f8a80');cross(g,x,12.1,z-1.6,.6)});
      g.box(cx-3,7,z-3,cx+3,8.4,z+.1,'#e9b7b0');roofTop(g,cx-3,cx+3,8.4,z-3,z+.1);dome(g,cx,8.5,z-1.5,2.2,3,'#4f8a80');g.sign(sign('ГОРОДСКАЯ ДУМА','#7a2c3c'),cx,3.35,z+.1,.8);door(g,cx,z,2,2.6);add(g,z-5,9);backs(b,z-5,5.6,'#dcb0a6')}
    if(key==='6,1'){const z=b.z1-.4,x0=b.x1-202*K,cx=x0+101*K,g=new GB(),wh='#f7f2ea';const f=cell(460,150,(q,e)=>{q.fillStyle=e?'#000':wh;q.fillRect(0,0,460,150);for(let k=0;k<9;k++){const x=22+k*48;if(k===4)continue;if(!e){q.fillStyle='#e0d4c0';q.fillRect(x-4,26,28,78)}q.fillStyle=e?'#b88838':'#ffd98a';q.fillRect(x,40,20,60);q.beginPath();q.arc(x+10,40,10,Math.PI,0);q.fill()}});
      g.box(cx-9,0,z-9,cx+9,6,z,wh,{f});roofTop(g,cx-9,cx+9,6,z-9,z);g.box(cx-9,5.5,z,cx+9,5.8,z+.2,'#e0d4c0');g.cyl(2.7,2.7,3.6,cx,6.1,z-4.5,wh,14);for(let k=0;k<8;k++){const a=k/8*6.283;g.cb(.5,1.7,.5,cx+Math.cos(a)*2.55,7.9,z-4.5+Math.sin(a)*2.55,'#fff',{a:glow('#ffd98a')})}
      dome(g,cx,9.6,z-4.5,3.4,5.4,'#f0b828');cross(g,cx,14.6,z-4.5,1.5);[[-6,-1.9],[6,-1.9],[-6,-7.2],[6,-7.2]].forEach(([dx,dz])=>{g.cyl(1.25,1.25,1.9,cx+dx,6.1,z+dz,wh,10);dome(g,cx+dx,7.9,z+dz,1.65,2.9,'#f0b828');cross(g,cx+dx,10.6,z+dz,.9)});
      door(g,cx,z,2.3,3.2,'#8a5a30');add(g,z-9,9);
      const mx1=b.x1/K-210,iy0=YB[6][0]+14,st2=new GB(),far=new GB(),sc=['#d8393a','#3f8a5a','#3f6a9a','#c97a2a'];for(let x=XB[1][0]+20,q=0;x<mx1-40;x+=50,q++)[iy0+10,iy0+76].forEach((y2,r)=>{const g2=r?st2:far,X=(x+19)*K,Z=(y2+20)*K;g2.cb(3.8,.9,1.5,X,.45,Z,'#8a5a3c');g2.cb(3.6,.1,1.3,X,.95,Z,'#f2e6cc');for(let k=0;k<14;k++)g2.ball(.15,X-1.5+(k%7)*.5,1.08,Z-.25+(k/7|0)*.5,['#e05a3a','#ffd36b','#7be0a0','#f28aa0'][(k+q)%4],{seg:6,seg2:5});[-1.8,1.8].forEach(d=>g2.cb(.1,2.5,.1,X+d,1.25,Z+.6,'#5a3a28'));awn(g2,X-2,X+2,2.75,Z-.7,sc[q%4],1.7,8);g2.box(X-2,2.75,Z-1.1,X+2,2.87,Z-.6,SNOWC)});
      add(far,iy0*K+1,3);add(st2,(iy0+76)*K+1,3)}
    if(key==='3,5'){ // наш дом
      const cx=(HX+170)/U,z=(HY+278)/U,w=6.2,g=new GB(),lg='#b9764a';const f=cell(300,110,(q,e)=>{q.fillStyle=e?'#000':'#c98a58';q.fillRect(0,0,300,110);if(!e)for(let y2=0;y2<110;y2+=11){q.fillStyle='#a86c40';q.fillRect(0,y2,300,2);q.fillStyle='#dba070';q.fillRect(0,y2+3,300,2)}[34,206].forEach(x=>{if(!e){q.fillStyle='#fff6ea';q.fillRect(x-5,25,70,54)}q.fillStyle=e?'#e0a850':'#ffdf94';q.fillRect(x,30,60,44);q.fillStyle=e?'#000':'#fff6ea';q.fillRect(x+28,30,4,44);q.fillRect(x,48,60,4);if(!e){q.fillStyle='#d8394a';q.fillRect(x-5,79,70,6)}})});
      g.box(cx-w,0,z-7,cx+w,4.5,z,lg,{f});g.box(cx-w,0,z,cx+w,.5,z+.12,'#8a8494');
      const ry=4.4,rh=3.6,o=.7;g.quad([cx-w-o,ry,z+o],[cx+w+o,ry,z+o],[cx+w+o,ry+rh,z-3.5],[cx-w-o,ry+rh,z-3.5],[0,.76,.65],PLAIN,SNOWC);g.quad([cx+w+o,ry,z-7-o],[cx-w-o,ry,z-7-o],[cx-w-o,ry+rh,z-3.5],[cx+w+o,ry+rh,z-3.5],[0,.76,-.65],PLAIN,SNOWC);
      [1,-1].forEach(s=>{const X=cx+s*w,a=[X,4.4,z],b2=[X,4.4,z-7],c=[X,7.75,z-3.5];s>0?g.quad(a,b2,c,c,[1,0,0],PLAIN,lg):g.quad(b2,a,c,c,[-1,0,0],PLAIN,lg)});g.box(cx-w-o,ry-.22,z+o-.12,cx+w+o,ry+.02,z+o+.02,'#8a3f3a');
      for(let k=0;k<26;k++){const x=cx-w-.5+k*(2*w+1)/25;g.cb(.14,.2,.14,x,ry-.36-Math.abs(Math.sin(k*.62))*.16,z+o,'#fff',{a:glow(['#ff5050','#ffd36b','#6bd0ff','#7bf0a0'][k%4])})}
      g.box(cx+3,6,z-5,cx+4,9,z-4,'#9a5a4a');g.box(cx+2.9,9,z-5.1,cx+4.1,9.2,z-3.9,SNOWC);
      g.box(cx-1.6,0,z,cx+1.6,.2,z+1.1,'#9a6a44');[-1.4,1.4].forEach(d=>g.box(cx+d-.1,0,z+.9,cx+d+.1,2.9,z+1.1,'#fff6ea'));g.quad([cx-1.9,2.8,z+1.4],[cx+1.9,2.8,z+1.4],[cx+1.9,3.5,z],[cx-1.9,3.5,z],[0,.9,.4],PLAIN,SNOWC);g.box(cx-1.9,2.7,z+1.3,cx+1.9,2.82,z+1.4,'#8a3f3a');
      door(g,cx,z,1.3,2.3,'#a8323e');g.geo(new T.TorusGeometry(.3,.1,6,12),cx,1.75,z+.24,'#2f7a54');g.cb(.16,.16,.1,cx,1.48,z+.3,'#e03048');add(g,z-7,7.5);
      const fe=new GB();[[b.x0,cx-w-.4],[cx+w+.4,b.x1]].forEach(([a,c])=>{for(let x=a;x<c;x+=.45)fe.box(x,0,z-.06,x+.22,1,z,'#fff6ea');fe.box(a,.35,z-.1,c,.45,z-.04,'#fff6ea');fe.box(a,.75,z-.1,c,.85,z-.04,'#fff6ea')});add(fe,z,1);F.house={x:cx+3.5,z:z-4.5,y:9.2}}}));
  towers(add,In,XB,YB,cells());horizon(S,m,cells());const et=east(S,add,In(9,3),In(10,3));
  /* парк Горького */
  {const x0=924*K,x1=1226*K,z0=558*K,z1=716*K,cx=(x0+x1)/2,cz=(z0+z1)/2,gp=20*K;const g=new GB();const fence=(a,c,z)=>{for(let x=a;x<=c;x+=.5)g.box(x-.03,0,z-.03,x+.03,1.15,z+.03,'#23263a');g.box(a,.95,z-.04,c,1.03,z+.04,'#23263a');g.box(a,.2,z-.04,c,.27,z+.04,'#23263a');g.box(a,1.15,z-.06,c,1.2,z+.06,SNOWC)};
    [z0+.2,z1-.2].forEach(z=>{fence(x0,cx-gp,z);fence(cx+gp,x1,z)});[x0+.2,x1-.2].forEach(x=>[[z0,cz-14*K],[cz+14*K,z1]].forEach(([a,c])=>{for(let z=a;z<c;z+=.5)g.box(x-.03,0,z-.03,x+.03,1.15,z+.03,'#23263a');g.box(x-.05,1,a,x+.05,1.1,c,'#23263a');g.box(x-.06,1.12,a,x+.06,1.18,c,SNOWC)}));
    g.cyl(2.9,2.9,.55,cx,0,cz,'#9aa4b6',18);g.cyl(2.6,2.6,.08,cx,.52,cz,'#cfe9fa',18);g.cyl(.35,.25,1.5,cx,.5,cz,'#9aa4b6',8);g.cyl(1,1.3,.25,cx,1.9,cz,'#b0b9ca',12);g.ball(.45,cx,2.3,cz,SNOWC);g.mesh(S);
    const a=new GB(),z=z1-.2;[-gp+.2,gp-.2].forEach(d=>{a.box(cx+d-.35,0,z-.35,cx+d+.35,3.5,z+.35,'#e8dcc0');a.box(cx+d-.45,3.5,z-.45,cx+d+.45,3.7,z+.45,SNOWC)});a.box(cx-gp-.3,3.7,z-.2,cx+gp+.3,4.5,z+.15,'#3f6a5a');a.sign(sign('ПАРК ГОРЬКОГО','#3f6a5a','#fff3cf'),cx,3.78,z+.1,.58);add(a,z+.4,4.5)}
  /* Дон: лёд, вода, мост */
  {const w=new T.Mesh(new T.PlaneGeometry(m.W/U,14),new T.MeshStandardMaterial({color:'#2c4674',roughness:.25,metalness:.2}));w.rotation.x=-Math.PI/2;w.position.set(m.W/U/2,.02,1592*K+7);w.receiveShadow=true;S.add(w);const br=new GB(),a=1800*K,c=1840*K,z=1592*K;br.box(a,0,z,c,.06,m.H/U+4,'#8f97a8');[a,c].forEach(x=>{br.box(x-.12,0,z,x+.12,1,m.H/U+4,'#5a6076');br.box(x-.16,1,z,x+.16,1.08,m.H/U+4,SNOWC)});
    const ice=new GB();for(let i=0;i<70;i++){const x=R()*m.W/U,zz=z+1+R()*11;if(x>a-2&&x<c+2)continue;ice.geo(new T.CylinderGeometry(.6+R()*1.2,.7+R()*1.3,.1,6),x,.06,zz,SNOWC,{s:[1.6,1,1]})}for(let x=0;x<m.W/U;x+=1)if(x<a-.3||x>c+.3)ice.box(x,0,z-.1,x+.08,.8,z,'#23263a');ice.box(0,.8,z-.12,a,.88,z+.02,SNOWC);ice.box(c,.8,z-.12,m.W/U,.88,z+.02,SNOWC);br.mesh(S);ice.mesh(S)}
  /* пропсы из карты */
  const big=m.solids.filter(r=>r.w>120&&r.h>70),lp=[],bare=[],bench=[],pine=[];m.props.forEach(o=>{const x=o.x/U,z=o.y/U;if(big.some(r=>o.x>r.x&&o.x<r.x+r.w&&o.y>r.y&&o.y<r.y+r.h))return;if(o.img===LAMP||o.img===LAMPT)lp.push([x,z]);else if(o.img===BARE)bare.push([x,z,(o.x*7)%6,1.05+((o.x*13)%5)*.07]);else if(o.img===BENCH)bench.push([x,z]);else if(PINE.includes(o.img))pine.push([x,z,(o.x*3)%6,.95+((o.y*7)%5)*.09]);
    else if(o.img===SNOWMAN){const g=new GB();g.ball(.62,x,.5,z,SNOWC);g.ball(.45,x,1.3,z,SNOWC);g.ball(.33,x,1.92,z,SNOWC);g.geo(new T.ConeGeometry(.07,.35,6),x,1.92,z+.42,'#ff8a3a',{r:[Math.PI/2,0,0]});[-.12,.12].forEach(d=>g.ball(.05,x+d,2.02,z+.3,'#1a1a20',{seg:5,seg2:4}));g.cb(.75,.12,.75,x,1.62,z,'#d8394a');g.cyl(.34,.34,.06,x,2.15,z,'#23263a',10);g.cyl(.23,.23,.4,x,2.2,z,'#23263a',10);g.mesh(S)}});
  inst(S,lampG(),lp);halos(S,lp);street(S,lp);const ot=ours({S});inst(S,bareG(),bare);inst(S,benchG(),bench);const pg=pineG().build();pine.forEach(([x,z,r,s])=>{const o=new T.Mesh(pg,MAT);o.position.set(x,0,z);o.rotation.y=r;o.castShadow=o.receiveShadow=true;S.add(o);F.trees.push({o,x,z,s,k:s})});
  return{S,F,L:new Lamps(S,lp),id:'rostov',wheel:et.info,parts:ot.parts,tick:(dt,tt)=>{ot(tt);et(tt)},zone(x,z){const a=q=>{const dx=Math.max(q.x0-x,0,x-q.x1),dz=Math.max(q.z0-z,0,z-q.z1-3);return Math.max(0,1-Math.hypot(dx,dz)/6)};return Math.max(a(In(9,3)),a(In(10,3)))}}}
