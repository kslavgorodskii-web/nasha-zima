// Картинка: материалы (снег искрится, асфальт влажный, тени у земли), небо, отражения и свечение огней
import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
export const phone=matchMedia('(pointer:coarse)').matches;
/* где на экране герои: x, y, глубина; w — включено */
export const seeU={value:new T.Vector4(0,0,1,0)};
const NOISE=`
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.55+vn(p*2.1+7.3)*.3+vn(p*4.3+3.1)*.15;}
`;
/* общий шейдер всех обычных материалов */
{const L=T.ShaderLib.physical,rp=(s,a,b)=>{if(!s.includes(a))throw new Error('шейдер: '+a);return s.replace(a,b)};
  L.vertexShader=rp(rp(L.vertexShader,'#include <common>','#include <common>\nvarying vec3 vWP;'),'#include <worldpos_vertex>',`#include <worldpos_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vWP=(modelMatrix*q).xyz;}`);
  let f=rp(L.fragmentShader,'#include <common>','#include <common>\nvarying vec3 vWP;\n#ifdef WATER\nuniform float wT;\n#endif\n#ifdef SEE\nuniform vec4 seeU;\n#endif\n'+NOISE+`vec3 bump_(vec3 n,float h,float k){vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2)*k;return normalize(abs(d)*n-g);}\n`);
  f=rp(f,'#include <map_fragment>',`
#ifdef SEE
/* фонарь или дерево у самой камеры и прямо перед героями тает мелкой сеточкой, без рывков */
{float z=vViewPosition.z,q=length(-vViewPosition.xy/z-seeU.xy/seeU.z),a=min(smoothstep(.9,3.,z),max(smoothstep(.12,.42,q),smoothstep(seeU.z-1.3,seeU.z-.5,z)));
#ifdef HOUSE
a=1.-clamp(seeU.w-1.,0.,1.)*(1.-max(smoothstep(.95,1.5,q),smoothstep(seeU.z-.75,seeU.z-.35,z)));
#endif
#ifdef ROOM
if(vWP.y<.1)a=1.;
#endif
a=(a-.28)/.6;if(seeU.w>0.&&a<=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}
#endif
#ifdef GROUND
{vec2 sz=vec2(textureSize(map,0)),w=vec2(vn(vWP.xz*2.6),vn(vWP.xz*2.6+31.7))-.5;vec2 q=vMapUv*sz+w*.8-.5,fr=fract(q);q=floor(q)+.5+smoothstep(.15,.85,fr);diffuseColor*=texture2D(map,clamp(q/sz,vec2(.0005),vec2(.9995)));}
#else
#include <map_fragment>
#endif`);
  f=rp(f,'#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{vec3 wn=inverseTransformDirection(normal,viewMatrix);float far_=length(vViewPosition);vec3 c=diffuseColor.rgb;float snow=0.;
#ifdef WATER
  {float t=wT;vec2 q=vWP.xz;float a=vn(q*.6+vec2(t*.12,t*.05))*.65+vn(q*1.3-vec2(t*.09,t*.14))*.35,b=vn(q*2.1-vec2(t*.2,-t*.12))*.6+vn(q*4.3+t*.2)*.4,hh=a*.5+b*.13;
  normal=bump_(normal,hh,1.-smoothstep(20.,60.,far_));wn=inverseTransformDirection(normal,viewMatrix);diffuseColor.rgb*=.65+.7*a;totalEmissiveRadiance+=diffuseColor.rgb*smoothstep(.66,.8,b*.55+a*.45)*1.4;}
#endif
#ifdef GROUND
  float lum=dot(c,vec3(.3,.6,.1)),n1=vn(vWP.xz*.28)*.65+vn(vWP.xz*.8+5.)*.35,n2=vn(vWP.xz*1.7)*.6+vn(vWP.xz*4.7)*.4,asp=1.-smoothstep(.2,.36,lum);asp*=step(c.r,c.b*1.05);
  float wet=asp*smoothstep(.44,.6,n1);snow=smoothstep(.55,.8,lum)*step(c.r,c.b);
  diffuseColor.rgb*=mix(.93+.12*n2,(.62+.4*n2)*mix(1.,.5,wet),asp);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.82,.9,1.12),asp*.6);
  roughnessFactor=mix(mix(.92,.62,asp),.1,wet);
  normal=bump_(normal,n2,(snow*.13+asp*.03*(1.-wet))*(1.-smoothstep(12.,28.,far_)));
#ifdef SHORE
  if(vWP.z>SHORE)discard;
#endif
#else
  snow=step(.6,c.g)*smoothstep(.04,.1,c.b-c.r)*smoothstep(.3,.8,wn.y);
  float side=1.-smoothstep(.45,.8,abs(wn.y));diffuseColor.rgb*=mix(1.,mix(.5,1.,smoothstep(-.05,1.1,vWP.y)),side);
  #ifdef CITY
  diffuseColor.rgb*=mix(vec3(1.),vec3(.62,.68,.86),smoothstep(3.2,11.,vWP.y)*side);
  #endif
#endif
  if(snow>.01&&far_<26.){vec2 g0=vWP.xz*34.+vWP.y*17.,g=floor(g0);float h=h21(g+.37),rr=length(fract(g0)-vec2(.3+.4*fract(h*77.),.3+.4*fract(h*131.)));float s=step(.985,h)*(1.-smoothstep(.12,.3,rr))*pow(max(0.,sin(h*9000.+dot(cameraPosition,vec3(1.9,2.3,1.7))+far_*.6)),14.);totalEmissiveRadiance+=vec3(.8,.9,1.2)*s*snow*2.2*(1.-smoothstep(12.,26.,far_));}
  float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
#ifdef HERO
  totalEmissiveRadiance+=(diffuseColor.rgb*.75+.04)*vec3(.7,.82,1.25)*fr*.75;
#else
  #ifndef GROUND
  totalEmissiveRadiance+=diffuseColor.rgb*vec3(.5,.62,1.)*fr*.16;
  #endif
#endif
}`);
  L.fragmentShader=f}
/* живая вода: рябь бежит сама */
const wT={value:0};export function water(col,o={}){const m=new T.MeshStandardMaterial({color:col,roughness:.16,metalness:.1,envMapIntensity:.8,...o});m.defines={STANDARD:'',WATER:1};m.onBeforeCompile=q=>{q.uniforms.wT=wT};return m}
export const waterTick=()=>{wT.value=performance.now()/1000%1000};
/* небо: переход цвета, звёзды, луна, облака, подсвеченные городом */
export function sky(o={}){const m=new T.Mesh(new T.SphereGeometry(110,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{t:{value:0},a:{value:new T.Color(o.top||'#070c26')},b:{value:new T.Color(o.mid||'#1d2a66')},c:{value:new T.Color(o.low||'#4a4585')},md:{value:new T.Vector3(...(o.moon||[-.42,.42,-.8])).normalize()}},
  vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 d;uniform float t;uniform vec3 a,b,c,md;${NOISE}
void main(){vec3 n=normalize(d);float y=n.y;vec3 k=mix(c,b,smoothstep(-.02,.26,y));k=mix(k,a,smoothstep(.2,.85,y));
vec2 q=vec2(atan(n.x,n.z)*32.,asin(clamp(y,-1.,1.))*38.);vec2 id=floor(q),f=fract(q)-.5;float h=h21(id);vec2 off=(vec2(h21(id+3.1),h21(id+8.7))-.5)*.6;float s=smoothstep(.09*h+.03,0.,length(f-off))*step(.72,h);k+=vec3(.8,.88,1.)*s*(.6+.4*sin(t*2.+h*80.))*smoothstep(.04,.3,y)*1.5;
float cl=fb(vec2(atan(n.x,n.z)*3.+t*.01,y*9.));cl=smoothstep(.5,.82,cl)*smoothstep(.0,.12,y)*(1.-smoothstep(.3,.65,y));k=mix(k,c*1.15+.02,cl*.45);
float m=dot(n,md);k+=vec3(1.,.95,.82)*(smoothstep(.9985,.99885,m)*(1.5+.5*vn(n.xy*70.))+pow(max(m,0.),260.)*.35+pow(max(m,0.),24.)*.1);
gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));m.frustumCulled=false;m.renderOrder=-10;m.onBeforeRender=(r,s,cam)=>{m.material.uniforms.t.value=performance.now()/1000;m.position.copy(cam.position);m.updateMatrixWorld();m.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse,m.matrixWorld)};return m}
/* отражения: крошечный вечерний город вокруг, снятый один раз */
const envs={};export function env(gl,kind){return envs[kind]??=(()=>{const S=new T.Scene(),warm=kind==='in',box=(w,h,d,x,y,z,c,k)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);S.add(m)};
  box(60,40,60,0,12,0,warm?'#6a4a3c':'#26336e',warm?.7:.75);box(58,1,58,0,-7,0,warm?'#5a3a28':'#59659a',.5);if(warm){box(8,8,1,-12,6,-26,'#ffd8a0',6);box(8,8,1,14,6,-26,'#ffb070',5);box(14,1,14,0,30,0,'#ffe8c8',5)}
  else for(let i=0;i<22;i++){const a=i/22*6.283,r=24;box(3.2,2.4+i%3,.6+i%2*2,Math.cos(a)*r,-2+(i*5%4)*3.2,Math.sin(a)*r,['#ffc070','#ffdc9a','#ff9a70','#ff7fa8','#8fc0ff'][i%5],i%3?2.5:5)}
  const p=new T.PMREMGenerator(gl),t=p.fromScene(S,.03).texture;p.dispose();return t})()}
/* ---- свечение, тон и виньетка ---- */
export function post(gl){const base=gl.render.bind(gl),X=gl.extensions,can=gl.capabilities.isWebGL2&&(X.has('EXT_color_buffer_float')||X.has('EXT_color_buffer_half_float'));
  const V='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',cam=new T.OrthographicCamera(-1,1,1,-1,0,1),sc=new T.Scene(),qd=new T.Mesh(new T.BufferGeometry());qd.geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));qd.geometry.setAttribute('uv',new T.Float32BufferAttribute([0,0,2,0,0,2],2));qd.frustumCulled=false;sc.add(qd);
  const mk=(fs,un,o={})=>new T.ShaderMaterial({vertexShader:V,fragmentShader:'varying vec2 u;'+fs,uniforms:un,depthTest:false,depthWrite:false,toneMapped:false,...o});
  const down=mk(`uniform sampler2D s;uniform vec2 p;uniform float th;void main(){vec3 c=(texture2D(s,u+p*vec2(-1,-1)).rgb+texture2D(s,u+p*vec2(1,-1)).rgb+texture2D(s,u+p*vec2(-1,1)).rgb+texture2D(s,u+p).rgb)*.25;c=min(c,vec3(12.));if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.2,l);}gl_FragColor=vec4(c,1.);}`,{s:{value:null},p:{value:new T.Vector2()},th:{value:0}});
  const up=mk(`uniform sampler2D s;uniform vec2 p;void main(){vec3 c=texture2D(s,u).rgb*4.;c+=(texture2D(s,u+vec2(p.x,0)).rgb+texture2D(s,u-vec2(p.x,0)).rgb+texture2D(s,u+vec2(0,p.y)).rgb+texture2D(s,u-vec2(0,p.y)).rgb)*2.;c+=texture2D(s,u+p).rgb+texture2D(s,u-p).rgb+texture2D(s,u+vec2(p.x,-p.y)).rgb+texture2D(s,u+vec2(-p.x,p.y)).rgb;gl_FragColor=vec4(c/16.,1.);}`,{s:{value:null},p:{value:new T.Vector2()}},{blending:T.AdditiveBlending,transparent:true});
  const fin=mk(`uniform sampler2D s,b;uniform float k;void main(){gl_FragColor=vec4(texture2D(s,u).rgb+texture2D(b,u).rgb*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
vec3 c=gl_FragColor.rgb;c=mix(c,c*c*(3.-2.*c),.5);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.16);c+=mix(vec3(-.012,-.004,.022),vec3(.018,.004,-.016),smoothstep(.1,.8,l));vec2 q=u-.5;c*=1.-smoothstep(.16,.62,dot(q,q)*1.25)*.55;c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`,{s:{value:null},b:{value:null},k:{value:.5}},{toneMapped:true});
  let main=null,ch=[],W=0,H=0;const sz=new T.Vector2(),pass=(m,t)=>{qd.material=m;gl.setRenderTarget(t);base(sc,cam)};
  /* сколько бы огней ни было в сцене, для видеочипа их всегда поровну: иначе при каждой новой сцене он заново готовит материалы и картинка замирает */
  const LN=phone?5:6,even=S=>{let q=S.userData.pl;if(!q||++q.n%120===0||q.c!==S.children.length){const a=[];S.traverse(o=>{if(o.isPointLight&&!o.userData.pad)a.push(o)});if(!q){q=S.userData.pl={n:0,p:[]};for(let i=0;i<LN;i++){const l=new T.PointLight('#000000',0,1);l.userData.pad=1;S.add(l);q.p.push(l)}}q.a=a;q.c=S.children.length}
    let k=0;for(const l of q.a){let v=1;for(let o=l;o&&o!==S;o=o.parent)if(!o.visible){v=0;break}k+=v}q.p.forEach((l,i)=>{l.visible=i<LN-k})};
  gl.info.autoReset=false;const Q={can,s:phone?2:4,n:4,on:can,bloom:.3};let fr=0;
  gl.render=(S,c)=>{if(gl.getRenderTarget()!==null){base(S,c);return}waterTick();gl.info.reset();even(S);S.userData.cull&&S.userData.cull(c);/* на телефоне тени обновляются через кадр */if(phone){const n=gl.shadowMap;n.autoUpdate=false;n.needsUpdate=S!==gl._S||!(fr++&1);gl._S=S}if(!Q.on){base(S,c);return}gl.getDrawingBufferSize(sz);
    if(sz.x!==W||sz.y!==H||!main||Q.re){Q.re=0;W=sz.x;H=sz.y;main&&main.dispose();ch.forEach(t=>t.dispose());main=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:Q.s});ch=[];let w=W,h=H;for(let i=0;i<Q.n;i++){w=Math.max(2,w>>(i?1:2));h=Math.max(2,h>>(i?1:2));ch.push(new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,depthBuffer:false}))}}
    gl.setRenderTarget(main);/* все материалы сцены готовим разом, даже те, что сейчас за спиной: потом на ходу не будет рывков */if(!S.userData.wm){S.userData.wm=1;gl.compile(S,c)}base(S,c);const ac=gl.autoClear;let src=main;ch.forEach((t,i)=>{down.uniforms.s.value=src.texture;i?down.uniforms.p.value.set(.5/t.width,.5/t.height):down.uniforms.p.value.set(1/W,1/H);down.uniforms.th.value=i?0:1;pass(down,t);src=t});
    gl.autoClear=false;for(let i=ch.length-1;i>0;i--){up.uniforms.s.value=ch[i].texture;up.uniforms.p.value.set(1/ch[i].width,1/ch[i].height);pass(up,ch[i-1])}gl.autoClear=ac;
    fin.uniforms.s.value=main.texture;fin.uniforms.b.value=ch[0].texture;fin.uniforms.k.value=Q.bloom*(S.userData.bloom??1);pass(fin,null)};
  return Q}
