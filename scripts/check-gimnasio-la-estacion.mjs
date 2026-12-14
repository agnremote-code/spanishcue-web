// Checks the conversation scenes of Gimnasio La Estación for every level:
// all 18 circles, three answers with their own reaction, consequence and
// mood, five different open questions about the student's life, words, level
// length and neutral Spanish. Usage: node scripts/check-gimnasio-la-estacion.mjs [level]
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { CAST, LEVEL_IDS, MOODS, SCENE_WORDS, STORY, STORY_IDS } from '../app/gimnasio-la-estacion/story.mjs';
import { scanSource } from './neutral-spanish.mjs';
import { siteRepeats } from './gimnasio-questions.mjs';

const words = (text) => (String(text).match(/[\p{L}\p{N}]+/gu) ?? []).length;
// Questions that stay in the gym (its places and names): at most two of five per scene.
export const TRAVEL = /monteclaro|la estación|estación del norte|rosalía|locomotora|inés|marcelo/i;


// Ale's rule: no question the student already answered in another class.
// Every talk question, listening open question and guest question of Gimnasio La Estación
// is looked up, word for word, in the source of every other class in app/.
const OWN = /(^|\/)(gimnasio-la-estacion|escucha-3d\/content\/gimnasio)(\/|$)/;
export function otherClassSources(root = 'app') {
  const files = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (OWN.test(path) || name === 'node_modules') continue;
      const stat = statSync(path);
      if (stat.isDirectory()) walk(path);
      else if (/\.(mjs|js|ts|tsx|json)$/.test(name) && stat.size < 3e6) files.push([path, readFileSync(path, 'utf8')]);
    }
  };
  walk(root);
  return files;
}
export function crossClassDuplicates(questions, sources = otherClassSources()) {
  const out = [];
  for (const [q, where] of questions) {
    if (q.length <= 12) continue;
    const hit = sources.find(([, text]) => text.includes(q));
    if (hit) out.push(`${where}: «${q}» already exists in ${hit[0]}; write a question of this class`);
  }
  return out;
}


// A listening question must need the audio: its right answer is never already
// written in the item's title or context (which the student reads first).
const normL = (t) => String(t ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const LEAD = /^(?:(?:es|son|un|una|unos|unas|el|la|los|las|lo|en|de|del|al|a|porque|que|su|sus|con|por|para|muy)\s+)+/;
const FUNCTION = new Set('para pero como porque cuando donde desde hasta sobre entre todo toda todos todas esta este esto estos estas solo sola mucho mucha muchos muchas poco poca otro otra otros otras tiene tienen tenia quiere quieren hace hacen algo nada nadie ella ellos ellas usted ustedes nunca siempre ahora antes despues tambien porque mismo misma cada vez veces dice dicen decir puede pueden estar esta estan sido eran fue fueron hacer tener'.split(' '));
export function givenAway(level, file) {
  const out = [];
  for (const item of file.items) {
    const seen = ` ${normL(item.title)} ${normL(item.context)} `;
    for (const c of item.choice ?? []) {
      const o = c.options[c.answer];
      const full = normL(typeof o === 'string' ? o : o?.es), bare = full.replace(LEAD, ''), key = bare.length >= 4 ? bare : full;
      if (key.length >= 3 && seen.includes(` ${key} `)) out.push(`${level} listening ${item.id}: the answer «${typeof o === 'string' ? o : o?.es}» to «${c.q}» is already in the title or context`);
      // Its key content word (the longest word of the answer) is not there either.
      const content = (bare.match(/\p{L}{5,}/gu) ?? []).sort((a, b) => b.length - a.length)[0];
      if (content && seen.includes(` ${content} `)) out.push(`${level} listening ${item.id}: the key word «${content}» of the answer to «${c.q}» is already in the title or context`);
      // Any content word of 4+ letters that only the key has, and that the student already read in
      // the title, the context or the question itself, points at the key.
      const others = c.options.filter((_, i) => i !== c.answer).map((x) => ` ${normL(typeof x === 'string' ? x : x?.es)} `).join(' ');
      const read = `${seen} ${normL(c.q)} `;
      for (const w of new Set(full.match(/\p{L}{4,}/gu) ?? [])) {
        if (FUNCTION.has(w) || w === content || others.includes(` ${w} `)) continue;
        if (read.includes(` ${w} `)) out.push(`${level} listening ${item.id}: «${w}» in the answer to «${c.q}» is only in the key and already in the title, context or question`);
      }
    }
  }
  return out;
}

// Listening multiple choice: the right answer must not give itself away by
// being the longest option, nor sit in a fixed position.
export function choiceBalance(level, file) {
  const out = [];
  const choices = file.items.flatMap((item) => (item.choice ?? []).map((c) => ({ ...c, id: item.id })));
  if (!choices.length) return out;
  const text = (o) => (typeof o === 'string' ? o : o?.es ?? '');
  const longest = choices.filter((c) => { const len = c.options.map((o) => text(o).length); return len[c.answer] === Math.max(...len); }).length;
  if (longest / choices.length > 0.4) out.push(`${level} listening: the right answer is the longest option in ${longest} of ${choices.length} questions (max 40%)`);
  const rank = (c) => { const len = c.options.map((o) => text(o).length); const sorted = [...len].sort((x, y) => x - y); return { len, sorted, key: len[c.answer] }; };
  const middle = choices.filter((c) => { const r = rank(c); return r.key === r.sorted[1] && r.key !== r.sorted[0] && r.key !== r.sorted[2]; }).length;
  const shortest = choices.filter((c) => { const r = rank(c); return r.key === r.sorted[0]; }).length;
  if (middle / choices.length > 0.4) out.push(`${level} listening: the right answer is the middle-length option in ${middle} of ${choices.length} questions (max 40%)`);
  if (shortest / choices.length < 0.25) out.push(`${level} listening: the right answer is the shortest option in only ${shortest} of ${choices.length} questions (min 25%)`);
  if (shortest / choices.length > 0.4) out.push(`${level} listening: the right answer is the shortest option in ${shortest} of ${choices.length} questions (max 40%)`);
  // An option with a comma (a longer, explained answer) is the key about a third of the time, never always or never.
  const comma = choices.flatMap((c) => c.options.map((o, i) => ({ comma: text(o).includes(','), key: i === c.answer }))).filter((o) => o.comma);
  if (comma.length >= 4) { const share = comma.filter((o) => o.key).length / comma.length; if (share < 0.25 || share > 0.45) out.push(`${level} listening: options with a comma are the key in ${Math.round(share * 100)}% of cases (${comma.length} such options; 25–45%)`); }
  for (const c of choices) { const r = rank(c); c.options.forEach((o, i) => { if (i !== c.answer && r.len[i] < 0.45 * r.key) out.push(`${level} listening ${c.id}: distractor «${text(o)}» is under 45% of the key's length; it gives the key away`); }); }
  const pos = choices.map((c) => c.answer);
  for (let k = 0; k < 3; k++) { const share = pos.filter((p) => p === k).length / pos.length; if (share < 0.2 || share > 0.4) out.push(`${level} listening: answer position ${k} used in ${Math.round(share * 100)}% of questions (20–40%)`); }
  const patterns = new Map();
  for (const item of file.items) { const p = (item.choice ?? []).map((c) => c.answer).join(''); patterns.set(p, (patterns.get(p) ?? 0) + 1); }
  for (const [p, n] of patterns) if (n > 3) out.push(`${level} listening: ${n} items share the answer pattern ${p} (at most 3)`);
  // From C1, every item asks at least two inference questions (intention, irony, what is implied).
  if (level === 'C1' || level === 'C2') for (const item of file.items) { const n = (item.choice ?? []).filter((c) => c.infer === true).length; if (n < 2) out.push(`${level} listening ${item.id}: needs at least 2 inference questions (infer: true), has ${n}`); }
  for (const period of [1, 2, 3, 4, 6]) if (pos.every((p, i) => i < period || p === pos[i - period])) out.push(`${level} listening: answer positions repeat every ${period} questions`);
  return out;
}

// The student has no gender: nothing addressed to them, or said by them, is
// masculine or feminine, and no «solo o sola» doublets anywhere.
const ADJ = '(?:tranquil|nervios|content|preparad|cansad|desconectad|list|segur|orgullos|enfadad|aburrid|emocionad|preocupad|agobiad|perdid|maread|asustad|enamorad|obligad|acompañad|equivocad|sol|sorprendid|avergonzad|celos|santo|dormid|despiert|ocupad|harto|hart|valiente\\b|loc|tímid|timid|callad|sincer|honest|generos|egoíst|egoist|celos|libre\\b|culpable\\b|contento|solit)';
const YOU = '(?:estás|estabas|estuviste|estarías|estarás|estés|estuvieras|eres|fuiste|eras|serías|seas|fueras|sientes|sentías|sentiste|sentirte|te sientes|te sentiste|te sentías|te sentirías|te sientas|te pones|te pone|te ponen|te ponía|te puso|te quedas|te quedaste|quedarte|te ves|te veías|pareces|parecías|vas|ibas|viajas|viajabas|vives|vivías|sigues|te quedes|estar|sentirse|quedarse|ponerse|eres tan|tú)';
const ME = '(?:estoy|estaba|estuve|estaría|me siento|me sentí|me sentía|me sentiría|me pongo|me pone|me ponen|me puso|me ponía|me quedo|me quedé|soy|era|fui|sería|voy|iba|viajo|vivo|sentirme|ponerme|quedarme)';
const ADV = '(?:\\s+(?:muy|tan|más|menos|un poco|bastante|demasiado|algo|siempre|nunca|todavía|ya|tranquilamente|hoy))*[:,]?';
const genderRe = (link) => new RegExp(`(?<!\\p{L})${link}${ADV}\\s+${ADJ}(?:o|a|os|as)?(?!\\p{L})`, 'iu');
const YOU_RE = genderRe(YOU), ME_RE = genderRe(ME);
// «A riesgo de parecer atrevido», «aunque parezca exagerada»: an adjective after parecer said by the student.
const SEEM_RE = /(?<!\p{L}|(?:le|les|te|me|nos|lo|la|los|las)\s)(?:parecer|parezca|parezco|parecería|pareciera|parecía|parecí)(?:\s+(?:un poco|muy|tan|demasiado|algo|más|menos))?\s+(?!un\b|una\b|que\b|mentira\b|broma\b|idea\b|locura\b)\p{L}{3,}[oa]s?(?=[\s,.;:!?…]|$)/iu;
// «Las tres ríen» in a scene where the student is the third: a number that counts the student must not take a gender.
export function countsStudent(text, castSize) {
  const words = { dos: 2, tres: 3, cuatro: 4 };
  const m = String(text ?? '').match(/(?<!\p{L}|(?:a|son|de|desde|hasta|hacia|sobre|entre)\s)(?:las|los)\s+(dos|tres|cuatro)(?!\p{L})(?!\s+personas)/iu);
  // «Las dos» about a mother and her daughter, or «las dos manos», is not about the student.
  if (!m || /(?<!\p{L})(?:hija|madre|manos|mujeres|partes|fotografías|letras)(?!\p{L})/iu.test(String(text))) return null;
  return words[m[1].toLowerCase()] === castSize + 1 ? m[0] : null;
}
const DOUBLET = /(?<!\p{L})(\p{L}{3,})o(s?) (?:o|y|u) \1a\2(?!\p{L})|(?<!\p{L})(\p{L}{3,})a(s?) (?:o|y|u) \3o\4(?!\p{L})|(?<!\p{L})(?:ti|tú) mism[oa] o (?:de )?(?:ti|tú) mism[oa]|\p{L}o\/a\b|\p{L}\(a\)|\p{L}@/iu;
const NOUN_YOU = /(?<!\p{L})(?:eres|eras|fuiste|serías|seas|pareces|parecías)\s+(?:todo\s+)?(?:un|una)\s+\p{L}+/iu;
const TOGETHER = /(?<!\p{L})\p{L}+(?:emos|amos|imos)\s+(?:tú y yo\s+)?junt(?:a|o)s(?!\p{L})|(?<!\p{L})(?:vamos|vayamos|bajemos|subamos)\s+junt(?:a|o)s(?!\p{L})/iu;
// Neutral Spanish uses «ustedes»: no vosotros forms anywhere (Dieciséis/veintiséis are numbers, not verbs).
export const VOSOTROS = /(?<!\p{L})(?:vosotr[oa]s|vuestr[oa]s?|os|mirad|volved|haced|venid|escuchad|decid|pensad|traed|poned|tened|esperad|callad|corred|sentaos|callaos|\p{L}+(?:áis|éis))(?!\p{L})/iu;
const NUMBER_EIS = /(?<!\p{L})(?:dieciséis|veintiséis)(?!\p{L})/giu;
// A role or a greeting that gives the student a gender: «como si fueras su abogado», «bienvenida a…».
const ROLE_YOU = /(?<!\p{L})como si fueras\s+(?:su|un|una|el|la|mi|tu)\s+\p{L}+|(?<!\p{L})bienvenid[oa]s?\s+a(?!\p{L})/iu;
// The student works the reception desk: never «el nuevo / la nueva», «el recepcionista / la recepcionista»,
// «empleado/a», «nuevo compañero», «chico/chica de recepción», addressed or described.
export const NEWBIE = /(?<!\p{L})(?:el|la|al|del|un|una)\s+nuev[oa](?!\s+(?:turno|conserje|relojero|reloj|pasador|portátil|lista|maleta|propósito|novia|novio|día|año|máquina|cita|vecina|vecino)(?!\p{L}))(?!\p{L})|(?<!\p{L})(?:eres|es|soy|era)\s+(?:muy\s+)?nuev[oa](?!\p{L})|(?<!\p{L})(?:el|la|al|del|un|una)\s+recepcionista(?!\p{L})|(?<!\p{L})emplead[oa]s?(?!\p{L})|(?<!\p{L})nuev[oa]s?\s+(?:compañer|trabajador|ayudante|chic)\p{L}*|(?<!\p{L})(?:chic[oa]|muchach[oa])\s+de\s+(?:la\s+)?recepción/iu;
// Words that give the student a gender when said to them: «amigo», «hermano», «guapo», «querida», «mijo», «campeón».
export const PET = /(?<!\p{L})(?:amig[oa]|herman[oa]|guap[oa]|querid[oa]|cariño mí[oa]|mij[oa]|campe[oó]n[a]?|jefe|jefa|socio|socia|maestro|maestra|chaval|chavala|muchach[oa]|niñ[oa])(?!\p{L})/iu;
// The scene's vocabulary list only names words the scene really uses: every
// content word of each entry must appear in the scene (line, dialogue, ask,
// options, talk), by its stem, so inflections and reflexive verbs still match
// («mecerse» → «se mece», «agrietado» → «agrietadas»).
const STOP = new Set(['el', 'la', 'los', 'las', 'lo', 'un', 'una', 'de', 'del', 'al', 'a', 'en', 'por', 'con', 'que', 'y', 'o', 'mi', 'tu', 'su', 'se', 'sin', 'para']);
const norm = (t) => String(t ?? '').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export function wordStem(token) {
  let w = norm(token).replace(/(?:se|me|te)$/u, (m, i, s) => (/(?:ar|er|ir)(?:se|me|te)$/u.test(s) ? '' : m));
  if (/(?:ar|er|ir)$/u.test(w) && w.length >= 5) w = w.slice(0, -2);
  else if (/(?:ar|er|ir)$/u.test(w)) return w;
  else w = w.replace(/(?:es|os|as|o|a|e|s)$/u, '');
  return w;
}
// A scene token matches when it starts with a stem variant and adds at most a seven-letter
// ending (inflection, participle, enclitic), so «domar» is not found in «domesticaban».
// Stem-changing and irregular verbs: «hervir» → hierve, «pedir» → pide, «poder» → puede, «dar» → dio.
const IRREGULAR = { dar: ['da', 'di', 'doy'], ver: ['ve', 'vi'], ser: ['es', 'er', 'fu', 'so', 'sea'], caer: ['cae', 'cai', 'cay'], ten: ['tien', 'tuv'], ir: ['va', 'fu', 'ib'], hac: ['hic', 'hiz', 'har'], dec: ['dic', 'dij', 'dir'] };
export function stemVariants(st) {
  const out = new Set([st, ...(IRREGULAR[st] ?? [])]);
  const i = st.lastIndexOf('e'), j = st.lastIndexOf('o');
  if (i > 0) { out.add(st.slice(0, i) + 'ie' + st.slice(i + 1)); out.add(st.slice(0, i) + 'i' + st.slice(i + 1)); }
  if (j > 0) out.add(st.slice(0, j) + 'ue' + st.slice(j + 1));
  const u = st.lastIndexOf('u');
  if (u > 0) out.add(st.slice(0, u) + 'ue' + st.slice(u + 1));
  if (/c$/u.test(st)) { out.add(st.slice(0, -1) + 'zc'); out.add(st.slice(0, -1) + 'z'); out.add(st.slice(0, -1) + 'qu'); }
  if (/g$/u.test(st)) { out.add(st + 'u'); out.add(st.slice(0, -1) + 'j'); }
  if (/z$/u.test(st)) out.add(st.slice(0, -1) + 'c');
  return [...out];
}
export function missingWords(level, content) {
  const a0 = level === 'A0';
  const es = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v.es : v) ?? '';
  const out = [];
  for (const [id, s] of Object.entries(content ?? {})) {
    const text = [s.line, s.ask, ...(s.dialogue ?? []).map((d) => d[1]), ...(s.options ?? []).flatMap((o) => [o.say, o.reply, o.end]), ...(s.talk ?? [])].map(es).join(' ');
    const tokens = (norm(text).match(/\p{L}+/gu) ?? []);
    for (const entry of s.words ?? []) {
      const label = es(entry).replace(/\([^)]*\)/gu, ' ');
      const content = (norm(label).match(/\p{L}+/gu) ?? []).filter((t) => !STOP.has(t));
      const miss = content.filter((t) => {
        // Short words («par», «pico») must appear whole (or plural) unless they are listed irregular verbs.
        if (t.length <= 4 && !IRREGULAR[t]) return ![t, `${t}s`, `${t}es`, ...(/[oa]$/u.test(t) ? ['o', 'a', 'os', 'as'].map((e) => t.slice(0, -1) + e) : [])].some((v) => tokens.includes(v));
        const vs = stemVariants(wordStem(t));
        return !tokens.some((w) => vs.some((v) => w.startsWith(v) && w.length - v.length <= 7));
      });
      if (miss.length) out.push(`${level} ${id}: vocabulary «${es(entry)}» is not in the scene (${miss.join(', ')})`);
    }
    void a0;
  }
  return out;
}
// kind 'you': addressed to the student; 'me': said by the student; 'reply': an answer to the student;
// 'npc': narration or a line between characters (only «tú» lines count); 'scene': characters talking among themselves.
export function genderProblems(text, kind) {
  const t = String(text ?? '');
  const out = [];
  if (DOUBLET.test(t)) out.push('o/a doublet');
  if (VOSOTROS.test(t.replace(NUMBER_EIS, ''))) out.push(`vosotros «${t.replace(NUMBER_EIS, '').match(VOSOTROS)[0]}»`);
  if (NEWBIE.test(t)) out.push(`gendered «${t.match(NEWBIE)[0]}» (the student is «quien está en recepción» or «la persona de recepción»)`);
  if (kind === 'scene') return out;
  if (kind === 'reply' && /^[^.!?]*(?:,\s*|¡)(?:amig[oa]|herman[oa]|guap[oa]|querid[oa]|mij[oa]|campe[oó]n|chaval|chavala|muchach[oa]|niñ[oa])(?:[,.!?]|$)/iu.test(t)) out.push(`gendered address «${t.match(PET)?.[0]}» to the student`);
  if ((kind === 'you' || kind === 'reply') && ROLE_YOU.test(t)) out.push(`gendered «${t.match(ROLE_YOU)[0]}»`);
  if (kind !== 'npc' || /(?<!\p{L})tú(?!\p{L})/iu.test(t)) { if (YOU_RE.test(t)) out.push(`gendered «${t.match(YOU_RE)[0]}»`); }
  if (kind === 'npc') return out;
  if (NOUN_YOU.test(t)) out.push(`gendered «${t.match(NOUN_YOU)[0]}»`);
  if (kind === 'me' && ME_RE.test(t)) out.push(`gendered «${t.match(ME_RE)[0]}»`);
  if (kind === 'me' && SEEM_RE.test(t)) out.push(`gendered «${t.match(SEEM_RE)[0]}»`);
  if (TOGETHER.test(t)) out.push(`gendered «${t.match(TOGETHER)[0]}»`);
  return out;
}
// Every text of the class with the role it plays for the student.
export function studentTexts(level, content) {
  const a0 = level === 'A0';
  const es = (v) => (a0 && v && typeof v === 'object' ? v.es : v) ?? '';
  const out = [];
  for (const [id, s] of Object.entries(content ?? {})) {
    out.push([`${level} ${id} line`, es(s.line), 'npc'], [`${level} ${id} ask`, es(s.ask), 'you']);
    for (const [who, line] of s.dialogue ?? []) out.push([`${level} ${id} dialogue ${who}`, es(line), 'npc']);
    (s.options ?? []).forEach((o, i) => out.push([`${level} ${id} option ${i} say`, es(o.say), 'me'], [`${level} ${id} option ${i} reply`, es(o.reply), 'reply'], [`${level} ${id} option ${i} end`, es(o.end), 'npc']));
    (s.talk ?? []).forEach((q, i) => out.push([`${level} ${id} talk ${i}`, es(q), 'you']));
  }
  return out;
}
export function listeningTexts(level, file) {
  const out = [];
  for (const item of file.items) {
    out.push([`${level} listening ${item.id} title`, item.title, 'scene'], [`${level} listening ${item.id} context`, item.context, 'scene']);
    if (item.gaps) out.push([`${level} listening ${item.id} gaps`, String(item.gaps).replace(/[\[\]]/g, ''), 'scene']);
    for (const l of item.lines ?? []) out.push([`${level} listening ${item.id} line`, l.text, 'scene']);
    for (const c of item.choice ?? []) { out.push([`${level} listening ${item.id} choice`, c.q, 'you']); for (const o of c.options) out.push([`${level} listening ${item.id} option`, typeof o === 'string' ? o : o.es, 'scene']); }
    for (const o of item.open ?? []) out.push([`${level} listening ${item.id} open`, o.q, 'you'], [`${level} listening ${item.id} model`, o.model, 'me']);
  }
  return out;
}
export function inviteTexts(INVITADOS) {
  const out = [];
  for (const [key, p] of Object.entries(INVITADOS)) {
    out.push([`invitados ${key} basic`, p.basic?.es, 'npc'], [`invitados ${key} mid`, p.mid, 'npc'], [`invitados ${key} high`, p.high, 'npc']);
    out.push([`invitados ${key} basicAsk`, p.basicAsk?.es, 'you'], [`invitados ${key} midAsk`, p.midAsk, 'you'], [`invitados ${key} highAsk`, p.highAsk, 'you']);
  }
  return out;
}
// From B1, questions are open: no «¿A o B?» choices.
export const EITHER_OR = /^¿[^?]*\s(?:o|u)\s[^?]*\?$/u;
const bag = (t) => new Set(String(t).toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/\p{L}{3,}/gu) ?? []);
export function jaccard(a, b) { const x = bag(a), y = bag(b); const inter = [...x].filter((w) => y.has(w)).length; return inter / (new Set([...x, ...y]).size || 1); }
// C2 is not C1 with fancier words: the same talk question at the same place may share at most 30% of its words.
export function c1c2Overlap(c1, c2) {
  const out = [];
  for (const id of Object.keys(c2 ?? {})) (c2[id].talk ?? []).forEach((q, i) => { const j = jaccard(c1?.[id]?.talk?.[i] ?? '', q); if (j >= 0.3) out.push(`C2 ${id} talk ${i}: shares ${Math.round(j * 100)}% of its words with C1 (max 30%); give C2 its own task`); });
  // The scene itself too: the comet tells it in its own words, not C1's text with synonyms.
  const sceneText = (s) => [s?.title, s?.line, s?.ask, ...(s?.dialogue ?? []).map((d) => d[1]), ...(s?.options ?? []).flatMap((o) => [o.say, o.reply, o.end])].join(' ');
  for (const id of Object.keys(c2 ?? {})) { const j = jaccard(sceneText(c1?.[id]), sceneText(c2[id])); if (j >= 0.3) out.push(`C2 ${id} scene: shares ${Math.round(j * 100)}% of its words with C1 (max 30%); retell it in El Reloj voice; La Vieja's voice`); }
  const all = (lv) => Object.values(lv ?? {}).map(sceneText).join(' ');
  const g = jaccard(all(c1), all(c2)); if (g >= 0.3) out.push(`C2: all scenes together share ${Math.round(g * 100)}% of their words with C1 (max 30%)`);
  // C2 has its own voice: La Torre, the clock tower of 1866, narrates every scene.
  for (const id of Object.keys(c2 ?? {})) if (!(c2[id].dialogue ?? []).some((d) => d[0] === '*El Reloj')) out.push(`C2 ${id}: El Reloj (the big station clock) must speak; C2 is told in its voice`);
  return out;
}

// The clock: a time the scene states («son las dos y veinte», «a las ocho y veinte» in the narration)
// is the scene's own time in STORY, give or take fifteen minutes; a narration may also open with the bare time («Las once y cuarto.»).
const HOURS = { una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12 };
const MINUTES = { 'en punto': 0, 'y cinco': 5, 'y diez': 10, 'y cuarto': 15, 'y quince': 15, 'y veinte': 20, 'y veinticinco': 25, 'y media': 30, 'y treinta': 30, 'y cuarenta': 40, 'y cuarenta y cinco': 45, 'y cincuenta': 50, 'menos veinticinco': -25, 'menos veinte': -20, 'menos cuarto': -15, 'menos diez': -10, 'menos cinco': -5 };
const CLOCK = new RegExp(`(?<!\\p{L})(son|es|a)\\s+la(?:s)?\\s+(${Object.keys(HOURS).join('|')})(?:\\s+(${Object.keys(MINUTES).sort((a, b) => b.length - a.length).join('|')}))?(?!\\p{L})`, 'giu');
export function clockProblems(text, time, narration) {
  const out = [];
  if (!time) return out;
  const [h, m] = time.split(':').map(Number), at = (h % 12) * 60 + m;
  const opening = narration ? String(text ?? '').match(new RegExp(`^(?:las?\\s+)?(${Object.keys(HOURS).join('|')})(?:\\s+(${Object.keys(MINUTES).sort((a, b) => b.length - a.length).join('|')}))?[.,]`, 'iu')) : null;
  if (/^mediod[ií]a\b|^a media (?:tarde|mañana)|^a primera hora|^pasadas las/iu.test(String(text ?? '').trim()) && narration) out.push(`«${String(text).trim().split(/[,.]/)[0]}» is vague; open with the scene's time ${time}`);
  const hits = [...String(text ?? '').matchAll(CLOCK)];
  if (opening) hits.push([opening[0], 'son', opening[1], opening[2]]);
  for (const hit of hits) {
    if (hit[1].toLowerCase() === 'a' && !narration) continue; // «el lunes a las once» is an appointment, not now
    const said = (HOURS[hit[2].toLowerCase()] % 12) * 60 + (MINUTES[(hit[3] ?? 'en punto').toLowerCase()] ?? 0);
    const d = Math.min(Math.abs(said - at), 720 - Math.abs(said - at));
    if (d > 15) out.push(`«${hit[0]}» is ${d} minutes away from the scene's time ${time}`);
  }
  return out;
}

export function checkLevel(level, content) {
  const out = [];
  const bad = (where, message) => out.push(`${level} ${where}: ${message}`);
  const a0 = level === 'A0';
  const isText = (v) => typeof v === 'string' && v.trim().length > 0;
  const bi = (v) => a0 ? Boolean(v && isText(v.es) && isText(v.en)) : isText(v);
  const es = (v) => (a0 ? v?.es : v) ?? '';
  // A0 and A1 keywords are bilingual { es, en }; from A2 up they are plain Spanish.
  const pair = (v) => Boolean(v && isText(v.es) && isText(v.en));
  const word = (v) => (a0 || level === 'A1') ? pair(v) : isText(v);
  const ids = Object.keys(content ?? {});
  if (ids.join() !== STORY_IDS.join()) bad('', `scenes must be exactly ${STORY_IDS.join(', ')} in that order (got ${ids.join(', ')})`);
  const titles = new Set(); const questions = new Map();
  for (const story of STORY) {
    const s = content?.[story.id];
    const at = story.id;
    if (!s) continue;
    for (const key of ['title', 'line', 'ask']) if (!bi(s[key])) bad(at, `${key} missing${a0 ? ' or not { es, en }' : ''}`);
    if (titles.has(es(s.title))) bad(at, `title «${es(s.title)}» repeats`); titles.add(es(s.title));
    const dialogue = Array.isArray(s.dialogue) ? s.dialogue : [];
    if (dialogue.length < 2 || dialogue.length > 7) bad(at, 'dialogue needs 2 to 7 lines');
    for (const entry of dialogue) {
      if (!Array.isArray(entry) || !(CAST[entry[0]] || /^\*\S/.test(entry[0] ?? '')) || !bi(entry[1])) bad(at, `dialogue line ${JSON.stringify(entry).slice(0, 60)} needs [castId, text]`);
    }
    if (!dialogue.some((d) => d[0] === story.cast[0])) bad(at, `${story.cast[0]} must speak in the dialogue`);
    const n = words(es(s.line)) + dialogue.reduce((t, d) => t + words(es(d[1])), 0) + words(es(s.ask));
    const [min, max] = SCENE_WORDS[level];
    if (n < min || n > max) bad(at, `${n} words in line + dialogue + ask; ${level} needs ${min}–${max}`);
    const options = Array.isArray(s.options) ? s.options : [];
    if (options.length !== 3) bad(at, 'needs exactly 3 options');
    for (const o of options) {
      for (const key of ['say', 'reply', 'end']) if (!bi(o?.[key])) bad(at, `option ${key} missing`);
      if (!MOODS.includes(o?.mood)) bad(at, `option mood must be one of ${MOODS.join(', ')}`);
    }
    if (new Set(options.map((o) => es(o?.say))).size !== options.length) bad(at, 'options repeat');
    if (new Set(options.map((o) => es(o?.end))).size !== options.length) bad(at, 'each option needs its own consequence (end)');
    if (new Set(options.map((o) => o?.mood)).size < 2) bad(at, 'use at least two different moods');
    const talk = Array.isArray(s.talk) ? s.talk : [];
    if (talk.length !== 5) bad(at, 'needs exactly 5 talk questions');
    for (const q of talk) {
      if (!bi(q)) { bad(at, 'talk question missing'); continue; }
      if (!/\?\s*$/.test(es(q))) bad(at, `talk «${es(q)}» must be a question`);
      const key = es(q).toLocaleLowerCase('es');
      if (questions.has(key)) bad(at, `talk question repeats ${questions.get(key)}: «${es(q)}»`); else questions.set(key, at);
    }
    if (new Set(talk.map((q) => es(q).toLocaleLowerCase('es'))).size !== talk.length) bad(at, 'talk questions repeat');
    if (talk.filter((q) => TRAVEL.test(es(q))).length > 2) bad(at, 'more than 2 of the 5 talk questions stay in the studio; move them to the student\'s life');
    if (!['A0', 'A1', 'A2'].includes(level)) for (const q of talk) if (EITHER_OR.test(es(q).trim())) bad(at, `talk «${es(q)}» is an either/or question; make it open`);
    const speakers = new Set(dialogue.map((d) => d[0]).filter((w) => !String(w).startsWith('*'))).size;
    for (const o of options) for (const k of ['reply', 'end']) { const hit = countsStudent(es(o?.[k]), speakers); if (hit) bad(at, `option ${k} «${hit}» counts the student with a gender; write «las tres personas»`); }
    for (const k of ['line', 'ask']) { const hit = countsStudent(es(s[k]), speakers); if (hit) bad(at, `${k} «${hit}» counts the student with a gender`); }
    for (const p of clockProblems(es(s.line), story.at, true)) bad(at, `line: ${p}`);
    for (const t of [es(s.ask), ...dialogue.map((d) => es(d[1])), ...options.flatMap((o) => [es(o?.say), es(o?.reply), es(o?.end)])]) for (const p of clockProblems(t, story.at, false)) bad(at, p);
    // The trainer's corrections: what the trainer sees (see) and the instruction that fixes it (say).
    const drill = Array.isArray(s.drill) ? s.drill : [];
    if (drill.length !== 3) bad(at, 'drill needs exactly 3 corrections { see, say }');
    for (const d of drill) { if (!bi(d?.see) || !bi(d?.say)) bad(at, `drill entry ${JSON.stringify(d).slice(0, 60)} needs see and say${a0 ? ' as { es, en }' : ''}`); else if (es(d.see).endsWith('?') || !/[.!]$/.test(es(d.say).trim())) bad(at, `drill «${es(d.say)}» must be an instruction ending in . or !`); }
    if (new Set(drill.map((d) => es(d?.say))).size !== drill.length) bad(at, 'drill instructions repeat');
    const list = Array.isArray(s.words) ? s.words : [];
    if (list.length < 4 || list.length > 6 || !list.every(word)) bad(at, `words needs 4 to 6 entries${a0 || level === 'A1' ? ', each { es, en }' : ''}`);
  }
  for (const m of missingWords(level, content)) out.push(m);
  for (const [where, text, kind] of studentTexts(level, content)) for (const g of genderProblems(text, kind)) out.push(`${where}: ${g} «${String(text).slice(0, 80)}»; the student has no gender`);
  return out;
}

// The scenes never reach the Worker: levels.mjs must keep the SSR guard.
export function ssrGuardProblems(source = readFileSync('app/gimnasio-la-estacion/levels.mjs', 'utf8')) {
  const out = [];
  if (!/export const LOADERS = import\.meta\.env\?\.SSR \? \{\} : \{/.test(source)) out.push('levels.mjs: LOADERS must start with `import.meta.env?.SSR ? {} : {` so the server build carries no scenes');
  if (/^\s*import\s[^;]*['"]\.\/levels\//m.test(source)) out.push('levels.mjs: a static import of ./levels/ puts the scenes in every bundle; use dynamic import()');
  return out;
}

async function main() {
  const only = process.argv[2]?.toUpperCase();
  const problems = [...ssrGuardProblems()];
  for (const level of LEVEL_IDS) {
    if (only && level !== only) continue;
    const path = `app/gimnasio-la-estacion/levels/${level.toLowerCase()}.mjs`;
    let content;
    try { content = (await import(pathToFileURL(path).href + `?t=${Date.now()}`)).default; }
    catch (error) { problems.push(`${path}: ${error.message}`); continue; }
    problems.push(...checkLevel(level, content));
    for (const f of scanSource(readFileSync(path, 'utf8'), path)) problems.push(`${path}:${f.line}: neutral Spanish guard flags «${f.token}» (${f.kind}); rewrite with tú`);
  }
  if (only) { for (const p of problems) console.error(p); console.log(problems.length ? `${problems.length} problems` : `${only}: OK`); process.exitCode = problems.length ? 1 : 0; return; }
  // Every guest in the crowd tells a story at three levels.
  const { CROWD } = await import('../app/gimnasio-la-estacion/layout.mjs');
  const { INVITADOS } = await import('../app/gimnasio-la-estacion/invitados.mjs');
  const pair = (v) => Boolean(v && typeof v.es === 'string' && v.es && typeof v.en === 'string' && v.en);
  const keys = CROWD.map((_, i) => String(i));
  if (Object.keys(INVITADOS).sort().join() !== keys.sort().join()) problems.push(`invitados.mjs: keys must be exactly ${keys.join(', ')}`);
  for (const [key, p] of Object.entries(INVITADOS)) {
    for (const k of ['who', 'basic', 'basicAsk']) if (!pair(p[k])) problems.push(`invitados ${key}: ${k} must be { es, en }`);
    for (const k of ['mid', 'midAsk', 'high', 'highAsk']) if (typeof p[k] !== 'string' || p[k].length < 12) problems.push(`invitados ${key}: ${k} missing`);
    for (const k of ['basicAsk', 'midAsk', 'highAsk']) if (!/\?\s*$/.test(typeof p[k] === 'string' ? p[k] : p[k]?.es ?? '')) problems.push(`invitados ${key}: ${k} must be a question`);
    const n = words(p.basic?.es ?? ''), m = words(p.mid ?? ''), h = words(p.high ?? '');
    if (n > 45 || m < 40 || m > 95 || h < 60 || h > 120) problems.push(`invitados ${key}: lengths basic ${n} (≤45), mid ${m} (40–95), high ${h} (60–120)`);
  }
  if (new Set(Object.values(INVITADOS).map((p) => p.name)).size !== Object.keys(INVITADOS).length) problems.push('invitados: two people share a name');
  const path = 'app/gimnasio-la-estacion/invitados.mjs';
  for (const f of scanSource(readFileSync(path, 'utf8'), path)) problems.push(`${path}:${f.line}: neutral Spanish guard flags «${f.token}» (${f.kind}); rewrite with tú`);
  // No question already asked in another class; listening answers balanced.
  const asked = [];
  for (const level of LEVEL_IDS) {
    const mod = (await import(pathToFileURL(`app/gimnasio-la-estacion/levels/${level.toLowerCase()}.mjs`).href)).default;
    for (const [id, s] of Object.entries(mod)) for (const q of s.talk ?? []) asked.push([typeof q === 'string' ? q : q.es, `${level} ${id} talk`]);
    const file = JSON.parse(readFileSync(`app/escucha-3d/content/gimnasio/${level.toLowerCase()}.json`, 'utf8'));
    for (const item of file.items) for (const o of item.open ?? []) asked.push([o.q, `${level} listening ${item.id} open`]);
    problems.push(...choiceBalance(level, file));
    for (const item of file.items) { const time = STORY.find((s) => s.id === item.id)?.at; for (const p of clockProblems(item.context, time, true)) problems.push(`${level} listening ${item.id} context: ${p}`); for (const l of item.lines ?? []) for (const p of clockProblems(l.text, time, false)) problems.push(`${level} listening ${item.id} line: ${p}`); }
    problems.push(...givenAway(level, file));
  }
  for (const [key, p] of Object.entries(INVITADOS)) for (const k of ['basicAsk', 'midAsk', 'highAsk']) asked.push([typeof p[k] === 'string' ? p[k] : p[k]?.es ?? '', `invitados ${key} ${k}`]);
  problems.push(...crossClassDuplicates(asked));
  // Near-duplicates too: no question may repeat (fuzzily) one asked anywhere else on the site.
  problems.push(...(await siteRepeats()));
  for (const [where, text, kind] of inviteTexts(INVITADOS)) for (const g of genderProblems(text, kind)) problems.push(`${where}: ${g} «${String(text).slice(0, 80)}»`);
  for (const level of LEVEL_IDS) {
    const file = JSON.parse(readFileSync(`app/escucha-3d/content/gimnasio/${level.toLowerCase()}.json`, 'utf8'));
    for (const [where, text, kind] of listeningTexts(level, file)) for (const g of genderProblems(text, kind)) problems.push(`${where}: ${g} «${String(text).slice(0, 80)}»`);
  }
  const C1 = (await import(pathToFileURL('app/gimnasio-la-estacion/levels/c1.mjs').href)).default, C2 = (await import(pathToFileURL('app/gimnasio-la-estacion/levels/c2.mjs').href)).default;
  problems.push(...c1c2Overlap(C1, C2));
  for (const p of problems) console.error(p);
  console.log(problems.length ? `${problems.length} problems` : 'Gimnasio La Estación: all levels OK');
  process.exitCode = problems.length ? 1 : 0;
}
if (process.argv[1]?.endsWith('check-gimnasio-la-estacion.mjs')) await main();
