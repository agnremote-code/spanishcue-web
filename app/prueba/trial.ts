/**
 * «Prueba gratis de 7 días, sin tarjeta» (owner decision, 2026-12-22: «Quien deja su email o crea cuenta abre todo
 * 7 días, una sola vez. Después paga o vuelve al plan gratis. El pase de US$1 queda como alternativa.»).
 *
 * One trial per email, with no new table:
 *  - Email only: the 7 days run from the moment the email first entered the list (newsletter_subscribers.created_at,
 *    which never changes). The browser carries that end in a signed HttpOnly cookie, so the Worker reads no database
 *    and leaving the same email again never restarts the days.
 *  - Account: an access_grants row with source «free_trial» (one per user by the table's unique index), created with the
 *    account or, for accounts older than the launch, when the teacher activates it. It reuses the email's window when
 *    the email already had one (db/trial.ts).
 * Emails from before TRIAL_LAUNCH_SECONDS have no window of their own: their owner creates the free account (the
 * trial starts with it) or, with an older account, activates it once at /prueba. The mail that announces the trial to
 * that list opens one fixed window for all of them (LIST_TRIAL_* below).
 *
 * What a trial opens: every class, its audio and private files, exactly like PRO. A browser without a session
 * (email only) uses the classes on screen; the PDF of a grammar topic is stamped with a verified email, so it asks
 * for the free account (app/api/grammar/pdf). Buying is never blocked by a trial (paidAccessFromHeaders).
 *
 * Imported by the Worker, route handlers and client components: Web Crypto only, no server modules.
 */
import { FREE_TRIAL_DAYS } from "../site-facts";

export const TRIAL_DAYS = FREE_TRIAL_DAYS;
export const TRIAL_SECONDS = TRIAL_DAYS * 24 * 3600;
/**
 * 2026-12-22 13:57 UTC: the minute the trial went live on the site (the production deploy ended at 13:56:42, and no
 * email entered the list between 13:44 and 14:03 that day). An email first seen before it was never offered the 7
 * days (its mails did not mention them), so it has no window of its own.
 */
export const TRIAL_LAUNCH_SECONDS = Date.UTC(2026, 11, 22, 13, 57, 0) / 1000;
/** Signed proof of the trial window (HttpOnly). The readable twin below only drives what the page shows. */
export const TRIAL_COOKIE = "__Host-sc-prueba";
export const TRIAL_HINT_COOKIE = "sc_prueba";
/** Kept after the end, so the walls can say «tu prueba terminó» instead of offering it again. */
export const TRIAL_COOKIE_MAX_AGE = 90 * 24 * 3600;
/** Unix seconds when today's full access comes only from a trial. Set by the Worker, stripped from browser input (app/firebase-session.ts). */
export const TRIAL_HEADER = "x-chespanish-trial-expires";
/** «1» when that trial belongs to a browser without a session (email only): classes on screen, no topic PDF. */
export const TRIAL_GUEST_HEADER = "x-chespanish-trial-guest";
/** access_grants.source of an account's free trial. Not «trial»: billing uses that word for a paid first period. */
export const TRIAL_GRANT_SOURCE = "free_trial";
export const TRIAL_PLAN_CODE = "prueba-7-dias";
export const TRIAL_PATH = "/prueba";
/** Who a PRO page was served to when the trial has no account (licence mark, app/license-watermark.ts): the list entry of its email. */
export const trialLicensee = (subscriberId: string) => `prueba:${subscriberId}`;

const encoder = new TextEncoder();
const hex = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
const usableSecret = (secret: string | undefined): secret is string => Boolean(secret && secret.length >= 32);
const TOKEN = /^v1\.([a-f0-9]{48})\.(\d{10})\.([a-f0-9]{64})$/;

/** End of the trial for an email first seen at `firstSeenSeconds`, or null when it came before the launch. */
export function trialEndFor(firstSeenSeconds: number): number | null {
  if (!Number.isFinite(firstSeenSeconds) || firstSeenSeconds < TRIAL_LAUNCH_SECONDS) return null;
  return Math.floor(firstSeenSeconds) + TRIAL_SECONDS;
}

/**
 * The list from before the trial existed. The teachers who left their email before TRIAL_LAUNCH_SECONDS were never
 * offered their 7 days, so the mail that announces the trial to them (planned for Thursday 2027-01-07, the week
 * classes start again) opens one window for all of them: leaving that same email again while it runs opens
 * everything until its end. The end is the same for every one of those emails, so this window cannot be restarted or
 * chained, and it needs no table. It ends on Thursday 14 at 21:59 in Spain, which is still Thursday 14 from the
 * Americas to Moscow, so the mail and every page can say «hasta el jueves 14 de enero». It opens a few hours before
 * the mail goes out. Accounts are not touched by it: an account's 7 days still start with the account.
 */
export const LIST_TRIAL_START_SECONDS = Date.UTC(2027, 0, 7, 5, 0, 0) / 1000;
export const LIST_TRIAL_END_SECONDS = Date.UTC(2027, 0, 14, 20, 59, 59) / 1000;

/** True while the window of the list from before the trial runs. */
export const listTrialRunning = (nowSeconds = Math.floor(Date.now() / 1000)) => nowSeconds >= LIST_TRIAL_START_SECONDS && nowSeconds < LIST_TRIAL_END_SECONDS;

/** End of the list window for an email first seen at `firstSeenSeconds` (before the launch), only while that window runs. */
export function listTrialEndFor(firstSeenSeconds: number, nowSeconds: number): number | null {
  if (!Number.isFinite(firstSeenSeconds) || firstSeenSeconds >= TRIAL_LAUNCH_SECONDS) return null;
  return listTrialRunning(nowSeconds) ? LIST_TRIAL_END_SECONDS : null;
}

/** Seconds of an ISO date stored by the newsletter table (`new Date().toISOString()`), or NaN. */
export function secondsFromIso(value: string | null | undefined): number {
  const ms = typeof value === "string" ? Date.parse(value) : NaN;
  return Number.isFinite(ms) ? Math.floor(ms / 1000) : NaN;
}

async function signature(secret: string, message: string) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  // Domain-separated from the gift cookie and the Autoestudio share tokens that use the same secret.
  return hex(new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(`prueba-gratis:${message}`))));
}

/** `v1.<subscriber id>.<end>.<signature>`: also the `c` value of the link in the mail (/api/prueba/abrir). */
export async function trialToken(secret: string | undefined, subscriberId: string, end: number): Promise<string | null> {
  if (!usableSecret(secret) || !/^[a-f0-9]{48}$/.test(subscriberId) || !Number.isInteger(end) || String(end).length !== 10) return null;
  const payload = `v1.${subscriberId}.${end}`;
  return `${payload}.${await signature(secret, payload)}`;
}

export type TrialWindow = { subscriberId: string; end: number };

/** The window of an authentic token, whatever its end. Null for anything forged, malformed or signed with another secret. */
export async function readTrialToken(token: string | null | undefined, secret: string | undefined): Promise<TrialWindow | null> {
  if (!token || token.length > 140 || !usableSecret(secret)) return null;
  const match = TOKEN.exec(token);
  if (!match) return null;
  const expected = await signature(secret, `v1.${match[1]}.${match[2]}`);
  let difference = 0;
  for (let i = 0; i < expected.length; i++) difference |= match[3].charCodeAt(i) ^ expected.charCodeAt(i);
  return difference === 0 ? { subscriberId: match[1], end: Number(match[2]) } : null;
}

export function cookieValue(cookieHeader: string | null | undefined, name: string): string | null {
  for (const part of (cookieHeader ?? "").split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return null;
}

/** The trial this browser carries (authentic cookie), ended or not. */
export function trialFromCookie(cookieHeader: string | null | undefined, secret: string | undefined) {
  return readTrialToken(cookieValue(cookieHeader, TRIAL_COOKIE), secret);
}

/** The trial this browser carries, only while it runs. */
export async function activeTrialFromCookie(cookieHeader: string | null | undefined, secret: string | undefined, nowSeconds = Math.floor(Date.now() / 1000)) {
  const trial = await trialFromCookie(cookieHeader, secret);
  return trial && trial.end > nowSeconds ? trial : null;
}

/** The readable end of a trial (display only). */
export const trialHintCookie = (end: number) => `${TRIAL_HINT_COOKIE}=${end}; Path=/; Secure; SameSite=Lax; Max-Age=${TRIAL_COOKIE_MAX_AGE}`;
export const TRIAL_HINT_CLEAR = `${TRIAL_HINT_COOKIE}=; Path=/; Secure; SameSite=Lax; Max-Age=0`;

/** The two cookies of a trial: the signed one the Worker trusts and the readable end the page shows. */
export function trialSetCookies(token: string, end: number): string[] {
  return [
    `${TRIAL_COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${TRIAL_COOKIE_MAX_AGE}`,
    trialHintCookie(end),
  ];
}

/** Server pages and routes: the trial end when today's full access is a trial (header recreated by the Worker). */
export function trialExpiresFromHeaders(h: Headers): number | null {
  if (h.get("x-chespanish-owner") === "1") return null;
  const value = Number(h.get(TRIAL_HEADER));
  return Number.isInteger(value) && value > 0 ? value : null;
}
/** The trial of a browser without a session (email only). */
export function guestTrialFromHeaders(h: Headers): boolean {
  return trialExpiresFromHeaders(h) !== null && h.get(TRIAL_GUEST_HEADER) === "1";
}

/**
 * Full access that was paid for or given by the owner: everything but the free trial. Checkouts and the paywall turn
 * away only these, so a teacher can buy at any moment of the trial. (Same headers as fullAccessFromHeaders in
 * app/access-policy.ts, recreated by the Worker.)
 */
export function paidAccessFromHeaders(h: Headers): boolean {
  const full = h.get("x-chespanish-owner") === "1" || h.get("x-chespanish-access-level") === "full";
  return full && trialExpiresFromHeaders(h) === null;
}

/** Readable end from `document.cookie` (display only: a forged value opens nothing). */
export function trialHintEnd(cookie: string | null | undefined): number | null {
  const value = Number(cookieValue(cookie, TRIAL_HINT_COOKIE));
  return Number.isInteger(value) && value > 0 ? value : null;
}

/**
 * Runs before paint on every page (edge-cached pages are the same HTML for everyone). During a trial it marks <html>
 * and swaps the free-version layout for the trial one, so the pass and PRO offers give way to the trial bar
 * (app/prueba/TrialBar.tsx). After it, <html> says so and the walls stop offering it again. Display only: the Worker
 * decides access from the signed cookie or the account's grant, never from this readable one.
 */
export const TRIAL_BOOT = `try{var m=/(?:^|;\\s*)${TRIAL_HINT_COOKIE}=(\\d{10})(?:;|$)/.exec(document.cookie);if(m){var d=document.documentElement,b=document.body;if(Number(m[1])>Date.now()/1000){d.classList.add("sc-trial");if(b.classList.contains("has-free-bar")){b.classList.remove("has-free-bar");b.classList.add("has-trial-bar")}}else{d.classList.add("sc-trial-ended")}}}catch(e){}`;

/** «lunes 29 de diciembre» in the reader's own time zone (client) or UTC (mails). */
export function trialEndLabel(end: number, locale: "es" | "en" = "es", timeZone?: string): string {
  return new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", { weekday: "long", day: "numeric", month: "long", ...(timeZone ? { timeZone } : {}) }).format(new Date(end * 1000));
}

/**
 * Whole days left, rounded up: 6 days and 3 hours reads «7 días», the last day reads «1 día». Never more than the
 * 7 of the offer (the window of the list from before the trial opens some hours before its first day).
 */
export function trialDaysLeft(end: number, nowSeconds: number): number {
  return Math.min(TRIAL_DAYS, Math.max(0, Math.ceil((end - nowSeconds) / 86400)));
}
