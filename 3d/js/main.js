// Подменяет рисование 2D-игры на 3D. Логика, тексты и сохранения — в index.html
import {T,U,gl,camera,GB,glow,sign,SNOWC,MAT,GLOSS,Q,her,him,Hearts,Snow,aimSun,atlasDone,atlasUse} from './core.js';
import {rostov,carG} from './city.js';
// все сцены грузятся сразу: если хоть один файл не пришёл, остаётся целая 2D-игра
import * as places from './places.js';
import * as scenes from './scenes.js';
import * as kex from './kex.js';
import * as rides from './rides.js';
await Promise.race([document.fonts.load('16px "Press Start 2P"','КЕКС').catch(()=>{}),new Promise(r=>setTimeout(r,3000))]);
const W=window,v3=new T.Vector3(),WORLDS={},mk={rostov};
const por=()=>innerWidth<innerHeight,now=()=>performance.now()/1000;
/* ---- живность и предметы ---- */
function extras(w){const S=w.S;w.trail=new Hearts(40,S);w.snow=new Snow(S,matchMedia('(pointer:coarse)').matches?900:1500);w.fx=new Hearts(80,S);
  const g=new GB();g.geo(new T.ConeGeometry(.34,.6,4),0,0,0,'#fff',{a:glow('#ffd36b'),r:[Math.PI,Math.PI/4,0]});g.cb(.2,.4,.2,0,.5,0,'#fff',{a:glow('#ffd36b')});w.arrow=g.mesh(S,{cast:0});
  w.ring=new T.Mesh(new T.RingGeometry(.75,.95,28),new T.MeshBasicMaterial({color:'#ffd36b',transparent:true,opacity:.7,depthWrite:false}));w.ring.rotation.x=-Math.PI/2;S.add(w.ring);w.items={};
  if(w.id==='rostov'){const geos=CARCOL.map(c=>carG(c).build());w.cars=MAPS.rostov.cars.map(c=>{const o=new T.Mesh(geos[c.c],GLOSS);o.castShadow=o.receiveShadow=true;o.rotation.y=c.h?(c.dir>0?0:Math.PI):(c.dir>0?-Math.PI/2:Math.PI/2);S.add(o);return o})}}
const catG=(a,d)=>{const g=new GB();g.cb(.3,.3,.6,0,.32,0,a);g.cb(.36,.32,.32,0,.62,.36,a);[-.11,.11].forEach(x=>{g.geo(new T.ConeGeometry(.08,.16,4),x,.84,.36,d);g.cb(.05,.06,.02,x,.65,.53,'#fff',{a:glow('#9fe07a')});g.cb(.09,.2,.09,x,.1,.2,a);g.cb(.09,.2,.09,x,.1,-.2,a)});g.cb(.07,.04,.02,0,.58,.53,'#f28aa0');g.cb(.08,.08,.4,0,.5,-.42,d);g.cb(.08,.3,.08,0,.66,-.6,d);g.cb(.32,.06,.14,0,.46,-.05,d);return g};
const dogG=()=>{const g=new GB(),a='#b07840',d='#7a4c28';g.cb(.36,.36,.8,0,.45,0,a);g.cb(.36,.34,.34,0,.78,.5,a);g.cb(.18,.14,.2,0,.71,.74,d);g.cb(.08,.06,.04,0,.75,.85,'#1a1a1a');[-.2,.2].forEach(x=>{g.cb(.06,.24,.14,x,.8,.46,d);g.cb(.05,.06,.02,x*.5,.84,.68,'#1a1a1a');g.cb(.1,.3,.1,x*.65,.15,.28,a);g.cb(.1,.3,.1,x*.65,.15,-.28,a)});g.cb(.08,.08,.3,0,.7,-.5,d);g.cb(.4,.08,.2,0,.62,.36,'#d8394a');return g};
const litG=()=>{const g=new GB();g.box(-.55,0,-.4,.55,2.2,.4,'#b8203a');g.box(-.42,.85,.4,.42,1.95,.44,'#fff',{a:glow('#5a2038')});for(let r=0;r<3;r++)for(let i=0;i<4;i++)g.cyl(.07,.07,.24,-.3+i*.2,.92+r*.35,.46,['#ffd36b','#ff5f86','#d9d9e0'][(i+r)%3],7);g.sign(sign('LIT','#e04a64'),0,.3,.4,.4);g.box(-.6,2.2,-.45,.6,2.32,.45,SNOWC);return g};
function fauna(w,tt){if(w.id!=='rostov')return;if(!CS&&!MG&&!dCur)OUR.forEach(o=>{const d=Math.hypot(o.x-p.x,o.y-p.y);if(d<330){const n=!st.our.includes(o.id);label(n?'♥':o.n,(o.ox??o.x)/U,(o.h||3.4)+Math.sin(tt*3)*(n?.12:0),(o.oy??o.y)/U-.4,n?'#ff7f9f':'#fff3cf',n?10:6)}});if(!w.fauna){funInit();if(!FUN)return;w.fauna={cats:FUN.cats.map(c=>{const o=catG(...CATC[c.c]).mesh(w.S);o.position.set(c.x/U,0,c.y/U);o.rotation.y=c.id*1.3;return o}),lit:FUN.lit.map(l=>{const o=litG().mesh(w.S);o.position.set(l.x/U,0,l.y/U-.5);return o}),dogs:FUN.dogs.map(()=>dogG().mesh(w.S))};atlasDone()}
  FUN.cats.forEach((c,i)=>{const o=w.fauna.cats[i],d=Math.hypot(c.x-p.x,c.y-p.y);o.position.y=Math.max(0,Math.sin(tt*5+i))*.04;if(d<160)o.rotation.y=Math.atan2(p.x-c.x,p.y-c.y);if(!CS&&!st.cats.includes(c.id)&&d<420&&(tt*1.3+c.id)%3<.6)label('мяу',c.x/U,1.15,c.y/U)});
  FUN.dogs.forEach((d,i)=>{const o=w.fauna.dogs[i];o.position.set(d.x/U,Math.abs(Math.sin(tt*9))*.07,d.y/U);o.rotation.y=d.dir>0?Math.PI/2:-Math.PI/2;if(d.bark>4.5&&!CS)label('ГАВ!',d.x/U,1.4,d.y/U)})}
/* ---- проекция 3D -> экран игры ---- */
function proj(x,y,z){v3.set(x,y,z).project(camera);const X=(v3.x+1)/2*innerWidth,Y=(1-v3.y)/2*innerHeight;return{x:(X-offX)/scale,y:(Y-offY)/scale,X,Y,ok:v3.z<1}}
function label(s,x,y,z,col='#fff',sz=6){const q=proj(x,y,z);if(q.ok)txt(b,s,q.x,q.y,col,sz)}
/* ---- покупка в руке ---- */
const HG={};const holdMesh=k=>HG[k]??=(()=>{const g=new GB();if(k==='lit'||k==='lit2'){g.cyl(.1,.1,.34,0,-.17,0,'#b8203a',10);g.cyl(.102,.102,.1,0,-.06,0,'#ffd36b',10);g.cyl(.085,.085,.02,0,.17,0,'#d9d9e0',10)}else if(k==='cup'){g.cyl(.11,.14,.3,0,-.15,0,'#fff6ea',10);g.cyl(.135,.14,.1,0,-.05,0,'#d8487a',10);g.cyl(.15,.15,.04,0,.15,0,'#6a4630',10)}else if(k==='cake'){g.cyl(.12,.17,.18,0,-.12,0,'#c98a5a',10);g.ball(.17,0,.12,0,'#ffb3c6',{s:[1,.75,1]});g.ball(.07,0,.28,0,'#e03048')}else if(k==='note'){g.cb(.3,.22,.03,0,.05,0,'#fff8e8');g.cb(.07,.07,.02,0,.05,.02,'#ff5f86')}else if(k==='vata'){g.cyl(.025,.025,.6,0,-.25,0,'#f4ead8',5);g.ball(.28,0,.28,0,'#ffb3cc');g.ball(.19,.16,.16,.05,'#ffc8da');g.ball(.17,-.16,.2,0,'#ff9ab4')}else if(k==='bear'){const c='#b98a5a';g.ball(.2,0,0,0,c,{s:[1,1.15,.9]});g.ball(.17,0,.3,0,c);[-.12,.12].forEach(x=>{g.ball(.06,x,.43,0,c);g.ball(.07,x*1.5,.06,.06,c);g.ball(.08,x,-.18,.1,c);g.cb(.03,.04,.02,x*.5,.33,.16,'#1a1216')});g.ball(.08,0,.26,.13,'#f0d8b8');g.cb(.2,.06,.14,0,.15,.08,'#d8394a')}else if(k==='mand'){g.ball(.15,0,.05,0,'#f58a2a');g.cb(.07,.04,.05,0,.2,0,'#4f9e58')}else{const n=k==='rose'?1:13;for(let i=0;i<n;i++)g.ball(n>1?.12:.1,Math.cos(i*2.4)*.055*Math.sqrt(i)*1.4,.36-i*.008,Math.sin(i*2.4)*.055*Math.sqrt(i)*1.4,n>1?['#ff8fb0','#ffffff','#ff5f86'][i%3]:'#e03048',{seg:7,seg2:5});n>1?g.geo(new T.ConeGeometry(.24,.5,9),0,.06,0,'#fff0dc',{r:[Math.PI,0,0]}):g.cyl(.02,.02,.5,0,-.18,0,'#3f8a4a',5)}const m=g.mesh(null);m.position.set(0,-.5,.2);m.rotation.x=1.15;return m})();
let held=null;function holdTick(){const k=!CS&&!MG&&!pose&&!CAFE?HOLD:null;if(k!==held){if(held)holdMesh(held).removeFromParent();held=k;if(k)(k==='lit2'?him:her).A[1].add(holdMesh(k))}if(k){const o=k==='lit2'?him:her;o.arm=[0,-1.15]}}
/* ---- общий кадр ---- */
let last=performance.now(),lw=0,lh=0,lp=0,pr=touch?1.5:2;
/* если телефон не успевает, картинка сама становится чуть легче: сначала чёткость, потом свечение */
let ta=0,tn=0,tl=0,tm=0;const TL=()=>[[touch?1.5:2,1],[1.25,1],[1.25,0],[1,0]];function tune(dt){if(document.hidden||tl<0||dt<=0)return;ta+=dt;if(++tn<150)return;const m=ta/tn,L=TL(),set=i=>{pr=L[i][0];Q.on=Q.can&&!!L[i][1]};ta=tn=0;
  /* стало легче, а быстрее не стало — значит, дело не в картинке (например, режим экономии батареи): возвращаем красоту */if(tm&&m>tm*.93){set(tl-1);tl=-1;return}
  if(m>.0205&&tl<3){tm=m;set(++tl)}else tm=0}
function beginFrame(){const n=performance.now(),dt=Math.min(.05,(n-last)/1000);last=n;const w=innerWidth,h=innerHeight;tune(dt);if(w!==lw||h!==lh||pr!==lp){lw=w;lh=h;lp=pr;gl.setPixelRatio(Math.min(devicePixelRatio||1,pr));gl.setSize(w,h,false)}b.clearRect(0,0,VW,VH);return dt}
function lens(fov,wide=1.28){const a=innerWidth/innerHeight;camera.aspect=a;camera.fov=a<1?fov*wide:fov;camera.updateProjectionMatrix()}
const idle=o=>o.dir==='up'?Math.PI:o.dir==='side'?(o.fl?-Math.PI/2:Math.PI/2):0;
function enter(S){if(her.g.parent!==S){S.add(her.g,him.g);her.lx=him.lx=null}her.arm=him.arm=null;her.shut=him.shut=0}
function actors(S,dt){enter(S);holdTick();her.set(p.x/U,p.y/U,idle(p),dt);him.set(bot.x/U,bot.y/U,idle(bot),dt);const w=WORLDS[M.id],q=w&&w.seat&&w.seat();if(q){her.sit=him.sit=1;her.lx=him.lx=null;her.set(q[0]+.4,q[1],-.25,dt,.1);him.set(q[0]-.4,q[1],.25,dt,.1);her.lx=him.lx=null}}
const tgt=new T.Vector3();let mode='',zoom=0;
function getWorld(id){if(!WORLDS[id]){const w=mk[id](MAPS[id]);WORLDS[id]=w;extras(w);atlasDone()}return WORLDS[id]}
function drawWorld(o={}){const dt=beginFrame(),w=getWorld(M.id),S=w.S,tt=now();
  if(o.pose){enter(S);o.pose(dt)}else actors(S,dt);
  const cut=!!CS,cx=o.at?o.at[0]:cut?(cam.x+VW/2)/U:p.x/U,cz=o.at?o.at[1]:cut?(cam.y+VH/2+20)/U:p.y/U,key=M.id+(o.key||'');
  const zn=!cut&&!o.at&&!o.dist&&w.zone?w.zone(p.x/U,p.y/U):0;w.zn=(w.zn||0)+(zn-(w.zn||0))*Math.min(1,dt*1.3);const big=w.id==='rostov'&&!cut&&!o.dist,tp=!cut&&!o.at&&!o.dist&&scene==='world',want0=o.dist||(tp?(6.1+w.zn*5)*(window.CAMZ||1):(cut?9.6:big?16.4+w.zn*7:13.2)+(por()?1.8:0));const pit=o.pit||(tp?.2+(window.CAMZ||1)*.05-w.zn*.05:cut?.3:big?.29-w.zn*.13:w.pit||.42);const vw=w.view&&!o.at?w.view():0;w.yw=(w.yw||0)+(vw*2.45-(w.yw||0))*Math.min(1,dt*1.6);if(vw){CAMY=Math.atan2(Math.sin(CAMY),Math.cos(CAMY))*(1-Math.min(1,dt*2));CAMP*=1-Math.min(1,dt*2)}const free=!cut&&!o.at&&scene==='world';const pt=pit+(free?window.CAMP||0:0);let pc=pt;const yaw=(o.yaw||0)+w.yw+(free?window.CAMY||0:0);
  const want=want0+(5.6-want0)*Math.min(1,w.yw/2.45);v3.set(cx,o.ty??(tp?1.42+w.zn*1.8:cut?1.5:big?2.9+w.zn*2.4:1.9),tp?cz:cz-.7);const jump=tgt.distanceTo(v3)>8||mode!==key;mode=key;if(jump){tgt.copy(v3);zoom=want}else{tgt.lerp(v3,Math.min(1,dt*9));zoom+=(want-zoom)*Math.min(1,dt*3)}
  camera.near=tp?.8:.1;lens(tp?50:42);let zz=zoom;if(tp&&w.F.block){const ux=Math.sin(yaw),uz=Math.cos(yaw),hit=w.F.block(tgt.x,tgt.z,ux,uz,zoom*Math.cos(pt),tgt.y+Math.sin(pt)*zoom*.5);w.cz=Math.min(w.cz??99,hit);w.cz+=(hit-w.cz)*Math.min(1,dt*(hit>w.cz?2:14));/* тесно — поднимаемся повыше, чтобы не упираться в затылок */const full=zoom*Math.cos(pt),free1=Math.max(1.8,Math.min(full,w.cz-.3));pc=pt+(1-free1/full)*.75;zz=Math.min(zoom,free1/Math.cos(pc))}/* камера не уходит под землю: у самой земли она просто поднимает взгляд к небу */let up=0;if(free){const lo=Math.asin(Math.max(-1,Math.min(1,(.45-tgt.y)/zz)));if(pc<lo){up=lo-pc;pc=lo}}camera.position.set(tgt.x+Math.sin(yaw)*Math.cos(pc)*zz,tgt.y+Math.sin(pc)*zz,tgt.z+Math.cos(yaw)*Math.cos(pc)*zz);camera.lookAt(tgt);if(up)camera.rotateX(up);camera.updateMatrixWorld();
  w.F.tick(cx,cz,dt,jump,camera.position.x,camera.position.z,!tp);w.L.tick(cx,cz);aimSun(S,cx,cz-2);if(MG&&w.cars)w.cars.forEach(q=>q.visible=false);if(w.nosnow)w.snow.m.visible=false;else w.snow.tick(dt,cx,cz);
  if(w.cars&&!MG)M.cars.forEach((c,i)=>{const q=w.cars[i];q.position.set(c.x/U,0,c.h?(c.y-7)/U:(c.y-14)/U);q.visible=Math.abs(q.position.x-cx)<36&&Math.abs(q.position.z-cz)<36});
  fauna(w,tt);if(w.tick)w.tick(dt,tt,cx,cz);
  w.trail.begin();trail.forEach(h=>w.trail.put(h.x/U,.95+Math.sin(tt*3+h.ph)*.12,h.y/U,1,tt*1.8+h.ph));w.trail.end();
  w.fx.begin();for(let i=wparts.length-1;i>=0;i--){const q=wparts[i];if(q.gy==null)q.gy=p.y;q.x+=q.vx*dt*60;q.y+=q.vy*dt*60;q.life-=dt;if(q.life<=0){wparts.splice(i,1);continue}w.fx.put(q.x/U,1+(q.gy-q.y)/U*1.3,(q.gy+6)/U,.5*Math.min(1,q.life),tt*3+i)}if(o.fx)o.fx(w.fx,tt);w.fx.end();
  const s=curStep(),need=s&&s.fetch&&M.id==='rostov'&&!cut?s.fetch.filter(f=>!st.cf.includes(f[0])):[];for(const k in w.items)w.items[k].visible=false;
  need.forEach(f=>{const sp=spot(f[2]),o2=w.items[f[0]]||(w.items[f[0]]=itemSprite(f[0],S));o2.visible=true;o2.position.set((sp.x+f[3][0])/U,1.1+Math.sin(tt*3)*.12,(sp.y+f[3][1])/U)});
  const tg=!cut&&!MG&&!dCur&&!pose&&scene==='world'?target():null;w.arrow.visible=w.ring.visible=!!tg;if(tg){w.arrow.position.set(tg.x/U,3+Math.sin(tt*5)*.2,tg.y/U);w.arrow.rotation.y=tt*2;w.arrow.visible=Math.hypot(tg.x-p.x,tg.y-p.y)>30;w.ring.position.set(tg.x/U,.06,tg.y/U+.2);const k=1+Math.sin(tt*4)*.1;w.ring.scale.set(k,k,k)}
  /* на прогулке герои чуть меньше — город вокруг просторнее; в сценах обычный рост */if(tp){her.g.scale.setScalar(.78);him.g.scale.setScalar(.82)}
  gl.render(S,camera);if(tp){her.g.scale.setScalar(.95);him.g.scale.setScalar(1)}return w}
function itemSprite(id,S){const t=new T.CanvasTexture(ICON[id]);t.colorSpace=T.SRGBColorSpace;t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;const m=new T.Sprite(new T.SpriteMaterial({map:t}));m.scale.setScalar(1.1);if(S)S.add(m);return m}
/* ---- подмена рисования ---- */
W.renderWorld=()=>{if(scene==='title')drawWorld({key:'title',dist:por()?11:9.6,yaw:Math.sin(now()*.12)*.5,pit:.3});else drawWorld()};
const _present=present;W.present=f=>{sx.clearRect(0,0,cv.width,cv.height);_present(f)};
W.arrow=()=>{if(CAFE||dCur||pose||scene!=='world')return;const tg=target();if(!tg)return;const q=proj(tg.x/U,1,tg.y/U),pad=22;if(q.ok&&q.x>pad&&q.x<VW-pad&&q.y>pad&&q.y<VH-pad)return;
  const ang=Math.atan2(tg.y-p.y,tg.x-p.x),me=proj(p.x/U,1,p.y/U),bo=Math.sin(t*6)*3,c0=Math.cos(ang)||1e-6,s0=Math.sin(ang)||1e-6,k=Math.min((c0>0?VW-pad-me.x:me.x-pad)/Math.abs(c0),(s0>0?VH-pad-24-me.y:me.y-pad-30)/Math.abs(s0));
  b.save();b.translate(Math.round(me.x+c0*(k+bo)),Math.round(me.y+s0*(k+bo)));b.rotate(ang);[['#3a2230',1.5],['#ffd36b',1]].forEach(([c,s])=>{b.fillStyle=c;b.beginPath();b.moveTo(8*s,0);b.lineTo(-6*s,-6*s);b.lineTo(-2*s,0);b.lineTo(-6*s,6*s);b.closePath();b.fill()});b.restore()};
const _render=render;W.render=()=>{_render();if(!CS&&!MG&&!mapOpen&&bubT>0){const q=proj(him.g.position.x,2.1,him.g.position.z);/* облачко не залезает на мини-карту и плашку */const y=Math.max(118,q.Y),mr=y<200?document.getElementById('mm').getBoundingClientRect().right:0;bubble.style.left=Math.max(mr+130,Math.min(innerWidth-130,q.X))+'px';bubble.style.top=y+'px'}};
flakes.length=0;
const api={mk,por,now,proj,label,beginFrame,lens,idle,enter,actors,holdTick,drawWorld,getWorld,itemSprite,W};
[places,scenes,kex,rides].forEach(m=>m.install(api));
document.body.classList.add('d3');W.D3={T,Q,gl,camera,WORLDS,her,him,atlasUse,...api};
