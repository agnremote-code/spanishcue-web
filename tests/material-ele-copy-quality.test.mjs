// Board audit 2026-11-03 (docs/audits/non-board-sample-g3-g6-20261103.md): the generated
// /material-ele templates must read as correct Spanish for every topic, and an activity page
// states the activity's own level, not its guide's whole range.
import assert from 'node:assert/strict';
import test from 'node:test';
import {build} from 'esbuild';
const r=await build({stdin:{contents:'export * from "./app/material-ele/temas.ts"; export {actividadPages,activityLevel} from "./app/material-ele/actividades.ts"; export {lessons as lessonsForTest} from "./app/lesson-catalog.ts"; export {isFreeLesson} from "./app/access-policy.ts"; export {lessonCards} from "./app/growth/lessons.ts"; export {default as sitemap} from "./app/sitemap.ts"; export {guiaPages} from "./app/material-ele/guias.ts";',resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'esm'});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));

const copyOf=(p)=>[p.h1,p.description,p.intro,...p.faq.flatMap((f)=>[f.question,f.answer])].join('\n');

test('topic and level templates have no pronoun or agreement that breaks with plural topics',()=>{
 for(const p of [...m.temaPages,...m.temaLevelPages]){
  const text=copyOf(p);
  assert.doesNotMatch(text,/enseñarlo\b/,`${p.path}: «enseñarlo» does not agree with every topic`);
  assert.doesNotMatch(text,/son gratis y se abre(?!n)/,`${p.path}: plural free classes «se abren»`);
 }
 // Level pages describe each group's own order; the shared topic-page FAQ must not claim the grammar order for 3D worlds or culture.
 for(const p of m.temaPages.filter((p)=>p.group!=='gramatica'))assert.doesNotMatch(copyOf(p),/de lo regular a lo irregular/,`${p.path}: grammar-only ordering claim`);
 for(const p of m.temaLevelPages)assert.match(p.intro,new RegExp(`^En ${p.level}, el tema «`),p.path);
});

test('topic names inside sentences keep country capitals and acronyms',()=>{
 const byPath=(path)=>m.temaPages.find((p)=>p.path.endsWith(path));
 const mexico=byPath('/mexico');
 assert.ok(mexico,'cultura/mexico exists');
 assert.match(copyOf(mexico),/sobre México\b/);
 assert.doesNotMatch(copyOf(mexico),/\bméxico\b/);
 const mundos=byPath('/mundos-3d');
 assert.ok(mundos,'formatos/mundos-3d exists');
 assert.doesNotMatch(copyOf(mundos),/\b3d\b/);
 assert.equal(m.nameInSentence({group:'gramatica',parent:'x',slug:'adjetivos',name:'Adjetivos'}),'adjetivos');
 assert.equal(m.nameInSentence({group:'formatos',parent:'x',slug:'ele',name:'ELE para adultos'}),'ELE para adultos');
 assert.equal(m.nameInSentence({group:'cultura',parent:'Países de los alumnos',slug:'el-mundo',name:'El mundo y las nacionalidades'}),'el mundo y las nacionalidades');
});

test('an activity page states the level its own goal names',()=>{
 let own=0;
 for(const p of m.actividadPages){
  const named=p.activity.goal.match(/\b([ABC][12])(?:\s?[–-]\s?([ABC][12]))?\b/);
  if(!named)continue;
  own++;
  assert.equal(p.level,named[2]?`${named[1]}–${named[2]}`:named[1],p.path);
 }
 assert.ok(own>=20,`only ${own} activities name a level`);
 const palmas=m.actividadPages.find((p)=>p.slug==='palmas-en-la-silaba-fuerte');
 assert.ok(palmas);
 assert.equal(palmas.level,'A1');
 assert.doesNotMatch(palmas.activity.steps.join(' '),/palabras de tres sílabas/,'«café» has two syllables');
});

// Board technical SEO audit 2026-11-03 (Alejandro), defects 2 and 3.
test('activity titles and headings from level guides never name the level as a topic',()=>{
 for(const p of m.actividadPages){
  assert.doesNotMatch(p.title,/ de (a1|a2|b1|b2|c1|c2)\b/i,p.path);
  assert.doesNotMatch(p.h1,/ de (a1|a2|b1|b2|c1|c2) para\b/i,p.path);
 }
});

test('grammar topics list phonetics classes only under spelling and pronunciation',()=>{
 const allowed=new Set(['acentuacion','pronunciacion-y-entonacion']);
 const fonetica=new Set(m.lessonsForTest.filter((l)=>l.category==='Fonética').map((l)=>l.id));
 assert.ok(fonetica.size>0,'there are phonetics classes to check');
 for(const p of [...m.temaPages,...m.temaLevelPages]){
  if(p.group!=='gramatica'||allowed.has(p.slug))continue;
  for(const id of p.lessonIds)assert.ok(!fonetica.has(id),`${p.path} lists phonetics class ${id}`);
 }
});

// Defect 1: the preview recordings play without an account, so no sitemap video claims a subscription.
test('every sitemap video is marked as not requiring a subscription',()=>{
 let videos=0;
 for(const entry of m.sitemap())for(const v of entry.videos??[]){videos++;assert.equal(v.requires_subscription,'no',`${entry.url} → ${v.content_loc}`);}
 assert.ok(videos>=100,`only ${videos} videos`);
});

// Review B1 (Sofia, 2026-11-03): a published level page that loses its classes redirects to its topic, never 404s.
import {readFileSync} from 'node:fs';
test('every level page ever published is still generated or redirects to an existing topic page',()=>{
 const published=JSON.parse(readFileSync('tests/fixtures/published-material-ele-level-paths.json','utf8'));
 const generated=new Set(m.temaLevelPages.map((p)=>p.path));
 const topics=new Set(m.temaPages.map((p)=>p.path));
 for(const path of published){
  if(generated.has(path))continue;
  const to=m.retiredTemaLevelPaths.get(path);
  assert.ok(to,`${path} was published and is now neither generated nor redirected (add it to retiredTemaLevelPaths)`);
  assert.ok(topics.has(to),`${path} redirects to missing topic ${to}`);
 }
 for(const path of m.retiredTemaLevelPaths.keys())assert.ok(!generated.has(path),`${path} is generated again; drop it from retiredTemaLevelPaths`);
 for(const path of generated)assert.ok(published.includes(path),`new level page ${path}: add it to tests/fixtures/published-material-ele-level-paths.json`);
});

// Review NB3: fixed expectations, independent of the activityLevel regex.
test('known activities carry their own level',()=>{
 const level=(slug)=>m.actividadPages.find((p)=>p.slug===slug)?.level;
 assert.equal(level('palmas-en-la-silaba-fuerte'),'A1');
 assert.equal(level('es-decir'),'C1');
});

// BOARD-DECISION-007 §3.2 hub standard (2026-11-17). G-H5: a generated topic or level page
// invents no teaching content of its own; goals, warm-ups and speaking prompts come from the
// classes it lists. G-H6: every «gratis» sentence on those pages is true.
const levelsOf=(l)=>(l.levels?.length?l.levels:[l.level]);
test('G-H5: topic and level pages show only goals, warm-ups and prompts written in the classes they list',()=>{
 const byId=new Map(m.lessonsForTest.map((l)=>[l.id,l]));
 const pages=[...m.temaPages,...m.temaLevelPages];
 assert.ok(pages.length>=300,`only ${pages.length} pages`);
 for(const p of pages){
  const listed=p.lessonIds.map((id)=>byId.get(id));
  assert.ok(listed.every(Boolean),`${p.path} lists a class missing from the catalogue`);
  for(const goal of p.goals)assert.ok(listed.some((l)=>l.goals.includes(goal)),`${p.path} goal not in its classes: ${goal}`);
  for(const warmup of p.warmups)assert.ok(listed.some((l)=>l.warmup===warmup),`${p.path} warm-up not in its classes: ${warmup}`);
  for(const prompt of p.speaking)assert.ok(listed.some((l)=>l.speaking.includes(prompt)),`${p.path} prompt not in its classes: ${prompt}`);
 }
});

test('G-H6: free-class claims on topic and level pages are true',()=>{
 const freeAt=(level)=>m.lessonsForTest.filter((l)=>m.isFreeLesson(l.id)&&levelsOf(l).includes(level)).length;
 for(const p of m.temaLevelPages){
  assert.equal(p.freeCount,p.lessonIds.filter((id)=>m.isFreeLesson(id)).length,p.path);
  const copy=copyOf(p);
  if(/Tres clases gratis por nivel/.test(copy))for(const level of ['A1','A2','B1','B2','C1','C2'])assert.ok(freeAt(level)>=3,`${p.path} promises three free classes at every level; ${level} has ${freeAt(level)}`);
  if(/(?:la|una) clase gratis de este nivel/.test(copy))assert.ok(freeAt(p.level)>=1,`${p.path} points to a free ${p.level} class that does not exist`);
 }
 for(const p of m.temaPages){
  assert.equal(p.freeCount,p.lessonIds.filter((id)=>m.isFreeLesson(id)).length,p.path);
  if(p.freeCount===0)assert.doesNotMatch(JSON.stringify(p),/(?:la|una) clase gratis de este nivel/,`${p.path} sends teachers to a free class of their level`);
 }
});

// BOARD-DECISION-007 H1 (Martin, 2026-11-17): a level page never shows another level's teaching copy.
// formatos/comprension-auditiva/a1 used to show the same C2 prompts as /c2, taken from A0–C2 classes.
test('G-H1b: a level page shows goals, warm-ups and prompts only from classes written for that one level',()=>{
 const byId=new Map(m.lessonsForTest.map((l)=>[l.id,l]));
 for(const p of m.temaLevelPages){
  const single=p.lessonIds.map((id)=>byId.get(id)).filter((l)=>{const lv=levelsOf(l);return lv.length===1&&lv[0]===p.level;});
  for(const goal of p.goals)assert.ok(single.some((l)=>l.goals.includes(goal)),`${p.path} shows a goal from a class of another level: ${goal}`);
  for(const warmup of p.warmups)assert.ok(single.some((l)=>l.warmup===warmup),`${p.path} shows a warm-up from a class of another level: ${warmup}`);
  for(const prompt of p.speaking)assert.ok(single.some((l)=>l.speaking.includes(prompt)),`${p.path} shows a prompt from a class of another level: ${prompt}`);
 }
 const a1=m.temaLevelPageByPath.get('/material-ele/formatos/comprension-auditiva/a1');
 assert.ok(a1);
 assert.doesNotMatch([...a1.goals,...a1.speaking].join(' '),/A0 a C2|perdón que nunca pediste/);
});

test('an activity without a level of its own never claims its guide\'s whole range as its level',()=>{
 let fallback=0;
 for(const p of m.actividadPages){
  if(/\b[ABC][12]\b/.test(p.activity.goal)||!p.level.includes('–'))continue;
  fallback++;
  const answer=p.faq[0].answer;
  assert.doesNotMatch(answer,/^Para alumnos de nivel/,p.path);
  assert.match(answer,/No tiene un nivel propio/,p.path);
 }
 assert.ok(fallback>=1,'no fallback activity found');
});

// BOARD-DECISION-007 §3.4 early-trigger sample (Martin, 2026-11-24): the ten most-clicked level pages.
// F1: format and vocabulary level pages claimed an order (shortest to longest class, simplest to hardest
// scene) that the list does not follow: it is sorted free first, then level, then curriculum order.
test('level pages claim no class order the list does not follow',()=>{
 for(const p of m.temaLevelPages){
  const text=[p.order,copyOf(p)].join('\n');
  assert.doesNotMatch(text,/más corta a la más larga|entra en media hora|escena más simple a la más exigente|más guiada a la más abierta/,p.path);
 }
});

// F2: «El tren de las 23:40» was named «El tren de las 23», because titles were cut at the first colon.
test('level pages name each listed class with its whole short title',()=>{
 const byId=new Map(m.lessonsForTest.map((l)=>[l.id,l]));
 let checked=0;
 for(const p of m.temaLevelPages){
  const answer=p.faq[0].answer;
  for(const id of p.lessonIds){const short=byId.get(id).title.replace(/: .*$/,'');assert.ok(answer.includes(short),`${p.path} FAQ misnames class ${id}: ${short}`);checked++;}
 }
 assert.ok(checked>1000,`only ${checked} names checked`);
 const tren=m.temaLevelPages.find((p)=>p.lessonIds.includes(256));
 assert.ok(tren,'class 256 is on a level page');
 assert.match(tren.faq[0].answer,/El tren de las 23:40/);
});

// N1: the intro's closing clause «… necesita comprensión auditiva para decir lo que quiere decir» made no
// sense on format and culture pages. Only groups whose topic is something to say keep that clause.
test('level-page intros close with a sentence that fits the group',()=>{
 for(const p of m.temaLevelPages){
  assert.match(p.intro,/[.!?]$/,p.path);
  if(p.group==='formatos'||p.group==='cultura')assert.doesNotMatch(p.intro,/para decir lo que quiere decir|para que practique/,p.path);
 }
});

// H6 follow-up (BOARD-DECISION-007 §3.2, guias note): a guide that says some levels have three free grammar
// classes names every level that has them.
test('no guide promises free grammar classes at every level once the free plan is three classes',()=>{
 const freeGrammarAt=(level)=>m.lessonsForTest.filter((l)=>l.category==='Gramática'&&m.isFreeLesson(l.id)&&levelsOf(l).length===1&&levelsOf(l)[0]===level).length;
 const texts=[];
 const walk=(node)=>{if(Array.isArray(node))node.forEach(walk);else if(node&&typeof node==='object'){if(typeof node.text==='string'&&/tres clases gratis por nivel/.test(node.text))texts.push(node.text);Object.values(node).forEach(walk);}};
 walk(m.guiaPages);
 assert.doesNotMatch(JSON.stringify(m.guiaPages),/clases? (de gramática )?gratis (en cada|por) nivel|tres de gramática (por|en cada) nivel/,'no guide promises free classes at every level');
 for(const t of texts)for(const level of ['A1','A2','B1','B2','C1','C2']){const named=t.includes(`[${level}](/material-ele/${level.toLowerCase()})`);if(named)assert.ok(freeGrammarAt(level)>=3,`guide names ${level}, which has only ${freeGrammarAt(level)} free grammar classes`);if(freeGrammarAt(level)>=3)assert.match(t,new RegExp(`\\[${level}\\]\\(/material-ele/${level.toLowerCase()}\\)`),`guide omits ${level}`);}
});

// NB4 (Sofia, 2026-11-24): the order test above is a denylist. This one is an allowlist: every level-page
// list intro must be one of the sentences below, each checked against what the page actually renders.
// A new wording has to be added here with the reason it is true.
test('level-page list intros are approved sentences that match the list',()=>{
 const approved=new Map([
  // The cards put free classes first (app/growth/lessons.ts lessonCards) and show level, category and duration (EleLessonGrid).
  // Grammar pages list only grammar and phonetics classes.
  ['Las clases gratis aparecen primero. Cada tarjeta indica el nivel, el tipo de clase y la duración.',(p)=>p.group==='gramatica'&&p.freeCount>0],
  ['Cada tarjeta indica el nivel, el tipo de clase y la duración.',(p)=>p.group==='gramatica'&&p.freeCount===0],
  // Vocabulary pages mix scene classes with grammar and phonetics; the category on the card tells them apart.
  ['Las clases gratis aparecen primero. Cada tarjeta indica el nivel, la duración y el tipo de clase: las de gramática y fonética no son escenas.',(p)=>p.group==='vocabulario'&&p.freeCount>0],
  ['Cada tarjeta indica el nivel, la duración y el tipo de clase: las de gramática y fonética no son escenas.',(p)=>p.group==='vocabulario'&&p.freeCount===0],
  ['Cada tarjeta indica el nivel y la duración de la clase; dentro del formato, cada clase cambia la situación y el léxico.',(p)=>p.group==='formatos'],
  // These two describe the steps inside each class, not the order of the list.
  ['Primero el modelo y las fórmulas, después la práctica guiada y al final la escena donde hay que usarlas.',(p)=>p.group==='funciones'],
  ['Primero el recorrido y la escucha, después la conversación comparada con la vida del alumno.',(p)=>p.group==='cultura'],
 ]);
 for(const p of m.temaLevelPages){
  const ok=approved.get(p.order);
  assert.ok(ok,`${p.path}: list intro not on the allowlist: ${p.order}`);
  assert.ok(ok(p),`${p.path}: list intro does not fit this page: ${p.order}`);
  // The claim «free first» must hold for the cards the page renders (eleLessonCards wraps lessonCards).
  const free=m.lessonCards(p.lessonIds,'es').map((c)=>c.free);
  assert.ok(free.indexOf(false)===-1||free.lastIndexOf(true)<free.indexOf(false),`${p.path}: a PRO class is listed before a free one`);
 }
});

// NB1 (Sofia, 2026-11-24): «Con la primera de la lista» and «En el orden del curso» claimed an order the list
// does not follow (free first, then catalog order; only some classes carry a curriculum order).
test('level pages give a reason to pick a class that is not a list position or a course order',()=>{
 // Allowlist of «¿Con cuál empiezo?» openings per group; each must be true on every page of the group.
 // Grammar points to faq[0], always rendered just before it (rewrite FAQs go in front), which names every class of the level (checked by the F2 test above).
 const leads={
  gramatica:'Con la que trate el punto que toca en tu curso: la pregunta anterior enumera todas las clases del nivel.',
  vocabulario:'Con la escena que más se acerque a la vida de tu grupo: en cada escena, el alumno reconoce primero el léxico y después lo usa en una tarea oral.',
  funciones:'Con la situación que tu grupo vaya a necesitar primero: ',
  cultura:'Con el lugar o el tema que más interese a tu grupo: ',
  formatos:'Con la que encaje en el tiempo de tu clase: ',
 };
 for(const p of m.temaLevelPages){
  assert.equal(p.faq[1].question,'¿Con cuál empiezo?',p.path);
  assert.ok(p.faq[1].answer.startsWith(leads[p.group]),`${p.path}: «¿Con cuál empiezo?» opening not on the allowlist: ${p.faq[1].answer}`);
 }
 for(const p of m.temaLevelPages){
  const text=[p.order,p.description,copyOf(p)].join('\n');
  assert.doesNotMatch(text,/primera de la lista|orden del curso|ordenadas de lo regular/,p.path);
 }
});

// NB2 (Sofia, 2026-11-24): vocabulary topics also list grammar and phonetics classes, so the intro may say
// «Cada una mete el léxico en una escena» only when every listed class is a scene class.
test('vocabulary level intros call only scene classes scenes',()=>{
 const byId=new Map(m.lessonsForTest.map((l)=>[l.id,l]));
 const scene=new Set(['Conversación','Escucha','Vocabulario']);
 let mixed=0;
 for(const p of m.temaLevelPages.filter((p)=>p.group==='vocabulario')){
  const others=p.lessonIds.filter((id)=>!scene.has(byId.get(id).category)).length;
  // Only the text after the quoted class titles, so a title containing «Cada una» cannot trip the check.
  const tail=p.intro.split(/» y más\. |»\. /).pop();
  assert.ok(others<p.lessonIds.length,`${p.path}: a vocabulary page with no scene class needs its own wording`);
  assert.doesNotMatch(tail,/^\d/,`${p.path}: sentence starts with a numeral`);
  if(others===0){assert.match(tail,/^Cada una mete el léxico/,p.path);continue;}
  mixed++;
  assert.doesNotMatch(tail,/Cada una|En cada clase/,p.path);
  assert.match(p.intro,others===1?/la otra es una clase de /:/las otras \S+ son clases de /,p.path);
 }
 assert.ok(mixed>0,'no vocabulary page lists a non-scene class');
});

// BOARD-DECISION-009 (Martin N4/N5, 2026-12-08): a vocabulary topic lists a grammar or phonetics class only when its
// topic names it in `ids` (it really teaches that topic's words). Regex accidents such as class 429 (influence verbs in
// the past) under emociones-y-sentimientos, or 459 (advanced aspectual periphrases) under números, stay on their grammar topic.
test('vocabulary topics list grammar and phonetics classes only from their allowlist',()=>{
 const byId=new Map(m.lessonsForTest.map((l)=>[l.id,l]));
 const pages=[...m.temaPages,...m.temaLevelPages].filter((p)=>p.group==='vocabulario');
 assert.ok(pages.length>50,`only ${pages.length} vocabulary pages`);
 const bad=[];
 for(const p of pages)for(const id of p.lessonIds){
  const category=byId.get(id).category;
  if((category==='Gramática'||category==='Fonética')&&!(m.vocabularyGrammarIds.get(p.slug)??[]).includes(id))bad.push(`${p.path}: ${id}`);
 }
 assert.deepEqual(bad,[]);
 for(const page of [m.temaPageByPath.get('/material-ele/vocabulario/emociones-y-sentimientos'),m.temaLevelPageByPath.get('/material-ele/vocabulario/emociones-y-sentimientos/b2')]){assert.ok(page,'emociones pages must exist');assert.ok(!page.lessonIds.includes(429),`429 still on ${page.path}`);}
 // The allowlisted classes are listed on their topic page.
 for(const [slug,ids] of m.vocabularyGrammarIds){const topic=m.temaPageByPath.get(`/material-ele/vocabulario/${slug}`);for(const id of ids)assert.ok(topic.lessonIds.includes(id),`${slug} lost allowlisted ${id}`);}
 assert.ok(m.temaPageByPath.get('/material-ele/vocabulario/numeros-horas-y-fechas').lessonIds.includes(551),'números keeps «Los números cardinales»');
});
