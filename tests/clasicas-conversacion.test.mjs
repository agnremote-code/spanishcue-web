// The ten classic conversation classes of 2026-11-02 (IDs 246–255): question banks by
// category on the shared engine (app/conversacion-clasica), authored at every level A0–C2.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { CLASES } from '../app/conversacion-clasica/clases.mjs';
import { checkClase } from '../scripts/check-clasicas.mjs';

const catalog = readFileSync('app/lesson-catalog.ts', 'utf8');

test('the ten classic classes are listed once each, with their own route, cover and A0–C2 levels', () => {
  assert.deepEqual(CLASES.map((c) => c.id), [246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 290, 291, 296, 297, 301, 302, 604, 605, 607, 608, 609, 610, 611, 613, 614, 615, 616, 617, 619, 620, 621, 622, 216, 11, 17]);
  for (const c of CLASES) {
    const line = catalog.split('\n').filter((l) => l.startsWith(`  {id:${c.id},`));
    assert.equal(line.length, 1, `${c.id} catalog entry`);
    assert.match(line[0], new RegExp(`path:"/${c.slug}"`));
    assert.match(line[0], /levels:\["A0","A1","A2","B1","B2","C1","C2"\]/);
    assert.match(line[0], /category:"Conversación"/);
    for (const f of ['page.tsx', 'layout.tsx', 'content/index.mjs']) assert.ok(existsSync(`app/${c.slug}/${f}`), `${c.slug}/${f}`);
    assert.ok(existsSync(`public/conversation-classics/${c.slug}.webp`), `${c.slug} cover`);
    assert.match(readFileSync(`app/${c.slug}/page.tsx`, 'utf8'), /ClassicConversation/);
  }
});

test('every level of every class passes the editorial checks and repeats no question on the site', async () => {
  for (const c of CLASES) assert.deepEqual(await checkClase(c.slug), [], c.title);
});

// Ale 2026-12-11: every escenas class, A0 to C2, carries English, and the teacher
// shows it with an «EN» switch that starts OFF on every load (never always-on).
test('escenas classes hide their English behind an EN switch that starts off', () => {
  const engine = readFileSync('app/clasicas-ui/escenas/EscenaConversation.tsx', 'utf8');
  assert.match(engine, /const \[english, setEnglish\] = useState\(false\)/);
  assert.match(engine, /className=\{`es-en-toggle\$\{english \? ' is-on' : ''\}`\}/);
  assert.match(engine, /aria-pressed=\{english\}/);
  assert.match(engine, /<EnContext\.Provider value=\{english\}>/);
  assert.doesNotMatch(engine, /localStorage[^\n]*(english|\ben\b)/i, 'the switch is not remembered: it starts off every time');
  const core = readFileSync('app/clasicas-ui/escenas/core.tsx', 'utf8');
  const text = core.slice(core.indexOf('function Text('), core.indexOf('function L('));
  assert.match(text, /on \? en\(value\) : null/, 'English renders only when the switch is on');
});
