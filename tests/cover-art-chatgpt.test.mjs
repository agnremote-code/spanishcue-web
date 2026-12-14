// Ale (2026-12-09, third time): no class may ship with a provisional cover.
// Every cover is painted key art from ChatGPT image generation (recipe in
// docs/clases-3d/PLAYBOOK.md, "Covers (every class)"). Flat stand-ins (the
// escenas SVG rendered to WebP, vector scenes, icon collages) have a few
// thousand colours; painted art has tens of thousands.
// This test fails the PR when a flat stand-in lands in scripts/covers/art/.
// If Chrome is offline, hold the class and ask Ale to turn Chrome on:
// never weaken this check or add exceptions to ship a class.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { CLASSICS } from '../scripts/covers/clasicas.mjs';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const artDir = resolve(repo, 'scripts/covers/art');
const artFiles = readdirSync(artDir).filter((f) => /\.(webp|png|jpe?g)$/i.test(f));

// Measured 2026-12-09 at 400×225 with sharp: every painted cover has tens of
// thousands of distinct colours; the provisional sunset scene had ~2 300.
const MIN_UNIQUE_COLOURS = 12000; // lowest painted cover: ~22 000 (dormir-es-un-lujo)

async function measure(file) {
  const { data } = await sharp(file).resize(400, 225, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const exact = new Set();
  for (let i = 0; i < data.length; i += 3) exact.add((data[i] << 16) | (data[i + 1] << 8) | data[i + 2]);
  return exact.size;
}

test('cover art folder has painted art', () => {
  assert.ok(artFiles.length > 50, 'scripts/covers/art should hold the painted covers');
});

test('no provisional or placeholder names in cover art', () => {
  const bad = artFiles.filter((f) => /provisional|provisori|placeholder|temp|draft|svg/i.test(f));
  assert.deepEqual(bad, [], `provisional cover art is not allowed: ${bad.join(', ')}`);
});

test('every classic cover entry points to existing art', () => {
  const missing = CLASSICS.filter((c) => !existsSync(resolve(artDir, `${c.art}.webp`))).map((c) => c.slug);
  assert.deepEqual(missing, [], `classic covers without painted art: ${missing.join(', ')}`);
});

test('every cover art file is painted key art, not a flat stand-in', async () => {
  const flat = [];
  for (const f of artFiles) {
    const unique = await measure(resolve(artDir, f));
    if (unique < MIN_UNIQUE_COLOURS) flat.push(`${f} (${unique} colours)`);
  }
  assert.deepEqual(flat, [], `These covers look like flat provisional scenes. Make them with ChatGPT image generation (docs/clases-3d/PLAYBOOK.md); if Chrome is offline, hold the class and ask Ale to turn Chrome on:\n${flat.join('\n')}`);
});
