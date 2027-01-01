// Screenshots of the redesigned classic classes (app/clasicas-ui/escenas) without auth:
// esbuild-bundles EscenaConversation with the class's real content and opens it in Chromium.
// Usage: node scripts/qa-escenas-browser.mjs <slug> <escena> <formato> <outdir> [accent] [nivel]
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';
const repo = process.cwd();
const [slug, escena, formato, outArg, accent = '#7b2cff', nivel = 'B1'] = process.argv.slice(2);
const out = resolve(outArg); const site = resolve(out, 'site'); mkdirSync(resolve(site, 'assets'), { recursive: true });
await build({
  stdin: { contents: `import React from 'react';import{createRoot}from'react-dom/client';
import E from './app/clasicas-ui/escenas/EscenaConversation';import{CONTENT}from'./app/${slug}/content/index.mjs';
createRoot(document.getElementById('root')).render(<E meta={{slug:'${slug}',title:document.title,kicker:'Conversación',image:'/cover.webp',escena:'${escena}',formato:'${formato}',accent:'${accent}'}} content={CONTENT}/>);`, resolveDir: repo, loader: 'tsx' },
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
  await page.goto(`http://localhost:${port}/?nivel=${nivel}`); await page.waitForTimeout(1500);
  if (act) await act(page); await page.waitForTimeout(700);
  await page.screenshot({ path: resolve(out, `${slug}-${name}.png`) }); await page.close();
};
const click = (p, sel, n = 0) => p.locator(sel).nth(n).click({ force: true });
// The 17 formats of app/clasicas-ui/escenas/formatos.tsx (2026-12-15): how to reach a question.
const NUEVOS = {
  metro: (p) => click(p, '.fx-metro-board .es-btn.is-primary'),
  polaroid: async (p) => { await click(p, '.fx-pol-camera .es-btn'); await p.waitForTimeout(2600); await click(p, '.fx-pol-camera .es-btn'); await p.waitForTimeout(2600); },
  puertas: async (p) => { await click(p, '.fx-door', 1); await p.waitForTimeout(1400); },
  tragamonedas: async (p) => { await click(p, '.fx-slot-btn'); await p.waitForTimeout(2900); },
  chat: async (p) => { await click(p, '.fx-chat-row'); await p.waitForTimeout(1500); await click(p, '.fx-mic'); await p.waitForTimeout(1500); },
  jenga: async (p) => { await click(p, '.fx-block', 4); await click(p, '.fx-block', 9); },
  linterna: async (p) => { const b = await p.locator('.fx-room').boundingBox(); await p.mouse.move(b.x + b.width * 0.3, b.y + b.height * 0.4); await p.locator('.fx-hidden').first().click({ force: true }); const c = await p.locator('.fx-hidden').nth(2).boundingBox(); await p.mouse.move(c.x + 30, c.y + 30); },
  playlist: (p) => click(p, '.fx-play'),
  bingo: async (p) => { await click(p, '.fx-bingo-top .es-btn'); await p.waitForTimeout(1300); },
  stories: async (p) => { await click(p, '.fx-story-nav .es-btn.is-primary'); },
  rasca: async (p) => { await click(p, '.fx-ticket .es-btn.is-primary'); await p.waitForTimeout(500); const b = await p.locator('.fx-scratch canvas').boundingBox(); await p.mouse.move(b.x + 40, b.y + 60); await p.mouse.down(); for (let i = 0; i < 30; i++) await p.mouse.move(b.x + 40 + i * (b.width / 34), b.y + 60 + (i % 2) * (b.height - 120)); await p.mouse.up(); },
  buzon: async (p) => { await click(p, '.fx-mailbox'); await p.waitForTimeout(600); await click(p, '.fx-envelope'); await p.waitForTimeout(900); },
  noticias: async (p) => { await click(p, '.fx-tv-power'); await p.waitForTimeout(1200); },
  estrellas: async (p) => { await click(p, '.fx-review .es-btn.is-primary'); await click(p, '.fx-stars button', 3); },
  swipe: async (p) => { await click(p, '.fx-round.is-yes'); await p.waitForTimeout(800); },
  pinata: async (p) => { for (let i = 0; i < 4; i++) { await click(p, '.fx-pinata-body'); await p.waitForTimeout(120); } await p.waitForTimeout(1400); },
  galleta: async (p) => { await click(p, '.fx-cookie', 2); await p.waitForTimeout(900); },
  globos: async (p) => { await click(p, '.fx-balloon', 2); await p.waitForTimeout(1200); },
  pasaporte: async (p) => { await click(p, '.fx-pass-slot', 2); await p.waitForTimeout(1200); },
  dardos: async (p) => { await click(p, '.fx-dart-sector', 2); await p.waitForTimeout(1400); },
  pecera: async (p) => { await click(p, '.fx-fish-tag', 2); await p.waitForTimeout(1600); },
  huerto: async (p) => { await click(p, '.fx-seed-tag', 2); await p.waitForTimeout(1400); },
  calendario: async (p) => { await click(p, '.fx-cal-tab', 2); await p.waitForTimeout(1200); },
  gps: async (p) => { await click(p, '.fx-gps-dest', 2); await p.waitForTimeout(2300); },
  poste: async (p) => { await click(p, '.fx-post-arrow', 2); await p.waitForTimeout(900); },
  capsula: async (p) => { await click(p, '.fx-cap-item', 2); await p.waitForTimeout(900); },
  velas: async (p) => { await click(p, '.fx-vel-candle', 3); await p.waitForTimeout(1200); },
  ascensor: async (p) => { await click(p, '.fx-lift-btn', 2); await p.waitForTimeout(2600); },
  chicles: async (p) => { await click(p, '.fx-gum-handle', 0); await p.waitForTimeout(1400); },
  memoria: async (p) => { const faces = await p.locator('.fx-tile-face').allTextContents(); const a = 0; const b = faces.findIndex((f, i) => i > 0 && f === faces[0]); await click(p, '.fx-tile', a); await click(p, '.fx-tile', b); await click(p, '.fx-tile', b === 1 ? 2 : 1); },
};
const toGame = (p) => p.locator('#es-juego').evaluate((e) => window.scrollTo(0, e.offsetTop - 72));
await shot('hero', 1440, 900);
await shot('juego', 1440, 900, toGame);
await shot('pregunta', 1440, 900, async (p) => {
  await toGame(p);
  if (formato === 'ruleta') { await p.locator('.es-spin').click(); await p.waitForTimeout(4600); }
  else if (formato === 'cartas') { await p.locator('.es-carta').nth(2).click(); }
  else if (formato === 'dado') { await p.locator('.es-tirar').click(); await p.waitForTimeout(2800); }
  else if (formato === 'circuito') { await p.locator('.es-estacion').nth(5).click(); await p.getByRole('button', { name: /Repetición hecha/ }).click(); await p.getByRole('button', { name: /Repetición hecha/ }).click(); }
  else if (formato === 'timer') { await p.getByRole('button', { name: /A hablar/ }).last().click(); await p.waitForTimeout(2200); }
  else if (NUEVOS[formato]) await NUEVOS[formato](p);
});
await shot('movil', 390, 844, toGame);
await browser.close(); server.close();
console.log('ok', out);
