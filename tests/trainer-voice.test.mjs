// Ale's cloned voice in the conjugation trainer: clip list, manifest integrity and the browser fallback.
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { build } from 'esbuild';

const r = await build({ stdin: { contents: 'export * from "./app/practicar-conjugacion/voice-clips.ts"; export { freeAudioPrefixes } from "./app/access-policy.ts";', resolveDir: process.cwd() }, bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'error' });
const m = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
const read = (path) => readFileSync(path, 'utf8');

test('the clip list covers the free trainer first, vos included, without duplicates', () => {
  const texts = m.voiceClipTexts();
  assert.ok(m.voiceClipGroups().length < 1500, 'one file per verb and tense keeps the static asset count low');
  assert.equal(new Set(texts).size, texts.length);
  for (const text of ['ser', 'yo soy', 'vos sos', 'vos tenés', 'vos hablaste', 'ellos fueron', 'nosotros hablamos']) assert.ok(texts.includes(text), text);
  assert.ok(texts.indexOf('vos hablás') < texts.indexOf('yo hablaba'), 'presente before imperfecto');
  assert.ok(texts.indexOf('yo fui') < texts.indexOf('yo iba'), 'indefinido before imperfecto');
  assert.equal(m.spokenText({ verb: 'hablar', tense: 'imperativoNegativo', pronoun: 'vos' }, 'hables'), 'vos no hables');
});

test('every manifest entry points to a recorded MP3 of a known text, served as free audio', () => {
  // The folder appears with the first recorded clips (an empty audio folder would fail the access audit).
  const path = 'public/audio/entrenador/manifest.json';
  const manifest = existsSync(path) ? JSON.parse(read(path)) : { groups: {}, clips: {} };
  const known = new Set(m.voiceClipTexts());
  for (const [text, [file, start, end]] of Object.entries(manifest.clips)) {
    assert.ok(known.has(text), `unknown clip text ${text}`);
    assert.match(file, /^[a-z0-9-]+\.mp3$/);
    assert.ok(start >= 0 && end > start, text);
    assert.ok(existsSync(`public/audio/entrenador/${file}`), file);
  }
  for (const file of Object.values(manifest.groups)) assert.ok(existsSync(`public/audio/entrenador/${file}`), file);
  assert.ok(m.freeAudioPrefixes.has('entrenador'));
});

test('the trainer plays the clip synchronously and falls back to the browser voice', () => {
  const app = read('app/practicar-conjugacion/EntrenadorApp.tsx');
  assert.match(app, /const clip = voiceClips\?\.\[text\]/);
  assert.match(app, /#t=\$\{start\},\$\{end\}/);
  assert.match(app, /speakWithBrowser\(text, dialect\)/);
  assert.match(app, /loadVoiceClips\(\);/);
  assert.doesNotMatch(read('scripts/generate-trainer-voice.ts'), /xi-api-key": "[A-Za-z0-9]/, 'no key in source');
});
