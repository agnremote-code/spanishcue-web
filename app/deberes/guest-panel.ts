/**
 * Homework for a student straight after the email, with no password (2026-12-30; docs/deberes-sin-cuenta.md).
 *
 * The free trial opens with an email and no session (app/prueba/trial.ts). Until now such a teacher could open every
 * class but not give homework to a student, the one thing the renewing client pays for. This module gives that browser
 * a panel of its own:
 *
 *  - Owner of the learners: `prueba:<subscriber id>:<random>`. The random part matters: anybody can type anybody's
 *    email in a form, so an email alone must never open a panel. Only the browser that created it (signed HttpOnly
 *    cookie) and the mail sent to that address carry the random part.
 *  - The signed token expires: 90 days in the cookie, 30 days in the link of the mail. A free account keeps the
 *    learners for good (db/guest-learners.ts moves them when the teacher signs in).
 *
 * Imported by the Worker and route handlers. Web Crypto only.
 */
import { cookieValue } from "../prueba/trial";

export const PANEL_COOKIE = "__Host-sc-panel";
/** Readable flag, display only: this browser has students, so the trial bar may ask for them (app/deberes/student-status.ts). */
export const PANEL_HINT_COOKIE = "sc_profe";
/** The panel's owner id, set only by the Worker after it verified the cookie; stripped from browser input (app/firebase-session.ts). */
export const GUEST_TEACHER_HEADER = "x-chespanish-guest-teacher";
export const PANEL_PATH = "/mis-alumnos";
export const PANEL_COOKIE_SECONDS = 90 * 86400;
export const PANEL_LINK_SECONDS = 30 * 86400;

const encoder = new TextEncoder();
const hex = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
const OWNER = /^prueba:([a-f0-9]{48}):([a-f0-9]{32})$/;
const TOKEN = /^g1\.([a-f0-9]{48})\.([a-f0-9]{32})\.(\d{10})\.([a-f0-9]{64})$/;

export const newGuestOwner = (subscriberId: string) => `prueba:${subscriberId}:${hex(crypto.getRandomValues(new Uint8Array(16)))}`;
/** The list entry behind a guest owner id, or null for an account's (a Firebase uid never has this shape). */
export const guestSubscriber = (ownerId: string | null | undefined): string | null => OWNER.exec(ownerId ?? "")?.[1] ?? null;
/** Bounds of every guest owner id of one list entry (`;` is the character after `:`): an index range, not a LIKE. */
export const guestOwnerRange = (subscriberId: string): [string, string] => [`prueba:${subscriberId}:`, `prueba:${subscriberId};`];

async function signature(secret: string, message: string) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  // Domain-separated from the trial, the gift and the student links that use the same secret.
  return hex(new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(`panel-profe:${message}`))));
}

export async function panelToken(secret: string | undefined, ownerId: string, end: number): Promise<string | null> {
  const owner = OWNER.exec(ownerId);
  if (!owner || !secret || secret.length < 32 || !Number.isInteger(end) || String(end).length !== 10) return null;
  const payload = `g1.${owner[1]}.${owner[2]}.${end}`;
  return `${payload}.${await signature(secret, payload)}`;
}

/** The owner id of an authentic, unexpired token; null for anything else. */
export async function readPanelToken(token: string | null | undefined, secret: string | undefined, nowSeconds = Math.floor(Date.now() / 1000)): Promise<string | null> {
  if (!token || token.length > 200 || !secret || secret.length < 32) return null;
  const match = TOKEN.exec(token);
  if (!match) return null;
  const expected = await signature(secret, `g1.${match[1]}.${match[2]}.${match[3]}`);
  let difference = 0;
  for (let i = 0; i < expected.length; i++) difference |= match[4].charCodeAt(i) ^ expected.charCodeAt(i);
  return difference === 0 && Number(match[3]) > nowSeconds ? `prueba:${match[1]}:${match[2]}` : null;
}

export const panelFromCookie = (cookieHeader: string | null | undefined, secret: string | undefined) => readPanelToken(cookieValue(cookieHeader, PANEL_COOKIE), secret);

export const PANEL_HINT_SET = `${PANEL_HINT_COOKIE}=1; Path=/; Secure; SameSite=Lax; Max-Age=${PANEL_COOKIE_SECONDS}`;
export const PANEL_CLEAR = `${PANEL_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;

/** The cookies that open a panel in this browser: the signed one and the readable flag. */
export async function panelSetCookies(secret: string | undefined, ownerId: string, nowSeconds = Math.floor(Date.now() / 1000)): Promise<string[]> {
  const token = await panelToken(secret, ownerId, nowSeconds + PANEL_COOKIE_SECONDS);
  return token ? [`${PANEL_COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${PANEL_COOKIE_SECONDS}`, PANEL_HINT_SET] : [];
}

/** Worker only: erase whatever the browser sent, then add the verified owner of a browser without a session. */
export function applyGuestTeacherHeader(headers: Headers, ownerId: string | null): void {
  headers.delete(GUEST_TEACHER_HEADER);
  if (ownerId && guestSubscriber(ownerId)) headers.set(GUEST_TEACHER_HEADER, ownerId);
}
export function guestTeacherFromHeaders(headers: Headers): string | null {
  const owner = headers.get(GUEST_TEACHER_HEADER);
  return guestSubscriber(owner) ? owner : null;
}
