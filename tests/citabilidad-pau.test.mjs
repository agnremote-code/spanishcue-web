import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {build} from 'esbuild';

// Owner plan «máxima citabilidad», phase 5: dated PAU 2027 dossier, every row with its source.
const r=await build({stdin:{contents:'export * from "./app/pau-2027/data.ts"; export {isEdgeCacheablePath} from "./app/seo.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,format:'esm',platform:'node',logLevel:'error'});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));

test('every published date has a source URL and names 2027',()=>{
 for(const row of m.pauCalendar){
  assert.match(row.source.url,/^https:\/\//,row.community);
  assert.match(row.ordinary,/2027/,row.community);
 }
 const names=new Set([...m.pauCalendar.map(r=>r.community),...m.pauPending]);
 assert.equal(names.size,m.pauCalendar.length+m.pauPending.length,'no community twice');
 assert.equal(names.size,17,'the 17 communities');
 assert.match(m.PAU_MODIFIED,/^\d{4}-\d{2}-\d{2}$/);
});

test('the downloadable CSV is exactly the data on the page',()=>{
 assert.equal(readFileSync('public'+m.PAU_CSV_PATH,'utf8'),m.pauCsv());
 assert.equal(m.isEdgeCacheablePath(m.PAU_PATH),true);
});
