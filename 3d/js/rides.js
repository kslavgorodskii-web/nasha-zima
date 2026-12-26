// Развлечения в парках: колесо, каток, альпаки. Правила — в index.html, здесь только картинка
import {T,U,GB,glow,SNOWC,her,him,atlasDone} from './core.js';
export function install(a){const{W,por,drawWorld,getWorld,label,proj}=a,old=W.miniRender;
  const reset=()=>{her.sit=him.sit=0;her.fake=him.fake=null;her.arm=him.arm=null;her.g.visible=him.g.visible=true;[her,him].forEach(q=>{q.h.rotation.set(0,0,0);q.b.rotation.set(0,0,0)})};
  /* ---- колесо: открытая кабинка на двоих, едет вместо одной из обычных ---- */
  let GN=null;const gondola=S=>{const g=new GB(),r='#eef2f9',w='#3f6ea8';g.box(-1.35,-1.5,-.75,1.35,-1.36,.75,r);g.box(-1.35,-1.36,-.75,1.35,.1,-.63,r);g.box(-1.35,-1.36,.63,1.35,-.95,.75,r);[-1.35,1.23].forEach(x=>g.box(x,-1.36,-.75,x+.12,-.75,.75,r));g.box(-1.4,-.95,.6,1.4,-.86,.78,w);g.box(-1.2,-1.36,-.6,1.2,-.82,-.1,'#8a5a3c');
      [[-1.32,-.7],[1.24,-.7],[-1.32,.62],[1.24,.62]].forEach(([x,z])=>g.box(x,-.9,z,x+.08,1.5,z+.08,w));g.box(-1.5,1.5,-.9,1.5,1.62,.9,r);g.box(-1.4,1.62,-.8,1.4,1.72,.8,SNOWC);for(let i=0;i<9;i++)g.ball(.07,-1.4+i*.35,1.46,.88,'#fff',{a:glow(i%2?'#ffd98a':'#ff9ab4'),seg:6,seg2:4});g.box(-.08,-.08,-2.6,.08,.08,-.7,w);const m=g.mesh(S);const l=new T.PointLight('#ffd9a0',3.4,6,1.5);l.position.set(0,1.1,1.6);m.add(l);atlasDone();return m};
  function wheel(m){const w=getWorld('rostov'),q=w.wheel,an=-Math.PI/2-m.k*Math.PI*2;if(!GN)GN=gondola(w.S);GN.visible=true;q.ride=an;const pw=w.L.pw,ll=w.L.l[w.L.l.length-1];w.L.pw=4;/* свет в кабинке вместо дальнего фонаря: огней в сцене столько же */ll.visible=false;const x=q.cx+Math.cos(an)*q.RW,y=q.HY+Math.sin(an)*q.RW,z=q.wz+2.7,sw=Math.sin(m.t*1.3)*.03;GN.position.set(x,y,z);GN.rotation.z=sw;const kiss=m.kiss>0;
    const hi=(1-Math.cos(m.k*Math.PI*2))/2;
    drawWorld({key:'wheel',at:[x,z+.7],ty:y+.3,dist:(por()?10.5:8)+hi*1.5,pit:.07+hi*.1,yaw:Math.sin(m.t*.14)*.42,pose:dt=>{[[her,-.5,kiss?1.25:.18],[him,.5,kiss?-1.25:-.18]].forEach(([o,dx,f])=>{o.sit=1;o.fake=0;o.set(x+dx*(kiss?.82:1),z-.3,f,dt,y-1.42)})},
      fx:(F,tt)=>{if(kiss)for(let i=0;i<14;i++){const k=(tt*.45+i/14)%1;F.put(x+Math.sin(i*2.4+tt)*1.5,y+.2+k*3,z+.7+Math.cos(i*2.4)*.5,.65*(1-k),tt*2+i)}}});q.ride=null;GN.visible=false;ll.visible=true,w.L.pw=pw}
  /* ---- каток ---- */
  function skate(m){const w=getWorld('rostov'),r=w.parts.rink,s=m.s,q=m.q,hit=m.stun>0;
    drawWorld({key:'skate',at:[r.x+s.x*(por()?.75:.35),r.z-1.6],ty:.9,dist:por()?14:11.5,pit:.6,pose:dt=>{[[her,s,s.h],[him,q,q.h]].forEach(([o,c,h],i)=>{o.fake=hit?0:Math.min(2.4,Math.hypot(s.vx,s.vz)*.6);o.arm=hit?[-2.4,-2.4]:i?[0,-1.1]:[-1.1,0];o.set(r.x+c.x,r.z+c.z,h,dt,.07);if(hit)o.b.rotation.z=Math.sin(m.t*22+i)*.16})},
      fx:(F,tt)=>{m.hs.forEach((h,i)=>F.put(r.x+h.x,.75+Math.sin(tt*4+i)*.12,r.z+h.z,1.15,tt*2+i));m.fx.forEach(f=>{const k=f.t;for(let i=0;i<5;i++)F.put(r.x+f.x+Math.cos(i*1.26)*k,.8+k*1.6,r.z+f.z+Math.sin(i*1.26)*k,.45*(1-k),tt*4)})}});
    if(m.mt>0)label(m.msg,r.x+s.x,2.9,r.z+s.z,'#fff',7)}
  /* ---- альпаки ---- */
  function alp(m){const w=getWorld('rostov'),r=w.parts.alp,hx=l=>r.x+(l-1)*2.1;
    drawWorld({key:'alp',at:[r.x,r.z+.9],ty:1.5,dist:por()?14:9.6,pit:.3,pose:dt=>{const x=hx(m.sel);m.px+=(x-m.px)*Math.min(1,dt*9);her.set(m.px+1,r.z+1.75,Math.PI+.45,dt);him.set(m.px-1,r.z+1.8,Math.PI-.45,dt);if(m.feed>0){her.arm=[-1.5,-1.5]}if(m.spit>0){him.h.rotation.set(-.3,0,Math.sin(m.t*26)*.15);him.arm=[-2.3,-2.3]}},
      fx:(F,tt)=>{for(let l=0;l<3;l++)if(m.hop[l]>0)for(let i=0;i<5;i++)F.put(hx(l)+Math.cos(i*1.26)*.7,2.6+(1-m.hop[l]/.8)*1.3,r.z+.7+Math.sin(i*1.26)*.3,.55*m.hop[l]/.8+.1,tt*3)}});
    if(m.want>=0&&!m.fin){const q=proj(hx(m.want),3.3+Math.sin(m.t*9)*.08,r.z+.5),x=Math.round(q.x),y=Math.round(q.y);px(b,x-25,y-10,50,18,'#3a2230');px(b,x-23,y-8,46,14,'#fff');px(b,x-3,y+8,6,4,'#fff');b.font='9px "Press Start 2P"';b.fillStyle='#d8394a';b.fillText('НЯМ!',x,y+4)};if(m.spit>0)label('ТЬФУ!',m.px-1,2.7,r.z+2.2,'#bfe8a0',8)}
  /* ---- карусель ---- */
  function merry(m){const w=getWorld('rostov'),c=w.parts.merry;drawWorld({key:'merry',at:[c.x,c.z+.6],ty:2.7,dist:por()?17:12,pit:.24,yaw:Math.sin(m.t*.2)*.3,pose:dt=>{[[her,0],[him,1]].forEach(([o,i])=>{const a=m.a+i*Math.PI/4,y=.55+Math.sin(m.a*4+i*1.57)*.22;o.sit=1;o.fake=0;o.arm=m.wave>0?[-2.7,-2.7]:[-1.1,-1.1];o.set(c.x+Math.sin(a)*2.32,c.z+Math.cos(a)*2.32,a+Math.PI/2,dt,y*.8+.66)})},
      fx:(F,tt)=>m.fx.forEach((f,i)=>F.put(c.x+Math.sin(m.a+f.o)*3,3+f.t*3,c.z+Math.cos(m.a+f.o)*3,.8*(1-f.t),tt*3+i))})}
  /* ---- горка ---- */
  function slide(m){const w=getWorld('rostov'),c=w.parts.slide,[x,y,sit]=slAt(m.q);drawWorld({key:'slide',at:[c.x+x*.8,c.z+.8],ty:1.6+y*.45,dist:por()?15:11,pit:.2,yaw:.12,pose:dt=>{const run=m.q>3.4&&m.q<5.4;[[her,.45],[him,-.4]].forEach(([o,d],i)=>{const X=x+d,h=sit?(X>-3?slY(X):4):m.q<2.6?Math.max(0,Math.min(4,(X+7.3)/3.1*4)):4;o.sit=sit;o.fake=sit?0:2;o.arm=run?(i?[-1.4,-1.4]:[-2.8,-2.8]):null;o.set(c.x+X,c.z,Math.PI/2,dt,h-(sit?.42:0))})},
      fx:(F,tt)=>m.fx.forEach(f=>{for(let i=0;i<10;i++)F.put(c.x+x+Math.cos(i*.63)*f.t*2,1+f.t*2+i%3*.4,c.z+.6+Math.sin(i*.63)*f.t,.6*(1-f.t),tt*3+i)})})}
  /* ---- тир ---- */
  function tir(m){const w=getWorld('rostov'),c=w.parts.tir;drawWorld({key:'tir',at:[c.x,c.z-.6],ty:por()?1.6:1.95,dist:por()?13:8.8,pit:.13,pose:dt=>{[[her,-2.2],[him,2.2]].forEach(([o,d])=>{o.arm=[-1.5,-1.5];o.set(c.x+d*(por()?.9:1.15),c.z+1.5,Math.PI-d*.1,dt)})}});
    m.tg.forEach(q=>{const s=proj(c.x+q.x,(q.r?1.4:2.35)+.35,c.z+(q.r?-1.4:-1.9));q.sx=s.X;q.sy=s.Y})}
  W.miniRender=()=>{const m=MG,f={wheel,skate,alp,merry,slide,tir}[m.type];if(!f){old();return}b.textAlign='center';reset();f(m);reset();rideHud(m)}}
