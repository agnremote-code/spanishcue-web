import type { LiveLesson } from './types';

/** The class as the page shows it: the topic sheet's own data stays on the server (only /api/grammar/pdf returns it). */
export function withoutPdf<T extends LiveLesson | undefined>(lesson: T): T {
  if (!lesson || !lesson.pdf) return lesson;
  const { pdf: _pdf, ...rest } = lesson;
  void _pdf;
  return rest as T;
}
