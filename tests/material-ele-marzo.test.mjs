import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {build} from 'esbuild';
// March seasonal guide (Día Internacional de la Mujer, 8 March; 2026-12-30): like the February guides, the page, its
// download card and the PDF printed from its own sections (scripts/descargas/build-captacion.mjs) must say the same.
const r=await build({stdin:{contents:'export {guiaPages} from "./app/material-ele/guias.ts"; export {marzoGuias} from "./app/material-ele/guias-marzo.ts"; export * as Descargas from "./app/descargas/data.ts"; export {guiaRespuestas} from "./app/material-ele/guia-respuestas.ts"; export {shortAnswer} from "./app/material-ele/listo-para-clase.ts"; export {isPrunedPath} from "./app/seo-prune.ts"; export {llmsTxt} from "./app/llms.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,format:'esm',platform:'node',logLevel:'error'});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const D=m.Descargas;
const SLUG='actividades-del-dia-de-la-mujer-para-clase-de-espanol';
const DOWNLOAD='material-ele-del-dia-de-la-mujer';
const PARTS=[['ocho-actividades','ol'],['por-nivel','ul'],['vocabulario','ul'],['referentes','ul'],['errores','ul'],['sesion-45','ol']];
const g=m.guiaPages.find(x=>x.slug===SLUG);
const list=(id,type)=>g.sections.find(s=>s.id===id)?.blocks.find(b=>b.type===type)?.items;
const ACTIVITY=/^\*\*(.+?) \(([ABC][12](?:–[ABC][12])?), (\d+) min\)\.\*\* Objetivo: \S/;
const acts=()=>list('ocho-actividades','ol').map(item=>{const x=item.match(ACTIVITY);assert.ok(x,item.slice(0,60));return {name:x[1],level:x[2],minutes:Number(x[3])};});
const body=()=>g.sections.flatMap(s=>s.blocks).flatMap(b=>b.type==='p'?[b.text]:b.items).join('\n');

test('the 8 March guide has eight activities from A1 to C1 and a 45-minute session',()=>{
 assert.ok(g);assert.equal(m.marzoGuias.length,1);
 assert.equal(g.kicker,'Guía estacional · Marzo');assert.equal(g.published,'2026-12-30');
 const a=acts();assert.equal(a.length,8);assert.equal(new Set(a.map(x=>x.name)).size,8);
 assert.equal(a[0].level,'A1');assert.match(a.at(-1).level,/C1$/);
 for(const x of a)assert.ok(x.minutes>=8&&x.minutes<=15,x.name);
 assert.ok(list('ocho-actividades','ol').filter(item=>/\]\(\/(material-ele|gramatica)\//.test(item)).length>=7);
 assert.equal(list('sesion-45','ol').reduce((sum,item)=>sum+Number(item.match(/\((\d+) min\)/)[1]),0),45);
 assert.equal(list('vocabulario','ul').length,4);
 for(const [id,type] of PARTS)assert.ok(list(id,type)?.length>=4,id);
 assert.doesNotMatch(body()+g.faq.map(f=>f.answer).join(' '),/sin cuenta|sin registr|\b3D\b/i);
 const answer=m.shortAnswer(m.guiaRespuestas[SLUG].answer);assert.match(answer,/\.$/);
 // It links the February guides and leads to a class of the topic.
 assert.ok(body().includes('](/material-ele/guia/actividades-de-carnaval-para-clase-de-espanol)'));
 assert.equal(g.lessonIds[0],613);
});

test('the dates in the guide are real: 8 March 2027 is a Monday',()=>{
 const d=new Date(Date.UTC(2027,2,8));assert.equal(d.getUTCDay(),1);
 assert.ok(body().includes('En 2027 cae en lunes'));
 assert.ok(g.faq.some(f=>f.answer.includes('En 2027 el 8 de marzo cae en lunes')));
});

test('the guide offers its own PDF under the title and the file has the pages the card states',async()=>{
 const item=D.descargaBySlug.get(DOWNLOAD);assert.ok(item);
 assert.equal(D.descargaForPath(g.path).slug,DOWNLOAD);
 assert.equal(D.descargaForPath(D.descargaPath(item)).slug,DOWNLOAD);
 assert.equal(item.key,'mujer');assert.equal(item.top,true);
 const byLevel=new Map();for(const a of acts())byLevel.set(a.level,[...(byLevel.get(a.level)??[]),a.name]);
 assert.deepEqual(new Map(item.table.rows.map(([level,names])=>[level,names])),new Map([...byLevel].map(([level,names])=>[level,names.join(', ')])));
 const pdf=await readFile(`public${item.file}`);
 assert.equal((pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g)||[]).length,item.pages);
 assert.ok(item.answer.includes(`PDF gratis de ${item.pages} páginas`));
 for(const f of [item.preview,item.og])await readFile(`public${f}`);
 assert.equal(item.related[0].href,g.path);
 for(const link of item.related)assert.ok(!m.isPrunedPath(link.href),link.href);
 for(const [,href] of JSON.stringify(g.sections).matchAll(/\]\((\/[^)\s]*)\)/g))assert.ok(!m.isPrunedPath(href),href);
 const script=await readFile('scripts/descargas/build-captacion.mjs','utf8');
 const call=script.slice(script.indexOf(`slug: "${SLUG}"`));const block=call.slice(0,call.indexOf('});'));
 assert.deepEqual([...block.matchAll(/\{ id: "([a-z0-9-]+)", type: "(ol|ul)"/g)].map(x=>[x[1],x[2]]),PARTS);
 assert.ok(m.llmsTxt().includes(`https://spanishcue.com${g.path}`));
});
