// Шифрует фотки из private/photos/ в 3d/p/*.bin. Сами фотки и секретное слово в git не попадают.
// Запуск: node 3d/photos.mjs   (слово лежит в private/секретное-слово.txt; поменял слово — запусти ещё раз)
import fs from 'node:fs';import path from 'node:path';import {webcrypto as W,randomInt} from 'node:crypto';
const root=path.resolve(import.meta.dirname,'..'),src=path.join(root,'private/photos'),out=path.join(root,'3d/p'),wf=path.join(root,'private/секретное-слово.txt');
const L='снег чай мост лес луна море кот звезда шарф парк булка кекс сани лампа письмо поезд каток мишка перо волна облако ветка пирог свеча окно ключ якорь лодка гора река песок ракушка дождь зонт клён липа вишня груша мёд сыр хлеб тыква лиса сова ёжик белка заяц панда тигр кит краб чайка голубь пчела улей мак роза ирис мята укроп перец банан лимон киви'.split(' ');
if(!fs.existsSync(wf))fs.writeFileSync(wf,[0,0,0].map(()=>L[randomInt(L.length)]).join(' ')+' '+String(randomInt(1e6)).padStart(6,'0')+'\n');
export const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]/g,'');
const word=norm(fs.readFileSync(wf,'utf8'));if(word.length<10)throw new Error('слово слишком короткое: нужно хотя бы 10 букв и цифр');
fs.mkdirSync(out,{recursive:true});for(const f of fs.readdirSync(out))if(f.endsWith('.bin'))fs.unlinkSync(path.join(out,f));
// соль одна и та же: добавили фотку — вводить слово заново не надо
const sf=path.join(root,'private/salt.bin');if(!fs.existsSync(sf))fs.writeFileSync(sf,W.getRandomValues(new Uint8Array(16)));
const salt=new Uint8Array(fs.readFileSync(sf)),base=await W.subtle.importKey('raw',new TextEncoder().encode(word),'PBKDF2',false,['deriveKey']);
const key=await W.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},base,{name:'AES-GCM',length:256},false,['encrypt']);
const enc=async(n,b)=>{const iv=W.getRandomValues(new Uint8Array(12));fs.writeFileSync(path.join(out,n+'.bin'),Buffer.concat([salt,iv,Buffer.from(await W.subtle.encrypt({name:'AES-GCM',iv},key,b))]))};
// убираем из jpg всё лишнее: место съёмки, телефон, дату
const strip=b=>{const o=[b.subarray(0,2)];let i=2;while(i<b.length&&b[i]===255&&b[i+1]!==0xDA){const n=2+b.readUInt16BE(i+2),m=b[i+1];if(!(m===0xE1||m>=0xE3&&m<=0xEF&&m!==0xEE||m===0xFE))o.push(b.subarray(i,i+n));i+=n}o.push(b.subarray(i));return Buffer.concat(o)};
const list=[];for(const f of fs.readdirSync(src).filter(f=>/^(\d+|frame)\.jpg$/.test(f))){const n=f.replace('.jpg','');await enc(n,strip(fs.readFileSync(path.join(src,f))));list.push(n)}
await enc('ok',Buffer.from('ok'));fs.writeFileSync(path.join(out,'list.json'),JSON.stringify(list)+'\n');console.log('готово:',list.join(', '));
