// Nochebuena en la Calle de la Estrella (ID 288, /navidad-calle-de-la-estrella):
// the night of 24 December 2026, from six in the evening to just after
// midnight, on a magical street whose even (west) pavement lies under snow and
// whose odd (east) pavement is a summer night. Each of the sixteen houses
// celebrates like a different country. One street in 3D under a night sky that
// deepens circle by circle, 18 circles, 17 neighbours who all talk, a
// listening per circle, A0–C2. Every answer lights a bulb of the street's
// garland; at midnight the street toasts, fireworks burst over the summer side
// and the Star lights up. At C2 the Star itself tells the scenes. Nochevieja
// (31 December) belongs to the sibling class and is only foreshadowed here.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { LUCES, LUCES_IDS, CAST, LEVEL_IDS, NIGHT, STORY, STORY_IDS, WISHES, garland, nightClock, nightPhase } from '../app/navidad-calle-de-la-estrella/story.mjs';
import { LEVELS, LOADERS, loadLevel } from '../app/navidad-calle-de-la-estrella/levels.mjs';
import * as L from '../app/navidad-calle-de-la-estrella/layout.mjs';
import { FINAL, STORAGE_KEY, choose, closeScene, createState, doneFor, invitadoById, logFor, openScene, progress, restore, sceneView, serialise, setLevel, undo } from '../app/navidad-calle-de-la-estrella/engine.mjs';
import { INVITADOS } from '../app/navidad-calle-de-la-estrella/invitados.mjs';
import { GAMES, listeningFor } from '../app/escucha-3d/games.mjs';
import { c1c2Overlap, c1c2SceneOverlap, checkLevel, choiceBalance, ssrGuardProblems } from '../scripts/check-navidad-calle-de-la-estrella.mjs';
import { scanSource } from '../scripts/neutral-spanish.mjs';

const DIR = 'app/navidad-calle-de-la-estrella';
const listening = (level) => JSON.parse(readFileSync(`app/escucha-3d/content/navidad/${level.toLowerCase()}.json`, 'utf8'));
const words = (text) => (String(text).match(/[\p{L}\p{N}]+/gu) ?? []).length;
const CONTENT = Object.fromEntries(await Promise.all(LEVEL_IDS.map(async (level) => [level, await loadLevel(level)])));

test('one street, sixteen houses, snow on the even side and summer on the odd side, 18 circles reachable on foot', () => {
  assert.equal(L.SCENES.length, 18);
  assert.deepEqual(L.SCENES.map(s => s.id), STORY_IDS);
  assert.equal(L.HOUSES.length, 16);
  for (const h of L.HOUSES) {
    assert.equal(h.east, h.n % 2 === 1, `house ${h.n} is on the right pavement`);
    assert.equal(L.isWinter(h.x), !h.east, `house ${h.n}: even houses are in the snow`);
    assert.ok(L.COUNTRIES[h.n], `house ${h.n} celebrates like a country`);
  }
  assert.ok(new Set(Object.values(L.COUNTRIES)).size >= 12, 'many countries along the street');
  const R = 0.35, step = 0.25, b = L.BOUNDS;
  const people = [...L.CROWD, ...L.FILLERS].map(c => ({ x0: c.x - 0.27, x1: c.x + 0.27, z0: c.z - 0.27, z1: c.z + 0.27 }));
  const all = [...L.solidsFor(), ...people];
  const free = (x, z) => x > b.minX + R && x < b.maxX - R && z > b.minZ + R && z < b.maxZ - R && !all.some(s => x > s.x0 - R && x < s.x1 + R && z > s.z0 - R && z < s.z1 + R);
  assert.ok(free(L.SPAWN.x, L.SPAWN.z), 'the mascot starts in the open');
  const key = (i, j) => `${i},${j}`;
  const first = [Math.round(L.SPAWN.x / step), Math.round(L.SPAWN.z / step)];
  const seen = new Set([key(...first)]); const queue = [first];
  while (queue.length) { const [i, j] = queue.pop(); for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = i + di, c = j + dj, k = key(a, c); if (seen.has(k) || !free(a * step, c * step)) continue; seen.add(k); queue.push([a, c]); } }
  for (const s of L.SCENES) {
    assert.ok(L.sectorAt(s.spot.x, s.spot.z), `${s.id} stands in a sector`);
    assert.equal(L.spotAt(s.spot.x, s.spot.z), s.id);
    assert.ok(seen.has(key(Math.round(s.spot.x / step), Math.round(s.spot.z / step))), `${s.id} reachable from the entrance`);
  }
  for (const id of ['raya', 'mesa', 'atrio', 'fondo', 'plaza', 'entrada']) assert.ok(L.SECTORS.some(s => s.id === id), `the street has its ${id}`);
  for (const a of L.LANDMARKS) assert.ok(free(a.x, a.z), `landmark ${a.id} stands in the open`);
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
  assert.deepEqual(ssrGuardProblems(), [], 'the server build gets no scenes');
  for (const level of LEVEL_IDS) assert.deepEqual(checkLevel(level, CONTENT[level]), [], level);
  const first = new Set(LEVEL_IDS.map(level => JSON.stringify(CONTENT[level].estrella.talk)));
  assert.equal(first.size, LEVEL_IDS.length, 'every level writes its own questions');
  for (const level of LEVEL_IDS) {
    const source = readFileSync(`${DIR}/levels/${level.toLowerCase()}.mjs`, 'utf8');
    assert.deepEqual(scanSource(source, level), [], `${level} is neutral Spanish with tú`);
    assert.doesNotMatch(source, /(?<!\p{L})(?:vosotros|vosotras|sabéis|decís|tenéis|queréis|habéis|estáis)(?!\p{L})/iu, `${level} has no vosotros`);
  }
  assert.deepEqual(scanSource(readFileSync(`${DIR}/story.mjs`, 'utf8'), 'story'), []);
  const game = readFileSync(`${DIR}/NavidadGame.tsx`, 'utf8');
  assert.doesNotMatch(game, /from ['"]\.\/levels\/[a-c][0-2]\.mjs['"]/, 'the game never imports a level statically');
  assert.deepEqual(c1c2Overlap(CONTENT.C1, CONTENT.C2), [], 'C2 asks its own questions, not C1 reworded');
  assert.deepEqual(c1c2SceneOverlap(CONTENT.C1, CONTENT.C2), [], 'C2 scenes are written anew, not C1 reworded');
  for (const id of STORY_IDS) assert.ok(CONTENT.C2[id].dialogue.some(([who]) => who === '*La Estrella'), `C2 ${id}: the Star speaks`);
});

test('Nochebuena only: Nochevieja rituals are foreshadowed, never played', () => {
  for (const level of LEVEL_IDS) {
    const source = readFileSync(`${DIR}/levels/${level.toLowerCase()}.mjs`, 'utf8');
    assert.doesNotMatch(source, /doce uvas|las uvas de la suerte|cuenta atrás|campanadas/i, `${level} leaves the grapes and the countdown to Nochevieja`);
  }
  assert.ok(L.ANNOUNCEMENTS.some(a => /Nochevieja/.test(a)), 'one announcement points to the 31st');
  assert.equal(NIGHT.year, 2026); assert.equal(NIGHT.next, 2027);
  assert.deepEqual(WISHES.slice(0, 2), ['Gracias por este 2026', '¡Llega 2027!']);
  for (const w of WISHES) assert.doesNotMatch(w, /\+\s*\d|\d+\s*(?:profesores|estudiantes|alumnos|clases)/i, 'no invented SpanishCue numbers');
});

test('every neighbour who stops still has a conversation at three levels', () => {
  assert.equal(L.CROWD.length, 17);
  assert.deepEqual(Object.keys(INVITADOS).sort(), L.CROWD.map((_, i) => String(i)).sort());
  assert.equal(new Set(Object.values(INVITADOS).map(p => p.name)).size, L.CROWD.length, 'everyone has their own name');
  for (const [key, p] of Object.entries(INVITADOS)) {
    assert.ok(p.who.es && p.who.en && p.basic.es && p.basic.en, `${key} basic is bilingual`);
    assert.ok(words(p.basic.es) <= 45 && words(p.mid) >= 40 && words(p.high) >= 60, `${key} lengths`);
    for (const ask of [p.basicAsk.es, p.midAsk, p.highAsk]) assert.match(ask, /\?\s*$/);
    assert.equal(invitadoById(key), p);
  }
  assert.deepEqual(scanSource(readFileSync(`${DIR}/invitados.mjs`, 'utf8'), 'invitados'), []);
});

test('listening: 18 own listenings × 7 levels with cast voices, A0 bilingual, balanced choices', () => {
  assert.deepEqual(GAMES.navidad.spots, STORY_IDS);
  assert.deepEqual(GAMES.navidad.levels, LEVEL_IDS);
  assert.equal(GAMES.navidad.ownListening, true);
  const titles = new Set();
  let count = 0;
  for (const level of LEVEL_IDS) {
    const file = listening(level);
    assert.equal(file.game, 'navidad'); assert.equal(file.level, level);
    assert.deepEqual(file.items.map(i => i.id), STORY_IDS, level);
    assert.deepEqual(choiceBalance(level, file), [], level);
    for (const item of file.items) {
      count++;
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
  assert.equal(count, 126);
  assert.equal(listeningFor(listening('B1').items, 'nowhere', [], true), null, 'no fallback to another circle');
});

test('audio: every listening has its generated clip once the audio is built', () => {
  const manifest = JSON.parse(readFileSync('app/escucha-3d/audio-manifest.json', 'utf8'));
  const built = Object.keys(manifest.clips).filter(k => k.startsWith('navidad/'));
  if (!built.length) return; // the GitHub Action has not produced them yet; tests/escucha-3d.test.mjs requires them
  assert.equal(built.length, 18 * LEVEL_IDS.length);
  const files = new Set(readdirSync('public/audio/escucha-3d'));
  for (const key of built) assert.ok(files.has(manifest.clips[key].src.split('/').pop()), `${key} file exists`);
});

test('the night: the clock runs from six in the evening, deepens circle by circle and strikes midnight at the Star', () => {
  const before = STORY_IDS.filter(id => id !== FINAL);
  assert.equal(nightClock([]), '18:00');
  assert.equal(nightClock([...before, FINAL]), '00:00');
  assert.equal(NIGHT.midnight, '00:00');
  assert.equal(nightPhase([]), 0);
  assert.equal(nightPhase(before), 1);
  assert.equal(nightPhase([FINAL]), 2);
  let last = -1;
  for (let i = 0; i <= before.length; i++) { const k = nightPhase(before.slice(0, i)); assert.ok(k >= last, 'the night never goes back'); last = k; }
  assert.equal(STORY_IDS.at(-1), FINAL, 'midnight under the Star closes the night');
  assert.equal(FINAL, 'medianoche');
});

test('the garland: one bulb per answer in every circle before midnight, bilingual, lit in the order played', () => {
  assert.deepEqual(LUCES_IDS.slice().sort(), STORY_IDS.filter(id => id !== FINAL).sort());
  for (const id of LUCES_IDS) {
    assert.ok(LUCES[id].length >= 3, id);
    for (const n of LUCES[id]) assert.ok(n.es && n.en, `${id}: «${n.es}»`);
    assert.equal(new Set(LUCES[id].map(n => n.es)).size, LUCES[id].length, `${id}: different lines`);
  }
  assert.deepEqual(garland(['turron', 'estrella'], { estrella: 1, turron: 0 }).map(n => n.id), ['turron', 'estrella']);
  assert.deepEqual(garland(['estrella'], {}), [], 'no answer, no bulb');
});

test('engine: choose, bulb, undo, saved picks and the garland read under the Star', () => {
  const B1 = CONTENT.B1;
  let s = createState('B1');
  assert.equal(STORAGE_KEY, 'spanishcue:navidad-calle-de-la-estrella:v1');
  s = openScene(s, 'estrella');
  let v = sceneView(s, B1);
  assert.equal(v.options.length, 3); assert.equal(v.talk.length, 5); assert.equal(v.ended, false);
  s = choose(s, 2);
  v = sceneView(s, B1);
  assert.ok(v.ended && v.mood);
  assert.equal(v.note, LUCES.estrella[2]);
  assert.deepEqual(doneFor(s), ['estrella']);
  s = undo(s); assert.equal(sceneView(s, B1).ended, false);
  s = closeScene(choose(s, 1));
  assert.equal(logFor(s)[0].line, LUCES.estrella[1], 'the garland keeps the last answer');
  assert.equal(progress(s).done, 1); assert.equal(progress(s).total, 18);
  s = closeScene(choose(openScene(s, 'turron'), 0));
  const page = sceneView(choose(openScene(s, FINAL), 0), B1).log;
  assert.deepEqual(page, [LUCES.estrella[1], LUCES.turron[0]]);
  const back = restore(serialise(s));
  assert.deepEqual(back.done.B1, ['estrella', 'turron']); assert.equal(back.picks.B1.estrella, 1);
  s = setLevel(s, 'A0');
  assert.equal(typeof sceneView(openScene(s, 'estrella'), CONTENT.A0).title.en, 'string', 'A0 is bilingual');
  assert.deepEqual(doneFor(s), [], 'each level keeps its own night');
});

test('PRO by default: route, catalog, cover, preview, shared engine, realistic look and no browser speech', () => {
  const catalog = readFileSync('app/lesson-catalog.ts', 'utf8');
  assert.match(catalog, /\{id:288,[^\n]*levels:\["A0","A1","A2","B1","B2","C1","C2"\],displayLevel:"A0–C2"[^\n]*path:"\/navidad-calle-de-la-estrella"/);
  assert.doesNotMatch(readFileSync('app/access-policy.ts', 'utf8'), /\b288\b|navidad-calle-de-la-estrella/);
  assert.match(readFileSync('app/resource-seo.ts', 'utf8'), /\[288, "navidad"\]/);
  assert.match(readFileSync(`${DIR}/layout.tsx`, 'utf8'), /canonical:"https:\/\/spanishcue\.com\/navidad-calle-de-la-estrella"/);
  const cover = readFileSync('public/navidad-calle-de-la-estrella/portada.webp');
  assert.equal(cover.toString('ascii', 0, 4), 'RIFF');
  assert.equal(cover.toString('ascii', 8, 12), 'WEBP');
  assert.ok(cover.length < 120_000, 'cover under 120 KB');
  assert.ok(existsSync('scripts/covers/art/navidad-calle-de-la-estrella.webp'), 'the illustrated key art');
  assert.match(readFileSync('scripts/covers/render.mjs', 'utf8'), /navidad-calle-de-la-estrella/);
  assert.ok(existsSync('public/conversation-previews/288.mp4'));
  assert.ok(readFileSync('public/conversation-previews/288.mp4').length < 400_000);
  const game = readFileSync(`${DIR}/NavidadGame.tsx`, 'utf8');
  assert.match(game, /<ListeningCard game="navidad"/);
  assert.match(game, /MusicVolume/, 'the shared music volume slider');
  assert.match(game, /import\(['"]\.\/World3D['"]\)/);
  assert.doesNotMatch(game, /from ['"]three['"]/);
  const world = readFileSync(`${DIR}/World3D.tsx`, 'utf8');
  assert.match(world, /from '\.\.\/noche-abierta\/hero3d'/);
  assert.match(world, /from '\.\.\/noche-abierta\/world3d\.mjs'/);
  assert.match(world, /createFramePacer/, 'the frame pacer');
  assert.match(world, /worldPixelRatio|ratioCap/, 'the pixel cap');
  assert.match(world, /createCharlas\(/, 'everyone without a scene talks (charlas-3d)');
  assert.match(world, /enableRealPeople\(real \|\| \(low && [^;]*, undefined, low\)/, 'realistic people on computers');
  assert.match(world, /loadEnvironment\(/, 'image-based light on computers');
  assert.match(world, /realParam !== '0'/, '?real=0 turns the realistic look off');
  assert.match(world, /!low && /, 'phones stay light');
  assert.match(world, /escapeSolids|pushOut/, 'the hero is pushed out of any solid it ends up inside');
  for (const file of readdirSync(DIR).filter(f => /\.(tsx?|mjs)$/.test(f))) {
    const source = readFileSync(`${DIR}/${file}`, 'utf8');
    assert.doesNotMatch(source, /speechSynthesis|SpeechSynthesisUtterance/, `${file} uses no browser speech`);
    assert.doesNotMatch(source, /https?:\/\/(?!spanishcue\.com)/, `${file} loads nothing from the network`);
    assert.doesNotMatch(source, /vendimia|Vendimia|bodega/i, `${file} carries nothing over from la vendimia`);
    if (/\.tsx?$/.test(file)) assert.doesNotMatch(source, /\b(?:coins?|ranking|leaderboard|score)\b/i, `${file} has no score HUD`);
  }
});

test('nobody inside anything: everyone seated sits on a bench, a chair or the porch steps', () => {
  assert.match(readFileSync(`${DIR}/navidad3d.ts`, 'utf8'), /person\.root\.userData\.person = true/, 'people are tagged for the per-vertex browser check');
  const seated = [...L.CROWD, ...L.FILLERS, ...L.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])])].filter(p => p.seat);
  assert.ok(seated.length >= 6);
  const SEATS = ['bench', 'chair', 'steps'];
  for (const p of seated) {
    const where = `(${p.x.toFixed(2)}, ${p.z.toFixed(2)})`;
    const seat = L.FURNITURE.filter(f => SEATS.includes(f.type)).map(f => L.footprint(f)).find(b => p.x >= b.x0 - 0.6 && p.x <= b.x1 + 0.6 && p.z >= b.z0 - 0.6 && p.z <= b.z1 + 0.6);
    assert.ok(seat, `${where} sits on something`);
  }
  const solids = L.solidsFor().filter(s => !s.person && !SEATS.includes(s.prop));
  for (const p of [...L.CROWD, ...L.FILLERS, ...L.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])])]) {
    for (const s of solids) assert.ok(!(p.x + 0.25 > s.x0 && p.x - 0.25 < s.x1 && p.z + 0.25 > s.z0 && p.z - 0.25 < s.z1), `(${p.x}, ${p.z}) is not inside ${s.prop ?? 'a wall'}`);
  }
});

test('the night sky is real: snow on one side, fireflies on the other, fireworks and the Star at midnight', () => {
  const street = readFileSync(`${DIR}/navidad3d.ts`, 'utf8');
  assert.match(street, /Points/, 'snowflakes, fireflies and sparks');
  assert.match(street, /setSky/, 'the sky follows the night');
  assert.match(street, /onBoom/, 'fireworks with their boom');
  assert.match(street, /starLight|STAR/, 'the Star over the plaza');
  assert.match(street, /WISHES/, 'the wishes wall on the plaza screen');
  const game = readFileSync(`${DIR}/NavidadGame.tsx`, 'utf8');
  assert.match(game, /nightPhase/);
  assert.match(game, /nightClock/);
  assert.match(game, /onBoom/);
});

test('unmount frees the GPU: texture slots, shadow map, bloom targets, the PMREM target and the WebGL context', () => {
  const world = readFileSync(`${DIR}/World3D.tsx`, 'utf8');
  const cleanup = world.slice(world.indexOf('disposed = true;'));
  assert.match(cleanup, /isTexture[\s\S]*\.dispose\(\)/);
  assert.match(cleanup, /shadow\?\.dispose\(\)/);
  assert.match(cleanup, /composer\?\.passes[\s\S]*pass\.dispose\(\)/);
  assert.match(cleanup, /envTarget\.dispose\(\)/);
  assert.match(cleanup, /renderer\.forceContextLoss\(\)/);
  assert.match(cleanup, /enableRealPeople\(false\)/);
});

test('navidad-calle-de-la-estrella: a held Nitro button stops when a scene opens or the game pauses (NB5)', () => {
  // The touch controls unmount while a scene is open or the game is paused, so the
  // button's pointerup is lost; clear() must drop the Nitro flag itself.
  const src = readFileSync('app/navidad-calle-de-la-estrella/World3D.tsx', 'utf8');
  assert.match(src, /function clear\(\) \{[^}]*touchNitro\.on = false;[^}]*\}/, 'a held Nitro button must not keep sprinting after a scene or pause');
  assert.match(src, /if \(props\.paused \|\| props\.sceneId\) api\.current\?\.clear\(\)/);
  assert.match(src, /const onBlur = \(\) => clear\(\);/);
});
