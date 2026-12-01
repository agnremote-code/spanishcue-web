/** The day pass end (unix seconds) when today's full access comes only from a day pass. The Worker
 *  sets this header from the verified grant and strips it from browser input (app/firebase-session.ts). */
export function dayPassExpiresFromHeaders(h: Headers) {
  if (h.get('x-chespanish-owner') === '1') return null;
  const value = Number(h.get('x-chespanish-day-pass-expires'));
  return Number.isInteger(value) && value > 0 ? value : null;
}
