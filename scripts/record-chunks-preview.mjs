// Hover preview of a «Learn with Chunks» class (public/conversation-previews/<id>.mp4) from the real
// engine: run scripts/qa-chunks-browser.mjs first, then five of its screens are cross-faded by ffmpeg.
// Usage: node scripts/qa-chunks-browser.mjs <slug> <dir> && node scripts/record-chunks-preview.mjs <slug> <dir>
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { CHUNKS } from '../app/clasicas-ui/chunks/series.mjs';
const [slug, dir] = process.argv.slice(2);
const { id } = CHUNKS.find((c) => c.slug === slug);
const shots = ['01-portada', '02-chunk-1', '05a-practica', '05c-repaso-dialogo', '06-charla'].map((n) => resolve(dir, `${slug}-${n}.png`));
const inputs = shots.flatMap((s) => ['-loop', '1', '-t', '2', '-i', s]);
let f = '';
let last = '[0:v]';
for (let i = 1; i < shots.length; i++) { const o = i === shots.length - 1 ? '[v]' : `[x${i}]`; f += `${last}[${i}:v]xfade=transition=fade:duration=0.4:offset=${(i * 1.6).toFixed(1)}${o};`; last = o; }
// 1440×900 screens → the top 1440×810 (16:9) → 640×360.
f += '[v]crop=1440:810:0:0,scale=640:360:flags=lanczos,format=yuv420p[out]';
const r = spawnSync('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex', f, '-map', '[out]', '-r', '24', '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-movflags', '+faststart', '-an', `public/conversation-previews/${id}.mp4`], { stdio: 'inherit' });
if (r.status) throw new Error(`ffmpeg failed ${slug}`);
console.log(id, slug, 'ok');
