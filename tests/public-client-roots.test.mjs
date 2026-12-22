import assert from 'node:assert/strict';
import test from 'node:test';
import {existsSync, statSync} from 'node:fs';
import {readFile, readdir} from 'node:fs/promises';
import {dirname, join, normalize} from 'node:path';
import {build} from 'esbuild';

// A page that anyone can open may only hydrate client components whose chunk is public.
//
// scripts/protect-client-assets.mjs keeps a chunk public only when it is a public root or a public
// root imports it statically; every other chunk answers 403 without PRO. When a page open to
// everyone renders such a component, its chunk fails to load and React drops the page: an error
// screen, or a blank document when the component sits in the root layout. It happened on the
// conjugator pages (2026-12-02) and, found 2026-12-22, on the four worksheet families (blank for
// every visitor without an account), on /material-ele/conjugador-para-tu-web and on /cuenta.
//
// This test follows the imports of every page and layout down to its client components and fails
// when one of them is not public, unless the Worker never renders that page without access.

const EXT=['.tsx','.ts','.mjs','.js','.jsx'];
async function walk(dir,out=[]){for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())await walk(p,out);else out.push(p);}return out;}
function resolveImport(from,spec){
 if(!spec.startsWith('.'))return null;
 const base=normalize(join(dirname(from),spec));
 if(existsSync(base)&&statSync(base).isFile())return base;
 for(const ext of EXT)if(existsSync(base+ext))return base+ext;
 for(const ext of EXT)if(existsSync(join(base,'index'+ext)))return join(base,'index'+ext);
 return null;
}
const modules=new Map();
async function moduleInfo(file){
 if(modules.has(file))return modules.get(file);
 const code=/\.(tsx?|mjs|jsx?)$/.test(file);
 const source=code?await readFile(file,'utf8').catch(()=>''):'';
 const info={client:/^\s*(\/\*[\s\S]*?\*\/\s*|\/\/[^\n]*\n\s*)*["']use client["']/.test(source),staticImports:[],dynamicImports:[]};
 for(const m of source.matchAll(/^\s*(?:import|export)\s+(type\s+)?[^'"`;]*?\bfrom\s*["']([^"']+)["']/gm)){if(m[1])continue;const hit=resolveImport(file,m[2]);if(hit)info.staticImports.push(hit);}
 for(const m of source.matchAll(/^\s*import\s*["']([^"']+)["']/gm)){const hit=resolveImport(file,m[1]);if(hit)info.staticImports.push(hit);}
 for(const m of source.matchAll(/\bimport\(\s*["']([^"']+)["']\s*\)/g)){const hit=resolveImport(file,m[1]);if(hit)info.dynamicImports.push(hit);}
 modules.set(file,info);
 return info;
}

const policyBuild=await build({stdin:{contents:'export {lessons} from "./app/lesson-catalog"; export {isFreeLesson} from "./app/access-policy";',resolveDir:process.cwd()},bundle:true,format:'esm',platform:'node',write:false,logLevel:'error'});
const policy=await import('data:text/javascript;base64,'+Buffer.from(policyBuild.outputFiles[0].text).toString('base64'));
const protect=await readFile('scripts/protect-client-assets.mjs','utf8');
const rootsStart=protect.indexOf('const publicRoots = new Set([');
const listedRoots=[...protect.slice(rootsStart,protect.indexOf('\n]);',rootsStart)).matchAll(/^\s*"(app\/[^"]+)"/gm)].map(m=>m[1]);

// The pages of the classes: a PRO class is refused by the Worker before it renders, a free one is a public root.
const proLessonPages=new Set(),freeLessonPages=new Set();
for(const lesson of policy.lessons){if(!lesson.path?.startsWith('/'))continue;(policy.isFreeLesson(lesson.id)?freeLessonPages:proLessonPages).add(`app${lesson.path}/page.tsx`);}
// Class routes that take the class from the address: the Worker applies the same access rule to each class.
const CLASS_ROUTES=new Set(['app/clase/[id]/page.tsx','app/clase/38/page.tsx','app/gramatica/[slug]/page.tsx','app/sistema-verbal/[slug]/page.tsx','app/choose-conversation/page.tsx']);
const gated=(page)=>proLessonPages.has(page)||CLASS_ROUTES.has(page)||page.startsWith('app/admin/');
// Client components that a page open to everyone imports but only renders for a visitor with access.
const ONLY_WITH_ACCESS=new Map([
 ['app/pase/DayPassBanner.tsx','the root layout renders it only while a day pass is active, and the pass opens the private chunks'],
]);

const publicModules=new Set();
{const stack=[...listedRoots,...freeLessonPages].filter(file=>existsSync(file));while(stack.length){const file=stack.pop();if(publicModules.has(file))continue;publicModules.add(file);stack.push(...(await moduleInfo(file)).staticImports);}}
const pages=(await walk('app')).filter(file=>/(^|\/)(page|layout|not-found|error|template|loading)\.tsx$/.test(file));
const usedBy=new Map();
for(const page of pages){
 const seen=new Set(),stack=[page];
 while(stack.length){
  const file=stack.pop();if(seen.has(file))continue;seen.add(file);
  const info=await moduleInfo(file);
  if(info.client){if(!usedBy.has(file))usedBy.set(file,new Set());usedBy.get(file).add(page);continue;}
  stack.push(...info.staticImports,...info.dynamicImports);
 }
}

test('the import scan sees the site: pages, public roots and client components',()=>{
 assert.ok(pages.length>400,`${pages.length} pages`);
 assert.ok(listedRoots.length>90,`${listedRoots.length} public roots`);
 assert.ok(usedBy.size>150,`${usedBy.size} client components`);
 assert.ok(proLessonPages.size>300&&freeLessonPages.size>=3);
 // Known shapes: a component of the root layout, one of a Material ELE page and a PRO class engine.
 assert.ok(usedBy.get('app/marketing/PromoStickyBar.tsx')?.has('app/layout.tsx'));
 assert.ok(usedBy.get('app/material-ele/PrintButton.tsx')?.size>0);
 assert.ok(!publicModules.has('app/clasicas-ui/escenas/EscenaConversation.tsx'),'a PRO class engine must stay private');
});

test('every client component of a page open to everyone ships in a public chunk',()=>{
 const broken=[];
 for(const [component,users] of usedBy){
  if(publicModules.has(component)||ONLY_WITH_ACCESS.has(component))continue;
  const open=[...users].filter(page=>!gated(page)).sort();
  if(open.length)broken.push(`${component} (rendered by ${open.slice(0,3).join(', ')}${open.length>3?` and ${open.length-3} more`:''})`);
 }
 assert.deepEqual(broken,[],`These client components answer 403 to a visitor without PRO, so their pages break after loading. Add each one to publicRoots in scripts/protect-client-assets.mjs (if it carries no paid content), or to ONLY_WITH_ACCESS in this test with the reason:\n${broken.join('\n')}`);
});

test('the root layout, rendered on every page, only adds public client components',()=>{
 const layout=[...usedBy].filter(([,users])=>users.has('app/layout.tsx')).map(([component])=>component);
 assert.ok(layout.length>=12,`${layout.length} client components in the root layout`);
 for(const component of layout)assert.ok(publicModules.has(component)||ONLY_WITH_ACCESS.has(component),`${component} is in the root layout but its chunk is private`);
 for(const fixed of ['app/marketing/FichaPassBar.tsx','app/material-ele/MentionSnippet.tsx','app/cuenta/ReferralPanel.tsx'])assert.ok(listedRoots.includes(fixed),fixed);
});

test('the exceptions are still needed and still private',()=>{
 for(const [component,reason] of ONLY_WITH_ACCESS){
  assert.ok(reason.length>40,component);
  assert.ok(usedBy.has(component),`${component} is no longer rendered by a page: remove it from ONLY_WITH_ACCESS`);
  assert.ok(!publicModules.has(component),`${component} is public now: remove it from ONLY_WITH_ACCESS`);
 }
 for(const route of CLASS_ROUTES)assert.ok(existsSync(route),`${route} is gone: remove it from CLASS_ROUTES`);
});
