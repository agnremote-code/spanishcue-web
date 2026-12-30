import { useEffect, useState } from "react";
import { PANEL_HINT_COOKIE } from "./guest-panel";
import { cookieValue } from "../prueba/trial";

/** The one student the trial bar and the end-of-trial offers speak of: real counts from the teacher's own panel. */
export type StudentStatus = { alias: string | null; level: string; pending: number; started: boolean };
type Pass = { learnerId: string | null; level: string; revokedAt: string | null; createdAt: string; alias: string | null; summary?: { lastActivity: string | null } | null; errors?: { total: number; corrected: number } | null };

const KEY = "spanishcue.student-status";
const FRESH_MS = 5 * 60_000;
export const STUDENT_EVENT = "spanishcue:student";

/** Most mistakes left to review first, then who studied, then the newest. Null without students. */
export function pickStudent(passes: readonly Pass[]): StudentStatus | null {
  const list = passes.filter((pass) => !pass.revokedAt).map((pass) => {
    const pending = Math.max(0, (pass.errors?.total ?? 0) - (pass.errors?.corrected ?? 0));
    return { alias: pass.alias, level: pass.level, pending, started: Boolean(pass.summary?.lastActivity) || (pass.errors?.total ?? 0) > 0, createdAt: pass.createdAt };
  });
  list.sort((a, b) => b.pending - a.pending || Number(b.started) - Number(a.started) || b.createdAt.localeCompare(a.createdAt));
  const first = list[0];
  return first ? { alias: first.alias, level: first.level, pending: first.pending, started: first.started } : null;
}

/** A new student or a visit to the panel: the next read asks the server again. */
export function forgetStudentStatus(): void {
  try { sessionStorage.removeItem(KEY); window.dispatchEvent(new Event(STUDENT_EVENT)); } catch { /* It expires by itself. */ }
}

async function readStatus(): Promise<StudentStatus | null> {
  if (cookieValue(document.cookie, PANEL_HINT_COOKIE) !== "1") return null;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as { at: number; status: StudentStatus | null } | null;
    if (saved && Date.now() - saved.at < FRESH_MS) return saved.status;
  } catch { /* Ask the server. */ }
  const response = await fetch("/api/autoestudio/passes", { cache: "no-store", credentials: "same-origin" });
  if (!response.ok) return null;
  const status = pickStudent(((await response.json()) as { passes: Pass[] }).passes);
  try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), status })); } catch { /* No storage: it is read again. */ }
  return status;
}

/** Null until known, and for every visitor without students: no request leaves the browser of someone who has none. */
export function useStudentStatus(): StudentStatus | null {
  const [status, setStatus] = useState<StudentStatus | null>(null);
  useEffect(() => {
    let active = true;
    const read = () => { readStatus().then((value) => { if (active) setStatus(value); }).catch(() => {}); };
    read();
    window.addEventListener(STUDENT_EVENT, read);
    return () => { active = false; window.removeEventListener(STUDENT_EVENT, read); };
  }, []);
  return status;
}

export const studentName = (status: Pick<StudentStatus, "alias" | "level">, es: boolean) => status.alias ?? (es ? `tu alumno de ${status.level.toUpperCase()}` : `your ${status.level.toUpperCase()} student`);

/** One true sentence about the student. Never «0 errores»: a student who has not started is said to have not started. */
export function studentLine(status: StudentStatus, es: boolean): string {
  const name = studentName(status, es), who = name.charAt(0).toUpperCase() + name.slice(1);
  if (status.pending > 0) return es
    ? `${who} tiene ${status.pending} ${status.pending === 1 ? "error" : "errores"} para repasar`
    : `${who} has ${status.pending} ${status.pending === 1 ? "mistake" : "mistakes"} to review`;
  if (status.started) return es ? `${who} ya empezó sus deberes` : `${who} has started the homework`;
  return es ? `${who} todavía no empezó sus deberes` : `${who} has not started the homework yet`;
}
