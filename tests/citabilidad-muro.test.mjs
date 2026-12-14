import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {build} from 'esbuild';

// Owner plan «máxima citabilidad», phase 3 (2026-12-02): public block on every PRO class, the wall right after.
const r=await build({stdin:{contents:'export * from "./app/vista-previa/data.ts"; export {isFreeLesson,localLessonPath} from "./app/access-policy.ts"; export {fichaContent} from "./app/material-ele/ficha-content.ts"; export {fichasForLessons} from "./app/material-ele/fichas.ts"; export {default as sitemap} from "./app/sitemap.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,format:'esm',platform:'node',logLevel:'error'});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));

test('every PRO class with a route gets a preview; free classes never do',()=>{
 assert.ok(m.previewLessons.length>300);
 for(const lesson of m.previewLessons){assert.equal(m.isFreeLesson(lesson.id),false);assert.ok(m.localLessonPath(lesson));}
});

test('the public block shows only what the public worksheet sample already shows',async()=>{
 for(const lesson of m.previewLessons){
  const ficha=m.fichasForLessons([lesson.id],1)[0];
  const sample=ficha?await m.fichaContent(lesson.id,true):undefined;
  const examples=m.previewExamples(lesson,sample);
  assert.ok(examples.items.length<=2,lesson.title);
  if(examples.solved){const shown=sample.exercises.map(e=>e.answer.replace(/\*\*/g,''));for(const item of examples.items)assert.ok(shown.includes(item.answer),`${lesson.title}: answer comes from the public sample`);}
  const words=m.previewAnswer(lesson).split(/\s+/).length;
  assert.ok(words<40,`${lesson.title}: ${words} words`);
  assert.ok(m.previewDescription(lesson).length<=165,lesson.title);
 }
});

test('Course schema: paid class, free preview part, real offers',()=>{
 const lesson=m.previewLessons[0];
 const schema=m.previewCourseSchema(lesson,m.localLessonPath(lesson));
 assert.equal(schema['@type'],'Course');
 assert.equal(schema.isAccessibleForFree,false);
 assert.deepEqual(schema.hasPart,{'@type':'WebPageElement',isAccessibleForFree:true,cssSelector:'[data-vista-publica]'});
 assert.ok(schema.offers.every(o=>/^\d+\.\d\d$/.test(o.price)&&o.priceCurrency==='USD'));
 assert.equal(schema.hasCourseInstance.courseMode,'online');
});

test('PRO class URLs are in the sitemap; the Worker renders the preview under the class URL',()=>{
 const urls=new Set(m.sitemap().map(e=>e.url));
 for(const lesson of m.previewLessons)assert.ok(urls.has(`https://spanishcue.com${m.localLessonPath(lesson)}`),lesson.title);
 for(const url of urls)assert.ok(!url.includes('/vista-previa'),url);
 const worker=readFileSync('worker/index.ts','utf8');
 assert.ok(worker.includes("url.search===''&&previewLesson(lesson.id)")&&worker.includes("!request.headers.has('rsc')"),'only clean URLs, query variants keep the redirect');
 assert.ok(worker.includes('previewInternalPath(lesson.id)'));
 assert.ok(worker.includes('url.pathname.startsWith(`${PREVIEW_PREFIX}/`)'),'the internal route is never public');
 const page=readFileSync('app/vista-previa/[id]/page.tsx','utf8');
 assert.ok(page.indexOf('data-vista-publica')<page.indexOf('data-muro'),'the wall comes right after the public block');
});
