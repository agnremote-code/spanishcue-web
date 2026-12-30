import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { signedInFromHeaders } from "../access-policy";
import StudentOffer from "../deberes/StudentOffer";
import { HOMEWORK_WEEKS, homeworkPaths } from "../deberes/copy";
import { PANEL_PATH, guestTeacherFromHeaders } from "../deberes/guest-panel";
import { HOMEWORK_START } from "../deberes/start";
import { localeFromHeaders } from "../i18n/messages";
import PassShell from "../pase/PassShell";
import TrialSignup from "../prueba/TrialSignup";
import { trialOffer } from "../prueba/state";
import { TRIAL_DAYS, trialEndLabel } from "../prueba/trial";
import { FREE_PLAN_HOMEWORK_STUDENTS } from "../site-facts";
import GuestStudents from "./GuestStudents";
import "../prueba/prueba.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Mis alumnos | SPANISHCUE", robots: { index: false, follow: false } };

/**
 * Homework for a teacher who only left an email (2026-12-30, app/deberes/guest-panel.ts): give a student a link, see
 * whether they started and what they got wrong. Without an email yet, the page asks for it and comes back here; with
 * an account, the students live in /cuenta. The server decides from headers the Worker recreated: no student data is
 * rendered here, the list asks its own API.
 */
export default async function MyStudentsPage({ searchParams }: { searchParams: Promise<{ estado?: string }> }) {
  const [requestHeaders, params] = await Promise.all([headers(), searchParams]);
  if (signedInFromHeaders(requestHeaders)) redirect("/cuenta?tab=alumnos");
  const locale = localeFromHeaders(requestHeaders) === "en" ? "en" : "es";
  const es = locale === "es";
  const offer = await trialOffer(requestHeaders);
  const panel = guestTeacherFromHeaders(requestHeaders) !== null;
  const running = offer.state === "active";
  const until = running ? trialEndLabel(offer.endsAt, locale, "UTC") : "";
  return <PassShell locale={locale}>
    <section className="pase-hero prueba-hero" aria-labelledby="students-title" data-my-students={panel ? "panel" : offer.state} style={running || panel ? { paddingTop: 30, paddingBottom: 6 } : undefined}>
      <h1 id="students-title">{es ? "Deberes para tu alumno, y tú ves en qué se equivoca" : "Homework for your student, and you see their mistakes"}</h1>
      <p>{running
        ? (es ? `Mandas un enlace y tu alumno estudia sin registrarse. Hasta el ${until} tiene abiertas las ${HOMEWORK_WEEKS} semanas de su nivel, gratis y sin tarjeta.` : `Send one link and your student studies with no sign-up. Until ${until} all ${HOMEWORK_WEEKS} weeks of their level are open, free and with no card.`)
        : (es ? "Mandas un enlace, tu alumno estudia sin registrarse y tú ves si empezó, cuánto hizo y cada error con su corrección." : "Send one link, your student studies with no sign-up and you see whether they started, how much they did and every mistake with its correction.")}</p>
      {params.estado === "enlace" && !panel && <p className="trial-form-error" role="alert">{es ? "Ese enlace ya no es válido o llegó incompleto. Crea tu cuenta gratis con el mismo email y tus alumnos aparecen ahí." : "That link has expired or arrived incomplete. Create your free account with the same email and your students will be there."}</p>}
      {!running && !panel && offer.state === "signup" && <div className="pase-cta prueba-cta">
        <TrialSignup returnTo={PANEL_PATH} locale={locale} source={PANEL_PATH} />
      </div>}
      {!running && !panel && offer.state !== "signup" && <div className="pase-buttons">
        <Link href={HOMEWORK_START}>{es ? `Crear mi cuenta gratis: ${FREE_PLAN_HOMEWORK_STUDENTS} alumnos` : `Create my free account: ${FREE_PLAN_HOMEWORK_STUDENTS} students`}</Link>
        <Link className="pase-secondary" href="/pricing">{es ? "Ver los planes" : "See plans"}</Link>
      </div>}
    </section>
    {(running || panel) && <section className="pase-blocks" style={{ display: "block" }}>
      {!running && <StudentOffer locale={locale} placement="my_students" ended />}
      <GuestStudents locale={locale} canList={panel} />
      <article className="pase-block">
        <h2>{es ? "Para no perder a tus alumnos" : "Keep your students"}</h2>
        <p>{es
          ? `Tu panel está abierto en este navegador, y el email que te enviamos al crear los primeros deberes lo abre en otro. Con la cuenta gratis queda guardado para siempre: usa el mismo email y tus alumnos pasan solos. Después de los ${TRIAL_DAYS} días sigues gratis con ${FREE_PLAN_HOMEWORK_STUDENTS} alumnos y las semanas de muestra.`
          : `Your panel is open in this browser, and the email we sent with the first homework opens it in another one. A free account keeps it for good: use the same email and your students move by themselves. After the ${TRIAL_DAYS} days you stay free with ${FREE_PLAN_HOMEWORK_STUDENTS} students and the sample weeks.`}</p>
        <p className="pase-buttons"><Link className="pase-secondary" href={HOMEWORK_START}>{es ? "Guardar mis alumnos en una cuenta gratis" : "Save my students in a free account"}</Link></p>
      </article>
    </section>}
    <p className="pase-legal"><Link href={homeworkPaths[locale]}>{es ? "Cómo funcionan los deberes, con ejemplos →" : "How the homework works, with examples →"}</Link></p>
  </PassShell>;
}
