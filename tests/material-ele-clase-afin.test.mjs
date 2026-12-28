// Ale, 2026-12-22 («necesitamos CTA que venda») and 2026-12-28 («más CTA»): a landing page sells the finished class
// of what the teacher searched, beside the title, with one button that starts the free trial inside it
// (tests/cta-que-venda.test.mjs). The dictation pages, the reading pages and the conversation boards hang from level
// guides that mostly list grammar classes, so their class comes from the whole catalog: app/material-ele/clase-afin.ts.
// The writing pages (2026-12-29) show the grammar class of their level that ends in a written text.
import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {build} from 'esbuild';

// The helper imports the shared components of Material ELE, which bring styles and Next modules with them: neither runs here.
const stub={name:'stub',setup(b){
 b.onResolve({filter:/^(next\/|server-only$|client-only$)|\.css$/},(a)=>({path:a.path,namespace:'stub'}));
 b.onLoad({filter:/.*/,namespace:'stub'},()=>({contents:'const f=()=>null; module.exports=new Proxy(f,{get:(t,k)=>k==="__esModule"?false:f});',loader:'js'}));
}};
const r=await build({stdin:{contents:'export {skillClassFor} from "./app/material-ele/clase-afin.ts"; export {lessons} from "./app/lesson-catalog.ts"; export {tablerosDeConversacion,TABLEROS_PATH} from "./app/material-ele/tableros.ts"; export {dictadoLevelPages,DICTADOS_PATH} from "./app/material-ele/dictados.ts"; export {lecturaLevelPages,LECTURA_PATH} from "./app/material-ele/lecturas.ts"; export {escrituraLevelPages,escrituraClassIds,ESCRITURA_PATH} from "./app/material-ele/escritura.ts"; export {heroClassFor} from "./app/material-ele/components.tsx";',resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'esm',jsx:'automatic',loader:{'.json':'json'},plugins:[stub],logLevel:'silent'});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const lesson=(id)=>m.lessons.find((item)=>item.id===id);
const world=(item)=>item.conversationMode==='play'||/(^|[^A-Za-z0-9])3D([^A-Za-z0-9]|$)/.test(item.tag??'');

function sells(card,level,category,where){
 assert.ok(card,`${where}: no class`);
 assert.equal(card.free,false,`${where}: the button starts the trial, so the class is PRO`);
 assert.equal(card.level,level,`${where}: a class made for that level alone`);
 assert.equal(card.category,category,where);
 assert.ok(card.lessonPath,`${where}: the trial needs the class to return to`);
 assert.equal(world(lesson(card.id)),false,`${where}: never a 3D world first`);
}

test('a conversation board shows a conversation class of its level, and the board classes of the catalog come first',()=>{
 assert.deepEqual(m.tablerosDeConversacion.map((board)=>board.band),['A1','A2','B1','B2']);
 for(const board of m.tablerosDeConversacion){
  const card=m.skillClassFor(board.band,'Conversación',board.path,'Tableros');
  sells(card,board.band,'Conversación',board.path);
  const boards=m.lessons.some((item)=>item.collection==='Tableros'&&item.level===board.band);
  assert.equal(lesson(card.id).collection==='Tableros',boards,`${board.path}: «Tableros» first when the level has one`);
 }
 // The catalog has a board class for B1 and for B2 today; the hub shows the B1 one.
 assert.equal(lesson(m.skillClassFor('B1','Conversación',m.TABLEROS_PATH,'Tableros').id).collection,'Tableros');
 assert.equal(lesson(m.skillClassFor('B2','Conversación','/material-ele/tableros/conversacion-b2','Tableros').id).collection,'Tableros');
});

test('a dictation page shows the listening class of its level',()=>{
 assert.deepEqual(m.dictadoLevelPages.map((page)=>page.level),['A1','A2','B1','B2','C1']);
 for(const page of m.dictadoLevelPages)sells(m.skillClassFor(page.level,'Escucha',page.path),page.level,'Escucha',page.path);
 sells(m.skillClassFor('A2','Escucha',m.DICTADOS_PATH),'A2','Escucha',m.DICTADOS_PATH);
});

// The catalog has no reading class: a teacher who looks for texts with questions is shown the other comprehension
// class of that level, the listening one, and not the general grammar offer.
test('a reading page shows the comprehension class of its level',()=>{
 assert.deepEqual(m.lecturaLevelPages.map((page)=>page.level),['A1','A2','B1','B2','C1']);
 for(const page of m.lecturaLevelPages)sells(m.skillClassFor(page.level,'Escucha',page.path),page.level,'Escucha',page.path);
 sells(m.skillClassFor('A2','Escucha',m.LECTURA_PATH),'A2','Escucha',m.LECTURA_PATH);
});

// The catalog has no class called «writing», but each level has a grammar class that ends in a written text
// (messages in A2, a complaint in B1, a formal text in B2, formal mail and reports in C1): that is the one shown.
test('a writing page shows the grammar class of its level that ends in a written text',()=>{
 assert.deepEqual(m.escrituraLevelPages.map((page)=>page.level),['A1','A2','B1','B2','C1']);
 for(const page of m.escrituraLevelPages){
  const card=m.heroClassFor(page.classIds,page.path);
  sells(card,page.level,'Gramática',page.path);
  assert.equal(card.id,page.classIds[0],`${page.path}: the first class of the list is the one shown`);
  assert.match([lesson(card.id).title,lesson(card.id).subtitle].join(' '),/escrib|mensajes|reclamación|texto|redactar|microproducción/i,`${page.path}: the class is about writing`);
 }
 const hub=m.heroClassFor(m.escrituraClassIds.A2,m.ESCRITURA_PATH);
 sells(hub,'A2','Gramática',m.ESCRITURA_PATH);
});

test('the eight page templates put that class beside the title and end the trial inside it',async()=>{
 const [board,boardHub,level,hub,reading,readingHub,writing,writingHub,helper]=await Promise.all(['app/material-ele/tableros/[tablero]/page.tsx','app/material-ele/tableros/page.tsx','app/material-ele/dictados/[nivel]/page.tsx','app/material-ele/dictados/page.tsx','app/material-ele/comprension-lectora/[nivel]/page.tsx','app/material-ele/comprension-lectora/page.tsx','app/material-ele/expresion-escrita/[nivel]/page.tsx','app/material-ele/expresion-escrita/page.tsx','app/material-ele/clase-afin.ts'].map((file)=>readFile(file,'utf8')));
 for(const [name,source] of Object.entries({board,boardHub,level,hub,reading,readingHub,writing,writingHub})){
  assert.match(source,/<HeroWithClass lesson=\{heroClass\}>/,name);
  assert.match(source,/<InlineProOffer [^>]*trialReturnTo=\{heroClass\?\.lessonPath\}/,name);
  assert.match(source,/<EleBuyBand [^>]*trialReturnTo=\{heroClass\?\.lessonPath\}/,name);
  // On a phone the card goes right after the title and its answer: they are the first three children of the hero.
  const hero=source.slice(source.indexOf('<HeroWithClass lesson={heroClass}>'),source.indexOf('</HeroWithClass>'));
  const children=hero.slice(hero.indexOf('<section')).split('\n').slice(1,4).map((line)=>line.trim());
  assert.match(children[0],/^<p className=\{[^}]*styles\.eyebrow/,name);
  assert.match(children[1],/^<h1 className=\{styles\.title\}>/,name);
  assert.match(children[2],/<Respuesta text=\{/,name);
 }
 // A grammar board sells the grammar class of its own topic, as the page of that topic does.
 assert.match(board,/const heroClass = grammar \? \(topic \? heroClassFor\(topic\.lessonIds, board\.path\) : undefined\) : skillClassFor\(board\.band, "Conversación", board\.path, "Tableros"\);/);
 assert.match(level,/const heroClass = skillClassFor\(page\.level, "Escucha", page\.path\);/);
 assert.match(reading,/const heroClass = skillClassFor\(page\.level, "Escucha", page\.path\);/);
 assert.match(writing,/const heroClass = heroClassFor\(page\.classIds, page\.path\);/);
 assert.match(writingHub,/const heroClass = heroClassFor\(escrituraClassIds\.A2, ESCRITURA_PATH\);/);
 // Prices, counts and offers stay in the shared card: the helper only chooses the class.
 assert.doesNotMatch(helper,/US\$|prueba|gratis|pase/i);
});
