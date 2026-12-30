import { env } from "cloudflare:workers";
import { safeRelativeReturnPath } from "../../../access-policy";
import { PANEL_PATH, panelSetCookies, readPanelToken } from "../../../deberes/guest-panel";
import { TRIAL_PATH, readTrialToken, trialFromCookie, trialSetCookies } from "../../../prueba/trial";

export const dynamic = "force-dynamic";

/**
 * The link of the trial mails (`?c=<signed token>`, app/newsletter/server.ts): opens the 7 days of that email in the
 * browser that follows it, then leaves for a clean URL so the token stays out of the address bar, the history and
 * the analytics. The token only names a list entry and an end; a forged or altered one opens nothing, and an
 * authentic one whose end has passed lands on «tu prueba terminó».
 *
 * `returnTo` (a path of this site, never another origin or an API route): the class a mail of the series points to.
 * With a running trial the browser goes straight to it, so one click in the mail opens the class on any device;
 * otherwise /prueba keeps it for its own buttons.
 *
 * `p` (the mail of a homework panel, app/deberes/panel-mail.ts): a signed, expiring token that opens that teacher's
 * students here. It opens /mis-alumnos also after the trial, where the teacher still sees what the students did.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const secret = (env as unknown as { AUTOESTUDIO_SHARE_SECRET?: string }).AUTOESTUDIO_SHARE_SECRET;
  const now = Math.floor(Date.now() / 1000);
  const trial = await readTrialToken(url.searchParams.get("c"), secret).catch(() => null);
  const active = Boolean(trial && trial.end > now);
  // A browser never loses days by following a link: a running trial it already carries stays unless this one ends later.
  const carried = await trialFromCookie(request.headers.get("cookie"), secret).catch(() => null);
  const keepCarried = Boolean(carried && carried.end > now && (!trial || carried.end >= trial.end));
  const open = active || keepCarried;
  const panelOwner = await readPanelToken(url.searchParams.get("p"), secret, now).catch(() => null);
  const wanted = url.searchParams.get("returnTo");
  const next = wanted && wanted.length <= 300 ? safeRelativeReturnPath(wanted, "") : "";
  const toClass = Boolean(next) && next !== "/" && !next.startsWith("/api/") && !next.startsWith(TRIAL_PATH);
  const toPanel = Boolean(panelOwner) || (url.searchParams.has("p") && next === PANEL_PATH);
  const target = new URL(toPanel ? PANEL_PATH : open && toClass ? next : TRIAL_PATH, url.origin);
  if (toPanel && !panelOwner) target.searchParams.set("estado", "enlace");
  if (!toPanel && !(open && toClass)) {
    target.searchParams.set("estado", open ? "abierta" : trial ? "terminada" : "enlace");
    if (toClass) target.searchParams.set("returnTo", next);
  }
  // The campaign of the mail keeps counting on the landing page.
  for (const [key, value] of url.searchParams) if (/^utm_(source|medium|campaign)$/.test(key) && /^[a-z0-9_.-]{1,60}$/i.test(value)) target.searchParams.set(key, value);
  const headers = new Headers({ location: `${target.pathname}${target.search}${target.hash}`, "cache-control": "private, no-store", "referrer-policy": "no-referrer" });
  // An ended one is stored too (when the browser has none): the walls then say it ended instead of offering it again.
  if (trial && !keepCarried && (active || !carried)) for (const cookie of trialSetCookies(url.searchParams.get("c")!, trial.end)) headers.append("set-cookie", cookie);
  if (panelOwner) for (const cookie of await panelSetCookies(secret, panelOwner, now)) headers.append("set-cookie", cookie);
  return new Response(null, { status: 302, headers });
}
