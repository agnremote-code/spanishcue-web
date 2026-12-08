/**
 * Entrenador de verbos v2: adaptive spaced repetition at the level of one conjugated form.
 *
 * Pure logic (no React, no browser APIs) so tests run it in Node. Forms come from the public
 * conjugation engine (app/conjugacion) through drill.ts; nothing here is premium content. The
 * server decides who is PRO (app/api/verb-trainer/access); this module only knows which options
 * are PRO.
 *
 * Principles: one exercise = one form; one form = one learning record; filters decide what is
 * eligible, the learning history decides the order, frequency decides what comes first.
 * Changing filters, dialect or mode never deletes progress.
 */
import { conjugate, type TenseKey } from "../conjugacion/engine";
import { IMPERSONAL, conjugateVerb, ending, isIrregular, verbFromParam, verbos } from "../conjugacion/verbos";
import { DRILL_TENSES, diffMarks, normalizeAnswer, vosForm, type Mood } from "./drill";
import { VERBS_BY_FREQUENCY, frequencyRank } from "./frequency";

export const STORAGE_KEY_V2 = "spanishcue:entrenador-verbos:v2";
export const LEGACY_STORAGE_KEY = "spanishcue:entrenador-verbos:v1";

// ── Grammar space ──

export type FormKey = "gerundio" | "participio" | "progresivo";
export type PracticeTense = TenseKey | FormKey;
export type PracticeMood = Mood | "formas";
export type PracticeTenseInfo = { key: PracticeTense; label: string; short: string; mood: PracticeMood; pro: boolean };

export const PRACTICE_TENSES: PracticeTenseInfo[] = [
  ...DRILL_TENSES.map((tense) => ({ ...tense, mood: tense.mood as PracticeMood })),
  { key: "progresivo", label: "Presente progresivo (estar + gerundio)", short: "Estar + gerundio", mood: "formas", pro: true },
  { key: "gerundio", label: "Gerundio", short: "Gerundio", mood: "formas", pro: true },
  { key: "participio", label: "Participio", short: "Participio", mood: "formas", pro: true },
];
export const PRACTICE_TENSE = new Map(PRACTICE_TENSES.map((tense) => [tense.key, tense]));
export const PRACTICE_MOODS: PracticeMood[] = ["indicativo", "compuesto", "subjuntivo", "imperativo", "formas"];
export const MOOD_NAMES: Record<PracticeMood, string> = {
  indicativo: "Indicativo", compuesto: "Tiempos compuestos", subjuntivo: "Subjuntivo", imperativo: "Imperativo", formas: "Formas no personales",
};
const NON_PERSONAL = new Set<PracticeTense>(["gerundio", "participio"]);
export const isNonPersonal = (tense: PracticeTense) => NON_PERSONAL.has(tense);

export type PronounKey = "yo" | "tu" | "vos" | "el" | "nos" | "vosotros" | "ellos";
/** «-» marks the gerund and the participle, which have no person. */
export type CardPronoun = PronounKey | "-";
export const PRONOUNS: { key: PronounKey; label: string; imperative: string; index: number }[] = [
  { key: "yo", label: "yo", imperative: "", index: 0 },
  { key: "tu", label: "tú", imperative: "tú", index: 1 },
  { key: "vos", label: "vos", imperative: "vos", index: 1 },
  { key: "el", label: "él / ella / usted", imperative: "usted", index: 2 },
  { key: "nos", label: "nosotros", imperative: "nosotros", index: 3 },
  { key: "vosotros", label: "vosotros", imperative: "vosotros", index: 4 },
  { key: "ellos", label: "ellos / ellas / ustedes", imperative: "ustedes", index: 5 },
];
const PRONOUN = new Map(PRONOUNS.map((pronoun) => [pronoun.key, pronoun]));

export type Dialect = "latam" | "espana" | "rioplatense" | "chile";
export const DIALECTS: { key: Dialect; label: string; pronouns: PronounKey[]; note: string; voice: string[] }[] = [
  { key: "latam", label: "Latinoamérica", pronouns: ["yo", "tu", "el", "nos", "ellos"], note: "tú hablas · ustedes hablan", voice: ["es-MX", "es-US", "es-419", "es-CO"] },
  { key: "espana", label: "España", pronouns: ["yo", "tu", "el", "nos", "vosotros", "ellos"], note: "tú hablas · vosotros habláis", voice: ["es-ES"] },
  { key: "rioplatense", label: "Río de la Plata", pronouns: ["yo", "vos", "el", "nos", "ellos"], note: "vos hablás · ustedes hablan", voice: ["es-AR", "es-UY", "es-419", "es-MX"] },
  { key: "chile", label: "Chile", pronouns: ["yo", "tu", "el", "nos", "ellos"], note: "tú hablas · ustedes hablan (el voseo chileno, «hablái», es coloquial y no se practica)", voice: ["es-CL", "es-419", "es-MX"] },
];
export const DIALECT = new Map(DIALECTS.map((dialect) => [dialect.key, dialect]));

export function pronounLabel(tense: PracticeTense, pronoun: CardPronoun) {
  if (pronoun === "-") return "";
  const info = PRONOUN.get(pronoun)!;
  return tense.startsWith("imperativo") ? info.imperative : info.label;
}

/** Invalid combinations: no «yo» in the imperative; the gerund and the participle have no person. */
export function validPronoun(tense: PracticeTense, pronoun: CardPronoun) {
  if (isNonPersonal(tense)) return pronoun === "-";
  if (pronoun === "-") return false;
  return !(pronoun === "yo" && tense.startsWith("imperativo"));
}

// ── Verbs ──

export type Termination = "ar" | "er" | "ir";
export type VerbType = "regular" | "irregular";
const drillableSet = new Set(verbos.filter((verb) => !IMPERSONAL.has(verb)));
export const isDrillable = (verb: string) => drillableSet.has(verb);
export const terminationOf = (verb: string): Termination => ending(verb);
const irregularCache = new Map<string, boolean>();
export function verbType(verb: string): VerbType {
  let value = irregularCache.get(verb);
  if (value === undefined) { value = isIrregular(verb); irregularCache.set(verb, value); }
  return value ? "irregular" : "regular";
}

/** Parses «tener, pedir dormir» into known infinitives (accents optional, duplicates dropped). */
export function parseList(text: string): { verbs: string[]; unknown: string[] } {
  const verbs: string[] = [];
  const unknown: string[] = [];
  for (const raw of text.toLowerCase().split(/[\s,;·/]+/)) {
    const word = raw.trim();
    if (!word) continue;
    const verb = verbFromParam(word);
    if (verb && isDrillable(verb)) { if (!verbs.includes(verb)) verbs.push(verb); } else if (!unknown.includes(word)) unknown.push(word);
  }
  return { verbs, unknown };
}

// ── Cards and answers ──

export type Card = { verb: string; tense: PracticeTense; pronoun: CardPronoun };
export const keyOf = (card: Card) => `${card.verb}|${card.tense}|${card.pronoun}`;
export function cardOf(key: string): Card | null {
  const [verb, tense, pronoun] = key.split("|");
  if (!verb || !PRACTICE_TENSE.has(tense as PracticeTense)) return null;
  if (pronoun !== "-" && !PRONOUN.has(pronoun as PronounKey)) return null;
  const card = { verb, tense: tense as PracticeTense, pronoun: pronoun as CardPronoun };
  return validPronoun(card.tense, card.pronoun) ? card : null;
}

const conjugationCache = new Map<string, ReturnType<typeof conjugateVerb>>();
export function conjugationOf(verb: string) {
  let value = conjugationCache.get(verb);
  if (!value) {
    value = conjugateVerb(verb);
    if (conjugationCache.size > 500) conjugationCache.clear();
    conjugationCache.set(verb, value);
  }
  return value;
}
const stripNo = (form: string) => form.replace(/^no\s+/, "");
/** -éis/-áis → -és/-ás: the stressed voseo of the subjunctive (que vos hablés), accepted as colloquial. */
const voseoFromVosotros = (form: string) => form.replace(/áis$/, "ás").replace(/éis$/, "és").replace(/ís$/, "ís");

/** Accepted answers, the main one first. The negative imperative's «no» is printed, not typed. */
export function answersFor(card: Card): string[] {
  const cj = conjugationOf(card.verb);
  if (card.tense === "gerundio") return [cj.gerund];
  if (card.tense === "participio") return [cj.participle];
  if (card.pronoun === "-") return [];
  const info = PRONOUN.get(card.pronoun)!;
  if (card.tense === "progresivo") {
    const estar = conjugationOf("estar").tenses.presente;
    const aux = card.pronoun === "vos" ? "estás" : estar[info.index];
    return [`${aux} ${cj.gerund}`];
  }
  const tense = card.tense as TenseKey;
  const forms = cj.tenses[tense];
  const answers: string[] = [];
  if (card.pronoun === "vos") {
    answers.push(stripNo(vosForm(card.verb, tense)));
    if (tense === "subjPresente" || tense === "imperativoNegativo") answers.push(voseoFromVosotros(stripNo(forms[4] ?? "")));
  } else {
    answers.push(stripNo(forms[info.index] ?? ""));
  }
  if (tense === "subjImperfecto") answers.push(card.pronoun === "vos" ? cj.tenses.subjImperfectoSe[1] : cj.tenses.subjImperfectoSe[info.index]);
  if (tense === "subjPluscuamperfecto") answers.push(answers[0].replace(/^hubi([eé])ra/, "hubi$1se"));
  // The tú card also takes the vos form (hablás, tenés), so a rioplatense speaker is never marked wrong.
  if (card.pronoun === "tu") answers.push(stripNo(vosForm(card.verb, tense)));
  return answers.filter((form, index, all) => form && all.indexOf(form) === index);
}
export const answerPrefixOf = (tense: PracticeTense) => (tense === "imperativoNegativo" ? "no" : "");

const plainCache = new Map<string, ReturnType<typeof conjugate>>();
/** Is this form irregular (different from a plain regular conjugation of the same infinitive)? */
export function isIrregularForm(card: Card): boolean {
  if (verbType(card.verb) === "regular") return false;
  let regular = plainCache.get(card.verb);
  if (!regular) {
    regular = conjugate(card.verb, {});
    if (plainCache.size > 300) plainCache.clear();
    plainCache.set(card.verb, regular);
  }
  const cj = conjugationOf(card.verb);
  if (card.tense === "gerundio" || card.tense === "progresivo") return cj.gerund !== regular.gerund;
  if (card.tense === "participio") return cj.participle !== regular.participle;
  if (card.pronoun === "-") return false;
  const index = PRONOUN.get(card.pronoun)!.index;
  const tense = card.tense as TenseKey;
  return cj.tenses[tense][index] !== regular.tenses[tense][index];
}

export type Verdict = "correct" | "incorrect" | "accent" | "empty";
export type Checked = { verdict: Verdict; expected: string; accepted: boolean };
const ACCENTS: Record<string, string> = { á: "a", é: "e", í: "i", ó: "o", ú: "u", ü: "u" };
const plain = (text: string) => text.replace(/[áéíóúü]/g, (c) => ACCENTS[c]);
const normalize = (text: string, tense: PracticeTense) =>
  normalizeAnswer(text.replace(/^\s*vos\s+/i, ""), (PRACTICE_TENSE.get(tense) && !isNonPersonal(tense) && tense !== "progresivo" ? tense : "presente") as TenseKey);

/** Written mode: trims, ignores case, normalizes Unicode; accents count only when strict. */
export function check(card: Card, typed: string, strictAccents: boolean): Checked {
  const answers = answersFor(card);
  const value = normalize(typed, card.tense);
  if (!value) return { verdict: "empty", expected: answers[0] ?? "", accepted: false };
  const exact = answers.find((form) => form === value);
  if (exact) return { verdict: "correct", expected: exact, accepted: true };
  const loose = answers.find((form) => plain(form) === plain(value));
  if (loose) return { verdict: "accent", expected: loose, accepted: !strictAccents };
  return { verdict: "incorrect", expected: answers[0] ?? "", accepted: false };
}

/** Spoken answers: accents cannot be heard, so the right letters count. */
export function checkVoice(card: Card, guesses: string[]): { result: Checked; heard: string } {
  const answers = answersFor(card);
  const clean = guesses.map((guess) => guess.replace(/[,;:"«»]/g, " ").trim()).filter(Boolean);
  for (const guess of clean) {
    const words = normalize(guess, card.tense).split(" ").filter(Boolean);
    const tries = [words.join(" ")];
    for (let size = Math.min(3, words.length); size >= 1; size--) {
      for (let from = 0; from + size <= words.length; from++) tries.push(words.slice(from, from + size).join(" "));
    }
    for (const attempt of tries) {
      const hit = answers.find((form) => form === attempt) ?? answers.find((form) => attempt && plain(form) === plain(attempt));
      if (hit) return { result: { verdict: "correct", expected: hit, accepted: true }, heard: hit };
    }
  }
  return { result: { verdict: clean.length ? "incorrect" : "empty", expected: answers[0] ?? "", accepted: false }, heard: clean[0] ?? "" };
}
export { diffMarks };

// ── Settings ──

export type TrainerSettings = {
  dialect: Dialect;
  mode: "flashcard" | "written";
  dailyGoal: number;
  terminations: Termination[];
  types: VerbType[];
  pronouns: PronounKey[];
  tenses: PracticeTense[];
  /** The N most used verbs; 0 = all. */
  frequency: number;
  /** A custom verb list replaces the frequency filter while it is on. */
  useList: boolean;
  list: string[];
  audio: boolean;
  autoAudio: boolean;
  strictAccents: boolean;
  excludedVerbs: string[];
  excludedCards: string[];
  /** Settings revision: 2 = every verb by default (older saves were capped at 30 or 100 verbs). */
  rev: number;
};
export const DAILY_GOALS = [10, 20, 30, 50, 100] as const;
export const FREQUENCY_LIMITS = [10, 30, 100, 250, 500, 0] as const;
/** FREE and PRO practise every verb; PRO only opens the tenses beyond presente and indefinido (Ale, 2026-12-04). */
export const DEFAULT_TRAINER_SETTINGS: TrainerSettings = {
  dialect: "latam", mode: "flashcard", dailyGoal: 30,
  terminations: ["ar", "er", "ir"], types: ["regular", "irregular"],
  pronouns: [...DIALECT.get("latam")!.pronouns], tenses: ["presente"], frequency: 0,
  useList: false, list: [], audio: true, autoAudio: false, strictAccents: true, excludedVerbs: [], excludedCards: [], rev: 2,
};

const pick = <T,>(values: unknown, allowed: readonly T[]): T[] =>
  Array.isArray(values) ? allowed.filter((value) => values.includes(value)) : [];

/** Repairs stored or shared settings and drops what the visitor may not use. */
export function sanitizeSettings(raw: Partial<TrainerSettings> | null | undefined, pro: boolean): { settings: TrainerSettings; removed: PracticeTense[] } {
  const base = DEFAULT_TRAINER_SETTINGS;
  const value = raw ?? {};
  const dialect = DIALECT.has(value.dialect as Dialect) ? (value.dialect as Dialect) : base.dialect;
  const allTenses = PRACTICE_TENSES.map((tense) => tense.key);
  const asked = pick(value.tenses, allTenses);
  const removed = pro ? [] : asked.filter((key) => PRACTICE_TENSE.get(key)!.pro);
  let tenses = asked.filter((key) => !removed.includes(key));
  if (!tenses.length) tenses = ["presente"];
  let terminations = pick(value.terminations, ["ar", "er", "ir"] as const);
  if (!terminations.length) terminations = [...base.terminations];
  let types = pick(value.types, ["regular", "irregular"] as const);
  if (!types.length) types = [...base.types];
  let pronouns = pick(value.pronouns, PRONOUNS.map((pronoun) => pronoun.key));
  if (!pronouns.length) pronouns = [...DIALECT.get(dialect)!.pronouns];
  let frequency = (FREQUENCY_LIMITS as readonly number[]).includes(Number(value.frequency)) ? Number(value.frequency) : base.frequency;
  // Saves from before 2026-12-04 were capped at 30 or 100 verbs: open every verb once.
  if (raw && value.rev !== 2) frequency = 0;
  let list = (Array.isArray(value.list) ? value.list : []).filter((verb): verb is string => typeof verb === "string" && isDrillable(verb));
  list = [...new Set(list)];
  const dailyGoal = Math.min(500, Math.max(5, Math.round(Number(value.dailyGoal) || base.dailyGoal)));
  const strings = (values: unknown) => (Array.isArray(values) ? [...new Set(values.filter((item): item is string => typeof item === "string"))].slice(0, 3000) : []);
  return {
    settings: {
      dialect, mode: value.mode === "written" ? "written" : "flashcard", dailyGoal,
      terminations, types, pronouns, tenses, frequency,
      useList: Boolean(value.useList) && list.length > 0, list,
      audio: value.audio !== false, autoAudio: Boolean(value.autoAudio), strictAccents: value.strictAccents !== false,
      excludedVerbs: strings(value.excludedVerbs), excludedCards: strings(value.excludedCards), rev: 2,
    },
    removed,
  };
}

/** Changing the dialect resets the pronouns to that variant's own set (the user can add others after). */
export const withDialect = (settings: TrainerSettings, dialect: Dialect): TrainerSettings => ({ ...settings, dialect, pronouns: [...DIALECT.get(dialect)!.pronouns] });

// Share links: ?t=presente,indefinido&v=tener,ir&d=rioplatense
export function settingsFromLink(query: URLSearchParams, base: TrainerSettings): TrainerSettings | null {
  const tenses = (query.get("t") ?? "").split(",").filter((key): key is PracticeTense => PRACTICE_TENSE.has(key as PracticeTense));
  const verbs = query.get("v");
  const dialect = query.get("d") as Dialect | null;
  if (!tenses.length && !verbs && !(dialect && DIALECT.has(dialect))) return null;
  let next = { ...base };
  if (dialect && DIALECT.has(dialect)) next = withDialect(next, dialect);
  if (tenses.length) next.tenses = tenses;
  if (verbs) {
    const { verbs: list } = parseList(verbs);
    if (list.length) { next.list = list; next.useList = true; next.excludedVerbs = next.excludedVerbs.filter((verb) => !list.includes(verb)); }
  }
  if (query.get("vosotros") === "1" && !next.pronouns.includes("vosotros")) next.pronouns = [...next.pronouns, "vosotros"];
  return next;
}
export function linkQuery(settings: TrainerSettings): string {
  const query = new URLSearchParams();
  query.set("t", settings.tenses.join(","));
  if (settings.useList && settings.list.length) query.set("v", settings.list.join(","));
  if (settings.dialect !== "latam") query.set("d", settings.dialect);
  return query.toString();
}

// ── Eligible pool (filters: intersection between categories, union inside one) ──

export function eligibleVerbs(settings: TrainerSettings): string[] {
  const excluded = new Set(settings.excludedVerbs);
  const base = settings.useList && settings.list.length
    ? settings.list
    : (settings.frequency ? VERBS_BY_FREQUENCY.slice(0, settings.frequency) : VERBS_BY_FREQUENCY);
  return base.filter((verb) =>
    isDrillable(verb) && !excluded.has(verb)
    && settings.terminations.includes(terminationOf(verb))
    && settings.types.includes(verbType(verb)));
}

export type Pool = { verbs: string[]; verbSet: Set<string>; tenses: PracticeTense[]; pronouns: PronounKey[]; excluded: Set<string> };
export function poolFor(settings: TrainerSettings): Pool {
  const verbs = eligibleVerbs(settings);
  return { verbs, verbSet: new Set(verbs), tenses: settings.tenses, pronouns: settings.pronouns, excluded: new Set(settings.excludedCards) };
}
/** The (tense, pronoun) slots of one verb in this pool. */
export function slotsOf(pool: Pool): { tense: PracticeTense; pronoun: CardPronoun }[] {
  const slots: { tense: PracticeTense; pronoun: CardPronoun }[] = [];
  for (const tense of pool.tenses) {
    if (isNonPersonal(tense)) { slots.push({ tense, pronoun: "-" }); continue; }
    for (const pronoun of pool.pronouns) if (validPronoun(tense, pronoun)) slots.push({ tense, pronoun });
  }
  return slots;
}
export function inPool(card: Card, pool: Pool) {
  if (!pool.verbSet.has(card.verb) || !pool.tenses.includes(card.tense) || pool.excluded.has(keyOf(card))) return false;
  return card.pronoun === "-" ? isNonPersonal(card.tense) : pool.pronouns.includes(card.pronoun) && validPronoun(card.tense, card.pronoun);
}
/** Upper bound of the pool size (excluded forms subtracted when they belong to it). */
export function poolSize(pool: Pool) {
  let excludedHere = 0;
  for (const key of pool.excluded) { const card = cardOf(key); if (card && pool.verbSet.has(card.verb) && pool.tenses.includes(card.tense)) excludedHere++; }
  return Math.max(0, pool.verbs.length * slotsOf(pool).length - excludedHere);
}

// ── Learning records ──

/** Minutes after each step: 5 min, 30 min, 1 day, 3, 7, 14, 30 and 60 days. */
export const STEPS = [5, 30, 1440, 1440 * 3, 1440 * 7, 1440 * 14, 1440 * 30, 1440 * 60];
export const MASTERED_STEP = 4;
/** A failed form waits at least this many other exercises before it may return. */
export const COOLDOWN = 7;
/** The same verb does not come back within this many exercises while other verbs are available. */
export const VERB_GAP = 5;
/** Every Nth exercise brings a new form when there is one, even with reviews waiting. */
export const NEW_EVERY = 4;
/** EASY on a form never seen before: it is known, so it waits 3 days (step 3). */
export const FIRST_SIGHT_STEP = 3;

/**
 * One record per form. Compact tuple for storage:
 * [step, due, attempts, correct, incorrect, easy, hard, consecutive, last, difficulty, mastery, seenAt, lastHard]
 * Times in minutes since the epoch; step -1 = seen, never recalled; difficulty and mastery 0–100;
 * seenAt = exercise counter when last shown (cooldown); lastHard 1 when the last rating was HARD.
 */
export type RecordTuple = [number, number, number, number, number, number, number, number, number, number, number, number, number];
export type LearningRecord = {
  step: number; due: number; attempts: number; correct: number; incorrect: number; easy: number; hard: number;
  consecutive: number; last: number; difficulty: number; mastery: number; seenAt: number; lastHard: boolean;
};
export const unpack = (t: RecordTuple): LearningRecord => ({
  step: t[0], due: t[1], attempts: t[2], correct: t[3], incorrect: t[4], easy: t[5], hard: t[6],
  consecutive: t[7], last: t[8], difficulty: t[9], mastery: t[10], seenAt: t[11], lastHard: t[12] === 1,
});
export const pack = (r: LearningRecord): RecordTuple => [
  r.step, r.due, r.attempts, r.correct, r.incorrect, r.easy, r.hard, r.consecutive, r.last, r.difficulty, r.mastery, r.seenAt, r.lastHard ? 1 : 0,
];
export type LearningStatus = "new" | "learning" | "difficult" | "mastered";
export function statusOf(record: LearningRecord | null): LearningStatus {
  if (!record) return "new";
  if (record.lastHard || record.difficulty >= 60) return "difficult";
  return record.step >= MASTERED_STEP ? "mastered" : "learning";
}

export type Rating = "easy" | "hard";
export type PracticeMode = "flashcard" | "written";
/** One completed exercise. */
export type HistoryEvent = { t: number; k: string; m: PracticeMode; r: Rating; v?: Verdict; a?: string; n: number };

export type TrainerState = {
  v: 2;
  records: Record<string, RecordTuple>;
  /** Completed exercises per local day (YYYY-MM-DD). */
  days: Record<string, number>;
  /** Days on which the daily goal was reached. */
  goals: Record<string, 1>;
  /** Exercise counter (cooldowns, duplicate protection). */
  count: number;
  history: HistoryEvent[];
  settings?: TrainerSettings;
  /** Last time the state changed (ms), for account sync. */
  updatedAt: number;
};
export const emptyState = (): TrainerState => ({ v: 2, records: {}, days: {}, goals: {}, count: 0, history: [], updatedAt: 0 });
const HISTORY_MAX = 400;
const RECORDS_MAX = 12000;

export const minutesNow = (ms = Date.now()) => Math.floor(ms / 60000);
export function localDay(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

const LEGACY_PERSON: CardPronoun[] = ["yo", "tu", "el", "nos", "vosotros", "ellos"];
const LEGACY_STEP = [-1, 0, 2, 3, 4, 5];
/** Reads v2, or converts the first trainer's v1 memory (boxes per verb|tense|person) without losing progress. */
export function parseState(raw: string | null, legacy: string | null = null): TrainerState {
  try {
    if (raw) {
      const value = JSON.parse(raw) as Partial<TrainerState>;
      if (value?.v === 2 && value.records && typeof value.records === "object") {
        return {
          v: 2, records: value.records, days: value.days ?? {}, goals: value.goals ?? {}, count: Number(value.count) || 0,
          history: Array.isArray(value.history) ? value.history.slice(-HISTORY_MAX) : [], settings: value.settings, updatedAt: Number(value.updatedAt) || 0,
        };
      }
    }
  } catch { /* fall through to the legacy memory */ }
  const state = emptyState();
  if (!legacy) return state;
  try {
    const old = JSON.parse(legacy) as { v?: number; items?: Record<string, [number, number, number, number]>; days?: Record<string, number> };
    if (old?.v !== 1 || !old.items) return state;
    for (const [key, item] of Object.entries(old.items)) {
      const [verb, tense, person] = key.split("|");
      const pronoun = LEGACY_PERSON[Number(person)];
      const card = pronoun ? cardOf(`${verb}|${tense}|${pronoun}`) : null;
      if (!card || !Array.isArray(item)) continue;
      const [box, due, hits, misses] = item;
      const step = LEGACY_STEP[Math.max(0, Math.min(5, box))];
      state.records[keyOf(card)] = pack({
        step, due, attempts: hits + misses, correct: hits, incorrect: misses, easy: 0, hard: 0, consecutive: box,
        last: due - (STEPS[Math.max(0, step)] ?? 0), difficulty: misses > hits ? 60 : 20, mastery: Math.min(100, box * 20), seenAt: -COOLDOWN, lastHard: false,
      });
    }
    state.days = old.days ?? {};
  } catch { /* unreadable: start clean */ }
  return state;
}

/** Applies one rating to a record (pure). */
export function rate(record: LearningRecord | null, rating: Rating, minutes: number, counter: number, evaluated?: boolean): LearningRecord {
  const r: LearningRecord = record ? { ...record } : {
    step: -1, due: minutes, attempts: 0, correct: 0, incorrect: 0, easy: 0, hard: 0, consecutive: 0, last: minutes, difficulty: 30, mastery: 0, seenAt: counter, lastHard: false,
  };
  r.attempts += 1;
  if (evaluated !== undefined) { if (evaluated) r.correct += 1; else r.incorrect += 1; }
  if (rating === "easy") {
    r.easy += 1;
    r.consecutive += 1;
    // A form known at first sight does not come back for 3 days.
    r.step = Math.min(STEPS.length - 1, r.step < 0 && !record ? FIRST_SIGHT_STEP : r.step + 1);
    r.mastery = Math.round(r.mastery + (100 - r.mastery) * 0.3);
    r.difficulty = Math.max(0, r.difficulty - 15);
    r.lastHard = false;
  } else {
    r.hard += 1;
    r.consecutive = 0;
    r.step = r.step <= 1 ? 0 : r.step - 2;
    r.mastery = Math.round(r.mastery * 0.6);
    r.difficulty = Math.min(100, r.difficulty + 25);
    r.lastHard = true;
  }
  // Harder forms come back a little sooner at the same step.
  const factor = rating === "easy" ? 1 - Math.min(0.4, r.difficulty / 250) : 1;
  r.due = minutes + Math.max(1, Math.round(STEPS[Math.max(0, r.step)] * factor));
  r.last = minutes;
  r.seenAt = counter;
  return r;
}

export type Recorded = { state: TrainerState; event: HistoryEvent; goalReachedNow: boolean; undo: Undo };
/** Enough to take back the last rating exactly. */
export type Undo = { key: string; previous: RecordTuple | null; day: string; goalBefore: boolean; count: number };

/** Records one completed exercise: learning record, daily counter, goal, history (returns a new state). */
export function record(
  state: TrainerState, card: Card, rating: Rating, mode: PracticeMode, goal: number,
  extra: { verdict?: Verdict; typed?: string } = {}, now = Date.now(), today = localDay(new Date(now)),
): Recorded {
  const key = keyOf(card);
  const minutes = minutesNow(now);
  const previous = state.records[key] ?? null;
  const evaluated = mode === "written" ? extra.verdict === "correct" || (extra.verdict === "accent" && rating === "easy") : undefined;
  const next = rate(previous ? unpack(previous) : null, rating, minutes, state.count, evaluated);
  const records = { ...state.records, [key]: pack(next) };
  const keys = Object.keys(records);
  if (keys.length > RECORDS_MAX) keys.sort((a, b) => records[b][1] - records[a][1]).slice(0, keys.length - RECORDS_MAX).forEach((old) => delete records[old]);
  const done = (state.days[today] ?? 0) + 1;
  const goalBefore = Boolean(state.goals[today]);
  const goalReachedNow = !goalBefore && done >= goal;
  const event: HistoryEvent = { t: now, k: key, m: mode, r: rating, n: state.count, ...(extra.verdict ? { v: extra.verdict } : {}), ...(extra.typed ? { a: extra.typed.slice(0, 40) } : {}) };
  return {
    state: {
      ...state, records, count: state.count + 1, updatedAt: now,
      days: { ...state.days, [today]: done },
      goals: goalReachedNow ? { ...state.goals, [today]: 1 } : state.goals,
      history: [...state.history, event].slice(-HISTORY_MAX),
    },
    event, goalReachedNow, undo: { key, previous, day: today, goalBefore, count: state.count },
  };
}

/** Takes back the last exercise (the record, the daily counter, the goal mark and the history line). */
export function undoLast(state: TrainerState, undo: Undo, now = Date.now()): TrainerState {
  const records = { ...state.records };
  if (undo.previous) records[undo.key] = undo.previous; else delete records[undo.key];
  const goals = { ...state.goals };
  if (!undo.goalBefore) delete goals[undo.day];
  const history = state.history.length && state.history[state.history.length - 1].n === undo.count ? state.history.slice(0, -1) : state.history;
  return { ...state, records, goals, history, count: undo.count, updatedAt: now, days: { ...state.days, [undo.day]: Math.max(0, (state.days[undo.day] ?? 1) - 1) } };
}

/** Corrects an accidental rating: undo, then the same exercise with the other rating (counted once). */
export function changeRating(state: TrainerState, undo: Undo, card: Card, rating: Rating, mode: PracticeMode, goal: number, extra: { verdict?: Verdict; typed?: string } = {}, now = Date.now()): Recorded {
  return record(undoLast(state, undo, now), card, rating, mode, goal, extra, now, undo.day);
}

// ── Choosing the next card ──

export type Pick = { card: Card; source: "due" | "difficult" | "new" | "review" };

/**
 * Not random: due reviews first (most overdue and hardest first), then recently failed forms
 * after their cooldown, then new forms by verb frequency. Every NEW_EVERY exercises a new form
 * comes in even when reviews wait. A form shown in the last COOLDOWN exercises returns only when
 * nothing else is left.
 */
export function selectNext(state: TrainerState, pool: Pool, options: { now?: number; lastKey?: string; random?: () => number } = {}): Pick | null {
  const minutes = minutesNow(options.now ?? Date.now());
  const random = options.random ?? Math.random;
  if (!pool.verbs.length || !pool.tenses.length) return null;
  const counter = state.count;
  const recent = recentVerbs(state, options.lastKey);
  const cooling = (r: LearningRecord) => counter - r.seenAt <= COOLDOWN;
  const due: { card: Card; score: number }[] = [];
  const difficult: { card: Card; score: number }[] = [];
  const rest: { card: Card; score: number }[] = [];
  for (const [key, tuple] of Object.entries(state.records)) {
    const card = cardOf(key);
    if (!card || !inPool(card, pool) || key === options.lastKey) continue;
    const r = unpack(tuple);
    if (cooling(r)) { rest.push({ card, score: -1e9 + r.seenAt }); continue; }
    if (r.due <= minutes) due.push({ card, score: (minutes - r.due) / Math.max(5, STEPS[Math.max(0, r.step)]) + r.difficulty / 50 + (r.lastHard ? 1 : 0) });
    else if (r.lastHard) difficult.push({ card, score: counter - r.seenAt + r.difficulty / 25 });
    else rest.push({ card, score: -(r.due - minutes) });
  }
  // Variety: a verb seen in the last VERB_GAP exercises waits while any other verb can be shown.
  const varied = (items: { card: Card; score: number }[]) => items.filter((item) => !recent.has(item.card.verb));
  const best = (items: { card: Card; score: number }[]) => items.reduce((top, item) => (item.score > top.score ? item : top)).card;
  const fresh = (avoid: Set<string>) => newCard(state, pool, options.lastKey, random, avoid);
  const timeForNew = counter % NEW_EVERY === NEW_EVERY - 1 && due.length < 40;
  const dueVaried = varied(due);
  const difficultVaried = varied(difficult);
  if (timeForNew) { const card = fresh(recent); if (card) return { card, source: "new" }; }
  if (dueVaried.length) return { card: best(dueVaried), source: "due" };
  if (difficultVaried.length) return { card: best(difficultVaried), source: "difficult" };
  const card = fresh(recent);
  if (card) return { card, source: "new" };
  // Nothing new outside the recent verbs: relax the variety rule before repeating a form.
  if (due.length) return { card: best(due), source: "due" };
  if (difficult.length) return { card: best(difficult), source: "difficult" };
  const relaxed = fresh(new Set());
  if (relaxed) return { card: relaxed, source: "new" };
  if (rest.length) return { card: best(rest), source: "review" };
  // Only the last card is left: show it again rather than nothing.
  const last = options.lastKey ? cardOf(options.lastKey) : null;
  return last && inPool(last, pool) ? { card: last, source: "review" } : null;
}

/** Verbs of the last VERB_GAP exercises (plus the card on screen). */
export function recentVerbs(state: TrainerState, lastKey?: string) {
  const verbs = new Set<string>();
  if (lastKey) verbs.add(lastKey.slice(0, lastKey.indexOf("|")));
  for (const event of state.history.slice(-VERB_GAP)) verbs.add(event.k.slice(0, event.k.indexOf("|")));
  return verbs;
}

/**
 * A form never seen. Verbs take turns: the next new form comes from the verb with the fewest forms
 * practised so far, inside a window of the most frequent verbs that grows as the student advances.
 * So the session moves through ser, estar, tener, hacer, ir… one form each, then a second form of
 * each, and new verbs keep coming in, instead of drilling every person of the same verb in a row.
 */
export function newCard(state: TrainerState, pool: Pool, lastKey?: string, random = Math.random, avoid: Set<string> = new Set()): Card | null {
  const slots = slotsOf(pool);
  if (!slots.length) return null;
  const lastVerb = lastKey?.split("|")[0];
  const seen = new Map<string, number>();
  for (const key of Object.keys(state.records)) {
    const verb = key.slice(0, key.indexOf("|"));
    if (pool.verbSet.has(verb)) seen.set(verb, (seen.get(verb) ?? 0) + 1);
  }
  const freshSlots = (verb: string) => slots
    .map((slot) => ({ verb, tense: slot.tense, pronoun: slot.pronoun }))
    .filter((card) => { const key = keyOf(card); return !state.records[key] && !pool.excluded.has(key) && answersFor(card).length > 0; });
  // Window: the verbs already started plus a few more, most frequent first.
  const window = Math.min(pool.verbs.length, Math.max(NEW_WINDOW, seen.size + NEW_WINDOW_STEP));
  let best: { verb: string; cards: Card[] }[] = [];
  let bestCount = Infinity;
  for (let index = 0; index < pool.verbs.length; index++) {
    const verb = pool.verbs[index];
    const count = seen.get(verb) ?? 0;
    if (index >= window && best.length) break;
    if (count > bestCount || avoid.has(verb)) continue;
    const cards = freshSlots(verb);
    if (!cards.length) continue;
    if (count < bestCount) { bestCount = count; best = []; }
    best.push({ verb, cards });
  }
  if (!best.length) return null;
  const others = best.filter((item) => item.verb !== lastVerb);
  const choices = (others.length ? others : best).slice(0, 4);
  const chosen = choices[Math.floor(random() * choices.length)];
  return chosen.cards[Math.floor(random() * chosen.cards.length)];
}
/** New verbs enter this window (most frequent first); it grows as verbs are started. */
export const NEW_WINDOW = 12;
export const NEW_WINDOW_STEP = 6;

export function dueCount(state: TrainerState, pool: Pool, now = Date.now()) {
  const minutes = minutesNow(now);
  let count = 0;
  for (const [key, tuple] of Object.entries(state.records)) {
    if (tuple[1] > minutes) continue;
    const card = cardOf(key);
    if (card && inPool(card, pool)) count++;
  }
  return count;
}

// ── Daily goal and statistics ──

export function daily(state: TrainerState, goal: number, today = localDay()) {
  const done = state.days[today] ?? 0;
  return { goal, done, remaining: Math.max(0, goal - done), percent: Math.min(100, Math.round((done / Math.max(1, goal)) * 100)), reached: Boolean(state.goals[today]) || done >= goal };
}

/** Consecutive days with the goal reached, ending today (or yesterday until midnight). */
export function goalStreak(goals: Record<string, 1 | number>, today = new Date()): number {
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!goals[localDay(cursor)]) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (goals[localDay(cursor)]) { streak++; cursor.setDate(cursor.getDate() - 1); }
  return streak;
}
export function bestGoalStreak(goals: Record<string, 1 | number>): number {
  const days = Object.keys(goals).sort();
  let best = 0;
  let run = 0;
  let previous: Date | null = null;
  for (const day of days) {
    const [y, m, d] = day.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    run = previous && Math.round((date.getTime() - previous.getTime()) / 86400000) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    previous = date;
  }
  return best;
}

type Bucket = { key: string; label: string; forms: number; mastered: number; correct: number; evaluated: number; easy: number; hard: number };
const bucket = (key: string, label: string): Bucket => ({ key, label, forms: 0, mastered: 0, correct: 0, evaluated: 0, easy: 0, hard: 0 });
function add(target: Bucket, r: LearningRecord) {
  target.forms++;
  if (r.step >= MASTERED_STEP) target.mastered++;
  target.correct += r.correct;
  target.evaluated += r.correct + r.incorrect;
  target.easy += r.easy;
  target.hard += r.hard;
}

export type TrainerStats = {
  total: number; today: number; correct: number; incorrect: number; easy: number; hard: number;
  /** correct / (correct + incorrect): written answers only. */
  accuracy: number | null;
  /** easy / (easy + hard): self-rated cards (flashcards and written answers both get a rating). */
  easyShare: number | null;
  verbs: number; forms: number; mastered: number; learning: number; difficult: number;
  streak: number; bestStreak: number;
  byTense: Bucket[]; byPronoun: Bucket[]; byType: Bucket[]; hardestVerbs: { verb: string; hard: number; forms: number }[];
  lastDays: { day: string; count: number; goal: boolean }[];
};
export function statsFor(state: TrainerState, today = new Date()): TrainerStats {
  const tenses = new Map<string, Bucket>();
  const pronouns = new Map<string, Bucket>();
  const types = new Map<string, Bucket>([["regular", bucket("regular", "Regulares")], ["irregular", bucket("irregular", "Irregulares")]]);
  const verbs = new Map<string, { hard: number; forms: number }>();
  let correct = 0; let incorrect = 0; let easy = 0; let hard = 0; let mastered = 0; let learning = 0; let difficult = 0;
  for (const [key, tuple] of Object.entries(state.records)) {
    const card = cardOf(key);
    if (!card) continue;
    const r = unpack(tuple);
    correct += r.correct; incorrect += r.incorrect; easy += r.easy; hard += r.hard;
    const status = statusOf(r);
    if (status === "mastered") mastered++; else if (status === "difficult") difficult++; else learning++;
    const tenseInfo = PRACTICE_TENSE.get(card.tense)!;
    if (!tenses.has(card.tense)) tenses.set(card.tense, bucket(card.tense, tenseInfo.short));
    add(tenses.get(card.tense)!, r);
    const pronounKey = card.pronoun === "-" ? "-" : card.pronoun;
    if (!pronouns.has(pronounKey)) pronouns.set(pronounKey, bucket(pronounKey, pronounKey === "-" ? "sin persona" : PRONOUN.get(card.pronoun as PronounKey)!.label));
    add(pronouns.get(pronounKey)!, r);
    if (isDrillable(card.verb)) add(types.get(verbType(card.verb))!, r);
    const v = verbs.get(card.verb) ?? { hard: 0, forms: 0 };
    v.hard += r.hard; v.forms++;
    verbs.set(card.verb, v);
  }
  const order = new Map(PRACTICE_TENSES.map((tense, index) => [tense.key as string, index]));
  const pronounOrder = new Map(PRONOUNS.map((pronoun, index) => [pronoun.key as string, index]));
  const lastDays: { day: string; count: number; goal: boolean }[] = [];
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  cursor.setDate(cursor.getDate() - 13);
  for (let i = 0; i < 14; i++) {
    const day = localDay(cursor);
    lastDays.push({ day, count: state.days[day] ?? 0, goal: Boolean(state.goals[day]) });
    cursor.setDate(cursor.getDate() + 1);
  }
  return {
    total: Object.values(state.days).reduce((sum, value) => sum + value, 0),
    today: state.days[localDay(today)] ?? 0,
    correct, incorrect, easy, hard,
    accuracy: correct + incorrect ? Math.round((correct / (correct + incorrect)) * 100) : null,
    easyShare: easy + hard ? Math.round((easy / (easy + hard)) * 100) : null,
    verbs: verbs.size, forms: Object.keys(state.records).length, mastered, learning, difficult,
    streak: goalStreak(state.goals, today), bestStreak: bestGoalStreak(state.goals),
    byTense: [...tenses.values()].sort((a, b) => (order.get(a.key) ?? 99) - (order.get(b.key) ?? 99)),
    byPronoun: [...pronouns.values()].sort((a, b) => (pronounOrder.get(a.key) ?? 99) - (pronounOrder.get(b.key) ?? 99)),
    byType: [...types.values()].filter((item) => item.forms),
    hardestVerbs: [...verbs].filter(([, v]) => v.hard > 0).sort((a, b) => b[1].hard - a[1].hard).slice(0, 8).map(([verb, v]) => ({ verb, ...v })),
    lastDays,
  };
}

/** Status of each form of a verb, for the dictionary (reading never changes progress). */
export function verbProgress(state: TrainerState, verb: string): Record<string, LearningStatus> {
  const out: Record<string, LearningStatus> = {};
  const prefix = `${verb}|`;
  for (const [key, tuple] of Object.entries(state.records)) if (key.startsWith(prefix)) out[key] = statusOf(unpack(tuple));
  return out;
}

/** Merges two states (browser and account): per form the most recently reviewed record wins. */
export function mergeStates(a: TrainerState, b: TrainerState): TrainerState {
  const records = { ...a.records };
  for (const [key, tuple] of Object.entries(b.records)) {
    const mine = records[key];
    if (!mine || tuple[8] > mine[8] || (tuple[8] === mine[8] && tuple[2] > mine[2])) records[key] = tuple;
  }
  const days = { ...a.days };
  for (const [day, count] of Object.entries(b.days)) days[day] = Math.max(days[day] ?? 0, count);
  const newer = b.updatedAt > a.updatedAt ? b : a;
  const seen = new Set<string>();
  const history = [...a.history, ...b.history].sort((x, y) => x.t - y.t).filter((event) => {
    const id = `${event.t}|${event.k}`;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  }).slice(-HISTORY_MAX);
  return {
    v: 2, records, days, goals: { ...a.goals, ...b.goals }, count: Math.max(a.count, b.count), history,
    settings: newer.settings ?? a.settings ?? b.settings, updatedAt: Math.max(a.updatedAt, b.updatedAt),
  };
}

export { frequencyRank, VERBS_BY_FREQUENCY };
