import type { Block, LiveLesson } from './types';

/**
 * The wall halfway through a FREE class (owner plan, 2026-12-01, phase 3): without an account a free
 * class opens up to 60 % of its content, the theory and two exercises, and stops there. The cut
 * happens on the server, before the lesson reaches the browser: the rest of the class is not in the
 * page. Since 2026-12-21 (owner: «enteras con cuenta gratis») anyone with an account, free or PRO,
 * gets the whole class from /api/grammar/clase-completa, which checks the session on the server.
 */
export const FREE_WALL_SHARE = 0.6;
export const FREE_WALL_EXERCISES = 2;

/** The owner's wall sentence of 2026-12-01 with its ending of 2026-12-21: the rest is free with an account, no longer «está en PRO». */
export const FREE_WALL_TEXT = 'Has visto la teoría y la práctica inicial. El resto —ejercicios, audio, conversación y escritura— se abre gratis con tu cuenta.';
/** The way on: the free account, created without leaving the class (the registration gate opens over it). */
export const FREE_WALL_ACCOUNT_LABEL = 'Crear cuenta gratis y seguir';
/** The label on a stage the wall keeps closed, in the class menu. */
export const FREE_WALL_LOCKED_LABEL = 'Con cuenta';
/** The pass stays on the wall for whoever wants every class today; it no longer says «continuar la clase», which is free. */
export const FREE_WALL_PASS_LABEL = 'Todas las clases 24 h · $1';
/** The pass as a link to /pase, where the class is not the context (PDF button). */
export const DAY_PASS_LINK_LABEL = 'Pase de un día · $1';
export const FREE_WALL_PLANS_LABEL = 'Ver planes';
/** Under the one-click pass button on the wall (2026-12-11): pressing it is the express request for immediate access. */
export const FREE_WALL_CONSENT = 'Pago único, sin suscripción: abre todas las clases 24 horas. Al pagar pides acceso inmediato y aceptas que, al empezar a usarlo, pierdes el derecho de desistimiento de 14 días.';

export type FreeWall = { lessonId: number; keptSteps: number; totalSteps: number; lockedStages: { id: string; label: string; icon: string }[] };

const EXERCISES = new Set<Block['kind']>(['choice', 'classify', 'fix', 'chat-fill', 'build', 'machine', 'rewrite']);

/** Every Spanish string a block tree holds, to keep only the English help the kept part uses. */
function strings(value: unknown, out: Set<string>) {
  if (typeof value === 'string') out.add(value);
  else if (Array.isArray(value)) for (const item of value) strings(item, out);
  else if (value && typeof value === 'object') for (const item of Object.values(value)) strings(item, out);
  return out;
}

export function freeWallCut(lesson: LiveLesson): { lesson: LiveLesson; wall: FreeWall } {
  const steps = lesson.stages.flatMap(stage => stage.steps);
  const total = steps.length;
  const limit = Math.max(1, Math.floor(total * FREE_WALL_SHARE));
  // The theory is every stage before «Practicar» (their quick checks included); the two exercises
  // are the first two of the practice that follows.
  const practice = lesson.stages.findIndex(stage => stage.id === 'practicar');
  const theory = practice > 0 ? lesson.stages.slice(0, practice).reduce((n, stage) => n + stage.steps.length, 0) : 0;
  let exercises = 0;
  let kept = limit;
  for (let i = theory; i < total; i++) {
    exercises += steps[i].blocks.filter(block => EXERCISES.has(block.kind)).length;
    if (exercises >= FREE_WALL_EXERCISES) { kept = Math.min(limit, i + 1); break; }
  }
  let seen = 0;
  const stages: LiveLesson['stages'] = [];
  const lockedStages: FreeWall['lockedStages'] = [];
  for (const stage of lesson.stages) {
    const room = kept - seen;
    seen += stage.steps.length;
    if (room <= 0) { lockedStages.push({ id: stage.id, label: stage.label, icon: stage.icon }); continue; }
    stages.push(room >= stage.steps.length ? stage : { ...stage, steps: stage.steps.slice(0, room) });
  }
  const cut: LiveLesson = { ...lesson, stages };
  if (lesson.english) {
    const used = strings([cut.title, cut.subtitle, cut.legend, cut.stages], new Set<string>());
    cut.english = Object.fromEntries(Object.entries(lesson.english).filter(([spanish]) => used.has(spanish)));
  }
  if (lesson.optionNotes) {
    const used = strings(cut.stages, new Set<string>());
    cut.optionNotes = Object.fromEntries(Object.entries(lesson.optionNotes).filter(([option]) => used.has(option)));
  }
  return { lesson: cut, wall: { lessonId: lesson.id, keptSteps: kept, totalSteps: total, lockedStages } };
}
