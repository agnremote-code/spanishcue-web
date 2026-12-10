// Screenshots + PDF of a «Learn with Chunks» class (app/clasicas-ui/chunks) without auth:
// esbuild-bundles the engine with the class's real content and opens it in Chromium.
// Usage: node scripts/qa-chunks-browser.mjs <slug> <outdir> [accent]
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, copyFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';
const repo = process.cwd();
const [slug, outArg, accent = '#ff5a6e'] = process.argv.slice(2);
const out = resolve(outArg); const site = resolve(out, 'site'); mkdirSync(resolve(site, 'assets'), { recursive: true });
await build({
  stdin: { contents: `import React from 'react';import{createRoot}from'react-dom/client';
import C from './app/clasicas-ui/chunks/Chunks';import{CONTENT}from'./app/${slug}/content/index.mjs';
createRoot(document.getElementById('root')).render(<C meta={{slug:'${slug}',title:document.title,accent:'${accent}'}} content={CONTENT}/>);`, resolveDir: repo, loader: 'tsx' },
  bundle: true, format: 'esm', splitting: true, outdir: resolve(site, 'assets'), entryNames: 'app', jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' },
  plugins: [{ name: 'link', setup(b) { b.onResolve({ filter: /^next\/link$/ }, () => ({ path: 'link', namespace: 'p' })); b.onLoad({ filter: /.*/, namespace: 'p' }, () => ({ contents: 'export default function Link({children,...p}){return <a {...p}>{children}</a>}', loader: 'jsx', resolveDir: repo })); } }],
});
const { CHUNKS } = await import(resolve(repo, 'app/clasicas-ui/chunks/series.mjs'));
const title = CHUNKS.find((c) => c.slug === slug)?.title ?? slug;
writeFileSync(resolve(site, 'index.html'), `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>body{margin:0}</style><link rel="stylesheet" href="/assets/app.css"><div id="root"></div><script type="module" src="/assets/app.js"></script></html>`);
mkdirSync(resolve(site, 'brand'), { recursive: true }); copyFileSync(resolve(repo, 'public/brand/spanishcue-logo.png'), resolve(site, 'brand/spanishcue-logo.png'));
mkdirSync(resolve(site, 'fonts/pdf'), { recursive: true }); for (const f of readdirSync(resolve(repo, 'public/fonts/pdf'))) copyFileSync(resolve(repo, 'public/fonts/pdf', f), resolve(site, 'fonts/pdf', f));
const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png', ttf: 'font/ttf' };
const server = createServer(async (q, r) => { const p = new URL(q.url, 'http://x').pathname; const f = p === '/' ? 'index.html' : p.slice(1); try { const b = await readFile(resolve(site, f)); r.writeHead(200, { 'content-type': types[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0);
const port = server.address().port;
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch();
const errors = [];
const open = async (w, h) => { const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, acceptDownloads: true }); page.on('pageerror', (e) => errors.push(String(e))); await page.goto(`http://localhost:${port}/`); await page.waitForTimeout(1200); return page; };
const to = async (p, kind, nth = 0) => { for (let i = 0; i < 40; i++) { const ok = await p.locator(`.ck-slide.is-current.ck-s-${kind}`).count(); if (ok && nth-- <= 0) { await p.waitForTimeout(700); return; } await p.keyboard.press('ArrowRight'); await p.waitForTimeout(120); } throw new Error(`no slide ${kind}`); };
const snap = async (p, name) => { await p.waitForTimeout(600); await p.screenshot({ path: resolve(out, `${slug}-${name}.png`) }); };
const { CONTENT } = await import(resolve(repo, `app/${slug}/content/index.mjs`));
const p = await open(1440, 900);
const cur = (sel, o) => p.locator(`.ck-slide.is-current ${sel}`, o);
await snap(p, '01-portada');
await to(p, 'escucha'); await cur('.ck-btn', { hasText: 'Fíjate' }).click(); await snap(p, '02-escucha');
await to(p, 'chunk'); await snap(p, '03-chunk-1');
const framed = CONTENT.chunks.findIndex((c) => c.huecos);
const withOjo = CONTENT.chunks.findIndex((c) => c.ojo);
await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(300);
if (withOjo >= 0) { await to(p, 'chunk', withOjo); await snap(p, '04-chunk-ojo'); }
await p.keyboard.press('Home');
for (let i = 0; i < 40; i++) { if (await p.locator('.ck-slide.is-current.ck-s-escucha').count()) break; await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(60); }
if (framed >= 0) { await to(p, 'chunk', framed); await cur('.ck-chip').nth(1).click(); await snap(p, '05-chunk-hueco'); }
await to(p, 'arma');
const pieces = CONTENT.arma[0].es.split('|').map((x) => x.trim());
for (const piece of pieces) await cur('.ck-pieces .ck-piece', { hasText: piece }).first().click();
await snap(p, '06-arma');
await to(p, 'completa'); await cur('.ck-option').nth(CONTENT.completa[0].ok === 0 ? 1 : 0).click(); await cur('.ck-option').nth(CONTENT.completa[0].ok).click(); await snap(p, '07-completa');
await to(p, 'recupera'); await cur('.ck-btn', { hasText: 'Mostrar' }).click(); await snap(p, '08-recupera');
await to(p, 'tareas'); await cur('.ck-chip').first().click(); await snap(p, '09-tareas');
await to(p, 'charla'); await cur('.ck-btn', { hasText: 'Otra pregunta' }).click(); await snap(p, '10-charla');
await to(p, 'repaso');
const [download] = await Promise.all([p.waitForEvent('download', { timeout: 30000 }), cur('.ck-btn.is-big').click()]);
await download.saveAs(resolve(out, `${slug}.pdf`)); await snap(p, '10-repaso');
console.log('slides', await p.locator('.ck-slide').count());
await p.close();
const m = await open(390, 844); await snap(m, '90-movil-portada');
await to(m, 'chunk'); await snap(m, '91-movil-chunk');
await m.locator('.ck-top-btn', { hasText: 'EN' }).click(); await to(m, 'arma'); await snap(m, '92-movil-arma-en');
await browser.close(); server.close();
console.log(errors.length ? `page errors:\n${errors.join('\n')}` : 'no page errors');
console.log('ok', out);
