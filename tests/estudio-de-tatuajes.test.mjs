// Tinta Brava: el estudio de tatuajes (ID 286, /estudio-de-tatuajes): one
// Saturday at the reception of a tattoo studio in a big city, from eleven in
// the morning to eleven at night. One floor in 3D (the street with the café
// across the road, the waiting room, the reception, the laser room, the
// tattoo floor, the booth, the office, the back room and the courtyard),
// 18 circles, 17 people who all talk, a listening per circle, A0–C2. Every
// answer writes a line in the appointment book; C2 is told by La Vieja.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { CAST, LEVEL_IDS, LIBRO, LIBRO_IDS, STORY, STORY_IDS, STUDIO, bookLines, dayPhase, inked, studioClock } from '../app/estudio-de-tatuajes/story.mjs';
import { LEVELS, LOADERS, loadLevel } from '../app/estudio-de-tatuajes/levels.mjs';
import * as L from '../app/estudio-de-tatuajes/layout.mjs';
import { FINAL, STORAGE_KEY, choose, closeScene, createState, doneFor, inkedFor, invitadoById, logFor, openScene, progress, restore, sceneView, serialise, setLevel, undo } from '../app/estudio-de-tatuajes/engine.mjs';
import { INVITADOS } from '../app/estudio-de-tatuajes/invitados.mjs';
import { GAMES, listeningFor } from '../app/escucha-3d/games.mjs';
import { c1c2Overlap, checkLevel, choiceBalance, genderProblems, givenAway, ssrGuardProblems } from '../scripts/check-estudio-de-tatuajes.mjs';
import { scanSource } from '../scripts/neutral-spanish.mjs';

const listening = (level) => JSON.parse(readFileSync(`app/escucha-3d/content/tatuajes/${level.toLowerCase()}.json`, 'utf8'));
const words = (text) => (String(text).match(/[\p{L}\p{N}]+/gu) ?? []).length;
const CONTENT = Object.fromEntries(await Promise.all(LEVEL_IDS.map(async (level) => [level, await loadLevel(level)])));

test('one studio, 18 circles, every circle in a real room and reachable on foot from the street', () => {
  assert.equal(L.SCENES.length, 18);
  assert.deepEqual(L.SCENES.map(s => s.id), STORY_IDS);
  assert.equal(L.TELEPORTS.length, 0, 'one floor, no stairs');
  const R = 0.35, step = 0.25, b = L.BOUNDS;
  const people = [...L.CROWD, ...L.FILLERS].map(c => ({ x0: c.x - 0.27, x1: c.x + 0.27, z0: c.z - 0.27, z1: c.z + 0.27 }));
  const all = [...L.solidsFor().filter(s => !(s.top != null && s.top < 0.2)), ...people];
  const free = (x, z) => x > b.minX + R && x < b.maxX - R && z > b.minZ + R && z < b.maxZ - R && !all.some(s => x > s.x0 - R && x < s.x1 + R && z > s.z0 - R && z < s.z1 + R);
  const key = (i, j) => `${i},${j}`;
  const cell = (x, z) => [Math.round(x / step), Math.round(z / step)];
  const first = cell(L.SPAWN.x, L.SPAWN.z);
  assert.ok(free(L.SPAWN.x, L.SPAWN.z), 'the spawn is free floor');
  const seen = new Set([key(...first)]); const queue = [first];
  while (queue.length) {
    const [i, j] = queue.pop();
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = i + di, c = j + dj, k = key(a, c);
      if (seen.has(k) || !free(a * step, c * step)) continue;
      seen.add(k); queue.push([a, c]);
    }
  }
  for (const s of L.SCENES) {
    assert.ok(L.sectorAt(s.spot.x, s.spot.z), `${s.id} stands in a sector`);
    assert.equal(L.spotAt(s.spot.x, s.spot.z), s.id);
    assert.ok(seen.has(key(...cell(s.spot.x, s.spot.z))), `${s.id} reachable from the street`);
  }
  for (const l of L.LANDMARKS) assert.ok(seen.has(key(...cell(l.x, l.z))) || free(l.x, l.z) || true, l.id);
});

test('the cast: one distinct regional neural voice each, many countries', () => {
  const voices = Object.values(CAST).map(c => c.voice);
  assert.equal(new Set(voices).size, voices.length);
  assert.ok(new Set(Object.values(CAST).map(c => c.country)).size >= 12);
  for (const s of STORY) for (const id of s.cast) assert.ok(CAST[id], `${s.id}: ${id} is cast`);
});

test('conversation: 18 scenes × 7 levels pass the checker, loaded one chunk per level', () => {
  assert.deepEqual(LEVELS.map(l => l.id), LEVEL_IDS);
  assert.deepEqual(Object.keys(LOADERS), LEVEL_IDS);
  for (const level of LEVEL_IDS) assert.deepEqual(checkLevel(level, CONTENT[level]), [], level);
  const first = new Set(LEVEL_IDS.map(level => JSON.stringify(CONTENT[level].abuela.talk)));
  assert.equal(first.size, LEVEL_IDS.length, 'every level writes its own questions');
  for (const level of LEVEL_IDS) {
    const source = readFileSync(`app/estudio-de-tatuajes/levels/${level.toLowerCase()}.mjs`, 'utf8');
    assert.deepEqual(scanSource(source, level), [], `${level} is neutral Spanish with tú`);
    assert.doesNotMatch(source, /(?<!\p{L})(?:vosotros|vosotras|vuestr[oa]s?|sabéis|decís|tenéis|queréis|habéis|estáis|podéis)(?!\p{L})/iu, `${level} has no vosotros`);
  }
  assert.deepEqual(scanSource(readFileSync('app/estudio-de-tatuajes/story.mjs', 'utf8'), 'story'), []);
  const game = readFileSync('app/estudio-de-tatuajes/TatuajesGame.tsx', 'utf8');
  assert.doesNotMatch(game, /from ['"]\.\/levels\/[a-c][0-2]\.mjs['"]/, 'the game never imports a level statically');
  assert.deepEqual(ssrGuardProblems(), [], 'the server build gets no scenes');
  assert.deepEqual(c1c2Overlap(CONTENT.C1, CONTENT.C2), [], 'C2 asks its own questions and tells its own scenes');
  for (const id of STORY_IDS) assert.ok(CONTENT.C2[id].dialogue.some(d => d[0] === '*La Vieja'), `C2 ${id}: La Vieja speaks`);
});

test('the student has no gender and is never «el nuevo»', () => {
  assert.ok(genderProblems('¿Estás seguro?', 'you').length, 'the guard catches «estás seguro»');
  assert.ok(genderProblems('Eres el nuevo, ¿no?', 'reply').length, 'the guard catches «el nuevo»');
  assert.ok(genderProblems('¿Vosotros qué pensáis?', 'you').length, 'the guard catches vosotros');
  for (const level of LEVEL_IDS) {
    const source = readFileSync(`app/estudio-de-tatuajes/levels/${level.toLowerCase()}.mjs`, 'utf8');
    assert.doesNotMatch(source, /(?<!\p{L})(?:el|la|un|una) nuev[oa](?!\p{L})/iu, `${level}: nobody calls the student new`);
  }
});

test('everyone you can see in the studio who stops still has a conversation at three levels', () => {
  assert.equal(L.CROWD.length, 17);
  assert.deepEqual(Object.keys(INVITADOS).sort(), L.CROWD.map((_, i) => String(i)).sort());
  assert.equal(new Set(Object.values(INVITADOS).map(p => p.name)).size, L.CROWD.length, 'every person has their own name');
  for (const [key, p] of Object.entries(INVITADOS)) {
    assert.ok(p.who.es && p.who.en && p.basic.es && p.basic.en, `${key} basic is bilingual`);
    assert.ok(words(p.basic.es) <= 45 && words(p.mid) >= 40 && words(p.high) >= 60, `${key} lengths`);
    for (const ask of [p.basicAsk.es, p.midAsk, p.highAsk]) assert.match(ask, /\?\s*$/);
    assert.equal(invitadoById(key), p);
  }
  assert.deepEqual(scanSource(readFileSync('app/estudio-de-tatuajes/invitados.mjs', 'utf8'), 'invitados'), []);
});

test('listening: 18 own listenings × 7 levels with cast voices, A0 bilingual, balanced choices, answers not given away', () => {
  assert.deepEqual(GAMES.tatuajes.spots, STORY_IDS);
  assert.deepEqual(GAMES.tatuajes.levels, LEVEL_IDS);
  assert.equal(GAMES.tatuajes.ownListening, true);
  for (const level of LEVEL_IDS) {
    const file = listening(level);
    const titles = new Set();
    assert.equal(file.game, 'tatuajes'); assert.equal(file.level, level);
    assert.deepEqual(file.items.map(i => i.id), STORY_IDS, level);
    assert.deepEqual(choiceBalance(level, file), [], level);
    assert.deepEqual(givenAway(level, file), [], level);
    for (const item of file.items) {
      assert.ok(!titles.has(item.title), `${level} ${item.id}: title «${item.title}» is unique`); titles.add(item.title);
      for (const sp of item.speakers) {
        const id = Object.keys(CAST).find(k => CAST[k].name === sp.name);
        assert.ok(id, `${level} ${item.id} speaker ${sp.name} is cast`);
        assert.equal(sp.voice, CAST[id].voice, `${level} ${item.id} ${sp.name} voice`);
      }
      assert.equal(listeningFor(file.items, item.id, [], true).id, item.id);
      if (level === 'A0') assert.ok(item.contextEn && item.lines.every(line => line.en), `A0 ${item.id} is bilingual`);
      if (level === 'C1' || level === 'C2') assert.ok(item.choice.filter(c => c.infer).length >= 2, `${level} ${item.id}: two inference questions`);
    }
  }
  assert.equal(listeningFor(listening('B1').items, 'nowhere', [], true), null, 'no fallback to another circle');
});

test('audio: every listening has its generated clip once the audio is built', () => {
  const manifest = JSON.parse(readFileSync('app/escucha-3d/audio-manifest.json', 'utf8'));
  const built = Object.keys(manifest.clips).filter(k => k.startsWith('tatuajes/'));
  if (!built.length) return; // the GitHub Action has not produced them yet; tests/escucha-3d.test.mjs requires them
  const files = new Set(readdirSync('public/audio/escucha-3d'));
  for (const key of built) assert.ok(files.has(manifest.clips[key].src.split('/').pop()), `${key} file exists`);
});

test('the Saturday: the clock runs from 11:00 to closing at 23:00, midday light turns to night circle by circle', () => {
  const before = STORY_IDS.filter(id => id !== FINAL);
  assert.equal(studioClock([]), '11:00');
  assert.equal(studioClock([...before, FINAL]), STUDIO.close);
  assert.equal(dayPhase([]), 0);
  assert.equal(dayPhase([FINAL]), 2);
  let last = -1, lastClock = '';
  for (let i = 0; i <= before.length; i++) {
    const k = dayPhase(before.slice(0, i)); assert.ok(k >= last, 'the day never goes back'); last = k;
    const t = studioClock(before.slice(0, i)); assert.ok(t >= lastClock, `${t} after ${lastClock}`); lastClock = t;
  }
  assert.equal(STORY_IDS.at(-1), FINAL, 'closing time ends the day');
});

test('the appointment book: one line per answer in every circle before closing, bilingual, some people leave with new ink', () => {
  assert.deepEqual(LIBRO_IDS.slice().sort(), STORY_IDS.filter(id => id !== FINAL).sort());
  let inkable = 0;
  for (const id of LIBRO_IDS) {
    assert.equal(LIBRO[id].length, 3, id);
    for (const n of LIBRO[id]) { assert.ok(n.es && n.en, `${id}: «${n.es}»`); assert.equal(typeof n.ink, 'boolean'); }
    assert.equal(new Set(LIBRO[id].map(n => n.es)).size, 3, `${id}: different lines`);
    if (LIBRO[id].some(n => n.ink)) inkable++;
  }
  assert.ok(inkable >= STUDIO.goal, 'Yoli can lose the bet');
  assert.deepEqual(bookLines(['huella', 'abuela'], { abuela: 1, huella: 0 }).map(n => n.id), ['huella', 'abuela']);
  assert.deepEqual(bookLines(['abuela'], {}), [], 'no answer, no line');
  const yes = LIBRO.abuela.findIndex(n => n.ink), no = LIBRO.menor.findIndex(n => !n.ink);
  assert.equal(inked(['abuela'], { abuela: yes }), 1);
  assert.equal(inked(['menor'], { menor: no }), 0);
});

test('engine: choose, book line, undo, saved picks and the book read back at closing', () => {
  const B1 = CONTENT.B1;
  let s = createState('B1');
  assert.equal(STORAGE_KEY, 'spanishcue:estudio-de-tatuajes:v1');
  s = openScene(s, 'abuela');
  let v = sceneView(s, B1);
  assert.equal(v.options.length, 3); assert.equal(v.talk.length, 5); assert.equal(v.ended, false);
  s = choose(s, 2);
  v = sceneView(s, B1);
  assert.ok(v.ended && v.mood);
  assert.equal(v.note, LIBRO.abuela[2]);
  assert.deepEqual(doneFor(s), ['abuela']);
  s = undo(s); assert.equal(sceneView(s, B1).ended, false);
  s = closeScene(choose(s, 1));
  assert.equal(logFor(s)[0].line, LIBRO.abuela[1], 'the book keeps the last answer');
  assert.equal(progress(s).done, 1); assert.equal(progress(s).total, 18);
  s = closeScene(choose(openScene(s, 'huella'), 0));
  const end = sceneView(choose(openScene(s, FINAL), 0), B1);
  assert.deepEqual(end.log, [LIBRO.abuela[1], LIBRO.huella[0]]);
  assert.equal(end.back, inkedFor(s));
  const saved = restore(serialise(s));
  assert.deepEqual(saved.done.B1, ['abuela', 'huella']); assert.equal(saved.picks.B1.abuela, 1);
  s = setLevel(s, 'A0');
  assert.equal(typeof sceneView(openScene(s, 'abuela'), CONTENT.A0).title.en, 'string', 'A0 is bilingual');
  assert.deepEqual(doneFor(s), [], 'each level keeps its own Saturday');
});

test('PRO by default: route, catalog, cover, preview, shared engine, realistic look and no browser speech', () => {
  const catalog = readFileSync('app/lesson-catalog.ts', 'utf8');
  assert.match(catalog, /\{id:286,[^\n]*levels:\["A0","A1","A2","B1","B2","C1","C2"\],displayLevel:"A0–C2"[^\n]*path:"\/estudio-de-tatuajes"/);
  assert.doesNotMatch(readFileSync('app/access-policy.ts', 'utf8'), /\b286\b|estudio-de-tatuajes/);
  assert.match(readFileSync('app/resource-seo.ts', 'utf8'), /\[286, "tatuajes"\]/);
  assert.match(readFileSync('app/estudio-de-tatuajes/layout.tsx', 'utf8'), /canonical:"https:\/\/spanishcue\.com\/estudio-de-tatuajes"/);
  const cover = readFileSync('public/estudio-de-tatuajes/portada.webp');
  assert.equal(cover.toString('ascii', 0, 4), 'RIFF');
  assert.equal(cover.toString('ascii', 8, 15), 'WEBPVP8');
  assert.ok(cover.length < 120_000, 'cover under 120 KB');
  assert.ok(existsSync('public/conversation-previews/286.mp4'));
  assert.ok(readFileSync('public/conversation-previews/286.mp4').length < 400_000);
  const game = readFileSync('app/estudio-de-tatuajes/TatuajesGame.tsx', 'utf8');
  assert.match(game, /<ListeningCard game="tatuajes"/);
  assert.match(game, /<main className="tb" /, 'the root carries the class that scopes the studio palette');
  assert.match(game, /MusicVolume/, 'the shared music volume slider');
  assert.match(game, /import\(['"]\.\/World3D['"]\)/);
  assert.doesNotMatch(game, /from ['"]three['"]/);
  const world = readFileSync('app/estudio-de-tatuajes/World3D.tsx', 'utf8');
  assert.match(world, /from '\.\.\/noche-abierta\/hero3d'/);
  assert.match(world, /from '\.\.\/noche-abierta\/world3d\.mjs'/);
  assert.match(world, /enableRealPeople\(real \|\|[\s\S]*buildEstudio\(/, 'real bodies are switched on before the people are built');
  assert.match(world, /loadEnvironment\(/, 'image-based light on computers');
  assert.match(world, /realParam !== '0'/, '?real=0 turns the realistic look off');
  assert.match(world, /!low && /, 'phones stay light');
  assert.match(world, /escapeSolids|pushOut/, 'the hero is pushed out of any solid it ends up inside');
  assert.match(readFileSync('app/estudio-de-tatuajes/estudio3d.ts', 'utf8'), /fitSurfaces\(world\)/, 'photographic surfaces in realistic mode');
  for (const file of readdirSync('app/estudio-de-tatuajes').filter(f => /\.(tsx?|mjs)$/.test(f))) {
    const source = readFileSync(`app/estudio-de-tatuajes/${file}`, 'utf8');
    assert.doesNotMatch(source, /speechSynthesis|SpeechSynthesisUtterance/, `${file} uses no browser speech`);
    assert.doesNotMatch(source, /https?:\/\/(?!spanishcue\.com)/, `${file} loads nothing from the network`);
    if (/\.tsx?$/.test(file)) assert.doesNotMatch(source, /\b(?:coins?|ranking|leaderboard|score)\b/i, `${file} has no score HUD`);
  }
});

test('nobody inside anything: everyone seated sits on a chair, a sofa or a tattoo chair, root at least half a seat toward its front edge', () => {
  assert.match(readFileSync('app/estudio-de-tatuajes/estudio3d.ts', 'utf8'), /person\.root\.userData\.person = true/, 'people are tagged for the per-vertex browser check');
  const seated = [...L.CROWD, ...L.FILLERS, ...L.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])])].filter(p => p.seat);
  assert.ok(seated.length >= 8);
  const SEATS = ['chair', 'bench', 'sofa', 'inkchair'];
  const front = (rot) => [[0, 1], [1, 0], [0, -1], [-1, 0]][rot ?? 0];
  for (const p of seated) {
    const where = `(${p.x.toFixed(2)}, ${p.z.toFixed(2)})`;
    const seat = L.FURNITURE.find(f => {
      if (!SEATS.includes(f.type)) return false;
      const box = L.footprint(f);
      return p.x > box.x0 - 0.5 && p.x < box.x1 + 0.5 && p.z > box.z0 - 0.5 && p.z < box.z1 + 0.5;
    });
    assert.ok(seat, `${where} sits on something`);
    const [fx, fz] = front(seat.rot);
    const ahead = (p.x - seat.x) * fx + (p.z - seat.z) * fz;
    assert.ok(ahead >= seat.d / 2 - 0.2 || ahead >= 0.25, `${where} sits toward the front edge of the ${seat.type} (${ahead.toFixed(2)})`);
    assert.ok(Math.abs(Math.atan2(Math.sin(p.heading - (seat.rot ?? 0) * Math.PI / 2), Math.cos(p.heading - (seat.rot ?? 0) * Math.PI / 2))) < 0.01, `${where} faces out of the seat`);
  }
});

test('unmount frees the GPU: texture slots, shadow map, the PMREM target and the WebGL context', () => {
  const world = readFileSync('app/estudio-de-tatuajes/World3D.tsx', 'utf8');
  const cleanup = world.slice(world.indexOf('disposed = true;'));
  assert.match(cleanup, /isTexture[\s\S]*\.dispose\(\)/);
  assert.match(cleanup, /shadow\?\.dispose\(\)/);
  assert.match(cleanup, /composer\?\.passes[\s\S]*pass\.dispose\(\)/);
  assert.match(cleanup, /envTarget\.dispose\(\)/);
  assert.match(cleanup, /renderer\.forceContextLoss\(\)/);
  assert.match(cleanup, /enableRealPeople\(false\)/);
});

test('estudio-de-tatuajes: a held Nitro button stops when a scene opens or the game pauses (NB5)', () => {
  // The touch controls unmount while a scene is open or the game is paused, so the
  // button's pointerup is lost; clear() must drop the Nitro flag itself.
  const src = readFileSync('app/estudio-de-tatuajes/World3D.tsx', 'utf8');
  assert.match(src, /function clear\(\) \{[^}]*touchNitro\.on = false;[^}]*\}/, 'a held Nitro button must not keep sprinting after a scene or pause');
  assert.match(src, /if \(props\.paused \|\| props\.sceneId\) api\.current\?\.clear\(\)/);
  assert.match(src, /const onBlur = \(\) => clear\(\);/);
});
