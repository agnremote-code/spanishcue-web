// Screenshots + PDF of a «Habla ya» class (app/clasicas-ui/habla-ya) without auth:
// esbuild-bundles the engine with the class's real content and opens it in Chromium.
// Usage: node scripts/qa-habla-ya-browser.mjs <slug> <outdir> [accent]
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, copyFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';
const repo = process.cwd();
const [slug, outArg, accent = '#e8505b'] = process.argv.slice(2);
const out = resolve(outArg); const site = resolve(out, 'site'); mkdirSync(resolve(site, 'assets'), { recursive: true });
await build({
  stdin: { contents: `import React from 'react';import{createRoot}from'react-dom/client';
import H from './app/clasicas-ui/habla-ya/HablaYa';import{CONTENT}from'./app/${slug}/content/index.mjs';
createRoot(document.getElementById('root')).render(<H meta={{slug:'${slug}',title:document.title,accent:'${accent}'}} content={CONTENT}/>);`, resolveDir: repo, loader: 'tsx' },
  bundle: true, format: 'esm', splitting: true, outdir: resolve(site, 'assets'), entryNames: 'app', jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' },
  plugins: [{ name: 'link', setup(b) { b.onResolve({ filter: /^next\/link$/ }, () => ({ path: 'link', namespace: 'p' })); b.onLoad({ filter: /.*/, namespace: 'p' }, () => ({ contents: 'export default function Link({children,...p}){return <a {...p}>{children}</a>}', loader: 'jsx', resolveDir: repo })); } }],
});
const { HABLA_YA } = await import(resolve(repo, 'app/clasicas-ui/habla-ya/series.mjs'));
const title = HABLA_YA.find((c) => c.slug === slug)?.title ?? slug;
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
const toBlock = async (p, block, kind) => { for (let i = 0; i < 60; i++) { const ok = await p.locator(`.hy-slide.is-current.hy-s-${kind}[data-block="${block}"]`).count(); if (ok) { await p.waitForTimeout(700); return; } await p.keyboard.press('ArrowRight'); await p.waitForTimeout(80); } throw new Error(`no slide ${block}/${kind}`); };
const snap = async (p, name) => { await p.waitForTimeout(650); await p.screenshot({ path: resolve(out, `${slug}-${name}.png`) }); };
const p = await open(1440, 900);
await snap(p, '01-portada');
await toBlock(p, 'nombre', 'frases'); await snap(p, '02-frases-nombre');
await toBlock(p, 'edad', 'numeros'); await snap(p, '03a-numeros'); await p.locator('.hy-slide.is-current .hy-person').nth(6).click(); await p.locator('.hy-slide.is-current summary').click(); await snap(p, '03-numeros');
await toBlock(p, 'edad', 'ojo'); await snap(p, '04-ojo-edad');
await toBlock(p, 'edad', 'practica'); await p.locator('.hy-slide.is-current .hy-option').nth(0).click(); await snap(p, '05-practica-error');
await p.locator('.hy-slide.is-current .hy-option').nth(1).click(); await snap(p, '05b-practica-bien');
await p.locator('.hy-slide.is-current .hy-dots button').nth(3).click(); for (const w of ['¿Cuántos', 'años', 'tienes?']) await p.locator('.hy-slide.is-current .hy-words .hy-word', { hasText: w }).click(); await snap(p, '06-ordenar');
await toBlock(p, 'edad', 'habla'); await snap(p, '07-tu-turno');
await toBlock(p, 'roleplay', 'roleplay'); await snap(p, '08-roleplay');
await toBlock(p, 'identidad', 'identidad'); await p.locator('.hy-slide.is-current .hy-btn.is-big').click(); await snap(p, '09-identidad');
await toBlock(p, 'desafio', 'desafio'); for (const b of await p.locator('.hy-slide.is-current .hy-check button').all()) await b.click(); await snap(p, '10-desafio');
await toBlock(p, 'resumen', 'resumen');
const [download] = await Promise.all([p.waitForEvent('download', { timeout: 30000 }), p.locator('.hy-slide.is-current .hy-btn.is-big').click()]);
await download.saveAs(resolve(out, `${slug}.pdf`)); await snap(p, '11-resumen');
await p.close();
const m = await open(390, 844); await snap(m, '12-movil-portada'); await toBlock(m, 'origen', 'frases'); await snap(m, '13-movil-frases');
await m.locator('.hy-top-btn', { hasText: 'EN' }).click(); await snap(m, '14-movil-en');
await browser.close(); server.close();
console.log(errors.length ? `page errors:\n${errors.join('\n')}` : 'no page errors');
console.log('ok', out);
