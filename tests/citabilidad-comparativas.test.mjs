import assert from 'node:assert/strict';
import test from 'node:test';
import {build} from 'esbuild';

// Owner plan «máxima citabilidad», phase 4: comparison pages from one data file.
const r=await build({stdin:{contents:'export * from "./app/comparativas/data.ts"; export {isEdgeCacheablePath} from "./app/seo.ts"; export {llmsTxt} from "./app/llms.ts"; export {ANSWER_MAX_WORDS} from "./app/material-ele/listo-para-clase.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,format:'esm',platform:'node',logLevel:'error'});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));

test('the nine requested comparison pages exist, each with a short literal answer',()=>{
 const slugs=m.comparativas.map(p=>p.slug);
 for(const slug of ['spanishcue-vs-twinkl','spanishcue-vs-tpt','alternativas-a-twinkl','alternativas-a-tpt'])assert.ok(slugs.includes(slug),slug);
 assert.ok(slugs.length>=9);
 assert.equal(new Set(slugs).size,slugs.length);
 for(const p of m.comparativas){
  assert.ok(p.answer.split(/\s+/).length<=m.ANSWER_MAX_WORDS,`${p.slug} answer`);
  assert.ok(p.description.length<=160,`${p.slug} description`);
  assert.ok(m.siteByKey.has(p.other));
  for(const key of p.alternatives??[])assert.ok(m.siteByKey.has(key),key);
 }
});

test('every site fills every real dimension; no prices or negative claims about others',()=>{
 for(const site of [m.spanishcue,...m.others]){
  for(const d of m.dimensions)assert.ok(site.facts[d.key]?.length>5,`${site.key}.${d.key}`);
  assert.match(site.url,/^https:\/\//);
 }
 for(const site of m.others){
  const text=Object.values(site.facts).join(' ')+site.bestFor;
  assert.doesNotMatch(text,/[$€£]\s?\d|\d\s?(€|USD)/,`${site.key}: no prices`);
  assert.doesNotMatch(text,/\b(peor|malo|mala|caro|anticuad|pobre)\b/i,`${site.key}: no negative claims`);
 }
});

test('comparison pages are edge-cached, in llms.txt, and never pose as another brand',()=>{
 for(const path of m.comparativaPaths)assert.equal(m.isEdgeCacheablePath(path),true,path);
 assert.ok(m.llmsTxt().includes('https://spanishcue.com/comparativas'));
 for(const p of m.comparativas)assert.match(p.title,/SpanishCue/);
});

test('pack vs subscription page and alternatives to every compared site (Ale 2026-12-03)',()=>{
 assert.ok(m.comparativaPaths.includes(m.PACK_VS_SUB_PATH));
 assert.equal(m.PACK_VS_SUB_PATH,'/comparativas/pack-de-gramatica-vs-suscripcion');
 assert.ok(m.llmsTxt().includes('https://spanishcue.com/comparativas/pack-de-gramatica-vs-suscripcion'));
 const alt=new Set(m.comparativas.filter(p=>p.kind==='alternativas').map(p=>p.other));
 for(const site of m.others)assert.ok(alt.has(site.key),`alternativas a ${site.key}`);
 assert.match(m.spanishcue.facts.precio,/pack de gramática/);
});
