// Gimnasio La Estación (ID 292, /gimnasio-la-estacion): the first Monday of
// 2027 in the old Estación del Norte of Monteclaro, an iron-and-glass railway
// hall of 1912 turned into a gym. Two floors in 3D: the hall (nave) with the
// track on the old platforms, the locomotive climbing wall and the rooms under
// the gallery, and the iron gallery (altillo) with the physio corner, the yoga
// studio and the cycling room, joined by the iron stairs. 18 circles, 17
// regulars who all talk, a listening per circle, A0–C2. Every answer flips a
// row of the split-flap departures board; at 20:30 Inés reads it under the
// big clock. Every scene carries «Corrige como entrenador».
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { ANIMOS, CAST, DAY, GRACIAS, LEVEL_IDS, REGULARS, STORY, STORY_IDS, TABLERO, TABLERO_IDS, boardLines, dayClock, dayPhase, sceneTime } from '../app/gimnasio-la-estacion/story.mjs';
import { LEVELS, LOADERS, loadLevel } from '../app/gimnasio-la-estacion/levels.mjs';
import * as L from '../app/gimnasio-la-estacion/layout.mjs';
import { scanSource } from '../scripts/neutral-spanish.mjs';

const DIR = 'app/gimnasio-la-estacion';
const levelFile = (level) => `${DIR}/levels/${level.toLowerCase()}.mjs`;
const PRESENT = LEVEL_IDS.filter(level => existsSync(levelFile(level)));
const CONTENT = Object.fromEntries(await Promise.all(PRESENT.map(async (level) => [level, await loadLevel(level)])));
const HAS_INVITADOS = existsSync(`${DIR}/invitados.mjs`);
const engine = HAS_INVITADOS ? await import('../app/gimnasio-la-estacion/engine.mjs') : null;
const listeningPath = (level) => `app/escucha-3d/content/gimnasio/${level.toLowerCase()}.json`;
const words = (text) => (String(text).match(/[\p{L}\p{N}]+/gu) ?? []).length;
const MY_FILES = ['layout.mjs', 'engine.mjs', 'gimnasio3d.ts', 'World3D.tsx', 'GimnasioGame.tsx', 'ClientOnlyGame.tsx', 'ambience.ts', 'page.tsx', 'layout.tsx'];

// Flood fill on one floor from a start point, on a 25 cm grid, with the player's radius.
function reach(floor, start) {
  const R = 0.35, step = 0.25, b = L.boundsFor(floor);
  const people = [...L.CROWD, ...L.FILLERS].filter(c => c.floor === floor && !(c.y > 2)).map(c => ({ x0: c.x - 0.27, x1: c.x + 0.27, z0: c.z - 0.27, z1: c.z + 0.27 }));
  const all = [...L.solidsFor(floor), ...people];
  const free = (x, z) => x > b.minX + R && x < b.maxX - R && z > b.minZ + R && z < b.maxZ - R && !all.some(s => x > s.x0 - R && x < s.x1 + R && z > s.z0 - R && z < s.z1 + R);
  const key = (i, j) => `${i},${j}`;
  const first = [Math.round(start.x / step), Math.round(start.z / step)];
  assert.ok(free(first[0] * step, first[1] * step), `${floor}: the start (${start.x}, ${start.z}) is free ground`);
  const seen = new Set([key(...first)]); const queue = [first];
  while (queue.length) { const [i, j] = queue.pop(); for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = i + di, c = j + dj, k = key(a, c); if (seen.has(k) || !free(a * step, c * step)) continue; seen.add(k); queue.push([a, c]); } }
  return (x, z) => seen.has(key(Math.round(x / step), Math.round(z / step)));
}

test('two floors, 18 circles, every circle in a real place and reachable on foot (the iron stairs join the hall and the gallery)', () => {
  assert.equal(L.SCENES.length, 18);
  assert.deepEqual(L.SCENES.map(s => s.id), STORY_IDS);
  assert.deepEqual(L.FLOORS, ['nave', 'altillo']);
  const hall = reach('nave', L.SPAWN);
  const up = L.LIFTS.find(l => l.floor === 'nave'), down = L.LIFTS.find(l => l.floor === 'altillo');
  assert.ok(up && down && up.to === 'altillo' && down.to === 'nave');
  assert.ok(hall(up.x, up.z), 'the stairs up are reachable from the hall');
  const gallery = reach('altillo', up.arrive);
  assert.ok(gallery(down.x, down.z), 'the stairs down are reachable on the gallery');
  assert.ok(hall(down.arrive.x, down.arrive.z), 'coming down you land in the hall');
  for (const l of L.LIFTS) assert.ok(Math.hypot(l.arrive.x - L.LIFTS.find(o => o.floor === l.to).x, l.arrive.z - L.LIFTS.find(o => o.floor === l.to).z) > L.LIFT_RADIUS + 0.6, `${l.id}: you arrive outside the other circle`);
  for (const s of L.SCENES) {
    assert.ok(L.sectorAt(s.spot.x, s.spot.z, s.floor), `${s.id} stands in a sector`);
    assert.equal(L.spotAt(s.spot.x, s.spot.z, s.floor), s.id);
    assert.ok((s.floor === 'nave' ? hall : gallery)(s.spot.x, s.spot.z), `${s.id} reachable`);
    assert.equal(L.sceneFraming(s).floor, s.floor);
  }
  assert.deepEqual(L.SCENES.filter(s => s.floor === 'altillo').map(s => s.id).sort(), ['ciclo', 'rodilla', 'yoga']);
  for (const id of ['recepcion', 'cintas', 'pesas', 'espejo', 'suelo', 'poleas', 'anden', 'pista', 'locomotora', 'cafeteria', 'vestuarios', 'consigna', 'fisio', 'yoga', 'ciclo', 'balcon', 'oficina']) assert.ok(L.SECTORS.some(s => s.id === id), `the station has its ${id}`);
  // The gallery is inside the hall, 5.5 m up, under the glass roof.
  const ab = L.boundsFor('altillo'), nb = L.boundsFor('nave');
  assert.ok(ab.minX >= nb.minX && ab.maxX <= nb.maxX && ab.minZ >= nb.minZ && ab.maxZ <= nb.maxZ);
  assert.equal(L.ALTILLO_Y, 5.5);
  assert.ok(L.ceilingAt(0, 0, 'nave') > 12 && L.ceilingAt(22, 0, 'nave') < 6, 'low ceiling under the gallery, the glass roof over the hall');
});

test('the seventeen regulars stand where story.mjs says, on their own floor, and the walkers keep to the floor', () => {
  assert.equal(L.CROWD.length, REGULARS.length);
  assert.equal(L.CROWD.length, 17);
  L.CROWD.forEach((c, i) => {
    const r = REGULARS[i];
    assert.equal(c.floor, r.floor, `${r.name} floor`);
    assert.equal(L.sectorAt(c.x, c.z, c.floor)?.id, L.NEAR_SECTORS[r.near], `${r.name} stands near ${r.near}`);
  });
  for (const w of L.WALKERS) for (const [x, z] of w.path) {
    const b = L.boundsFor(w.floor);
    assert.ok(x > b.minX && x < b.maxX && z > b.minZ && z < b.maxZ, `walker (${x}, ${z}) on ${w.floor}`);
    assert.ok(!L.solidsFor(w.floor).some(s => x > s.x0 - 0.25 && x < s.x1 + 0.25 && z > s.z0 - 0.25 && z < s.z1 + 0.25), `walker point (${x}, ${z}) is free`);
  }
});

test('nobody inside anything: everyone seated sits on a chair, a bike or a wheelchair, on their own floor', () => {
  assert.match(readFileSync(`${DIR}/gimnasio3d.ts`, 'utf8'), /person\.root\.userData\.person = true/, 'people are tagged for the per-vertex browser check');
  const all = [...L.CROWD, ...L.FILLERS, ...L.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])].map(p => ({ ...p, floor: s.floor })))];
  const seated = all.filter(p => p.seat);
  assert.ok(seated.length >= 8);
  const SEATS = ['cafechair', 'bike', 'wheelchair', 'woodbench', 'bench', 'stool'];
  for (const p of seated) {
    if (p.wheelchair) continue; // brings their own seat
    const where = `(${p.x.toFixed(2)}, ${p.z.toFixed(2)}) on ${p.floor}`;
    const seat = L.FURNITURE.find(f => f.floor === p.floor && SEATS.includes(f.type) && Math.abs(p.x - f.x) <= (f.rot % 2 ? f.d : f.w) / 2 + 0.6 && Math.abs(p.z - f.z) <= (f.rot % 2 ? f.w : f.d) / 2 + 0.6);
    assert.ok(seat, `${where} sits on something`);
  }
  // Standing people are never inside a solid (lying people only on a bench or table with a top).
  for (const p of all.filter(q => !q.seat && !(q.y > 2))) {
    const inside = L.solidsFor(p.floor).filter(s => !s.person).find(s => p.x > s.x0 + 0.05 && p.x < s.x1 - 0.05 && p.z > s.z0 + 0.05 && p.z < s.z1 - 0.05 && !(s.top != null && (p.y ?? 0) >= s.top - 0.01));
    assert.ok(!inside, `(${p.x}, ${p.z}) on ${p.floor} stands free`);
  }
});

test('the cast: one distinct regional neural voice each, at least twelve countries, and the footballer is Facundo', () => {
  const voices = Object.values(CAST).map(c => c.voice);
  assert.equal(new Set(voices).size, voices.length);
  assert.ok(new Set(Object.values(CAST).map(c => c.country)).size >= 12);
  for (const s of STORY) for (const id of s.cast) assert.ok(CAST[id], `${s.id}: ${id} is cast`);
  assert.equal(CAST.tomas.name, 'Facundo');
  for (const file of MY_FILES) assert.doesNotMatch(readFileSync(`${DIR}/${file}`, 'utf8'), /Tomás/, `${file} never says Tomás`);
});

test('the day: the clock runs from seven, never goes back, and every circle has its own hour', () => {
  const FINAL = STORY_IDS.at(-1);
  const before = STORY_IDS.filter(id => id !== FINAL);
  assert.equal(FINAL, 'clasefinal');
  assert.equal(dayClock([]), '07:00');
  assert.equal(dayClock([...before, FINAL]), DAY.end);
  assert.equal(dayPhase([]), 0);
  assert.equal(dayPhase(before), 1);
  assert.equal(dayPhase([FINAL]), 2);
  let last = -1, lastClock = '';
  for (let i = 0; i <= before.length; i++) {
    const k = dayPhase(before.slice(0, i)); assert.ok(k >= last, 'the day never goes back'); last = k;
    const c = dayClock(before.slice(0, i)); assert.ok(c >= lastClock, 'the clock never goes back'); lastClock = c;
  }
  for (const s of STORY) assert.equal(sceneTime(s.id), s.at);
  const game = readFileSync(`${DIR}/GimnasioGame.tsx`, 'utf8');
  assert.match(game, /dayClock/); assert.match(game, /dayPhase/);
});

test('the departures board: one row per answer in every circle before the final class, bilingual, flipped in the order played', () => {
  assert.deepEqual(TABLERO_IDS.slice().sort(), STORY_IDS.filter(id => id !== 'clasefinal').sort());
  for (const id of TABLERO_IDS) {
    assert.equal(TABLERO[id].length, 3, id);
    for (const n of TABLERO[id]) assert.ok(n.es && n.en, `${id}: «${n.es}»`);
    assert.equal(new Set(TABLERO[id].map(n => n.es)).size, 3, `${id}: different rows`);
  }
  assert.deepEqual(boardLines(['banco', 'recepcion'], { recepcion: 1, banco: 0 }).map(n => n.id), ['banco', 'recepcion']);
  assert.deepEqual(boardLines(['recepcion'], {}), [], 'no answer, no row');
  assert.ok(ANIMOS.length >= 3 && ANIMOS.every(b => b.es && b.en));
  assert.match(GRACIAS.es, /SpanishCue/);
  const game = readFileSync(`${DIR}/GimnasioGame.tsx`, 'utf8');
  assert.match(game, /ANIMOS/); assert.match(game, /GRACIAS/);
  assert.match(game, /Corrige como entrenador/);
  assert.match(game, /Ver corrección/);
  assert.match(game, /gym-flaps/, 'the board row flips letter by letter');
  const world = readFileSync(`${DIR}/gimnasio3d.ts`, 'utf8');
  assert.match(world, /setBoard/, 'the split-flap board in the hall');
  assert.match(world, /setClock/, 'the station clock follows the day');
  assert.match(world, /setDay/, 'the light through the glass roof follows the day');
});

test('engine: choose, a row on the board, the drill, undo, saved picks and the board read at the final class', { skip: !engine || !CONTENT.B1 ? 'invitados.mjs or levels/b1.mjs not written yet' : false }, () => {
  const { FINAL, STORAGE_KEY, choose, closeScene, createState, doneFor, logFor, openScene, progress, restore, sceneView, serialise, setLevel, undo } = engine;
  const B1 = CONTENT.B1;
  let s = createState('B1');
  assert.equal(STORAGE_KEY, 'spanishcue:gimnasio-la-estacion:v1');
  s = openScene(s, 'recepcion');
  let v = sceneView(s, B1);
  assert.equal(v.options.length, 3); assert.equal(v.ended, false);
  assert.equal(v.floor, 'nave');
  assert.equal(v.drill.length, 3, 'three corrections');
  for (const d of v.drill) assert.ok(d.see && d.say);
  s = choose(s, 2);
  v = sceneView(s, B1);
  assert.ok(v.ended && v.mood);
  assert.equal(v.note, TABLERO.recepcion[2]);
  assert.deepEqual(doneFor(s), ['recepcion']);
  s = undo(s); assert.equal(sceneView(s, B1).ended, false);
  s = closeScene(choose(s, 1));
  assert.equal(logFor(s)[0].line, TABLERO.recepcion[1], 'the board keeps the last answer');
  assert.equal(progress(s).done, 1); assert.equal(progress(s).total, 18);
  s = closeScene(choose(openScene(s, 'banco'), 0));
  const board = sceneView(choose(openScene(s, FINAL), 0), B1).log;
  assert.deepEqual(board, [TABLERO.recepcion[1], TABLERO.banco[0]]);
  assert.equal(sceneView(openScene(s, 'yoga'), B1).floor, 'altillo');
  const back = restore(serialise(s));
  assert.deepEqual(back.done.B1, ['recepcion', 'banco']); assert.equal(back.picks.B1.recepcion, 1);
  s = setLevel(s, 'A0');
  assert.deepEqual(doneFor(s), [], 'each level keeps its own day');
  if (CONTENT.A0) assert.equal(typeof sceneView(openScene(s, 'recepcion'), CONTENT.A0).title.en, 'string', 'A0 is bilingual');
});

test('conversation: levels load one chunk each; every level present passes the checker and is neutral Spanish', async () => {
  assert.deepEqual(LEVELS.map(l => l.id), LEVEL_IDS);
  assert.deepEqual(Object.keys(LOADERS), LEVEL_IDS);
  const game = readFileSync(`${DIR}/GimnasioGame.tsx`, 'utf8');
  assert.doesNotMatch(game, /from ['"]\.\/levels\/[a-c][0-2]\.mjs['"]/, 'the game never imports a level statically');
  assert.match(game, /loadLevel\(/, 'levels only through loadLevel');
  assert.match(readFileSync(`${DIR}/levels.mjs`, 'utf8'), /import\.meta\.env\?\.SSR \? \{\} :/, 'the server build gets no scenes');
  if (!existsSync('scripts/check-gimnasio-la-estacion.mjs')) return;
  const { checkLevel } = await import('../scripts/check-gimnasio-la-estacion.mjs');
  for (const level of PRESENT) {
    assert.deepEqual(checkLevel(level, CONTENT[level]), [], level);
    assert.deepEqual(scanSource(readFileSync(levelFile(level), 'utf8'), level), [], `${level} is neutral Spanish with tú`);
  }
});

test('everyone at the gym who stops still has a conversation at three levels', { skip: !engine ? 'invitados.mjs not written yet' : false }, async () => {
  const { INVITADOS } = await import('../app/gimnasio-la-estacion/invitados.mjs');
  assert.deepEqual(Object.keys(INVITADOS).sort(), L.CROWD.map((_, i) => String(i)).sort());
  for (const [key, p] of Object.entries(INVITADOS)) {
    assert.equal(p.name, REGULARS[Number(key)].name, `${key} is ${REGULARS[Number(key)].name}`);
    assert.ok(p.who.es && p.who.en && p.basic.es && p.basic.en, `${key} basic is bilingual`);
    assert.ok(words(p.basic.es) <= 45 && words(p.mid) >= 40 && words(p.high) >= 60, `${key} lengths`);
    for (const ask of [p.basicAsk.es, p.midAsk, p.highAsk]) assert.match(ask, /\?\s*$/);
    assert.equal(engine.invitadoById(key), p);
  }
});

test('listening: the gimnasio game is registered and every level file present has the 18 circles with cast voices', async () => {
  const { GAMES } = await import('../app/escucha-3d/games.mjs');
  assert.ok(GAMES.gimnasio, 'the gimnasio listening game');
  assert.deepEqual(GAMES.gimnasio.spots, STORY_IDS);
  for (const level of LEVEL_IDS.filter(l => existsSync(listeningPath(l)))) {
    const file = JSON.parse(readFileSync(listeningPath(level), 'utf8'));
    assert.equal(file.game, 'gimnasio'); assert.equal(file.level, level);
    assert.deepEqual(file.items.map(i => i.id), STORY_IDS, level);
    for (const item of file.items) for (const sp of item.speakers) {
      const id = Object.keys(CAST).find(k => CAST[k].name === sp.name);
      assert.ok(id, `${level} ${item.id} speaker ${sp.name} is cast`);
      assert.equal(sp.voice, CAST[id].voice, `${level} ${item.id} ${sp.name} voice`);
    }
  }
});

test('the world: shared engine, mascot as trainer, realistic look on computers, both modes, no score and no browser speech', () => {
  assert.match(readFileSync(`${DIR}/layout.tsx`, 'utf8'), /canonical:"https:\/\/spanishcue\.com\/gimnasio-la-estacion"/);
  assert.match(readFileSync(`${DIR}/layout.tsx`, 'utf8'), /\/gimnasio-la-estacion\/portada\.webp/);
  const game = readFileSync(`${DIR}/GimnasioGame.tsx`, 'utf8');
  assert.match(game, /<ListeningCard game="gimnasio"/);
  assert.match(game, /MusicVolume/, 'the shared music volume slider');
  assert.match(game, /import\(['"]\.\/World3D['"]\)/);
  assert.doesNotMatch(game, /from ['"]three['"]/);
  assert.match(game, /'spanishcue:gimnasio-la-estacion|STORAGE_KEY/);
  const world = readFileSync(`${DIR}/World3D.tsx`, 'utf8');
  assert.match(world, /from '\.\.\/noche-abierta\/hero3d'/);
  assert.match(world, /putMascot\(hero, !low, 'entrenador'\)/, 'the SpanishCue mascot as the new trainer');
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
  for (const file of MY_FILES) assert.deepEqual(scanSource(readFileSync(`${DIR}/${file}`, 'utf8'), file), [], `${file} is neutral Spanish with tú`);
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

test('gimnasio-la-estacion: a held Nitro button stops when a scene opens or the game pauses (NB5)', () => {
  // The touch controls unmount while a scene is open or the game is paused, so the
  // button's pointerup is lost; clear() must drop the Nitro flag itself.
  const src = readFileSync('app/gimnasio-la-estacion/World3D.tsx', 'utf8');
  assert.match(src, /function clear\(\) \{[^}]*touchNitro\.on = false;[^}]*\}/, 'a held Nitro button must not keep sprinting after a scene or pause');
  // The finale also unmounts the touch controls, and closing it returns to free play.
  assert.match(src, /if \(props\.paused \|\| props\.sceneId \|\| props\.finale\) api\.current\?\.clear\(\); \}, \[props\.paused, props\.sceneId, props\.finale\]\)/);
  assert.match(src, /const onBlur = \(\) => clear\(\);/);
});
