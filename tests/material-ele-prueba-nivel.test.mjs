import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {build} from 'esbuild';
const r=await build({stdin:{contents:'export * from "./app/material-ele/prueba-nivel.ts"; export * as Descargas from "./app/descargas/data.ts"; export {default as sitemap} from "./app/sitemap.ts"; export {indiceEntries,materialEleAtom,pageDates} from "./app/material-ele/indice.ts"; export {llmsTxt} from "./app/llms.ts"; export {isEdgeCacheablePath} from "./app/seo.ts"; export {guiaPages} from "./app/material-ele/guias.ts"; export {plantillas} from "./app/material-ele/plantillas.ts";',resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'esm',loader:{'.json':'json'}});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const words=(text)=>text.split(/\s+/).filter(Boolean).length;
const BOOKLET='prueba-de-nivel-de-espanol';

test('fifty sentences in five blocks of ten, each with one right option out of three',()=>{
 assert.deepEqual(m.NIVEL_LEVELS,['A1','A2','B1','B2','C1']);
 assert.equal(m.nivelItemCount,50);
 const stems=new Set();
 const positions=[0,0,0];
 for(const block of m.nivelBlocks){
  assert.equal(block.items.length,m.NIVEL_BLOCK_SIZE,block.level);
  assert.ok(block.covers.length>60&&block.covers.endsWith('.'),block.level);
  const inBlock=[0,0,0];
  for(const item of block.items){
   const stem=`${item.before}___${item.after}`;
   assert.ok(!stems.has(stem),`repeated sentence: ${stem}`);stems.add(stem);
   assert.ok(`${item.before}${item.after}`.trim().length>8,stem);
   assert.equal(item.options.length,3,stem);
   assert.equal(new Set(item.options.map(o=>o.toLowerCase())).size,3,`${stem}: repeated option`);
   assert.ok(Number.isInteger(item.answer)&&item.answer>=0&&item.answer<3,stem);
   assert.ok(item.why.length>15&&item.measures.length>5,stem);
   positions[item.answer]++;inBlock[item.answer]++;
  }
  // A student who always marks the same letter must not pass a block.
  for(const count of inBlock)assert.ok(count>=2&&count<=4,`${block.level}: right answers by position ${inBlock}`);
  const letters=block.items.map(item=>item.answer).join('');
  assert.doesNotMatch(letters,/(\d)\1\1/,`${block.level}: the same position three times in a row (${letters})`);
  // The quiz of the page does not carry the label of what each sentence measures.
  const quiz=m.nivelQuiz(block);
  assert.equal(quiz.length,block.items.length);
  for(const q of quiz)assert.deepEqual(Object.keys(q).sort(),['after','answer','before','options','why']);
 }
 for(const count of positions)assert.ok(count>=15&&count<=18,`right answers by position: ${positions}`);
 assert.deepEqual(m.NIVEL_LEVELS.map(m.nivelFirstNumber),[1,11,21,31,41]);
 assert.deepEqual([0,1,2].map(m.nivelLetter),['a','b','c']);
});

test('the scoring rule: seven of ten is out of reach of guessing and the table covers every result',()=>{
 assert.equal(m.NIVEL_BLOCK_SIZE,10);
 assert.equal(m.NIVEL_PASS,7);
 // Binomial with p = 1/3: the copy says «menos de 2 veces de cada 100».
 assert.ok(m.nivelGuessProbability>0.019&&m.nivelGuessProbability<0.02,String(m.nivelGuessProbability));
 assert.deepEqual(m.nivelResults.map(row=>row.failed),[...m.NIVEL_LEVELS,null]);
 for(const row of m.nivelResults){
  if(row.failed)assert.equal(row.start,row.failed);
  assert.ok(row.note.length>40,row.start);
 }
 assert.ok(m.nivelPage.faq.some(item=>/menos de 2 veces de cada 100/.test(item.answer)));
 assert.ok(m.nivelPage.answer.includes(`menos de ${m.NIVEL_PASS} aciertos`));
});

test('the oral interview and the writing tasks cover the five levels',()=>{
 assert.deepEqual(m.nivelOral.map(row=>row.level),m.NIVEL_LEVELS);
 const prompts=m.nivelOral.flatMap(row=>row.questions);
 assert.equal(new Set(prompts).size,10);
 for(const row of m.nivelOral){
  assert.equal(row.questions.length,2,row.level);
  for(const prompt of row.questions)assert.ok(prompt.length>20,prompt);
  assert.ok(row.listen.length>40,row.level);
 }
 assert.deepEqual(m.nivelWriting.map(row=>row.band),['A1–A2','B1','B2–C1']);
 for(const row of m.nivelWriting)assert.ok(/^\d+ a \d+ palabras$/.test(row.words)&&row.task.length>60&&row.look.length>60,row.band);
});

test('the page copy fits and never claims to certify a level',()=>{
 const page=m.nivelPage;
 assert.equal(page.path,'/material-ele/prueba-de-nivel-de-espanol');
 assert.ok(page.title.length>=45&&page.title.length<=70,`title ${page.title.length}`);
 assert.ok(page.description.length>=110&&page.description.length<=165,`description ${page.description.length}`);
 assert.ok(words(page.answer)<=39,`answer ${words(page.answer)} words`);
 assert.ok(page.h1.includes(`${m.nivelItemCount} preguntas`)&&page.description.includes(`${m.nivelItemCount} preguntas`));
 assert.ok(page.faq.length>=5);
 for(const item of page.faq)assert.ok(item.question.endsWith('?')&&words(item.answer)>=12&&words(item.answer)<=60,item.question);
 // It places a new student; it is not an exam. The only mention of «oficial» is the answer that says so.
 assert.doesNotMatch([page.title,page.description,page.h1,page.answer].join('\n'),/oficial|certific|acredit/i);
 assert.ok(page.faq.some(item=>/oficial/.test(item.question)&&/^No\./.test(item.answer)));
 // Site rules: no «A0» in teacher pages, no promise of «sin registro» (the PDF asks for an email), no «3D» pitch.
 const copy=JSON.stringify([page,m.nivelResults,m.nivelOral,m.nivelWriting,m.nivelBlocks.map(block=>block.covers)]);
 assert.doesNotMatch(copy,/\bA0\b/);
 assert.doesNotMatch(copy,/sin cuenta|sin registr/i);
 assert.doesNotMatch(copy,/\b3D\b/);
});

test('the page is in the sitemap, the index, the feed and llms.txt with its publication day',()=>{
 const item=m.sitemap().find(x=>x.url===`https://spanishcue.com${m.NIVEL_PATH}`);
 assert.ok(item,'the page is not in the sitemap');
 assert.match(m.nivelPublished,/^202\d-\d\d-\d\d$/);
 assert.equal(item.lastModified,m.nivelPublished);
 assert.deepEqual(item.images,[`https://spanishcue.com${m.NIVEL_OG}`]);
 const entry=m.indiceEntries.find(e=>e.path===m.NIVEL_PATH);
 assert.equal(entry?.published,m.nivelPublished);
 assert.equal(entry.title,m.nivelPage.title);
 assert.deepEqual(m.pageDates(m.NIVEL_PATH),{datePublished:m.nivelPublished,dateModified:m.nivelPublished});
 assert.ok(m.materialEleAtom().includes(`https://spanishcue.com${m.NIVEL_PATH}`));
 assert.equal(m.isEdgeCacheablePath(m.NIVEL_PATH),true);
 assert.ok(m.llmsTxt().includes(`https://spanishcue.com${m.NIVEL_PATH}`));
});

test('the PDF: its page, its door and its figures come from the same fifty sentences',async()=>{
 const D=m.Descargas;
 const item=D.descargaBySlug.get(BOOKLET);
 assert.ok(item,'the download is missing');
 assert.equal(D.descargaPath(item),m.nivelBookletPath);
 assert.equal(item.og,m.NIVEL_OG);
 assert.equal(item.key,'nivel');
 assert.equal(D.descargaForPath(m.NIVEL_PATH).slug,BOOKLET);
 // Pages about other things keep their own PDF.
 assert.equal(D.descargaForPath('/material-ele/guia/clase-de-prueba-de-espanol-online').slug,'checklist-clase-ele-en-10-minutos');
 assert.equal(D.descargaForPath('/material-ele/comprension-lectora/a1').slug,'comprension-lectora-textos-con-preguntas');
 assert.equal(D.descargaForPath('/material-ele/a1').slug,D.DEFAULT_DOOR_SLUG);
 // Figures.
 assert.ok(item.answer.includes(`${m.nivelItemCount} preguntas`)&&item.answer.includes(`${item.pages} páginas`),item.answer);
 assert.ok(item.includes.some(line=>line.includes(`${m.nivelItemCount} preguntas`)));
 assert.deepEqual(item.table.rows.map(row=>row[0]),m.nivelBlocks.map(block=>{const from=m.nivelFirstNumber(block.level);return `${block.level} · preguntas ${from}–${from+block.items.length-1}`;}));
 assert.ok(item.faq.some(faq=>faq.answer.includes(`menos de ${m.NIVEL_PASS} aciertos de ${m.NIVEL_BLOCK_SIZE}`)));
 assert.ok(item.related.some(link=>link.href===m.NIVEL_PATH));
 assert.doesNotMatch(JSON.stringify(item),/certificado de SpanishCue|examen oficial de SpanishCue/i);
 // The PDF is the one the builder prints: instructions, three student sheets, interview, key and results sheet.
 const pdf=await readFile(`public${item.file}`);
 assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
 const pages=(pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g)||[]).length;
 assert.equal(pages,item.pages,'the page count of the PDF and of the download page differ');
 assert.equal(item.pages,7);
 const builder=await readFile('scripts/descargas/build-prueba-nivel.mjs','utf8');
 assert.ok(builder.includes('app/material-ele/prueba-nivel.ts'));
});

test('wiring: the page renders the five blocks with the quiz and the door, and the pages that feed it link to it',async()=>{
 const [page,home,guide,popular,reading,protect]=await Promise.all(['app/material-ele/prueba-de-nivel-de-espanol/page.tsx','app/material-ele/page.tsx','app/material-ele/[slug]/page.tsx','app/material-ele/PopularLinks.tsx','app/material-ele/comprension-lectora/page.tsx','scripts/protect-client-assets.mjs'].map(file=>readFile(file,'utf8')));
 assert.match(page,/<ChoiceQuiz items=\{nivelQuiz\(block\)\} start=\{from\} \/>/);
 assert.match(page,/<EleNewsletterInline source=\{NIVEL_PATH\} \/>/);
 assert.match(page,/faqPageSchema\(/);
 assert.match(page,/learningResourceSchema\(/);
 assert.match(page,/id=\{block\.level\.toLowerCase\(\)\}/);
 assert.doesNotMatch(page,/"use client"/);
 // Free pages may only load client components that are public roots (incident 2026-12-02).
 for(const root of ['app/mini-apps/ChoiceQuiz.tsx','app/material-ele/ShareSnippet.tsx','app/descargas/DownloadSignup.tsx'])assert.ok(protect.includes(`"${root}"`),root);
 assert.match(home,/href=\{NIVEL_PATH\}/);
 assert.match(guide,/href=\{NIVEL_PATH\}/);
 assert.ok(popular.includes(`"${m.NIVEL_PATH}"`));
 assert.ok(reading.includes('/prueba-de-nivel-de-espanol'));
 // The trial-class guide and the first-class template send the teacher to the test.
 const trial=m.guiaPages.find(g=>g.slug==='clase-de-prueba-de-espanol-online');
 assert.ok(JSON.stringify(trial.sections).includes(`](${m.NIVEL_PATH})`));
 const template=m.plantillas.find(p=>p.slug==='primera-clase-analisis-de-necesidades');
 assert.ok(template.related.some(link=>link.href===m.NIVEL_PATH));
});
