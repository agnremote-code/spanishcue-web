// Screenshots of the redesigned classic classes (app/clasicas-ui/escenas) without auth:
// esbuild-bundles EscenaConversation with the class's real content and opens it in Chromium.
// Usage: node scripts/qa-escenas-browser.mjs <slug> <escena> <outdir> [accent]
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';
const repo = process.cwd();
const [slug, escena, outArg, accent = '#7b2cff'] = process.argv.slice(2);
const out = resolve(outArg); const site = resolve(out, 'site'); mkdirSync(resolve(site, 'assets'), { recursive: true });
await build({
  stdin: { contents: `import React from 'react';import{createRoot}from'react-dom/client';
import E from './app/clasicas-ui/escenas/EscenaConversation';import{CONTENT}from'./app/${slug}/content/index.mjs';
createRoot(document.getElementById('root')).render(<E meta={{slug:'${slug}',title:document.title,kicker:'Conversación',image:'/cover.webp',escena:'${escena}',accent:'${accent}'}} content={CONTENT}/>);`, resolveDir: repo, loader: 'tsx' },
  bundle: true, format: 'esm', outdir: resolve(site, 'assets'), entryNames: 'app', jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' },
  plugins: [{ name: 'link', setup(b) { b.onResolve({ filter: /^next\/link$/ }, () => ({ path: 'link', namespace: 'p' })); b.onLoad({ filter: /.*/, namespace: 'p' }, () => ({ contents: 'export default function Link({children,...p}){return <a {...p}>{children}</a>}', loader: 'jsx', resolveDir: repo })); } }],
});
const { CLASES } = await import(resolve(repo, 'app/conversacion-clasica/clases.mjs'));
const title = CLASES.find((c) => c.slug === slug)?.title ?? slug;
writeFileSync(resolve(site, 'index.html'), `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>body{margin:0}</style><link rel="stylesheet" href="/assets/app.css"><div id="root"></div><script type="module" src="/assets/app.js"></script></html>`);
copyFileSync(resolve(repo, `public/conversation-classics/${slug}.webp`), resolve(site, 'cover.webp'));
mkdirSync(resolve(site, 'brand'), { recursive: true }); copyFileSync(resolve(repo, 'public/brand/spanishcue-logo.png'), resolve(site, 'brand/spanishcue-logo.png'));
const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png' };
const server = createServer(async (q, r) => { const p = new URL(q.url, 'http://x').pathname; const f = p === '/' ? 'index.html' : p.slice(1); try { const b = await readFile(resolve(site, f)); r.writeHead(200, { 'content-type': types[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0);
const port = server.address().port;
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch();
const shot = async (name, w, h, act) => {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.goto(`http://localhost:${port}/?nivel=B1`); await page.waitForTimeout(1500);
  if (act) await act(page); await page.waitForTimeout(700);
  await page.screenshot({ path: resolve(out, `${slug}-${name}.png`) }); await page.close();
};
await shot('hero', 1440, 900);
await shot('topico', 1440, 900, async (p) => { await p.getByRole('tab', { name: /Tópicos/ }).click(); await p.locator('#es-modo').evaluate((e) => window.scrollTo(0, e.offsetTop - 64)); await p.getByRole('button', { name: /Empezar/ }).click(); await p.waitForTimeout(2600); });
await shot('ideas', 1440, 900, async (p) => { await p.locator('#es-modo').evaluate((e) => window.scrollTo(0, e.offsetTop - 64)); await p.getByRole('button', { name: /Ver ideas/ }).click(); await p.locator('.es-ideas').evaluate((e) => e.scrollIntoView({ block: 'end' })); });
await shot('preguntas', 1440, 900, async (p) => { await p.getByRole('tab', { name: /Preguntas/ }).click(); await p.locator('#es-modo').evaluate((e) => window.scrollTo(0, e.offsetTop - 64)); await p.locator('.es-qs button').nth(1).click(); });
await shot('movil', 390, 844, async (p) => { await p.locator('#es-modo').evaluate((e) => window.scrollTo(0, e.offsetTop)); });
await browser.close(); server.close();
console.log('ok', out);
