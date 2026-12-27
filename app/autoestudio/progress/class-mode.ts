"use client";

import { useCallback, useSyncExternalStore } from "react";

/** The teacher's choice stays on this device, so every week opens empty until it is turned off. */
export const CLASS_MODE_KEY = "spanishcue.autoestudio.class-mode.v1";
const listeners = new Set<() => void>();
let memory: boolean | null = null;

function read(): boolean {
  if (memory !== null) return memory;
  try { return window.localStorage.getItem(CLASS_MODE_KEY) === "1"; } catch { return false; }
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useClassMode(allowed: boolean): [boolean, (on: boolean) => void] {
  const on = useSyncExternalStore(subscribe, read, () => false);
  const set = useCallback((next: boolean) => {
    memory = next;
    try { window.localStorage.setItem(CLASS_MODE_KEY, next ? "1" : "0"); } catch { /* Kept for this visit only. */ }
    listeners.forEach((listener) => listener());
  }, []);
  return [allowed && on, set];
}
