// Primer día de rebajas (ID 616, /primer-dia-de-rebajas): the morning of 7
// January, the day after Reyes and the first day of the sales, in Almacenes
// Ferrer, a department store of 1924 in Valdeluz, an (invented) city on the
// río Albar. Five floors in 3D around an atrium under a stained-glass dome
// (the ground floor with shoes, bags, perfume and the piano, women's and men's
// fashion with the fitting rooms, home and furniture with electronics, toys
// with the stockroom and the staff canteen, and the Café Mirador on the roof),
// brass escalators of 1958, a panoramic lift and the street outside where
// three hundred people queue before ten. 18 circles, 17 people who all talk, a
// listening per circle, A0–C2. Every answer writes a line in the incident
// book of the customer-service desk, which Begoña reads under the dome at two;
// at C2 the store itself tells the scenes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { LIBRO, LIBRO_IDS, CAST, FLOOR_IDS, LEVEL_IDS, DAY, STORY, STORY_IDS, bookLines, dayClock, dayPhase, doorsOpen, crowdLevel } from '../app/primer-dia-de-rebajas/story.mjs';
import { LEVELS, LOADERS, loadLevel } from '../app/primer-dia-de-rebajas/levels.mjs';
import * as L from '../app/primer-dia-de-rebajas/layout.mjs';
import { FINAL, STORAGE_KEY, choose, closeScene, createState, doneFor, invitadoById, logFor, openScene, progress, restore, sceneView, serialise, setLevel, undo } from '../app/primer-dia-de-rebajas/engine.mjs';
import { INVITADOS } from '../app/primer-dia-de-rebajas/invitados.mjs';
import { GAMES, listeningFor } from '../app/escucha-3d/games.mjs';
import { c1c2Overlap, c1c2SceneOverlap, checkLevel, choiceBalance } from '../scripts/check-primer-dia-de-rebajas.mjs';
import { scanSource } from '../scripts/neutral-spanish.mjs';

const listening = (level) => JSON.parse(readFileSync(`app/escucha-3d/content/rebajas/${level.toLowerCase()}.json`, 'utf8'));
const words = (text) => (String(text).match(/[\p{L}\p{N}]+/gu) ?? []).length;
const CONTENT = Object.fromEntries(await Promise.all(LEVEL_IDS.map(async (level) => [level, await loadLevel(level)])));

test('one store, five floors, 18 circles, every circle in a real place and reachable on foot or by escalator from the street', () => {
  assert.equal(L.SCENES.length, 18);
  assert.deepEqual(L.SCENES.map(s => s.id), STORY_IDS);
  assert.deepEqual(L.FLOORS.map(f => f.id ?? f), FLOOR_IDS);
  const R = 0.35, step = 0.25;
  const key = (f, i, j) => `${f},${i},${j}`;
  const people = (floor) => [...L.CROWD, ...L.FILLERS].filter(c => (c.floor ?? 'baja') === floor).map(c => ({ x0: c.x - 0.27, x1: c.x + 0.27, z0: c.z - 0.27, z1: c.z + 0.27 }));
  const solids = Object.fromEntries(FLOOR_IDS.map(f => [f, [...L.solidsFor(f), ...people(f)]]));
  const free = (f, x, z) => { const b = L.boundsFor(f); return x > b.minX + R && x < b.maxX - R && z > b.minZ + R && z < b.maxZ - R && !solids[f].some(s => x > s.x0 - R && x < s.x1 + R && z > s.z0 - R && z < s.z1 + R); };
  const first = ['baja', Math.round(L.SPAWN.x / step), Math.round(L.SPAWN.z / step)];
  const seen = new Set([key(...first)]); const queue = [first];
  while (queue.length) {
    const [f, i, j] = queue.pop();
    const lift = L.liftAt(i * step, j * step, f);
    if (lift) { const to = [lift.to, Math.round(lift.arrive.x / step), Math.round(lift.arrive.z / step)]; if (!seen.has(key(...to))) { seen.add(key(...to)); queue.push(to); } }
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = i + di, c = j + dj, k = key(f, a, c); if (seen.has(k) || !free(f, a * step, c * step)) continue; seen.add(k); queue.push([f, a, c]); }
  }
  for (const s of L.SCENES) {
    assert.ok(L.sectorAt(s.spot.x, s.spot.z, s.floor), `${s.id} stands in a sector`);
    assert.equal(L.spotAt(s.spot.x, s.spot.z, s.floor), s.id);
    assert.ok(seen.has(key(s.floor, Math.round(s.spot.x / step), Math.round(s.spot.z / step))), `${s.id} reachable from the street`);
  }
  for (const f of FLOOR_IDS) assert.ok([...seen].some(k => k.startsWith(`${f},`)), `the ${f} floor is reachable`);
  for (const type of ['escalator', 'rack', 'counter', 'cabin', 'sofa', 'piano', 'toyshelf', 'cafetable', 'shoewall']) assert.ok(L.FURNITURE.some(f => f.type === type), `the store has its ${type}`);
  assert.ok(L.FURNITURE.filter(f => f.type === 'rack').length >= 12, 'clothes racks on the fashion floor');
});

test('the cast: one distinct regional neural voice each, at least twelve countries', () => {
  const voices = Object.values(CAST).map(c => c.voice);
  assert.equal(new Set(voices).size, voices.length);
  assert.ok(new Set(Object.values(CAST).map(c => c.country)).size >= 12);
  for (const s of STORY) for (const id of s.cast) assert.ok(CAST[id], `${s.id}: ${id} is cast`);
});

test('conversation: 18 scenes × 7 levels pass the checker, loaded one chunk per level', () => {
  assert.deepEqual(LEVELS.map(l => l.id), LEVEL_IDS);
  assert.deepEqual(Object.keys(LOADERS), LEVEL_IDS);
  for (const level of LEVEL_IDS) assert.deepEqual(checkLevel(level, CONTENT[level]), [], level);
  const first = new Set(LEVEL_IDS.map(level => JSON.stringify(CONTENT[level].cierre.talk)));
  assert.equal(first.size, LEVEL_IDS.length, 'every level writes its own questions');
  for (const level of LEVEL_IDS) {
    const source = readFileSync(`app/primer-dia-de-rebajas/levels/${level.toLowerCase()}.mjs`, 'utf8');
    assert.deepEqual(scanSource(source, level), [], `${level} is neutral Spanish with tú`);
    assert.doesNotMatch(source, /(?<!\p{L})(?:vosotros|vosotras|sabéis|decís|tenéis|queréis|habéis|estáis)(?!\p{L})/iu, `${level} has no vosotros`);
  }
  assert.deepEqual(scanSource(readFileSync('app/primer-dia-de-rebajas/story.mjs', 'utf8'), 'story'), []);
  const game = readFileSync('app/primer-dia-de-rebajas/RebajasGame.tsx', 'utf8');
  assert.doesNotMatch(game, /from ['"]\.\/levels\/[a-c][0-2]\.mjs['"]/, 'the game never imports a level statically');
  assert.match(readFileSync('app/primer-dia-de-rebajas/levels.mjs', 'utf8'), /import\.meta\.env\?\.SSR \? \{\} :/, 'the server build gets no scenes');
  assert.deepEqual(c1c2Overlap(CONTENT.C1, CONTENT.C2), [], 'C2 asks its own questions, not C1 reworded');
  assert.deepEqual(c1c2SceneOverlap(CONTENT.C1, CONTENT.C2), [], 'C2 tells every scene in its own voice');
  for (const id of STORY_IDS) assert.ok(CONTENT.C2[id].dialogue.some(d => d[0] === '*Almacenes Ferrer'), `C2 ${id}: the store speaks`);
});

test('everyone in the store who stops still has a conversation at three levels', () => {
  assert.equal(L.CROWD.length, 17);
  assert.deepEqual(Object.keys(INVITADOS).sort(), L.CROWD.map((_, i) => String(i)).sort());
  assert.equal(new Set(Object.values(INVITADOS).map(p => p.name)).size, L.CROWD.length, 'everyone has their own name');
  for (const [key, p] of Object.entries(INVITADOS)) {
    assert.ok(p.who.es && p.who.en && p.basic.es && p.basic.en, `${key} basic is bilingual`);
    assert.ok(words(p.basic.es) <= 45 && words(p.mid) >= 40 && words(p.high) >= 60, `${key} lengths`);
    for (const ask of [p.basicAsk.es, p.midAsk, p.highAsk]) assert.match(ask, /\?\s*$/);
    assert.equal(invitadoById(key), p);
  }
  assert.deepEqual(scanSource(readFileSync('app/primer-dia-de-rebajas/invitados.mjs', 'utf8'), 'invitados'), []);
});

test('listening: 18 own listenings × 7 levels with cast voices, A0 bilingual, balanced choices', () => {
  assert.deepEqual(GAMES.rebajas.spots, STORY_IDS);
  assert.deepEqual(GAMES.rebajas.levels, LEVEL_IDS);
  assert.equal(GAMES.rebajas.ownListening, true);
  const titles = new Set();
  for (const level of LEVEL_IDS) {
    const file = listening(level);
    assert.equal(file.game, 'rebajas'); assert.equal(file.level, level);
    assert.deepEqual(file.items.map(i => i.id), STORY_IDS, level);
    assert.deepEqual(choiceBalance(level, file), [], level);
    for (const item of file.items) {
      assert.ok(!titles.has(item.title), `${level} ${item.id}: title «${item.title}» is unique`); titles.add(item.title);
      for (const sp of item.speakers) {
        const id = Object.keys(CAST).find(k => CAST[k].name === sp.name);
        assert.ok(id, `${level} ${item.id} speaker ${sp.name} is cast`);
        assert.equal(sp.voice, CAST[id].voice, `${level} ${item.id} ${sp.name} voice`);
      }
      assert.equal(listeningFor(file.items, item.id, [], true).id, item.id);
      if (level === 'A0') assert.ok(item.contextEn && item.lines.every(line => line.en), `A0 ${item.id} is bilingual`);
    }
  }
  assert.equal(listeningFor(listening('B1').items, 'nowhere', [], true), null, 'no fallback to another circle');
});

test('audio: every listening has its generated clip once the audio is built', () => {
  const manifest = JSON.parse(readFileSync('app/escucha-3d/audio-manifest.json', 'utf8'));
  const built = Object.keys(manifest.clips).filter(k => k.startsWith('rebajas/'));
  if (!built.length) return; // the GitHub Action has not produced them yet; tests/escucha-3d.test.mjs requires them
  assert.equal(built.length, 18 * LEVEL_IDS.length);
  const files = new Set(readdirSync('public/audio/escucha-3d'));
  for (const key of built) assert.ok(files.has(manifest.clips[key].src.split('/').pop()), `${key} file exists`);
});

test('the morning: the clock runs from half past nine, the doors open at ten and the afternoon shift arrives at two', () => {
  const before = STORY_IDS.filter(id => id !== FINAL);
  assert.equal(dayClock([]), '09:30');
  assert.equal(dayClock(['sofa']), '12:15');
  assert.equal(dayClock(['zapatos', 'apertura']), '10:30', 'the clock shows the latest circle played');
  assert.equal(dayClock([...before, FINAL]), DAY.close);
  assert.equal(DAY.close, '14:00');
  assert.equal(DAY.open, '10:00');
  assert.equal(dayPhase([]), 0);
  assert.equal(dayPhase(before), 1);
  assert.equal(dayPhase([FINAL]), 2);
  let last = -1;
  for (let i = 0; i <= before.length; i++) { const k = dayPhase(before.slice(0, i)); assert.ok(k >= last, 'the morning never goes back'); last = k; }
  assert.equal(doorsOpen([]), false, 'the doors are shut at half past nine');
  assert.equal(doorsOpen(['cola']), false, 'still the queue at a quarter to ten');
  assert.equal(doorsOpen(['puertas']), true, 'open at ten');
  assert.ok(crowdLevel([]) < 0.5, 'only the staff inside before ten');
  assert.equal(crowdLevel(['puertas']), 1, 'full from ten');
  assert.equal(STORY_IDS.at(-1), FINAL, 'the change of shift closes the morning');
  assert.equal(FINAL, 'cierre');
  assert.equal(DAY.built, 1924);
  assert.equal(DAY.date, '7 de enero');
});

test('the incident book: one line per answer in every circle before closing, bilingual, written in the order played', () => {
  assert.deepEqual(LIBRO_IDS.slice().sort(), STORY_IDS.filter(id => id !== FINAL).sort());
  for (const id of LIBRO_IDS) {
    assert.ok(LIBRO[id].length >= 3, id);
    for (const n of LIBRO[id]) assert.ok(n.es && n.en, `${id}: «${n.es}»`);
    assert.equal(new Set(LIBRO[id].map(n => n.es)).size, LIBRO[id].length, `${id}: different lines`);
  }
  assert.deepEqual(bookLines(['zapatos', 'apertura'], { apertura: 1, zapatos: 0 }).map(n => n.id), ['zapatos', 'apertura']);
  assert.deepEqual(bookLines(['apertura'], {}), [], 'no answer, no line');
});

test('engine: choose, notebook line, undo, saved picks and the page read back at closing', () => {
  const B1 = CONTENT.B1;
  let s = createState('B1');
  assert.equal(STORAGE_KEY, 'spanishcue:primer-dia-de-rebajas:v1');
  s = openScene(s, 'apertura');
  let v = sceneView(s, B1);
  assert.equal(v.options.length, 3); assert.equal(v.talk.length, 5); assert.equal(v.ended, false);
  s = choose(s, 2);
  v = sceneView(s, B1);
  assert.ok(v.ended && v.mood);
  assert.equal(v.note, LIBRO.apertura[2]);
  assert.deepEqual(doneFor(s), ['apertura']);
  s = undo(s); assert.equal(sceneView(s, B1).ended, false);
  s = closeScene(choose(s, 1));
  assert.equal(logFor(s)[0].line, LIBRO.apertura[1], 'the notebook keeps the last answer');
  assert.equal(progress(s).done, 1); assert.equal(progress(s).total, 18);
  s = closeScene(choose(openScene(s, 'zapatos'), 0));
  const page = sceneView(choose(openScene(s, FINAL), 0), B1).log;
  assert.deepEqual(page, [LIBRO.apertura[1], LIBRO.zapatos[0]]);
  const back = restore(serialise(s));
  assert.deepEqual(back.done.B1, ['apertura', 'zapatos']); assert.equal(back.picks.B1.apertura, 1);
  s = setLevel(s, 'A0');
  assert.equal(typeof sceneView(openScene(s, 'apertura'), CONTENT.A0).title.en, 'string', 'A0 is bilingual');
  assert.deepEqual(doneFor(s), [], 'each level keeps its own morning');
});

test('PRO by default: route, catalog, cover wiring, preview, shared engine, realistic look and no browser speech', () => {
  const catalog = readFileSync('app/lesson-catalog.ts', 'utf8');
  assert.match(catalog, /\{id:616,[^\n]*levels:\["A0","A1","A2","B1","B2","C1","C2"\],displayLevel:"A0–C2"[^\n]*path:"\/primer-dia-de-rebajas"/);
  assert.doesNotMatch(readFileSync('app/access-policy.ts', 'utf8'), /\b616\b|primer-dia-de-rebajas/);
  assert.match(readFileSync('app/resource-seo.ts', 'utf8'), /\[616, "rebajas"\]/);
  assert.match(readFileSync('app/primer-dia-de-rebajas/layout.tsx', 'utf8'), /canonical:"https:\/\/spanishcue\.com\/primer-dia-de-rebajas"/);
  assert.match(catalog, /image:"\/primer-dia-de-rebajas\/portada\.webp"/);
  if (existsSync('public/primer-dia-de-rebajas/portada.webp')) {
    const cover = readFileSync('public/primer-dia-de-rebajas/portada.webp');
    assert.equal(cover.toString('ascii', 0, 4), 'RIFF');
    assert.ok(cover.length < 120_000, 'cover under 120 KB');
  }
  if (existsSync('scripts/covers/art/primer-dia-de-rebajas.webp')) assert.match(readFileSync('scripts/covers/render.mjs', 'utf8'), /\['primer-dia-de-rebajas', 'public\/primer-dia-de-rebajas\/portada\.webp'\]/);
  if (existsSync('public/conversation-previews/616.mp4')) assert.ok(readFileSync('public/conversation-previews/616.mp4').length < 400_000);
  const game = readFileSync('app/primer-dia-de-rebajas/RebajasGame.tsx', 'utf8');
  assert.match(game, /<ListeningCard game="rebajas"/);
  assert.match(game, /MusicVolume/, 'the shared music volume slider');
  assert.match(game, /<Portada3D /, 'the shared start screen');
  assert.match(game, /import\(['"]\.\/World3D['"]\)/);
  assert.doesNotMatch(game, /from ['"]three['"]/);
  const world = readFileSync('app/primer-dia-de-rebajas/World3D.tsx', 'utf8');
  assert.match(world, /from '\.\.\/noche-abierta\/hero3d'/);
  assert.match(world, /from '\.\.\/noche-abierta\/world3d\.mjs'/);
  assert.match(world, /enableRealPeople\(/, 'real bodies');
  assert.match(world, /putMascot\(hero, !low\)/, 'the SpanishCue mascot');
  assert.match(world, /loadEnvironment\(/, 'image-based light on computers');
  assert.match(world, /UnrealBloomPass\(.*, 0\.9[5-9]\)\);/, 'bloom only on the brightest lamps, no blown-out interiors');
  assert.match(world, /realParam !== '0'/, '?real=0 turns the realistic look off');
  assert.match(world, /world: 'rebajas'/, 'charla circles on every person and landmark');
  assert.match(world, /escapeSolids|pushOut/, 'the hero is pushed out of any solid it ends up inside');
  for (const file of readdirSync('app/primer-dia-de-rebajas').filter(f => /\.(tsx?|mjs)$/.test(f))) {
    const source = readFileSync(`app/primer-dia-de-rebajas/${file}`, 'utf8');
    assert.doesNotMatch(source, /speechSynthesis|SpeechSynthesisUtterance/, `${file} uses no browser speech`);
    assert.doesNotMatch(source, /https?:\/\/(?!spanishcue\.com)/, `${file} loads nothing from the network`);
    assert.doesNotMatch(source, /public\/mundo-real/, `${file} never imports the realistic assets into the Worker`);
    if (/\.tsx?$/.test(file)) assert.doesNotMatch(source, /\b(?:coins?|ranking|leaderboard|score)\b/i, `${file} has no score HUD`);
  }
});

test('the store is alive: the queue before ten, the sale banner, the clock over the doors, the dome and the floors on the map', () => {
  const store = readFileSync('app/primer-dia-de-rebajas/rebajas3d.ts', 'utf8');
  assert.match(store, /person\.root\.userData\.person = true/, 'people are tagged for the per-vertex browser check');
  for (const hook of ['setDoors', 'setSale', 'setClock', 'setDay']) assert.match(store, new RegExp(hook), hook);
  assert.match(store, /REBAJAS/, 'the sale banner');
  const game = readFileSync('app/primer-dia-de-rebajas/RebajasGame.tsx', 'utf8');
  for (const fn of ['dayPhase', 'dayClock', 'doorsOpen']) assert.match(game, new RegExp(fn));
  assert.match(game, /rb-floors/, 'floor buttons on the map');
});

test('unmount frees the GPU: texture slots, shadow map, bloom targets, the PMREM target and the WebGL context', () => {
  const world = readFileSync('app/primer-dia-de-rebajas/World3D.tsx', 'utf8');
  const cleanup = world.slice(world.indexOf('disposed = true;'));
  assert.match(cleanup, /isTexture[\s\S]*\.dispose\(\)/);
  assert.match(cleanup, /shadow\?\.dispose\(\)/);
  assert.match(cleanup, /composer\?\.passes[\s\S]*pass\.dispose\(\)/);
  assert.match(cleanup, /envTarget\.dispose\(\)/);
  assert.match(cleanup, /renderer\.forceContextLoss\(\)/);
  assert.match(cleanup, /enableRealPeople\(false\)/);
});
