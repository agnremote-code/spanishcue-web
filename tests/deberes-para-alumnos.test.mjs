import assert from 'node:assert/strict';
import test from 'node:test';
import {existsSync,readFileSync} from 'node:fs';
import {build} from 'esbuild';

const r=await build({stdin:{contents:'export {homeworkCopy,homeworkPaths,HOMEWORK_WEEKS} from "./app/deberes/copy.ts"; export {HOMEWORK_START} from "./app/deberes/start.ts"; export {FREE_PLAN_HOMEWORK_STUDENTS,FREE_TRIAL_DAYS} from "./app/site-facts.ts"; export {WEEKS_PER_LEVEL} from "./app/autoestudio/progress/model.ts"; export {isFreeAutoestudioModule} from "./app/autoestudio/access.ts"; export {isEdgeCacheablePath,isEnglishDefaultPath,isSearchPrivatePath,languageAlternates} from "./app/seo.ts"; export {default as sitemap} from "./app/sitemap.ts"; export {llmsTxt} from "./app/llms.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,format:'esm',platform:'node'});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const read=(path)=>readFileSync(path,'utf8');

test('the homework pages promise exactly what the server gives a free teacher',()=>{
 const limit=read('app/autoestudio/share/server.ts').match(/FREE_HOMEWORK_LEARNERS = (\d+)/)?.[1];
 assert.equal(Number(limit),m.FREE_PLAN_HOMEWORK_STUDENTS);
 assert.equal(m.HOMEWORK_WEEKS,m.WEEKS_PER_LEVEL);
 for(const locale of ['es','en'])for(const sample of m.homeworkCopy(locale).samples)assert.ok(m.isFreeAutoestudioModule(sample.href),sample.href);
});

test('both languages are indexable, paired with hreflang and in the sitemap',()=>{
 const urls=new Set(m.sitemap().map((x)=>x.url));
 for(const locale of ['es','en']){
  const path=m.homeworkPaths[locale];
  assert.ok(existsSync(`app${path}/page.tsx`),path);
  assert.ok(urls.has(`https://spanishcue.com${path}`),path);
  assert.equal(m.isSearchPrivatePath(path),false);
  assert.equal(m.isEdgeCacheablePath(path),true);
  assert.equal(m.isEnglishDefaultPath(path),locale==='en');
  assert.equal(m.languageAlternates(path).es,`https://spanishcue.com${m.homeworkPaths.es}`);
  assert.equal(m.languageAlternates(path).en,`https://spanishcue.com${m.homeworkPaths.en}`);
 }
 assert.ok(m.llmsTxt().includes(m.homeworkPaths.es));
});

test('the button ends on the students tab and the offer is named where a teacher decides',()=>{
 const start=new URL(m.HOMEWORK_START,'https://spanishcue.com');
 assert.equal(start.pathname,'/ingresar');
 assert.equal(start.searchParams.get('modo'),'registro');
 assert.equal(start.searchParams.get('returnTo'),'/cuenta?tab=alumnos');
 assert.match(read('app/prueba/TrialOpened.tsx'),/<StudentStart locale=\{locale\}/);
 assert.match(read('app/deberes/HomeworkForTeachers.tsx'),/href=\{PANEL_PATH\}/);
 for(const page of ['app/prueba/page.tsx','app/pricing/page.tsx'])assert.match(read(page),/homeworkPaths/,page);
});

test('the copy is the same page in both languages, with no invented proof',()=>{
 const es=m.homeworkCopy('es'),en=m.homeworkCopy('en');
 for(const key of ['steps','week','prices','faq'])assert.equal(es[key].length,en[key].length,key);
 assert.doesNotMatch(JSON.stringify([es,en]),/miles de|thousands of|\d+ (profes|teachers|tutors) (usan|use|confían|trust)/i);
 assert.match(es.exampleCaption,/inventada/);
 assert.match(en.exampleCaption,/made-up/);
});
