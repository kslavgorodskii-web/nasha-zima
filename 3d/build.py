"""Собирает 3D-версию из 2D-игры: вся логика берётся из game/index.html, рисование подменяют модули js/*.js"""
import pathlib,shutil
R=pathlib.Path(__file__).resolve().parent;G=R.parent/'game'
s=(G/'index.html').read_text()
# миссии и новые игры лежат отдельным файлом; в 3D-версию вшиваем внутрь, чтобы обновлялось всё разом
assert s.count('<script src="more.js"></script>')==1;s=s.replace('<script src="more.js"></script>','<script>\n'+(G/'more.js').read_text()+'</script>')
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:60],s.count(a));s=s.replace(a,b)
# названия больших зданий есть на 3D-вывесках; плоские 2D-надписи вылезали из-под домов на дорогу
for t in("'СТАРШАЯ ГИМНАЗИЯ · 10–11',sx+124,sy-8,'#fff3cf',6","'МЛАДШАЯ ГИМНАЗИЯ · ВРУЧЕНИЕ',sx+124,sy-8,'#fff3cf',6","'ГОРОДСКАЯ ДУМА',ix0+dw/2,dy+4,'#fff3cf',5","'ВОКЗАЛ',155,sy+28,'#3a2a24',6","'ЦЕНТРАЛЬНЫЙ РЫНОК',(ix0+mx1)>>1,iy1-6,'#3a2a24',5","'ТЕАТР',cx,iy0+18,'#3a2a24',8"):rep(f"txt(w,{t});","")
# размеры машины как у 3D-модели
rep("c.h?{x:c.x-35,y:c.y-15,w:70,h:17}:{x:c.x-15,y:c.y-28,w:30,h:30};","c.h?{x:c.x-33,y:c.y-26,w:66,h:33}:{x:c.x-15,y:c.y-51,w:30,h:69};")
for f in('facadeOld','facade'):
    rep(f"function {f}(x,y,wd,F,main){{",f"function {f}(x,y,wd,F,main){{(BM.fac=BM.fac||[]).push([x,y,wd,F,main?1:0]);")
rep("if(L>0)b.fillRect(0,0,L,VH);if(Rr<VW)b.fillRect(Rr,0,VW-Rr,VH)}","}")
rep("if(scene==='room'||M.id==='sochi')return;b.fillRect(Math.round(f.x)","return;b.fillRect(Math.round(f.x)")
rep("#c{position:absolute;","#gl{position:fixed;inset:0;width:100%;height:100%}#c{position:absolute;")
rep('<canvas id="c"></canvas>','<canvas id="gl"></canvas><canvas id="c"></canvas>')
# слой с надписями не чётче двойного: тройной ничего не добавляет, а рисовать его вдвое дольше
rep("const w=innerWidth,h=innerHeight,dpr=devicePixelRatio||1,dw=","const w=innerWidth,h=innerHeight,dpr=Math.min(2,devicePixelRatio||1),dw=")
# версия в адресе каждого модуля, чтобы браузер не брал старые файлы из кеша
import hashlib,json
V={f.name:hashlib.md5(f.read_bytes()).hexdigest()[:8] for f in sorted((R/'js').glob('*.js'))}
imp=json.dumps({'imports':{f'./js/{n}':f'./js/{n}?v={v}' for n,v in V.items()}})
rep('</body>',f'<script type="importmap">{imp}</script>\n<script type="module" src="js/main.js?v={V["main.js"]}"></script>\n</body>')
# пока 3D не загрузилось, игру не начать: иначе на медленном интернете открывалась старая 2D-картинка
rep('</body>','''<script>
{const b=document.getElementById('start'),ok=()=>document.body.classList.contains('d3');let w=0,bad=0;b.addEventListener('click',e=>{if(ok())return;e.stopImmediatePropagation();e.preventDefault();if(bad){location.reload();return}if(w)return;b.textContent='Загружаю…';const t0=Date.now();w=setInterval(()=>{if(ok()){clearInterval(w);w=0;bad=0;resume()}else if(!bad&&Date.now()-t0>25000){bad=1;b.textContent='Ещё раз'}},150)},true)}
</script>
</body>''')
# номер версии: игра сверяет его с сайтом и сама берёт новую (см. fresh ниже)
ver=hashlib.md5(s.encode()).hexdigest()[:10]
rep('</body>','''<script>
/* вернулись в игру, а на сайте новая версия — сохраняемся и перезапускаемся, один раз на версию и не посреди сцены */
{const VER='%s';let ask=0;const fresh=async()=>{if(document.hidden||Date.now()-ask<20000)return;ask=Date.now();try{const r=await fetch('version.txt',{cache:'no-store'});if(!r.ok)return;const v=(await r.text()).trim();if(!/^[0-9a-f]{10}$/.test(v)||v===VER||sessionStorage.nz_ver===v)return;if(scene!=='title'&&(MORE.on()||MG||CS||dCur||busy||choiceOpen||cardOpen||pose||CAFE))return;sessionStorage.nz_ver=v;posSave();location.reload()}catch(e){}};
document.addEventListener('visibilitychange',fresh);addEventListener('pageshow',fresh);setInterval(()=>{if(scene==='title')fresh()},60000)}/* посреди прогулки сама не перезапускается */
</script>
</body>'''%ver)
(R/'version.txt').write_text(ver+'\n')
(R/'index.html').write_text(s)
for f in G.iterdir():
    if f.is_file() and f.name not in('index.html','more.js'):shutil.copy(f,R/f.name)
# список файлов для игры без интернета: имя → отпечаток. Модули — вместе с номером версии в адресе
h=lambda f:hashlib.md5(f.read_bytes()).hexdigest()[:10]
F={n:h(R/n) for n in('index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png')}
F.update({f'js/{n}?v={v}':v for n,v in V.items()});F.update({f'p/{f.name}':h(f) for f in sorted((R/'p').iterdir()) if f.suffix in('.bin','.json')})
NET=sorted({u for f in [R/'index.html',*(R/'js').glob('*.js')] for u in __import__('re').findall(r'''https://(?:cdn\.jsdelivr\.net|fonts\.googleapis\.com)/[^'"` )]+''',f.read_text())})
w=(G/'sw.js').read_text();a="const V='',FILES={},NET=[];";assert w.count(a)==1
(R/'sw.js').write_text(w.replace(a,f"const V='{ver}',FILES={json.dumps(F)},NET={json.dumps([u.replace('&amp;','&') for u in NET])};"))
print('3d/index.html',len(s),'· без интернета:',len(F),'файлов +',len(NET))
