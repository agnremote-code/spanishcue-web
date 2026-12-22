import Image from "next/image";
import Link from "next/link";
import { freeFichaAnchor, sampleFichaAnchor } from "../../material-ele/anchors";
import { notFound } from "next/navigation";
import { localLessonPath } from "../../access-policy";
import { Breadcrumbs, GrowthFooter, JsonLd, Section } from "../../growth/components";
import { breadcrumbSchema } from "../../growth/schema";
import { EleTopbar, eleMetadata } from "../../material-ele/components";
import { fichaContent } from "../../material-ele/ficha-content";
import { fichasForLessons } from "../../material-ele/fichas";
import { fichaGratisById } from "../../material-ele/fichas-gratis";
import { Respuesta } from "../../material-ele/ListoParaClase";
import { recursoPathForLesson } from "../../resource-seo";
import { packIdForLesson, packLevelFromId, packPath, packPriceLabel } from "../../lesson-packs";
import { monthlyLabel, passLabel, previewAnswer, previewCourseSchema, previewDescription, previewExamples, previewLesson, previewLessons, previewLevel } from "../data";
import TrialLink, { CtaLink } from "../../prueba/TrialLink";
import { previewVideo } from "../../conversation-preview-videos";
import { TRIAL_DAYS } from "../../prueba/trial";
import styles from "../../growth/growth.module.css";

type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() { return previewLessons.map((lesson) => ({ id: String(lesson.id) })); }

const lessonFor = async (params: Props["params"]) => previewLesson(Number((await params).id));

export async function generateMetadata({ params }: Props) {
  const lesson = await lessonFor(params);
  const path = lesson ? localLessonPath(lesson) : null;
  return lesson && path ? eleMetadata(path, `${lesson.title}: clase de español ${previewLevel(lesson)} | SpanishCue`, previewDescription(lesson), lesson.image) : {};
}

/** Public block of a PRO class, rendered by the Worker under the class URL (see ../data.ts). */
export default async function VistaPreviaPage({ params }: Props) {
  const lesson = await lessonFor(params);
  const path = lesson ? localLessonPath(lesson) : null;
  if (!lesson || !path) notFound();
  const ficha = fichasForLessons([lesson.id], 1)[0];
  const free = fichaGratisById.get(lesson.id);
  const sample = ficha ? await fichaContent(lesson.id, true) : undefined;
  const examples = previewExamples(lesson, sample);
  const level = previewLevel(lesson);
  const returnTo = `/acceso?returnTo=${encodeURIComponent(path)}`;
  // «El pack de su nivel» (Ale, 2026-12-03): a PRO grammar class also opens with its level pack.
  const packLevel = packLevelFromId(packIdForLesson(lesson.id));
  const crumbs = [{ name: "SpanishCue", href: "/" }, { name: "Clases", href: "/recursos" }, { name: lesson.title, href: path }];
  const trialHref = `/prueba?returnTo=${encodeURIComponent(path)}`;
  const video = previewVideo(lesson.id);
  const onScreen = `La clase «${lesson.title}» (${level}) en pantalla`;
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={previewCourseSchema(lesson, path)} />
          <JsonLd data={breadcrumbSchema(crumbs)} />
          <EleTopbar />
          <Breadcrumbs items={crumbs} />
          <div data-vista-publica>
            {/* «CTA que venda» (Ale, 2026-12-22): this is the page where a teacher decides, and the only buttons were under
                the description. The way in (free trial inside THIS class, pass second) and the class on screen (its
                recording or its cover) are now on the first screen; the wall below keeps every option. */}
            <div className="class-wall-hero">
              <section className={styles.hero}>
                <p className={styles.eyebrow}>{lesson.category} · {level} · {lesson.duration}</p>
                <h1 className={styles.title}>{lesson.title}</h1>
                <Respuesta text={previewAnswer(lesson)} />
                <div className={styles.heroActions}>
                  <TrialLink className="class-wall-go trial-cta" href={trialHref} placement="preview_hero_trial">Abrir la clase entera gratis →</TrialLink>
                  <CtaLink className={`${styles.secondaryButton} trial-cta`} href="/pase" placement="preview_hero_pass" ctaType="day_pass">Abrirla ya con el pase de 24 h ({passLabel})</CtaLink>
                  <CtaLink className="class-wall-go trial-ended-only" href="/pase" placement="preview_hero_pass" ctaType="day_pass">Abrir la clase con el pase de 24 h ({passLabel}) →</CtaLink>
                </div>
                <p className="class-wall-note trial-cta">{TRIAL_DAYS} días gratis con esta clase y todas las demás. Sin tarjeta: solo pide tu email, no se renueva y no se cobra nada.</p>
              </section>
              <figure className="class-wall-media">
                {video
                  ? <video src={video} poster={lesson.image} controls muted playsInline preload="none" width={720} height={450} aria-label={onScreen} />
                  : <Image src={lesson.image} alt={onScreen} width={720} height={450} sizes="(max-width: 1039px) 92vw, 400px" priority />}
                <figcaption>{video ? "Grabación de la clase, tal como se ve en pantalla." : "Así se ve la clase en pantalla."}</figcaption>
              </figure>
            </div>
            <Section id="clase" title="La clase">
              <dl>
                <dt><strong>Enunciado</strong></dt><dd>{lesson.subtitle}</dd>
                <dt><strong>Objetivo</strong></dt><dd><ul>{lesson.goals.filter(Boolean).slice(0, 4).map((goal) => <li key={goal}>{goal}</li>)}</ul></dd>
                <dt><strong>Nivel</strong></dt><dd>{level} (MCER)</dd>
                <dt><strong>Duración</strong></dt><dd>{lesson.duration}</dd>
              </dl>
            </Section>
            {examples.items.length ? (
              <Section id="ejemplos" title={examples.solved ? "Dos ejemplos resueltos" : "Dos ejemplos de la clase"} intro={examples.solved ? "Dos ejercicios de la clase con su solución." : "Dos de las tareas de conversación de la clase."}>
                <ol>
                  {examples.items.map((item) => (
                    <li key={item.prompt}>
                      <p>{item.prompt}</p>
                      {item.answer ? <p><strong>Solución: {item.answer}</strong>{item.why ? ` ${item.why}` : ""}</p> : null}
                    </li>
                  ))}
                </ol>
              </Section>
            ) : null}
          </div>
          <section className={styles.section} id="muro" data-muro>
            <h2>El resto de la clase es PRO</h2>
            {/* «7 días gratis sin tarjeta» (owner, 2026-12-22; app/prueba/trial.ts). This page is the same HTML for every
                visitor, so the trial is offered with `trial-cta` (hidden once the browser has or had a trial) and the
                ended note and the pass as first button show with html.sc-trial-ended (app/marketing/marketing.css). */}
            <p className={`${styles.sectionIntro} trial-cta`}><strong>Puedes abrirla entera gratis:</strong> la prueba de {TRIAL_DAYS} días abre esta clase y todas las demás, sin tarjeta. Solo pide tu email, no se renueva y no se cobra nada.</p>
            <p className={`${styles.sectionIntro} trial-ended-note`}>Tu prueba gratis de {TRIAL_DAYS} días ya terminó.</p>
            <p className={styles.sectionIntro}>La clase completa, con toda la teoría, la práctica con corrección, el audio y la conversación, se abre con una cuenta PRO ({monthlyLabel}) o con el pase de 24 horas ({passLabel}).</p>
            <div className={styles.heroActions}>
              <TrialLink className={`${styles.primaryButton} trial-cta`} href={trialHref} placement="preview_wall_trial">Probar {TRIAL_DAYS} días gratis, sin tarjeta</TrialLink>
              <Link className={`${styles.secondaryButton} trial-cta`} href="/pase">Abrir con el pase de 24 h ({passLabel})</Link>
              <Link className={`${styles.primaryButton} trial-ended-only`} href="/pase">Abrir con el pase de 24 h ({passLabel})</Link>
              {packLevel ? <Link className={styles.secondaryButton} href={packPath(packLevel)} data-pack-offer={packLevel}>{`Pack de gramática ${packLevel}: todas las clases del nivel (${packPriceLabel()})`}</Link> : null}
              <Link className={styles.secondaryButton} href="/pricing">Ver planes</Link>
              <Link className={styles.secondaryButton} href={returnTo}>Ya tengo cuenta</Link>
            </div>
          </section>
          <Section title="Material gratis de esta clase">
            <ul>
              {free ? <li><Link href={free.freePath}>{freeFichaAnchor(lesson.id, free.name, free.level)}</Link></li> : ficha ? <li><Link href={ficha.path}>{sampleFichaAnchor(lesson.id, ficha.name, ficha.level)}</Link></li> : null}
              <li><Link href={recursoPathForLesson(lesson)}>Ficha del recurso: qué incluye y cómo usarla</Link></li>
            </ul>
          </Section>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
