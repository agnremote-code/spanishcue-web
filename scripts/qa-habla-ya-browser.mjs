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
const { CONTENT } = await import(resolve(repo, `app/${slug}/content/index.mjs`));
const p = await open(1440, 900);
const cur = (sel, opts) => p.locator(`.hy-slide.is-current ${sel}`, opts);
await snap(p, '01-portada');
const firstWithDialog = CONTENT.bloques.find((b) => b.dialogo?.length);
if (firstWithDialog) { await toBlock(p, firstWithDialog.id, 'dialogo'); await snap(p, '02-dialogo'); }
const withNumbers = CONTENT.bloques.find((b) => b.numeros);
if (withNumbers) { await toBlock(p, withNumbers.id, 'numeros'); await snap(p, '03-numeros'); }
await p.keyboard.press('Home');
for (let i = 0; i < 80; i++) { if (await p.locator('.hy-slide.is-current.hy-s-portada').count()) break; await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(40); }
await p.waitForTimeout(600);
// Answer every «Arma tu frase» part like a student would: one chip, an own text, the counter.
const own = { nombre: 'Lucas Miller', apodo: 'Lu', ciudad: 'Toronto', lugar: 'una agencia de viajes', mascota: 'un perro que se llama Toby' };
let shot = 4;
for (const b of CONTENT.bloques) {
  if (!b.arma?.length) continue;
  await toBlock(p, b.id, 'arma');
  const parts = await cur('.hy-part').all();
  for (const [k, part] of b.arma.entries()) {
    const box = parts[k];
    if (part.tipo === 'chips') await box.locator('.hy-chip').nth(Math.min(1, part.opciones.length - 1)).click();
    if (part.tipo === 'gustos') for (const i of [1, 5, 8]) await box.locator('.hy-chip').nth(i).click();
    if (part.tipo === 'pais') await box.locator('.hy-chip', { hasText: 'Canadá' }).click();
    if (part.tipo === 'texto') await box.locator('input').fill(own[part.id] ?? part.ejemplo);
    if (part.tipo === 'edad') await box.locator('input[type=range]').fill('41');
    if (part.tipo === 'cantidad') { const r = box.locator('input[type=range]'); const [lo, hi] = [Number(await r.getAttribute('min')), Number(await r.getAttribute('max'))]; await r.fill(String(lo <= 345 && 345 <= hi ? 345 : Math.round((lo + hi) / 2))); }
  }
  if (b.arma.some((x) => x.deletrear)) await cur('.hy-abc-drop summary').click();
  await p.evaluate(() => document.activeElement?.blur?.());
  await snap(p, `${String(shot++).padStart(2, '0')}-arma-${b.id}`);
}
await toBlock(p, 'presentacion', 'presentacion'); await snap(p, `${String(shot++).padStart(2, '0')}-tuyo`);
if (CONTENT.ruleta) { await toBlock(p, 'ruleta', 'ruleta'); await cur('.hy-btn', { hasText: 'Girar' }).click(); await p.waitForTimeout(1600); await cur('.hy-btn', { hasText: 'Ver una idea' }).click(); await snap(p, `${String(shot++).padStart(2, '0')}-ruleta`); }
await toBlock(p, 'roleplay', 'roleplay'); await snap(p, `${String(shot++).padStart(2, '0')}-roleplay`);
await toBlock(p, 'desafio', 'desafio'); for (const b of await cur('.hy-check button').all()) await b.click(); await cur('.hy-btn', { hasText: 'Ver mi guion' }).click(); await snap(p, `${String(shot++).padStart(2, '0')}-desafio`);
await toBlock(p, 'resumen', 'resumen');
const [download] = await Promise.all([p.waitForEvent('download', { timeout: 30000 }), p.locator('.hy-slide.is-current .hy-btn.is-big').click()]);
await download.saveAs(resolve(out, `${slug}.pdf`)); await snap(p, `${String(shot++).padStart(2, '0')}-resumen`);
console.log('slides', await p.locator('.hy-slide').count());
await p.close();
const m = await open(390, 844); await snap(m, '90-movil-portada');
const firstArma = CONTENT.bloques.find((b) => b.arma?.length);
await toBlock(m, firstArma.id, 'arma'); await snap(m, '91-movil-arma');
await m.locator('.hy-top-btn', { hasText: 'EN' }).click(); await snap(m, '92-movil-en');
await browser.close(); server.close();
console.log(errors.length ? `page errors:\n${errors.join('\n')}` : 'no page errors');
console.log('ok', out);
