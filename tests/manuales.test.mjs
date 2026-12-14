import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync,readdirSync} from 'node:fs';
import {build} from 'esbuild';

// Material by coursebook unit + worksheet answer keys (owner, 2026-12-02).
const r=await build({stdin:{contents:'export * from "./app/manuales/data.ts"; export * from "./app/manuales/units.ts"; export * from "./app/solucionario/data.ts"; export {fichasGratis} from "./app/material-ele/fichas-gratis.ts"; export {default as sitemap} from "./app/sitemap.ts"; export {isEdgeCacheablePath} from "./app/seo.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,format:'esm',platform:'node',logLevel:'error'});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const words=(text)=>text.split(/\s+/).filter((word)=>/\p{L}/u.test(word)).length;

test('batch 1 stays within the SEO plan: at most 20 new URLs',()=>{
 const urls=[m.MANUALES_PATH,...m.manualUnits.map((u)=>u.path),...m.solucionarios.map((s)=>s.path)];
 assert.ok(urls.length<=20,`${urls.length} URLs`);assert.equal(new Set(urls).size,urls.length);
});

test('every unit has real fichas of ours, a game, a typical error and at least 400 own words',()=>{
 for(const u of m.manualUnits){
  const fichas=m.unitFichas(u);assert.equal(fichas.length,3,`${u.path} links 3 real fichas`);
  assert.equal(new Set(u.fichaIds).size,3,u.path);
  for(const f of fichas)assert.match(f.href,/^\/material-ele\/(fichas-gratis|ficha)\//);
  assert.ok(u.game.steps.length>=3&&u.game.name&&u.game.prep&&u.game.variant,u.path);
  assert.ok(u.error.wrong&&u.error.right&&u.error.why.length>60,u.path);
  const own=[...u.overview,u.game.prep,...u.game.steps,u.game.variant,u.error.why,u.tip,...u.functions,...u.grammar,...u.vocabulary].join(' ');
  assert.ok(words(own)>=400,`${u.path}: ${words(own)} own words`);
  assert.match(m.unitTitle(u),/^.{20,78}$/);const d=m.unitDescription(u);assert.ok(d.length>=110&&d.length<=165,`${u.path} description ${d.length}`);
 }
});

test('conjugation tables include vos (owner rule 2026-12-01)',()=>{
 for(const u of m.manualUnits)if(u.table)assert.ok(u.table.rows.some((row)=>/vos/.test(row[0])),u.path);
});

test('every solucionario is a free worksheet and is reachable from its ficha and from a unit',()=>{
 const free=new Set(m.fichasGratis.map((f)=>f.id));
 for(const s of m.solucionarios){assert.ok(free.has(s.ficha.id),s.path);assert.ok(m.manualUnits.some((u)=>u.fichaIds.includes(s.ficha.id)),s.path);assert.ok(s.description.length>=110&&s.description.length<=165,s.path);assert.ok(s.title.length<=78,s.path);}
 assert.equal(m.solucionarios.length,m.SOLUCIONARIO_IDS.length);
 assert.match(readFileSync('app/material-ele/fichas-gratis/[slug]/page.tsx','utf8'),/data-ficha-solucionario/);
});

test('new pages are in the sitemap and edge-cacheable',()=>{
 const urls=new Set(m.sitemap().map((e)=>new URL(e.url).pathname));
 for(const path of [m.MANUALES_PATH,...m.manualUnits.map((u)=>u.path),...m.solucionarios.map((s)=>s.path)]){assert.ok(urls.has(path),path);assert.ok(m.isEdgeCacheablePath(path),path);}
});

test('no publisher cover images or copied assets; source and non-affiliation note on every unit page',()=>{
 const page=readFileSync('app/aula-internacional/[nivel]/[unidad]/page.tsx','utf8');
 assert.match(page,/Fuente del índice/);assert.match(page,/no está afiliado/);assert.match(page,/AULA_SOURCE\.url/);
 for(const dir of ['app/manuales','app/aula-internacional','app/solucionario'])for(const file of readdirSync(dir,{recursive:true}))assert.doesNotMatch(String(file),/\.(png|jpe?g|webp|avif)$/i,`${dir}/${file}`);
 assert.doesNotMatch(readFileSync('app/manuales/page.tsx','utf8'),/<Image|<img/);
 assert.match(m.AULA_SOURCE.url,/^https:\/\//);
});
