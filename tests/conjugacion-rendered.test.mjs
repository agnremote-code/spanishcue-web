import assert from 'node:assert/strict';
import test from 'node:test';
import {JSDOM} from 'jsdom';
const origin=process.env.CHESPANISH_TEST_ORIGIN || 'http://127.0.0.1:8787';

for(const [path,h1] of [['/conjugacion/irregulares/indefinido','Verbos irregulares en pretérito indefinido'],['/conjugacion/irregulares','Verbos irregulares en español por tiempo'],['/conjugacion','Conjugación de verbos en español'],['/conjugacion/tener','Conjugación del verbo tener'],['/conjugacion/oir','Conjugación del verbo oír'],['/conjugacion/so%C3%B1ar','Conjugación del verbo soñar'],['/conjugacion/hablar','Conjugación del verbo hablar']])test(`conjugation page serves indexable Spanish HTML: ${path}`,async()=>{
 const response=await fetch(origin+path);assert.equal(response.status,200);
 assert.equal(response.headers.get('cache-control'),'public, max-age=0, must-revalidate');assert.ok(!response.headers.has('set-cookie'));
 const d=new JSDOM(await response.text()).window.document;
 assert.equal(d.documentElement.lang,'es');
 assert.equal(d.querySelector('h1').textContent,h1);assert.equal(d.querySelectorAll('h1').length,1);
 assert.equal(d.querySelector('link[rel="canonical"]').href,'https://spanishcue.com'+path);
 // Batch N2 of the SEO plan: one table per verb stays available but out of the index; the hub and the irregular guides stay indexable.
 const verbTable=path!=='/conjugacion'&&!path.startsWith('/conjugacion/irregulares');
 if(verbTable){assert.match(d.querySelector('meta[name="robots"]').content,/noindex/);assert.equal(response.headers.get('x-robots-tag'),'noindex, follow');}
 else assert.ok(!d.querySelector('meta[name="robots"]')?.content.includes('noindex'));
 assert.ok(d.querySelector('script[type="application/ld+json"]'));
 assert.ok(d.querySelector('form[action="/buscar-verbo"] input[name="v"]'));
 if(path.startsWith('/conjugacion/irregulares'))assert.ok(d.querySelectorAll('a[href^="/conjugacion/"]').length>=9);
 else if(path!=='/conjugacion'){
  assert.equal(d.querySelectorAll('[id="ejercicio"] input[type="text"]').length,12);
  assert.ok(d.querySelectorAll('table').length>=16,'every tense has its table');
 }else assert.ok(d.querySelectorAll('a[href^="/conjugacion/"]').length>=1200);
});
test('tener marks its irregular forms and links its compounds',async()=>{
 const html=await (await fetch(origin+'/conjugacion/tener')).text();
 const d=new JSDOM(html).window.document;
 const marked=[...d.querySelectorAll('td[class]')].map(td=>td.textContent);
 assert.ok(marked.includes('tengo')&&marked.includes('tuve')&&marked.includes('tendré'));
 assert.ok(!marked.includes('tenemos'));
 assert.ok(d.querySelector('a[href="/conjugacion/mantener"]'));
});
test('an unknown verb is a 404 and the search box redirects',async()=>{
 assert.equal((await fetch(origin+'/conjugacion/xyzar')).status,404);
 const found=await fetch(origin+'/buscar-verbo?v=Tener',{redirect:'manual'});
 assert.equal(found.status,302);assert.equal(new URL(found.headers.get('location')).pathname,'/conjugacion/tener');
 const missing=await fetch(origin+'/buscar-verbo?v=zzz',{redirect:'manual'});
 assert.equal(new URL(missing.headers.get('location')).pathname,'/conjugacion');
});
test('exercise and verb pages carry the inline newsletter form and the popular-links block',async()=>{
 for(const path of ['/material-ele/ejercicio/negacion','/conjugacion/tener']){
  const d=new JSDOM(await (await fetch(origin+path)).text()).window.document;
  assert.ok(d.querySelector('section[aria-label="Newsletter de SpanishCue"] input[type="email"]'),path);
  assert.ok(d.querySelector('nav[aria-label="Material ELE más usado"] a[href="/material-ele/guia/materiales-para-ensenar-espanol"]'),path);
  assert.ok(d.querySelector('nav[aria-label="Material ELE más usado"] a[href="/material-ele/formatos/comprension-auditiva/a1"]'),path);
 }
});
for(const [path,h1] of [['/spanish-verbs','Spanish verb conjugation'],['/spanish-verbs/tener','Tener conjugation'],['/spanish-verbs/so%C3%B1ar','Soñar conjugation']])test(`English verb page: ${path}`,async()=>{
 const response=await fetch(origin+path);assert.equal(response.status,200);assert.ok(!response.headers.has('set-cookie'));
 const d=new JSDOM(await response.text()).window.document;
 assert.equal(d.querySelector('h1').textContent,h1);
 assert.equal(d.querySelector('link[rel="canonical"]').href,'https://spanishcue.com'+path);
 assert.equal(d.querySelector('link[rel="alternate"][hreflang]'),null);
 assert.match(d.querySelector('meta[name="robots"]').content,/noindex/);
 assert.equal(response.headers.get('x-robots-tag'),'noindex, follow');
});
test('Spanish verb page no longer declares the noindexed English twin',async()=>{
 const d=new JSDOM(await (await fetch(origin+'/conjugacion/tener')).text()).window.document;
 assert.equal(d.querySelector('link[rel="alternate"][hreflang="en"]'),null);
});
test('every verb page offers the embed code with a visible credit link outside the iframe',async()=>{
 const d=new JSDOM(await (await fetch(origin+'/conjugacion/tener')).text()).window.document;
 const code=d.querySelector('[id="insertar"] textarea')?.value??d.querySelector('[id="insertar"] textarea')?.textContent??'';
 assert.match(code,/<iframe src="https:\/\/spanishcue\.com\/embed\/conjugador\?v=tener"/);
 assert.match(code,/<\/iframe>\n<p><a href="https:\/\/spanishcue\.com\/conjugacion" rel="nofollow">Conjugador por SpanishCue<\/a><\/p>$/);
 assert.ok(d.querySelector('[id="insertar"] a[href="/material-ele/conjugador-para-tu-web"]'));
});
test('verb pages carry the contextual A/B/C block after the exercise and never the old generic band',async()=>{
 for(const verb of ['tener','hablar','abrir','oir']){
  const html=await (await fetch(origin+'/conjugacion/'+verb)).text();
  const d=new JSDOM(html).window.document;
  const block=d.querySelector('section[data-bloque]');
  assert.ok(block,verb);
  assert.ok(html.indexOf('data-bloque')>html.indexOf('id="ejercicio"'),verb);
  assert.match(block.querySelector('a').getAttribute('href'),/utm_campaign=conjugador_[abc]&/);
  assert.ok(!html.includes('Todas las clases, todos los niveles'),verb);
 }
});
test('verb tables carry the vos row for Río de la Plata (hidden until selected) on three test verbs',async()=>{
 for(const [verb,form] of [['hablar','hablás'],['tener','tenés'],['ser','sos']]){
  const d=new JSDOM(await (await fetch(origin+'/conjugacion/'+verb)).text()).window.document;
  assert.ok([...d.querySelectorAll('tr[data-vos] td')].some(td=>td.textContent===form),verb);
  assert.ok(d.querySelector('[data-region="es"]'),verb);
  assert.equal(d.querySelector('[id="ejercicio"] tr[data-vos]'),null);
 }
});
