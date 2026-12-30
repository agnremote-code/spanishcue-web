import { ANNUAL_CENTS, DAY_PASS_CENTS, DAY_PASS_HOURS, MONTHLY_CENTS, SITE_CLASS_COUNT, usd as usdLabel } from "../site-facts";
import { descargaBySlug, descargaLabel, type Descarga } from "../descargas/data";
import { DISCOUNT_10_OFFERED, DISCOUNT_10_CENTS, DISCOUNT_10_PERCENT, DISCOUNT_10_THEN_CENTS, PROMO_WEEK_CENTS, PROMO_WEEK_DAYS, PROMO_WEEK_THEN_CENTS, PROMO_WEEK_UNTIL, promoWeekActive } from '../promo-config';
import { withOrigin } from '../marketing/signup-origin';
import { GIFT_AUDIO_PATH, GIFT_LESSON_ID, GIFT_LESSON_LEVEL, GIFT_LESSON_PATH, GIFT_LESSON_PITCH, GIFT_LESSON_TITLE } from './gift';
import { PANEL_PATH } from '../deberes/guest-panel';
import { TRIAL_DAYS, TRIAL_SECONDS, listTrialEndFor, secondsFromIso, trialEndFor, trialEndLabel, trialSetCookies, trialToken } from '../prueba/trial';

// Imported only by route handlers and the Worker. Never import from a client component.
export type NewsletterEnvironment = { DB: D1Database; AUTOESTUDIO_SHARE_SECRET?: string; RESEND_API_KEY?: string };
export type Fetcher = typeof fetch;
export const GIFT_COOKIE = '__Host-sc-regalo';
/** Resend segment «SpanishCue · Newsletter profes ELE»; broadcasts go to this segment only. */
export const NEWSLETTER_SEGMENT_ID = '0cc01e46-2405-4064-b35b-999ed0c27026';
export const NEWSLETTER_FROM = 'Ale de SpanishCue <novedades@spanishcue.com>';
/**
 * Starts the Resend automation «SpanishCue · Serie prueba gratis (4 emails en 8 días) · v3»: the welcome is day 0 and
 * the series counts the days of the free trial (day 2 «te quedan 5 días», day 4 «te quedan 3», day 6 «termina
 * mañana», day 8 «terminó»). The payload carries the contact's own trial link (seriesPayload below).
 * The `.vN` name is on purpose: Resend does not let the steps of an enabled automation change, and stopping one
 * cancels the runs in progress. So a new series = a new automation on a new event name; the contacts who entered
 * with an older name (`spanishcue.newsletter.subscribed`, `.v2`) finish their series by themselves.
 * Details: docs/newsletter.md.
 */
export const NURTURE_EVENT = 'spanishcue.newsletter.subscribed.v3';
export const ACCOUNT_SOURCE_PATH = '/cuenta';
export const ACCOUNT_FREE_CLASS_PATH = '/gramatica/indefinido-e-imperfecto';
export const ACCOUNT_FREE_CLASS_TITLE = 'Indefinido e imperfecto';
export const PRICING_CTA = `Desbloquear todo · ${usdLabel(MONTHLY_CENTS, "es")}/mes`;
const GIFT_MAX_AGE = 60 * 60 * 24 * 365;
const encoder = new TextEncoder();
const hex = (bytes: Uint8Array) => Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
export const randomToken = () => hex(crypto.getRandomValues(new Uint8Array(24)));

export class NewsletterError extends Error { constructor(message: string, public status = 400) { super(message); } }

export function validEmail(email: string) {
  return email.length <= 254 && /^[a-z0-9.!$%'*+/=_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(email);
}
function safePath(value: unknown) {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') && value.length <= 300 ? value : '/';
}

async function signature(secret: string, message: string) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  // Domain-separated from the Autoestudio share tokens that use the same secret.
  return hex(new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(`newsletter-gift:${message}`))));
}
function usableSecret(secret: string | undefined): secret is string { return Boolean(secret && secret.length >= 32); }

export async function giftCookie(env: NewsletterEnvironment, subscriberId: string) {
  if (!usableSecret(env.AUTOESTUDIO_SHARE_SECRET)) throw new NewsletterError('El regalo no está disponible ahora.', 503);
  const payload = `v1.${subscriberId}`;
  return `${GIFT_COOKIE}=${payload}.${await signature(env.AUTOESTUDIO_SHARE_SECRET, payload)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${GIFT_MAX_AGE}`;
}

function cookieValue(cookieHeader: string | null, name: string) {
  for (const part of (cookieHeader ?? '').split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return rest.join('=');
  }
  return null;
}

/** True when the request carries an authentic gift cookie. Stateless: an unsubscribe keeps the class already given. */
export async function hasGift(cookieHeader: string | null, secret: string | undefined) {
  const token = cookieValue(cookieHeader, GIFT_COOKIE);
  if (!token || !usableSecret(secret) || token.length > 200 || !/^v1\.[a-f0-9]{48}\.[a-f0-9]{64}$/.test(token)) return false;
  const split = token.lastIndexOf('.');
  const actual = token.slice(split + 1), expected = await signature(secret, token.slice(0, split));
  let difference = 0;
  for (let i = 0; i < expected.length; i++) difference |= actual.charCodeAt(i) ^ expected.charCodeAt(i);
  return difference === 0;
}

/** The gift opens exactly one lesson page and its audio, nothing else. */
export function giftCoversPath(pathname: string, lessonId: number | null) {
  return lessonId === GIFT_LESSON_ID || pathname === GIFT_AUDIO_PATH;
}

type Row = { id: string; status: string; unsubscribe_token: string; created_at: string };

export async function subscribe(db: D1Database, value: Record<string, unknown>) {
  const email = typeof value.email === 'string' ? value.email.trim() : '';
  const normalized = email.toLowerCase();
  if (!validEmail(normalized)) throw new NewsletterError('Ingresa un email válido.');
  if (value.consent !== true) throw new NewsletterError('Acepta recibir la newsletter para desbloquear la clase.');
  const source = withOrigin(safePath(value.source), value.origin);
  const now = new Date().toISOString();
  const existing = await db.prepare('SELECT id,status,unsubscribe_token,created_at FROM newsletter_subscribers WHERE normalized_email=?').bind(normalized).first<Row>();
  if (existing) {
    // A returning email re-opts in: the form has an explicit consent box.
    await db.prepare("UPDATE newsletter_subscribers SET status='active', consent_at=?, updated_at=?, unsubscribed_at=NULL WHERE id=?").bind(now, now, existing.id).run();
    // created_at never changes: it anchors the free trial (app/prueba/trial.ts), so the same email cannot restart it.
    return { id: existing.id, email: normalized, unsubscribeToken: existing.unsubscribe_token, created: false, createdAt: existing.created_at };
  }
  const id = randomToken(), token = randomToken();
  await db.prepare(`INSERT INTO newsletter_subscribers (id,email,normalized_email,source_path,status,unsubscribe_token,consent_at,created_at,updated_at)
    VALUES (?,?,?,?,'active',?,?,?,?) ON CONFLICT(normalized_email) DO NOTHING`).bind(id, email, normalized, source, token, now, now, now).run();
  const row = await db.prepare('SELECT id,unsubscribe_token,created_at FROM newsletter_subscribers WHERE normalized_email=?').bind(normalized).first<Row>();
  if (!row) throw new NewsletterError('No pudimos guardar tu email. Inténtalo de nuevo.', 503);
  return { id: row.id, email: normalized, unsubscribeToken: row.unsubscribe_token, created: row.id === id, createdAt: row.created_at };
}

/**
 * A new free account joins the same profes sequence. Only an email that was never in the list is enrolled:
 * an existing row (including one that unsubscribed) is left untouched, so a past unsubscribe is respected.
 */
export async function enrollAccount(db: D1Database, account: { email: string; role: string; accessLevel: string }, origin?: unknown) {
  if (account.role === 'owner' || account.accessLevel !== 'free') return null;
  const email = account.email.trim();
  const normalized = email.toLowerCase();
  if (!validEmail(normalized)) return null;
  const now = new Date().toISOString();
  const id = randomToken(), token = randomToken();
  await db.prepare(`INSERT INTO newsletter_subscribers (id,email,normalized_email,source_path,status,unsubscribe_token,consent_at,created_at,updated_at)
    VALUES (?,?,?,?,'active',?,?,?,?) ON CONFLICT(normalized_email) DO NOTHING`).bind(id, email, normalized, withOrigin(ACCOUNT_SOURCE_PATH, origin), token, now, now, now).run();
  const row = await db.prepare('SELECT id,unsubscribe_token FROM newsletter_subscribers WHERE normalized_email=?').bind(normalized).first<Row>();
  if (!row || row.id !== id) return null;
  return { id, email: normalized, unsubscribeToken: token, created: true, createdAt: now };
}

export async function unsubscribe(db: D1Database, token: string) {
  if (!/^[a-f0-9]{48}$/.test(token)) return null;
  const row = await db.prepare('SELECT normalized_email FROM newsletter_subscribers WHERE unsubscribe_token=?').bind(token).first<{ normalized_email: string }>();
  if (!row) return null;
  const now = new Date().toISOString();
  await db.prepare("UPDATE newsletter_subscribers SET status='unsubscribed', updated_at=?, unsubscribed_at=COALESCE(unsubscribed_at, ?) WHERE unsubscribe_token=?").bind(now, now, token).run();
  return row.normalized_email;
}

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

/**
 * A running free trial as the mails and the signup answer need it: its end and the signed token of the cookie and the
 * mail link. `list` marks the window of the list from before the trial (LIST_TRIAL_* in app/prueba/trial.ts).
 */
export type MailTrial = { end: number; token: string; list?: true };

/** When the trial of this email ends or ended (7 days from its first contact, never restarted), or null for an email from before the launch. */
export const subscriberTrialEnd = (subscriber: { createdAt?: string }) => trialEndFor(secondsFromIso(subscriber.createdAt));

/**
 * The trial of a subscriber while it runs (app/prueba/trial.ts), with the signed token of its cookie and mail link:
 * the 7 days of its own email or, for an email from before the trial existed, the window of that list while it runs.
 */
export async function subscriberTrial(env: NewsletterEnvironment, subscriber: { id: string; createdAt?: string }, nowSeconds = Math.floor(Date.now() / 1000)): Promise<MailTrial | null> {
  const firstSeen = secondsFromIso(subscriber.createdAt);
  const own = trialEndFor(firstSeen);
  const list = own === null ? listTrialEndFor(firstSeen, nowSeconds) : null;
  const end = own ?? list;
  if (end === null || end <= nowSeconds) return null;
  const token = await trialToken(env.AUTOESTUDIO_SHARE_SECRET, subscriber.id, end);
  if (!token) return null;
  return list === null ? { end, token } : { end, token, list: true };
}

/** What the signup answer says about the trial (`trial` in the JSON of /api/newsletter). `list`: the window of the list from before the trial. */
export type TrialAnswer = { endsAt: number; state: 'active' | 'mail' | 'ended'; list?: true } | null;

/**
 * The trial this signup opens, and the cookies that open it in this browser.
 *  - «active»: the 7 days of this email run and this browser has them (it had them already, or gets the cookies now).
 *  - «mail»: this browser already used a trial that ended, so a new email does not open another one here at once;
 *    its own 7 days open from the link in the mail, which only a real inbox receives.
 *  - «ended»: the 7 days of this email, or of this browser, are over.
 *  - null: an email from before the launch has no window of its own (its owner starts the trial with the free account).
 * The window of the list from before the trial opens at once even where a trial already ended: it is the same for
 * every one of those emails, so nothing can be chained with it, and no mail carries a link to it.
 * `carried` is the authentic trial cookie the browser sent, if any (trialFromCookie).
 */
export async function signupTrial(env: NewsletterEnvironment, subscriber: { id: string; createdAt?: string }, carried: { end: number } | null, nowSeconds = Math.floor(Date.now() / 1000)): Promise<{ answer: TrialAnswer; cookies: string[] }> {
  if (carried && carried.end > nowSeconds) return { answer: { endsAt: carried.end, state: 'active' }, cookies: [] };
  const own = await subscriberTrial(env, subscriber, nowSeconds);
  if (carried && !own?.list) return { answer: own ? { endsAt: own.end, state: 'mail' } : { endsAt: carried.end, state: 'ended' }, cookies: [] };
  if (own) return { answer: own.list ? { endsAt: own.end, state: 'active', list: true } : { endsAt: own.end, state: 'active' }, cookies: trialSetCookies(own.token, own.end) };
  const end = subscriberTrialEnd(subscriber);
  return { answer: end === null ? null : { endsAt: end, state: 'ended' }, cookies: [] };
}

/**
 * What the series (Resend automation on NURTURE_EVENT) needs to count the days of the trial: `trial_link` opens it in
 * one click on any device (each template adds `&returnTo=<class>&utm_…`), `trial_until` is its last day in words.
 * Both are always sent, so a template never renders an empty link: without a running trial they fall back to the
 * page that asks for the email and to a date-free wording. The templates carry the same values as fallbacks.
 */
export const SERIES_TRIAL_LINK_FALLBACK = '/prueba?ref=mail';
export const SERIES_TRIAL_UNTIL_FALLBACK = `el final de tus ${TRIAL_DAYS} días`;
export function seriesPayload(origin: string, source: 'newsletter' | 'account', trial: MailTrial | null) {
  return {
    source,
    trial_link: trial ? `${origin}/api/prueba/abrir?c=${trial.token}` : `${origin}${SERIES_TRIAL_LINK_FALLBACK}`,
    trial_until: trial ? trialUntil(trial.end) : SERIES_TRIAL_UNTIL_FALLBACK,
  };
}

/** «el lunes 29 de diciembre» (UTC: a mail has no reader time zone). */
export const trialUntil = (end: number) => `el ${trialEndLabel(end, 'es', 'UTC').replace(',', '')}`;
const trialOpenLink = (origin: string, trial: MailTrial, campaign: string) => `${origin}/api/prueba/abrir?c=${trial.token}&utm_source=email&utm_medium=email&utm_campaign=${campaign}`;
const TRIAL_MAIL_TITLE = `${TRIAL_DAYS} días de SpanishCue PRO gratis, sin tarjeta`;
const TRIAL_MAIL_CTA = `Abrir mis ${TRIAL_DAYS} días gratis`;
const TRIAL_MAIL_NOTE = 'El botón abre tu prueba en el dispositivo que uses, también en el ordenador de clase. No hay que crear cuenta ni poner tarjeta. Al terminar no se cobra nada: vuelves al plan gratis.';
const trialMailBody = (trial: MailTrial) => `las ${SITE_CLASS_COUNT} clases completas están abiertas hasta ${trialUntil(trial.end)}. Son clases listas para proyectar: explicación, audio, práctica con corrección y conversación.`;
/**
 * A trial that starts with the mail reads «7 días…». One that was already running (the same email asks for another
 * PDF on day 5, or the window of the list from before the trial) is named without a count it no longer has.
 */
const freshTrial = (trial: MailTrial, nowSeconds = Math.floor(Date.now() / 1000)) => !trial.list && trial.end - nowSeconds > TRIAL_SECONDS - 3600;
const trialMailLead = (trial: MailTrial) => freshTrial(trial) ? 'Además, desde hoy tienes' : 'Además, tienes';
const trialMailTitle = (trial: MailTrial) => freshTrial(trial) ? TRIAL_MAIL_TITLE : 'SpanishCue PRO gratis, sin tarjeta';
const trialMailCta = (trial: MailTrial) => freshTrial(trial) ? TRIAL_MAIL_CTA : 'Abrir todas las clases';
/** One student with homework: what a trial teacher can do since 2026-12-30 without a password (app/deberes/guest-panel.ts). */
const TRIAL_MAIL_HOMEWORK = '¿Tienes clase esta semana? Crea los deberes de un alumno en un paso: abre tu enlace, estudia y tú ves en qué se equivoca.';
const TRIAL_MAIL_HOMEWORK_CTA = 'Crear los deberes de un alumno';
const trialHomeworkLink = (origin: string, trial: MailTrial, campaign: string) => `${trialOpenLink(origin, trial, `${campaign}_alumno`)}&returnTo=${encodeURIComponent(PANEL_PATH)}`;
const trialMailPlans = () => `Si después quieres quedarte, PRO cuesta ${usdLabel(ANNUAL_CENTS)} al año o ${usdLabel(MONTHLY_CENTS, "es")} al mes`;

/** The welcome of a plain newsletter signup while the email's free trial runs: the 7 days first, the gift class as the place to start. */
export function trialWelcomeEmail(origin: string, unsubscribeToken: string, trial: MailTrial) {
  const open = trialOpenLink(origin, trial, 'prueba_d0');
  const pricing = `${origin}/pricing?utm_source=email&utm_medium=email&utm_campaign=prueba_d0`;
  const leave = `${origin}/api/newsletter/baja?t=${unsubscribeToken}`;
  const subject = `Tus ${TRIAL_DAYS} días de SpanishCue PRO gratis`;
  const text = [
    'Hola:',
    '',
    `Gracias por sumarte a SpanishCue. Desde hoy tienes ${TRIAL_MAIL_TITLE}: ${trialMailBody(trial)}`,
    `${TRIAL_MAIL_CTA}: ${open}`,
    TRIAL_MAIL_NOTE,
    '',
    `Para empezar: «${GIFT_LESSON_TITLE}» (${GIFT_LESSON_LEVEL}). ${GIFT_LESSON_PITCH}`,
    `${origin}${GIFT_LESSON_PATH}`,
    '',
    TRIAL_MAIL_HOMEWORK,
    `${TRIAL_MAIL_HOMEWORK_CTA}: ${trialHomeworkLink(origin, trial, 'prueba_d0')}`,
    '',
    `${trialMailPlans()}: ${pricing}`,
    '',
    'De vez en cuando te voy a escribir con ideas para tus clases de ELE y las clases nuevas de SpanishCue.',
    '',
    'Ale',
    'SpanishCue',
    '',
    `Darte de baja: ${leave}`,
  ].join('\n');
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#f5f7fb;font-family:Arial,Helvetica,sans-serif;color:#17233b">
<div style="max-width:560px;margin:0 auto;padding:28px 20px">
<p style="font-size:13px;color:#2457c5;font-weight:bold;letter-spacing:.04em;margin:0 0 18px">SPANISHCUE</p>
<div style="background:#fff;border-radius:14px;padding:28px 26px;border:1px solid #e3e8f2">
<p style="font-size:17px;margin:0 0 14px">Hola:</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 8px">Gracias por sumarte a SpanishCue. Desde hoy tienes:</p>
<p style="font-size:18px;line-height:1.4;margin:0 0 6px;font-weight:bold">${escapeHtml(TRIAL_MAIL_TITLE)}</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 18px;color:#4a5875">${escapeHtml(trialMailBody(trial).replace(/^l/, 'L'))}</p>
<p style="margin:0 0 12px"><a href="${escapeHtml(open)}" style="display:inline-block;background:#2457c5;color:#fff;text-decoration:none;padding:13px 22px;border-radius:10px;font-size:15px;font-weight:bold">${escapeHtml(TRIAL_MAIL_CTA)}</a></p>
<p style="font-size:13px;line-height:1.6;margin:0 0 22px;color:#4a5875">${escapeHtml(TRIAL_MAIL_NOTE)}</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 22px">Para empezar: <a href="${escapeHtml(`${origin}${GIFT_LESSON_PATH}`)}" style="color:#2457c5;font-weight:bold">${escapeHtml(GIFT_LESSON_TITLE)} (${GIFT_LESSON_LEVEL})</a>. ${escapeHtml(GIFT_LESSON_PITCH)}</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 22px">${escapeHtml(TRIAL_MAIL_HOMEWORK)} <a href="${escapeHtml(trialHomeworkLink(origin, trial, 'prueba_d0'))}" style="color:#2457c5;font-weight:bold">${escapeHtml(TRIAL_MAIL_HOMEWORK_CTA)}</a></p>
<p style="font-size:14px;line-height:1.6;margin:0;color:#4a5875">${escapeHtml(trialMailPlans())}: <a href="${escapeHtml(pricing)}" style="color:#2457c5">ver los planes</a>.</p>
<p style="font-size:15px;line-height:1.6;margin:22px 0 0">De vez en cuando te voy a escribir con ideas para tus clases de ELE y las clases nuevas de SpanishCue.</p>
<p style="font-size:15px;line-height:1.6;margin:18px 0 0">Ale<br>SpanishCue</p>
</div>
<p style="font-size:12px;color:#7a869e;margin:18px 0 0;text-align:center"><a href="${escapeHtml(leave)}" style="color:#7a869e">Darme de baja</a></p>
</div></body></html>`;
  return { subject, text, html, leave };
}

export function welcomeEmail(origin: string, unsubscribeToken: string) {
  const lesson = `${origin}${GIFT_LESSON_PATH}`;
  const leave = `${origin}/api/newsletter/baja?t=${unsubscribeToken}`;
  const pricing = `${origin}/pricing?utm_source=email&utm_medium=email&utm_campaign=nurture_d0`;
  const subject = `Tu clase de regalo: ${GIFT_LESSON_TITLE}`;
  const text = [
    'Hola:',
    '',
    `Gracias por sumarte a la newsletter de SpanishCue. Tu clase de gramática PRO ya está desbloqueada en este navegador: «${GIFT_LESSON_TITLE}» (${GIFT_LESSON_LEVEL}).`,
    `Es una clase completa para dar en vivo: explicación, práctica guiada, audio, conversación y escritura. ${GIFT_LESSON_PITCH}`,
    '',
    `Abrir la clase: ${lesson}`,
    '',
    'Si la abres desde otro dispositivo, vuelve a dejar tu email en la página de la clase y se desbloquea ahí también.',
    '',
    'De vez en cuando te voy a escribir con ideas para tus clases de ELE y las clases nuevas de SpanishCue.',
    '',
    `${PRICING_CTA}: ${pricing}`,
    '',
    'Ale',
    'SpanishCue',
    '',
    `Darte de baja: ${leave}`,
  ].join('\n');
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#f5f7fb;font-family:Arial,Helvetica,sans-serif;color:#17233b">
<div style="max-width:560px;margin:0 auto;padding:28px 20px">
<p style="font-size:13px;color:#2457c5;font-weight:bold;letter-spacing:.04em;margin:0 0 18px">SPANISHCUE</p>
<div style="background:#fff;border-radius:14px;padding:28px 26px;border:1px solid #e3e8f2">
<p style="font-size:17px;margin:0 0 14px">Hola:</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 14px">Gracias por sumarte a la newsletter de SpanishCue. Tu clase de gramática PRO ya está desbloqueada en este navegador:</p>
<p style="font-size:18px;line-height:1.4;margin:0 0 6px;font-weight:bold">${escapeHtml(GIFT_LESSON_TITLE)} · ${GIFT_LESSON_LEVEL}</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 22px;color:#4a5875">Una clase completa para dar en vivo: explicación, práctica guiada, audio, conversación y escritura. ${escapeHtml(GIFT_LESSON_PITCH)}</p>
<p style="margin:0 0 22px"><a href="${escapeHtml(lesson)}" style="display:inline-block;background:#2457c5;color:#fff;text-decoration:none;padding:13px 22px;border-radius:10px;font-size:15px;font-weight:bold">Abrir la clase</a></p>
<p style="font-size:14px;line-height:1.6;margin:0 0 14px;color:#4a5875">Si la abres desde otro dispositivo, vuelve a dejar tu email en la página de la clase y se desbloquea ahí también.</p>
<p style="font-size:15px;line-height:1.6;margin:0">De vez en cuando te voy a escribir con ideas para tus clases de ELE y las clases nuevas de SpanishCue.</p>
<p style="margin:22px 0 0"><a href="${escapeHtml(pricing)}" style="display:inline-block;background:#f6c343;color:#06152f;text-decoration:none;padding:13px 22px;border-radius:10px;font-size:15px;font-weight:bold">${PRICING_CTA}</a></p>
<p style="font-size:15px;line-height:1.6;margin:18px 0 0">Ale<br>SpanishCue</p>
</div>
<p style="font-size:12px;color:#7a869e;margin:18px 0 0;text-align:center"><a href="${escapeHtml(leave)}" style="color:#7a869e">Darme de baja</a></p>
</div></body></html>`;
  return { subject, text, html, leave };
}

/** The PDF a visitor asked for with the email (app/descargas). Anything else is a plain newsletter signup. */
export function requestedDownload(value: unknown): Descarga | undefined {
  return typeof value === 'string' && value.length <= 80 ? descargaBySlug.get(value) : undefined;
}

/**
 * «PDF, después clase, después pago» (2026-12-22): the mail a visitor gets after asking for a PDF. It replaces the
 * gift welcome for a new contact and is the only mail a known contact gets. Three steps in the order the screen
 * shows them: the PDF, the gift class and the US$1 pass (one payment), with the plans one link away.
 */
export function downloadEmail(origin: string, unsubscribeToken: string, download: Descarga, trial?: MailTrial | null) {
  const label = descargaLabel(download);
  const campaign = `descarga_${download.key.replace(/-/g, '_')}`;
  const utm = `utm_source=email&utm_medium=email&utm_campaign=${campaign}`;
  const pdf = `${origin}${download.file}`;
  const lesson = `${origin}${GIFT_LESSON_PATH}`;
  const pass = `${origin}/pase?${utm}`;
  const pricing = `${origin}/pricing?${utm}`;
  const leave = `${origin}/api/newsletter/baja?t=${unsubscribeToken}`;
  const pages = download.pages === 1 ? '1 página' : `${download.pages} páginas`;
  const passCta = `Abrir todo ${DAY_PASS_HOURS} horas por ${usdLabel(DAY_PASS_CENTS)}`;
  const plans = `PRO cuesta ${usdLabel(ANNUAL_CENTS)} al año o ${usdLabel(MONTHLY_CENTS, "es")} al mes`;
  const subject = `Tu PDF: ${label}`;
  const text = [
    'Hola:',
    '',
    `Aquí tienes el PDF que pediste: «${label}» (${pages}, para imprimir).`,
    `Descargar el PDF: ${pdf}`,
    '',
    ...(trial ? [
      `${trialMailLead(trial)} ${trialMailTitle(trial)}: ${trialMailBody(trial)}`,
      `${trialMailCta(trial)}: ${trialOpenLink(origin, trial, campaign)}`,
      TRIAL_MAIL_NOTE,
      '',
      TRIAL_MAIL_HOMEWORK,
      `${TRIAL_MAIL_HOMEWORK_CTA}: ${trialHomeworkLink(origin, trial, campaign)}`,
      '',
      `${trialMailPlans()}: ${pricing}`,
    ] : [
      `Además tienes una clase de regalo abierta en el navegador donde dejaste tu email: «${GIFT_LESSON_TITLE}» (${GIFT_LESSON_LEVEL}). Es una clase completa para proyectar: explicación, audio, práctica con corrección y conversación.`,
      `Abrir la clase de regalo: ${lesson}`,
      'Si la abres desde otro dispositivo, vuelve a dejar tu email en la página de la clase y se abre ahí también.',
      '',
      `Y si quieres ver todo lo demás antes de decidir, el pase de ${DAY_PASS_HOURS} horas abre las ${SITE_CLASS_COUNT} clases, con el PDF completo de cada tema de gramática.`,
      `${passCta}: ${pass}`,
      `Pago único: no es una suscripción y no se renueva. Si después quieres quedarte, ${plans}: ${pricing}`,
    ]),
    '',
    'De vez en cuando te voy a escribir con ideas para tus clases de ELE y las clases nuevas de SpanishCue.',
    '',
    'Ale',
    'SpanishCue',
    '',
    `Darte de baja: ${leave}`,
  ].join('\n');
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#f5f7fb;font-family:Arial,Helvetica,sans-serif;color:#17233b">
<div style="max-width:560px;margin:0 auto;padding:28px 20px">
<p style="font-size:13px;color:#2457c5;font-weight:bold;letter-spacing:.04em;margin:0 0 18px">SPANISHCUE</p>
<div style="background:#fff;border-radius:14px;padding:28px 26px;border:1px solid #e3e8f2">
<p style="font-size:17px;margin:0 0 14px">Hola:</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 8px">Aquí tienes el PDF que pediste:</p>
<p style="font-size:18px;line-height:1.4;margin:0 0 6px;font-weight:bold">${escapeHtml(label)}</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 18px;color:#4a5875">${pages}, para imprimir.</p>
<p style="margin:0 0 26px"><a href="${escapeHtml(pdf)}" style="display:inline-block;background:#2457c5;color:#fff;text-decoration:none;padding:13px 22px;border-radius:10px;font-size:15px;font-weight:bold">Descargar el PDF</a></p>
${trial ? `<p style="font-size:15px;line-height:1.6;margin:0 0 6px">${escapeHtml(trialMailLead(trial))}:</p>
<p style="font-size:18px;line-height:1.4;margin:0 0 6px;font-weight:bold">${escapeHtml(trialMailTitle(trial))}</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 16px;color:#4a5875">${escapeHtml(trialMailBody(trial).replace(/^l/, 'L'))}</p>
<p style="margin:0 0 12px"><a href="${escapeHtml(trialOpenLink(origin, trial, campaign))}" style="display:inline-block;background:#f6c343;color:#06152f;text-decoration:none;padding:13px 22px;border-radius:10px;font-size:15px;font-weight:bold">${escapeHtml(trialMailCta(trial))}</a></p>
<p style="font-size:13px;line-height:1.6;margin:0 0 14px;color:#4a5875">${escapeHtml(TRIAL_MAIL_NOTE)}</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 22px">${escapeHtml(TRIAL_MAIL_HOMEWORK)} <a href="${escapeHtml(trialHomeworkLink(origin, trial, campaign))}" style="color:#2457c5;font-weight:bold">${escapeHtml(TRIAL_MAIL_HOMEWORK_CTA)}</a></p>
<p style="font-size:14px;line-height:1.6;margin:0;color:#4a5875">${escapeHtml(trialMailPlans())}: <a href="${escapeHtml(pricing)}" style="color:#2457c5">ver los planes</a>.</p>
` : `<p style="font-size:15px;line-height:1.6;margin:0 0 10px">Además tienes <strong>una clase de regalo</strong> abierta en el navegador donde dejaste tu email: «${escapeHtml(GIFT_LESSON_TITLE)}» (${GIFT_LESSON_LEVEL}). Es una clase completa para proyectar: explicación, audio, práctica con corrección y conversación.</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 10px"><a href="${escapeHtml(lesson)}" style="color:#2457c5;font-weight:bold">Abrir la clase de regalo</a></p>
<p style="font-size:14px;line-height:1.6;margin:0 0 22px;color:#4a5875">Si la abres desde otro dispositivo, vuelve a dejar tu email en la página de la clase y se abre ahí también.</p>
<p style="font-size:15px;line-height:1.6;margin:0">Y si quieres ver todo lo demás antes de decidir, el pase de ${DAY_PASS_HOURS} horas abre las ${SITE_CLASS_COUNT} clases, con el PDF completo de cada tema de gramática.</p>
<p style="margin:18px 0 0"><a href="${escapeHtml(pass)}" style="display:inline-block;background:#f6c343;color:#06152f;text-decoration:none;padding:13px 22px;border-radius:10px;font-size:15px;font-weight:bold">${escapeHtml(passCta)}</a></p>
<p style="font-size:13px;line-height:1.6;margin:8px 0 0;color:#4a5875">Pago único: no es una suscripción y no se renueva. Si después quieres quedarte, ${escapeHtml(plans)}: <a href="${escapeHtml(pricing)}" style="color:#2457c5">ver los planes</a>.</p>
`}<p style="font-size:15px;line-height:1.6;margin:22px 0 0">De vez en cuando te voy a escribir con ideas para tus clases de ELE y las clases nuevas de SpanishCue.</p>
<p style="font-size:15px;line-height:1.6;margin:18px 0 0">Ale<br>SpanishCue</p>
</div>
<p style="font-size:12px;color:#7a869e;margin:18px 0 0;text-align:center"><a href="${escapeHtml(leave)}" style="color:#7a869e">Darme de baja</a></p>
</div></body></html>`;
  return { subject, text, html, leave };
}

/**
 * One offer per mail, the one the site shows a signed-in FREE teacher at send time:
 * the US$0.99 first 10 days while it runs (until 30-nov), then the 10% first month by card while offered,
 * and since 2026-12-01 the annual (featured) with the launch monthly as alternative.
 */
export function accountOffer(nowSeconds = Math.floor(Date.now() / 1000)) {
  if (promoWeekActive(nowSeconds)) {
    return { cta: `${PROMO_WEEK_DAYS} días por US$${usd(PROMO_WEEK_CENTS)}`, detail: `Hasta el ${PROMO_WEEK_UNTIL.es}. Después, US$${usd(PROMO_WEEK_THEN_CENTS)}/mes hasta que lo canceles.`, campaign: 'cuenta_d0_semana' };
  }
  if (!DISCOUNT_10_OFFERED) {
    return { cta: `PRO anual por ${usdLabel(ANNUAL_CENTS)}`, detail: `O ${usdLabel(MONTHLY_CENTS, "es")}/mes con tarjeta o PayPal, hasta que lo canceles.`, campaign: 'cuenta_d0_anual' };
  }
  return { cta: `${DISCOUNT_10_PERCENT} % de descuento en tu primer mes`, detail: `US$${usd(DISCOUNT_10_CENTS)} el primer mes con tarjeta. Después, US$${usd(DISCOUNT_10_THEN_CENTS)}/mes hasta que lo canceles.`, campaign: 'cuenta_d0_descuento10' };
}
function usd(amountCents: number) {
  return (amountCents / 100).toFixed(2).split('.').join(',');
}

export function accountWelcomeEmail(origin: string, unsubscribeToken: string, nowSeconds = Math.floor(Date.now() / 1000), trialEnd?: number | null) {
  const offer = accountOffer(nowSeconds);
  const free = `${origin}${ACCOUNT_FREE_CLASS_PATH}?utm_source=email&utm_medium=email&utm_campaign=cuenta_d0`;
  const library = `${origin}/?utm_source=email&utm_medium=email&utm_campaign=cuenta_d0`;
  const panel = `${origin}/cuenta?utm_source=email&utm_medium=email&utm_campaign=cuenta_d0_alumno`;
  const leave = `${origin}/api/newsletter/baja?t=${unsubscribeToken}`;
  const pricing = `${origin}/pricing?utm_source=email&utm_medium=email&utm_campaign=${offer.campaign}`;
  const subject = 'Tu cuenta de SpanishCue: por dónde empezar';
  const text = [
    'Hola:',
    '',
    'Gracias por crear tu cuenta gratis en SpanishCue, la biblioteca de clases de español listas para dar.',
    ...(trialEnd ? [`Tu cuenta nueva incluye ${TRIAL_MAIL_TITLE}: las ${SITE_CLASS_COUNT} clases completas están abiertas hasta ${trialUntil(trialEnd)}. Al terminar no se cobra nada: sigues con el plan gratis.`, `Abrir la biblioteca: ${library}`, ''] : []),
    'El primer paso que más rinde: crea tu primer alumno y mándale sus deberes de esta semana. Tu alumno los hace desde el móvil, sin crear cuenta, y tú ves cómo avanza. Gratis para 2 alumnos.',
    '',
    `Crear mi primer alumno: ${panel}`,
    '',
    `Para tu próxima clase en vivo, la clase gratis «${ACCOUNT_FREE_CLASS_TITLE}»: ${free}`,
    `Ver la biblioteca: ${library}`,
    '',
    'En los próximos días te voy a escribir algunas veces con otras clases gratis e ideas para tus clases de ELE.',
    '',
    `${offer.cta}: ${pricing}`,
    offer.detail,
    '',
    'Ale',
    'SpanishCue',
    '',
    `Darte de baja de estos emails: ${leave}`,
  ].join('\n');
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#f5f7fb;font-family:Arial,Helvetica,sans-serif;color:#17233b">
<div style="max-width:560px;margin:0 auto;padding:28px 20px">
<p style="font-size:13px;color:#2457c5;font-weight:bold;letter-spacing:.04em;margin:0 0 18px">SPANISHCUE</p>
<div style="background:#fff;border-radius:14px;padding:28px 26px;border:1px solid #e3e8f2">
<p style="font-size:17px;margin:0 0 14px">Hola:</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 14px">Gracias por crear tu cuenta gratis en SpanishCue, la biblioteca de clases de español listas para dar.</p>
${trialEnd ? `<p style="font-size:15px;line-height:1.6;margin:0 0 14px">Tu cuenta nueva incluye <strong>${escapeHtml(TRIAL_MAIL_TITLE)}</strong>: las ${SITE_CLASS_COUNT} clases completas están abiertas hasta ${escapeHtml(trialUntil(trialEnd))}. Al terminar no se cobra nada: sigues con el plan gratis. <a href="${escapeHtml(library)}" style="color:#2457c5;font-weight:bold">Abrir la biblioteca</a></p>
` : ''}<p style="font-size:15px;line-height:1.6;margin:0 0 22px;color:#4a5875">El primer paso que más rinde: <strong>crea tu primer alumno y mándale sus deberes de esta semana</strong>. Tu alumno los hace desde el móvil, sin crear cuenta, y tú ves cómo avanza. Gratis para 2 alumnos.</p>
<p style="margin:0 0 22px"><a href="${escapeHtml(panel)}" style="display:inline-block;background:#2457c5;color:#fff;text-decoration:none;padding:13px 22px;border-radius:10px;font-size:15px;font-weight:bold">Crear mi primer alumno</a></p>
<p style="font-size:15px;line-height:1.6;margin:0 0 14px">Para tu próxima clase en vivo: <a href="${escapeHtml(free)}" style="color:#2457c5">${escapeHtml(ACCOUNT_FREE_CLASS_TITLE)}</a> (gratis) · <a href="${escapeHtml(library)}" style="color:#2457c5">ver la biblioteca</a></p>
<p style="font-size:15px;line-height:1.6;margin:0">En los próximos días te voy a escribir algunas veces con otras clases gratis e ideas para tus clases de ELE.</p>
<p style="margin:22px 0 0"><a href="${escapeHtml(pricing)}" style="display:inline-block;background:#f6c343;color:#06152f;text-decoration:none;padding:13px 22px;border-radius:10px;font-size:15px;font-weight:bold">${escapeHtml(offer.cta)}</a></p>
<p style="font-size:13px;line-height:1.6;margin:8px 0 0;color:#4a5875">${escapeHtml(offer.detail)}</p>
<p style="font-size:15px;line-height:1.6;margin:18px 0 0">Ale<br>SpanishCue</p>
</div>
<p style="font-size:12px;color:#7a869e;margin:18px 0 0;text-align:center"><a href="${escapeHtml(leave)}" style="color:#7a869e">Darme de baja</a></p>
</div></body></html>`;
  return { subject, text, html, leave };
}

async function resend(env: NewsletterEnvironment, fetcher: Fetcher, path: string, init: { method: string; body?: unknown; idempotencyKey?: string }) {
  // Trimmed: a key pasted into `wrangler secret put` with a trailing newline would make the header invalid.
  const headers: Record<string, string> = { authorization: `Bearer ${(env.RESEND_API_KEY ?? '').trim()}`, 'content-type': 'application/json' };
  if (init.idempotencyKey) headers['idempotency-key'] = init.idempotencyKey;
  return fetcher(`https://api.resend.com${path}`, { method: init.method, headers, body: init.body === undefined ? undefined : JSON.stringify(init.body), signal: AbortSignal.timeout(8000) });
}

function errorName(error: unknown) {
  return error instanceof Error ? `${error.name}: ${error.message}`.slice(0, 160) : 'error';
}

/**
 * Best effort: the subscriber is already saved in D1, so mail or sync failures never fail the signup.
 * With `download` (a PDF asked for with the email) the PDF goes in the mail: instead of the gift welcome for a new
 * contact, and as a single delivery mail, outside the sequence, for a contact who was already in the list.
 */
export async function deliverWelcome(env: NewsletterEnvironment, fetcher: Fetcher, origin: string, subscriber: { id: string; email: string; unsubscribeToken: string; created: boolean; createdAt?: string }, variant: 'newsletter' | 'account' = 'newsletter', download?: Descarga, accountTrialEnd?: number | null) {
  if (!env.RESEND_API_KEY?.trim()) { console.warn('newsletter_delivery', { reason: 'no_resend_key' }); return { sent: false, synced: false }; }
  let synced = false, sent = false, newContact = subscriber.created;
  // Sanitized diagnostics: Resend HTTP statuses and error class names only, never keys or addresses.
  const trace: { contact?: number | string; mail?: number | string } = {};
  try {
    // A returning email that Resend has never seen (it signed up while mail was not configured) still gets the welcome.
    if (!subscriber.created) newContact = (await resend(env, fetcher, `/contacts/${encodeURIComponent(subscriber.email)}`, { method: 'GET' })).status === 404;
    const created = await resend(env, fetcher, '/contacts', { method: 'POST', body: { email: subscriber.email, unsubscribed: false, segments: [{ id: NEWSLETTER_SEGMENT_ID }] } });
    synced = created.ok;
    trace.contact = created.status;
    if (!created.ok) {
      // Already a contact (for example from an earlier signup): re-subscribe and add to the segment.
      const target = encodeURIComponent(subscriber.email);
      const updated = await resend(env, fetcher, `/contacts/${target}`, { method: 'PATCH', body: { unsubscribed: false } });
      const joined = await resend(env, fetcher, `/contacts/${target}/segments/${NEWSLETTER_SEGMENT_ID}`, { method: 'POST' });
      synced = updated.ok && joined.ok;
      trace.contact = `${created.status}/${updated.status}/${joined.status}`;
    }
  } catch (error) { synced = false; trace.contact = errorName(error); }
  if (!newContact && !download) return { sent, synced };
  // While the email's free trial runs (app/prueba/trial.ts) every one of these mails says so and carries its link.
  const trial = await subscriberTrial(env, subscriber).catch(() => null);
  // The welcome and the series count «7 días desde hoy»: only for the 7 days of a new email, never for the window of
  // the list from before the trial (an email of that list that Resend had never seen), which the PDF mail names as it is.
  const own = trial && !trial.list ? trial : null;
  try {
    // The account mail speaks of the trial only for an account that has it (`accountTrialEnd`, app/api/auth/session):
    // an older account that enters the list from the admin backfill gets its link in the series instead.
    const mail = variant === 'account' ? accountWelcomeEmail(origin, subscriber.unsubscribeToken, undefined, accountTrialEnd)
      : download ? downloadEmail(origin, subscriber.unsubscribeToken, download, trial)
      : own ? trialWelcomeEmail(origin, subscriber.unsubscribeToken, own) : welcomeEmail(origin, subscriber.unsubscribeToken);
    const response = await resend(env, fetcher, '/emails', {
      method: 'POST',
      // A known contact gets each PDF once a day at most (Resend keeps idempotency keys for 24 hours).
      idempotencyKey: newContact ? `${variant === 'account' ? 'account' : 'newsletter'}-welcome/${subscriber.id}` : `newsletter-download/${subscriber.id}/${download!.key}`,
      body: {
        from: NEWSLETTER_FROM, to: [subscriber.email], subject: mail.subject, html: mail.html, text: mail.text,
        headers: { 'List-Unsubscribe': `<${mail.leave}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
        tags: [{ name: 'category', value: variant === 'account' ? 'account_welcome' : download ? 'newsletter_download' : 'newsletter_welcome' }],
      },
    });
    sent = response.ok;
    trace.mail = response.status;
  } catch (error) { sent = false; trace.mail = errorName(error); }
  // Only after the welcome went out: the automation sends the rest of the sequence to this contact (never twice).
  if (sent && newContact) {
    try {
      const started = await resend(env, fetcher, '/events/send', { method: 'POST', idempotencyKey: `newsletter-nurture/${subscriber.id}`, body: { event: NURTURE_EVENT, email: subscriber.email, payload: seriesPayload(origin, variant, own) } });
      if (!started.ok) console.warn('newsletter_nurture', { status: started.status });
    } catch { console.warn('newsletter_nurture', { status: 0 }); }
  }
  if (!sent || !synced) console.warn('newsletter_delivery', { sent, synced, newContact, ...trace });
  return { sent, synced };
}

export async function markResendUnsubscribed(env: NewsletterEnvironment, fetcher: Fetcher, email: string) {
  if (!env.RESEND_API_KEY) return false;
  try {
    return (await resend(env, fetcher, `/contacts/${encodeURIComponent(email)}`, { method: 'PATCH', body: { unsubscribed: true } })).ok;
  } catch { return false; }
}

export { GIFT_LESSON_PATH };
