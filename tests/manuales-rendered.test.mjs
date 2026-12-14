import assert from 'node:assert/strict';
import test from 'node:test';
import {JSDOM} from 'jsdom';
const origin=process.env.CHESPANISH_TEST_ORIGIN;
const words=(text)=>text.split(/\s+/).filter((word)=>/\p{L}/u.test(word)).length;
const get=async(path)=>{const response=await fetch(origin+path);assert.equal(response.status,200,path);return new JSDOM(await response.text());};
const indexable=(d,path)=>{assert.equal(d.querySelectorAll('h1').length,1,path);assert.equal(d.querySelector('link[rel="canonical"]').href,'https://spanishcue.com'+path);assert.doesNotMatch(d.querySelector('meta[name="robots"]')?.content??'',/noindex/);};

test('manual index lists the series with our own cards and links every live unit',async()=>{
 const dom=await get('/manuales');const d=dom.window.document;indexable(d,'/manuales');
 const main=d.querySelector('main');assert.match(main.textContent,/Aula Internacional Plus/);assert.match(main.textContent,/Nuevo Prisma/);assert.match(main.textContent,/Bitácora/);
 assert.equal(main.querySelectorAll('img').length,0);
 for(let n=1;n<=9;n++)assert.ok(main.querySelector(`a[href="/aula-internacional/plus-1/unidad-${n}"]`),`unidad ${n}`);
 dom.window.close();
});

for(const n of [1,5,9])test(`unit page: 400+ words, 3 fichas, game, error, source and non-affiliation: unidad ${n}`,async()=>{
 const path=`/aula-internacional/plus-1/unidad-${n}`;const dom=await get(path);const d=dom.window.document;indexable(d,path);
 const main=d.querySelector('main');assert.ok(words(main.textContent)>=400,`${words(main.textContent)} words`);
 assert.equal(main.querySelectorAll('[data-unidad-ficha]').length,3);
 for(const a of main.querySelectorAll('[data-unidad-ficha] a')){const r=await fetch(origin+a.getAttribute('href'));assert.equal(r.status,200,a.getAttribute('href'));}
 assert.match(main.textContent,/Juego de conversación/);assert.match(main.textContent,/Error típico/);
 const source=main.querySelector('[data-fuente]');assert.ok(source);assert.match(source.textContent,/no está afiliado/);assert.ok(source.querySelector('a[href^="https://"]'));
 if(n!==8)assert.match(main.querySelector('table').textContent,/vos/);
 dom.window.close();
});

test('unknown unit is a 404',async()=>{assert.equal((await fetch(origin+'/aula-internacional/plus-1/unidad-99')).status,404);});

test('solucionario: every answer with its explanation, linked from the ficha and back',async()=>{
 const path='/solucionario/la-galeria-de-los-articulos';const dom=await get(path);const d=dom.window.document;indexable(d,path);
 const main=d.querySelector('main');const items=main.querySelectorAll('[data-solucion]');assert.ok(items.length>=8,`${items.length} answers`);
 for(const item of items)assert.match(item.textContent,/Respuesta:/);
 assert.ok(main.querySelector('a[href="/material-ele/fichas-gratis/la-galeria-de-los-articulos"]'));
 assert.doesNotMatch(main.textContent,/\[\[|\*\*/);
 dom.window.close();
 const ficha=await get('/material-ele/fichas-gratis/la-galeria-de-los-articulos');
 assert.ok(ficha.window.document.querySelector(`[data-ficha-solucionario] a[href="${path}"]`));ficha.window.close();
});
