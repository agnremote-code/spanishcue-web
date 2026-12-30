"use client";
import Link from "next/link";
import { useEffect } from "react";
import StudentOffer from "../deberes/StudentOffer";
import StudentStart from "../deberes/StudentStart";
import { trackMarketingEvent } from "../marketing/analytics";
import { GIFT_LESSON_LEVEL, GIFT_LESSON_PATH, GIFT_LESSON_TITLE } from "../newsletter/gift";
import { DAY_PASS_CENTS, DAY_PASS_HOURS, SITE_CLASS_COUNT, annualCentsAt, dollars, usd } from "../site-facts";
import { TRIAL_DAYS } from "./trial";
import { rememberTrialEnd, useTrialDate, useTrialDaysLeft } from "./trial-client";

/** `trial` in the JSON of /api/newsletter and /api/prueba (signupTrial in app/newsletter/server.ts). */
export type TrialAnswer = { endsAt: number; state: "active" | "mail" | "ended"; list?: boolean } | null;

/**
 * What a form shows once the email is in: the trial that just opened, the mail that opens it, or that it is over.
 * Shared by the PDF door, the email popup and /prueba. `placement` names the form in GA4 (cta_click).
 * The title counts the days that are really left: an email that comes back on day 5, or one from the list before the
 * trial that joins its window late, reads «2 días», never a 7 it does not have. `also` is the PDF door, where the
 * trial comes on top of the PDF («Además, tienes…»); `lead` replaces the title altogether.
 */
export default function TrialOpened({ trial, locale = "es", returnTo, placement, lead, also = false, signedIn = false }: { trial: Exclude<TrialAnswer, null>; locale?: "es" | "en"; returnTo?: string; placement: string; lead?: string; also?: boolean; signedIn?: boolean }) {
  const es = locale === "es";
  const until = useTrialDate(trial.endsAt, locale);
  const left = useTrialDaysLeft(trial.endsAt);
  const days = Math.max(1, left ?? TRIAL_DAYS);
  const span = es ? (days === 1 ? "1 día" : `${days} días`) : (days === 1 ? "1 day" : `${days} days`);
  const annual = annualCentsAt();
  // Where it is open and how it opens elsewhere: the mail of its own 7 days, the same email again for the window of
  // the list (no mail carries a link to that one), and nothing to add for someone signed in (`signedIn`, on /prueba).
  const where = signedIn ? "" : trial.list
    ? (es ? "Ya están abiertas en este navegador; en otro dispositivo, deja este mismo email y se abren ahí también. " : "They are open in this browser; on another device, leave this same email and they open there too. ")
    : (es ? "Ya están abiertas en este navegador, y el email que te enviamos las abre en otro dispositivo. " : "They are open in this browser, and the email we sent opens them on another device. ");
  const track = (cta_type: string, destination: string) => () => trackMarketingEvent("cta_click", { placement, cta_type, destination });
  // An ended trial the server just reported: the browser remembers it, so the walls stop offering it.
  useEffect(() => { if (trial.state === "ended") rememberTrialEnd(trial.endsAt); }, [trial.state, trial.endsAt]);
  if (trial.state === "mail") return (
    <div className="trial-opened" data-trial-state="mail">
      <p className="trial-opened-title">{es ? `Te enviamos por email el enlace de tus ${TRIAL_DAYS} días gratis` : `We emailed you the link to your ${TRIAL_DAYS} free days`}</p>
      <p>{es ? "Ábrelo desde ese correo y las clases quedan abiertas en este navegador, sin tarjeta." : "Open it from that email and every lesson opens in this browser, no card needed."}</p>
    </div>
  );
  if (trial.state === "ended") return (
    <div className="trial-opened" data-trial-state="ended">
      <p className="trial-opened-title">{es ? `Tu prueba gratis terminó${until ? ` el ${until}` : ""}` : `Your free trial ended${until ? ` on ${until}` : ""}`}</p>
      <p>{es ? `Para seguir con las ${SITE_CLASS_COUNT} clases: PRO por ${usd(annual, "es")} al año (${usd(Math.round(annual / 12), "es")}/mes), o el pase de ${DAY_PASS_HOURS} horas por ${dollars(DAY_PASS_CENTS)}.` : `To keep all ${SITE_CLASS_COUNT} lessons: PRO for ${usd(annual, "en")} a year (${usd(Math.round(annual / 12), "en")}/mo).`}</p>
      <StudentOffer locale={locale} placement={placement} ended />
      <p className="trial-opened-links">
        <Link href="/pricing" onClick={track("buy", "/pricing")}>{es ? "Ver los planes →" : "See plans →"}</Link>
        {es && <Link href="/pase" onClick={track("day_pass", "/pase")}>Pase de {DAY_PASS_HOURS} h por {dollars(DAY_PASS_CENTS)} →</Link>}
      </p>
    </div>
  );
  return (
    <div className="trial-opened" data-trial-state="active">
      <p className="trial-opened-title">{lead ?? (es ? `${also ? "Además, tienes" : "¡Listo! Tienes"} las ${SITE_CLASS_COUNT} clases abiertas ${span}` : `${also ? "You also have" : "Done! You have"} all ${SITE_CLASS_COUNT} lessons open for ${span}`)}</p>
      <p>{es
        ? `Gratis y sin tarjeta${until ? `, hasta el ${until}` : ""}. Son clases completas para proyectar: explicación, audio, práctica con corrección y conversación. ${where}Al terminar vuelves al plan gratis.`
        : `Free, no card${until ? `, until ${until}` : ""}. Complete lessons to screen-share: explanation, audio, self-correcting practice and conversation. ${where}When it ends you go back to the free plan.`}</p>
      {/* 2026-12-30: homework for one real student comes first, right here and without a password. It is what the renewing
          client pays for, and until this day an email-only trial could not do it. The classes stay one tap below. */}
      <StudentStart locale={locale} placement={`${placement}_homework`} />
      <p className="trial-opened-links">
        {returnTo && returnTo !== "/" ? <a href={returnTo} onClick={track("trial_class", returnTo)}>{es ? "Abrir la clase que querías →" : "Open the lesson you wanted →"}</a> : null}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load on purpose: the library is rendered again, layout included, with the trial that just opened */}
        <a href="/" onClick={track("trial_library", "/")}>{es ? `Prefiero ver las ${SITE_CLASS_COUNT} clases →` : `See all ${SITE_CLASS_COUNT} lessons instead →`}</a>
        <a href={GIFT_LESSON_PATH} onClick={track("trial_first_class", GIFT_LESSON_PATH)}>{es ? `Empezar por «${GIFT_LESSON_TITLE}» (${GIFT_LESSON_LEVEL}) →` : `Start with «${GIFT_LESSON_TITLE}» (${GIFT_LESSON_LEVEL}) →`}</a>
      </p>
    </div>
  );
}
