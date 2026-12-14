#!/usr/bin/env node
// Writes public/llms-full.txt before the vinext build (owner plan «máxima citabilidad», 2026-12-02).
// At runtime the file would need one subrequest per decrypted lesson, past the Worker subrequest
// limit, so it is generated here from source and served as a static asset. Only free worksheets
// (already public in full) and the Material ELE guides: never PRO classes (see app/llms-full.ts).
import {build} from 'esbuild';
import {writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';

const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const r=await build({stdin:{contents:'export {llmsFullTxt} from "./app/llms-full.ts"; export {fichaContent} from "./app/material-ele/ficha-content.ts"; export {guiaWithBody} from "./app/guide-bodies.ts";',resolveDir:root,loader:'ts'},bundle:true,write:false,format:'esm',platform:'node',logLevel:'error',jsx:'automatic',loader:{'.css':'empty','.png':'empty','.jpg':'empty','.webp':'empty','.svg':'empty','.mp3':'empty','.mp4':'empty','.module.css':'empty'}});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const text=await m.llmsFullTxt((id)=>m.fichaContent(id,false),m.guiaWithBody);
if(text.length<200000)throw new Error(`llms-full.txt looks incomplete (${text.length} bytes)`);
writeFileSync(join(root,'public','llms-full.txt'),text);
console.log(`Generated public/llms-full.txt (${(text.length/1024).toFixed(0)} KiB).`);
