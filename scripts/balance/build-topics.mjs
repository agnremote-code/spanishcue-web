// Builds app/balance-2026/topics.json: every grammar-course unit (curriculum order) with a short
// student-facing intro taken from the live lesson subtitle. Run: node scripts/balance/build-topics.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const cur = readFileSync('app/grammar-classroom/curriculum.ts', 'utf8');
const rows = [...cur.matchAll(/\["(G\d+)",(\d+),"(A0|A1|A2|B1|B2|C1|C2)","([^"]+)","([^"]+)","([^"]+)"/g)]
  .map(m => ({ code: m[1], id: Number(m[2]), level: m[3], category: m[4], title: m[5], path: m[6] }));
const dir = 'app/grammar-classroom/live/lessons';
const subtitles = new Map();
for (const f of readdirSync(dir)) {
  const src = readFileSync(`${dir}/${f}`, 'utf8');
  const id = src.match(/\n\s*id:\s*(\d+),/)?.[1];
  const sub = src.match(/\n\s*subtitle:\s*'((?:[^'\\]|\\.)*)'/)?.[1] ?? src.match(/\n\s*subtitle:\s*"((?:[^"\\]|\\.)*)"/)?.[1];
  if (id && sub) subtitles.set(Number(id), sub.replace(/\\'/g, "'").replace(/\*\*/g, ''));
}
const missing = rows.filter(r => !subtitles.has(r.id));
if (missing.length) console.error('Missing subtitle:', missing.map(r => `${r.code}/${r.id}`).join(' '));
// English for the EN switch: scripts/balance/en-*.json, keyed by course code → [title, intro].
const english = Object.assign({}, ...readdirSync('scripts/balance').filter(f => /^en-\d+\.json$/.test(f)).sort()
  .map(f => JSON.parse(readFileSync(`scripts/balance/${f}`, 'utf8'))));
const noEnglish = rows.filter(r => !english[r.code]);
if (noEnglish.length) { console.error('Missing English:', noEnglish.map(r => r.code).join(' ')); process.exitCode = 1; }
const topics = rows.map(r => ({ ...r, intro: subtitles.get(r.id) ?? '', titleEn: english[r.code]?.[0] ?? '', introEn: english[r.code]?.[1] ?? '' }));
writeFileSync('app/balance-2026/topics.json', JSON.stringify(topics, null, 0).replace(/\},\{/g, '},\n{') + '\n');
console.log(`${topics.length} topics, ${topics.length - missing.length} with intro`);
