// Наша зима без интернета: после одного запуска в сети вся игра лежит на устройстве
/* FILES — все файлы игры и их отпечатки, NET — движок и шрифт с чужих сайтов. Список подставляет 3d/build.py */
const V='',FILES={},NET=[];
const C='nasha-zima-v2',MARK='gotovo',at=u=>new URL(u,self.registration.scope).href,key=u=>at(u.split('?')[0])+'?h='+FILES[u];
const tell=async m=>(await self.clients.matchAll({includeUncontrolled:true})).forEach(c=>c.postMessage(m));
const good=async(u,o)=>{const r=await fetch(u,o);if(!r.ok)throw new Error(r.status+' '+u);return r};
async function load(){const c=await caches.open(C),L=Object.keys(FILES),all=L.length+NET.length;let n=0;const step=()=>tell({off:++n,all});
  const one=async u=>{if(!await c.match(key(u)))await c.put(key(u),await good(at(u),{cache:'no-cache'}));step()};
  const net=async u=>{let r=await c.match(u);if(!r){r=await good(u,{mode:'cors'});await c.put(u,r.clone())}
    /* шрифт: внутри описания адреса самих файлов */if(u.includes('fonts.googleapis'))for(const m of(await r.text()).matchAll(/url\((https:[^)]+)\)/g))if(!await c.match(m[1]))await c.put(m[1],await good(m[1],{mode:'cors'}));step()};
  const Q=[...L.map(u=>()=>one(u)),...NET.map(u=>()=>net(u))];await Promise.all([0,1,2,3].map(async()=>{while(Q.length)await Q.shift()()}))}
self.addEventListener('install',e=>e.waitUntil(load().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(C),keep=new Set(Object.keys(FILES).map(key));
  for(const k of await c.keys())if(k.url.startsWith(self.registration.scope)&&!keep.has(k.url))await c.delete(k);
  await c.put(at(MARK),new Response(V));for(const k of await caches.keys())if(k==='nasha-zima-v1')await caches.delete(k);await self.clients.claim();tell({ready:V})})()));
/* сначала сеть, но недолго: на плохом интернете через 3 секунды берём то, что на устройстве */
const quick=(req,u)=>new Promise((ok,no)=>{let done=0;const mem=()=>caches.open(C).then(c=>c.match(key(u))),t=setTimeout(async()=>{const m=await mem();if(m&&!done){done=1;ok(m)}},3000);
  fetch(req,{cache:'no-cache'}).then(async r=>{clearTimeout(t);if(done)return;const m=r.ok?null:await mem();done=1;ok(m||r)},async e=>{clearTimeout(t);if(done)return;const m=await mem();done=1;m?ok(m):no(e)})});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url),S=self.registration.scope;
  if(!q.url.startsWith(S)){if(NET.includes(q.url)||u.host==='fonts.gstatic.com')e.respondWith(caches.open(C).then(c=>c.match(q.url)).then(m=>m||fetch(q)));return}
  const f=q.url.slice(S.length).split('#')[0],path=f.split('?')[0];
  if(q.mode==='navigate'){if(path===''||path==='index.html')e.respondWith(quick(q.url,'index.html'));return}
  if(path==='p/list.json'&&FILES[path]){e.respondWith(quick(q.url,path));return}
  const id=FILES[f]?f:FILES[path]?path:null;if(id)e.respondWith(caches.open(C).then(c=>c.match(key(id))).then(m=>m||fetch(q)))});
