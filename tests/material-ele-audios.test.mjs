import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { buildFreeAudios } from '../scripts/build-ele-free-audios.mjs';

const clips = JSON.parse(readFileSync(new URL('../app/material-ele/audios-gratis.json', import.meta.url), 'utf8'));
const policy = readFileSync(new URL('../app/access-policy.ts', import.meta.url), 'utf8');

test('free listening clips of Material ELE match their source and stay public', () => {
  assert.deepEqual(clips, buildFreeAudios(), 'run node scripts/build-ele-free-audios.mjs');
  assert.match(policy, /freeAudioPrefixes = new Set\(\[[^\]]*'escucha-3d-libre'/);
  // The clips come from the México and United States worlds. Since the three-class free plan (owner 2026-12-03)
  // those worlds are PRO, and their short clips stay a public Material ELE sample, like the worksheet samples.
  const free = [210, 36];
  for (const clip of clips) {
    assert.ok(clip.src.startsWith('/audio/escucha-3d-libre/'), clip.src);
    assert.ok(existsSync(new URL(`../public${clip.src}`, import.meta.url)), clip.src);
    assert.ok(free.includes(clip.lessonId), `lesson ${clip.lessonId} is not a flagship world`);
    assert.ok(clip.questions.length >= 3 && clip.lines.length >= 3 && clip.talk.length >= 1, clip.id);
    for (const question of clip.questions) assert.ok(question.options[question.answer], question.q);
    for (const line of clip.lines) assert.ok(clip.speakers[line.s], clip.id);
  }
  for (const level of ['A1', 'A2', 'B1']) assert.ok(clips.filter((clip) => clip.level === level).length >= 4, level);
});

// G0b (board 2026-12-31): the public prefix holds exactly the clips a public page plays. The other clips of the
// PRO México (210) and Estados Unidos (36) worlds are protected in /audio/escucha-3d like every other PRO world.
test('the public escucha-3d-libre prefix holds only the Material ELE clips', async () => {
  const { readdirSync } = await import('node:fs');
  const { GAMES, audioSrc, isPublicClip } = await import('../app/escucha-3d/games.mjs');
  const { PICKS } = await import('../scripts/build-ele-free-audios.mjs');
  const onDisk = readdirSync(new URL('../public/audio/escucha-3d-libre', import.meta.url)).map((file) => `/audio/escucha-3d-libre/${file}`).sort();
  assert.deepEqual(onDisk, clips.map((clip) => clip.src).sort());
  const declared = Object.entries(GAMES).flatMap(([game, def]) => (def.publicClips ?? []).map((key) => `${game}-${key}`)).sort();
  assert.deepEqual(declared, PICKS.map(([level, game, spot]) => `${game}-${level.toLowerCase()}-${spot}`).sort());
  const manifest = JSON.parse(readFileSync(new URL('../app/escucha-3d/audio-manifest.json', import.meta.url), 'utf8')).clips;
  for (const [key, clip] of Object.entries(manifest)) {
    if (!clip.src.startsWith('/audio/escucha-3d-libre/')) continue;
    const [game, rest] = key.split('/');
    const [level, ...id] = rest.split('-');
    assert.ok(isPublicClip(game, level, id.join('-')), `${key} is public but no public page plays it`);
    assert.equal(audioSrc(game, level, id.join('-')), clip.src, key);
  }
  assert.equal(audioSrc('usa', 'A0', 'florida'), '/audio/escucha-3d/usa-a0-florida.mp3');
  assert.equal(audioSrc('mexico', 'B1', 'cdmx'), '/audio/escucha-3d/mexico-b1-cdmx.mp3');
  assert.equal(audioSrc('usa', 'A1', 'florida'), '/audio/escucha-3d-libre/usa-a1-florida.mp3');
});

test('the public grammar-free prefix holds only free classes and the public sample 40', async () => {
  const { readdirSync } = await import('node:fs');
  const { build } = await import('esbuild');
  const out = await build({ stdin: { contents: 'export { isFreeLesson } from "./app/access-policy.ts";', resolveDir: new URL('..', import.meta.url).pathname }, bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'error' });
  const { isFreeLesson } = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`);
  for (const file of readdirSync(new URL('../public/audio/grammar-free', import.meta.url))) {
    const id = Number(file.replace(/\.mp3$/, ''));
    // 40 is the sample the English grammar hub links (app/spanish-grammar-lessons/page.tsx; tests/grammar-seo-rendered.test.mjs).
    assert.ok(id === 40 || isFreeLesson(id), `${file} belongs to a PRO class`);
  }
});
