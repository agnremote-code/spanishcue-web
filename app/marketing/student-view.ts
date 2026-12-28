/**
 * Students of a teacher never see anything that leads to a payment (Ale, 2026-12-15: «esos no tienen que tener
 * acceso a poner tarjeta»). A student's browser carries the HttpOnly pass cookie, which scripts cannot read, so the
 * Worker adds this readable marker every time it renews a student pass. It only HIDES marketing: a forged marker
 * grants nothing, and the edge-cached HTML stays the same for everyone (the hiding happens in the browser).
 */
export const STUDENT_VIEW_COOKIE = "sc_alumno";
export const STUDENT_VIEW_MAX_AGE = 400 * 24 * 3600;
export const STUDENT_VIEW_SET_COOKIE = `${STUDENT_VIEW_COOKIE}=1; Path=/; Secure; SameSite=Lax; Max-Age=${STUDENT_VIEW_MAX_AGE}`;
/** The link a teacher sends from an exercise page (app/material-ele/ExerciseShare.tsx): that one visit carries no offers. No cookie, so a teacher who tries the link keeps the normal site. */
export const STUDENT_LINK_PARAM = "alumno";
/** Runs before paint: marks <html> and drops the free-version layout so no paid offer renders for a student. */
export const STUDENT_VIEW_BOOT = `try{if(/(?:^|;\\s*)${STUDENT_VIEW_COOKIE}=1(?:;|$)/.test(document.cookie)||/[?&]${STUDENT_LINK_PARAM}=1(?:&|$)/.test(location.search)){document.documentElement.classList.add("sc-student");document.body.classList.remove("has-free-bar")}}catch(e){}`;

export function hasStudentViewCookie(cookieHeader: string | null | undefined): boolean {
  return new RegExp(`(?:^|;\\s*)${STUDENT_VIEW_COOKIE}=1(?:;|$)`).test(cookieHeader || "");
}
export function isStudentLink(): boolean {
  try { return typeof window !== "undefined" && new URLSearchParams(window.location.search).get(STUDENT_LINK_PARAM) === "1"; } catch { return false; }
}
export function isStudentView(): boolean {
  try { return typeof document !== "undefined" && (hasStudentViewCookie(document.cookie) || isStudentLink()); } catch { return false; }
}
