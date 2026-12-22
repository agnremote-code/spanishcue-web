import { env } from "cloudflare:workers";
import { accountIdFromHeaders, signedInFromHeaders } from "../access-policy";
import { accountTrial } from "../../db/trial";
import { guestTrialFromHeaders, paidAccessFromHeaders, trialDaysLeft, trialExpiresFromHeaders, trialFromCookie } from "./trial";

/**
 * Where a visitor stands with the free trial (rules in ./trial.ts). Server pages that answer per visitor (the
 * paywall, prices, the account page, /prueba) use it to offer the trial only to someone who can still take it.
 *
 *  - paid:     paid or owner access. Nothing to offer.
 *  - active:   today's access is the trial. `guest` = a browser without a session (email only); `daysLeft` = whole
 *              days left, rounded up.
 *  - ended:    this account, or this browser, already used it.
 *  - start:    a signed-in account that never had one: one button starts it.
 *  - signup:   a visitor: an email opens it.
 */
export type TrialOffer =
  | { state: "paid" }
  | { state: "active"; endsAt: number; guest: boolean; daysLeft: number }
  | { state: "ended"; endsAt: number }
  | { state: "start" }
  | { state: "signup" };

export async function trialOffer(requestHeaders: Headers, now = Math.floor(Date.now() / 1000)): Promise<TrialOffer> {
  if (paidAccessFromHeaders(requestHeaders)) return { state: "paid" };
  const running = trialExpiresFromHeaders(requestHeaders);
  if (running) return { state: "active", endsAt: running, guest: guestTrialFromHeaders(requestHeaders), daysLeft: trialDaysLeft(running, now) };
  const accountId = signedInFromHeaders(requestHeaders) ? accountIdFromHeaders(requestHeaders) : null;
  // No running trial: did this account, or this browser, already use it? A failed read offers nothing it cannot give:
  // the activation route and the email form answer with the real state.
  const used = accountId
    ? await accountTrial(env.DB, accountId).then((trial) => trial?.expiresAt ?? null).catch(() => null)
    : await trialFromCookie(requestHeaders.get("cookie"), (env as unknown as { AUTOESTUDIO_SHARE_SECRET?: string }).AUTOESTUDIO_SHARE_SECRET)
      .then((trial) => trial?.end ?? null).catch(() => null);
  if (used && used <= now) return { state: "ended", endsAt: used };
  return accountId ? { state: "start" } : { state: "signup" };
}

/** `/prueba`, keeping the class the visitor wanted to open. */
export const trialHref = (returnTo = "/") => returnTo && returnTo !== "/" ? `/prueba?returnTo=${encodeURIComponent(returnTo)}` : "/prueba";
