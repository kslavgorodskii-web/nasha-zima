// Наша зима без интернета: после одного запуска в сети вся игра лежит на устройстве
/* FILES — все файлы игры и их отпечатки, вместе с движком и шрифтом. Список подставляет 3d/build.py */
const V='1923f46933',FILES={"index.html": "82117563ec", "manifest.webmanifest": "36c197fba1", "icon-192.png": "8ddfb93b0c", "icon-512.png": "1c35820699", "apple-touch-icon.png": "8e2fb9a734", "js/city.js?v=e638c003": "e638c003", "js/core.js?v=cb76b8e1": "cb76b8e1", "js/east.js?v=1bdd9470": "1bdd9470", "js/flat.js?v=e21eb725": "e21eb725", "js/games.js?v=6f87bb3a": "6f87bb3a", "js/home.js?v=907f09e5": "907f09e5", "js/houses.js?v=5019f8b3": "5019f8b3", "js/kex.js?v=0cf85bc4": "0cf85bc4", "js/look.js?v=355076fd": "355076fd", "js/main.js?v=5448d795": "5448d795", "js/moscow.js?v=20be0d1f": "20be0d1f", "js/ours.js?v=2f8ce891": "2f8ce891", "js/places.js?v=686320b2": "686320b2", "js/rides.js?v=7771c87f": "7771c87f", "js/rostov.js?v=9da0c0c8": "9da0c0c8", "js/scenes.js?v=c6d0beb8": "c6d0beb8", "js/story.js?v=e2ebe054": "e2ebe054", "js/taxi.js?v=f4a8860a": "f4a8860a", "p/10.bin": "1c93b28655", "p/12.bin": "1090a3d4ca", "p/15.bin": "71cd66b4c4", "p/18.bin": "6bb24ac4db", "p/3.bin": "e9d04fcf4c", "p/4.bin": "e95f2bb0d8", "p/6.bin": "3072a7f987", "p/7.bin": "8f3319d8b6", "p/8.bin": "9a7e4d6894", "p/9.bin": "5163a15884", "p/frame.bin": "6b662e9952", "p/list.json": "065f116962", "p/ok.bin": "075b1d30b7", "lib/font-cyrillic.woff2": "71d4044861", "lib/font-extra.woff2": "c16e283a6d", "lib/font-latin.woff2": "2e0c155ba0", "lib/three.module.js": "a762b8588c"};
const C='nasha-zima-v2',MARK='gotovo',at=u=>new URL(u,self.registration.scope).href,key=u=>at(u.split('?')[0])+'?h='+FILES[u];
const tell=async m=>(await self.clients.matchAll({includeUncontrolled:true})).forEach(c=>c.postMessage(m));
/* связь моргнула — пробуем ещё, а не бросаем всё сохранение */
const good=async(u,o,n=3)=>{try{const r=await fetch(u,o);if(!r.ok)throw new Error(r.status+' '+u);return r}catch(e){if(n<=1)throw e;await new Promise(r=>setTimeout(r,1500));return good(u,o,n-1)}};
async function load(){const c=await caches.open(C),L=Object.keys(FILES),all=L.length;let n=0;const step=()=>tell({off:++n,all});
  const one=async u=>{if(!await c.match(key(u)))await c.put(key(u),await good(at(u),{cache:'no-cache'}));step()};
  const Q=L.map(u=>()=>one(u));await Promise.all([0,1,2,3].map(async()=>{while(Q.length)await Q.shift()()}))}
self.addEventListener('install',e=>e.waitUntil(load().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(C),keep=new Set(Object.keys(FILES).map(key));
  for(const k of await c.keys())if(!keep.has(k.url))await c.delete(k);
  await c.put(at(MARK),new Response(V));for(const k of await caches.keys())if(k==='nasha-zima-v1')await caches.delete(k);await self.clients.claim();tell({ready:V})})()));
/* сначала сеть, но недолго: на плохом интернете через 3 секунды берём то, что на устройстве */
const quick=(req,u)=>new Promise((ok,no)=>{let done=0;const mem=()=>caches.open(C).then(c=>c.match(key(u))),t=setTimeout(async()=>{const m=await mem();if(m&&!done){done=1;ok(m)}},3000);
  fetch(req,{cache:'no-cache'}).then(async r=>{clearTimeout(t);if(done)return;const m=r.ok?null:await mem();done=1;ok(m||r)},async e=>{clearTimeout(t);if(done)return;const m=await mem();done=1;m?ok(m):no(e)})});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const S=self.registration.scope;
  if(!q.url.startsWith(S))return;
  const f=q.url.slice(S.length).split('#')[0],path=f.split('?')[0];
  if(q.mode==='navigate'){if(path===''||path==='index.html')e.respondWith(quick(q.url,'index.html'));return}
  if(path==='p/list.json'&&FILES[path]){e.respondWith(quick(q.url,path));return}
  const id=FILES[f]?f:FILES[path]?path:null;if(id)e.respondWith(caches.open(C).then(c=>c.match(key(id))).then(m=>m||fetch(q)))});
