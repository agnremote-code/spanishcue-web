// A1 lint, Phase 1 (docs/audits/a1-lint-scope-20261216.md §3). A1 is present
// tense across SpanishCue; this lint counts past forms (scripts/a1-past.mjs)
// in the A1 content of the 3D level files, the 3D listening files and the HR
// Crisis A1 tasks, and blocks regressions against a committed baseline.
//
// Every Spanish string gets a role:
// - P (production): the student says, writes or answers it (talk questions,
//   option lines the student picks, open listening questions and models,
//   HR hints, prompts and model answers). Past forms here are what the lint
//   guards.
// - R (receptive): everything else the student reads or hears. Receptive past
//   is allowed in narration, so R counts only warn.
// Roles come from a per-shape role map (a global key list mis-tags, e.g. HR
// `doc.lines[].t` is a document the student reads). `en`, ids, voices, moods
// and answers are skipped.
//
// Tiers:
// - error: an A1 HR rubric tag (`need`, `extra` or `must`) is «pasado»,
//   «condicional» or «subjuntivo» (three existing `extra` tags are listed in
//   RUBRIC_EXTRA_KNOWN and may only be removed); a file not in the baseline has P > 0 (every new A1 file starts
//   clean); a baselined file's P is above or below its baseline (below means
//   "lower the baseline", so the ratchet cannot drift back up silently); a
//   baselined R below its baseline (same reason); a baseline entry whose file
//   is gone or now has no past forms.
// - warn: R above its baseline, R > 0 in a file not in the baseline, -aba
//   imperfect candidates in P strings, keys the role map does not know.
//
// The lint never edits content. Content fixes are their own gated repairs.
// Country 3D worlds (app/*/mundo/contenido) are out of Phase 1 until the board
// decides whether country A1 is present-only; the other A1 shapes (Phase 3)
// need their own role maps.
//
// Usage: node scripts/a1-lint.mjs            report; exit 1 on any error
//        node scripts/a1-lint.mjs --verbose  also list every P hit
//        node scripts/a1-lint.mjs --update-baseline
//          rewrite the baseline, only downward: it refuses any increase and
//          any new file with P > 0.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { pastForms } from './a1-past.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const BASELINE_PATH = 'tests/fixtures/a1-lint-baseline.json';

// Per-file fixed formulas the level header permits. Each entry cites the line
// that allows it.
export const FIXED = {
  // scripts/check-boda.mjs (pastAtA1): «murió» is the one fixed chunk the scene
  // needs (Facundo's father), app/la-boda/levels/a1.mjs:377.
  'app/la-boda/levels/a1.mjs': ['murió'],
};
// Fixed phrases, removed from the text before matching, so the bare word still
// counts elsewhere (Martin, G4 12-21: «Rubén lo perdió» is not the formula).
export const FIXED_PHRASES = {
  // app/objetos-perdidos/levels/a1.mjs:1-3: «the past only in fixed formulas
  // («se me perdió», «anoche»)».
  'app/objetos-perdidos/levels/a1.mjs': [/(?<![\p{L}])se me perdió(?![\p{L}])/giu],
};

// HR rubric tags that are past, conditional or subjunctive targets
// (app/hr-crisis/evaluar.mjs tag names). A1 may not require or reward them.
const RUBRIC_DENY = new Set(['pasado', 'condicional', 'subjuntivo']);
// A1 tasks that reward «pasado» as an `extra` today (found by Martin, 12-21).
// Known content debt for a gated HR repair: this list may only shrink; a new
// entry fails, and an entry whose task no longer has it fails too.
export const RUBRIC_EXTRA_KNOWN = new Set(['m5-informe:pasado', 'm6-crisis:pasado', 'm6-mensaje:pasado']);

const SKIP = new Set(['en', 'mood', 'id', 'voice', 'country', 'name', 'answer', 'game', 'level', 'speakers', 'need', 'extra', 'must', 'min', 'kind', 'candidate', 's']);

// Role maps. `key` is the string's own key (or the key of the array holding
// it), `parent` the key above that.
const LEVEL_KNOWN = new Set(['title', 'line', 'line2', 'ask', 'dialogue', 'options', 'options2', 'say', 'reply', 'end', 'talk', 'words', 'es', 't', 'echo', 'q', 'drill', 'see', 'quiz', 'why', 'money', 'poles']);
const ROLES = {
  // Standard level shape and its variants (el-mundo-en-blanco and mas-alla
  // `options[].t`, gimnasio `drill[].say`, casinos `options2[].say`).
  level: ({ key, parent }) => (key === 'talk' || key === 'say' || (key === 't' && parent === 'options') ? 'P' : 'R'),
  // noche-abierta has its own shape: warm-up and discussion questions, the
  // student's help (starters, chunks), tasks and closings are production;
  // situations, roles, NPC lines, plaques and teacher notes are receptive.
  // `reply` is a writing task there and `hypothetical` a question the
  // student answers. Singular `prompt` stays R: it is the situation line
  // («Llegó la cuenta»), followed by its own questions in `prompts`.
  noche: ({ key }) => (['warmup', 'starters', 'chunks', 'task', 'task2', 'close', 'ask', 'ask2', 'followUps', 'prompts', 'reply', 'hypothetical'].includes(key) ? 'P' : 'R'),
  listening: ({ key, parent }) => (parent === 'open' && (key === 'q' || key === 'model') ? 'P' : 'R'),
  // HR: hints, the task prompt and the model answer are production; the
  // NPC's line, reactions and the documents the student reads are receptive.
  hr: ({ key, parent }) => (key === 'hints' || key === 'prompt' || (key === 'model' && parent === 'write') ? 'P' : 'R'),
};
const NOCHE_KNOWN = new Set(['premise', 'warmup', 'teacher', 'focus', 'starters', 'chunks', 'vocab', 'situation', 'text', 'ask', 'ask2', 'reply', 'role', 'label', 'detail', 'reveal', 'prompt', 'result', 'close', 'hubPrompt', 'says', 'followUps', 'task', 'pushback', 'task2', 'title', 'form', 'example', 'plaque', 'banned', 'wrong', 'wants', 'reason', 'change', 'prompts', 'hypothetical']);
const LISTENING_KNOWN = new Set(['title', 'place', 'context', 'lines', 'text', 'choice', 'q', 'options', 'open', 'model', 'glossary', 'word', 'meaning', 'gaps']);
const HR_KNOWN = new Set(['line', 'prompt', 'hints', 'write', 'model', 'good', 'part', 'options', 'react', 'say', 'doc', 'title', 'lines', 't', 'items', 'why']);

function levelFiles() {
  return readdirSync(join(ROOT, 'app'), { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(ROOT, 'app', d.name, 'levels', 'a1.mjs')))
    .map((d) => `app/${d.name}/levels/a1.mjs`).sort();
}
function listeningFiles() {
  return readdirSync(join(ROOT, 'app/escucha-3d/content'), { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(ROOT, 'app/escucha-3d/content', d.name, 'a1.json')))
    .map((d) => `app/escucha-3d/content/${d.name}/a1.json`).sort();
}
const HR_FILES = ['app/hr-crisis/misiones/m1-m2.mjs', 'app/hr-crisis/misiones/m3-m4.mjs', 'app/hr-crisis/misiones/m5-m6.mjs'];

// Walk every string under `value`, calling visit({ text, key, parent, path }).
// Dialogue tuples [castId, text] give only their text.
function walk(value, visit, key = '', parent = '', path = '') {
  if (SKIP.has(key)) return;
  if (Array.isArray(value)) {
    const tuple = key === 'dialogue';
    value.forEach((item, i) => {
      if (tuple && Array.isArray(item)) walk(item[1], visit, key, parent, `${path}[${i}]`);
      else walk(item, visit, key, parent, `${path}[${i}]`);
    });
  } else if (value && typeof value === 'object') {
    // { es, en } pairs take the key of the object holding them.
    if (typeof value.es === 'string' && Object.keys(value).every((k) => k === 'es' || k === 'en')) return walk(value.es, visit, key, parent, path);
    for (const [k, v] of Object.entries(value)) walk(v, visit, k, key, path ? `${path}.${k}` : k);
  } else if (typeof value === 'string' && value.trim()) visit({ text: value, key, parent, path });
}

// Each unit: { file, shape, data, known?, rubric? } where data is the A1 content.
export async function units() {
  const out = [];
  for (const file of levelFiles()) {
    const data = (await import(pathToFileURL(join(ROOT, file)))).default;
    out.push({ file, shape: file.startsWith('app/noche-abierta/') ? 'noche' : 'level', data, known: file.startsWith('app/noche-abierta/') ? NOCHE_KNOWN : LEVEL_KNOWN });
  }
  for (const file of listeningFiles()) out.push({ file, shape: 'listening', data: JSON.parse(readFileSync(join(ROOT, file), 'utf8')).items, known: LISTENING_KNOWN });
  for (const file of HR_FILES) {
    const mod = await import(pathToFileURL(join(ROOT, file)));
    const tasks = Object.values(mod).find(Array.isArray) ?? [];
    out.push({ file, shape: 'hr', data: tasks.map((task) => ({ [task.id]: task.levels?.A1 })), known: HR_KNOWN, // `must` sits on the level object (interview tasks), need/extra on `write`.
    rubric: tasks.map((task) => ({ id: task.id, write: { ...(task.levels?.A1?.write ?? {}), must: task.levels?.A1?.must ?? task.levels?.A1?.write?.must ?? [] } })) });
  }
  return out;
}

// Count P/R past-form tokens in one unit ({ file, shape, data, known?, rubric? }).
// Returns { counts: { P, R }, errors, warnings, hits }.
export function countUnit(unit) {
  const role = ROLES[unit.shape];
  const fixed = FIXED[unit.file] ?? [];
  const phrases = FIXED_PHRASES[unit.file] ?? [];
  let strings = 0;
  const counts = { P: 0, R: 0 };
  const hits = [];
  const errors = [];
  const warnings = [];
  const unknown = new Set();
  walk(unit.data, ({ text, key, parent, path }) => {
    // Scene / task ids at the top are object keys, not content keys; only
    // named keys below them are checked against the role map. `money` is a
    // map from casino amounts to lines.
    if (unit.known && key && parent !== 'money' && path.includes('.') && !unit.known.has(key)) unknown.add(key);
    const r = role({ key, parent });
    strings += 1;
    const scanned = phrases.reduce((t, re) => t.replace(re, ' '), text);
    for (const token of pastForms(scanned, fixed)) {
      counts[r] += 1;
      if (r === 'P') hits.push({ file: unit.file, path, token, text });
    }
    if (r === 'P') for (const m of String(text).matchAll(/(?<![\p{L}])(\p{L}{2,}aba[sn]?|\p{L}{2,}ábamos)(?![\p{L}])/giu)) {
      if (!/^(?:grab|acab)/i.test(m[1])) warnings.push(`${unit.file} ${path}: -aba candidate «${m[1]}» in a production string`);
    }
  });
  for (const key of unknown) warnings.push(`${unit.file}: key «${key}» is not in the ${unit.shape} role map (tagged R); add it to scripts/a1-lint.mjs`);
  const seenExtra = new Set();
  for (const { id, write } of unit.rubric ?? []) for (const field of ['need', 'extra', 'must']) for (const tag of write[field] ?? []) {
    if (!RUBRIC_DENY.has(tag)) continue;
    if (field === 'extra' && RUBRIC_EXTRA_KNOWN.has(`${id}:${tag}`)) { seenExtra.add(`${id}:${tag}`); continue; }
    errors.push(`${unit.file} ${id}: the A1 rubric ${field} has «${tag}»; A1 is present tense`);
  }
  if (unit.rubric) for (const entry of RUBRIC_EXTRA_KNOWN) {
    const [id] = entry.split(':');
    if (unit.rubric.some((t) => t.id === id) && !seenExtra.has(entry)) errors.push(`${unit.file} ${id}: «${entry}» is no longer in the A1 extra rubric; remove it from RUBRIC_EXTRA_KNOWN in scripts/a1-lint.mjs`);
  }
  return { counts, errors, warnings, hits, strings };
}

// Count every Phase 1 file. Returns { counts: { file: { P, R } }, errors, warnings, hits }.
export async function scan() {
  const counts = {};
  const hits = [];
  const errors = [];
  const warnings = [];
  for (const unit of await units()) {
    const one = countUnit(unit);
    hits.push(...one.hits); errors.push(...one.errors); warnings.push(...one.warnings);
    if (one.counts.P || one.counts.R) counts[unit.file] = one.counts;
  }
  return { counts, errors, warnings, hits };
}

export function readBaseline() {
  return JSON.parse(readFileSync(join(ROOT, BASELINE_PATH), 'utf8'));
}

// Compare counts with the baseline. Returns { errors, warnings }.
export function compare(counts, baseline) {
  const errors = [];
  const warnings = [];
  for (const [file, c] of Object.entries(counts)) {
    const b = baseline[file];
    if (!b) {
      if (c.P) errors.push(`${file}: ${c.P} past form(s) in production strings; a new A1 file must have none (run with --verbose to list them)`);
      if (c.R) warnings.push(`${file}: ${c.R} past form(s) in receptive strings (not in the baseline)`);
      continue;
    }
    if (c.P > b.P) errors.push(`${file}: production past forms rose from ${b.P} to ${c.P} (run with --verbose to list them)`);
    if (c.P < b.P) errors.push(`${file}: production past forms fell from ${b.P} to ${c.P}; lower the baseline (node scripts/a1-lint.mjs --update-baseline)`);
    if (c.R > b.R) warnings.push(`${file}: receptive past forms rose from ${b.R} to ${c.R}`);
    if (c.R < b.R) errors.push(`${file}: receptive past forms fell from ${b.R} to ${c.R}; lower the baseline (node scripts/a1-lint.mjs --update-baseline)`);
  }
  for (const file of Object.keys(baseline)) if (!counts[file]) {
    if (existsSync(join(ROOT, file))) errors.push(`${file}: now has no past forms; remove it from the baseline (node scripts/a1-lint.mjs --update-baseline)`);
    else errors.push(`${file}: in the baseline but the file is gone; remove it (node scripts/a1-lint.mjs --update-baseline)`);
  }
  return { errors, warnings };
}

// The downward-only rewrite. Returns the new baseline, or throws on a rise.
export function lowered(counts, baseline) {
  const next = {};
  const refused = [];
  for (const [file, c] of Object.entries(counts)) {
    const b = baseline[file];
    if (!b) {
      if (c.P) refused.push(`${file}: new file with P ${c.P}`);
      continue; // a new file's receptive count is only a warning, never baselined upward
    }
    if (c.P > b.P) refused.push(`${file}: P ${b.P} → ${c.P}`);
    next[file] = { P: Math.min(c.P, b.P), R: Math.min(c.R, b.R) };
    if (!next[file].P && !next[file].R) delete next[file];
  }
  if (refused.length) throw new Error(`--update-baseline only lowers counts; refused:\n  ${refused.join('\n  ')}`);
  return next;
}

export function formatBaseline(baseline) {
  const files = Object.keys(baseline).sort();
  return `{\n${files.map((f) => `  ${JSON.stringify(f)}: { "P": ${baseline[f].P}, "R": ${baseline[f].R} }`).join(',\n')}\n}\n`;
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const result = await scan();
  const baseline = readBaseline();
  if (args.has('--update-baseline')) {
    const next = lowered(result.counts, baseline);
    writeFileSync(join(ROOT, BASELINE_PATH), formatBaseline(next));
    console.log(`Baseline rewritten (downward only): ${Object.keys(next).length} files.`);
    return;
  }
  const cmp = compare(result.counts, baseline);
  const errors = [...result.errors, ...cmp.errors];
  const warnings = [...result.warnings, ...cmp.warnings];
  if (args.has('--verbose')) for (const h of result.hits) console.log(`P ${h.file} ${h.path}: «${h.token}» in «${h.text.slice(0, 80)}»`);
  for (const w of warnings) console.log(`warn: ${w}`);
  for (const e of errors) console.error(`error: ${e}`);
  const total = Object.values(baseline).reduce((t, c) => ({ P: t.P + c.P, R: t.R + c.R }), { P: 0, R: 0 });
  console.log(`A1 lint: ${Object.keys(result.counts).length} files with past forms; baseline ${Object.keys(baseline).length} files, P ${total.P}, R ${total.R}; ${errors.length} error(s), ${warnings.length} warning(s).`);
  if (errors.length) process.exitCode = 1;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
