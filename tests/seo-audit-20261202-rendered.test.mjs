import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';
const origin=process.env.CHESPANISH_TEST_ORIGIN||'http://127.0.0.1:8787';
const page=async(path)=>{const response=await fetch(origin+path);assert.equal(response.status,200,path);return new JSDOM(await response.text()).window.document;};

// SEO audit 2026-12-02: signed-out visitors (and Google) reach the public preview page of a locked class, not /acceso.
test('home: locked class cards link to their public /recursos preview, free cards to the class',async()=>{
 const doc=await page('/');
 const cards=[...doc.querySelectorAll('a.card-hitarea')].map(a=>a.getAttribute('href'));
 assert.ok(cards.length>=6,'home renders class cards');
 assert.ok(cards.some(href=>href.startsWith('/recursos/')),'some locked card links to /recursos');
 assert.ok(!cards.some(href=>href.startsWith('/acceso')),'no card sends a signed-out visitor to /acceso');
 assert.match(doc.querySelector('h1').textContent,/Deja de crear cada clase de español/);
 assert.match(doc.querySelector('.sc-hero-lead').textContent,/^Con SpanishCue/);
});

test('free worksheet links back to its grammar topic page; no link when nothing matches',async()=>{
 const doc=await page('/material-ele/fichas-gratis/presente-de-subjuntivo');
 const link=doc.querySelector('[data-ficha-tema] a');
 assert.equal(link.getAttribute('href'),'/material-ele/gramatica/presente-de-subjuntivo');
 assert.equal(link.textContent,'Presente de subjuntivo');
 const plain=await page('/material-ele/fichas-gratis/ortografia-academica-y-variacion-admisible');
 assert.equal(plain.querySelector('[data-ficha-tema]'),null);
});

test('press kit is public, indexable and offers the logo files',async()=>{
 const doc=await page('/prensa');
 assert.equal(doc.querySelector('link[rel="canonical"]').getAttribute('href'),'https://spanishcue.com/prensa');
 assert.doesNotMatch(doc.querySelector('meta[name="robots"]')?.getAttribute('content')??'',/noindex/);
 assert.match(doc.querySelector('h1').textContent,/Kit de prensa de SpanishCue/);
 const files=[...doc.querySelectorAll('a[download]')].map(a=>a.getAttribute('href'));
 assert.ok(files.includes('/brand/ads/spanishcue-logo-light.svg'));
 for(const file of files){const response=await fetch(origin+file);assert.equal(response.status,200,file);}
});

test('sitemap: home carries lastmod and the press kit is listed',async()=>{
 const xml=await (await fetch(origin+'/sitemap.xml')).text();
 assert.match(xml,/<loc>https:\/\/spanishcue\.com\/<\/loc>\s*<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
 assert.match(xml,/<loc>https:\/\/spanishcue\.com\/prensa<\/loc>/);
});
