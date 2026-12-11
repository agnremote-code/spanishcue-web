import { normalizeAutoestudioPath } from '../app/autoestudio/access';
import { homeworkTopicAt } from '../app/autoestudio/topics';
import type { ShareSession } from '../app/autoestudio/progress/server-adapter';
/** Erase every browser-controlled pass header, then add only verified display scope. */
/**
 * `allLevels`: the pass comes from the owner or a teacher with full access. Their students
 * never meet a lock: every week of every level and every topic opens (Ale, 2026-12-11).
 */
export function applyShareHeaders(headers: Headers, session: ShareSession | null, allLevels = false): void {
  for (const key of [...headers.keys()]) if (key.toLowerCase().startsWith('x-autoestudio-')) headers.delete(key);
  if (!session) return;
  headers.set('x-autoestudio-pass-id',session.passId);
  headers.set('x-autoestudio-learner-id',session.learnerId);
  headers.set('x-autoestudio-level',session.level);
  headers.set('x-autoestudio-revision',String(session.revision));
  headers.set('x-autoestudio-alias',encodeURIComponent(session.alias));
  if (allLevels) headers.set('x-autoestudio-all-levels','1');
}
export function shareAllowsPath(path: string, session: ShareSession | null, allLevels = false): boolean {
  // A Homework topic is assigned on its own: any valid student pass opens it, whatever its level.
  if (session && homeworkTopicAt(path)) return true;
  const match=/^\/autoestudio\/(a1|a2|b1|b2|c1|c2)\/semana-([1-9]|1\d|20)$/.exec(normalizeAutoestudioPath(path));
  return Boolean(session && match && (allLevels || match[1]===session.level));
}
