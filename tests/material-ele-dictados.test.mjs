import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {build} from 'esbuild';
const r=await build({stdin:{contents:'export * from "./app/material-ele/dictados.ts"; export {default as sitemap} from "./app/sitemap.ts"; export {indiceEntries,materialEleAtom,pageDates} from "./app/material-ele/indice.ts"; export {llmsTxt} from "./app/llms.ts"; export {isEdgeCacheablePath} from "./app/seo.ts"; export {lecturaLevelBySlug} from "./app/material-ele/lecturas.ts";',resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'esm',loader:{'.json':'json'}});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const words=(text)=>text.split(/\s+/).filter(Boolean).length;

test('thirty original dictations, six per level, each level longer than the one before',()=>{
 assert.equal(m.dictados.length,30);
 assert.equal(new Set(m.dictados.map(d=>d.slug)).size,30,'duplicate anchors');
 assert.equal(new Set(m.dictados.map(d=>d.title)).size,30,'duplicate titles');
 const bands={A1:[30,45],A2:[46,60],B1:[61,80],B2:[81,100],C1:[101,125]};
 let previousMax=0;
 for(const level of m.DICTADO_LEVELS){
  const items=m.dictadosForLevel(level);
  assert.equal(items.length,6,level);
  const counts=items.map(m.dictadoWords);
  for(const count of counts)assert.ok(count>=bands[level][0]&&count<=bands[level][1],`${level}: ${count} words`);
  assert.ok(Math.min(...counts)>previousMax,`${level} is not longer than the level before`);
  previousMax=Math.max(...counts);
  assert.deepEqual(m.dictadoRange(level),[Math.min(...counts),Math.max(...counts)]);
 }
});

test('every dictation is a teacher sheet: short groups to read aloud, three warnings and a task',()=>{
 for(const item of m.dictados){
  assert.match(item.slug,/^[a-z][a-z0-9-]+$/,item.slug);
  assert.ok(item.kind.length>5&&item.practises.length>30&&item.after.length>50,item.slug);
  assert.ok(!/[.:;]$/.test(item.practises),`${item.slug}: the page adds the full stop`);
  assert.equal(item.watch.length,3,item.slug);
  for(const [term,why] of item.watch){
   assert.ok(term.length>1&&why.length>12&&!/\.$/.test(why),`${item.slug}: ${term}`);
   assert.ok(!term.includes(' / '),`${item.slug}: a warning is not split into groups`);
  }
  const groups=m.dictadoGroups(item);
  assert.equal(groups.length,item.paragraphs.length);
  for(const group of groups.flat()){
   assert.ok(group===group.trim()&&group.length>0&&!group.includes('/'),`${item.slug}: «${group}»`);
   // A group is what a student can hold in memory while writing.
   assert.ok(words(group)<=9,`${item.slug}: «${group}» is too long to dictate in one breath`);
  }
  assert.equal(m.dictadoPauses(item),groups.flat().length);
  assert.equal(m.dictadoText(item).join(' ').includes(' / '),false,item.slug);
  // Every warning is about something the student will actually hear: its first word is in the text.
  const text=m.dictadoText(item).join(' ');
  for(const [term] of item.watch){
   const firstWord=term.replace(/[«»¿?¡!—….,:;]/g,' ').trim().split(/\s+/)[0];
   assert.ok(text.toLowerCase().includes(firstWord.toLowerCase()),`${item.slug}: «${firstWord}» is not in the text`);
  }
 }
});

test('A1 stays in the present tense and no instruction addresses a class in «vosotros»',()=>{
 for(const item of m.dictadosForLevel('A1'))assert.doesNotMatch(m.dictadoText(item).join(' '),/\b(ayer|fue|fui|estuvo|había|era|tenía|he|ha|han|hemos)\b/i,item.slug);
 const instructions=JSON.stringify([m.dictados.map(d=>[d.after,d.watch]),m.tiposDictado,m.codigoCorreccion,m.dictadoLevelPages.map(page=>({...page,items:[]})),m.dictadoHub]);
 assert.doesNotMatch(instructions,/\b(vosotros|escribid|leed|dictad|comparad|cambiad|podéis|tenéis|vuestr[oa]s?)\b/i);
});

test('one page per level and a hub: titles, descriptions and short answers fit, and nothing sells what the page is not',()=>{
 assert.deepEqual(m.dictadoLevelPages.map(p=>p.path),['a1','a2','b1','b2','c1'].map(l=>`/material-ele/dictados/${l}`));
 for(const page of [...m.dictadoLevelPages,m.dictadoHub]){
  assert.ok(page.title.length>=45&&page.title.length<=70,`${page.path}: title ${page.title.length}`);
  assert.ok(page.description.length>=110&&page.description.length<=165,`${page.path}: description ${page.description.length}`);
  assert.ok(words(page.answer)>=8&&words(page.answer)<=39,`${page.path}: answer ${words(page.answer)} words`);
  assert.ok(page.faq.length>=4,page.path);
  for(const item of page.faq)assert.ok(item.question.startsWith('¿')&&item.question.endsWith('?')&&words(item.answer)>=12&&words(item.answer)<=60,`${page.path}: ${item.question}`);
 }
 assert.equal(new Set(m.dictadoLevelPages.map(p=>p.title)).size,5);
 assert.equal(new Set(m.dictadoLevelPages.map(p=>p.description)).size,5);
 for(const page of m.dictadoLevelPages){
  assert.ok(page.title.includes(`Dictados de español ${page.level}`)&&page.h1.includes(page.level),page.path);
  assert.equal(page.items.length,6);
  assert.equal(m.dictadoLevelBySlug.get(page.slug),page);
  assert.ok(page.variant.name.length>5&&page.variant.how.length>40,page.path);
  assert.ok(m.dictadoSigns(page.level).includes('coma'),page.path);
  // The reading family has the same levels: each dictation page links its sibling.
  assert.ok(m.lecturaLevelBySlug.get(page.slug),page.path);
 }
 // Site rules: no «A0» in teacher pages, no promise of «sin registro», no «3D» pitch, no audio the pages do not have.
 const copy=JSON.stringify([m.dictadoLevelPages.map(page=>({...page,items:[]})),m.dictadoHub,m.tiposDictado]);
 assert.doesNotMatch(copy,/\bA0\b/);
 assert.doesNotMatch(copy,/sin cuenta|sin registr/i);
 assert.doesNotMatch(copy,/\b3D\b/);
 assert.doesNotMatch(copy,/con audio|audios? incluid/i);
 assert.equal(m.tiposDictado.length,6);
 for(const level of m.DICTADO_LEVELS)assert.ok(m.tiposDictado.some(type=>type.level===level),`no variant for ${level}`);
 assert.ok(m.signosDictado.length>=10&&m.codigoCorreccion.length>=5);
});

test('the pages are in the sitemap, the index and the feed with their publication day',()=>{
 const byUrl=new Map(m.sitemap().map(x=>[x.url,x]));
 const entries=new Map(m.indiceEntries.map(e=>[e.path,e]));
 const feed=m.materialEleAtom();
 assert.match(m.dictadosPublished,/^2026-12-\d\d$/);
 for(const path of [m.DICTADOS_PATH,...m.dictadoLevelPages.map(p=>p.path)]){
  const item=byUrl.get(`https://spanishcue.com${path}`);
  assert.ok(item,`${path} is not in the sitemap`);
  assert.equal(item.lastModified,m.dictadosPublished,path);
  assert.equal(entries.get(path)?.published,m.dictadosPublished,path);
  assert.deepEqual(m.pageDates(path),{datePublished:m.dictadosPublished,dateModified:m.dictadosPublished});
  assert.ok(feed.includes(`https://spanishcue.com${path}`),`${path} is not in the feed`);
  assert.equal(m.isEdgeCacheablePath(path),true,path);
 }
 assert.ok(m.llmsTxt().includes(`https://spanishcue.com${m.DICTADOS_PATH}`));
});

test('wiring: level pages render every dictation, print, and the links that feed them',async()=>{
 const [level,hub,parts,guide,home,popular,protect,css,pkg]=await Promise.all(['app/material-ele/dictados/[nivel]/page.tsx','app/material-ele/dictados/page.tsx','app/material-ele/dictado-components.tsx','app/material-ele/[slug]/page.tsx','app/material-ele/page.tsx','app/material-ele/PopularLinks.tsx','scripts/protect-client-assets.mjs','app/material-ele/dictado.module.css','package.json'].map(file=>readFile(file,'utf8')));
 assert.match(level,/generateStaticParams/);
 assert.match(level,/<DictadoBlock /);
 assert.match(level,/<PrintButton /);
 assert.match(level,/<EleNewsletterInline source=\{page\.path\} \/>/);
 assert.match(hub,/<EleNewsletterInline source=\{DICTADOS_PATH\} \/>/);
 for(const file of [level,hub]){assert.match(file,/faqPageSchema\(/);assert.match(file,/<Respuesta text=/);assert.match(file,/<ListoParaClase /);}
 for(const id of ['por-nivel','como-dictar','signos','tipos','correccion'])assert.ok(hub.includes(`id="${id}"`),`hub section ${id}`);
 // The text is in the HTML whole and open; the bars between the groups are drawn by CSS, never typed into the text.
 assert.match(parts,/<details className=\{css\.textBox\} open>/);
 assert.match(css,/\.group \+ \.group::before \{ content: "\/"/);
 // Free pages may only load client components that are public roots (incident 2026-12-02).
 for(const root of ['app/material-ele/PrintButton.tsx','app/material-ele/ShareSnippet.tsx','app/descargas/DownloadSignup.tsx'])assert.ok(protect.includes(`"${root}"`),root);
 assert.doesNotMatch(level+hub+parts,/"use client"/);
 assert.match(guide,/dictadoLevelBySlug\.get\(page\.slug\)/);
 // The listening and the reading pages of a level get Google's visits today: each one links to the dictations of its level.
 const [listening,reading]=await Promise.all(['app/material-ele/[slug]/[tema]/[nivel]/page.tsx','app/material-ele/comprension-lectora/[nivel]/page.tsx'].map(file=>readFile(file,'utf8')));
 assert.match(listening,/dictadoLevelBySlug\.get\(page\.level\.toLowerCase\(\)\)/);
 assert.match(listening,/href=\{dictado\.path\}/);
 assert.match(reading,/dictadoLevelBySlug\.get\(slug\)/);
 assert.match(reading,/href: dictation\.path/);
 assert.match(home,/href=\{DICTADOS_PATH\}/);
 assert.match(popular,/"\/material-ele\/dictados"/);
 assert.ok(JSON.parse(pkg).scripts['test:seo'].includes('tests/material-ele-dictados.test.mjs'));
});
