// Наша Москва: улица с домом, метро, магазином и университетом, парк и огни большого города
import {T,U,GB,glow,sign,SNOWC,MAT,SEE,CARM,stage,canvasTex,keepSeed,R,sky} from './core.js';
import {cells,facCell,roofTop,awn,door,inst,lampG,benchG,bareG,pineG,halos,Lamps,Folds,school,carG} from './city.js';
import {house} from './houses.js';
const tile=(k,w,h,f)=>{const t=canvasTex(Math.round(w*k),Math.round(h*k),c=>{c.scale(k,k);f(c)},false);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
function strip(S,t,w,h,x0,x1,z0,z1,y=0){t.repeat.set((x1-x0)/w,(z1-z0)/h);const m=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),new T.MeshStandardMaterial({map:t,roughness:.92,envMapIntensity:.6}));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,y,(z0+z1)/2);m.receiveShadow=true;S.add(m);return m}
/* сталинская высотка: ступени, башенки, шпиль со звездой */
function stalin(g,x,z,k,f){const c='#d9c4a4',t='#efe2c8',b=(w,y,h,d=w)=>{g.box(x-w*k,y*k,z-d*k,x+w*k,(y+h)*k,z+d*k,c,{f,fc:'#e6d2b2',s:f,sc:'#d2bc9a'});g.box(x-w*k-.15,(y+h)*k-.1,z-d*k-.15,x+w*k+.15,(y+h)*k+.3,z+d*k+.15,t)};
  b(9,0,9,3.4);b(5.6,9,7,3);b(3.6,16,9);b(2.5,25,5);b(1.5,30,3);[[-8,9],[8,9],[-4.8,16],[4.8,16]].forEach(([d,y])=>{g.box(x+(d-.7)*k,y*k,z-.7*k,x+(d+.7)*k,(y+2.4)*k,z+.7*k,t);g.geo(new T.ConeGeometry(.8*k,2.2*k,4),x+d*k,(y+3.5)*k,z,'#b89a6a',{r:[0,Math.PI/4,0]})});
  g.geo(new T.ConeGeometry(1.2*k,8*k,8),x,37*k,z,'#e0b862');g.ball(.55*k,x,41.4*k,z,'#fff',{a:glow('#ff4a4a')})}
/* башня Кремля */
function spas(g,x,z,k){const r='#a63a34',w='#f4ead8';g.box(x-3*k,0,z-3*k,x+3*k,11*k,z+3*k,r);for(let i=-2;i<3;i++)g.box(x+i*1.3*k-.35*k,11*k,z+2.4*k,x+i*1.3*k+.35*k,12.4*k,z+3*k,w);g.box(x-2.1*k,11*k,z-2.1*k,x+2.1*k,17*k,z+2.1*k,r);g.geo(new T.CylinderGeometry(1.35*k,1.35*k,.2,18),x,14.4*k,z+2.12*k,'#fff',{r:[Math.PI/2,0,0],a:glow('#ffe9b0')});[[0,.5],[.4,0]].forEach(([a,b])=>g.box(x-.09*k,14.4*k-.09*k,z+2.2*k,x+a*k+.09*k,14.4*k+b*k*1.6+.09*k,z+2.3*k,'#2a2230'));
  g.box(x-1.5*k,17*k,z-1.5*k,x+1.5*k,19.4*k,z+1.5*k,w);g.geo(new T.ConeGeometry(2*k,7*k,8),x,22.8*k,z,'#3f7a5a');g.geo(new T.OctahedronGeometry(1*k,0),x,27*k,z,'#fff',{a:glow('#ff3030')});
  [-1,1].forEach(s=>{g.box(x+(s>0?3:-22)*k,0,z-1*k,x+(s>0?22:-3)*k,6*k,z+1*k,r);for(let i=0;i<9;i++)g.box(x+s*(4+i*2)*k-.5*k,6*k,z+.2*k,x+s*(4+i*2)*k+.5*k,7.2*k,z+1*k,r)})}
export function moscow(m){cells();const FO=m.fo,SM=m.sm;const S=stage({sky:'#3a3868',fog:'#4a4478',near:32,far:120}),F=new Folds(),X0=-50,X1=136,Wd=m.W/U,Z=11;let cars=[];
  S.add(sky({top:'#141a48',mid:'#5a4684',low:'#e08a78',moon:[.45,.5,-.7]}));
  keepSeed(()=>{
  /* земля: снег, плитка, дорога, парк с дорожками */
  strip(S,tile(40,8,8,c=>{c.fillStyle='#e6edfb';c.fillRect(0,0,8,8);for(let i=0;i<700;i++){c.fillStyle=['#dbe5f8','#f2f6ff','#d3dff5'][i%3];c.beginPath();c.arc(R()*8,R()*8,.05+R()*.12,0,7);c.fill()}}),8,8,X0,X1,-70,110,-.02);
  const pav=()=>tile(96,4,3.6,c=>{c.fillStyle='#8f96a8';c.fillRect(0,0,4,3.6);for(let r=0;r<6;r++)for(let i=0;i<5;i++){const x=i*.8+(r%2?-.4:0);c.fillStyle=['#b9c0ce','#c3cad7','#aeb6c6','#ccd2de'][(i*3+r*5)%4];[x,x+4].forEach(q=>{c.beginPath();c.roundRect(q+.015,r*.6+.015,.77,.57,.04);c.fill()})}for(let i=0;i<60;i++){c.fillStyle='rgba(244,248,255,.55)';c.beginPath();c.ellipse(R()*4,R()*3.6,.05+R()*.2,.03+R()*.07,0,0,7);c.fill()}});
  strip(S,pav(),4,3.6,X0,X1,Z-7,14.6,.012);strip(S,pav(),4,3.6,X0,X1,19.2,22.3,.012);
  strip(S,tile(64,6,4.6,c=>{c.fillStyle='#4a5068';c.fillRect(0,0,6,4.6);for(let i=0;i<900;i++){c.fillStyle=['#535a74','#434960','#5c637e'][i%3];c.fillRect(R()*6,R()*4.6,.05,.04)}c.fillStyle='#e6ebf6';c.fillRect(0,2.24,2.6,.12);[0,4.24].forEach(y=>{c.fillStyle='rgba(232,240,255,.8)';for(let x=0;x<6;x+=.2)c.fillRect(x,y?y+.1+R()*.12:0,.21,y?.4:.1+R()*.16)})}),6,4.6,X0,X1,14.6,19.2,.006);
  const g=new GB();g.box(X0,0,14.5,X1,.13,14.68,'#d3d9e6');g.box(X0,0,19.12,X1,.13,19.3,'#d3d9e6');
  /* переходы: у дома и у университета */[640/U,1180/U].forEach(x=>{for(let q=14.9;q<19;q+=.72)g.box(x-1.5,.004,q,x+1.5,.022,q+.38,'#f4f7ff')});
  const path=(x0,z0,x1,z1)=>g.box(x0,-.01,z0,x1,.018,z1,'#c9b8a4');path(2,26.4,Wd-2,28.2);[640/U,1180/U].forEach(x=>path(x-1.1,22.3,x+1.1,31));
  g.mesh(S,{cast:0});
  const add=(z0,h,f)=>{const q=new GB();f(q);const o=q.mesh(S);F.add(o,z0,h);return o};
  /* дома вдоль улицы. Между ними — свои: метро, дом 27, магазин, университет, чужие квартиры */
  const own=[[3.1,13.6],[19.4,27.2],[31,40.4],[43.6,52],[52.05,57.55],[57.6,74],[76.4,84.2]];let x=X0,i=0;while(x<X1){const w=6.4+(i*37%5)*.55,nx=own.find(o=>x<o[1]&&x+w>o[0]);if(nx&&x+3>nx[0]){x=nx[1]+.05;continue}const e=nx?nx[0]-.05:x+w,far=x<-26||x>Wd+26;const a=x,h=8.4+(i*53%7)*.75;add(Z-7,h,q=>house(q,a,e,Z-7,Z,h,{st:[8,14,9,11,8,6][i%6],shop:far||i%2?null:[1,5,4,10,13,0][i%6]}));x=e+.05;i++}
  /* метро: круглый павильон с колоннами и большой буквой М */
  add(Z-7,6,q=>{const a=3.4,b=13.3,c=(a+b)/2;q.box(a,0,Z-7,b,4.4,Z-.6,'#e9dcc4');for(let k=0;k<7;k++){const X=a+.5+k*(b-a-1)/6;q.cyl(.26,.3,4,X,.2,Z-.1,'#f7efdf',10);q.box(X-.4,0,Z-.5,X+.4,.24,Z+.3,'#b9ac94');q.box(X-.38,4.1,Z-.5,X+.38,4.35,Z+.28,'#f7efdf')}for(let k=0;k<6;k++){const X=a+.5+(k+.5)*(b-a-1)/6;if(k===2||k===3)q.box(X-.62,.1,Z-.6,X+.62,3.1,Z-.5,'#fff',{a:glow('#ffd998')});else q.box(X-.5,1,Z-.6,X+.5,3.3,Z-.52,'#fff',{a:glow('#e8b86a')});q.box(X-.03,.1,Z-.52,X+.03,3.2,Z-.46,'#6a4a30')}
    q.box(a-.25,4.35,Z-7.1,b+.25,5.1,Z+.5,'#d8c8a8');q.box(a-.35,5.1,Z-7.2,b+.35,5.35,Z+.6,SNOWC);q.sign(sign('МЕТРО','#a8242e'),c,4.42,Z+.4,.6);q.geo(new T.SphereGeometry(3,18,8,0,6.3,0,1.4),c,4.9,Z-3.8,'#cfd8c8',{flat:0,s:[1,.7,.8]});q.geo(new T.SphereGeometry(2.6,16,6,0,6.3,0,.8),c,5.35,Z-3.8,SNOWC,{flat:0,s:[1,.7,.8]})});
  {const q=new GB(),X=14.7,Y=Z+1.1;q.cyl(.09,.09,4.6,X,0,Y,'#3a4058',8);[-1,1].forEach(s=>{const M=[[-.62,0,-.5,1.5],[.62,0,.5,1.5]];void M;q.box(X-.78,4.5,Y+(s>0?.0:-.16),X-.5,6.1,Y+(s>0?.16:0),'#fff',{a:glow('#ff3a3a')});q.box(X+.5,4.5,Y+(s>0?.0:-.16),X+.78,6.1,Y+(s>0?.16:0),'#fff',{a:glow('#ff3a3a')});[-1,1].forEach(k=>q.geo(new T.BoxGeometry(.26,1.25,.15),X+k*.3,5.5,Y+s*.08,'#fff',{a:glow('#ff3a3a'),r:[0,0,k*-.42]}))});q.mesh(S)}
  /* чужие квартиры: первая и третья */
  [[19.5,27.1,7,'СДАЁТСЯ 1'],[76.5,84.1,10,'СДАЁТСЯ 2']].forEach(([a,b,s,t])=>add(Z-7,10,q=>{house(q,a,b,Z-7,Z,10,{st:s,shop:null});q.sign(sign(t,'#c8862a'),(a+b)/2,2.75,Z+.35,.55)}));
  /* наш дом */
  add(Z-7,10.4,q=>{const a=31.1,b=40.3,c=(a+b)/2;house(q,a,b,Z-7,Z,10.4,{st:9,shop:null});q.sign(sign('ДОМ 27','#c8324e'),c,2.85,Z+.35,.62);for(let k=0;k<16;k++){const X=a+.4+k*(b-a-.8)/15;q.ball(.09,X,3.95-Math.abs(Math.sin(k*.8))*.28,Z+.5,'#fff',{a:glow(['#ffd36b','#ff8aa8','#fff0c8'][k%3]),seg:6,seg2:4})}
    /* наше окно: сердечко и тёплый свет */q.box(c+1.7,5.1,Z+.34,c+3.1,6.7,Z+.42,'#fff',{a:glow('#ffc86a')});q.box(c+1.55,4.95,Z+.3,c+3.25,5.1,Z+.75,'#fff');[[2.28,6],[2.54,6]].forEach(([d,y])=>q.ball(.16,c+d,y,Z+.46,'#fff',{a:glow('#ff3f6a')}));q.geo(new T.ConeGeometry(.27,.36,4),c+2.41,5.78,Z+.46,'#fff',{a:glow('#ff3f6a'),r:[Math.PI,Math.PI/4,0],s:[1,1,.4]})});
  /* магазин */
  add(Z-7,8.6,q=>{house(q,43.7,51.9,Z-7,Z,8.6,{st:11,shop:7});});
  /* университет */
  add(Z-7,11,q=>school(q,57.8,73.8,Z,7,'УНИВЕРСИТЕТ'));
  /* большой город вдалеке */
  {const q=new GB(),f=facCell(300,420,'#c9b08a',{floors:12,bays:9,nodoor:1,lit:.55});stalin(q,8.4,-46,1,f);stalin(q,112,-58,.8,f);
    [[47.5,30,2.6,'#4a6a9a'],[54.6,40,3.2,'#5a7ab0'],[61.6,34,2.8,'#3f5f8f'],[68,25,2.6,'#5f86b4']].forEach(([X,h,w,c],k)=>{const n=9;for(let j=0;j<n;j++){const y=j*h/n,s=k===1?1-j*.035:1,t=(k%2?1:-1)*j*.12;q.box(X-w*s+t,y,-54-w*s,X+w*s+t,y+h/n-.18,-54+w*s,c);q.box(X-w*s+t+.2,y+h/n-.18,-54-w*s+.2,X+w*s+t-.2,y+h/n,-54+w*s-.2+.25,'#fff',{a:glow(j%3?'#ffd890':'#9fd0ff')})}q.cyl(.05,.18,5,X,h,-54,'#c8d0e0',6)});
    /* телебашня */q.cyl(.5,1.7,22,-7,0,-62,'#c9cdd8',10);q.cyl(1.7,1.2,2.6,-7,22,-62,'#fff',10,{a:glow('#7fb8ff')});q.cyl(.1,.4,16,-7,24.6,-62,'#d8dce6',8);q.ball(.45,-7,40.8,-62,'#fff',{a:glow('#ff4040')});
    for(let k=0;k<30;k++){const X=-46+k*6.2,h=12+(k*41%9),w=2.5+k%3*.4;/* за метро и в переулке открыт вид на город */if(X>-12&&X<20||X>47&&X<62)continue;q.box(X-w,0,-22-(k%3)*5,X+w,h,-17-(k%3)*5,'#8a86a8',{f:cells(),fc:['#b9a8a0','#a8a0b8','#c0b096'][k%3]});q.box(X-w-.1,h,-22-(k%3)*5,X+w+.1,h+.3,-16.9-(k%3)*5,SNOWC)}
    /* юг: дома за парком и башня с часами. Лицом к нам, то есть на север */q.mesh(S,{cast:0});
    const s=new GB();for(let k=0;k<30;k++){const X=-46+k*6.2,h=9+(k*29%8),w=2.6+k%2*.4,d=k%3*5;s.box(X-w,0,-(52+d),X+w,h,-(47+d),'#8a86a8',{f:cells(),fc:['#b9a8a0','#a8a0b8','#c0b096'][k%3]});s.box(X-w-.1,h,-(52+d),X+w+.1,h+.3,-(46.9+d),SNOWC)}spas(s,-48,-64,1.15);stalin(s,-6,-86,.9,f);const o=s.mesh(S,{cast:0});o.rotation.y=Math.PI}
  /* парк: забор, скамейки, деревья, фонтан под снегом */
  const pk=new GB();for(let X=-1;X<Wd+1;X+=1.1){pk.cb(.09,1.2,.09,X,.6,33.6,'#2b3048');}pk.box(-1.5,.95,33.55,Wd+1.5,1.03,33.65,'#2b3048');pk.box(-1.5,.3,33.55,Wd+1.5,.38,33.65,'#2b3048');for(let X=-1;X<Wd+2;X+=6.6){pk.cb(.5,1.5,.5,X,.75,33.6,'#b8a890');pk.cb(.62,.14,.62,X,1.55,33.6,SNOWC)}
  {const X=FO.x/U,Y=FO.y/U,r=FO.r/U;pk.cyl(r,r+.1,.6,X,0,Y,'#c4b8a6',26);pk.cyl(r-.25,r-.25,.08,X,.58,Y,'#eaf1ff',26);pk.cyl(.35,.6,1.5,X,.5,Y,'#d8cdb8',14);pk.cyl(1.5,.3,.3,X,1.9,Y,'#d8cdb8',18);pk.cyl(1.4,1.4,.12,X,2.18,Y,SNOWC,18);pk.cyl(.16,.24,.8,X,2.2,Y,'#d8cdb8',10);pk.cyl(.7,.16,.2,X,2.95,Y,'#d8cdb8',14);pk.ball(.55,X,3.12,Y,SNOWC,{s:[1,.5,1]})}
  /* снеговик в шарфе */{const X=SM.x/U,Y=SM.y/U;[[.7,.55],[.5,1.42],[.36,2.08]].forEach(([r,y])=>pk.ball(r,X,y,Y,'#ffffff'));pk.cyl(.42,.42,.16,X,1.68,Y,'#d8394a',14);pk.cb(.16,.6,.08,X+.22,1.5,Y+.42,'#d8394a');pk.geo(new T.ConeGeometry(.07,.4,8),X,2.1,Y+.5,'#f58a2a',{r:[Math.PI/2,0,0]});[-.13,.13].forEach(d=>pk.ball(.05,X+d,2.2,Y+.32,'#23242c'));[0,.22].forEach(d=>pk.ball(.055,X,1.32+d,Y+.48,'#23242c'));[-1,1].forEach(s=>pk.geo(new T.CylinderGeometry(.03,.04,.9,5),X+s*.78,1.62,Y,'#6a4630',{r:[0,0,s*-.9]}));pk.cyl(.26,.26,.36,X,2.36,Y,'#2f4a7a',12);pk.cyl(.42,.42,.06,X,2.34,Y,'#2f4a7a',12)}
  pk.mesh(S);
  /* переулок: сугробы, заборчик, фонарь — и видно Москву-Сити */
  {const q=new GB();q.box(52.1,0,Z-6.9,57.5,.02,Z,'#cdd8ec');for(let k=0;k<6;k++){q.cb(.12,1.1,.12,52.4+k*.97,.55,Z-1.2,'#7a5238');q.geo(new T.ConeGeometry(.09,.16,4),52.4+k*.97,1.18,Z-1.2,SNOWC)}[.4,.85].forEach(y=>q.cb(5.2,.12,.07,54.8,y,Z-1.15,'#8a5f42'));[[52.8,.7],[56.7,.9],[54.4,.5],[55.6,.6]].forEach(([X,r])=>q.ball(r,X,.02,Z-2.4,'#ffffff',{s:[1.3,.6,1]}));q.box(52.3,.0,-13,57.3,.02,Z-7,'#c3cfe6');q.mesh(S);
    /* знак на вокзал у западного края */const w=new GB(),X=40/U-1.5,Y=Z+.9;w.cb(.14,2.6,.14,X,1.3,Y,'#4a3a44');w.sign(sign('В РОСТОВ','#2f4a7a'),X,2.1,Y,.55);w.mesh(S);
    const c=m.fo;F.a.push({m:{scale:{}},z0:-1e9,h:1,k:1,bb:new T.Box3(new T.Vector3(c.x/U-1.7,0,c.y/U-1.7),new T.Vector3(c.x/U+1.7,3.2,c.y/U+1.7))})}
  /* припаркованные машины у бордюра */
  [[10.5,0],[29,3],[55,5],[72,1]].forEach(([X,c])=>{const o=new T.Mesh(carG(['#d8dbe4','#c8323a','#3f7ac8','#ffd36b','#4a9a62','#8a5ac8'][c]).build(),CARM);o.castShadow=o.receiveShadow=true;o.position.set(X,0,18.4);S.add(o);F.a.push({m:{scale:{}},z0:-1e9,h:1,k:1,bb:new T.Box3(new T.Vector3(X-1.6,0,17.6),new T.Vector3(X+1.6,1.2,19.2))})});
  });
  /* едут и ждут, если мы на дороге */
  cars=[[0,1,'#f2c14a'],[34,1,'#5a8fe0'],[66,1,'#e8e4da']].map(([X,d,c])=>{const o=new T.Mesh(carG(c).build(),CARM);o.castShadow=o.receiveShadow=true;o.position.set(X,0,15.8);S.add(o);return{o,d,v:0,x:X}});
  const lp=[],bn=[],pine=[],bare=[];m.props.forEach(o=>{const q=[o.x/U,o.y/U];if(o.img===LAMP)lp.push(q);else if(o.img===BENCH)bn.push([q[0],q[1],0]);else if(PINE.includes(o.img))pine.push([...q,o.x%6,1+(o.x%5)*.08]);else bare.push([...q,o.x%6,1.05+(o.x%4)*.08])});
  for(let i=0;i<9;i++){[-3-i*4.6,Wd+3+i*4.6].forEach(X=>{pine.push([X,27+(i*7%5),i,1.2]);lp.length<60&&i%2===0&&lp.push([X,13.7])})}
  for(let i=0;i<26;i++)pine.push([-14+i*4.6+(i*7%3),37.5+(i*5%4)*1.7,i,1.25+(i%3)*.2]);
  inst(S,lampG(),lp,{mat:SEE});halos(S,lp);inst(S,benchG(),bn);inst(S,pineG(),pine,{mat:SEE});inst(S,bareG(),bare,{mat:SEE});
  return{S,F,L:new Lamps(S,lp,5,3,13),id:'moscow',
    tick(dt){cars.forEach((c,i)=>{const px=p.x/U,pz=p.y/U,road=pz>14.2&&pz<17.4,gap=(px-c.x)*c.d;let v=5.2;if(road&&gap>-1&&gap<8)v=gap<3.6?0:2;cars.forEach(q=>{if(q!==c&&q.x>c.x&&q.x-c.x<6)v=Math.min(v,q.v*.9)});c.v+=(v-c.v)*Math.min(1,dt*(v<c.v?5:1.2));c.x+=c.v*c.d*dt;if(c.x>Wd+44)c.x=-44;c.o.position.x=c.x;c.o.visible=!MG&&Math.abs(c.x-px)<48})}}}
export function install(a){a.mk.moscow=moscow}
