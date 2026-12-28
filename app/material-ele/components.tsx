import { ANNUAL_CENTS, DAY_PASS_CENTS, DAY_PASS_HOURS, MONTHLY_CENTS, annualCentsAt, usd } from "../site-facts";
import type { Metadata } from "next";
import Image from "next/image";
import { preload } from "react-dom";
import Link from "next/link";
import { isPrunedNoindexPath } from "../seo-prune";
import { catalogLessons } from "../conversation-families/catalog";
import { lessonCards, type LessonCardData } from "../growth/lessons";
import { canonicalUrl, languageAlternates } from "../seo";
import { fichasPreviewImage, materialElePreviewImage } from "../social-preview";
import { JsonLd } from "../growth/components";
import { elePreviewLesson, formatDateEs, pageImage } from "./media";
import ExerciseCheck from "./ExerciseCheck";
export { elePreviewLesson, formatDateEs, pageImage } from "./media";
import { videoObjectSchema, type PageDates } from "../growth/schema";
import { MATERIAL_ELE_PATH, eleLevels, eleTopics, elePageBySlug, type EleActivity, type EleExercise, type EleQuestionSet } from "./data";
import { actividadPathByName } from "./actividades";
import { promoWeekActive } from "../promo-config";
import { demandForPath, demandLessons, type Demand } from "../marketing/demand";
import { classTrialHref } from "../marketing/ClassOffer";
import TrialLink, { CtaLink } from "../prueba/TrialLink";
import { TRIAL_DAYS } from "../prueba/trial";
import styles from "../growth/growth.module.css";
import grammar from "../growth/grammar.module.css";
import ele from "./material-ele.module.css";

export const PRICING_PATH = "/pricing";
export const PRICE_LABEL = `${usd(MONTHLY_CENTS, "es")} al mes`;
/** Promo week (app/promo-config.ts): while it runs, every buy button of the SEO pages offers the US$0,99 first 10 days. */
export const PROMO_LABEL = "Probar PRO · US$0,99 los primeros 10 días";
export const PROMO_NOTE = `Luego ${PRICE_LABEL} · Cancelas cuando quieras`;
/** The free grammar class the home page opens: whole with a free account, no card. */
export const FREE_CLASS_PATH = "/gramatica/indefinido-e-imperfecto";

/** Page metadata; `image` is the page's own featured class picture (the cover of its first class), so every page shares a different picture and Google can show it next to the result. */
export function eleMetadata(path: string, title: string, description: string, image?: string): Metadata {
  // Without a class cover: the premium Material ELE card, or the fichas card on worksheet pages (never the PDF render).
  const fallback = /\/fichas?(-gratis|-para-profes)?(\/|$)/.test(path) ? fichasPreviewImage : materialElePreviewImage;
  const ogImage = image ? { url: canonicalUrl(image), alt: title } : fallback;
  return {
    title,
    description,
    alternates: { canonical: canonicalUrl(path), ...(languageAlternates(path) ? { languages: languageAlternates(path) } : {}) },
    robots: { index: !isPrunedNoindexPath(path), follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: { title, description, url: canonicalUrl(path), type: "website", locale: "es_ES", images: [ogImage] },
    twitter: { card: "summary_large_image", title, description, images: [image ? canonicalUrl(image) : fallback.url] },
  };
}

/** Visible publication line: the same dates the WebPage schema and the sitemap carry. */
export function ElePageDates({ dates, byline = false }: { dates: PageDates; byline?: boolean }) {
  return (
    <p className={ele.dates}>
      {byline ? <span>Por <Link href="/equipo" rel="author">Ale</Link>, profesor de ELE</span> : <span>SpanishCue</span>}
      {" · "}Publicado el <time dateTime={dates.datePublished}>{formatDateEs(dates.datePublished)}</time>
      {dates.dateModified !== dates.datePublished ? <>{" · "}Actualizado el <time dateTime={dates.dateModified}>{formatDateEs(dates.dateModified)}</time></> : null}
    </p>
  );
}

/** A short real recording of one class of the page, visible and described for search engines as a VideoObject. */
export function ElePreviewVideo({ lesson, pathname }: { lesson: NonNullable<ReturnType<typeof elePreviewLesson>>; pathname: string }) {
  const name = `Así se ve la clase «${lesson.title}»`;
  const description = `${lesson.subtitle} Grabación de la clase interactiva de SpanishCue (${lesson.level}), tal como la ve el alumno en pantalla.`;
  // The poster is usually the page's LCP: let the browser fetch it from the <head> with high priority.
  preload(lesson.image, { as: "image", fetchPriority: "high" });
  return (
    <figure className={`${ele.preview} class-cta`}>
      <JsonLd data={videoObjectSchema({ name, description, thumbnail: lesson.image, contentPath: lesson.video, uploadDate: lesson.addedAt, pathname })} />
      <video src={lesson.video} poster={lesson.image} controls muted playsInline preload="none" width={720} height={450} aria-label={name} />
      <figcaption>
        <strong>{name}</strong> · {lesson.level} · {lesson.free ? "GRATIS" : "PRO"}. <Link href={lesson.href}>{lesson.free ? "Abrir la clase" : "Ver qué incluye"}</Link>
        {/* «CTA que venda» (2026-12-22): the recording is the moment a teacher wants the class, so the way in is right under it. */}
        {lesson.free ? null : <TrialLink className={`${ele.previewGo} trial-cta`} href={classTrialHref(lesson.lessonPath)} placement="preview_video_trial">Abrir esta clase gratis →</TrialLink>}
        {lesson.free ? null : <CtaLink className={`${ele.previewGo} trial-ended-only`} href="/pase" placement="preview_video_pass" ctaType="day_pass">{`Abrir esta clase con el pase de ${DAY_PASS_HOURS} h · ${usd(DAY_PASS_CENTS, "es")} →`}</CtaLink>}
        {lesson.free || !lesson.lessonPath ? null : <CtaLink className={`${ele.previewGo} class-cta-open`} href={lesson.lessonPath} placement="preview_video_open" ctaType="view_lesson">Abrir la clase →</CtaLink>}
      </figcaption>
    </figure>
  );
}

const topLinks = [
  { href: MATERIAL_ELE_PATH, label: "Material ELE" },
  { href: `${MATERIAL_ELE_PATH}/preguntas-de-conversacion`, label: "Conversación" },
  { href: `${MATERIAL_ELE_PATH}/juegos-para-clase-de-espanol`, label: "Juegos" },
  { href: `${MATERIAL_ELE_PATH}/indice`, label: "Índice" },
  { href: "/", label: "Biblioteca" },
  { href: "/para-profesores", label: "Para profesores" },
];

/** `promo={false}` keeps the bar free of offers: the social twin of the free worksheets uses it. */
export function EleTopbar({ current, promo = true }: { current?: string; promo?: boolean }) {
  return (
    <>
    {promo && promoWeekActive() ? (
      <p className={ele.promoRibbon}>
        <span><b>Oferta para profes nuevos:</b> todas las clases de SpanishCue PRO, 10 días por US$0,99.</span>
        <Link href={PRICING_PATH}>Probar ahora →</Link>
      </p>
    ) : null}
    <header className={styles.topbar}>
      <Link className={styles.brand} href="/" aria-label="Inicio de SpanishCue">SPANISHCUE</Link>
      <nav className={styles.topnav} aria-label="Material ELE">
        {topLinks.map((link) => (
          <Link href={link.href} key={link.href} aria-current={link.href === current ? "page" : undefined}>{link.label}</Link>
        ))}
        <Link className={ele.navCta} href={PRICING_PATH}>{promoWeekActive() ? "Probar PRO US$0,99" : "Suscribirse"}</Link>
      </nav>
    </header>
    </>
  );
}

const categoryLabel = new Map(catalogLessons.map((lesson) => [lesson.id, lesson.category]));

/** Catalog cards with Spanish labels: free lessons first, unknown ids dropped. */
export function eleLessonCards(ids: readonly number[]): LessonCardData[] {
  return lessonCards(ids, "es").map((card) => ({ ...card, category: categoryLabel.get(card.id) ?? card.category }));
}

/** `compact` drops the card blurb: pages whose own copy already describes each class for this level use it, so the shared multi-level blurbs do not repeat across every level page. */
export function EleLessonGrid({ lessons, compact = false }: { lessons: LessonCardData[]; compact?: boolean }) {
  if (!lessons.length) return null;
  const proCount = lessons.filter((lesson) => !lesson.free).length;
  return (
    <>
    <div className={styles.lessonGrid}>
      {lessons.map((lesson) => (
        <Link className={styles.lessonCard} href={lesson.href} key={lesson.id}>
          <Image src={lesson.image} alt={`Portada de la clase interactiva de español «${lesson.title}», ${lesson.category.toLowerCase()} de nivel ${lesson.level}`} width={720} height={450} loading="lazy" sizes="(max-width: 640px) 92vw, (max-width: 1000px) 45vw, 25vw" />
          <div className={styles.lessonBody}>
            <div className={styles.lessonMeta}>
              <span className={lesson.free ? styles.badgeFree : styles.badgePro}>{lesson.free ? "GRATIS" : "PRO"}</span>
              <span>{lesson.level} · {lesson.category} · {lesson.duration}</span>
            </div>
            <h3>{lesson.title}</h3>
            {compact ? null : <p>{lesson.subtitle}</p>}
          </div>
        </Link>
      ))}
    </div>
    {proCount && promoWeekActive() ? (
      <p className={ele.gridPromo}>
        <span>{proCount === 1 ? "La clase PRO se abre" : `Las ${proCount} clases PRO se abren`} con la suscripción, junto con el resto de la biblioteca.</span>
        <Link className={ele.buyButton} href={PRICING_PATH}>{PROMO_LABEL} →</Link>
        <small>{PROMO_NOTE}</small>
      </p>
    ) : null}
    </>
  );
}

export function EleActivities({ activities }: { activities: EleActivity[] }) {
  return (
    <div className={grammar.activityGrid}>
      {activities.map((activity) => (
        <article className={grammar.activity} key={activity.name}>
          <div className={grammar.activityHeader}><div><h3>{activity.name}</h3><small>{activity.minutes} minutos · {activity.goal}</small></div></div>
          <div className={grammar.activityBody}>
            <ol>{activity.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            <div>
              {activity.prompts.map((prompt) => <p className={grammar.prompt} key={prompt}>{prompt}</p>)}
              <p className={grammar.model}><strong>Respuesta modelo: </strong>{activity.model}</p>
              <p className={grammar.feedback}><strong>Corrección: </strong>{activity.correction}</p>
            </div>
          </div>
          <p className={grammar.teacherTip}><strong>Online o en grupo: </strong>{activity.online}</p>
          {actividadPathByName.has(activity.name) ? <p><Link href={actividadPathByName.get(activity.name)!}>Ficha de esta actividad para imprimir →</Link></p> : null}
        </article>
      ))}
    </div>
  );
}

/** `topic` names the exercise in the message a teacher sends to a student («Verbos reflexivos»). */
export function EleExerciseBlock({ exercise, topic }: { exercise: EleExercise; topic?: string }) {
  return (
    <div className={ele.exercise}>
      <p>{exercise.instructions}</p>
      {exercise.items.some((item) => item.q.includes("___")) ? <p>Escribe tu respuesta en cada hueco y pulsa «Comprobar respuestas»: la página te dice cuáles están bien y te muestra la solución explicada de las demás.</p> : null}
      <ExerciseCheck items={exercise.items} topic={topic} />
    </div>
  );
}

export function EleQuestions({ sets }: { sets: EleQuestionSet[] }) {
  return (
    <div className={ele.questionGrid}>
      {sets.map((set) => (
        <article className={styles.panel} key={set.level} id={`preguntas-${set.level.toLowerCase()}`}>
          <h3>Preguntas de conversación {set.level}</h3>
          <ol>{set.items.map((item) => <li key={item}>{item}</li>)}</ol>
        </article>
      ))}
    </div>
  );
}

export function EleLevelNav({ current }: { current?: string }) {
  return (
    <nav className={grammar.levelNav} aria-label="Material ELE por nivel">
      {eleLevels.map((level) => (
        <Link key={level.slug} href={level.path} aria-current={current === level.slug ? "page" : undefined}><b>{level.code}</b><span>Material ELE</span></Link>
      ))}
    </nav>
  );
}

export function EleTopicCards({ slugs }: { slugs?: string[] }) {
  const pages = slugs ? slugs.map((slug) => elePageBySlug.get(slug)).filter((page) => page !== undefined) : eleTopics;
  return (
    <div className={styles.cardGrid}>
      {pages.map((page) => (
        <Link className={styles.levelCard} key={page.path} href={page.path}>
          <em>{page.kicker}</em>
          <b>{page.h1}</b>
          <span>{page.activities.length} actividades listas{page.exercise ? " · ejercicio con soluciones" : ""}{page.questions ? " · 60 preguntas" : ""}</span>
        </Link>
      ))}
    </div>
  );
}

const LIVE_CLASS_STEPS = ["Entender", "Explorar", "Practicar", "Escuchar", "Conversar", "Escribir", "Cerrar"];

/** The page's first grammar class, shown above the activities as the ready-to-teach option. */
export function featuredGrammarLesson(ids: readonly number[]): LessonCardData | undefined {
  const id = ids.find((lessonId) => categoryLabel.get(lessonId) === "Gramática");
  return id === undefined ? undefined : eleLessonCards([id])[0];
}

/**
 * 2026-12-15 («vender lo que más se busca»): on listening, conversation and seasonal pages the featured class is one
 * of THAT kind (from the page's own classes when it has one, else the newest of the kind); grammar pages keep the
 * page's first grammar class.
 */
export function featuredLessonFor(ids: readonly number[], path: string): LessonCardData | undefined {
  const demand = demandForPath(path);
  if (!demand) return featuredGrammarLesson(ids);
  const own = ids.find((id) => categoryLabel.get(id) !== "Gramática");
  const pool = own === undefined ? demandLessons(demand).map((lesson) => lesson.id) : [own];
  return eleLessonCards(pool).find((card) => !card.free) ?? eleLessonCards(pool)[0];
}

/** 3D worlds are an extra, never the first thing a landing page sells (owner, 2026-12-21: teachers open grammar and listening). */
const worldIds = new Set(catalogLessons.filter((lesson) => lesson.conversationMode === "play" || /(^|[^A-Za-z0-9])3D([^A-Za-z0-9]|$)/.test(lesson.tag ?? "")).map((lesson) => lesson.id));
const oneLevel = (card: LessonCardData) => !/[–-]/.test(card.level);

/**
 * «CTA que venda» (2026-12-22): the class a landing page shows beside its title (app/marketing/ClassOffer.tsx). It is
 * what the teacher searched for: a listening class on a listening page, a conversation class on a conversation page,
 * a grammar class everywhere else; of the page's own classes, a PRO one (its button starts the free trial inside that
 * class), a classic one before a 3D world, and one made for a single level before one that covers them all. A page
 * without such a class falls back to its featured class, and only a page without PRO classes shows a free one.
 */
export function heroClassFor(ids: readonly number[], path: string): LessonCardData | undefined {
  const cards = eleLessonCards(ids);
  const featured = featuredLessonFor(ids, path);
  const pro = cards.filter((card) => !card.free);
  const classic = pro.filter((card) => !worldIds.has(card.id));
  const demand = demandForPath(path);
  const kind = demand === "escucha" ? "Escucha" : demand === "conversacion" ? "Conversación" : demand ? undefined : "Gramática";
  const ofKind = classic.filter((card) => card.category === kind);
  return ofKind.find(oneLevel) ?? ofKind[0] ?? classic[0] ?? (featured && !featured.free ? featured : undefined) ?? pro[0] ?? featured ?? cards[0];
}

const CONVERSATION_CLASS_STEPS = ["Situación", "Elegir qué decir", "Escuchar", "Conversar", "Cerrar"];

export function EleFeaturedLesson({ lesson }: { lesson: LessonCardData }) {
  const grammarClass = categoryLabel.get(lesson.id) === "Gramática";
  return (
    <section className={`${ele.featured} class-cta`} aria-label="Clase completa lista para dar">
      <Link href={lesson.href}>
        <Image src={lesson.image} alt={`Pantalla de la clase de español «${lesson.title}» (${lesson.level}) lista para compartir en videollamada`} width={720} height={450} sizes="(max-width: 760px) 92vw, 45vw" />
      </Link>
      <div>
        <span className={ele.featuredKicker}>Clase completa lista para dar · {lesson.level} · {lesson.free ? "GRATIS" : "PRO"}</span>
        <h2>{lesson.title}</h2>
        <p>{lesson.subtitle}</p>
        <p>{grammarClass ? "La compartes en pantalla y la das tal cual: teoría primero, práctica con respuestas ocultas, audio, conversación y escritura." : "La compartes en pantalla y la das tal cual: cada escena trae una situación, una escucha con voces de distintos países y preguntas abiertas para que el alumno hable."}</p>
        <ol className={ele.steps}>{(grammarClass ? LIVE_CLASS_STEPS : CONVERSATION_CLASS_STEPS).map((step, index) => <li key={step}>{String(index + 1).padStart(2, "0")} {step}</li>)}</ol>
        <div className={styles.heroActions}>
          {lesson.free ? (
            <Link className={styles.primaryButton} href={lesson.href}>Abrir la clase gratis</Link>
          ) : (
            promoWeekActive() ? <>
              <Link className={ele.buyButton} href={PRICING_PATH}>{`${PROMO_LABEL} →`}</Link>
              <Link className={styles.secondaryButton} href={lesson.href}>Ver qué incluye</Link>
            </> : <>
              {/* «CTA que venda» (2026-12-22): the button opens THIS class with the free trial (the email is the only
                  step); once the trial is over the US$1 pass takes its place, and with PRO or a running trial the
                  class just opens (`class-cta`, app/marketing/marketing.css). */}
              <TrialLink className={`${ele.buyButton} trial-cta`} href={classTrialHref(lesson.lessonPath)} placement="featured_class_trial">Abrir esta clase gratis →</TrialLink>
              <CtaLink className={`${ele.buyButton} trial-ended-only`} href="/pase" placement="featured_class_pass" ctaType="day_pass">{`Abrir con el pase de ${DAY_PASS_HOURS} h · ${usd(DAY_PASS_CENTS, "es")} →`}</CtaLink>
              {lesson.lessonPath ? <CtaLink className={`${ele.buyButton} class-cta-open`} href={lesson.lessonPath} placement="featured_class_open" ctaType="view_lesson">Abrir la clase →</CtaLink> : null}
              <Link className={styles.secondaryButton} href={lesson.href}>Ver qué incluye</Link>
              <CtaLink className={styles.secondaryButton} href={PRICING_PATH} placement="featured_class_plans" ctaType="buy">{`Suscribirme · ${PRICE_LABEL}`}</CtaLink>
            </>
          )}
        </div>
        {!lesson.free && promoWeekActive() ? <p className={ele.promoNote}>{PROMO_NOTE}</p> : null}
        {!lesson.free && !promoWeekActive() ? <p className={`${ele.promoNote} trial-cta`}>{TRIAL_DAYS} días gratis con esta clase y todas las demás. Sin tarjeta: solo pide tu email y no se renueva.</p> : null}
      </div>
    </section>
  );
}

const BUY_BAND_LEAD: Record<Demand, string> = {
  escucha: "Comprensión auditiva con audio grabado en cada nivel, mundos 3D con una escucha en cada escena, conversación y gramática de A1 a C2.",
  conversacion: "Conversación para toda la clase: preguntas por nivel, roleplays, debates y mundos 3D, además de escucha y gramática de A1 a C2.",
  fiestas: "Navidad y Nochevieja en 3D, conversación para todo el año, comprensión auditiva y gramática de A1 a C2.",
};

/**
 * `path` (2026-12-15) leads the band with what the visitor searched for; without it the band stays as before.
 * «CTA que venda» (2026-12-22): the band asked a cold visitor for the annual plan and offered «una clase gratis» when
 * the free trial already opens every class with an email. Its main button is now the trial (inside the class of the
 * page where `trialReturnTo` is given); the annual plan stays next to it and becomes the main button again while a
 * trial runs and after it ends (`bandPay`), and the one-click annual checkout is right below (EndProOffer).
 */
export function EleBuyBand({ path, trialReturnTo }: { path?: string; trialReturnTo?: string | null } = {}) {
  const promo = promoWeekActive();
  const demand = path ? demandForPath(path) : undefined;
  return (
    <section className={`${styles.ctaBand} class-cta`} aria-label="Suscribirse a SpanishCue PRO">
      <h2>{promo ? "Todas las clases, todos los niveles: tus primeros 10 días por US$0,99." : `Todas las clases, todos los niveles, ${PRICE_LABEL}.`}</h2>
      <p>{demand ? BUY_BAND_LEAD[demand] : "Gramática de A1 a C2, mundos 3D de conversación, comprensión auditiva y seguimiento de cada alumno."} {promo ? `${PROMO_NOTE}.` : <><span className="trial-cta">{`Pruébalas ${TRIAL_DAYS} días gratis, sin tarjeta: solo pide tu email. `}</span>Te suscribes cuando quieras y puedes cancelar cuando quieras.</>}</p>
      <div className={styles.heroActions}>
        {promo ? (
          <Link className={ele.buyButton} href={PRICING_PATH}>{`${PROMO_LABEL} →`}</Link>
        ) : (
          <>
            <TrialLink className={`${ele.buyButton} trial-cta`} href={classTrialHref(trialReturnTo)} placement="buy_band_trial">{`Probar todas las clases ${TRIAL_DAYS} días gratis →`}</TrialLink>
            {/* Fórmula 60 d paso 9: the annual plan is the featured plan; monthly stays one click away. */}
            <CtaLink className={`${styles.secondaryButton} ${ele.bandPay}`} href={`${PRICING_PATH}#anual`} placement="buy_band_annual" ctaType="buy">{`Plan anual · ${usd(annualCentsAt(), "es")} (${usd(Math.round(annualCentsAt() / 12), "es")}/mes)`}</CtaLink>
            <CtaLink className={styles.secondaryButton} href={PRICING_PATH} placement="buy_band_monthly" ctaType="buy">{`Mensual · ${PRICE_LABEL}`}</CtaLink>
          </>
        )}
        {promo ? <Link className={styles.secondaryButton} href={FREE_CLASS_PATH}>Probar una clase gratis</Link> : null}
      </div>
    </section>
  );
}
