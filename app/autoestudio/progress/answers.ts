"use client";

import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";

/**
 * Everything a learner typed, picked, placed, checked or opened inside a week
 * (answers, verdicts, unlocked listening stages, ticked checklists, quiz round).
 * Sections unmount when the learner moves between them, so without this every
 * exercise came back empty after visiting the theory again. Kept on this
 * browser, one entry per learner and week; the server only ever receives the
 * structural progress (sections done, quiz score), never raw answers.
 */
export type AnswerStore = {
  get(key: string): unknown;
  set(key: string, value: unknown): void;
  clear(prefix: string): void;
  remove(keys: readonly string[]): void;
};

type StorageLike = Pick<Storage, "getItem" | "setItem">;

export const ANSWERS_STORAGE_PREFIX = "spanishcue.autoestudio.answers.v1";
const MAX_BYTES = 200_000;

export function answersStorageKey(scope: string, moduleId: string): string {
  return `${ANSWERS_STORAGE_PREFIX}.${scope}.${moduleId}`;
}

export function createAnswerStore(storage: StorageLike | null, storageKey: string): AnswerStore {
  let values: Record<string, unknown> = {};
  try {
    const raw = storage?.getItem(storageKey);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) values = parsed as Record<string, unknown>;
  } catch {
    values = {};
  }
  const persist = () => {
    try {
      const json = JSON.stringify(values);
      if (json.length <= MAX_BYTES) storage?.setItem(storageKey, json);
    } catch {
      // Storage full or blocked (private mode): answers then live for this visit only.
    }
  };
  return {
    get: (key) => values[key],
    set(key, value) {
      if (JSON.stringify(values[key]) === JSON.stringify(value)) return;
      values = { ...values, [key]: value };
      persist();
    },
    clear(prefix) {
      const kept = Object.fromEntries(Object.entries(values).filter(([key]) => !key.startsWith(prefix)));
      if (Object.keys(kept).length === Object.keys(values).length) return;
      values = kept;
      persist();
    },
    remove(keys) {
      const gone = new Set(keys);
      values = Object.fromEntries(Object.entries(values).filter(([key]) => !gone.has(key)));
      persist();
    },
  };
}

/**
 * One section's view of the week's answers. It remembers which keys the section
 * asked for, so "restart this section" clears exactly those and nothing else.
 */
export function sectionAnswers(store: AnswerStore): AnswerStore & { reset(): void } {
  const used = new Set<string>();
  return {
    get(key) { used.add(key); return store.get(key); },
    set(key, value) { used.add(key); store.set(key, value); },
    clear: store.clear,
    remove: store.remove,
    reset() { store.remove([...used]); },
  };
}

/** Same JSON shape as the fresh value: guards against answers saved for an older version of a week. */
export function sameShape(stored: unknown, initial: unknown): boolean {
  if (initial === null || initial === undefined) return stored === null || ["number", "string", "boolean"].includes(typeof stored);
  if (Array.isArray(initial)) {
    if (!Array.isArray(stored)) return false;
    // Fixed-size grids (one cell per gap) must keep their size; open lists may grow.
    if (initial.length > 0 && stored.length !== initial.length) return false;
    return initial.length === 0 ? stored.every((v) => ["number", "string", "boolean"].includes(typeof v) || v === null) : stored.every((v, i) => sameShape(v, initial[i]));
  }
  if (typeof initial === "object") return Boolean(stored) && typeof stored === "object" && !Array.isArray(stored);
  return typeof stored === typeof initial;
}

/**
 * useState that survives leaving the section and reloading the page.
 * Without a store or a key it is exactly useState.
 */
export function useSaved<T>(store: AnswerStore | undefined, key: string | undefined, initial: T | (() => T), valid?: (value: unknown) => boolean): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    const fresh = typeof initial === "function" ? (initial as () => T)() : initial;
    if (!store || !key) return fresh;
    const stored = store.get(key);
    if (stored === undefined) return fresh;
    return (valid ? valid(stored) : sameShape(stored, fresh)) ? (stored as T) : fresh;
  });
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (store && key) store.set(key, value);
  }, [store, key, value]);
  const set = useCallback<Dispatch<SetStateAction<T>>>((next) => setValue(next), []);
  return [value, set];
}
