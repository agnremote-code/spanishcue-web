import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { lessonAtPath, safeRelativeReturnPath } from "../access-policy";
import { localeFromHeaders } from "../i18n/messages";
import { homeworkPaths } from "../deberes/copy";
import { lessons } from "../lesson-catalog";
import { grammarClassCount } from "../marketing/demand";
import PassShell from "../pase/PassShell";
import { ANNUAL_CENTS, DAY_PASS_CENTS, DAY_PASS_HOURS, FREE_PLAN_CLASSES, MONTHLY_CENTS, SITE_CLASS_COUNT, dollars, usd } from "../site-facts";
import TrialActivate from "./TrialActivate";
import TrialSignup from "./TrialSignup";
import TrialOpened from "./TrialOpened";
import { trialOffer, type TrialOffer } from "./state";
import { LIST_TRIAL_END_SECONDS, TRIAL_DAYS, listTrialRunning, trialEndLabel } from "./trial";
import { previewLevel } from "../vista-previa/data";
import "./prueba.css";

export const dynamic = "force-dynamic";

const title = `Prueba gratis de ${TRIAL_DAYS} días, sin tarjeta | SPANISHCUE`;
const description = `Abre las ${SITE_CLASS_COUNT} clases de español de SpanishCue durante ${TRIAL_DAYS} días, de A1 a C2: gramática, comprensión auditiva y conversación. Gratis, sin tarjeta y sin renovación.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://spanishcue.com/prueba" },
  openGraph: { title, description, url: "https://spanishcue.com/prueba" },
  robots: { index: true, follow: true },
};

type State = TrialOffer["state"];

/**
 * «Prueba gratis de 7 días, sin tarjeta» (owner decision, 2026-12-22; rules in ./trial.ts). One page for every state:
 * a visitor leaves an email and everything opens; a signed-in account without a trial activates it; a running trial
 * shows its end; an ended one says so and shows the ways to continue. `returnTo` is the PRO class whose wall sent
 * the visitor here: it opens as soon as the trial does.
 */
export default async function TrialPage({ searchParams }: { searchParams: Promise<{ returnTo?: string; estado?: string; lista?: string }> }) {
  const [requestHeaders, params] = await Promise.all([headers(), searchParams]);
  const locale = localeFromHeaders(requestHeaders) === "en" ? "en" : "es";
  const es = locale === "es";
  const returnTo = safeRelativeReturnPath(params.returnTo, "/");
  const offer = await trialOffer(requestHeaders);
  const state: State = offer.state;
  const endsAt = offer.state === "active" || offer.state === "ended" ? offer.endsAt : null;
  const brokenLink = params.estado === "enlace" && state === "signup";
  // The mail that announces the trial to the list from before it existed links here with `?lista=1`: while that
  // window runs (./trial.ts), the page says until when their same email opens everything, and the form is there
  // also where this browser or this account already used a trial (the window opens for that email all the same).
  const listForm = Boolean(params.lista) && listTrialRunning() && (state === "signup" || state === "ended");
  const listUntil = listForm ? trialEndLabel(LIST_TRIAL_END_SECONDS, locale, "Europe/Madrid") : "";
  // «CTA que venda» (2026-12-22): the buttons of the landing pages and of each PRO class send here with the class a
  // teacher chose. The page shows it (cover, name, level) above the form, so the email reads as the last step before
  // it. With a class named and a form to fill in, the page is one step (title, class, form): the long description
  // goes under the form on screen (CSS order, `prueba-hero-class`), so the email box is on the first screen.
  const wanted = returnTo === "/" ? undefined : lessonAtPath(returnTo.split(/[?#]/)[0], lessons);
  const classStep = Boolean(wanted) && (state === "signup" || state === "start" || listForm);
  const monthly = usd(MONTHLY_CENTS, locale);
  const annual = usd(ANNUAL_CENTS, locale);
  const perMonth = usd(Math.round(ANNUAL_CENTS / 12), locale);
  const pass = dollars(DAY_PASS_CENTS, locale);

  return <PassShell locale={locale}>
    <section className={classStep ? "pase-hero prueba-hero prueba-hero-class" : "pase-hero prueba-hero"} aria-labelledby="prueba-title" data-trial-page={state}>
      <h1 id="prueba-title">{es ? `${TRIAL_DAYS} días con todas las clases. Gratis. Sin tarjeta.` : `${TRIAL_DAYS} days with every lesson. Free. No card.`}</h1>
      <p>{es
        ? `Abre las ${SITE_CLASS_COUNT} clases de SpanishCue de A1 a C2 durante ${TRIAL_DAYS} días: gramática con práctica corregida, comprensión auditiva con audio y conversación, listas para proyectar. Solo pide tu email. No se renueva y no se cobra nada: al terminar vuelves al plan gratis.`
        : `Open all ${SITE_CLASS_COUNT} SpanishCue lessons from A1 to C2 for ${TRIAL_DAYS} days: grammar with self-correcting practice, listening with audio and conversation, ready to screen-share. It only asks for your email. Nothing renews and nothing is charged: when it ends you go back to the free plan.`}</p>
      <div className="pase-cta prueba-cta">
        {state === "paid" && <div className="trial-opened" data-trial-state="paid">
          <p className="trial-opened-title">{es ? "Tu cuenta ya tiene PRO" : "Your account already has PRO"}</p>
          <p className="trial-opened-links"><Link href="/">{es ? "Abrir mi biblioteca →" : "Open my library →"}</Link></p>
        </div>}
        {state === "active" && endsAt && <TrialOpened trial={{ endsAt, state: "active", list: endsAt === LIST_TRIAL_END_SECONDS }} signedIn={offer.state === "active" && !offer.guest} locale={locale} returnTo={returnTo} placement="trial_page" lead={es ? "Tu prueba gratis está activa" : "Your free trial is running"} />}
        {state === "ended" && endsAt && !listForm && <TrialOpened trial={{ endsAt, state: "ended" }} locale={locale} placement="trial_page" />}
        {wanted && classStep && <p className="trial-wanted" data-trial-class={wanted.id}>
          <img src={wanted.image} alt="" width={160} height={100} />
          <span><b>{wanted.title}</b> · {previewLevel(wanted)}<br />{es ? "Es la clase que vas a abrir: en cuanto empieza la prueba, entras directo a ella." : "This is the lesson you are opening: as soon as the trial starts, you go straight to it."}</span>
        </p>}
        {state === "start" && <>
          <TrialActivate returnTo={returnTo} locale={locale} placement="trial_page" className="trial-form-submit" />
          <p className="trial-form-note">{es ? `Tu cuenta abre todo ${TRIAL_DAYS} días, una vez. Sin tarjeta: al terminar sigues con el plan gratis.` : `Your account opens everything for ${TRIAL_DAYS} days, once. No card: when it ends you keep the free plan.`}</p>
        </>}
        {(state === "signup" || listForm) && <>
          {brokenLink && <p className="trial-form-error" role="alert">{es ? "Ese enlace no es válido o llegó incompleto. Deja tu email y la prueba se abre aquí." : "That link is not valid or arrived incomplete. Leave your email and the trial opens here."}</p>}
          <TrialSignup returnTo={returnTo} locale={locale} listUntil={listUntil} />
          {state === "signup" && <p className="pase-micro">{es ? "¿Ya tienes cuenta? " : "Already have an account? "}<Link href={`/ingresar?modo=entrar&returnTo=${encodeURIComponent(`/prueba${returnTo !== "/" ? `?returnTo=${encodeURIComponent(returnTo)}` : ""}`)}`}>{es ? "Entra y actívala" : "Sign in and start it"}</Link></p>}
        </>}
      </div>
    </section>
    <section className="pase-blocks">
      <article className="pase-block">
        <h2>{es ? `Qué se abre estos ${TRIAL_DAYS} días` : `What opens for these ${TRIAL_DAYS} days`}</h2>
        <ul>
          <li>{es ? `Las ${SITE_CLASS_COUNT} clases enteras, de A1 a C2: no es una demo recortada.` : `All ${SITE_CLASS_COUNT} complete lessons, A1 to C2: not a cut-down demo.`}</li>
          <li>{es ? `Gramática: ${grammarClassCount} temas con explicación, práctica con corrección y audio.` : `Grammar: ${grammarClassCount} topics with explanation, self-correcting practice and audio.`}</li>
          <li>{es ? "Comprensión auditiva: audios con voces de distintos países y preguntas con la respuesta oculta." : "Listening: audio with voices from different countries and questions with hidden answers."}</li>
          <li>{es ? "Conversación: preguntas por nivel, roleplays, debates y mundos 3D." : "Conversation: questions by level, role-plays, debates and 3D worlds."}</li>
          <li>{es ? "Con la cuenta gratis, además: el PDF completo de cada tema de gramática." : "With the free account, also: the full PDF of every grammar topic."}</li>
          <li>{es ? "Deberes para tus alumnos: un enlace para cada uno, estudian sin registrarse y tú ves su progreso y sus errores. " : "Homework for your students: one link each, they study with no sign-up and you see their progress and mistakes. "}<Link href={es ? homeworkPaths.es : homeworkPaths.en}>{es ? "Cómo funciona →" : "How it works →"}</Link></li>
        </ul>
      </article>
      <article className="pase-block pase-no">
        <h2>{es ? "Qué no es esto" : "What this is not"}</h2>
        <ul>
          <li>{es ? "No es una suscripción: no pide tarjeta y no hay ningún cobro al terminar." : "Not a subscription: no card, and no charge when it ends."}</li>
          <li>{es ? "No es un compromiso: si no te sirve, no haces nada y sigues con el plan gratis." : "Not a commitment: if it is not for you, do nothing and keep the free plan."}</li>
          <li>{es ? `Es una vez por profe: los ${TRIAL_DAYS} días corren desde que dejas tu email o creas tu cuenta.` : `Once per teacher: the ${TRIAL_DAYS} days run from the moment you leave your email or create your account.`}</li>
        </ul>
      </article>
    </section>
    <section className="pase-close">
      <p>{es
        ? `¿Y después? Si te sirvió, PRO cuesta ${annual} al año (${perMonth}/mes) o ${monthly} al mes, con garantía de 30 días en el primer pago. Si solo necesitas un día, el pase de ${DAY_PASS_HOURS} horas cuesta ${pass}. Y si no, el plan gratis sigue ahí, con ${FREE_PLAN_CLASSES} clases completas.`
        : `And after? If it worked for you, PRO is ${annual} a year (${perMonth}/mo) or ${monthly} a month, with a 30-day guarantee on the first payment. If not, the free plan stays, with ${FREE_PLAN_CLASSES} complete lessons.`}</p>
      <div className="pase-buttons"><Link href="/pricing">{es ? "Ver los planes" : "See plans"}</Link>{es && <Link className="pase-secondary" href="/pase">Pase de {DAY_PASS_HOURS} h por {pass}</Link>}</div>
    </section>
    <p className="pase-legal">{es
      ? `Prueba gratis: acceso completo durante ${TRIAL_DAYS} días desde que dejas tu email o creas tu cuenta, una vez por persona, sin datos de pago. No se convierte en suscripción.`
      : `Free trial: full access for ${TRIAL_DAYS} days from the moment you leave your email or create your account, once per person, with no payment details. It never turns into a subscription.`}</p>
  </PassShell>;
}
