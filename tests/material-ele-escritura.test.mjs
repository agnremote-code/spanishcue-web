// Expresión escrita por nivel (2026-12-29): thirty writing tasks, six per level from A1 to C1, each with its
// situation, phrases to lean on, an original model text and a list for revising. See app/material-ele/escritura.ts.
import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {build} from 'esbuild';
const r=await build({stdin:{contents:'export * from "./app/material-ele/escritura.ts"; export {default as sitemap} from "./app/sitemap.ts"; export {indiceEntries,materialEleAtom,pageDates} from "./app/material-ele/indice.ts"; export {llmsTxt} from "./app/llms.ts"; export {isEdgeCacheablePath} from "./app/seo.ts"; export {lecturaLevelBySlug} from "./app/material-ele/lecturas.ts"; export {dictadoLevelBySlug} from "./app/material-ele/dictados.ts"; export {lessons} from "./app/lesson-catalog.ts";',resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'esm',loader:{'.json':'json'}});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const words=(text)=>text.split(/\s+/).filter(Boolean).length;
const modelText=(item)=>item.model.map(m.modelLine).join(' ');

test('thirty original tasks, six per level, and every model text has the length its level asks for',()=>{
 assert.equal(m.tareasEscritas.length,30);
 assert.equal(new Set(m.tareasEscritas.map(t=>t.slug)).size,30,'duplicate anchors');
 assert.equal(new Set(m.tareasEscritas.map(t=>t.title)).size,30,'duplicate titles');
 assert.equal(new Set(m.tareasEscritas.map(modelText)).size,30,'duplicate model texts');
 assert.deepEqual(m.ESCRITURA_LEVELS,['A1','A2','B1','B2','C1']);
 let previousBandMax=0,previousModelMax=0;
 for(const level of m.ESCRITURA_LEVELS){
  const [min,max]=m.escrituraBand[level];
  assert.ok(min>previousBandMax&&max>min,`${level}: the bands do not overlap`);
  previousBandMax=max;
  const items=m.tareasForLevel(level);
  assert.equal(items.length,6,level);
  const counts=items.map(m.tareaWords);
  for(const [index,count] of counts.entries())assert.ok(count>=min&&count<=max,`${level} ${items[index].slug}: the model has ${count} words and the task asks for ${min} to ${max}`);
  assert.ok(Math.min(...counts)>previousModelMax,`${level}: a model is not longer than the models of the level before`);
  previousModelMax=Math.max(...counts);
  assert.deepEqual(m.modelRange(level),[Math.min(...counts),Math.max(...counts)]);
  // No two tasks of a level ask for the same kind of text.
  assert.equal(new Set(items.map(t=>t.kind)).size,6,`${level}: a kind of text repeats`);
 }
 // A lone sign is not a word: «62 %» counts once.
 assert.equal(m.tareaWords({model:['# Informe','El 62\u00a0% participa.']}),4);
});

test('every task is a sheet for a student: situation, four points, phrases to lean on, a model and three things to revise',()=>{
 for(const item of m.tareasEscritas){
  assert.match(item.slug,/^[a-z][a-z0-9-]+$/,item.slug);
  assert.ok(item.kind.length>3&&item.practises.length>40,item.slug);
  assert.ok(!/[.:;]$/.test(item.practises),`${item.slug}: the page adds the full stop`);
  // The task speaks to the student, in «tú», and tells them to write.
  assert.match(item.situation,/\b(Escribe|Escríbele|Respóndele|Redacta)\b/,item.slug);
  assert.ok(item.situation.length>70&&/\.$/.test(item.situation),item.slug);
  assert.equal(item.points.length,4,item.slug);
  for(const point of item.points)assert.ok(point.length>8&&/^[A-ZÁÉÍÓÚ]/.test(point)&&!/[.:;]$/.test(point),`${item.slug}: «${point}»`);
  assert.equal(item.useful.length,3,item.slug);
  for(const [label,phrases] of item.useful)assert.ok(/^Para /.test(label)&&phrases.length>12,`${item.slug}: ${label}`);
  assert.equal(item.check.length,3,item.slug);
  for(const point of item.check)assert.ok(point.length>15&&/^[A-ZÁÉÍÓÚ«]/.test(point)&&!/\.$/.test(point),`${item.slug}: «${point}»`);
  assert.ok(item.model.length>=1,item.slug);
  for(const paragraph of item.model){
   assert.ok(paragraph===paragraph.trim()&&paragraph.length>0,`${item.slug}: empty paragraph`);
   assert.ok(!m.modelLine(paragraph).includes('#'),`${item.slug}: the heading mark is only at the start`);
  }
  // Only a report is written from figures, and it gets at least three.
  if(item.data){assert.match(item.kind,/^Informe/,item.slug);assert.ok(item.data.length>=3,item.slug);for(const line of item.data)assert.ok(!/\.$/.test(line),`${item.slug}: «${line}»`);}
 }
 assert.equal(m.tareasEscritas.filter(t=>t.data).length,2);
});

test('A1 stays in the present tense, formal letters stay in «usted» and nothing addresses a class in «vosotros»',()=>{
 for(const item of m.tareasForLevel('A1'))assert.doesNotMatch(modelText(item),/\b(ayer|fue|fui|estuvo|había|era|tenía|he|ha|han|hemos)\b/i,item.slug);
 const formal=m.tareasEscritas.filter(item=>/^(Estimad|Señor director|A quien corresponda|A la atención)/.test(item.model[0]));
 assert.ok(formal.length>=7,`${formal.length} formal texts`);
 for(const item of formal)assert.doesNotMatch(modelText(item),/\b(tú|te|ti|tu|tus|contigo)\b/i,`${item.slug}: a formal text slips into «tú»`);
 const everything=JSON.stringify([m.tareasEscritas,m.pasosEscritura,m.rubricaEscritura,m.codigoEscritura,m.conectoresEscritura,m.formulasCarta,m.escrituraLevelPages,m.escrituraHub]);
 assert.doesNotMatch(everything,/\b(vosotros|escribid|leed|comparad|cambiad|podéis|tenéis|quedáis|vuestr[oa]s?)\b/i);
});

test('one page per level and a hub: titles, descriptions and short answers fit, and nothing sells what the page is not',()=>{
 assert.deepEqual(m.escrituraLevelPages.map(p=>p.path),['a1','a2','b1','b2','c1'].map(l=>`/material-ele/expresion-escrita/${l}`));
 for(const page of [...m.escrituraLevelPages,m.escrituraHub]){
  assert.ok(page.title.length>=45&&page.title.length<=70,`${page.path}: title ${page.title.length}`);
  assert.ok(page.description.length>=110&&page.description.length<=165,`${page.path}: description ${page.description.length}`);
  assert.ok(words(page.answer)>=8&&words(page.answer)<=39,`${page.path}: answer ${words(page.answer)} words`);
  assert.ok(page.faq.length>=4,page.path);
  for(const item of page.faq)assert.ok(item.question.startsWith('¿')&&item.question.endsWith('?')&&words(item.answer)>=12&&words(item.answer)<=60,`${page.path}: ${item.question}`);
 }
 assert.equal(new Set(m.escrituraLevelPages.map(p=>p.title)).size,5);
 assert.equal(new Set(m.escrituraLevelPages.map(p=>p.description)).size,5);
 for(const page of m.escrituraLevelPages){
  assert.ok(page.title.includes(`Expresión escrita ${page.level}`)&&page.h1.includes(page.level),page.path);
  assert.equal(page.items.length,6);
  assert.deepEqual(page.band,m.escrituraBand[page.level]);
  assert.equal(m.escrituraLevelBySlug.get(page.slug),page);
  assert.ok(page.can.length>80&&page.focus.length>60&&page.how.length>80&&/^\d+ minutos$/.test(page.minutes),page.path);
  // The reading and the dictation families have the same levels: each writing page links its siblings.
  assert.ok(m.lecturaLevelBySlug.get(page.slug)&&m.dictadoLevelBySlug.get(page.slug),page.path);
  // The class beside the title exists in the catalog, at that level.
  assert.ok(page.classIds.length>=1,page.path);
  for(const id of page.classIds)assert.equal(m.lessons.find(l=>l.id===id)?.level,page.level,`${page.path}: class ${id}`);
  for(const connector of Object.values(m.conectoresEscritura[page.level]))assert.ok(connector.length>0,page.path);
 }
 // Site rules: no «A0» in teacher pages, no promise of «sin registro», no «3D» pitch; and the tasks are not sold as
 // papers of any official exam.
 const copy=JSON.stringify([m.tareasEscritas,m.escrituraLevelPages.map(page=>({...page,items:[]})),m.escrituraHub,m.pasosEscritura,m.rubricaEscritura,m.codigoEscritura]);
 assert.doesNotMatch(copy,/\bA0\b/);
 assert.doesNotMatch(copy,/sin cuenta|sin registr/i);
 assert.doesNotMatch(copy,/\b3D\b/);
 assert.doesNotMatch(copy,/\b(DELE|SIELE|Cervantes)\b/);
 assert.equal(m.pasosEscritura.length,5);
 assert.equal(m.rubricaEscritura.length,4);
 assert.equal(m.RUBRICA_MAX,12);
 assert.ok(m.codigoEscritura.length>=6&&new Set(m.codigoEscritura.map(c=>c.mark)).size===m.codigoEscritura.length);
 assert.deepEqual(m.formulasCarta.map(f=>f.register),['Informal','Neutro','Formal']);
});

test('the pages are in the sitemap, the index and the feed with their publication day',()=>{
 const byUrl=new Map(m.sitemap().map(x=>[x.url,x]));
 const entries=new Map(m.indiceEntries.map(e=>[e.path,e]));
 const feed=m.materialEleAtom();
 assert.match(m.escrituraPublished,/^20\d\d-\d\d-\d\d$/);
 assert.ok(m.escrituraPublished<=new Date().toISOString().slice(0,10),'a page is never dated in the future');
 for(const path of [m.ESCRITURA_PATH,...m.escrituraLevelPages.map(p=>p.path)]){
  const item=byUrl.get(`https://spanishcue.com${path}`);
  assert.ok(item,`${path} is not in the sitemap`);
  assert.equal(item.lastModified,m.escrituraPublished,path);
  assert.equal(entries.get(path)?.published,m.escrituraPublished,path);
  assert.deepEqual(m.pageDates(path),{datePublished:m.escrituraPublished,dateModified:m.escrituraPublished});
  assert.ok(feed.includes(`https://spanishcue.com${path}`),`${path} is not in the feed`);
  assert.equal(m.isEdgeCacheablePath(path),true,path);
 }
 assert.ok(m.llmsTxt().includes(`https://spanishcue.com${m.ESCRITURA_PATH}`));
});

test('wiring: level pages render every task, print one task per sheet, and the pages with visits link to them',async()=>{
 const [level,hub,parts,guide,home,popular,protect,css,pkg,print]=await Promise.all(['app/material-ele/expresion-escrita/[nivel]/page.tsx','app/material-ele/expresion-escrita/page.tsx','app/material-ele/escritura-components.tsx','app/material-ele/[slug]/page.tsx','app/material-ele/page.tsx','app/material-ele/PopularLinks.tsx','scripts/protect-client-assets.mjs','app/material-ele/escritura.module.css','package.json','app/material-ele/print.module.css'].map(file=>readFile(file,'utf8')));
 assert.match(level,/generateStaticParams/);
 assert.match(level,/<TareaBlock /);
 assert.match(level,/<PrintButton /);
 assert.match(level,/<EleNewsletterInline source=\{page\.path\} \/>/);
 assert.match(hub,/<EleNewsletterInline source=\{ESCRITURA_PATH\} \/>/);
 for(const file of [level,hub]){assert.match(file,/faqPageSchema\(/);assert.match(file,/<Respuesta text=/);assert.match(file,/<ListoParaClase /);}
 for(const id of ['por-nivel','como-trabajar','rubrica','codigo','conectores','saludos'])assert.ok(hub.includes(`id="${id}"`),`hub section ${id}`);
 for(const id of ['tareas','como-trabajar','conectores'])assert.ok(level.includes(`id="${id}"`),`level section ${id}`);
 // The model text is in the HTML whole and open; a teacher folds it, and on paper every task starts a sheet.
 assert.match(parts,/<details className=\{css\.modelBox\} open>/);
 assert.match(level,/<div className=\{css\.page\} key=\{item\.slug\}>/);
 const paper=css.slice(css.indexOf('@media print {'));
 assert.match(paper,/\.page \{ break-before: page; \}/);
 // The student's part (task, phrases, checklist) comes first and the model last, so an open model that does not fit
 // moves whole to the next sheet with nothing left dangling after it, and a folded model leaves no empty box on paper.
 const order=['<h3>La tarea</h3>','<h3>Frases útiles</h3>','<h3>Para revisar el texto</h3>','<details className={css.modelBox} open>'].map(piece=>parts.indexOf(piece));
 assert.ok(order.every((at,index)=>at>0&&(index===0||at>order[index-1])),`order of the sheet: ${order}`);
 assert.match(paper,/\.modelBox:not\(\[open\]\) \{ display: none; \}/);
 assert.match(print,/main article\), :global\(main details\) \{ break-inside: avoid; \}/);
 // The level page says that the names and the figures of the models are invented.
 assert.match(level,/son inventados/);
 // Free pages may only load client components that are public roots (incident 2026-12-02).
 for(const root of ['app/material-ele/PrintButton.tsx','app/material-ele/ShareSnippet.tsx','app/descargas/DownloadSignup.tsx'])assert.ok(protect.includes(`"${root}"`),root);
 assert.doesNotMatch(level+hub+parts,/"use client"/);
 // The level guides, the listening, reading and dictation pages of a level get Google's visits today: each links here.
 assert.match(guide,/escrituraLevelBySlug\.get\(page\.slug\)/);
 const [listening,reading,dictation]=await Promise.all(['app/material-ele/[slug]/[tema]/[nivel]/page.tsx','app/material-ele/comprension-lectora/[nivel]/page.tsx','app/material-ele/dictados/[nivel]/page.tsx'].map(file=>readFile(file,'utf8')));
 assert.match(listening,/escrituraLevelBySlug\.get\(page\.level\.toLowerCase\(\)\)/);
 assert.match(listening,/href=\{escritura\.path\}/);
 for(const sibling of [reading,dictation]){assert.match(sibling,/escrituraLevelBySlug\.get\(slug\)/);assert.match(sibling,/href: writing\.path/);}
 assert.match(home,/href=\{ESCRITURA_PATH\}/);
 assert.match(popular,/"\/material-ele\/expresion-escrita"/);
 assert.ok(JSON.parse(pkg).scripts['test:seo'].includes('tests/material-ele-escritura.test.mjs'));
});
