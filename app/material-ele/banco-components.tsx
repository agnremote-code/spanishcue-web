import InlineProOffer from "../marketing/InlineProOffer";
import { HeroWithClass } from "../marketing/ClassOffer";
import { ListoParaClase, Respuesta } from "./ListoParaClase";
import type { Extractable } from "./listo-para-clase";
import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../growth/components";
import { faqPageSchema, learningResourceSchema, webPageSchema } from "../growth/schema";
import { EleBuyBand, EleFeaturedLesson, EleLessonGrid, ElePageDates, EleTopbar, eleLessonCards, featuredLessonFor, heroClassFor } from "./components";
import { pageDates } from "./indice";
import { ACTIVIDADES_PATH, MATERIAL_ELE_PATH } from "./actividades";
import type { ElePage } from "./data";
import PrintButton from "./PrintButton";
import { ElePopularLinks } from "./PopularLinks";
import ShareSnippet from "./ShareSnippet";
import styles from "../growth/growth.module.css";
import print from "./print.module.css";
import type { ReactNode } from "react";

/** Shared frame of every activity-bank page: metadata, breadcrumbs, print line, hero, parent guide and classes. */
export function BancoFrame({ path, title, description, h1, level, kicker, parent, faq, children, about, extract, resource, offerAfter = false }: {
  path: string; title: string; description: string; h1: string; level: string; kicker: string; parent: ElePage; faq: { question: string; answer: string }[]; children: ReactNode; about: string[];
  /** Phase 2 (citability): literal answer under the H1 and the «Listo para clase» block. */
  extract?: Extractable;
  /** LearningResource markup (schema audit 2026-12-03): what kind of free resource the page is. */
  resource?: { type: string; interactivity: "active" | "expositive" | "mixed"; teaches: string[] };
  /** Exercise pages: the exercise comes first and the general offer after it, so nothing but the class card is sold before the page is useful. */
  offerAfter?: boolean;
}) {
  const lessons = eleLessonCards(parent.lessonIds);
  const featured = featuredLessonFor(parent.lessonIds, path);
  const freeLesson = lessons.find((lesson) => lesson.free);
  const heroClass = heroClassFor(parent.lessonIds, path);
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: path, name: title, description, about, inLanguage: "es", dates: pageDates(path), ...(/^[ABC][12]$/.test(level) ? { educationalLevel: level } : {}) })} />
          {resource ? <JsonLd data={learningResourceSchema({ pathname: path, name: title, description, learningResourceType: resource.type, interactivityType: resource.interactivity, teaches: resource.teaches, ...(/^[ABC][12]$/.test(level) ? { educationalLevel: level } : {}) })} /> : null}
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Banco de actividades", href: ACTIVIDADES_PATH }, { name: h1, href: path }]} />
          <p className={print.printOnly}>
            <strong>Ficha de SpanishCue · {kicker}</strong><br />
            Más material: spanishcue.com{path}
          </p>
          <HeroWithClass lesson={heroClass}>
          <section className={styles.hero}>
            <p className={styles.eyebrow}>{kicker} · {level}</p>
            <h1 className={styles.title}>{h1}</h1>
            {extract ? <Respuesta text={extract.answer} /> : null}
            <ElePageDates dates={pageDates(path)} />
            <p className={styles.lead}>{description}</p>
            <div className={`${styles.heroActions} ${print.noPrint}`}>
              <PrintButton />
              <Link className={styles.secondaryButton} href={parent.path}>Guía completa: {parent.label}</Link>
              {freeLesson ? <Link className={styles.secondaryButton} href={freeLesson.href}>Clase gratis: {freeLesson.title}</Link> : null}
            </div>
          </section>
          </HeroWithClass>
          {offerAfter ? children : null}
          <InlineProOffer path={path} trialReturnTo={heroClass?.lessonPath} />
          {offerAfter ? null : children}
          {featured ? <div className={print.noPrint}><EleFeaturedLesson lesson={featured} /></div> : null}
          {lessons.length ? (
            <Section title="Clases interactivas del mismo tema" intro="Para dar el tema entero en pantalla: teoría visual, práctica con corrección y conversación.">
              <div className={print.noPrint}><EleLessonGrid lessons={lessons} /></div>
            </Section>
          ) : null}
          <div className={print.noPrint}><ElePopularLinks current={path} /></div>
          {extract ? <ListoParaClase lines={extract.listo} path={path} /> : null}
          <div className={print.noPrint}><Section title="Compartir"><ShareSnippet path={path} title={h1} description={description} /></Section></div>
          <Section title="Preguntas frecuentes"><Faq items={faq} /></Section>
          <div className={print.noPrint}><EleBuyBand path={path} trialReturnTo={heroClass?.lessonPath} /></div>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
