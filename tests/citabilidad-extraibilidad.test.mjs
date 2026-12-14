import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {build} from 'esbuild';

// Owner plan «máxima citabilidad», phase 2 (2026-12-02): literal answer under 40 words + «Listo para clase» block.
const r=await build({stdin:{contents:'export * from "./app/material-ele/listo-para-clase.ts"; export {fichaContent} from "./app/material-ele/ficha-content.ts"; export {fichaPages} from "./app/material-ele/fichas.ts"; export {fichasGratis} from "./app/material-ele/fichas-gratis.ts"; export {guiaPages} from "./app/material-ele/guias.ts"; export {guiaRespuestas} from "./app/material-ele/guia-respuestas.ts"; export {elePages} from "./app/material-ele/data.ts"; export {temaPages,temaLevelPages} from "./app/material-ele/temas.ts"; export {actividadPages,ejercicioPages,preguntasPages} from "./app/material-ele/actividades.ts"; export {plantillas} from "./app/material-ele/plantillas.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,format:'esm',platform:'node',logLevel:'error'});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));

const ok=(label,e)=>{
 const words=e.answer.split(/\s+/).filter(Boolean).length;
 assert.ok(words>=8&&words<40,`${label}: answer has ${words} words`);
 assert.doesNotMatch(e.answer,/^(En esta (página|guía)|Aquí|Bienvenid)/,`${label}: no preamble`);
 assert.equal(e.listo.length,5,`${label}: five lines`);
 for(const line of e.listo)assert.ok(line.length>=12&&!line.includes('**')&&!line.includes('undefined'),`${label}: ${line}`);
};

test('every resource and topic page gets a literal answer under 40 words and a five-line sequence',async()=>{
 for(const p of m.fichaPages){const c=await m.fichaContent(p.id,p.sample);if(c)ok(p.path,m.fichaExtractable({name:p.name,level:p.level,path:p.path,free:false},c));}
 for(const p of m.fichasGratis){const e=m.fichaExtractable({name:p.name,level:p.level,path:p.freePath,free:true},await m.fichaContent(p.id,false));ok(p.freePath,e);const t=e.answer+' '+e.listo.join(' ');assert.doesNotMatch(t,/\bPRO\b/,'no PRO');assert.doesNotMatch(t,/suscrip|US\$|\$\d/i,`free section stays free of payment words: ${t}`);}
 for(const p of m.guiaPages)ok(p.path,m.guiaExtractable(p,m.guiaRespuestas[p.slug]));
 for(const p of m.elePages)ok(p.path,m.eleExtractable(p));
 for(const p of m.temaPages)ok(p.path,m.temaExtractable(p));
 for(const p of m.temaLevelPages)ok(p.path,m.temaLevelExtractable(p));
 for(const p of m.actividadPages)ok(p.path,m.actividadExtractable(p));
 for(const p of m.ejercicioPages)ok(p.path,m.ejercicioExtractable(p));
 for(const p of m.preguntasPages)ok(p.path,m.preguntasExtractable(p));
 for(const p of m.plantillas)ok(p.path,m.plantillaExtractable(p));
});

test('shortAnswer keeps whole sentences and never reaches 40 words',()=>{
 const long=Array.from({length:12},(_,i)=>`Frase número ${i} con cinco palabras.`).join(' ');
 const out=m.shortAnswer(long);
 assert.ok(out.split(/\s+/).length<40);
 assert.match(out,/\.$/);
 assert.equal(m.sourceLine('/material-ele/a1'),'Fuente: SpanishCue — https://spanishcue.com/material-ele/a1');
});

test('pages render the answer right under the H1 and the copyable block with its source inside',()=>{
 const pages={
  'app/material-ele/ficha/[slug]/page.tsx':'page.h1',
  'app/material-ele/fichas-gratis/[slug]/page.tsx':'page.freeH1',
  'app/material-ele/fichas-para-profes/[slug]/page.tsx':'page.freeH1',
  'app/material-ele/guia/[articulo]/page.tsx':'page.h1',
  'app/material-ele/[slug]/page.tsx':'fill(rewrite?.h1 ?? page.h1)',
  'app/material-ele/[slug]/[tema]/page.tsx':'fill(rewrite?.h1 ?? page.h1)',
  'app/material-ele/[slug]/[tema]/[nivel]/page.tsx':'fill(rewrite?.h1 ?? page.h1)',
  'app/material-ele/plantillas/[slug]/page.tsx':'page.h1',
  'app/material-ele/banco-components.tsx':'h1',
 };
 for(const [file,h1] of Object.entries(pages)){
  const src=readFileSync(file,'utf8');
  const at=src.indexOf(`<h1 className={styles.title}>{${h1}}</h1>`);
  assert.ok(at>0,`${file}: h1`);
  assert.match(src.slice(at,at+200),/<\/h1>\s*\n\s*(\{extract \? )?<Respuesta text=\{extract\.answer\}/,`${file}: answer is the first paragraph`);
  assert.match(src,/<ListoParaClase lines=\{extract\.listo\} path=\{[a-zA-Z.]+\} \/>/,`${file}: copy block`);
 }
 for(const file of ['app/material-ele/actividad/[slug]/page.tsx','app/material-ele/ejercicio/[slug]/page.tsx','app/material-ele/preguntas/[nivel]/page.tsx'])assert.match(readFileSync(file,'utf8'),/<BancoFrame extract=\{/,file);
 const block=readFileSync('app/material-ele/ListoParaClase.tsx','utf8');
 assert.ok(block.includes('<pre')&&block.includes('sourceLine(path)'),'source line inside the <pre>');
 assert.ok(readFileSync('scripts/protect-client-assets.mjs','utf8').includes('"app/material-ele/CopyBlock.tsx"'),'copy button is a public client root');
});

test('every teaching guide links three worksheets and every worksheet its guide, never with «aquí»',async()=>{
 const g=await build({stdin:{contents:'export * from "./app/material-ele/guia-fichas.ts"; export {fichaPages} from "./app/material-ele/fichas.ts"; export {fichasGratis} from "./app/material-ele/fichas-gratis.ts"; export {guiaPages} from "./app/material-ele/guias.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,format:'esm',platform:'node',logLevel:'error'});
 const x=await import('data:text/javascript;base64,'+Buffer.from(g.outputFiles[0].text).toString('base64'));
 const guidePaths=new Set(x.guiaPages.map(p=>p.path));
 for(const [slug,links] of x.fichasByGuia){
  assert.equal(links.length,3,slug);
  assert.equal(new Set(links.map(l=>l.href)).size,3,`${slug}: three different sheets`);
  assert.equal(new Set(links.map(l=>l.anchor.split(/\s/)[0])).size>1,true,`${slug}: varied anchors`);
 }
 const anchors=new Set();
 for(const page of [...x.fichaPages,...x.fichasGratis]){
  const link=x.guiaForFicha(page.id);
  assert.ok(link&&guidePaths.has(link.href),String(page.id));
  assert.doesNotMatch(link.anchor,/\baquí\b|click|clic/i);
  anchors.add(link.anchor.split(':')[0].split(',')[0].slice(0,12));
 }
 assert.ok(anchors.size>=3,'anchor wording varies');
});
