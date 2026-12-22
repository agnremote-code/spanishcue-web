import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile, readdir} from 'node:fs/promises';
import {join} from 'node:path';
import {build} from 'esbuild';
// February seasonal guides (San Valentín and Carnaval, 2026-12-22): each guide is also a PDF built from its own
// sections (scripts/descargas/build-captacion.mjs), so the page, the download card and the PDF must say the same.
const r=await build({stdin:{contents:'export {guiaPages} from "./app/material-ele/guias.ts"; export {febreroGuias} from "./app/material-ele/guias-febrero.ts"; export * as Descargas from "./app/descargas/data.ts"; export {llmsTxt} from "./app/llms.ts"; export {guiaRespuestas} from "./app/material-ele/guia-respuestas.ts"; export {shortAnswer} from "./app/material-ele/listo-para-clase.ts"; export {isPrunedPath} from "./app/seo-prune.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,format:'esm',platform:'node',logLevel:'error'});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const D=m.Descargas;
const SETS=[
 {guide:'actividades-de-san-valentin-para-clase-de-espanol',download:'material-ele-de-san-valentin',key:'san-valentin',parts:[['ocho-actividades','ol'],['por-nivel','ul'],['vocabulario','ul'],['variedades','ul'],['errores','ul'],['sesion-45','ol']]},
 {guide:'actividades-de-carnaval-para-clase-de-espanol',download:'material-ele-de-carnaval',key:'carnaval',parts:[['ocho-actividades','ol'],['vocabulario','ul'],['carnavales','ul'],['sesion-45','ol']]},
];
const guide=(slug)=>m.guiaPages.find(g=>g.slug===slug);
const list=(g,id,type)=>g.sections.find(s=>s.id===id)?.blocks.find(b=>b.type===type)?.items;
const ACTIVITY=/^\*\*(.+?) \(([ABC][12](?:–[ABC][12])?), (\d+) min\)\.\*\* Objetivo: \S/;
const activities=(g)=>list(g,'ocho-actividades','ol').map(item=>{const x=item.match(ACTIVITY);assert.ok(x,`${g.slug}: ${item.slice(0,60)}`);return {name:x[1],level:x[2],minutes:Number(x[3])};});
const body=(g)=>g.sections.flatMap(s=>s.blocks).flatMap(b=>b.type==='p'?[b.text]:b.items).join('\n');

test('each February guide has eight activities with level, minutes and goal, and a 45-minute session',()=>{
 assert.equal(m.febreroGuias.length,2);
 for(const set of SETS){
  const g=guide(set.guide);assert.ok(g,set.guide);
  assert.equal(g.kicker,'Guía estacional · Febrero');assert.equal(g.published,'2026-12-22');
  const acts=activities(g);
  assert.equal(acts.length,8);assert.equal(new Set(acts.map(a=>a.name)).size,8);
  // From A1 to C1, in order: no activity starts below the one before it.
  const order=['A1','A2','B1','B2','C1'];const start=a=>order.indexOf(a.level.split('–')[0]);
  assert.equal(acts[0].level,'A1');assert.match(acts.at(-1).level,/C1$/);
  for(let i=1;i<acts.length;i++)assert.ok(start(acts[i])>=start(acts[i-1])-1,`${g.slug}: ${acts[i].name}`);
  for(const a of acts)assert.ok(a.minutes>=8&&a.minutes<=15,a.name);
  // Every activity sends the teacher to a full sheet, an exercise or a class of the site.
  assert.ok(list(g,'ocho-actividades','ol').filter(item=>/\]\(\/(material-ele|gramatica)\//.test(item)).length>=7,g.slug);
  const session=list(g,'sesion-45','ol');
  assert.equal(session.reduce((sum,item)=>sum+Number(item.match(/\((\d+) min\)/)[1]),0),45,g.slug);
  assert.match(g.sections.find(s=>s.id==='sesion-45').title,/45 minutos/);
  assert.equal(list(g,'vocabulario','ul').length,4);
  // The sections the PDF is printed from exist with the list type the builder asks for.
  for(const [id,type] of set.parts)assert.ok(list(g,id,type)?.length>=4,`${g.slug}: ${id}`);
  // The free classes are never offered «sin cuenta» (2026-12-21 rule) and the guide does not sell 3D.
  assert.doesNotMatch(body(g)+g.faq.map(f=>f.answer).join(' '),/sin cuenta|sin registr|\b3D\b/i);
  // The answer under the title is a whole sentence, not a cut one.
  const answer=m.shortAnswer(m.guiaRespuestas[g.slug].answer);
  assert.match(answer,/\.$/);assert.doesNotMatch(answer,/…$/);
 }
 const [sv,ca]=SETS.map(set=>guide(set.guide));
 assert.ok(body(sv).includes(`](${ca.path})`)&&body(ca).includes(`](${sv.path})`),'the two guides link each other');
});

test('the Carnival date in the guide is the real one for 2027',()=>{
 // Anonymous Gregorian algorithm for Easter Sunday; Carnival Tuesday is 47 days before it.
 const easter=(y)=>{const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,n=Math.floor((a+11*h+22*l)/451),month=Math.floor((h+l-7*n+114)/31),day=((h+l-7*n+114)%31)+1;return new Date(Date.UTC(y,month-1,day));};
 const tuesday=new Date(easter(2027).getTime()-47*86400000);
 assert.equal(tuesday.toISOString().slice(0,10),'2027-02-09');assert.equal(tuesday.getUTCDay(),2);
 const g=guide('actividades-de-carnaval-para-clase-de-espanol');
 assert.ok(body(g).includes('en 2027 el martes de Carnaval es el 9 de febrero'));
 assert.ok(g.faq.some(f=>/2027/.test(f.question)&&f.answer.includes('9 de febrero de 2027')&&f.answer.includes('Miércoles de Ceniza, el 10')));
 assert.ok(D.descargaBySlug.get('material-ele-de-carnaval').faq.some(f=>f.answer.includes('en 2027 es el 9 de febrero')));
});

test('each guide offers its own PDF under the title, and the card says what the PDF holds',async()=>{
 for(const set of SETS){
  const g=guide(set.guide);const item=D.descargaBySlug.get(set.download);assert.ok(item,set.download);
  assert.equal(D.descargaForPath(g.path).slug,set.download);
  assert.equal(D.descargaForPath(D.descargaPath(item)).slug,set.download,'its own page keeps its own PDF');
  assert.equal(item.key,set.key);assert.equal(item.top,true);assert.equal(item.date,'2026-12-22');
  const acts=activities(g);
  // Table: the eight names under the level the guide gives them.
  const byLevel=new Map();for(const a of acts)byLevel.set(a.level,[...(byLevel.get(a.level)??[]),a.name]);
  assert.deepEqual(new Map(item.table.rows.map(([level,names])=>[level,names])),new Map([...byLevel].map(([level,names])=>[level,names.join(', ')])));
  assert.ok(item.includes[0].startsWith('8 actividades: '));
  for(const [level,names] of byLevel)assert.match(item.includes[0],new RegExp(`(^|[ :])${names.length} de ${level}(?![–\\w])`),`${set.download}: ${level}`);
  const minutes=acts.map(a=>a.minutes);
  assert.ok(item.answer.includes(`minutos (de ${Math.min(...minutes)} a ${Math.max(...minutes)})`));
  assert.ok(item.answer.includes('8 actividades')&&item.answer.includes(`PDF gratis de ${item.pages} páginas`));
  assert.ok(item.title.length<=60&&item.description.length>=110&&item.description.length<=170,set.download);
  // The file on disk has the pages the card states.
  const pdf=await readFile(`public${item.file}`);
  assert.equal((pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g)||[]).length,item.pages,item.file);
  // Links: its guide first, then a free exercise and the other February PDF.
  assert.equal(item.related[0].href,g.path);
  const other=SETS.find(x=>x!==set).download;
  assert.ok(item.related.some(link=>link.href===`/descargas/${other}`));
  assert.ok(item.related.some(link=>/^\/(material-ele\/ejercicio\/|ejercicios-de-)/.test(link.href)),'a free exercise');
  // No link of the card or of the guide goes through a redirect (the PDF prints them as written).
  for(const link of item.related)assert.ok(!m.isPrunedPath(link.href),link.href);
  for(const [,href] of JSON.stringify(g.sections).matchAll(/\]\((\/[^)\s]*)\)/g))assert.ok(!m.isPrunedPath(href),`${g.slug} links to ${href}, which redirects`);
  assert.ok(item.faq.some(f=>f.answer.includes(`«${g.h1.replace(/ \(A1–C1\)$/,'')}»`)),'the card names the web guide');
 }
 const script=await readFile('scripts/descargas/build-captacion.mjs','utf8');
 for(const set of SETS){
  assert.ok(script.includes(`slug: "${set.guide}"`)&&script.includes(`download: "/descargas/${set.download}"`),set.guide);
  const call=script.slice(script.indexOf(`slug: "${set.guide}"`));const block=call.slice(0,call.indexOf('});'));
  assert.deepEqual([...block.matchAll(/\{ id: "([a-z0-9-]+)", type: "(ol|ul)"/g)].map(x=>[x[1],x[2]]),set.parts,`${set.guide}: PDF parts`);
 }
});

test('the December guides and downloads lead to February, and the lists name the new material',async()=>{
 const paths=SETS.map(set=>guide(set.guide).path);
 for(const slug of ['actividades-de-navidad-para-clase-de-espanol','actividades-de-reyes-magos-en-clase-de-espanol','propositos-de-ano-nuevo-actividades-ele'])for(const path of paths)assert.ok(body(guide(slug)).includes(`](${path})`),`${slug} → ${path}`);
 for(const slug of ['material-ele-de-navidad','material-ele-de-reyes-magos','material-ele-de-ano-nuevo'])for(const set of SETS)assert.ok(D.descargaBySlug.get(slug).related.some(link=>link.href===`/descargas/${set.download}`),`${slug} → ${set.download}`);
 const llms=m.llmsTxt();
 assert.ok(llms.length<24000,`llms.txt has ${llms.length} characters`);
 for(const path of paths)assert.ok(llms.includes(`https://spanishcue.com${path}`),path);
 assert.match(llms,/San Valentín, Carnaval\)/);
 const hub=await readFile('app/descargas/page.tsx','utf8');
 assert.ok(hub.includes('material de Navidad, Reyes, San Valentín y Carnaval.')&&hub.includes('material de Navidad, Reyes Magos, Año Nuevo, San Valentín y Carnaval.'));
 const pkg=JSON.parse(await readFile('package.json','utf8'));
 assert.ok(pkg.scripts['test:seo'].includes('tests/material-ele-febrero.test.mjs'));
});

// The build keeps guide prose out of the Worker bundle and proves it with one 60-character run of plain prose per
// guide (plainRun in scripts/protect-client-assets.mjs). If that run also exists elsewhere in the code, for example
// because a guide repeats the subtitle of a class from the catalog, the build fails although nothing leaked: that
// stopped the first build of the Carnaval guide. Same probe here, so it fails in seconds and names the sentence.
test('the sentence the build uses to prove each guide left the Worker bundle exists only in that guide',async()=>{
 const plainRun=(value)=>{
  if(typeof value==='string')return value.match(/[A-Za-zÁÉÍÓÚáéíóúÑñü,. ]{60}/)?.[0];
  if(value&&typeof value==='object')for(const child of Object.values(value).reverse()){const hit=plainRun(child);if(hit)return hit;}
  return undefined;
 };
 const protect=await readFile('scripts/protect-client-assets.mjs','utf8');
 assert.ok(protect.includes('value.match(/[A-Za-zÁÉÍÓÚáéíóúÑñü,. ]{60}/)?.[0]')&&protect.includes('Object.values(value).reverse()'),'plainRun changed in the build script: copy it here');
 const sources=[];
 const walk=async(dir)=>{for(const entry of await readdir(dir,{withFileTypes:true})){const path=join(dir,entry.name);if(entry.isDirectory())await walk(path);else if(/\.(tsx?|mjs|json)$/.test(entry.name))sources.push([path,await readFile(path,'utf8')]);}};
 for(const dir of ['app','worker','db'])await walk(dir);
 assert.ok(sources.length>1500,`${sources.length} source files`);
 for(const guide of m.guiaPages){
  const probe=plainRun(guide.sections);
  assert.ok(probe,`${guide.slug} has no 60-character run of plain prose`);
  const files=sources.filter(([,text])=>text.includes(probe)).map(([path])=>path);
  assert.equal(files.length,1,`${guide.slug}: «${probe}» is also in ${files.join(', ')}. Reword that sentence of the guide.`);
 }
});
