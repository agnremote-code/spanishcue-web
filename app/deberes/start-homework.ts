import { configured, fail, mintPass, rateLimit, readJson, response, sameOrigin, teacherAccess, type TeacherAccess } from "../autoestudio/share/server";
import { signedInFromHeaders } from "../access-policy";
import type { Fetcher, NewsletterEnvironment } from "../newsletter/server";
import { trialFromCookie, trialToken } from "../prueba/trial";
import { guestOwnerRange, guestTeacherFromHeaders, newGuestOwner, panelSetCookies } from "./guest-panel";
import { sendPanelMail } from "./panel-mail";

/** Panels one email may open (one per browser or device; the mail opens the same one elsewhere). */
export const PANELS_PER_EMAIL = 3;

/**
 * POST /api/autoestudio/empezar {level, alias?}: the first homework of a teacher, in one step.
 *  - with a session, or with a panel already open in this browser: one more learner, same rules as /passes;
 *  - with only the signed cookie of a running trial (an email): opens this browser's panel, creates the learner and
 *    mails the link to that address, so the panel is not lost with the browser.
 * Anything else is 401: an email typed in a form, by itself, opens nobody's students (guest-panel.ts).
 */
export async function startHomework(request: Request, env: NewsletterEnvironment, fetcher: Fetcher) {
  sameOrigin(request); configured(env);
  const origin = new URL(request.url).origin;
  if (signedInFromHeaders(request.headers) || guestTeacherFromHeaders(request.headers)) {
    const access = teacherAccess(request);
    await rateLimit(env, `mint:${access.ownerId}`, 20);
    return response(await mintPass(origin, env, access, await readJson(request)), 201);
  }
  const now = Math.floor(Date.now() / 1000);
  const trial = await trialFromCookie(request.headers.get("cookie"), env.AUTOESTUDIO_SHARE_SECRET);
  if (!trial || trial.end <= now) fail(401, "trial_required");
  await rateLimit(env, `panel:${trial.subscriberId}`, 10);
  const subscriber = await env.DB.prepare("SELECT email,status,unsubscribe_token AS leave FROM newsletter_subscribers WHERE id=?").bind(trial.subscriberId).first<{ email: string; status: string; leave: string }>();
  if (!subscriber) fail(401, "trial_required");
  const [from, to] = guestOwnerRange(trial.subscriberId);
  const panels = await env.DB.prepare("SELECT COUNT(DISTINCT owner_id) AS n FROM autoestudio_learners WHERE owner_id >= ? AND owner_id < ?").bind(from, to).first<{ n: number }>();
  if ((panels?.n ?? 0) >= PANELS_PER_EMAIL) fail(403, "panel_limit");
  const access: TeacherAccess = { ownerId: newGuestOwner(trial.subscriberId), full: true, guest: true };
  const created = await mintPass(origin, env, access, await readJson(request));
  const answer = response(created, 201);
  for (const cookie of await panelSetCookies(env.AUTOESTUDIO_SHARE_SECRET, access.ownerId, now)) answer.headers.append("set-cookie", cookie);
  // Best effort: the panel already works in this browser.
  if (subscriber.status === "active") {
    const token = await trialToken(env.AUTOESTUDIO_SHARE_SECRET, trial.subscriberId, trial.end);
    await sendPanelMail(env, fetcher, origin, { email: subscriber.email, unsubscribeToken: subscriber.leave, ownerId: access.ownerId, trial: token, alias: created.pass.alias, level: created.pass.level, link: created.link }, now).catch(() => console.warn("homework_panel_mail", { sent: false }));
  }
  return answer;
}
