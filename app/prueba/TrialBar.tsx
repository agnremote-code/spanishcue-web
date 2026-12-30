"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PANEL_PATH } from "../deberes/guest-panel";
import { studentLine, studentName, useStudentStatus } from "../deberes/student-status";
import { useI18n } from "../i18n/LocaleProvider";
import { trackMarketingEvent } from "../marketing/analytics";
import { MONTHLY_CENTS, SITE_CLASS_COUNT, annualCentsAt, usd } from "../site-facts";
import { TRIAL_DAYS, trialEndLabel } from "./trial";
import { TRIAL_EVENT, shownTrialEnd } from "./trial-client";

/**
 * The bar of a running free trial (app/prueba/trial.ts), in the place of the free-version bar: how long is left and
 * the next useful step. Until the last day that step is homework for one real student (2026-12-30: nobody bought from
 * «Seguir con PRO» on day 1, and the renewing client pays for homework); with a student, the bar says how they are
 * doing, with the real counts of the panel; on the last day it asks to keep going. The root layout renders it on every browsing page for visitors without paid access:
 *  - `end` (private pages, where the Worker resolved the trial): shown at once.
 *  - without `end` (pages kept at the edge, the same HTML for everyone): hidden by CSS until the boot script marks
 *    <html class="sc-trial"> from the readable cookie; the time left is filled in here after mount.
 * A teacher's student never sees it (html.sc-student).
 */
export default function TrialBar({ end }: { end?: number | null }) {
  const { locale } = useI18n();
  const es = locale === "es";
  const [left, setLeft] = useState<{ end: number; seconds: number } | null>(null);
  useEffect(() => {
    const read = () => {
      const shown = end ?? shownTrialEnd();
      setLeft(shown ? { end: shown, seconds: shown - Date.now() / 1000 } : null);
    };
    read();
    window.addEventListener(TRIAL_EVENT, read);
    return () => window.removeEventListener(TRIAL_EVENT, read);
  }, [end]);
  const student = useStudentStatus();
  const annual = annualCentsAt();
  // Never more than the 7 of the offer: the window of the list from before the trial opens some hours before its first day.
  const days = left ? Math.min(TRIAL_DAYS, Math.ceil(left.seconds / 86400)) : null;
  const lastDay = days !== null && days <= 1;
  const until = left ? trialEndLabel(left.end, es ? "es" : "en") : "";
  const status = !left || days === null
    ? (es ? " · Todas las clases abiertas." : " · Every lesson is open.")
    : left.seconds <= 0
      ? (es ? " · Terminó." : " · It has ended.")
      : days <= 1
        ? (es ? ` · Termina en menos de 24 horas (${until}).` : ` · Ends in less than 24 hours (${until}).`)
        : (es ? ` · Te quedan ${days} días con todas las clases abiertas (hasta el ${until}).` : ` · ${days} days left with every lesson open (until ${until}).`);
  // A phone has room for the label, the days left and a short way to PRO (marketing.css swaps the two wordings).
  const short = !left || days === null
    ? ""
    : left.seconds <= 0
      ? (es ? " · terminó" : " · ended")
      : days <= 1
        ? (es ? " · último día" : " · last day")
        : (es ? ` · quedan ${days} días` : ` · ${days} days left`);
  return <aside className={`trial-bar${end ? " is-on" : ""}`} aria-label={es ? "Prueba gratis de SpanishCue PRO" : "SpanishCue PRO free trial"}>
    <p><b>{es ? "Prueba gratis" : "Free trial"}</b><span className="trial-bar-long">{status}</span><span className="trial-bar-short">{short}</span><Link className="trial-bar-catalog" href="/" onClick={() => trackMarketingEvent("cta_click", { cta_type: "view", placement: "trial_bar_catalog", destination: "/" })}>{es ? `Ver las ${SITE_CLASS_COUNT} clases` : `See all ${SITE_CLASS_COUNT} lessons`}</Link>{!lastDay && <Link className="trial-bar-catalog" href="/pricing" onClick={() => trackMarketingEvent("cta_click", { cta_type: "buy", placement: "trial_bar_plans", destination: "/pricing" })}>{es ? "Planes" : "Plans"}</Link>}</p>
    {!lastDay ? <a href={PANEL_PATH} onClick={() => trackMarketingEvent("cta_click", { cta_type: student ? "homework_panel" : "homework_start", placement: "trial_bar_student", destination: PANEL_PATH })}><span className="trial-bar-long">{student ? studentLine(student, es) : (es ? "Dar deberes a un alumno" : "Give a student homework")}</span><span className="trial-bar-short">{student?.pending ? (es ? `Ver ${student.pending} ${student.pending === 1 ? "error" : "errores"}` : `See ${student.pending} ${student.pending === 1 ? "mistake" : "mistakes"}`) : student ? (es ? "Ver mi alumno" : "See my student") : (es ? "Dar deberes" : "Give homework")}</span>{" →"}</a>
    : student ? <Link href="/pricing" onClick={() => trackMarketingEvent("cta_click", { cta_type: "buy", placement: "trial_bar_student", destination: "/pricing" })}>{es ? `Seguir con ${studentName(student, es)}` : `Keep going with ${studentName(student, es)}`}<span className="trial-bar-long">{es ? `: ${usd(MONTHLY_CENTS, "es")}/mes` : `: ${usd(MONTHLY_CENTS, "en")}/mo`}</span>{" →"}</Link>
    : <Link href="/pricing" onClick={() => trackMarketingEvent("cta_click", { cta_type: "buy", placement: "trial_bar", destination: "/pricing" })}>{es ? "Seguir con PRO" : "Keep PRO"}<span className="trial-bar-long">{es ? `: ${usd(annual, "es")}/año (${usd(Math.round(annual / 12), "es")}/mes)` : `: ${usd(annual, "en")}/year (${usd(Math.round(annual / 12), "en")}/mo)`}</span>{" →"}</Link>}
  </aside>;
}
