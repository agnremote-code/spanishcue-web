// «Fichas completas y gratis» (owner request 2026-11-19): a free section of COMPLETE worksheets for
// teachers and resource sites to use and link. Owner rule: nothing in it leads to a payment.
import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {build} from 'esbuild';
const r=await build({stdin:{contents:'export * from "./app/material-ele/fichas-gratis.ts"; export {fichaContent} from "./app/material-ele/ficha-content.ts"; export {default as sitemap} from "./app/sitemap.ts"; export {indiceEntries} from "./app/material-ele/indice.ts"; export {isSearchPrivatePath,isEdgeCacheablePath} from "./app/seo.ts"; export {CLEANUP_PILOT_SLUGS,CLEANUP_CONTROL_SLUGS} from "./app/material-ele/piloto-limpieza.ts";',resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'esm'});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));

test('a large set of complete worksheets across every level',async()=>{
 assert.ok(m.fichasGratis.length>=90,`${m.fichasGratis.length} free worksheets`);
 assert.equal(m.fichasGratis.length,m.FICHAS_GRATIS_IDS.length,'every curated id has a live class');
 assert.equal(new Set(m.FICHAS_GRATIS_IDS).size,m.FICHAS_GRATIS_IDS.length);
 for(const level of m.FICHAS_GRATIS_LEVELS)assert.ok(m.fichasGratis.filter(p=>p.level===level).length>=10,level);
 for(const p of m.fichasGratis){
  assert.ok(p.freeTitle.length<=78,`${p.slug} title ${p.freeTitle.length}`);
  assert.ok(p.freeDescription.length>=110&&p.freeDescription.length<=165,`${p.slug} description ${p.freeDescription.length}`);
  assert.ok(!m.packLevelBySlug.has(p.slug));
  const c=await m.fichaContent(p.id,false);
  assert.ok(c.theory.length+c.tables.length>=1,`${p.slug} theory`);
  assert.ok(c.exercises.length>=8,`${p.slug} is complete: ${c.exercises.length} exercises`);
  for(const e of c.exercises)assert.ok(e.answer,`${p.slug} answer key`);
 }
});

test('free section is indexed: sitemap, index, public and edge-cached',()=>{
 const urls=new Set(m.sitemap().map(x=>x.url));
 for(const path of [m.FICHAS_GRATIS_PATH,...m.fichasGratis.map(p=>p.freePath),...m.FICHAS_GRATIS_LEVELS.map(m.packPath)]){
  const pilot=m.fichasGratis.some(p=>p.freePath===path&&m.CLEANUP_PILOT_SLUGS.has(p.slug));
  assert.equal(urls.has('https://spanishcue.com'+path),!pilot,path);
  assert.ok(m.indiceEntries.some(x=>x.path===path),path);
  assert.equal(m.isSearchPrivatePath(path),false);assert.equal(m.isEdgeCacheablePath(path),true);
 }
});

test('the social twin is not in the sitemap and stays out of the clean section',()=>{
 const urls=m.sitemap().map(x=>x.url);
 assert.ok(!urls.some(u=>u.includes('/fichas-para-profes')));
});

test('batch-1 titles and metas: owner copy, unique, within limits, H1 untouched',()=>{
 const t=m.FICHAS_TANDA1;const slugs=Object.keys(t);assert.equal(slugs.length,18);
 assert.equal(new Set(Object.values(t).map(x=>x.description)).size,18);
 for(const s of slugs){const p=m.fichasGratis.find(x=>x.slug===s);assert.ok(p,s);assert.ok(p.classLink);assert.equal(p.freeTitle,t[s].title);assert.equal(p.freeDescription,t[s].description);
  assert.ok(t[s].title.length<=60,s);assert.ok(t[s].description.length<=155,s);assert.match(p.freeH1,/^Ficha .+ completa y gratis: /);}
 assert.equal(m.fichasGratis.filter(p=>p.classLink).length,18);
});

test('nothing in the free section leads to a payment (owner rule)',()=>{
 const dir='app/material-ele/fichas-gratis';
 const files=[];const walk=d=>{for(const e of readdirSync(d,{withFileTypes:true})){if(e.isDirectory())walk(join(d,e.name));else files.push(join(d,e.name));}};walk(dir);
 for(const f of [...files,'app/material-ele/fichas-gratis.ts']){
  // Owner 2026-12-01: batch-1 sheets end with one link to their class; that code sits between tanda1 markers.
  const src=readFileSync(f,'utf8').replace(/tanda1:start[\s\S]*?tanda1:end/g,'');
  assert.doesNotMatch(src,/EleBuyBand|EleTopbar|GrowthFooter|GrowthTopbar|CtaBand|Breadcrumbs|PRICE_LABEL|PRICING_PATH|\/pricing|checkout|lessonPath|lessonCards|US\$|Suscri|suscríbete|\bPRO\b/,f);
 }
 const layout=readFileSync('app/layout.tsx','utf8');
 assert.match(layout,/freeSection = \/\^\\\/material-ele\\\/fichas-gratis/);
 assert.match(layout,/bautiRoute = !currentLesson && !freeSection/);
});

test('owner 2026-12-01: every ficha carries the day pass line, the fixed bar and the desktop exit modal',()=>{
 const header=readFileSync('app/material-ele/fichas-gratis/free-components.tsx','utf8');
 assert.ok(header.includes('Estas 100 fichas son gratis y lo seguirán siendo.'));
 assert.ok(header.includes('Las clases enteras, $1 por 24 horas.'));
 const bar=readFileSync('app/marketing/FichaPassBar.tsx','utf8');
 for(const text of['Ficha gratis. La clase entera de 60 min, con audio y conversación →','Abrir en PRO','¿Te llevas la ficha?','La clase entera de esto mismo está montada: teoría, audio y conversación. $1 por 24 horas.','Abrir la clase','Solo la ficha','href="/pase"','ficha_sticky_bar','(min-width: 1024px) and (pointer: fine)','sessionStorage'])assert.ok(bar.includes(text),text);
 assert.doesNotMatch(bar,/setBarClosed|closeBar/);
 assert.match(readFileSync('app/layout.tsx','utf8'),/FICHA_PASS_PATHS\.test\(pathname\) && <FichaPassBar \/>/);
});

test('cleanup pilot (formula 60d, paso 13): 50 fichas, never tanda 1, each with its own ficha, control apart',()=>{
 assert.equal(m.CLEANUP_PILOT_SLUGS.size,50);
 for(const slug of m.CLEANUP_PILOT_SLUGS){
  const page=m.fichaGratisBySlug.get(slug);assert.ok(page,slug);
  assert.ok(!m.FICHAS_TANDA1[slug],slug);
  assert.ok(page.path.startsWith('/material-ele/ficha/'),slug);
 }
 for(const slug of m.CLEANUP_CONTROL_SLUGS){assert.ok(m.fichaGratisBySlug.get(slug),slug);assert.ok(!m.CLEANUP_PILOT_SLUGS.has(slug),slug);}
});
