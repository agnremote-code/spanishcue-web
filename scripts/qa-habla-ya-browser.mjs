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
const toBlock = async (p, block, kind) => { await p.evaluate(() => document.activeElement?.blur?.()); for (let i = 0; i < 60; i++) { const ok = await p.locator(`.hy-slide.is-current.hy-s-${kind}[data-block="${block}"]`).count(); if (ok) { await p.waitForTimeout(700); return; } await p.keyboard.press('ArrowRight'); await p.waitForTimeout(80); } throw new Error(`no slide ${block}/${kind}`); };
const snap = async (p, name) => { await p.waitForTimeout(650); await p.screenshot({ path: resolve(out, `${slug}-${name}.png`) }); };
const p = await open(1440, 900);
await snap(p, '01-portada');
await toBlock(p, 'nombre', 'frases'); await snap(p, '02-frases-nombre');
const cur = (sel, opts) => p.locator(`.hy-slide.is-current ${sel}`, opts);
await toBlock(p, 'edad', 'numeros'); await snap(p, '03-numeros');
await p.keyboard.press('Home');
for (let i = 0; i < 40; i++) { if (await p.locator('.hy-slide.is-current.hy-s-portada').count()) break; await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(60); }
await p.waitForTimeout(600);
await toBlock(p, 'saludar', 'arma'); await cur('.hy-chip', { hasText: 'Buenas tardes' }).first().click(); await cur('.hy-chip').nth(4).click(); await snap(p, '04-arma-saludo');
await toBlock(p, 'nombre', 'arma'); await cur('input').first().fill('Lucas Miller'); await snap(p, '05-arma-nombre');
await toBlock(p, 'origen', 'arma'); await cur('.hy-chip', { hasText: 'Canadá' }).click(); await cur('input').nth(1).fill('Toronto'); await snap(p, '06-arma-origen');
await toBlock(p, 'edad', 'arma'); await cur('input[type=range]').fill('41'); await snap(p, '07-arma-edad');
await toBlock(p, 'trabajo', 'arma'); await cur('.hy-chip', { hasText: 'Soy diseñador.' }).click(); await cur('input').fill('una agencia de viajes');
await toBlock(p, 'porque', 'arma'); await cur('.hy-chip').nth(0).click(); for (const g of ['cocinar', 'el café', 'la playa']) await cur('.hy-chip', { hasText: g }).first().click(); await snap(p, '08-arma-gustos');
await toBlock(p, 'presentacion', 'presentacion'); await snap(p, '09-presentacion');
await toBlock(p, 'roleplay', 'roleplay'); await snap(p, '10-roleplay');
await toBlock(p, 'desafio', 'desafio'); for (const b of await cur('.hy-check button').all()) await b.click(); await cur('.hy-btn', { hasText: 'Ver mi guion' }).click(); await snap(p, '11-desafio');
await toBlock(p, 'resumen', 'resumen');
const [download] = await Promise.all([p.waitForEvent('download', { timeout: 30000 }), p.locator('.hy-slide.is-current .hy-btn.is-big').click()]);
await download.saveAs(resolve(out, `${slug}.pdf`)); await snap(p, '12-resumen');
await p.close();
const m = await open(390, 844); await snap(m, '13-movil-portada'); await toBlock(m, 'nombre', 'arma'); await m.locator('.hy-slide.is-current input').first().fill('Sofía'); await snap(m, '14-movil-arma');
await m.locator('.hy-top-btn', { hasText: 'EN' }).click(); await snap(m, '15-movil-en');
await browser.close(); server.close();
console.log(errors.length ? `page errors:\n${errors.join('\n')}` : 'no page errors');
console.log('ok', out);
