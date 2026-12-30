// Nochevieja: la cuenta atrás a 2027 (ID 289, /nochevieja-cuenta-atras-2027):
// the last night of 2026 in the invented city of Monteclaro, from 21:00 to
// the twelve chimes. Two floors in 3D: the Plaza del Reloj with its tower of
// 1866 (stopped at 20:47) and, 24 metres up, the roof party of the edificio
// Aurora, joined by the stairs. 18 circles, 17 people who all talk, a
// listening per circle, A0–C2. Every answer pins a paper on the wall of
// wishes, which Maite reads before the grapes; at C2 the tower itself tells
// the night. At midnight: twelve strokes, fireworks that draw «2027», a
// farewell to 2026 and a thank-you from SpanishCue.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { BRINDIS, CAST, GRACIAS, LEVEL_IDS, MURO, MURO_IDS, NIGHT, STORY, STORY_IDS, clockRuns, countdown, nightClock, nightPhase, sceneTime, wallLines } from '../app/nochevieja-cuenta-atras-2027/story.mjs';
import { LEVELS, LOADERS, loadLevel } from '../app/nochevieja-cuenta-atras-2027/levels.mjs';
import * as L from '../app/nochevieja-cuenta-atras-2027/layout.mjs';
import { FINAL, STORAGE_KEY, choose, closeScene, createState, doneFor, invitadoById, logFor, openScene, progress, restore, sceneView, serialise, setLevel, undo } from '../app/nochevieja-cuenta-atras-2027/engine.mjs';
import { INVITADOS } from '../app/nochevieja-cuenta-atras-2027/invitados.mjs';
import { GAMES, listeningFor } from '../app/escucha-3d/games.mjs';
import { c1c2Overlap, checkLevel, choiceBalance } from '../scripts/check-nochevieja-cuenta-atras-2027.mjs';
import { scanSource } from '../scripts/neutral-spanish.mjs';

const DIR = 'app/nochevieja-cuenta-atras-2027';
const listening = (level) => JSON.parse(readFileSync(`app/escucha-3d/content/nochevieja/${level.toLowerCase()}.json`, 'utf8'));
const words = (text) => (String(text).match(/[\p{L}\p{N}]+/gu) ?? []).length;
const CONTENT = Object.fromEntries(await Promise.all(LEVEL_IDS.map(async (level) => [level, await loadLevel(level)])));

// Flood fill on one floor from a start point, on a 25 cm grid, with the player's radius.
function reach(floor, start) {
  const R = 0.35, step = 0.25, b = L.boundsFor(floor);
  const people = [...L.CROWD, ...L.FILLERS].filter(c => c.floor === floor).map(c => ({ x0: c.x - 0.27, x1: c.x + 0.27, z0: c.z - 0.27, z1: c.z + 0.27 }));
  const all = [...L.solidsFor(floor), ...people];
  const free = (x, z) => x > b.minX + R && x < b.maxX - R && z > b.minZ + R && z < b.maxZ - R && !all.some(s => x > s.x0 - R && x < s.x1 + R && z > s.z0 - R && z < s.z1 + R);
  const key = (i, j) => `${i},${j}`;
  const first = [Math.round(start.x / step), Math.round(start.z / step)];
  assert.ok(free(first[0] * step, first[1] * step), `${floor}: the start (${start.x}, ${start.z}) is free ground`);
  const seen = new Set([key(...first)]); const queue = [first];
  while (queue.length) { const [i, j] = queue.pop(); for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = i + di, c = j + dj, k = key(a, c); if (seen.has(k) || !free(a * step, c * step)) continue; seen.add(k); queue.push([a, c]); } }
  return (x, z) => seen.has(key(Math.round(x / step), Math.round(z / step)));
}

test('two floors, 18 circles, every circle in a real place and reachable on foot (the stairs join the square and the roof)', () => {
  assert.equal(L.SCENES.length, 18);
  assert.deepEqual(L.SCENES.map(s => s.id), STORY_IDS);
  assert.deepEqual(L.FLOORS, ['calle', 'azotea']);
  const street = reach('calle', L.SPAWN);
  const up = L.LIFTS.find(l => l.floor === 'calle'), down = L.LIFTS.find(l => l.floor === 'azotea');
  assert.ok(up && down && up.to === 'azotea' && down.to === 'calle');
  assert.ok(street(up.x, up.z), 'the stairs up are reachable from the square');
  const roof = reach('azotea', up.arrive);
  assert.ok(roof(down.x, down.z), 'the stairs down are reachable on the roof');
  assert.ok(street(down.arrive.x, down.arrive.z), 'coming down you land in the square');
  for (const l of L.LIFTS) assert.ok(Math.hypot(l.arrive.x - L.LIFTS.find(o => o.floor === l.to).x, l.arrive.z - L.LIFTS.find(o => o.floor === l.to).z) > L.LIFT_RADIUS + 0.6, `${l.id}: you arrive outside the other circle`);
  for (const s of L.SCENES) {
    assert.ok(L.sectorAt(s.spot.x, s.spot.z, s.floor), `${s.id} stands in a sector`);
    assert.equal(L.spotAt(s.spot.x, s.spot.z, s.floor), s.id);
    assert.ok((s.floor === 'calle' ? street : roof)(s.spot.x, s.spot.z), `${s.id} reachable`);
    assert.equal(L.sceneFraming(s).floor, s.floor);
  }
  assert.equal(L.SCENES.filter(s => s.floor === 'calle').length, 6);
  for (const id of ['torre', 'fruteria', 'portal', 'ambulancia', 'olmo', 'escenario', 'dj', 'barra', 'regalos', 'macetas', 'muro', 'deposito', 'lavadora', 'mesa']) assert.ok(L.SECTORS.some(s => s.id === id), `Monteclaro has its ${id}`);
  // The roof is the top of the Aurora, 24 m up.
  const rb = L.boundsFor('azotea');
  assert.ok(rb.minX > L.AURORA.x0 && rb.maxX < L.AURORA.x1 && rb.minZ > L.AURORA.z0 && rb.maxZ < L.AURORA.z1);
  assert.equal(L.ROOF_Y, 24);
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
  const first = new Set(LEVEL_IDS.map(level => JSON.stringify(CONTENT[level].reloj.talk)));
  assert.equal(first.size, LEVEL_IDS.length, 'every level writes its own questions');
  for (const level of LEVEL_IDS) {
    const source = readFileSync(`${DIR}/levels/${level.toLowerCase()}.mjs`, 'utf8');
    assert.deepEqual(scanSource(source, level), [], `${level} is neutral Spanish with tú`);
    assert.doesNotMatch(source, /(?<!\p{L})(?:vosotros|vosotras|sabéis|decís|tenéis|queréis|habéis|estáis)(?!\p{L})/iu, `${level} has no vosotros`);
  }
  assert.deepEqual(scanSource(readFileSync(`${DIR}/story.mjs`, 'utf8'), 'story'), []);
  const game = readFileSync(`${DIR}/NocheviejaGame.tsx`, 'utf8');
  assert.doesNotMatch(game, /from ['"]\.\/levels\/[a-c][0-2]\.mjs['"]/, 'the game never imports a level statically');
  assert.match(readFileSync(`${DIR}/levels.mjs`, 'utf8'), /import\.meta\.env\?\.SSR \? \{\} :/, 'the server build gets no scenes');
  assert.deepEqual(c1c2Overlap(CONTENT.C1, CONTENT.C2), [], 'C2 asks its own questions, not C1 reworded');
  for (const s of Object.values(CONTENT.C2)) assert.ok(s.dialogue.some(d => d[0] === '*La Torre'), 'the tower tells C2');
});

test('everyone in Monteclaro who stops still has a conversation at three levels', () => {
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
  assert.deepEqual(GAMES.nochevieja.spots, STORY_IDS);
  assert.deepEqual(GAMES.nochevieja.levels, LEVEL_IDS);
  assert.equal(GAMES.nochevieja.ownListening, true);
  const titles = new Set();
  let items = 0;
  for (const level of LEVEL_IDS) {
    const file = listening(level);
    assert.equal(file.game, 'nochevieja'); assert.equal(file.level, level);
    assert.deepEqual(file.items.map(i => i.id), STORY_IDS, level);
    assert.deepEqual(choiceBalance(level, file), [], level);
    for (const item of file.items) {
      items++;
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
  assert.equal(items, 126);
  assert.equal(listeningFor(listening('B1').items, 'nowhere', [], true), null, 'no fallback to another circle');
});

test('audio: every listening has its generated clip once the audio is built', () => {
  const manifest = JSON.parse(readFileSync('app/escucha-3d/audio-manifest.json', 'utf8'));
  const built = Object.keys(manifest.clips).filter(k => k.startsWith('nochevieja/'));
  if (!built.length) return; // the GitHub Action has not produced them yet; tests/escucha-3d.test.mjs requires them
  assert.equal(built.length, 18 * LEVEL_IDS.length);
  const files = new Set(readdirSync('public/audio/escucha-3d'));
  for (const key of built) assert.ok(files.has(manifest.clips[key].src.split('/').pop()), `${key} file exists`);
});

test('the night: the clock runs from nine, the countdown never goes back and the tower stops at 20:47 until it is fixed', () => {
  const before = STORY_IDS.filter(id => id !== FINAL);
  assert.equal(nightClock([]), '21:00');
  assert.equal(nightClock([...before, FINAL]), '00:00');
  assert.deepEqual(countdown('21:00'), { h: 3, m: 0, over: false });
  assert.deepEqual(countdown('23:40'), { h: 0, m: 20, over: false });
  assert.equal(countdown('00:00').over, true);
  assert.equal(nightPhase([]), 0);
  assert.equal(nightPhase(before), 1);
  assert.equal(nightPhase([FINAL]), 2);
  let last = -1, lastClock = '';
  for (let i = 0; i <= before.length; i++) {
    const k = nightPhase(before.slice(0, i)); assert.ok(k >= last, 'the night never goes back'); last = k;
    const c = nightClock(before.slice(0, i)); assert.ok(c >= lastClock, 'the clock never goes back'); lastClock = c;
  }
  // Every circle happens at its own time, and the HUD shows it while the circle is open.
  for (const s of STORY) assert.equal(sceneTime(s.id), s.at);
  assert.equal(NIGHT.stopped, '20:47');
  assert.equal(clockRuns([]), false);
  assert.equal(clockRuns(['reloj']), true);
  assert.equal(STORY_IDS.at(-1), FINAL);
  assert.equal(FINAL, 'campanadas');
  const game = readFileSync(`${DIR}/NocheviejaGame.tsx`, 'utf8');
  assert.match(game, /nightClock/); assert.match(game, /countdown\(/); assert.match(game, /clockRuns/);
});

test('the wall of wishes: one paper per answer in every circle before the chimes, bilingual, pinned in the order played', () => {
  assert.deepEqual(MURO_IDS.slice().sort(), STORY_IDS.filter(id => id !== FINAL).sort());
  for (const id of MURO_IDS) {
    assert.equal(MURO[id].length, 3, id);
    for (const n of MURO[id]) assert.ok(n.es && n.en, `${id}: «${n.es}»`);
    assert.equal(new Set(MURO[id].map(n => n.es)).size, 3, `${id}: different papers`);
  }
  assert.deepEqual(wallLines(['uvas', 'reloj'], { reloj: 1, uvas: 0 }).map(n => n.id), ['uvas', 'reloj']);
  assert.deepEqual(wallLines(['reloj'], {}), [], 'no answer, no paper');
  assert.ok(BRINDIS.length >= 3 && BRINDIS.every(b => b.es && b.en));
  assert.match(GRACIAS.es, /SpanishCue/);
  assert.doesNotMatch(GRACIAS.es, /\d{2,}\s*(?:clases|alumnos|profes)/, 'no invented numbers');
});

test('engine: choose, paper on the wall, undo, saved picks and the wall read before the grapes', () => {
  const B1 = CONTENT.B1;
  let s = createState('B1');
  assert.equal(STORAGE_KEY, 'spanishcue:nochevieja-cuenta-atras-2027:v1');
  s = openScene(s, 'reloj');
  let v = sceneView(s, B1);
  assert.equal(v.options.length, 3); assert.equal(v.talk.length, 5); assert.equal(v.ended, false);
  assert.equal(v.floor, 'calle');
  s = choose(s, 2);
  v = sceneView(s, B1);
  assert.ok(v.ended && v.mood);
  assert.equal(v.note, MURO.reloj[2]);
  assert.deepEqual(doneFor(s), ['reloj']);
  s = undo(s); assert.equal(sceneView(s, B1).ended, false);
  s = closeScene(choose(s, 1));
  assert.equal(logFor(s)[0].line, MURO.reloj[1], 'the wall keeps the last answer');
  assert.equal(progress(s).done, 1); assert.equal(progress(s).total, 18);
  s = closeScene(choose(openScene(s, 'uvas'), 0));
  const wall = sceneView(choose(openScene(s, FINAL), 0), B1).log;
  assert.deepEqual(wall, [MURO.reloj[1], MURO.uvas[0]]);
  assert.equal(sceneView(openScene(s, 'lentejas'), B1).floor, 'azotea');
  const back = restore(serialise(s));
  assert.deepEqual(back.done.B1, ['reloj', 'uvas']); assert.equal(back.picks.B1.reloj, 1);
  s = setLevel(s, 'A0');
  assert.equal(typeof sceneView(openScene(s, 'reloj'), CONTENT.A0).title.en, 'string', 'A0 is bilingual');
  assert.deepEqual(doneFor(s), [], 'each level keeps its own night');
});

test('PRO by default: route, catalog, cover, preview, shared engine, realistic look and no browser speech', () => {
  const catalog = readFileSync('app/lesson-catalog.ts', 'utf8');
  assert.match(catalog, /\{id:289,news:\{addedAt:"2026-12-02",featured:true\},[^\n]*levels:\["A0","A1","A2","B1","B2","C1","C2"\],displayLevel:"A0–C2"[^\n]*path:"\/nochevieja-cuenta-atras-2027"/);
  assert.doesNotMatch(readFileSync('app/access-policy.ts', 'utf8'), /\b289\b|nochevieja/);
  assert.match(readFileSync('app/resource-seo.ts', 'utf8'), /\[289, "nochevieja"\]/);
  assert.match(readFileSync(`${DIR}/layout.tsx`, 'utf8'), /canonical:"https:\/\/spanishcue\.com\/nochevieja-cuenta-atras-2027"/);
  const cover = readFileSync('public/nochevieja-cuenta-atras-2027/portada.webp');
  assert.equal(cover.toString('ascii', 0, 4), 'RIFF');
  assert.equal(cover.toString('ascii', 8, 16), 'WEBPVP8 ');
  assert.deepEqual([cover.readUInt16LE(26) & 0x3fff, cover.readUInt16LE(28) & 0x3fff], [1200, 750]);
  assert.ok(cover.length < 120_000, 'cover under 120 KB');
  assert.ok(existsSync('scripts/covers/art/nochevieja-cuenta-atras-2027.webp'), 'illustrated key art');
  assert.match(readFileSync('scripts/covers/render.mjs', 'utf8'), /\['nochevieja-cuenta-atras-2027', 'public\/nochevieja-cuenta-atras-2027\/portada\.webp'\]/);
  assert.ok(existsSync('public/conversation-previews/289.mp4'));
  assert.ok(readFileSync('public/conversation-previews/289.mp4').length < 400_000);
  const game = readFileSync(`${DIR}/NocheviejaGame.tsx`, 'utf8');
  assert.match(game, /<ListeningCard game="nochevieja"/);
  assert.match(game, /MusicVolume/, 'the shared music volume slider');
  assert.match(game, /import\(['"]\.\/World3D['"]\)/);
  assert.doesNotMatch(game, /from ['"]three['"]/);
  const world = readFileSync(`${DIR}/World3D.tsx`, 'utf8');
  assert.match(world, /from '\.\.\/noche-abierta\/hero3d'/);
  assert.match(world, /from '\.\.\/noche-abierta\/world3d\.mjs'/);
  assert.match(world, /putMascot\(hero/, 'the SpanishCue mascot');
  assert.match(world, /createFramePacer/, 'frame pacer');
  assert.match(world, /worldPixelRatio/, 'pixel cap');
  assert.match(world, /createCharlas/, 'charlas circles');
  assert.match(world, /enableRealPeople\(real \|\| \(low && [^;]*, undefined, low\)/, 'realistic people on computers');
  assert.match(world, /loadEnvironment\(/, 'image-based light on computers');
  assert.match(world, /realParam !== '0'/, '?real=0 turns the realistic look off');
  assert.match(world, /!low && /, 'phones stay light');
  assert.match(world, /escapeSolids|pushOut/, 'the hero is pushed out of any solid it ends up inside');
  assert.match(world, /liftAt\(/, 'the stairs between the floors');
  for (const file of readdirSync(DIR).filter(f => /\.(tsx?|mjs)$/.test(f))) {
    const source = readFileSync(`${DIR}/${file}`, 'utf8');
    assert.doesNotMatch(source, /speechSynthesis|SpeechSynthesisUtterance/, `${file} uses no browser speech`);
    assert.doesNotMatch(source, /https?:\/\/(?!spanishcue\.com)/, `${file} loads nothing from the network`);
    if (/\.tsx?$/.test(file)) assert.doesNotMatch(source, /\b(?:coins?|ranking|leaderboard|score)\b/i, `${file} has no score HUD`);
  }
});

test('nobody inside anything: everyone seated sits on a bench, a chair or a crate, on their own floor', () => {
  assert.match(readFileSync(`${DIR}/nochevieja3d.ts`, 'utf8'), /person\.root\.userData\.person = true/, 'people are tagged for the per-vertex browser check');
  const seated = [...L.CROWD, ...L.FILLERS, ...L.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])].map(p => ({ ...p, floor: s.floor })))].filter(p => p.seat);
  assert.ok(seated.length >= 8);
  const SEATS = ['bench', 'chair', 'crate'];
  for (const p of seated) {
    const where = `(${p.x.toFixed(2)}, ${p.z.toFixed(2)}) on ${p.floor}`;
    const seat = L.FURNITURE.find(f => f.floor === p.floor && SEATS.includes(f.type) && Math.abs(p.x - f.x) <= (f.rot % 2 ? f.d : f.w) / 2 + 0.6 && Math.abs(p.z - f.z) <= (f.rot % 2 ? f.w : f.d) / 2 + 0.6);
    assert.ok(seat, `${where} sits on something`);
  }
});

test('midnight is real: the tower clock, the bell, the crowd, the fireworks that draw 2027 and the farewell', () => {
  const city = readFileSync(`${DIR}/nochevieja3d.ts`, 'utf8');
  assert.match(city, /setClock/, 'the four faces follow the night');
  assert.match(city, /bellPivot/, 'la Rosario swings');
  assert.match(city, /textPoints\('2027'/, 'fireworks draw 2027');
  assert.match(city, /setNight/, 'the square fills up');
  assert.match(city, /setWall/, 'the wishes hang on the washing line');
  const game = readFileSync(`${DIR}/NocheviejaGame.tsx`, 'utf8');
  assert.match(game, /BRINDIS/); assert.match(game, /GRACIAS/);
  assert.match(game, /Adiós, 2026/);
  assert.match(game, /nightPhase/);
});

test('unmount frees the GPU: texture slots, shadow map, composer passes, the PMREM target and the WebGL context', () => {
  const world = readFileSync(`${DIR}/World3D.tsx`, 'utf8');
  const cleanup = world.slice(world.indexOf('disposed = true;'));
  assert.match(cleanup, /isTexture[\s\S]*\.dispose\(\)/);
  assert.match(cleanup, /shadow\?\.dispose\(\)/);
  assert.match(cleanup, /composer\?\.passes[\s\S]*pass\.dispose\(\)/);
  assert.match(cleanup, /envTarget\.dispose\(\)/);
  assert.match(cleanup, /renderer\.forceContextLoss\(\)/);
  assert.match(cleanup, /enableRealPeople\(false\)/);
});

test('nochevieja-cuenta-atras-2027: a held Nitro button stops when a scene opens or the game pauses (NB5)', () => {
  // The touch controls unmount while a scene is open or the game is paused, so the
  // button's pointerup is lost; clear() must drop the Nitro flag itself.
  const src = readFileSync('app/nochevieja-cuenta-atras-2027/World3D.tsx', 'utf8');
  assert.match(src, /function clear\(\) \{[^}]*touchNitro\.on = false;[^}]*\}/, 'a held Nitro button must not keep sprinting after a scene or pause');
  // The finale also unmounts the touch controls, and closing it returns to free play.
  assert.match(src, /if \(props\.paused \|\| props\.sceneId \|\| props\.finale\) api\.current\?\.clear\(\); \}, \[props\.paused, props\.sceneId, props\.finale\]\)/);
  assert.match(src, /const onBlur = \(\) => clear\(\);/);
});
