// Renders the covers from the painted scenes in scripts/covers/art/ to WebP.
//   node scripts/covers/render.mjs mas-alla            → public/mas-alla/portada.webp (the scene alone)
//   node scripts/covers/render.mjs clasicas            → public/conversation-classics/<slug>.webp
//   node scripts/covers/render.mjs mundos [slug]       → the 3D worlds' illustrated covers (art/<art>.webp cropped to 1200×750)
// El mundo en blanco: its scene is drawn as paper cut-outs in scripts/covers/el-mundo-en-blanco.html
// (open it in Chromium at 1600×900 and save the screenshot as art/el-mundo-en-blanco.webp).
// Needs Playwright's Chromium and python3 with Pillow (the WebP encoder).
import { execFileSync } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const name = process.argv[2] ?? 'mas-alla';
const only = process.argv[3];
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright').then(m => m.default ?? m);
const browser = await chromium.launch();

// fit: 'cover16x10' crops the sides to 16:10 and scales to 1200×750 (the 3D covers' size).
// Pillow when python3 has it, otherwise sharp (same sizes, same <118 KB quality loop).
let pillow = true;
try { execFileSync('python3', ['-I', '-c', 'import PIL'], { stdio: 'ignore' }); } catch { pillow = false; }
async function webp(png, target, quality = 74, fit = '') {
  if (!pillow) {
    const sharp = (await import('sharp')).default;
    const meta = await sharp(png).metadata();
    let img;
    if (fit && Math.abs(meta.width / meta.height - 1.6) < 0.02) img = sharp(png).resize(1200, 750, { fit: 'fill' });
    else {
      const base = await sharp(png).resize(1600, 900, { fit: 'fill' }).toBuffer();
      img = fit ? sharp(base).extract({ left: 80, top: 0, width: 1440, height: 900 }).resize(1200, 750) : sharp(base);
    }
    const raw = await img.removeAlpha().toBuffer();
    let q = quality, out;
    for (;;) { out = await sharp(raw).webp({ quality: q, effort: 6 }).toBuffer(); if (out.length < 118000 || q <= 40) break; q -= 4; }
    const { writeFile } = await import('node:fs/promises');
    await writeFile(target, out);
    return;
  }
  execFileSync('python3', ['-I', '-c', 'import sys,io;from PIL import Image\nim=Image.open(io.BytesIO(sys.stdin.buffer.read())).convert("RGB")\nif sys.argv[3] and abs(im.width/im.height-1.6)<0.02:im=im.resize((1200,750),Image.LANCZOS)\nelse:\n im=im.resize((1600,900),Image.LANCZOS)\n if sys.argv[3]:im=im.crop((80,0,1520,900)).resize((1200,750),Image.LANCZOS)\nq=int(sys.argv[2])\nwhile True:\n b=io.BytesIO();im.save(b,"WEBP",quality=q,method=6)\n if b.tell()<118000 or q<=40:break\n q-=4\nopen(sys.argv[1],"wb").write(b.getvalue())', target, String(quality), fit], { input: png });
}

const art = slug => pathToFileURL(resolve(repo, 'scripts/covers/art', `${slug}.webp`)).href;
const url = pathToFileURL(resolve(repo, 'scripts/covers', `${name}.html`)).href;
// 3D worlds: illustrated key art from an image model (Canva AI 2026-11-02; ChatGPT 16:10 art since 2026-11-24), never game screenshots or hand-drawn SVG.
const WORLDS = [
  ['mas-alla', 'public/mas-alla/portada.webp'],
  ['vuelo-cancelado', 'public/vuelo-cancelado/portada.webp'],
  ['el-consorcio', 'public/el-consorcio/portada.webp'],
  ['la-boda', 'public/la-boda/portada.webp'],
  ['el-tren-de-las-2340', 'public/el-tren-de-las-2340/portada.webp'],
  ['el-mundo-en-blanco', 'public/el-mundo-en-blanco/portada.webp'],
  ['hr-crisis', 'public/hr-crisis/portada.webp'],
  ['la-casa-del-reality', 'public/la-casa-del-reality/portada.webp'],
  ['ultimo-crucero', 'public/ultimo-crucero/portada.webp'],
  ['objetos-perdidos', 'public/objetos-perdidos/portada.webp'],
  ['lluvia-de-estrellas', 'public/lluvia-de-estrellas/portada.webp'],
  ['estudio-de-tatuajes', 'public/estudio-de-tatuajes/portada.webp'],
  ['la-vendimia', 'public/la-vendimia/portada.webp'],
  ['nochevieja-cuenta-atras-2027', 'public/nochevieja-cuenta-atras-2027/portada.webp'],
  ['gimnasio-la-estacion', 'public/gimnasio-la-estacion/portada.webp'],
  ['noche-abierta', 'public/noche-abierta/portada.webp', ''], // 16:9 kept (tests/noche-abierta)
  ['hospital-san-casi-vivo', 'public/hospital-san-casi-vivo/portada.webp'],
  ['madrid-infectada', 'public/madrid-infectada/portada.webp'],
  ['marketing-de-casinos', 'public/marketing-de-casinos/portada.webp'],
  ['reino', 'public/reino/portada.webp'],
  ['la-feria-de-villaluz', 'public/la-feria-de-villaluz/portada.webp'],
  ['navidad-calle-de-la-estrella', 'public/navidad-calle-de-la-estrella/portada.webp'],
  ['refugio-de-montana', 'public/refugio-de-montana/portada.webp'],
  ['noche-de-los-museos', 'public/noche-de-los-museos/portada.webp'],
  ['sabado-en-el-mercado', 'public/sabado-en-el-mercado/portada.webp'],
  ['primer-dia-de-rebajas', 'public/primer-dia-de-rebajas/portada.webp'],
];
if (name === 'mas-alla' || name === 'mundos') {
  for (const [art, path, fit = 'cover16x10'] of WORLDS) {
    if (name === 'mas-alla' ? art !== 'mas-alla' : only && art !== only) continue;
    const target = resolve(repo, path);
    await webp(await readFile(resolve(repo, 'scripts/covers/art', `${art}.webp`)), target, fit ? 80 : 70, fit);
    console.log(target);
  }
} else {
  const { CLASSICS } = await import(pathToFileURL(resolve(repo, 'scripts/covers/clasicas.mjs')).href);
  const out = resolve(repo, 'public/conversation-classics');
  await mkdir(out, { recursive: true });
  for (const cover of CLASSICS) {
    if (only && cover.slug !== only) continue;
    const fresh = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
    await fresh.addInitScript(k => { window.COVER = k; }, { ...cover, artUrl: art(cover.art) });
    await fresh.goto(cover.template ? pathToFileURL(resolve(repo, 'scripts/covers', `${cover.template}.html`)).href : url);
    await fresh.waitForFunction(() => document.title === 'ready');
    const png = await fresh.locator('#cover').screenshot();
    await fresh.close();
    await webp(png, resolve(out, `${cover.slug}.webp`));
    console.log(cover.slug);
  }
}
await browser.close();
