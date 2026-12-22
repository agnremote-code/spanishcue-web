import { env } from 'cloudflare:workers';
import { GIFT_LESSON_PATH } from '../../newsletter/gift';
import { recordFunnelEvent } from '../../../db/funnel-events';
import { deliverWelcome, giftCookie, NewsletterError, requestedDownload, signupTrial, subscribe, type NewsletterEnvironment } from '../../newsletter/server';
import { trialFromCookie, trialHintEnd } from '../../prueba/trial';

export const dynamic = 'force-dynamic';
const noStore = { 'Cache-Control': 'private, no-store' };

export async function POST(request: Request) {
  try {
    if (request.headers.get('origin') !== new URL(request.url).origin) throw new NewsletterError('Origen no válido.', 403);
    if (!request.headers.get('content-type')?.startsWith('application/json')) throw new NewsletterError('Formato no válido.', 415);
    const raw = await request.text();
    if (raw.length > 2048) throw new NewsletterError('Solicitud demasiado grande.', 413);
    let body: unknown;
    try { body = JSON.parse(raw); } catch { throw new NewsletterError('Formato no válido.'); }
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new NewsletterError('Formato no válido.');
    const value = body as Record<string, unknown>;
    // Honeypot: answer like a success without storing anything or opening the class.
    if (typeof value.website === 'string' && value.website.trim()) return Response.json({ ok: true, href: GIFT_LESSON_PATH }, { status: 201, headers: noStore });
    const environment = env as unknown as NewsletterEnvironment;
    // Without the signing secret the class cannot be opened: refuse before storing the email.
    if ((environment.AUTOESTUDIO_SHARE_SECRET ?? '').length < 32) throw new NewsletterError('El regalo no está disponible ahora.', 503);
    const subscriber = await subscribe(environment.DB, value);
    // The PDF asked for with the email (app/descargas): it goes in the mail and tags the lead as «pdf:<key>».
    const download = requestedDownload(value.download);
    // Funnel count (anonymous): a teacher left an email for the first time.
    if (subscriber.created) await recordFunnelEvent(environment.DB, { event: 'teacher_lead', sourcePage: typeof value.source === 'string' ? value.source : null, variant: download ? `pdf:${download.key}` : typeof value.variant === 'string' ? value.variant : null });
    // Wrapped so the Workers runtime always calls fetch with the global receiver.
    await deliverWelcome(environment, (input, init) => fetch(input, init), new URL(request.url).origin, subscriber, 'newsletter', download);
    // Free trial (app/prueba/trial.ts): the 7 days of this email open in this browser at once, with the gift class.
    // What this browser already carries: its signed trial cookie or, where an account's trial ended (no signed cookie
    // for those), the readable end. That readable cookie can only hold a second instant trial back, never open one.
    const cookies = request.headers.get('cookie');
    const signed = await trialFromCookie(cookies, environment.AUTOESTUDIO_SHARE_SECRET).catch(() => null);
    const hinted = trialHintEnd(cookies);
    const carried = signed ?? (hinted && hinted <= Math.floor(Date.now() / 1000) ? { end: hinted } : null);
    const trial = await signupTrial(environment, subscriber, carried).catch(() => ({ answer: null, cookies: [] as string[] }));
    const headers = new Headers(noStore);
    headers.append('Set-Cookie', await giftCookie(environment, subscriber.id));
    for (const cookie of trial.cookies) headers.append('Set-Cookie', cookie);
    return Response.json({ ok: true, href: GIFT_LESSON_PATH, trial: trial.answer }, { status: 201, headers });
  } catch (error) {
    if (error instanceof NewsletterError) return Response.json({ message: error.message }, { status: error.status, headers: noStore });
    return Response.json({ message: 'No pudimos guardar tu email. Inténtalo de nuevo.' }, { status: 503, headers: noStore });
  }
}
