import { resolveFirebaseAccount } from "../db/accounts";
import {
  firebaseTokenFromHeaders,
  getFirebaseUserFromHeaders,
  isOwnerUser,
  ownerIdentityFromEnvironment,
} from "../app/firebase-session";
import { GIFT_AUDIO_PATH } from "../app/newsletter/gift";
import { hasGift } from "../app/newsletter/server";
import { activeTrialFromCookie } from "../app/prueba/trial";
import { isStudentAudioPath, studentWorldPass } from "../app/jugar/student-pass";
import { isHomeworkTopicAudio } from "../app/autoestudio/topics";
import { lessonPurchasable } from "../app/lesson-packs";
import { ownsLesson } from "../db/lesson-purchases";

type PrivateAssetEnv = {
  DB: D1Database;
  CHESPANISH_OWNER_UID?: string;
  CHESPANISH_OWNER_EMAIL?: string;
  AUTOESTUDIO_SHARE_SECRET?: string;
};

export async function hasFullLibraryAccess(
  request: Request,
  env: PrivateAssetEnv,
): Promise<boolean> {
  return (await privateMediaAccess(request, env, null)) === "full";
}

/** A sold class's own audio file (lessonAudioPath in app/lesson-sale.ts). */
function soldLessonAudioId(path: string): number | null {
  const id = Number(path.match(/^\/audio\/grammar-classroom\/(\d{1,5})\.mp3$/)?.[1] ?? NaN);
  return lessonPurchasable(id) ? id : null;
}

/**
 * One Firebase verification per request: "full" for the owner or PRO, "owned" when the verified account
 * bought the class named by ownedLessonId («Clase suelta», the same rule as the Worker's ownedLesson).
 *
 * Free trial by email (app/prueba/trial.ts): a browser carrying the authentic, unexpired trial cookie reads the
 * private files like PRO, with or without a session, the same rule as the Worker's cookieTrial. An account whose
 * 7 days are a grant already resolves to "full" (db/accounts.ts). A disabled account stays closed.
 */
async function privateMediaAccess(
  request: Request,
  env: PrivateAssetEnv,
  ownedLessonId: number | null,
): Promise<"full" | "owned" | "none"> {
  const trial = () => activeTrialFromCookie(request.headers.get("cookie"), env.AUTOESTUDIO_SHARE_SECRET).then(Boolean).catch(() => false);
  if (!firebaseTokenFromHeaders(request.headers)) return (await trial()) ? "full" : "none";
  const user = await getFirebaseUserFromHeaders(request.headers);
  if (!user) return (await trial()) ? "full" : "none";
  if (isOwnerUser(user, ownerIdentityFromEnvironment(env))) return "full";
  try {
    const account = await resolveFirebaseAccount(env.DB, user);
    if (account && account.status !== "active") return "none";
    if (account?.accessLevel === "full" || await trial()) return "full";
    if (!account) return "none";
    if (ownedLessonId !== null && await ownsLesson(env.DB, { userId: account.userId, email: user.email }, ownedLessonId)) return "owned";
    return "none";
  } catch {
    return "none";
  }
}

/** Private media gate: PRO/owner, the newsletter gift cookie for the gift class audio only, a student pass for a Homework topic recording only, or the buyer of a sold class for that class's audio only. */
export async function mayReadPrivateMedia(
  request: Request,
  env: PrivateAssetEnv,
  path: string,
): Promise<boolean> {
  if (path === GIFT_AUDIO_PATH && await hasGift(request.headers.get("cookie"), env.AUTOESTUDIO_SHARE_SECRET).catch(() => false)) return true;
  // A Homework topic's own recording also opens for a student with a valid pass from a teacher with full access.
  if (isHomeworkTopicAudio(path) && await studentWorldPass(request.headers.get("cookie"), env).catch(() => null)) return true;
  return (await privateMediaAccess(request, env, soldLessonAudioId(path))) !== "none";
}

/**
 * Teacher's pass gate (app/jugar/student-pass.ts): a student with a valid pass
 * from a teacher who still has PRO reads the chunks of the hub's 3D worlds
 * (flagged at build time) and the listening audio of the 3D worlds. Nothing else.
 */
export async function mayReadStudentAsset(
  request: Request,
  env: PrivateAssetEnv,
  path: string,
  studentChunk: boolean,
): Promise<boolean> {
  if (!studentChunk && !isStudentAudioPath(path)) return false;
  return Boolean(await studentWorldPass(request.headers.get("cookie"), env).catch(() => null));
}
