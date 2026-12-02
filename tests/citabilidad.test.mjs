import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {build} from 'esbuild';

// Owner plan «máxima citabilidad por LLM y agentes» (2026-12-02), phase 1: machine-readable layer.
const r=await build({stdin:{contents:'export * from "./worker/markdown.ts"; export {llmsFullTxt,fichaMarkdown,guiaMarkdown} from "./app/llms-full.ts"; export * from "./app/citabilidad.ts"; export {llmsTxt} from "./app/llms.ts"; export {fichasGratis} from "./app/material-ele/fichas-gratis.ts"; export {guiaPages} from "./app/material-ele/guias.ts"; export {isEdgeCacheablePath} from "./app/seo.ts"; export {refusedAgent} from "./worker/anti-scrape.ts"; export * from "./app/agent-search.ts";',resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,format:'esm',platform:'node',logLevel:'error'});
const m=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));

const req=(accept,method='GET')=>new Request('https://spanishcue.com/material-ele',{method,headers:accept?{accept}:{}});

test('only an explicit text/markdown Accept gets Markdown',()=>{
 assert.equal(m.wantsMarkdown(req('text/markdown')),true);
 assert.equal(m.wantsMarkdown(req('text/markdown, text/html;q=0.8')),true);
 assert.equal(m.wantsMarkdown(req('text/html,application/xhtml+xml,*/*;q=0.8')),false,'browsers keep HTML');
 assert.equal(m.wantsMarkdown(req('text/markdown;q=0')),false);
 assert.equal(m.wantsMarkdown(req('')),false);
 assert.equal(m.wantsMarkdown(req('text/markdown','POST')),false);
});

test('Markdown twins exist for open pages only, never for lessons, accounts or files',()=>{
 for(const path of ['/','/material-ele','/material-ele/fichas-gratis/la-galeria-de-los-articulos','/material-ele/guia/materiales-para-ensenar-espanol','/conjugacion/ser','/prensa','/datos'])assert.equal(m.hasMarkdownTwin(path),true,path);
 for(const path of ['/pricing','/cuenta','/acceso','/pro','/admin','/api/progress','/la-galeria-de-los-articulos','/noche-abierta','/sitemap.xml','/robots.txt','/llms.txt','/catalogo.json','/material-ele/feed.xml'])assert.equal(m.hasMarkdownTwin(path),false,path);
});

test('HTML becomes clean Markdown with frontmatter (title, date, level, canonical URL)',()=>{
 const html=`<html lang="es"><head><title>Ficha A1 gratis | SpanishCue</title><meta name="description" content="Teoría &amp; práctica"><link rel="canonical" href="https://spanishcue.com/material-ele/x"><script type="application/ld+json">{"datePublished":"2026-11-01","dateModified":"2026-11-20","educationalLevel":"A1"}</script></head><body><header><nav>Menú</nav></header><main><h1>Ser y <em>estar</em></h1><p>Usa <a href="/material-ele">ser</a> para <strong>identidad</strong>.</p><button>Comprobar</button><table><thead><tr><th>yo</th><th>tú</th></tr></thead><tbody><tr><td>soy</td><td>eres</td></tr></tbody></table><pre>1. Calentamiento\nFuente: SpanishCue — https://spanishcue.com/material-ele/x</pre><script>alert(1)</script><footer>Pie</footer></main></body></html>`;
 const md=m.markdownDocument(html,'https://spanishcue.com/material-ele/x');
 assert.match(md,/^---\ntitle: "Ficha A1 gratis \| SpanishCue"\ndescription: "Teoría & práctica"\nurl: "https:\/\/spanishcue.com\/material-ele\/x"\nfecha: 2026-11-20\nnivel: "A1"\n/);
 assert.match(md,/\n---\n# Ser y _estar_\n/);
 assert.ok(md.includes('[ser](https://spanishcue.com/material-ele)'),'links become absolute');
 assert.ok(md.includes('| yo | tú |\n| --- | --- |\n| soy | eres |'),'tables survive');
 assert.ok(md.includes('```text\n1. Calentamiento\nFuente: SpanishCue — https://spanishcue.com/material-ele/x\n```'),'copy blocks keep their lines');
 for(const junk of ['Menú','Comprobar','alert','Pie','<'])assert.ok(!md.split('---\n').slice(2).join('').includes(junk),junk);
});

test('citation policy states the exact format and the canonical site URL',()=>{
 const text=m.citationTxt();
 assert.ok(text.includes(m.CITATION_FORMAT));
 assert.ok(text.includes('https://spanishcue.com'));
 assert.match(text,/Entrenar modelos/);
 const llms=m.llmsTxt();
 assert.match(llms,/## Cómo citarnos/);
 for(const path of ['/llms-full.txt','/catalogo.json','/.well-known/citation.txt'])assert.ok(llms.includes(`https://spanishcue.com${path}`),path);
});

test('catalogo.json lists every public worksheet with level, URL and price, from the catalog',()=>{
 const c=m.catalogo();
 assert.equal(c.completas_gratis,m.fichasGratis.length);
 assert.equal(c.total,c.fichas.length);
 const ids=new Set();
 for(const f of c.fichas){
  assert.ok(!ids.has(f.id),`duplicate ${f.id}`);ids.add(f.id);
  assert.match(f.nivel,/^(A1|A2|B1|B2|C1|C2)$/);
  assert.match(f.url,/^https:\/\/spanishcue\.com\/material-ele\/(fichas-gratis|ficha)\//);
  assert.ok(f.titulo.length>10);
  if(f.acceso==='completa_gratis')assert.equal(f.precio.importe,'0.00');
 }
 assert.ok(readFileSync('app/catalogo.json/route.ts','utf8').includes('"access-control-allow-origin": "*"'),'CORS open');
});

test('llms-full.txt carries every free worksheet and guide, each with its own URL',async()=>{
 const stub={subtitle:'Sub',theory:[{label:'L',formula:['f'],meaning:'M',examples:['e']}],tables:[],mistakes:[{wrong:'a',right:'b.',why:'c'}],exercises:[{kind:'choice',prompt:'p ___',options:['x','y'],answer:'x',why:'w'}],talk:['¿t?']};
 const text=await m.llmsFullTxt(async()=>stub);
 assert.match(text,/^# SpanishCue/);
 assert.match(text,/## Cómo citarnos/);
 for(const f of m.fichasGratis)assert.ok(text.includes(`URL: https://spanishcue.com${f.freePath} `),f.slug);
 for(const g of m.guiaPages)assert.ok(text.includes(`URL: https://spanishcue.com${g.path} `),g.slug);
 assert.doesNotMatch(text,/\]\(\/[a-z]/,'no relative links');
 assert.ok(!text.includes('**b.**'),'no double full stop');
});

test('machine files: edge-cached, readable by plain HTTP clients, citation served by the Worker',()=>{
 for(const path of ['/llms.txt','/llms-full.txt','/catalogo.json'])assert.equal(m.isEdgeCacheablePath(path),true,path);
 const curl=(path)=>m.refusedAgent(new Request(`https://spanishcue.com${path}`,{headers:{'user-agent':'curl/8.5.0'}}),path);
 for(const path of ['/llms.txt','/llms-full.txt','/catalogo.json','/.well-known/citation.txt'])assert.equal(curl(path),false,path);
 assert.equal(curl('/material-ele'),true,'anti-copy rule unchanged for pages');
 const md=(path,ua)=>m.refusedAgent(new Request(`https://spanishcue.com${path}`,{headers:{'user-agent':ua,accept:'text/markdown'}}),path);
 assert.equal(md('/material-ele','curl/8.5.0'),false,'curl with Accept: text/markdown reads the Markdown twin');
 assert.equal(md('/pricing','curl/8.5.0'),true,'no twin, no exemption');
 assert.equal(md('/material-ele','GPTBot/1.2'),true,'training crawlers stay refused');
 const worker=readFileSync('worker/index.ts','utf8');
 assert.ok(worker.includes('url.pathname === CITATION_PATH'));
 assert.ok(worker.includes('withMarkdownAlternate'),'HTML advertises its Markdown twin');
 assert.ok(worker.includes('rel="alternate" type="text/markdown"'));
 assert.ok(readFileSync('scripts/build-verified.sh','utf8').includes('generate-llms-full.mjs'),'llms-full.txt is built from source, not per request (subrequest limit)');
});

test('agent search answers in Markdown with canonical URLs; the API catalog is an RFC 9727 linkset',()=>{
 const hits=m.agentSearch('subjuntivo');
 assert.ok(hits.length>0&&hits.length<=10);
 assert.ok(hits.some(h=>/subjuntivo/i.test(h.title)));
 const out=m.agentSearchMarkdown('fichas gratis a2');
 assert.match(out,/^# Resultados/);
 assert.match(out,/\]\(https:\/\/spanishcue\.com\//);
 assert.match(m.agentSearchMarkdown(null),/\?q=/,'no query: usage instructions');
 assert.deepEqual(m.agentSearch(''),[]);
 const cat=m.apiCatalog();
 assert.ok(Array.isArray(cat.linkset)&&cat.linkset.every(l=>/^https:\/\/spanishcue\.com\//.test(l.anchor)));
 const worker=readFileSync('worker/index.ts','utf8');
 assert.ok(worker.includes('application/linkset+json'));
 assert.ok(worker.includes('rel="api-catalog"'));
 assert.ok(worker.includes('agent:endpoint'));
 assert.ok(worker.includes("headers.delete('cookie')"),'Markdown twins are always anonymous');
});
