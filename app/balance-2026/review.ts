import topics from './topics.json';
import {
  BALANCE_YEAR, CLASS_TYPES, FEELS, FREQUENCIES, GOALS, HIGHLIGHTS, IMPROVE, IMPROVE_SCALE, LEVELS,
  SKILLS, STYLE, TIME_WITH_ALE, WANTS, keysOf,
} from './questions';

/** One student's answers, as stored (JSON) and read by the owner summary. */
export type YearReview = {
  name: string;
  email: string;
  level: string;
  time: string;
  mood: number;
  word: string;
  progress: number;
  skills: Record<string, number>;
  highlights: string[];
  proud: string;
  hardest: string;
  classes: Record<string, { feel?: string; want?: string }>;
  style: Record<string, string>;
  grammar: Record<string, number>;
  goals: string[];
  goalText: string;
  targetLevel: string;
  frequency: string;
  improve: Record<string, string>;
  improveText: string;
  message: string;
  recommend: number;
};

export class ReviewError extends Error {
  constructor(message: string, public status = 400) { super(message); }
}

const topicCodes = new Set((topics as { code: string }[]).map(topic => topic.code));
const obj = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
const text = (value: unknown, max: number) => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '';
const longText = (value: unknown, max: number) => typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim().slice(0, max) : '';
const pick = (value: unknown, allowed: Set<string> | readonly string[]) => {
  const set = allowed instanceof Set ? allowed : new Set(allowed);
  return typeof value === 'string' && set.has(value) ? value : '';
};
const percent = (value: unknown) => typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.min(100, Math.round(value))) : null;
const list = (value: unknown, allowed: Set<string>) => Array.isArray(value)
  ? [...new Set(value.filter((item): item is string => typeof item === 'string' && allowed.has(item)))]
  : [];
function scores(value: unknown, allowed: Set<string>) {
  const out: Record<string, number> = {};
  for (const [key, raw] of Object.entries(obj(value))) {
    const score = percent(raw);
    if (allowed.has(key) && score !== null) out[key] = score;
  }
  return out;
}

/** Keeps only known questions and answers, with bounded text: the browser is never trusted. */
export function cleanReview(input: unknown): YearReview {
  const value = obj(input);
  const name = text(value.name, 80);
  if (!name) throw new ReviewError('Escribe tu nombre para que Ale sepa que eres tú.');
  const email = text(value.email, 254).toLowerCase();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ReviewError('Revisa tu email (o déjalo vacío).');
  const feels = keysOf(FEELS), wants = keysOf(WANTS);
  const classes: YearReview['classes'] = {};
  for (const type of CLASS_TYPES) {
    const answer = obj(obj(value.classes)[type.key]);
    const feel = pick(answer.feel, feels), want = pick(answer.want, wants);
    if (feel || want) classes[type.key] = { ...(feel ? { feel } : {}), ...(want ? { want } : {}) };
  }
  const style: Record<string, string> = {};
  for (const row of STYLE) {
    const choice = pick(obj(value.style)[row.key], keysOf(row.options));
    if (choice) style[row.key] = choice;
  }
  const improve: Record<string, string> = {};
  const scale = keysOf(IMPROVE_SCALE);
  for (const item of IMPROVE) {
    const choice = pick(obj(value.improve)[item.key], scale);
    if (choice) improve[item.key] = choice;
  }
  const mood = typeof value.mood === 'number' && Number.isInteger(value.mood) && value.mood >= 1 && value.mood <= 5 ? value.mood : 0;
  const recommend = typeof value.recommend === 'number' && Number.isInteger(value.recommend) && value.recommend >= 0 && value.recommend <= 10 ? value.recommend : -1;
  return {
    name, email,
    level: pick(value.level, LEVELS),
    time: pick(value.time, keysOf(TIME_WITH_ALE)),
    mood,
    word: text(value.word, 40),
    progress: percent(value.progress) ?? -1,
    skills: scores(value.skills, keysOf(SKILLS)),
    highlights: list(value.highlights, keysOf(HIGHLIGHTS)),
    proud: longText(value.proud, 1500),
    hardest: longText(value.hardest, 1500),
    classes, style,
    grammar: scores(value.grammar, topicCodes),
    goals: list(value.goals, keysOf(GOALS)),
    goalText: longText(value.goalText, 1500),
    targetLevel: pick(value.targetLevel, LEVELS),
    frequency: pick(value.frequency, keysOf(FREQUENCIES)),
    improve,
    improveText: longText(value.improveText, 2000),
    message: longText(value.message, 2000),
    recommend,
  };
}

const MAX_BODY = 64 * 1024;

export async function readReviewRequest(request: Request): Promise<{ key: string; review: YearReview }> {
  if (request.headers.get('origin') !== new URL(request.url).origin) throw new ReviewError('Origen no válido.', 403);
  if (!request.headers.get('content-type')?.startsWith('application/json')) throw new ReviewError('Formato no válido.', 415);
  if (Number(request.headers.get('content-length') || 0) > MAX_BODY) throw new ReviewError('Demasiado largo.', 413);
  const raw = await request.text();
  if (raw.length > MAX_BODY) throw new ReviewError('Demasiado largo.', 413);
  let body: Record<string, unknown>;
  try { body = obj(JSON.parse(raw)); } catch { throw new ReviewError('Formato no válido.'); }
  const key = typeof body.requestKey === 'string' && /^[a-zA-Z0-9_-]{16,100}$/.test(body.requestKey) ? body.requestKey : '';
  if (!key) throw new ReviewError('Formato no válido.');
  return { key, review: cleanReview(body.review) };
}

/** Idempotent: a retried send with the same browser key keeps the first row. */
export async function saveReview(db: D1Database, key: string, review: YearReview, now = Date.now()) {
  await db.prepare('INSERT OR IGNORE INTO student_year_reviews (id, year, student_name, student_email, payload, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(key, BALANCE_YEAR, review.name, review.email || null, JSON.stringify(review), Math.floor(now / 1000)).run();
  return { ok: true };
}

export type StoredReview = { id: string; createdAt: number; review: YearReview };

/** Latest answer per student name (case-insensitive), newest first. Older sends stay in the table. */
export async function listReviews(db: D1Database, year = BALANCE_YEAR): Promise<StoredReview[]> {
  const { results } = await db.prepare('SELECT id, payload, created_at FROM student_year_reviews WHERE year = ? ORDER BY created_at DESC LIMIT 500')
    .bind(year).all<{ id: string; payload: string; created_at: number }>();
  const seen = new Set<string>();
  const out: StoredReview[] = [];
  for (const row of results ?? []) {
    let review: YearReview;
    try { review = cleanReview(JSON.parse(row.payload)); } catch { continue; }
    const who = review.name.toLocaleLowerCase('es');
    if (seen.has(who)) continue;
    seen.add(who);
    out.push({ id: row.id, createdAt: row.created_at, review });
  }
  return out;
}
