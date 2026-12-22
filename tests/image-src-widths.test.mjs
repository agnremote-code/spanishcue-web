import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile, readdir} from 'node:fs/promises';
import {join} from 'node:path';
import {build} from 'esbuild';
import {DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES} from 'vinext/server/image-optimization';

// The address in an image tag's own `src` must answer with the image: crawlers read `src`, not `srcset`.
// Found 2026-12-22 in Search Console (crawl stats): every class cover declared at 720, 960, 1280 or 1536
// answered 400 to Googlebot, 5 % of all its requests. worker/image-width.ts serves those widths now.
const r=await build({stdin:{contents:'export * from "./worker/image-width.ts";',resolveDir:process.cwd()},bundle:true,format:'esm',platform:'node',write:false,logLevel:'error'});
const {snapImageWidth}=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const ALLOWED=[...DEFAULT_DEVICE_SIZES,...DEFAULT_IMAGE_SIZES];
const LARGEST=Math.max(...ALLOWED);
const address=(w)=>`https://spanishcue.com/_vinext/image?url=%2Fgrammar-thumbnails%2F146.webp&w=${w}&q=75`;
const width=(url)=>new URL(url).searchParams.get('w');

async function walk(dir,out=[]){for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())await walk(p,out);else if(e.name.endsWith('.tsx'))out.push(p);}return out;}
const declared=[];
for(const file of await walk('app')){
 const source=await readFile(file,'utf8');
 if(!/from ["']next\/image["']/.test(source))continue;
 for(const tag of source.matchAll(/<Image\b[\s\S]*?\/>/g)){
  const literal=tag[0].match(/\bwidth=\{?["']?(\d+)["']?\}?/);
  declared.push({file,width:literal?Number(literal[1]):null,fill:/\bfill\b/.test(tag[0]),raw:tag[0].slice(0,80)});
 }
}

test('a width that is not an allowed size is served at the next allowed size',()=>{
 for(const [asked,served] of [[720,750],[960,1080],[1280,1920],[1536,1920],[1,16],[385,640],[2049,3840]]){
  const url=snapImageWidth(address(asked),ALLOWED);
  assert.equal(width(url),String(served),`w=${asked}`);
  assert.ok(ALLOWED.includes(Number(width(url))));
  // Only the width changes: same picture, same quality.
  assert.equal(new URL(url).searchParams.get('url'),'/grammar-thumbnails/146.webp');
  assert.equal(new URL(url).searchParams.get('q'),'75');
  assert.equal(new URL(url).pathname,'/_vinext/image');
 }
});

test('allowed sizes and requests the handler must judge are left untouched',()=>{
 for(const size of ALLOWED)assert.equal(snapImageWidth(address(size),ALLOWED),address(size));
 // No width, zero, not a number, negative or above the largest size: the image handler answers as before.
 for(const odd of ['0','','abc','-720','7.5','72000',String(LARGEST+1),'0720'])assert.equal(snapImageWidth(address(odd),ALLOWED),address(odd),`w=${odd}`);
 const bare='https://spanishcue.com/_vinext/image?url=%2Fgrammar-thumbnails%2F146.webp';
 assert.equal(snapImageWidth(bare,ALLOWED),bare);
});

test('the Worker snaps the width before the image handler checks it',async()=>{
 const worker=await readFile('worker/index.ts','utf8');
 assert.match(worker,/import \{ snapImageWidth \} from "\.\/image-width";/);
 const block=worker.slice(worker.indexOf('if (url.pathname === "/_vinext/image")'));
 assert.match(block.slice(0,700),/const imageUrl = snapImageWidth\(verifiedRequest\.url, allowedWidths\);\s*return handleImageOptimization\(imageUrl === verifiedRequest\.url \? verifiedRequest : new Request\(imageUrl, verifiedRequest\),/);
 // The handler still receives the allowed sizes, so the paid transform only ever runs at those.
 assert.match(block.slice(0,1400),/\}, allowedWidths\);/);
});

test('every width a component declares gives a `src` the Worker serves',()=>{
 assert.ok(declared.length>=20,`${declared.length} <Image> tags found`);
 for(const image of declared){
  if(image.fill)continue;
  assert.ok(image.width!==null,`${image.file}: write the width of <Image> as a number so its src can be checked (${image.raw})`);
  const served=Number(width(snapImageWidth(address(image.width),ALLOWED)));
  assert.ok(ALLOWED.includes(served),`${image.file}: width ${image.width} is above the largest size the image endpoint serves (${LARGEST})`);
 }
 // The widths that broke: still declared today, and all of them served.
 for(const broken of [720,960,1280,1536])assert.ok(declared.some(image=>image.width===broken),`no <Image> declares ${broken} any more: update this list`);
});
