import assert from 'node:assert/strict';
import test from 'node:test';
import {JSDOM} from 'jsdom';
import {deniesPaidLesson} from './helpers/paywall.mjs';
const origin=process.env.CHESPANISH_TEST_ORIGIN || 'http://127.0.0.1:8787';
const paths=['/spanish-grammar-lessons',...['a1','a2','b1','b2','c1','por-vs-para-activities','conditional-tense-activities'].map(s=>'/spanish-grammar-lessons/'+s),'/guides/how-to-teach-ser-vs-estar','/guides/preterite-vs-imperfect-activities','/guides/spanish-subjunctive-lesson-plan','/guides/spanish-imperative-activities','/guides/spanish-direct-indirect-object-pronouns','/about'];
for(const path of paths)test(`grammar resource serves usable HTML with the right robots rule: ${path}`,async()=>{
 const response=await fetch(origin+path);assert.equal(response.status,200);
 assert.equal(response.headers.get('content-language'),'en');assert.equal(response.headers.get('cache-control'),'public, max-age=0, must-revalidate');assert.ok(!response.headers.has('set-cookie'));
 const dom=new JSDOM(await response.text());const d=dom.window.document;
 assert.equal(d.querySelectorAll('h1').length,1);assert.ok(d.querySelector('h1').textContent.length>15);
 const canonical=d.querySelectorAll('link[rel="canonical"]');assert.equal(canonical.length,1);assert.equal(canonical[0].href,'https://spanishcue.com'+path);
 assert.match(d.querySelector('meta[name="robots"]')?.content||'',/index.*follow/);
 // Lote N5 of the SEO plan: A2 and B2 repeat the hub title and had no impressions, so they leave the index.
 if(['/spanish-grammar-lessons/a2','/spanish-grammar-lessons/b2'].includes(path)){assert.match(d.querySelector('meta[name="robots"]').content,/noindex/);assert.equal(response.headers.get('x-robots-tag'),'noindex, follow');}
 else{assert.doesNotMatch(d.querySelector('meta[name="robots"]')?.content||'',/noindex/);assert.equal(response.headers.get('x-robots-tag'),null);}
 assert.ok(d.title.length<=65,d.title);const description=d.querySelector('meta[name="description"]')?.content||'';assert.ok(description.length>=110&&description.length<=165,description);
 const schemas=[...d.querySelectorAll('script[type="application/ld+json"]')].map(s=>JSON.parse(s.textContent));
 assert.ok(schemas.some(s=>s['@type']==='BreadcrumbList'));assert.ok(schemas.some(s=>['WebPage','CollectionPage','AboutPage'].includes(s['@type'])));
 assert.ok(!schemas.some(s=>/Review|AggregateRating/.test(JSON.stringify(s))));
 assert.ok(d.querySelector('a[href="/la-fabrica-de-los-nombres"]'));assert.ok(d.querySelector('a[href="/pricing"]'));assert.ok(d.querySelector('a[href="/about"]'));
 const body=d.querySelector('main').cloneNode(true);body.querySelectorAll('script,style').forEach(x=>x.remove());assert.doesNotMatch(body.textContent,/Alejandro/);
 assert.ok(![...d.images].some(img=>/preply|portrait|avatar/.test(img.src)));
 if(path.includes('/guides/')||path.endsWith('activities'))assert.ok(d.querySelectorAll('article').length>=3);
 dom.window.close();
});
test('grammar canonical ignores language and ad attribution parameters',async()=>{
 const response=await fetch(origin+'/spanish-grammar-lessons/b1?lang=es&utm_source=qa&gclid=qa&fbclid=qa');assert.equal(response.status,200);
 const dom=new JSDOM(await response.text());assert.equal(dom.window.document.querySelector('link[rel="canonical"]').href,'https://spanishcue.com/spanish-grammar-lessons/b1');assert.match(response.headers.get('cache-control'),/no-store/);dom.window.close();
});
test('grammar descendants reject unknown or unsupported planning pages with HTTP 404',async()=>{
 for(const slug of ['not-a-grammar-page','c2','A1']){const response=await fetch(origin+'/spanish-grammar-lessons/'+slug);assert.equal(response.status,404,slug);}
});
test('the sitemap includes all Phase 2 pages without private or parameter variants',async()=>{
 const response=await fetch(origin+'/sitemap.xml');assert.equal(response.status,200);const xml=await response.text();
 // Lote N5: A2 and B2 are noindex and must stay out of the sitemap.
 for(const path of paths)assert.equal(xml.includes('<loc>https://spanishcue.com'+path+'</loc>'),!['/spanish-grammar-lessons/a2','/spanish-grammar-lessons/b2'].includes(path),path);
 const locations=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
 const purchasePaths=new Set(['/lp/spanish-teacher-resources','/lp/online-spanish-teaching-resources']);
 for(const url of locations){
  const path=new URL(url).pathname;
  assert.doesNotMatch(url,/\?/);
  assert.ok(!/^(?:\/cuenta|\/admin|\/s\/)/.test(path),path);
  if(path.startsWith('/lp/'))assert.ok(purchasePaths.has(path),path);
 }
 for(const path of purchasePaths)assert.ok(locations.includes('https://spanishcue.com'+path),path);
});
test('proof is clearly attributed to teaching practice rather than product ratings',async()=>{
 const dom=new JSDOM(await (await fetch(origin+'/about')).text());const d=dom.window.document;
 assert.equal(d.querySelectorAll('blockquote').length,3);assert.match(d.body.textContent,/not reviews of the SpanishCue platform/);assert.match(d.body.textContent,/7 October 2026/);
 assert.ok(d.querySelector('a[href="https://preply.com/en/tutor/4226888"]'));dom.window.close();
});
test('private grammar classrooms and premium audio remain protected',async()=>{
 for(const path of ['/gramatica/por-para-razones-objetivos','/audio/grammar-classroom/231.mp3']){
  const response=await fetch(origin+path,{redirect:'manual'});assert.ok([302,307,403].includes(response.status)||(path.startsWith('/gramatica/')&&deniesPaidLesson(response)),`${path}: ${response.status}`);assert.match(response.headers.get('cache-control'),/no-store/);
 }
 const free=await fetch(origin+'/audio/grammar-free/40.mp3');assert.equal(free.status,200);assert.match(free.headers.get('content-type'),/audio/);
});

// Free grammar classes are search landing pages: a title that says they are free, a description that fits the snippet and LearningResource data. PRO classes never get them.
for(const [path,level] of [['/gramatica/gustar-y-encantar','A1'],['/gramatica/por-y-para-motivo-y-destino','A2'],['/la-fabrica-de-los-nombres','A1']])test(`free grammar class is a search landing page: ${path}`,async()=>{
 const response=await fetch(origin+path);assert.equal(response.status,200);
 const d=new JSDOM(await response.text()).window.document;
 assert.match(d.title,new RegExp(`· clase gratis ${level} \\| SPANISHCUE$`));
 const description=d.querySelector('meta[name="description"]')?.content||'';assert.match(description,/^Clase gratis de español/);assert.ok(description.length>=110&&description.length<=170,String(description.length));
 const data=[...d.querySelectorAll('script[type="application/ld+json"]')].flatMap(s=>JSON.parse(s.textContent));
 const resource=data.find(x=>x['@type']==='LearningResource');assert.ok(resource,'LearningResource');
 assert.equal(resource.url,'https://spanishcue.com'+path);assert.equal(resource.isAccessibleForFree,true);assert.equal(resource.educationalLevel,`MCER ${level}`);
 assert.ok(data.some(x=>x['@type']==='BreadcrumbList'));
});
test('a tutor-business guide renders its prose (decrypted from the guide blob in the Worker build)',async()=>{
 const response=await fetch(origin+'/guides/teach-spanish-on-preply');assert.equal(response.status,200);
 const d=new JSDOM(await response.text()).window.document;
 assert.ok(d.querySelectorAll('main section h2').length>=4);
 assert.ok([...d.querySelectorAll('main section p')].some(p=>p.textContent.length>120));
});

// SEO plan step 6, batch L1 (English part, approved 2026-11-26): each guide carries its own unique section.
for(const [path,id,rows] of [['/guides/spanish-subjunctive-lesson-plan','subjunctive-errors',8],['/spanish-grammar-lessons/por-vs-para-activities','route-or-destination',6],['/spanish-grammar-lessons/conditional-tense-activities','advice-clinic',6],['/guides/preterite-vs-imperfect-activities','timeline-storyboard',5]])test(`grammar guide shows its unique L1 section: ${path}`,async()=>{
 const response=await fetch(origin+path);assert.equal(response.status,200);
 const d=new JSDOM(await response.text()).window.document;
 const section=d.getElementById(id);assert.ok(section,id);
 assert.equal(section.querySelectorAll('tbody tr').length,rows);
 assert.ok(section.querySelector('table caption').textContent.length>10);
});
