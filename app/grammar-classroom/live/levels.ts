// How hard each practice step is, so a class can go from easy to hard and say so.
import type { LiveStage, LiveStep, StepLevel } from './types';

export const LEVEL_LABEL: Record<StepLevel, string> = { easy: 'Fácil', medium: 'Media', hard: 'Difícil' };

const RANK: Record<StepLevel, number> = { easy: 0, medium: 1, hard: 2 };

/** What an exercise asks for: recognising is easy, building or writing is medium. */
function byKind(step: LiveStep): StepLevel | undefined {
  const kinds = step.blocks.map(block => block.kind);
  if (kinds.some(kind => kind === 'rewrite' || kind === 'build' || kind === 'chat-fill' || kind === 'machine')) return 'medium';
  if (kinds.some(kind => kind === 'choice' || kind === 'fix' || kind === 'classify')) return 'easy';
  return undefined;
}

/**
 * A step's own level. Practice steps written before levels take the one their exercise has, never lower than the
 * step before: practice only goes up.
 */
export function stepLevel(stage: Pick<LiveStage, 'id' | 'steps'>, step: LiveStep): StepLevel | undefined {
  if (step.level) return step.level;
  if (stage.id !== 'practicar') return undefined;
  let level: StepLevel | undefined;
  for (const current of stage.steps) {
    const own = current.level ?? byKind(current);
    if (own && (!level || RANK[own] > RANK[level])) level = own;
    if (current === step) return level;
  }
  return undefined;
}
