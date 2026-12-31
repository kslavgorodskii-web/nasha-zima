// Поездка на такси: пара секунд снаружи, дальше — глазами Софы с заднего сиденья. Время, взгляд и реплики — в index.html
import {T,gl,camera,GB,glow,sign,SNOWC,MAT,GLOSS,her,him,person,stage,aimSun,atlasDone,canvasTex,glowTex,softTex,heartG,heartM,Snow,keepSeed} from './core.js';
import {carG,pineG,lampG,bareG,cells} from './city.js';
import {house} from './houses.js';
const LEN=96,Y0=.45;                     // длина улицы по кругу; высота, на которой сидят
export function install(a){const{W,enter,beginFrame,lens,now,por}=a;let X=null;
  /* машина едет в сторону −z и стоит на месте, а улица проезжает мимо */
  function build(){const S=stage({fog:'#3a3c78',near:24,far:46}),mv=[],put=(o,x,z,ry=0,k=1)=>{o.position.set(x,0,z);o.rotation.y=ry;S.add(o);mv.push({o,k});return o};
    /* дорога и тротуары */
    const rt=canvasTex(128,256,g=>{g.fillStyle='#464b6c';g.fillRect(0,0,128,256);for(let i=0;i<420;i++){g.fillStyle=['#4e5478','#40455f','#5a608a'][i%3];g.fillRect(i*53%128,i*97%256,2+i%3,1+i%4)}g.fillStyle='rgba(230,236,248,.5)';for(let i=0;i<90;i++)g.fillRect((i%2?0:112)+i*7%16,i*37%256,3+i%6,3)});rt.wrapS=rt.wrapT=T.RepeatWrapping;rt.repeat.set(1,12);
    const plane=(w,x,y,m)=>{const q=new T.Mesh(new T.PlaneGeometry(w,LEN),m);q.rotation.x=-Math.PI/2;q.position.set(x,y,0);q.receiveShadow=true;S.add(q);return q};plane(9,-1.9,.01,new T.MeshStandardMaterial({map:rt,roughness:.75}));
    const st=new GB();st.box(2.6,0,-48,14,.16,48,'#e4eaf7');st.box(-18,0,-48,-6.4,.16,48,'#e4eaf7');st.box(2.5,0,-48,2.7,.2,48,'#aab2ca');st.box(-6.5,0,-48,-6.3,.2,48,'#aab2ca');st.mesh(S);
    const dg=new GB();for(let i=0;i<24;i++)dg.box(-2.02,.02,-48+i*4,-1.86,.04,-46.2+i*4,'#f4f0e0');const dash=dg.mesh(S,{cast:0});
    /* дома с витринами по обе стороны */
    cells();const hs=[];keepSeed(()=>{for(let i=0;i<9;i++){const g=new GB();house(g,-3.6,3.6,-4,0,5.4+i*37%3*.7,{shop:i%4===3?undefined:i*5+1,st:i%6});hs.push(g.build())}});
    for(let i=0;i<12;i++)[1,-1].forEach(s=>{const m=new T.Mesh(hs[(i*2+(s>0?0:5))%9],MAT);m.castShadow=m.receiveShadow=true;put(m,s>0?6.4:-10.2,-48+i*8,-s*Math.PI/2)});
    const lg=lampG().build(),pg=pineG().build(),bg=bareG().build(),gm=new T.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.75}),sm=new T.MeshBasicMaterial({map:softTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.3}),sp=new T.PlaneGeometry(7,7);sp.rotateX(-Math.PI/2);const lamps=[];
    for(let i=0;i<8;i++)[3.2,-7].forEach((x,j)=>{const q=new T.Group(),m=new T.Mesh(lg,MAT);m.castShadow=true;const h=new T.Sprite(gm);h.position.y=3.35;h.scale.setScalar(3);const f=new T.Mesh(sp,sm);f.position.y=.19;q.add(m,h,f);put(q,x,-48+i*12+j*5);if(!j)lamps.push(q)});
    for(let i=0;i<8;i++)[4.1,-7.9].forEach((x,j)=>{const m=new T.Mesh((i+j)%2?pg:bg,MAT);m.castShadow=true;m.scale.setScalar((i+j)%2?.62:.95);put(m,x,-42+i*12+j*5)});
    /* гирлянды через улицу */
    const gg=new GB(),GC=['#ffd36b','#ff6f91','#7fd8ff','#9fe07a'];for(let i=0;i<23;i++){const k=i/22;gg.ball(.09,-10+k*16.2,4.7-Math.sin(k*Math.PI)*.8,0,'#fff',{a:glow(GC[i%4]),seg:5,seg2:4})}const gb=gg.build();for(let i=0;i<4;i++)put(new T.Mesh(gb,MAT),0,-40+i*24);
    /* прохожие и встречные */
    const walk=[['#3f6a9a','#2b2b33'],['#d8a23a','#5a3a28'],['#5a8a5a','#8a5a3c']].map(([coat,hair],i)=>{const n=person({npc:1,skin:'#eec6a4',hair,hair2:hair,coat,pants:'#2b2f3a',shoe:'#23242c',eye:'#4a3020'});n.g.scale.setScalar(.85);S.add(n.g);return{n,z:-40+i*31,d:i%2?1:-1}});
    const cars=['#d8394a','#4a7fc0'].map((c,i)=>{const m=new T.Mesh(carG(c).build(),GLOSS);m.castShadow=true;m.scale.setScalar(1.35);m.rotation.y=-Math.PI/2;m.position.set(-4.3,0,-44+i*44);S.add(m);return m});
    /* такси снаружи */
    const og=carG('#ffc629');for(let i=0;i<11;i++)[.77,-.77].forEach(z=>[0,1].forEach(j=>{if((i+j)%2)og.cb(.17,.07,.03,-.9+i*.17,.68+j*.07,z,'#1b1e28')}));const T0=sign('ТАКСИ','#ffb81f','#2a1c10');og.box(-.55,1.65,-.13,.15,1.87,.13,'#fff',{f:T0,b:T0,s:glow('#ffb81f')});og.box(-.6,1.61,-.18,.2,1.66,.18,'#1b1e28');const out=new T.Group(),om=og.mesh(out,{mat:GLOSS});om.rotation.y=Math.PI/2;om.scale.setScalar(1.35);
    const bm=new T.Mesh(new T.PlaneGeometry(5,8),new T.MeshBasicMaterial({map:softTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.6}));bm.rotation.x=-Math.PI/2;bm.position.set(0,.05,-5.6);out.add(bm);S.add(out);
    /* салон */
    const inn=new T.Group(),g=new GB(),yl='#ffc629',dk='#33283a',sk='#8a4a5e',sl='#a45e72',tr='#e8d2b0';S.add(inn);
    g.box(-1.5,.3,-3.1,1.5,.45,1.35,'#2a2230');
    [-1,1].forEach(s=>{const b=(x0,y0,z0,x1,y1,z1,c)=>g.box(Math.min(s*x0,s*x1),y0,z0,Math.max(s*x0,s*x1),y1,z1,c);b(1.5,.3,-3.1,1.6,1.42,1.35,yl);b(1.4,.45,-3.1,1.5,1.4,1.35,'#5c4356');b(1.38,1.38,-3.1,1.61,1.47,1.35,dk);
      b(1.28,1.0,-.75,1.4,1.12,.2,sl);b(1.35,1.2,-.7,1.4,1.28,-.4,'#d8d2c8');b(1.28,1.0,-2.5,1.4,1.12,-1.7,sl);/* стойки */b(1.4,1.42,-1.22,1.58,2.85,-1.0,dk);b(1.38,1.42,.72,1.58,2.85,1.35,dk);b(1.36,2.68,-2.3,1.58,2.86,1.35,dk);
      g.geo(new T.BoxGeometry(.13,1.5,.13),s*1.47,2.12,-2.72,dk,{r:[.58,0,0]});
      /* гирлянда под потолком */for(let i=0;i<13;i++)g.ball(.032,s*1.34,2.64-Math.abs(Math.sin(i*Math.PI/3))*.07,-2.1+i*.22,'#fff',{a:glow(GC[(i+(s>0?2:0))%4]),seg:5,seg2:4})});
    g.box(-1.58,2.8,-2.35,1.58,2.92,1.35,'#d9c9b4',{t:yl});g.box(-.22,2.76,-.75,.22,2.8,-.5,'#fff',{a:glow('#ffe2ac')});
    /* задний диван, полка */
    g.rb(2.74,.5,1.05,0,.75,-.02,sk,.12);g.rb(2.74,1.05,.3,0,1.45,.56,sk,.12);[-.72,.72].forEach(x=>{g.rb(1.05,.8,.1,x,1.42,.4,sl,.05);g.rb(1,.06,.8,x,1.0,-.05,sl,.03)});g.box(-1.5,.45,.7,1.5,1.6,1.35,dk);g.box(-1.5,1.42,1.28,1.5,1.72,1.4,yl);
    /* передние сиденья: пассажирское пониже, чтобы видеть дорогу */
    [[-.72,2.02],[.72,1.55]].forEach(([x,h])=>{g.rb(1.06,.45,1,x,.72,-1.95,sk,.12);g.rb(1.02,h-.8,.24,x,(h+.8)/2,-1.42,sk,.1);g.rb(.8,h-1.15,.05,x,(h+.85)/2,-1.29,sl,.02);g.rb(.5,.24,.16,x,h+.2,-1.42,sk,.07);[-.13,.13].forEach(d=>g.cyl(.02,.02,.14,x+d,h-.02,-1.42,'#c4cad8',6))});
    /* торпеда, капот, рамка стекла */
    g.rb(2.9,.72,.75,0,1.18,-2.85,dk,.12);g.rb(2.8,.08,.6,0,1.56,-2.86,'#453850',.04);g.box(-1.5,1.42,-3.2,1.5,1.52,-3.05,dk);g.rb(2.8,.35,2,0,1.2,-4.1,yl,.15);g.rb(2,.06,1.3,0,1.4,-4.2,SNOWC,.03);g.box(-1.5,2.72,-2.42,1.5,2.88,-2.28,dk);
    g.rb(.72,.36,.12,0,1.7,-2.55,'#1a1620',.05);g.cb(.62,.2,.05,0,2.5,-2.22,'#1a1620');g.cb(.56,.15,.02,0,2.5,-2.19,'#fff',{a:glow('#4a5590')});g.cb(.03,.2,.03,0,2.66,-2.24,'#1a1620');
    g.geo(new T.TorusGeometry(.33,.035,8,22),-.72,1.68,-2.4,'#17141d',{r:[-.45,0,0],flat:0});g.cb(.62,.05,.04,-.72,1.68,-2.4,'#17141d');g.ball(.08,-.72,1.68,-2.39,'#ffc629');
    g.mesh(inn);const tree=new T.Mesh(pg,MAT);tree.scale.setScalar(.1);tree.position.set(.95,1.6,-2.78);inn.add(tree);
    /* счётчик: сколько осталось */
    const mt=canvasTex(128,56,()=>{}),mp=new T.Mesh(new T.PlaneGeometry(.64,.28),new T.MeshBasicMaterial({map:mt,toneMapped:false}));mp.position.set(0,1.71,-2.485);inn.add(mp);
    /* сердечко на зеркале */
    const pend=new T.Group(),hm=new T.Mesh(heartG,heartM);hm.scale.setScalar(.24);hm.position.y=-.32;const sr=new T.Mesh(new T.BoxGeometry(.012,.26,.012),new T.MeshBasicMaterial({color:'#ffd9e4'}));sr.position.y=-.13;pend.add(hm,sr);pend.position.set(0,2.4,-2.18);inn.add(pend);
    /* стёкла: морозные уголки */
    const fr=canvasTex(256,128,g=>{/* мягкая наледь по краю, гуще в углах, и редкие искорки */[[0,0],[256,0],[0,128],[256,128]].forEach(([x,y])=>{const r=y?52:34,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(236,244,255,.6)');q.addColorStop(.5,'rgba(230,240,255,.22)');q.addColorStop(1,'rgba(230,240,255,0)');g.fillStyle=q;g.fillRect(0,0,256,128)});{const q=g.createLinearGradient(0,128,0,108);q.addColorStop(0,'rgba(236,244,255,.5)');q.addColorStop(1,'rgba(236,244,255,0)');g.fillStyle=q;g.fillRect(0,100,256,28)}for(let i=0;i<150;i++){const x=(i*73.13)%256,y=(i*41.77+i*i*.013)%128,d=Math.min(x,256-x,y,128-y);if(d>16)continue;g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.arc(x,y,.5+i%3*.3,0,7);g.fill()}g.fillStyle='rgba(190,215,255,.05)';g.fillRect(0,0,256,128)},false),fm=new T.MeshBasicMaterial({map:fr,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false});
    const gls=(w,h,x,y,z,ry,rx=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),fm);q.rotation.set(rx,ry,0,'YXZ');q.position.set(x,y,z);q.renderOrder=5;inn.add(q)};[-1,1].forEach(s=>{gls(1.72,1.25,s*1.52,2.07,-.14,-s*Math.PI/2);gls(1.35,1.25,s*1.52,2.07,-1.85,-s*Math.PI/2)});gls(2.8,1.45,0,2.12,-2.74,0,.58);gls(2.76,1.1,0,2.25,1.34,Math.PI);
    const drv=person({npc:1,skin:'#e4b48e',hair:'#4a4250',hair2:'#4a4250',coat:'#3a5a48',pants:'#2b2f3a',shoe:'#23242c',eye:'#3a2a20'});inn.add(drv.g);
    const L1=new T.PointLight('#ffcf9a',3.2,5,1.4);L1.position.set(0,2.55,-.75);S.add(L1);const L2=new T.PointLight('#ffb866',12,9,1.5);S.add(L2);
    const sn=new Snow(S,1100);X={S,mv,rt,dash,lamps,walk,cars,out,inn,drv,mt,mk:'',pend,L1,L2,sn};atlasDone()}
  function meter(s){if(X.mk===s)return;X.mk=s;const c=X.mt.image,g=c.getContext('2d');g.fillStyle='#120d18';g.fillRect(0,0,128,56);g.fillStyle='#ffb648';g.textAlign='center';g.font='9px "Press Start 2P"';g.fillText('ОСТАЛОСЬ',64,18);g.font='17px "Press Start 2P"';g.fillStyle='#ffe08a';g.fillText(s,64,45);X.mt.needsUpdate=true}
  function draw(m){const dt=beginFrame(),tt=now();if(!X)build();const{S,sn}=X,ins=m.t>=m.IN;enter(S);
    const go=m.v*dt;X.mv.forEach(({o})=>{o.position.z+=go;if(o.position.z>48)o.position.z-=LEN});X.rt.offset.y=(X.rt.offset.y+go/8)%1;X.dash.position.z=(X.dash.position.z+go)%4;
    X.walk.forEach(q=>{q.z+=go+q.d*1.3*dt;if(q.z>30)q.z-=70;q.n.fake=1.4;q.n.set(3.75,q.z,q.d>0?0:Math.PI,dt,.16)});X.cars.forEach((c,i)=>{c.visible=ins;c.position.z+=go+8*dt;if(c.position.z>44)c.position.z-=88});
    X.out.visible=!ins;X.inn.visible=ins;her.g.visible=him.g.visible=ins;X.L1.intensity=ins?3.2:0;
    let n=X.lamps[0];X.lamps.forEach(q=>{if(Math.abs(q.position.z)<Math.abs(n.position.z))n=q});X.L2.position.set(2.7,3.2,n.position.z);X.L2.intensity=16*Math.max(0,1-Math.abs(n.position.z)/6);
    /* снег летит навстречу, но не в салон */{const A=sn.a;for(let i=0;i<A.length;i+=3){A[i+2]+=go*.8;if(ins&&Math.abs(A[i])<1.75&&A[i+1]<3.1&&A[i+2]>-3.4&&A[i+2]<1.6)A[i]+=22}}sn.tick(dt,0,-4);aimSun(S,0,-3);
    const bob=Math.sin(tt*11)*.006*Math.min(1,m.v/6)+Math.sin(tt*3.1)*.012*Math.min(1,m.v/6);
    if(!ins){const k=m.t/m.IN,e=k*k*(3-2*k);X.out.position.y=bob*1.5;lens(40,1.35);camera.position.set(-4.7+e*.8,1.25+e*.9,-7.2+e*11);camera.lookAt(0,1,-.4);if(por())camera.position.multiplyScalar(1.12)}
    else{const lk=m.y>.45,sit=(o,x,z,arm)=>{o.sit=1;o.fake=0;o.arm=arm;o.lx=null;o.face=Math.PI;o.set(x,z,Math.PI,dt,Y0+bob*.5)};her.g.scale.setScalar(.95);him.g.scale.setScalar(1);X.drv.g.scale.setScalar(1);
      sit(her,.86,.05,[-.75,-.75]);sit(him,-.84,-.08,[-.7,-.7]);sit(X.drv,-.72,-1.95,[-1.25+Math.sin(tt*1.3)*.05,-1.25-Math.sin(tt*1.3)*.05]);
      /* он смотрит на неё, когда она смотрит на него; иначе — на дорогу и в окно */const w=lk?-1.12:-.28+Math.sin(tt*.6)*.4;X.hy=(X.hy||0)+(w-(X.hy||0))*Math.min(1,dt*4);him.h.rotation.set(lk?.06:0,X.hy,lk?.1:0);X.drv.h.rotation.set(0,Math.sin(tt*.7)*.18,0);
      X.pend.rotation.set(Math.sin(tt*2.6)*.1,0,Math.sin(tt*2.1)*.16);meter(m.left+' м');
      /* её глаза: голову не рисуем, руки и колени видно */her.h.visible=false;const ey=Y0+(her.h.position.y+.3)*.95+bob;lens(por()?72:60,1);camera.near=.06;camera.updateProjectionMatrix();const cp=Math.cos(m.p);camera.position.set(.86-Math.sin(m.y)*.1,ey,.04-Math.cos(m.y)*.12);camera.lookAt(camera.position.x-Math.sin(m.y)*cp,ey+Math.sin(m.p),camera.position.z-Math.cos(m.y)*cp)}
    camera.updateMatrixWorld();gl.render(S,camera);her.h.visible=true;her.h.rotation.set(0,0,0);him.h.rotation.set(0,0,0);her.sit=him.sit=0;her.fake=him.fake=her.arm=him.arm=null;her.g.visible=him.g.visible=true;her.lx=him.lx=null;camera.near=.1;
    if(m.dark>0){W.b2.fillStyle=`rgba(8,6,16,${Math.min(1,m.dark)})`;W.b2.fillRect(0,0,VW,VH)}}
  W.b2=b;const old=W.miniRender;W.miniRender=()=>{if(MG.type==='taxi')draw(MG);else old()}}
