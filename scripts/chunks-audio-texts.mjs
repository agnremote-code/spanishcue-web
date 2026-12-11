// Every fixed line a «Learn with Chunks» class can read aloud, with the voice that reads it
// (2026-12-10). Same sprite pipeline as «Habla ya»: scripts/generate-habla-ya-audio.py writes
// public/audio/habla-ya/<slug>-N.mp3 and public/datos/habla-ya-voz/<slug>.json.
//   node --experimental-strip-types scripts/chunks-audio-texts.mjs <slug> > /tmp/<slug>.json
import { cleanSpoken } from '../app/clasicas-ui/chunks/voz.ts';
import { fill, spokenChunk, unmark } from '../app/clasicas-ui/chunks/types.ts';

const slug = process.argv[2];
const { CONTENT: c } = await import(`../app/${slug}/content/index.mjs`);
const out = new Map();
const add = (text, voice = 'f') => { const k = text && cleanSpoken(text); if (k && /[\p{L}\p{N}]/u.test(k) && !out.has(k)) out.set(k, voice); };
for (const l of c.dialogo.lineas) add(unmark(l.es), c.dialogo.voces[l.quien] ?? 'f');
for (const k of c.chunks) {
  add(spokenChunk(k.es));
  for (const e of k.ejemplos) add(e.es, 'm');
  for (const h of k.huecos ?? []) add(fill(k.es, h.es));
  // 2026-12-11: practice cards, the question each chunk answers and its model answer.
  for (const p of k.practica ?? []) add(p.di.es);
  if (k.pregunta) { add(k.pregunta.es, 'm'); add(k.pregunta.modelo.es); }
}
for (const b of c.bloques ?? []) for (const l of b.lineas) add(unmark(l.es), b.voces[l.quien] ?? 'f');
for (const q of c.preguntas ?? []) { add(q.es, 'm'); if (q.modelo) add(q.modelo.es); }
for (const a of c.arma) add(a.es.split('|').map((p) => p.trim()).join(' '));
for (const q of c.completa) add(q.opciones[q.ok]);
console.log(JSON.stringify([...out].map(([text, voice]) => ({ text, voice }))));
