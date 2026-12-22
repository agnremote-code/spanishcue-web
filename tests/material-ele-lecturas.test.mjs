import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {build} from 'esbuild';
const r=await build({stdin:{contents:'export * from "./app/material-ele/lecturas.ts"; export * as Descargas from "./app/descargas/data.ts"; export {default as sitemap} from "./app/sitemap.ts"; export {indiceEntries,materialEleAtom,pageDates} from "./app/material-ele/indice.ts"; export {llmsTxt} from "./app/llms.ts"; export {isEdgeCacheablePath} from "./app/seo.ts";',resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'esm',loader:{'.json':'json'}});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const words=(text)=>text.split(/\s+/).filter(Boolean).length;
const BOOKLET='comprension-lectora-textos-con-preguntas';

test('twenty original texts, four per level, each longer than the level before',()=>{
 assert.equal(m.lecturas.length,20);
 assert.equal(new Set(m.lecturas.map(t=>t.slug)).size,20,'duplicate anchors');
 assert.equal(new Set(m.lecturas.map(t=>t.title)).size,20,'duplicate titles');
 const bands={A1:[90,140],A2:[130,190],B1:[200,270],B2:[280,340],C1:[360,430]};
 let previousMax=0;
 for(const level of m.LECTURA_LEVELS){
  const texts=m.lecturasForLevel(level);
  assert.equal(texts.length,4,level);
  const counts=texts.map(m.lecturaWords);
  for(const count of counts)assert.ok(count>=bands[level][0]&&count<=bands[level][1],`${level}: ${count} words`);
  assert.ok(Math.min(...counts)>previousMax,`${level} is not longer than the level before`);
  previousMax=Math.max(...counts);
  const [min,max]=m.lecturaRange(level);
  assert.ok(min<=Math.min(...counts)&&max>=Math.max(...counts)&&min%10===0&&max%10===0,level);
 }
});

test('every text is a complete worksheet: questions with one right option, true or false, vocabulary, talk and writing',()=>{
 const positions=[0,0,0];
 for(const text of m.lecturas){
  assert.match(text.slug,/^[a-z][a-z0-9-]+$/,text.slug);
  assert.ok(text.kind.length>8&&text.practises.length>20&&text.write.length>40,text.slug);
  assert.ok(text.paragraphs.length>=1&&text.paragraphs.every(p=>p.trim()===p&&p.length>0),text.slug);
  assert.equal(text.questions.length,5,text.slug);
  for(const q of text.questions){
   assert.equal(q.options.length,3,`${text.slug}: ${q.before}`);
   assert.equal(new Set(q.options.map(o=>o.toLowerCase())).size,3,`${text.slug}: repeated option`);
   assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3,text.slug);
   assert.ok(`${q.before}${q.after}`.trim().length>5&&q.why.length>15,`${text.slug}: ${q.before}`);
   positions[q.answer]++;
  }
  // A class that always answers «a» teaches nothing: the right option moves inside each text.
  assert.ok(new Set(text.questions.map(q=>q.answer)).size>=2,`${text.slug}: same position five times`);
  assert.equal(text.trueFalse.length,4,text.slug);
  const trues=text.trueFalse.filter(item=>item.answer).length;
  assert.ok(trues>=1&&trues<=3,`${text.slug}: ${trues} true`);
  for(const item of text.trueFalse)assert.ok(item.text.length>12&&item.why.length>15&&typeof item.answer==='boolean',text.slug);
  assert.equal(text.glossary.length,6,text.slug);
  for(const [term,meaning] of text.glossary)assert.ok(term.length>2&&meaning.length>3&&term!==meaning,`${text.slug}: ${term}`);
  assert.equal(text.talk.length,3,text.slug);
  for(const question of text.talk)assert.match(question,/¿.+\?$/,text.slug);
 }
 for(const count of positions)assert.ok(count>=25,`right answers by position: ${positions}`);
 assert.equal(m.lecturaQuestionCount(m.lecturas),180);
});

test('one page per level and a hub: titles, descriptions and short answers fit, and nothing sells what the page is not',()=>{
 assert.deepEqual(m.lecturaLevelPages.map(p=>p.path),['a1','a2','b1','b2','c1'].map(l=>`/material-ele/comprension-lectora/${l}`));
 for(const page of [...m.lecturaLevelPages,m.lecturaHub]){
  assert.ok(page.title.length>=45&&page.title.length<=70,`${page.path}: title ${page.title.length}`);
  assert.ok(page.description.length>=110&&page.description.length<=165,`${page.path}: description ${page.description.length}`);
  assert.ok(words(page.answer)<=39,`${page.path}: answer ${words(page.answer)} words`);
  assert.ok(page.faq.length>=4,page.path);
  for(const item of page.faq)assert.ok(item.question.endsWith('?')&&words(item.answer)>=12&&words(item.answer)<=60,`${page.path}: ${item.question}`);
 }
 assert.equal(new Set(m.lecturaLevelPages.map(p=>p.title)).size,5);
 assert.equal(new Set(m.lecturaLevelPages.map(p=>p.description)).size,5);
 for(const page of m.lecturaLevelPages){
  assert.ok(page.title.includes(`Comprensión lectora ${page.level}`)&&page.h1.includes(page.level),page.path);
  assert.equal(page.texts.length,4);
  assert.equal(m.lecturaLevelBySlug.get(page.slug),page);
 }
 // Site rules: no «A0» in teacher pages, no promise of «sin registro» (the PDF asks for an email), no «3D» pitch.
 const copy=JSON.stringify([m.lecturaLevelPages.map(page=>({...page,texts:[]})),m.lecturaHub]);
 assert.doesNotMatch(copy,/\bA0\b/);
 assert.doesNotMatch(copy,/sin cuenta|sin registr/i);
 assert.doesNotMatch(copy,/\b3D\b/);
});

test('the pages are in the sitemap, the index and the feed with their publication day',()=>{
 const byUrl=new Map(m.sitemap().map(x=>[x.url,x]));
 const entries=new Map(m.indiceEntries.map(e=>[e.path,e]));
 const feed=m.materialEleAtom();
 assert.match(m.lecturasPublished,/^2026-12-\d\d$/);
 for(const path of [m.LECTURA_PATH,...m.lecturaLevelPages.map(p=>p.path)]){
  const item=byUrl.get(`https://spanishcue.com${path}`);
  assert.ok(item,`${path} is not in the sitemap`);
  assert.equal(item.lastModified,m.lecturasPublished,path);
  assert.deepEqual(item.images,[`https://spanishcue.com${m.LECTURA_OG}`],path);
  assert.equal(entries.get(path)?.published,m.lecturasPublished,path);
  assert.deepEqual(m.pageDates(path),{datePublished:m.lecturasPublished,dateModified:m.lecturasPublished});
  assert.ok(feed.includes(`https://spanishcue.com${path}`),`${path} is not in the feed`);
  assert.equal(m.isEdgeCacheablePath(path),true,path);
 }
 assert.ok(m.llmsTxt().includes(`https://spanishcue.com${m.LECTURA_PATH}`));
});

test('the booklet: its page, its door and its figures come from the same twenty texts',async()=>{
 const D=m.Descargas;
 const item=D.descargaBySlug.get(BOOKLET);
 assert.ok(item,'the download is missing');
 assert.equal(D.descargaPath(item),m.lecturaBookletPath);
 assert.equal(item.og,m.LECTURA_OG);
 assert.equal(item.key,'lectura');
 // Reading pages (Spanish and English) offer the booklet; listening pages keep theirs.
 for(const path of [m.LECTURA_PATH,...m.lecturaLevelPages.map(p=>p.path),'/spanish-reading-comprehension','/spanish-reading-comprehension/a2'])assert.equal(D.descargaForPath(path).slug,BOOKLET,path);
 assert.equal(D.descargaForPath('/material-ele/formatos/comprension-auditiva/a1').slug,'comprension-auditiva-audios-con-preguntas');
 // Figures.
 const counts=m.lecturas.map(m.lecturaWords);
 assert.ok(item.answer.includes(`${m.lecturas.length} textos`)&&item.answer.includes(`de ${Math.min(...counts)} a ${Math.max(...counts)} palabras`),item.answer);
 assert.ok(item.includes.some(line=>line.includes(`${m.lecturaQuestionCount(m.lecturas)} en total`)));
 assert.deepEqual(item.table.rows.map(row=>row[0]),m.LECTURA_LEVELS);
 for(const [level,titles] of item.table.rows)for(const text of m.lecturasForLevel(level))assert.ok(titles.includes(text.title),`${level}: ${text.title}`);
 for(const link of item.related)assert.ok(link.href.startsWith('/material-ele/comprension-lectora')||link.href.startsWith('/descargas/'),link.href);
 // The PDF is the one the builder prints: a cover, one sheet per text and the answer key.
 const pdf=await readFile(`public${item.file}`);
 assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
 const pages=(pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g)||[]).length;
 assert.equal(pages,item.pages,'the page count of the PDF and of the download page differ');
 assert.ok(item.pages>=1+m.lecturas.length+1);
 const builder=await readFile('scripts/descargas/build-lecturas.mjs','utf8');
 assert.ok(builder.includes('app/material-ele/lecturas.ts')&&builder.includes(m.lecturaBookletPath));
});

test('wiring: level pages render every text with the quiz, the door and the links that feed them',async()=>{
 const [level,hub,parts,listening,guide,home,popular,protect]=await Promise.all(['app/material-ele/comprension-lectora/[nivel]/page.tsx','app/material-ele/comprension-lectora/page.tsx','app/material-ele/lectura-components.tsx','app/material-ele/[slug]/[tema]/[nivel]/page.tsx','app/material-ele/[slug]/page.tsx','app/material-ele/page.tsx','app/material-ele/PopularLinks.tsx','scripts/protect-client-assets.mjs'].map(file=>readFile(file,'utf8')));
 assert.match(level,/generateStaticParams/);
 assert.match(level,/<LecturaBlock /);
 assert.match(level,/<EleNewsletterInline source=\{page\.path\} \/>/);
 assert.match(hub,/<EleNewsletterInline source=\{LECTURA_PATH\} \/>/);
 for(const file of [level,hub])assert.match(file,/faqPageSchema\(/);
 assert.match(parts,/<ChoiceQuiz /);
 // Free pages may only load client components that are public roots (incident 2026-12-02).
 for(const root of ['app/mini-apps/ChoiceQuiz.tsx','app/material-ele/ShareSnippet.tsx','app/descargas/DownloadSignup.tsx'])assert.ok(protect.includes(`"${root}"`),root);
 assert.doesNotMatch(level+hub+parts,/"use client"/);
 assert.match(listening,/lecturaLevelBySlug\.get\(page\.level\.toLowerCase\(\)\)/);
 assert.match(guide,/lecturaLevelBySlug\.get\(page\.slug\)/);
 assert.match(home,/href=\{LECTURA_PATH\}/);
 assert.match(popular,/"\/material-ele\/comprension-lectora"/);
});
