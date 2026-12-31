#!/usr/bin/env python3
"""Собирает gift/src.html в 3d/2026/index.html: один файл, шрифты внутри (Unbounded и Onest, лицензия OFL)."""
import base64,pathlib
R=pathlib.Path(__file__).resolve().parent;s=(R/'src.html').read_text();css=''
CY='U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116'
for n,f in(('unbounded','Unbounded'),('onest','Onest')):
    for sub,ur in(('cyrillic',CY),('latin','U+0000-00FF,U+2000-206F,U+20AC,U+2122,U+2212')):
        b=base64.b64encode((R/f'{n}-{sub}.woff2').read_bytes()).decode()
        css+=f"@font-face{{font-family:{f};font-weight:200 900;font-display:block;src:url(data:font/woff2;base64,{b}) format('woff2');unicode-range:{ur}}}\n"
assert s.count('/*FONTS*/')==1
o=R.parent/'3d/2026/index.html';o.parent.mkdir(exist_ok=True);o.write_text(s.replace('/*FONTS*/',css));print(o,o.stat().st_size)
