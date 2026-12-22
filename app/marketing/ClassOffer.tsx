import Image from "next/image";
import type { ReactNode } from "react";
import type { LessonCardData } from "../growth/lessons";
import TrialLink, { CtaLink } from "../prueba/TrialLink";
import { TRIAL_DAYS } from "../prueba/trial";
import { DAY_PASS_CENTS, DAY_PASS_HOURS, SITE_CLASS_COUNT, usd } from "../site-facts";

type OfferLesson = Pick<LessonCardData, "id" | "title" | "image" | "level" | "category" | "free" | "href" | "lessonPath">;

/** The free trial that ends inside one class: the email is the only step between the page and that class. */
export const classTrialHref = (lessonPath: string | null | undefined) => (lessonPath ? `/prueba?returnTo=${encodeURIComponent(lessonPath)}` : "/prueba");

/** What a teacher gets when the class opens, by kind of class (the same parts the class pages list). */
export function classOfferLead(category: string): string {
  if (category === "Escucha") return "Audio con voces de distintos países, preguntas de comprensión y conversación. La abres y das la clase.";
  if (category === "Gramática") return "Teoría, práctica con corrección, audio y conversación. La abres y das la clase.";
  return "Situaciones y preguntas abiertas para que tus alumnos hablen toda la clase. La abres y das la clase.";
}

/**
 * Ale 2026-12-22 («necesitamos CTA que venda»). The pages that get the Google clicks (exercises, activities, topics,
 * levels) carried eleven places with offers, none on the first screen and nearly all of them about the whole
 * catalog. A teacher who searched «ejercicios de verbos reflexivos» is sold one thing here: the finished class of
 * THAT topic, with its cover, beside the title, and one button that opens it.
 *
 * The page is the same HTML for every visitor, so the three states are CSS (app/marketing/marketing.css):
 * - never had the trial: «Abrir esta clase gratis» goes to /prueba with the class as returnTo (`trial-cta`);
 * - trial over: the 24-hour pass takes the button (`trial-ended-only`);
 * - PRO or trial running (no `body.has-free-bar`): the button opens the class itself (`class-cta-open`).
 * A teacher's students never see it (html.sc-student). Placement names: <placement>_trial, _cover, _pass, _open.
 */
export default function ClassOffer({ lesson, placement = "hero_class" }: { lesson: OfferLesson; placement?: string }) {
  const classPath = lesson.free ? lesson.href : lesson.lessonPath ?? lesson.href;
  const pass = usd(DAY_PASS_CENTS, "es");
  return (
    <aside className="class-offer class-cta" aria-label="Clase completa de este tema" data-placement={placement} data-class-offer={lesson.id}>
      <CtaLink className="class-offer-cover" href={classPath} placement={`${placement}_cover`} ctaType="view_lesson">
        <Image src={lesson.image} alt={`Portada de la clase de español «${lesson.title}» (${lesson.level})`} width={640} height={400} sizes="(max-width: 1039px) 112px, 276px" />
      </CtaLink>
      <div className="class-offer-body">
        <p className="class-offer-kicker">Clase lista para dar · {lesson.level}</p>
        <p className="class-offer-title">{lesson.title}</p>
        <p className="class-offer-lead">{classOfferLead(lesson.category)}</p>
      </div>
      <div className="class-offer-actions">
        {lesson.free ? <>
          <CtaLink className="class-offer-go class-offer-free" href={classPath} placement={`${placement}_open`} ctaType="view_lesson">Abrir la clase gratis →</CtaLink>
          <p className="class-offer-note">Con la cuenta gratis, sin tarjeta, se abre entera.</p>
          <TrialLink className="class-offer-alt trial-cta" href="/prueba" placement={`${placement}_trial`}>{`¿Quieres las ${SITE_CLASS_COUNT} clases? Pruébalas ${TRIAL_DAYS} días gratis`}</TrialLink>
        </> : <>
          <TrialLink className="class-offer-go trial-cta" href={classTrialHref(lesson.lessonPath)} placement={`${placement}_trial`}>Abrir esta clase gratis →</TrialLink>
          <p className="class-offer-note trial-cta">{TRIAL_DAYS} días gratis con las {SITE_CLASS_COUNT} clases. Sin tarjeta: solo tu email.</p>
          <CtaLink className="class-offer-alt trial-cta" href="/pase" placement={`${placement}_pass`} ctaType="day_pass">o ábrela ya con el pase de {DAY_PASS_HOURS} h · {pass}</CtaLink>
          <CtaLink className="class-offer-go trial-ended-only" href="/pase" placement={`${placement}_pass`} ctaType="day_pass">Abrir esta clase por {pass} →</CtaLink>
          <p className="class-offer-note trial-ended-only">Pase de {DAY_PASS_HOURS} horas con las {SITE_CLASS_COUNT} clases. Pago único, sin suscripción.</p>
          <CtaLink className="class-offer-go class-cta-open" href={classPath} placement={`${placement}_open`} ctaType="view_lesson">Abrir la clase →</CtaLink>
        </>}
      </div>
    </aside>
  );
}

/** A page hero with the class of its topic beside it (under it on a phone). Without a class, the hero alone. */
export function HeroWithClass({ lesson, placement, children }: { lesson?: OfferLesson; placement?: string; children: ReactNode }) {
  if (!lesson) return <>{children}</>;
  return <div className="hero-with-class">{children}<ClassOffer lesson={lesson} placement={placement} /></div>;
}
