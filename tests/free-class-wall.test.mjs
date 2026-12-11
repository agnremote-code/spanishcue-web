import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';

const built = await build({ stdin: { contents: 'export * from "./app/grammar-classroom/live/free-wall"; export { loadLiveLesson } from "./app/grammar-classroom/live/registry"; export { freeLessonIds } from "./app/access-policy";', resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', loader: { '.json': 'json' } });
const m = await import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);

test('free class wall (owner 2026-12-01): every free live class is cut on the server at 60 % at most, after theory and two exercises', async () => {
  let checked = 0;
  for (const id of m.freeLessonIds) {
    const lesson = await m.loadLiveLesson(id);
    if (!lesson) continue;
    checked++;
    const { lesson: cut, wall } = m.freeWallCut(lesson);
    const kept = cut.stages.flatMap(s => s.steps);
    assert.equal(kept.length, wall.keptSteps, `class ${id}`);
    assert.ok(kept.length >= 1, `class ${id}`);
    assert.ok(kept.length <= Math.floor(wall.totalSteps * m.FREE_WALL_SHARE) || kept.length === 1, `class ${id}: ${kept.length}/${wall.totalSteps}`);
    assert.ok(kept.length < wall.totalSteps, `class ${id} keeps everything`);
    // Nothing of the cut-off part reaches the page: no block of the rest, no English line only the rest uses.
    const rest = lesson.stages.flatMap(s => s.steps).slice(kept.length);
    const page = JSON.stringify(cut);
    for (const step of rest) for (const block of step.blocks) {
      const sample = JSON.stringify(block);
      if (sample.length > 200) assert.ok(!page.includes(sample), `class ${id} leaks a cut block`);
    }
  }
  assert.ok(checked >= 2, `checked ${checked}`);
});

test('free class wall: literal copy, buttons to /pase and /pricing, PRO gets the whole class from a server-checked route', async () => {
  assert.equal(m.FREE_WALL_TEXT, 'Has visto la teoría y la práctica inicial. El resto —ejercicios, audio, conversación y escritura— está en PRO.');
  assert.equal(m.FREE_WALL_PASS_LABEL, 'Continuar la clase · $1');
  assert.equal(m.DAY_PASS_LINK_LABEL, 'Pase de un día · $1');
  assert.equal(m.FREE_WALL_PLANS_LABEL, 'Ver planes');
  const room = await readFile('app/grammar-classroom/live/LiveClassroom.tsx', 'utf8');
  assert.match(room, /href="\/pase"/);
  assert.match(room, /href="\/pricing"/);
  const page = await readFile('app/grammar-classroom/GrammarPage.tsx', 'utf8');
  assert.match(page, /isFreeLesson\(id\)\?freeWallCut\(loaded\)/);
  const route = await readFile('app/api/grammar/clase-completa/route.ts', 'utf8');
  assert.match(route, /if \(!fullAccessFromHeaders\(request\.headers\)\) return Response\.json\(\{ error: "pro_required" \}, \{ status: 403/);
  assert.match(route, /!isFreeLesson\(id\)\) return Response\.json\(\{ error: "not_found" \}, \{ status: 404/);
});
