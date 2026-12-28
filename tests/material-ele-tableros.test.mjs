import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {build} from 'esbuild';
const r=await build({stdin:{contents:'export * from "./app/material-ele/tableros.ts"; export {default as sitemap} from "./app/sitemap.ts"; export {indiceEntries,materialEleAtom,pageDates} from "./app/material-ele/indice.ts"; export {llmsTxt} from "./app/llms.ts"; export {isEdgeCacheablePath} from "./app/seo.ts"; export {elePageBySlug} from "./app/material-ele/data.ts";',resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'esm',loader:{'.json':'json'}});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const words=(text)=>text.split(/\s+/).filter(Boolean).length;

test('eighteen boards of thirty squares: twenty-six of their own and the four shared ones in fixed places',()=>{
 assert.equal(m.tableros.length,18);
 assert.equal(m.tablerosDeGramatica.length,14);
 assert.equal(m.tablerosDeConversacion.length,4);
 assert.equal(new Set(m.tableros.map(b=>b.slug)).size,18,'duplicate slugs');
 assert.equal(m.TABLERO_CASILLAS,30);assert.equal(m.TABLERO_FRASES,26);
 assert.deepEqual(Object.keys(m.CASILLAS_ESPECIALES).map(Number),[7,13,20,26]);
 const all=[];
 for(const board of m.tableros){
  assert.match(board.slug,/^[a-z][a-z0-9-]+$/,board.slug);
  assert.ok(m.TABLERO_BANDS.includes(board.band)&&board.level.startsWith(board.band),`${board.slug}: level ${board.level} does not start at ${board.band}`);
  assert.equal(board.squares.length,26,board.slug);
  const cells=m.tableroCasillas(board);
  assert.equal(cells.length,30,board.slug);
  assert.deepEqual(cells.map(c=>c.n),Array.from({length:30},(_,i)=>i+1));
  assert.deepEqual(cells.filter(c=>c.effect).map(c=>[c.n,c.effect]),[[7,'again'],[13,'back'],[20,'forward'],[26,'skip']],board.slug);
  // Going back or forward two squares always lands on a square with a sentence, never on another shared one.
  assert.ok(!cells[13-2-1].effect&&!cells[20+2-1].effect,board.slug);
  for(const cell of cells){
   assert.ok(cell.text===cell.text.trim()&&cell.text.length>=10&&cell.text.length<=70,`${board.slug} ${cell.n}: «${cell.text}»`);
   // A board asks for a sentence, not a question: nothing here enters the site's index of class questions.
   assert.doesNotMatch(cell.text,/[¿?]/,`${board.slug} ${cell.n}`);
   if(!cell.effect)all.push(cell.text);
  }
 }
 assert.equal(all.length,18*26);
 assert.equal(new Set(all).size,all.length,'a sentence is repeated in two boards');
 for(const band of m.TABLERO_BANDS)assert.ok(m.tablerosForBand(band).length>=1,band);
});

test('grammar boards: a gap and its answer in every square, and three typical errors with the right form',()=>{
 for(const board of m.tablerosDeGramatica){
  for(const cell of m.tableroCasillas(board).filter(c=>!c.effect)){
   assert.equal((cell.text.match(/___/g)||[]).length,1,`${board.slug} ${cell.n}: one gap`);
   assert.ok(cell.answer&&cell.answer===cell.answer.trim()&&!/[.!]$/.test(cell.answer),`${board.slug} ${cell.n}: answer`);
   // A sentence that starts with the gap takes a capital in the answer; in any other place it does not.
   const first=cell.text.replace(/^\([^)]*\)\s*/,'').startsWith('___');
   assert.equal(/^[A-ZÁÉÍÓÚ]/.test(cell.answer),first,`${board.slug} ${cell.n}: capital of «${cell.answer}»`);
  }
  assert.equal(board.errors.length,3,board.slug);
  for(const [wrong,right,why] of board.errors){
   assert.ok(wrong!==right&&wrong.length>5&&right.length>5,`${board.slug}: ${wrong}`);
   assert.ok(why.length>20&&!/\.$/.test(why),`${board.slug}: the page adds the full stop to «${why}»`);
  }
  assert.ok(board.frases&&board.frases.length>=20&&board.frases.length<=50,board.slug);
  assert.equal(board.support,undefined,board.slug);
 }
 const answers=(slug)=>m.tableroCasillas(m.tableroBySlug.get(slug)).filter(c=>c.answer).map(c=>c.answer.toLowerCase());
 for(const answer of answers('por-y-para'))assert.match(answer,/^(por|para)$/);
 for(const answer of answers('ser-y-estar'))assert.match(answer,/^(soy|eres|es|somos|sois|son|estoy|estás|está|estamos|estáis|están)$/);
 for(const answer of answers('preterito-perfecto'))assert.match(answer,/^(me |te |se |nos |os )?(he|has|ha|hemos|habéis|han) \p{L}*(ado|ido|to|cho|ído)$/u);
 for(const answer of answers('gustar'))assert.match(answer,/^(me|te|le|nos|os|les) \p{L}+$/u);
 for(const answer of answers('verbos-reflexivos'))assert.match(answer,/^(me|te|se|nos|os) \p{L}+$/u);
 // Both answers appear often enough for the choice to be a real one.
 const count=(slug,pattern)=>answers(slug).filter(a=>pattern.test(a)).length;
 assert.ok(count('por-y-para',/^por$/)>=10&&count('por-y-para',/^para$/)>=10);
 assert.ok(count('ser-y-estar',/^(soy|eres|es|somos|sois|son)$/)>=10&&count('ser-y-estar',/^est/)>=10);
});

test('conversation boards: topics instead of answers, support phrases, and more speaking time at each level',()=>{
 assert.deepEqual(m.tablerosDeConversacion.map(b=>[b.band,b.seconds]),[['A1',20],['A2',30],['B1',45],['B2',60]]);
 // More seconds a turn make a longer game, and the page says so instead of one figure for every board.
 assert.deepEqual(m.tablerosDeConversacion.map(b=>b.minutes),['15 a 20 minutos','20 a 30 minutos','30 a 35 minutos','35 a 45 minutos']);
 assert.ok(m.tablerosDeGramatica.every(b=>b.minutes==='15 a 20 minutos'&&b.planMinutes===15));
 for(const board of m.tableros){
  const [from,to]=board.minutes.match(/\d+/g);
  const time=board.faq.find(f=>f.question==='¿Cuántos minutos de clase ocupa este tablero?');
  assert.ok(time.answer.startsWith(`Entre ${from} y ${to} minutos con tres o cuatro jugadores`),board.slug);
  assert.ok(board.planMinutes>=15&&board.planMinutes<=20,board.slug);
  // The level is named once in the label: a conversation board already has it in its name.
  assert.equal(board.label.split(board.level).length-1,1,board.label);
  const online=board.faq.find(f=>f.question==='¿Cómo se juega al tablero en una clase online?').answer;
  assert.equal(/cronómetro/.test(online),board.kind==='conversacion',board.slug);
  assert.equal(/solución oculta/.test(online),board.kind==='gramatica',board.slug);
 }
 for(const board of m.tablerosDeConversacion){
  assert.ok(m.tableroCasillas(board).every(c=>c.answer===undefined),board.slug);
  assert.equal(board.support.length,8,board.slug);
  assert.equal(board.errors,undefined,board.slug);
  assert.ok(board.name.endsWith(board.level)&&!board.title.includes('('),`${board.slug}: the level is said once`);
  // The level guide of the same level exists, so the page can link it.
  assert.equal(m.elePageBySlug.get(board.topic)?.kind,'level',board.slug);
 }
});

test('one page per board and a hub: titles, descriptions and short answers fit, and nothing sells what the page is not',()=>{
 for(const page of [...m.tableros,m.tableroHub]){
  assert.ok(page.title.length>=45&&page.title.length<=70,`${page.path}: title ${page.title.length}`);
  assert.ok(page.description.length>=110&&page.description.length<=165,`${page.path}: description ${page.description.length}`);
  assert.ok(words(page.answer)>=8&&words(page.answer)<=39,`${page.path}: answer ${words(page.answer)} words`);
  assert.ok(page.faq.length>=5,page.path);
  assert.equal(new Set(page.faq.map(item=>item.question)).size,page.faq.length,page.path);
  for(const item of page.faq)assert.ok(item.question.startsWith('¿')&&item.question.endsWith('?')&&words(item.answer)>=12&&words(item.answer)<=60,`${page.path}: ${item.question}`);
 }
 assert.equal(new Set(m.tableros.map(b=>b.title)).size,18);
 assert.equal(new Set(m.tableros.map(b=>b.description)).size,18);
 assert.equal(new Set(m.tableros.map(b=>b.practises)).size,18);
 for(const board of m.tableros){
  assert.equal(board.path,`/material-ele/tableros/${board.slug}`);
  assert.ok(board.title.startsWith(board.name)&&board.title.includes('PDF')&&board.h1.startsWith(board.name)&&board.title.includes(board.level),board.path);
  assert.ok(board.answer.includes(' es un juego de recorrido de 30 casillas'),board.path);
  assert.ok(board.task.length>40&&board.after.length>60&&board.practises.length>30&&!/[.:;]$/.test(board.practises),board.path);
  assert.equal(m.tableroBySlug.get(board.slug),board);
  assert.equal(m.tableroByTopic.get(board.topic),board,`${board.slug}: two boards share the topic ${board.topic}`);
  // The page it links for the explanation exists.
  assert.ok(m.elePageBySlug.get(board.topic),`${board.slug}: no Material ELE page «${board.topic}»`);
 }
 // No instruction addresses a class in «vosotros» (the squares may conjugate it), and the site rules hold.
 const instructions=JSON.stringify([m.tableros.map(b=>[b.task,b.after,b.errors,b.faq,b.description,b.answer]),m.reglasTablero,m.variantesTablero,m.sinDado,m.tableroHub]);
 assert.doesNotMatch(instructions,/\b(tirad|jugad|decid|poned|elegid|podéis|vuestr[oa]s?)\b/i);
 const copy=JSON.stringify([m.tableros.map(b=>({...b,squares:[]})),m.tableroHub,m.reglasTablero,m.variantesTablero,m.sinDado]);
 assert.doesNotMatch(copy,/\bA0\b/);
 assert.doesNotMatch(copy,/sin cuenta|sin registr/i);
 assert.doesNotMatch(copy,/\b3D\b/);
 assert.doesNotMatch(copy,/US\$|€|gratis/i,'the pages say what the board is, not what it costs');
 assert.equal(m.reglasTablero.length,6);
 assert.ok(m.variantesTablero.length>=6&&m.sinDado.length>=4);
 // The rules name the four shared squares by their numbers.
 for(const n of Object.keys(m.CASILLAS_ESPECIALES))assert.ok(m.reglasTablero.some(([,how])=>how.includes(`(${n})`)),`rule for square ${n}`);
});

test('the pages are in the sitemap, the index and the feed with their publication day',()=>{
 const byUrl=new Map(m.sitemap().map(x=>[x.url,x]));
 const entries=new Map(m.indiceEntries.map(e=>[e.path,e]));
 const feed=m.materialEleAtom();
 assert.match(m.tablerosPublished,/^202\d-\d\d-\d\d$/);
 assert.ok(m.tablerosPublished<=new Date().toISOString().slice(0,10),'a page is never dated in the future');
 for(const path of [m.TABLEROS_PATH,...m.tableros.map(b=>b.path)]){
  const item=byUrl.get(`https://spanishcue.com${path}`);
  assert.ok(item,`${path} is not in the sitemap`);
  assert.equal(item.lastModified,m.tablerosPublished,path);
  assert.equal(entries.get(path)?.published,m.tablerosPublished,path);
  assert.deepEqual(m.pageDates(path),{datePublished:m.tablerosPublished,dateModified:m.tablerosPublished});
  assert.ok(feed.includes(`https://spanishcue.com${path}`),`${path} is not in the feed`);
  assert.equal(m.isEdgeCacheablePath(path),true,path);
 }
 assert.ok(m.llmsTxt().includes(`https://spanishcue.com${m.TABLEROS_PATH}`));
});

test('wiring: the board renders whole from the server, prints, and its die is a public client root',async()=>{
 const [board,hub,game,parts,guide,home,popular,protect,chunks,css,pkg]=await Promise.all(['app/material-ele/tableros/[tablero]/page.tsx','app/material-ele/tableros/page.tsx','app/material-ele/TableroJuego.tsx','app/material-ele/tablero-components.tsx','app/material-ele/[slug]/page.tsx','app/material-ele/page.tsx','app/material-ele/PopularLinks.tsx','scripts/protect-client-assets.mjs','scripts/free-lesson-chunks.mjs','app/material-ele/tablero.module.css','package.json'].map(file=>readFile(file,'utf8')));
 assert.match(board,/generateStaticParams/);
 // A conversation board passes its speaking time, so the square on screen shows a clock; a grammar board shows the answer instead.
 assert.match(board,/<TableroJuego casillas=\{casillas\} task=\{board\.task\} seconds=\{grammar \? undefined : board\.seconds\} \/>/);
 assert.match(game,/\{seconds \? <Cronometro /);
 assert.match(board,/<ReglasList board=\{board\} \/>/);
 assert.match(board,/<PrintButton /);
 assert.match(board,/<SolucionesTable board=\{board\} \/>/);
 assert.match(board,/<ErroresTable board=\{board\} \/>/);
 assert.match(board,/<EleNewsletterInline source=\{board\.path\} \/>/);
 assert.match(hub,/<EleNewsletterInline source=\{TABLEROS_PATH\} \/>/);
 for(const file of [board,hub]){assert.match(file,/faqPageSchema\(/);assert.match(file,/<Respuesta text=/);assert.match(file,/<ListoParaClase /);assert.doesNotMatch(file,/"use client"/);}
 for(const id of ['gramatica','conversacion','como-se-juega','sin-dado','variantes','corregir'])assert.ok(hub.includes(`id="${id}"`),`hub section ${id}`);
 for(const id of ['tablero','como-se-juega','soluciones','errores','frases-de-apoyo','despues'])assert.ok(board.includes(`id="${id}"`),`board section ${id}`);
 // The die and the tokens are the only client code, and a free page may only load client components that are public roots (incident 2026-12-02).
 assert.match(game,/^"use client";/);
 assert.doesNotMatch(parts,/"use client"/);
 for(const root of ['app/material-ele/TableroJuego.tsx','app/material-ele/PrintButton.tsx','app/material-ele/ShareSnippet.tsx'])assert.ok(protect.includes(`"${root}"`),root);
 assert.ok(chunks.includes('"/material-ele/tableros/preterito-indefinido"'));
 // Every square is in the server HTML as text; the die only moves tokens. Nothing random runs while rendering.
 assert.match(game,/casillas\.map\(\(square\)/);
 assert.equal((game.match(/Math\.random/g)||[]).length,1);
 assert.match(game,/const throwDie = \(\) => \{[^]*Math\.random/);
 // On paper the squares sit on five columns. The first sheet is the title and the board alone, the second what the
 // teacher needs during the game, and the answer key of a grammar board is the last one, by itself, for a referee.
 assert.match(css,/@media print \{[^]*grid-template-columns: repeat\(5, minmax\(0, 1fr\)\)/);
 assert.match(css,/\.sheet \{ break-before: page;/);
 assert.match(css,/\.boardSheet :global\(section\) > :global\(h2\) \{ display: none; \}/);
 assert.match(board,/<div className=\{css\.boardSheet\}>\s*<Section id="tablero"/);
 const order=['id="tablero"','id="como-se-juega"','id="errores"','id="frases-de-apoyo"','id="despues"','id="soluciones"'].map(id=>board.indexOf(id));
 assert.deepEqual(order,[...order].sort((a,b)=>a-b),'board, rules, errors or support phrases, follow-up task, answer key');
 assert.equal((board.match(/className=\{css\.sheet\}/g)||[]).length,2);
 // What only makes sense on a screen stays off the paper.
 for(const block of ['<ListoParaClase ','<Faq ','<ShareSnippet ','<EleBuyBand ','<InlineProOffer ','<EleNewsletterInline '])assert.match(board,new RegExp(`className=\\{print\\.noPrint\\}>(<Section [^>]*>)?${block}`),block);
 assert.match(guide,/tableroByTopic\.get\(page\.slug\)/);
 // The guide that ranks for «juegos de gramática» sends its readers to the boards.
 assert.match(await readFile('app/material-ele/guias-growth-2026-12-09.ts','utf8'),/\[tableros para clase de ELE\]\(\/material-ele\/tableros\)/);
 assert.match(home,/href=\{TABLEROS_PATH\}/);
 assert.match(popular,/"\/material-ele\/tableros"/);
 assert.ok(JSON.parse(pkg).scripts['test:seo'].includes('tests/material-ele-tableros.test.mjs'));
});
