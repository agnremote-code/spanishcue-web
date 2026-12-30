import { env } from "cloudflare:workers";
import { resolveFirebaseAccount, syncFirebaseAccount } from "../../../../db/accounts";
import { bindPurchaseToUser } from "../../../../db/purchase-binding";
import { authorizePurchaseClaim } from "../../../purchase-claim-cookie";
import { billingConfig } from "../../../billing-config";
import { paddleConfig } from "../../../paddle-config";
import { deliverWelcome, enrollAccount, type NewsletterEnvironment } from "../../../newsletter/server";
import { accountTrial, startAccountTrial } from "../../../../db/trial";
import { adoptGuestLearners } from "../../../../db/guest-learners";
import { PANEL_CLEAR, PANEL_COOKIE, PANEL_HINT_SET, panelFromCookie } from "../../../deberes/guest-panel";
import { TRIAL_GRANT_SOURCE, TRIAL_HINT_CLEAR, activeTrialFromCookie, trialHintCookie, trialHintEnd } from "../../../prueba/trial";
import {
  FIREBASE_SESSION_COOKIE,
  ownerIdentityFromEnvironment,
  verifyFirebaseIdToken,
  getFirebaseUserFromHeaders,
} from "../../../firebase-session";

export const dynamic = "force-dynamic";

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  return Boolean(origin && origin === new URL(request.url).origin);
}

export async function GET(request: Request) {
  const user = await getFirebaseUserFromHeaders(request.headers);
  return Response.json({ authenticated: Boolean(user) }, {
    headers: { "cache-control": "private, no-store" },
  });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json({ error: "Origen no válido." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "Formato no válido." }, { status: 415 });
  }
  const body = await request.text();
  if (body.length > 6000) {
    return Response.json({ error: "Solicitud demasiado grande." }, { status: 413 });
  }
  let idToken = "";
  let origin: unknown;
  try {
    const parsed = JSON.parse(body) as { idToken?: unknown; origin?: unknown };
    if (typeof parsed.idToken === "string") idToken = parsed.idToken;
    origin = parsed.origin;
  } catch {
    return Response.json({ error: "Formato no válido." }, { status: 400 });
  }
  const user = await verifyFirebaseIdToken(idToken);
  if (!user) {
    return Response.json({ error: "La sesión no es válida." }, { status: 401 });
  }
  if (!user.emailVerified) {
    return Response.json(
      {
        error: "Verifica tu email antes de entrar.",
        code: "EMAIL_NOT_VERIFIED",
      },
      {
        status: 403,
        headers: {
          "cache-control": "private, no-store",
          "set-cookie": `${FIREBASE_SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
        },
      },
    );
  }
  const runtimeEnv = env as typeof env & {
    CHESPANISH_OWNER_UID?: string;
    CHESPANISH_OWNER_EMAIL?: string;
  };
  const ownerIdentity = ownerIdentityFromEnvironment({
    CHESPANISH_OWNER_UID: runtimeEnv.CHESPANISH_OWNER_UID,
    CHESPANISH_OWNER_EMAIL: runtimeEnv.CHESPANISH_OWNER_EMAIL,
  });
  let account;
  let accountCreated = false;
  try {
    const synced = await syncFirebaseAccount(env.DB, user, ownerIdentity);
    account = synced;
    accountCreated = synced.created;
  } catch {
    return Response.json(
      { error: "No pudimos preparar tu cuenta. Inténtalo de nuevo." },
      { status: 503 },
    );
  }
  // Session establishment is also the recovery path after email verification.
  // A purchase is bound only with its HttpOnly secret, provider-confirmed email,
  // and the Firebase-verified identity. Failed billing never blocks sign-in.
  let postPaymentProvider: "paypal" | "paddle" | null = null;
  for (const provider of ["paypal", "paddle"] as const) {
    try {
      const claim = await authorizePurchaseClaim(env.DB, request.headers.get("cookie"), provider);
      if (!claim || !["paid", "claiming"].includes(claim.status)) continue;
      postPaymentProvider = provider;
      if (claim.normalizedEmail === user.email.trim().toLowerCase()) {
        await bindPurchaseToUser(env.DB, claim.claimId, account.userId, user.email,
          billingConfig(env), paddleConfig(env).priceId);
        account = await resolveFirebaseAccount(env.DB, user) || account;
      }
    } catch { /* /pro/claim shows a retry or matching-email recovery step. */ }
  }
  // A brand-new free account joins the profes email sequence (one-click unsubscribe in every mail).
  // Best effort, after billing binding so a just-paid account is not treated as free.
  let trialEndsAt: number | null = null;
  if (accountCreated) {
    const freeTeacher = account.role !== "owner" && account.accessLevel === "free";
    let subscriber: Awaited<ReturnType<typeof enrollAccount>> = null;
    try { subscriber = await enrollAccount(env.DB, account, origin); } catch { console.warn("account_nurture", { enrolled: false }); }
    // «Prueba gratis de 7 días, sin tarjeta» (app/prueba/trial.ts): a new free account opens everything for 7 days,
    // once. After the list entry above, so an email that is new to the list starts its days now, and one that already
    // had its days as a subscriber keeps that same window. Best effort: a failure here never blocks the sign-in.
    if (freeTeacher) {
      try {
        const trial = await startAccountTrial(env.DB, { userId: account.userId, email: user.email });
        if (trial.expiresAt > Math.floor(Date.now() / 1000)) {
          trialEndsAt = trial.expiresAt;
          account = await resolveFirebaseAccount(env.DB, user) || account;
        }
      } catch { console.warn("account_trial", { started: false }); }
    }
    if (subscriber) {
      try {
        await deliverWelcome(env as unknown as NewsletterEnvironment, (input, init) => fetch(input, init),
          new URL(request.url).origin, subscriber, "account", undefined, trialEndsAt);
      } catch { console.warn("account_nurture", { enrolled: true, mail: false }); }
    }
  }
  // Homework given before the account existed (app/deberes/guest-panel.ts): those students become this account's.
  const cookies = request.headers.get("cookie");
  const carriesPanel = Boolean(cookies?.includes(`${PANEL_COOKIE}=`));
  let adopted = 0, panelSettled = carriesPanel;
  try {
    const cookieOwner = carriesPanel ? await panelFromCookie(cookies, (env as unknown as { AUTOESTUDIO_SHARE_SECRET?: string }).AUTOESTUDIO_SHARE_SECRET) : null;
    adopted = await adoptGuestLearners(env.DB, { uid: user.uid, email: user.email, cookieOwner });
  } catch { panelSettled = false; console.warn("guest_learners", { adopted: false }); }
  // An account that already has its trial, running or over, signing in on this browser: the readable end of the trial
  // (display only) lets the pages kept at the edge show the days left, or stop offering a trial that was already used.
  let trialHint = trialEndsAt;
  if (!trialHint && account.role !== "owner") {
    try {
      if (account.accessLevel === "full") trialHint = account.accessSource === TRIAL_GRANT_SOURCE ? account.accessExpiresAt : null;
      else trialHint = (await accountTrial(env.DB, account.userId))?.expiresAt ?? null;
    } catch { /* Display only: /prueba answers with the real state. */ }
  }
  const headers = new Headers({ "cache-control": "private, no-store" });
  headers.append("set-cookie", `${FIREBASE_SESSION_COOKIE}=${idToken}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=3300`);
  if (trialHint) headers.append("set-cookie", trialHintCookie(trialHint));
  if (panelSettled) headers.append("set-cookie", PANEL_CLEAR);
  if (adopted) headers.append("set-cookie", PANEL_HINT_SET);
  return Response.json(
    {
      email: user.email,
      owner: account.role === "owner",
      accountId: account.userId,
      accessLevel: account.accessLevel,
      postPaymentProvider,
      trialEndsAt,
    },
    { headers },
  );
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json({ error: "Origen no válido." }, { status: 403 });
  }
  const headers = new Headers({ "cache-control": "private, no-store" });
  headers.append("set-cookie", `${FIREBASE_SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);
  // A running trial shown in this browser (readable end, display only) belonged to the account that is leaving, unless
  // the browser also carries the trial of an email (signed cookie). Without this, a signed-out page would keep hiding
  // the offers behind a «te quedan N días» bar that opens nothing. An ended trial stays remembered.
  try {
    const cookie = request.headers.get("cookie");
    const now = Math.floor(Date.now() / 1000);
    const hinted = trialHintEnd(cookie);
    if (hinted && hinted > now) {
      const carried = await activeTrialFromCookie(cookie, (env as unknown as { AUTOESTUDIO_SHARE_SECRET?: string }).AUTOESTUDIO_SHARE_SECRET, now);
      headers.append("set-cookie", carried ? trialHintCookie(carried.end) : TRIAL_HINT_CLEAR);
    }
  } catch { /* Display only. */ }
  return Response.json({ ok: true }, { headers });
}
