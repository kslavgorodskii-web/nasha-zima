// Страница Кирюши с прогрессом Софы. Cloudflare Worker, один файл.
// Настроить: KV-хранилище с именем DB (Bindings) и секрет PASS — пароль от страницы, от 8 знаков (Variables and Secrets).
// POST / — игра присылает прогресс. GET / — страница. GET /data — данные, только с паролем.
const GAME = 'https://kslavgorodskii-web.github.io';
const cors = { 'access-control-allow-origin': GAME, 'cache-control': 'no-store' };
const json = (v, s = 200) => new Response(JSON.stringify(v), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const num = (v, max = 1e7) => Math.max(0, Math.min(max, Math.floor(Number(v)) || 0));
const str = (v, n) => String(v ?? '').slice(0, n);
// берём только известные поля: лишнее в хранилище не попадёт
const clean = b => b.off ? { off: 1 } : {
  ch: num(b.ch, 99), cs: num(b.cs, 99), cn: num(b.cn, 99), steps: num(b.steps, 99), name: str(b.name, 60), step: str(b.step, 100),
  day: num(b.day, 99), pcs: num(b.pcs, 6), home: num(b.home, 3), word: b.word ? 1 : 0, cards: num(b.cards, 99),
  hearts: num(b.hearts), mis: num(b.mis, 999), misN: num(b.misN, 999), env: num(b.env, 999), envN: num(b.envN, 999), cats: num(b.cats, 99), our: num(b.our, 99), ourN: num(b.ourN, 99) };
// что изменилось с прошлого раза — в ленту
function news(a, b) {
  if (b.off) return a && !a.off ? ['Софа выключила показ прогресса'] : [];
  if (!a) return ['Прогресс подключён'];
  if (a.off) return ['Софа снова показывает прогресс'];
  const L = [];
  if (b.ch > a.ch) L.push(b.ch >= b.cn ? 'Прошла всю историю ♥' : `Пройдена глава ${b.ch}. Теперь «${b.name}»`);
  else if (b.ch === a.ch && b.cs > a.cs) L.push(`Глава ${b.ch + 1}: шаг ${b.cs} из ${b.steps}`);
  if (b.pcs > (b.day === a.day ? a.pcs : 0)) L.push(`Кусочки фото: ${b.pcs} из 6`);
  if (b.word && !(b.day === a.day && a.word)) L.push('Угадала слово дня');
  if (b.cards > a.cards) L.push(`Открыток: ${b.cards}`);
  if (b.mis > a.mis) L.push(`Миссий пройдено: ${b.mis} из ${b.misN}`);
  if (b.env > a.env) L.push(`Писем найдено: ${b.env} из ${b.envN}`);
  if (b.cats > a.cats) L.push(`Кис найдено: ${b.cats} из 10`);
  if (b.our > a.our) L.push(`Наших мест: ${b.our} из ${b.ourN}`);
  return L;
}
async function same(a, b) {
  const h = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
  const [x, y] = await Promise.all([h(a), h(b)]); let d = 0; for (let i = 0; i < 32; i++) d |= x[i] ^ y[i]; return d === 0;
}
export default {
  async fetch(q, env) {
    const path = new URL(q.url).pathname;
    if (q.method === 'POST' && path === '/') {
      if (q.headers.get('origin') !== GAME) return new Response('', { status: 403 });
      let b; try { const t = await q.text(); if (t.length > 1500) throw 0; b = JSON.parse(t); } catch { return new Response('', { status: 400, headers: cors }); }
      if (!b || !/^[a-f0-9]{32}$/.test(b.id)) return new Response('', { status: 400, headers: cors });
      const k = 'd:' + b.id, old = await env.DB.get(k, 'json');
      // не больше пяти телефонов, чтобы чужие не забили хранилище
      if (!old && (await env.DB.list({ prefix: 'd:', limit: 5 })).keys.length >= 5) return new Response('', { status: 429, headers: cors });
      const s = clean(b), now = Date.now(), log = [...news(old && old.s, s).map(x => [now, x]).reverse(), ...((old && old.log) || [])].slice(0, 60);
      // выключила — оставляем только эту отметку, прошлое стираем
      await env.DB.put(k, JSON.stringify(s.off ? { s, at: now, log: log.slice(0, 1) } : { s, at: now, log }));
      return new Response('ok', { headers: cors });
    }
    if (path === '/data') {
      if (!env.PASS || env.PASS.length < 8) return json({ err: 'Сначала задай секрет PASS: от 8 знаков' }, 500);
      if (!await same(decodeURIComponent(q.headers.get('x-pass') || ''), env.PASS)) return json({ err: 'Пароль не подошёл' }, 401);
      if (q.method === 'DELETE') { const id = new URL(q.url).searchParams.get('id') || ''; if (/^[a-f0-9]{32}$/.test(id)) await env.DB.delete('d:' + id); return json({ ok: 1 }); }
      const L = (await env.DB.list({ prefix: 'd:' })).keys;
      const D = await Promise.all(L.map(async x => ({ id: x.name.slice(2), ...(await env.DB.get(x.name, 'json')) })));
      return json(D.filter(d => d.at).sort((a, z) => z.at - a.at));
    }
    if (q.method === 'GET' && path === '/') return new Response(PAGE, { headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex', 'x-frame-options': 'DENY', 'referrer-policy': 'no-referrer' } });
    return new Response('', { status: 404 });
  }
};
const PAGE = `<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0b0e1c"><title>Прогресс Софы</title><style>
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0;background:#0b0e1c;color:#fff3ea;font:16px/1.45 -apple-system,system-ui,sans-serif;padding:max(20px,env(safe-area-inset-top)) 16px 40px}main{max-width:520px;margin:auto}h1{font-size:22px;margin:0 0 2px}h2{font-size:15px;margin:26px 0 8px}.m{color:#a9b0d6;font-size:14px}
.now{background:#1d1733;border:1px solid #4a3b66;border-radius:18px;padding:16px;margin-top:16px}.now b{display:block;font-size:19px;margin:2px 0}.bar{height:8px;border-radius:4px;background:#372c52;margin:12px 0 6px;overflow:hidden}.bar i{display:block;height:100%;background:#ff7f9f}
dl{margin:0}dl div{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid #262143}dt{color:#c9cdea}dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums}
ol{list-style:none;margin:0;padding:0}li{display:flex;gap:12px;padding:7px 0}li time{flex:0 0 92px;color:#a9b0d6;font-size:14px}
form{margin-top:20px;display:flex;gap:8px}input{flex:1;min-width:0;font:inherit;padding:12px;border-radius:12px;border:1px solid #4a3b66;background:#1d1733;color:inherit}button{font:inherit;padding:12px 16px;border:0;border-radius:12px;background:#ff7f9f;color:#2a0f1c;font-weight:700}.del{background:none;color:#a9b0d6;font-weight:400;font-size:14px;padding:12px 0;text-decoration:underline}
</style></head><body><main><h1>Прогресс Софы</h1><div class="m" id="msg" role="status">Введи пароль</div><form id="f"><input id="p" type="password" aria-label="Пароль" autocomplete="current-password" required><button>Открыть</button></form><div id="o"></div></main><script>
const $=i=>document.getElementById(i),K='nz_pass',E=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const when=t=>{const m=Math.round((Date.now()-t)/6e4);return m<2?'только что':m<60?m+' мин назад':new Date(t).toLocaleString('ru',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})};
async function call(o,u){return fetch(u||'/data',{...o,headers:{'x-pass':encodeURIComponent(localStorage.getItem(K)||'')}})}
async function load(){if(!localStorage.getItem(K))return;let r,d;try{r=await call();d=await r.json()}catch(e){$('msg').textContent='Нет связи, попробую ещё раз';return}
 if(!r.ok){$('msg').textContent=d.err;if(r.status===401)localStorage.removeItem(K);$('f').hidden=false;$('o').replaceChildren();return}
 $('f').hidden=true;$('msg').textContent=d.length?'Обновляется само раз в минуту':'Пока пусто. Появится, когда Софа откроет игру с интернетом';$('o').replaceChildren(...d.map((x,i)=>one(x,i,d.length)))}
function one(x,i,n){const s=x.s,w=E('section');if(n>1)w.append(E('h2','Телефон '+(i+1)));const c=E('div',null,'now');w.append(c);
 if(s.off){c.append(E('b','Показ выключен'),E('div','Софа выключила его '+when(x.at),'m'))}
 else{const end=s.ch>=s.cn;c.append(E('div','Была в игре '+when(x.at),'m'),E('b',end?'Вся история пройдена ♥':'Глава '+(s.ch+1)+'. '+s.name));if(!end){c.append(E('div',s.step?'Дальше: '+s.step:'','m'));const b=E('div',null,'bar'),f=E('i');f.style.width=(s.steps?s.cs/s.steps*100:0)+'%';b.append(f);c.append(b,E('div',s.cs+' из '+s.steps+' шагов главы','m'))}
  const l=E('dl');[...(s.day?[['Кусочки фото за день '+s.day,s.pcs+' из 6'],['Дела дома',s.home+' из 3'],['Слово дня',s.word?'угадала':'ещё нет']]:[]),['Открытки',s.cards],['Сердечки',s.hearts],['Миссии',s.mis+' из '+s.misN],['Письма',s.env+' из '+s.envN],['Кисы',s.cats+' из 10'],['Наши места',s.our+' из '+s.ourN]].forEach(([a,b])=>{const d=E('div');d.append(E('dt',a),E('dd',b));l.append(d)});w.append(E('h2','Сейчас'),l)}
 if(x.log.length){const o=E('ol');x.log.forEach(([t,v])=>{const e=E('li');e.append(E('time',when(t)),E('span',v));o.append(e)});w.append(E('h2','Что было'),o)}
 const d=E('button','Удалить этот телефон','del');d.onclick=async()=>{if(confirm('Удалить этот телефон и его историю?')){await call({method:'DELETE'},'/data?id='+x.id);load()}};w.append(d);return w}
$('f').onsubmit=e=>{e.preventDefault();localStorage.setItem(K,$('p').value);$('p').value='';load()};load();setInterval(()=>{if(!document.hidden)load()},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
</script></body></html>`;
