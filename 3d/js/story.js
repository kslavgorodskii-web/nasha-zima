// Сюжетные сцены: вступление со снежным шаром и речь в актовом зале
import {T,U,gl,camera,GB,PLAIN,glow,sign,cell,SNOWC,MAT,her,him,stage,aimSun,atlasDone,canvasTex,glowTex,Hearts} from './core.js';
import {pineG,lampG} from './city.js';
const ease=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)},mix=(a,c,k)=>a.map((v,i)=>v+(c[i]-v)*k);
export function story({enter,beginFrame,lens,now,por}){
  const look=(p,t)=>{camera.position.set(...p);camera.lookAt(...t);camera.updateMatrixWorld()};
  /* ---- актовый зал ---- */
  let H=null;const SX=-1.45,SZ=2.15;
  function mkHall(){const S=stage({sky:'#1c1018',fog:null,h1:'#ffdcb8',h2:'#4a2a30',hi:.8,sun:'#ffe2bc',si:.75,dir:[4,15,9],area:14}),g=new GB();
    for(let i=0;i<30;i++)g.box(-10+i*.667,-.1,-11,-9.36+i*.667,0,12,i%3?'#9a6a44':'#8e5f3c');g.box(-10,0,-11.3,10,9,-11,'#e2c79c');g.box(-10,0,12,10,9,12.3,'#d9bd90');g.box(-10,0,11.94,10,1.5,12,'#a8744c');g.box(-1.5,0,11.9,1.5,3.6,12,'#6a4630');[-.72,.72].forEach(x=>g.box(x-.5,1.9,11.86,x+.5,3.2,11.95,'#fff',{a:glow('#ffdf9a')}));[-5.5,5.5].forEach(x=>{g.box(x-1.5,2.4,11.9,x+1.5,4.6,12,'#8a5a3c');g.box(x-1.35,2.55,11.86,x+1.35,4.45,11.95,x<0?'#7fb2d8':'#e8c98a')});
    [[-10.3,-10],[10,10.3]].forEach(([a,c],s)=>{g.box(a,0,-11,c,9,12,'#e2c79c');g.box(s?a-.06:a,0,-4,s?c:c+.06,1.5,12,'#a8744c');for(let i=0;i<4;i++){const z=-1.6+i*3.6,x=s?9.94:-9.94;g.box(x-.05,2.2,z-.95,x+.05,5.9,z+.95,'#fff6ea');g.box(x-.07,2.35,z-.8,x+.07,5.75,z+.8,'#fff',{a:glow('#bcd8f4')});g.box(x-.09,2.35,z-.05,x+.09,5.75,z+.05,'#fff6ea');for(let q=0;q<4;q++)[-1,1].forEach(d=>g.box(x-.16,1.9,z+d*(1.35-q*.16)-.08,x+.16,6.2,z+d*(1.35-q*.16)+.08,q%2?'#c9a04a':'#b98f3c'))}});
    // сцена
    g.box(-8,0,-11,8,1,-4.6,'#8a5836');for(let i=0;i<24;i++)g.box(-8+i*.667,1,-11,-7.35+i*.667,1.04,-4.6,i%2?'#b98258':'#ae784e');g.box(-8,.86,-4.6,8,1.06,-4.5,'#d9b27c');for(let i=0;i<3;i++)g.box(5.6,0,-4.6+i*.4,7.6,.75-i*.25,-4.2+i*.4,'#a8714a');
    for(let i=0;i<44;i++){const x=-7.8+i*.355;if(Math.abs(x)<4.3)g.box(x,1,-10.7,x+.36,7.4,-10.5+(i%2)*.14,i%2?'#a82c40':'#932438');else g.box(x,1,-5.6-(i%3)*.12,x+.36,7.6,-5.4+(i%2)*.14,i%2?'#c43a4e':'#a82c40')}
    for(let i=0;i<32;i++){const x=-8+i*.5;g.box(x,6.9-Math.sin((i%8)/7*3.14)*.35,-5.2,x+.5,8.2,-5+(i%2)*.1,i%2?'#c43a4e':'#b03146')}g.box(-8,6.78,-5.02,8,6.88,-4.86,'#e8b84a');
    g.sign(sign('ВЫПУСК 2024','#2f4a8a','#ffe9b0'),0,5,-10.4,1.05);
    const bc=['#ff6b8a','#ffd36b','#7fb2ff','#7be0a0','#ffffff'];[-1,1].forEach(s=>{for(let i=0;i<16;i++){const y=1.4+i*.3,x=s*(4.3+Math.sin(i*1.7)*.32);g.ball(.3,x,y,-9.6+Math.cos(i*2.1)*.35,bc[i%5])}});
    for(let i=0;i<9;i++)g.ball(.28,-3.4+i*.85,6.45+Math.sin(i/8*3.14)*.35,-10.1,bc[i%5]);
    // цветы у края, колонки, герб-звезда
    [-3.2,3.2].forEach(x=>{g.cyl(.3,.4,.6,x,1.04,-5.4,'#f4f0e8',10);for(let i=0;i<11;i++)g.ball(.19,x+Math.cos(i*2.4)*.33,1.85+(i%3)*.14,-5.4+Math.sin(i*2.4)*.33,['#ff8fb0','#ffffff','#ffd36b'][i%3]);for(let i=0;i<6;i++)g.ball(.16,x+Math.cos(i)*.42,1.62,-5.4+Math.sin(i)*.42,'#4f9e58')});
    [-5.2,5.2].forEach(x=>{g.box(x-.5,1.04,-5.1,x+.5,3.1,-4.8,'#23242c');g.geo(new T.CylinderGeometry(.34,.34,.06,14),x,1.65,-4.78,'#3c3e4a',{r:[Math.PI/2,0,0]});g.geo(new T.CylinderGeometry(.2,.2,.06,12),x,2.5,-4.78,'#3c3e4a',{r:[Math.PI/2,0,0]})});
    for(let i=0;i<5;i++){const x=-6+i*3;g.cyl(.03,.03,1.1,x,7.9,2,'#5a4030',4);g.ball(.34,x,7.7,2,'#fff',{a:glow('#ffe6b0')})}
    // микрофон на стойке
    g.cyl(.26,.26,.05,0,1.04,-5.55,'#1c1d24',12);g.cyl(.028,.028,1.08,0,1.08,-5.55,'#8a8f9c',6);g.geo(new T.CylinderGeometry(.04,.055,.28,8),0,2.19,-5.6,'#23242c',{r:[-.6,0,0]});g.ball(.085,0,2.32,-5.69,'#b8bdc8');
    g.mesh(S);
    // ряды со школьниками: каждый ряд — один меш, чтобы зал дышал
    const rows=[],ht=['#4a2e20','#8a5a3c','#2a1c18','#c9a06a','#6a4630','#b5753f'],ct=['#f4f5fa','#2b3350','#f4f5fa','#262a3c','#e8c6cf','#f4f5fa','#5a6a94'];
    for(let r=0;r<8;r++){const z=-2+r*1.383,st=new GB(),q=new GB();for(let i=0;i<14;i++){const x=(i<7?-1.45-(6-i)*1.12:1.45+(i-7)*1.12);st.box(x-.46,.5,z-.35,x+.46,.6,z+.4,'#b03a48');st.box(x-.46,.6,z+.4,x+.46,1.45,z+.5,'#9a3040');st.box(x-.4,0,z-.2,x-.32,.5,z+.4,'#3a3c46');st.box(x+.32,0,z-.2,x+.4,.5,z+.4,'#3a3c46');
        if(r===3&&i===6)continue;const n=i*7+r*5,h=ht[n%6],c=ct[(n*3+r)%7],gr=n%3===0,y=.04*(n%4),dx=((n*13)%5-2)*.025;
        q.cb(.58,.66,.36,x+dx,.94+y,z+.1,c);[-.15,.15].forEach(d=>{q.cb(.23,.24,.6,x+d+dx,.7,z-.25,n%2?'#23283c':'#3a4058');q.cb(.21,.5,.24,x+d+dx,.35,z-.5,n%2?'#23283c':'#3a4058')});[-.38,.38].forEach(d=>q.cb(.17,.46,.22,x+d+dx,.98+y,z+.02,c));
        q.cb(.62,.6,.56,x+dx,1.64+y,z+.08,'#eec6a4');q.cb(.7,.2,.66,x+dx,1.96+y,z+.09,h);q.cb(.7,gr?.95:.5,.16,x+dx,(gr?1.5:1.75)+y,z+.38,h);[-.33,.33].forEach(d=>q.cb(.08,gr?.8:.32,.4,x+d+dx,(gr?1.56:1.82)+y,z+.12,h));
        [-.14,.14].forEach(d=>q.cb(.09,.13,.02,x+d+dx,1.68+y,z-.205,'#2a1c18'));q.cb(.14,.03,.02,x+dx,1.46+y,z-.205,'#d8606a');if(gr&&n%2)q.ball(.16,x+dx,2.1+y,z+.3,'#ffffff')}
      st.mesh(S);rows.push(q.mesh(S))}
    const sp=new T.SpotLight('#fff0cc',62,26,.26,.5,1.6);sp.position.set(0,9.5,5);sp.target.position.set(0,1.6,-6);S.add(sp,sp.target);const cone=new T.Mesh(new T.ConeGeometry(1.9,9.4,24,1,true),new T.MeshBasicMaterial({color:'#ffeec0',transparent:true,opacity:.045,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}));cone.position.set(0,5.75,-6);S.add(cone);
    const wl=new T.PointLight('#ffd09a',15,18,1.5);wl.position.set(0,6.6,3);S.add(wl);const hl=new T.PointLight('#ff9ab4',0,4,1.6);hl.position.set(SX+.9,2.6,SZ-1.1);S.add(hl);const fl=new T.PointLight('#ffe0b8',22,15,1.5);fl.position.set(0,5.4,-2.6);S.add(fl);atlasDone();return{S,rows,hl,he:new Hearts(26,S)}}
  function hall(o,tm){const dt=beginFrame(),tt=now();H=H||mkHall();const{S,rows,hl,he}=H,sh=o.shot,clap=sh==='clap',self=/him|over/.test(sh);enter(S);her.nobag=1;
    rows.forEach((m,i)=>m.position.y=clap?Math.abs(Math.sin(tt*7+i*1.3))*.07:Math.sin(tt*1.3+i)*.008);
    const talk=/stage2|stage3|over|wide/.test(sh),glance=sh==='stage3'&&tm>1.6;her.arm=[-1.15+(talk?Math.sin(tt*2.2)*.18:0),talk?-.55+Math.sin(tt*2.7)*.4:-.15];const hx=sh==='stage'?1.9-1.9*ease(tm/2.2):0;her.set(hx,-6.15,sh==='clap'?0:glance?-.16:Math.sin(tt*.7)*.22,dt,1.04);her.h.rotation.x=talk?Math.sin(tt*4.4)*.045:clap?.22:0;
    him.sit=1;if(clap){const c=Math.sin(tt*15)*.16;him.arm=[-1.35,-1.35];him.set(SX,SZ,Math.PI,dt,.02);him.A[0].rotation.z=.38+c;him.A[1].rotation.z=-.38-c}else{him.arm=[-.75,-.75];him.set(SX,SZ,Math.PI-.18,dt,.02);him.A[0].rotation.z=him.A[1].rotation.z=0}him.h.rotation.x=-.12;him.h.rotation.z=self?Math.sin(tt*.9)*.07:0;
    he.begin();if(self||clap)for(let i=0;i<9;i++){const a=(tt*.32+i/9)%1;he.put(SX+Math.sin(i*2.3+tt)*.5,2.35+a*2,SZ-.1+Math.cos(i*1.9)*.35,.55*Math.sin(a*3.14),tt*2+i)}he.end();hl.intensity=self?2.4+Math.sin(tt*3)*1.2:0;
    aimSun(S,0,0);const P=por(),k=ease(tm/4.5);lens(P?52:40,1);
    if(sh==='wide')look(mix([0,6.4,11.4],[0,5,8.6],k),[0,2.2,-5]);else if(sh==='stage')look(mix([2.6,3.1,-.6],[1.1,2.9,-1.4],k),[0,2.35,-6]);else if(sh==='stage2')look(mix([-1.5,2.7,-2.2],[-.6,2.75,-2.9],k),[0,2.5,-6.2]);else if(sh==='stage3')look(mix([1.4,2.9,-2],[.9,2.8,-3.1],k),[0,2.5,-6.2]);
    else if(sh==='him')look(mix([1.35,2.6,.1],[.85,2.3,.45],k),[SX+.1,1.7,SZ]);else if(sh==='him2')look(mix([.75,2.2,.5],[.45,2.1,.75],k),[SX+.05,1.8,SZ]);else if(sh==='over')look(mix([-.05,2.85,5.9],[-.15,2.7,5.45],k),[-.95,2.1,-6]);else look(mix([3.8,4.6,-4],[2.4,3.7,-2.9],k),[-.7,1.3,2.6]);
    gl.render(S,camera);him.A[0].rotation.z=him.A[1].rotation.z=0}
  /* ---- снежный шар ---- */
  let Q=null;const CY=2.75,RR=2.05,MS=.2;
  function mkGlobe(){const S=stage({sky:'#0d1230',fog:null,h1:'#b8c4ff',h2:'#5a3a34',hi:.75,sun:'#ffdfb4',si:1.15,dir:[5,11,8],area:8}),g=new GB();
    for(let i=0;i<9;i++)g.box(-14,-.4,-4.5+i*1.2,14,0,-3.36+i*1.2,i%2?'#8a5a3c':'#7e5136');
    // окно за шаром
    g.box(-14,0,-5,-5.2,12,-4.6,'#6a4456');g.box(5.2,0,-5,14,12,-4.6,'#6a4456');g.box(-5.2,9,-5,5.2,12,-4.6,'#6a4456');g.box(-5.4,0,-4.7,5.4,.35,-4.1,'#fff3e2');g.box(-5.4,8.8,-4.75,5.4,9.1,-4.4,'#fff3e2');[-5.3,-.12,5.06].forEach(x=>g.box(x,0,-4.75,x+.24,9,-4.45,'#fff3e2'));g.box(-5.2,5.6,-4.72,5.2,5.8,-4.48,'#fff3e2');
    [-1,1].forEach(s=>{for(let i=0;i<7;i++)g.box(s*(5.1+i*.3)-.16,0,-4.35,s*(5.1+i*.3)+.16,10,-4.15+(i%2)*.14,i%2?'#c4566e':'#ab465e')});
    for(let i=0;i<30;i++){const x=-7.2+i*.5;g.ball(.1,x,8.4-Math.abs(Math.sin(i*.42))*.7,-4,'#fff',{a:glow(['#ffd98a','#ffb3c6','#fff0c8'][i%3]),seg:6,seg2:5})}
    // подставка
    g.cyl(2.05,1.75,.5,0,0,0,'#7a2c3c',28);g.cyl(1.8,1.62,.5,0,.5,0,'#93384a',28);g.geo(new T.TorusGeometry(1.64,.09,8,30),0,1,0,'#e8b84a',{r:[Math.PI/2,0,0],flat:0});g.geo(new T.TorusGeometry(1.95,.07,8,30),0,.5,0,'#e8b84a',{r:[Math.PI/2,0,0],flat:0});g.cyl(1.78,1.7,.62,0,1,0,'#8a3246',30);g.geo(new T.TorusGeometry(1.7,.09,8,36),0,1.62,0,'#e8b84a',{r:[Math.PI/2,0,0],flat:0});g.sign(sign('НАША ЗИМА','#e8b84a','#5a1c2a'),0,.12,1.86,.3);
    // какао, мандарины, мишка, свеча
    g.cyl(.62,.66,1.15,-3.6,0,.9,'#d8394a',16);g.cyl(.56,.56,.03,-3.6,1.13,.9,'#5a2e1c',16);[[0,.1],[.22,-.12],[-.2,-.1]].forEach(([x,z])=>g.cb(.24,.16,.24,-3.6+x,1.2,.9+z,'#ffffff'));g.geo(new T.TorusGeometry(.34,.1,8,14),-4.25,.6,.9,'#d8394a',{flat:0});g.cb(.5,.5,.03,-3.6,.6,1.57,'#ffffff',{a:PLAIN});
    [[3.2,.42,1.5],[3.95,.4,1.1],[3.6,.4,2.1]].forEach(([x,r,z])=>{g.ball(r,x,r*.9,z,'#f58a2a',{seg:14,seg2:9,flat:0});g.cb(.1,.06,.1,x,r*1.8,z,'#3f7a3a')});
    g.cyl(.34,.34,1.5,3.5,0,-1.6,'#fff3df',14);g.geo(new T.ConeGeometry(.12,.4,8),3.5,1.78,-1.6,'#fff',{a:glow('#ffc060')});
    g.ball(.75,-3.6,.7,-1.8,'#b07a50',{flat:0});g.ball(.56,-3.6,1.75,-1.7,'#b07a50',{flat:0});[-.4,.4].forEach(d=>{g.ball(.2,-3.6+d,2.2,-1.75,'#b07a50');g.ball(.28,-3.6+d*1.5,.85,-1.3,'#b07a50');g.ball(.06,-3.6+d*.45,1.85,-1.18,'#1a1010')});g.ball(.2,-3.6,1.62,-1.22,'#e8c8a0');g.mesh(S);
    const ng=new T.Mesh(new T.PlaneGeometry(40,24),new T.MeshBasicMaterial({map:canvasTex(160,96,c=>{const q=c.createLinearGradient(0,0,0,96);q.addColorStop(0,'#0b1030');q.addColorStop(1,'#36457e');c.fillStyle=q;c.fillRect(0,0,160,96);for(let i=0;i<110;i++){c.fillStyle=i%4?'#8890c0':'#fff';c.fillRect((i*97)%160,(i*53)%60,1,1)}for(let i=0;i<26;i++){const h=12+i*17%22;c.fillStyle='#1a2248';c.fillRect(i*6.4,96-h-18,6,h+18);for(let q2=0;q2<6;q2++)if((i+q2*3)%4<2){c.fillStyle='#ffcf80';c.fillRect(i*6.4+1+(q2%2)*3,96-h-14+(q2/2|0)*6,1,2)}}})}));ng.position.set(0,7,-12);S.add(ng);
    // мир внутри
    const W0=new T.Group();W0.position.set(0,CY-.95,0);S.add(W0);const w=new GB();w.geo(new T.SphereGeometry(1.86,26,8,0,6.284,0,Math.PI/2),0,-.02,0,'#eef3ff',{s:[1,.12,1],flat:0});{const pr=[new T.Vector2(.001,-1.02)];for(let i=0;i<=10;i++){const y=-1.0+i*.1;pr.push(new T.Vector2(Math.sqrt(Math.max(.001,2*2-(y-.95)**2)),y))}w.geo(new T.LatheGeometry(pr,36),0,-.02,0,'#e6edfb',{flat:0})}for(let i=0;i<9;i++)w.ball(.22+(i%3)*.07,Math.cos(i*.7+.2)*1.5,.03,Math.sin(i*.7+.2)*1.5,'#f4f7ff',{s:[1.4,.42,1],flat:0});w.mesh(W0);const inn=new T.Group();inn.position.y=.15;inn.scale.setScalar(MS);W0.add(inn);
    const h=new GB(),lg='#c98a58';h.box(-2.6,0,-4.2,2.6,3,-1,lg);for(let i=0;i<7;i++)h.box(-2.63,.3+i*.4,-1,2.63,.36+i*.4,-.96,'#a86c40');[-1.6,1.6].forEach(x=>{h.box(x-.62,.95,-1,x+.62,2.25,-.92,'#fff6ea');h.box(x-.5,1.07,-.95,x+.5,2.13,-.89,'#fff',{a:glow('#ffd98a')});h.box(x-.04,1.07,-.9,x+.04,2.13,-.86,'#fff6ea');h.box(x-.5,1.56,-.9,x+.5,1.64,-.86,'#fff6ea')});h.box(-.5,0,-1,.5,1.9,-.88,'#a8323e');h.geo(new T.TorusGeometry(.2,.08,6,10),0,1.4,-.84,'#2f7a54');
    h.quad([-3.1,2.9,-.5],[3.1,2.9,-.5],[3.1,5,-2.6],[-3.1,5,-2.6],[0,.7,.7],PLAIN,SNOWC);h.quad([3.1,2.9,-4.7],[-3.1,2.9,-4.7],[-3.1,5,-2.6],[3.1,5,-2.6],[0,.7,-.7],PLAIN,SNOWC);[1,-1].forEach(s=>{const a=[s*2.6,3,-1],c=[s*2.6,3,-4.2],d=[s*2.6,4.75,-2.6];s>0?h.quad(a,c,d,d,[1,0,0],PLAIN,lg):h.quad(c,a,d,d,[-1,0,0],PLAIN,lg)});h.box(1.3,4,-3.4,1.9,5.6,-2.8,'#9a5a4a');h.box(1.2,5.6,-3.5,2,5.75,-2.7,SNOWC);for(let i=0;i<14;i++)h.ball(.11,-2.9+i*.446,2.75-Math.abs(Math.sin(i*.8))*.16,-.45,'#fff',{a:glow(['#ff5050','#ffd36b','#6bd0ff','#7bf0a0'][i%4]),seg:6,seg2:5});h.mesh(inn);
    const pg=pineG();[[-5.2,-2.2,1.1],[5.1,-2.6,1.2],[-6.4,.6,.8],[6.3,.9,.85]].forEach(([x,z,s])=>{const m=pg.mesh(inn);m.position.set(x,-.3,z);m.scale.setScalar(s)});const lm=lampG().mesh(inn);lm.position.set(3.6,-.1,1.5);const l=new T.PointLight('#ffbf70',2.2,2.4,1.4);l.position.set(.72,.85,.35);W0.add(l);const l2=new T.PointLight('#ffdcb8',1.5,2.6,1.2);l2.position.set(.15,.75,1.25);W0.add(l2);
    const N=760,a=new Float32Array(N*3);for(let i=0;i<N;i++){let x,y,z;do{x=(Math.random()*2-1)*1.85;y=-.72+Math.random()*2.55;z=(Math.random()*2-1)*1.85}while(x*x+y*y+z*z>3.4);a.set([x,y,z],i*3)}const V=new Float32Array(N*3);const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(a,3));const sn=new T.Points(sg,new T.PointsMaterial({color:'#fff',size:.05,map:canvasTex(16,16,c=>{c.fillStyle='#fff';c.beginPath();c.arc(8,8,7,0,7);c.fill()},false),transparent:true,alphaTest:.3,depthWrite:false}));sn.position.y=CY;sn.frustumCulled=false;S.add(sn);
    const gs=new T.Mesh(new T.SphereGeometry(RR,40,28),new T.MeshPhysicalMaterial({color:'#dcecff',transparent:true,opacity:.13,roughness:.04,metalness:0,clearcoat:1,depthWrite:false}));gs.position.y=CY;gs.renderOrder=3;S.add(gs);const rim=new T.Mesh(new T.SphereGeometry(RR*1.01,40,28),new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=1.-abs(dot(n,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}',fragmentShader:'varying float f;void main(){gl_FragColor=vec4(.82,.91,1.,pow(f,3.2)*.75);}'}));rim.position.y=CY;rim.renderOrder=4;S.add(rim);
    const hi=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffffff',transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending}));hi.position.set(-1,CY+1.05,1.45);hi.scale.set(.75,.5,1);hi.renderOrder=5;S.add(hi);
    const wl=new T.PointLight('#ffb870',26,15,1.5);wl.position.set(3.5,3.2,1.5);S.add(wl);const fl=new T.PointLight('#ff9a50',6,6,1.5);fl.position.set(3.5,2.2,-1.4);S.add(fl);atlasDone();return{S,inn,W0,a,V,sn,gs,rim,hi,fl,N}}
  function globe(o,tm){const dt=beginFrame(),tt=now();Q=Q||mkGlobe();const{S,inn,a,V,sn,fl,N}=Q,sh=o.shot;enter(inn);her.g.scale.setScalar(.95);him.g.scale.setScalar(1);her.set(.52,1.1,-.35,dt,-.02);him.set(-.5,1.1,.35,dt,-.02);her.arm=him.arm=null;
    // SHK: e — сила тряски прямо сейчас, x — куда качнули
    const st0=sh==='shake'||sh==='storm'||sh==='in',e=st0?Math.max(SHK.e,sh==='shake'?0:sh==='storm'?.9:.55):0,jx=sh==='shake'?SHK.x:sh==='storm'?Math.sin(tm*24)*.1*Math.max(0,1-tm):0;S.position.x+=(jx*.2-S.position.x)*Math.min(1,dt*22);S.rotation.z=-S.position.x*.5;
    const up=e*5.2,dr=Math.min(1,dt*(e>.05?2.2:1.4));
    for(let i=0;i<N;i++){const k=i*3,f=.17+(i%5)*.05;let x=a[k],y=a[k+1],z=a[k+2];
      // обычный снег: тихо падает и чуть покачивается; в бурю его носит по всему шару
      const tx=Math.sin(tt*.8+i)*.05+(-z*1.7+Math.sin(tt*2.3+i*1.7)*1.3)*e,tz=Math.cos(tt*.7+i*1.3)*.05+(x*1.7+Math.cos(tt*2.1+i*2.3)*1.3)*e,ty=-f+Math.sin(tt*2.7+i*2.9)*up*.42;
      V[k]+=(tx-V[k])*dr;V[k+1]+=(ty-V[k+1])*dr;V[k+2]+=(tz-V[k+2])*dr;x+=V[k]*dt;y+=V[k+1]*dt;z+=V[k+2]*dt;
      if(y<-.73){if(e>.12){y=-.72;V[k+1]=Math.random()*up*.5}else{const q=Math.random()*6.283,r=1.72*Math.sqrt(Math.random());x=Math.cos(q)*r;z=Math.sin(q)*r;y=Math.sqrt(3.4-r*r)-.02-Math.random()*.1;V[k]=V[k+2]=0;V[k+1]=-f}}
      const L=x*x+y*y+z*z;if(L>3.4){if(y<.1&&e<.12){const q=Math.random()*6.283,r=1.72*Math.sqrt(Math.random());x=Math.cos(q)*r;z=Math.sin(q)*r;y=Math.sqrt(3.4-r*r)-.02}else{const s=Math.sqrt(3.39/L);x*=s;y*=s;z*=s}}
      a[k]=x;a[k+1]=y;a[k+2]=z}sn.geometry.attributes.position.needsUpdate=true;fl.intensity=6+Math.sin(tt*9)*1.2;
    aimSun(S,0,0);const P=por()?1.55:1,k=ease(tm/4.6);lens(38,1);
    if(sh==='far')look(mix([-5.5*P,5.2,13.5*P],[-3*P,4.4,11*P],k),[0,2.7,0]);else if(sh==='side')look(mix([4.2*P,3.6,8.6*P],[2.6*P,3.3,7.6*P],k),[0,2.6,0]);else if(sh==='near')look(mix([-2.2,3.4,7.4*P],[-1,3.1,6*P],k),[0,2.6,0]);else if(sh==='near2')look(mix([1.1,2.9,5.3*P],[.5,2.6,4.4*P],k),[0,2.55,0]);else if(sh==='shake'||sh==='storm')look([0,3.2,7.6*P],[0,2.6,0]);else{const z=ease(tm/3);look(mix([0,3.1,7.2*P],[0,2.24,1.05],z*z),mix([0,2.6,0],[0,2.18,0],z))}
    gl.render(S,camera)}
  const W=window;SCN.hall=()=>{};SCN.globe=(o,t)=>{if(o.shot==='in'){b.fillStyle=`rgba(255,255,255,${Math.max(0,Math.min(1,(t-1.9)/1.1))})`;b.fillRect(0,0,VW,VH)}};
  return{hall,globe}}
