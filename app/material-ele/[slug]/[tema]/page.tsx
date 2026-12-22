import InlineProOffer from "../../../marketing/InlineProOffer";
import { HeroWithClass } from "../../../marketing/ClassOffer";
import { demandForPath } from "../../../marketing/demand";
import Link from "next/link";
import { EleNewsletterInline } from "../../PopularLinks";
import { ListoParaClase, NivelesTabla, Respuesta } from "../../ListoParaClase";
import { temaExtractable } from "../../listo-para-clase";
import { notFound } from "next/navigation";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../../growth/components";
import { faqPageSchema, webPageSchema } from "../../../growth/schema";
import { EleBuyBand, EleLessonGrid, ElePageDates, ElePreviewVideo, EleTopbar, eleLessonCards, eleMetadata, elePreviewLesson, featuredGrammarLesson, featuredLessonFor, heroClassFor, EleFeaturedLesson, pageImage } from "../../components";
import { pageDates } from "../../indice";
import { MATERIAL_ELE_PATH, elePageBySlug } from "../../data";
import { ejercicioBySlug } from "../../actividades";
import { isPrunedPath, livePath } from "../../../seo-prune";
import { TemaCards, TemaGroupCards, TemaLevelLinks } from "../../tema-components";
import { relatedTemas, temaGroupById, temaLevelsOf, temaPageByPath, temaPages } from "../../temas";
import ShareSnippet from "../../ShareSnippet";
import { fillCount, pageRewrites } from "../../seo-rewrites";
import { RewriteSections } from "../../rewrite-components";
import { EleFichaLinks } from "../../ficha-links";
import styles from "../../../growth/growth.module.css";

type Props = { params: Promise<{ slug: string; tema: string }> };

export function generateStaticParams() {
  return temaPages.map((page) => ({ slug: page.group, tema: page.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug: group, tema } = await params;
  const page = temaPageByPath.get(`${MATERIAL_ELE_PATH}/${group}/${tema}`);
  if (!page) return {};
  const rewrite = pageRewrites.get(page.path);
  const count = page.lessonIds.length;
  return eleMetadata(page.path, fillCount(rewrite?.title ?? page.title, count), fillCount(rewrite?.description ?? page.description, count), pageImage(page.lessonIds));
}

export default async function TemaPageRoute({ params }: Props) {
  const { slug: groupId, tema } = await params;
  const page = temaPageByPath.get(`${MATERIAL_ELE_PATH}/${groupId}/${tema}`);
  if (!page) notFound();
  const group = temaGroupById.get(page.group)!;
  const lessons = eleLessonCards(page.lessonIds);
  const freeLesson = lessons.find((lesson) => lesson.free);
  const featured = page.group === "gramatica" ? featuredGrammarLesson(page.lessonIds) : demandForPath(page.path) ? featuredLessonFor(page.lessonIds, page.path) : undefined;
  const guide = page.guide ? elePageBySlug.get(page.guide) : undefined;
  const related = relatedTemas(page);
  const levelPages = temaLevelsOf(page);
  const lower = page.name.toLowerCase();
  const dates = pageDates(page.path);
  const extract = temaExtractable(page);
  const preview = elePreviewLesson(page.lessonIds);
  const heroClass = heroClassFor(page.lessonIds, page.path);
  const rewrite = pageRewrites.get(page.path);
  const fill = (text: string) => fillCount(text, page.lessonIds.length);
  const title = fill(rewrite?.title ?? page.title);
  const description = fill(rewrite?.description ?? page.description);
  const faq = [...(rewrite?.faq ?? []), ...page.faq];
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: page.path, name: title, description, about: [page.name, group.label, "ELE", ...page.levels], inLanguage: "es", ...(page.levels.length === 1 ? { educationalLevel: page.levels[0] } : {}), image: pageImage(page.lessonIds), dates })} />
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: group.label, href: group.path }, { name: page.name, href: page.path }]} />
          <HeroWithClass lesson={heroClass}>
          <section className={styles.hero}>
            <p className={styles.eyebrow}>{group.label} · {page.parent} · {page.levels.join(" · ")}</p>
            <h1 className={styles.title}>{fill(rewrite?.h1 ?? page.h1)}</h1>
            <Respuesta text={extract.answer} />
            <p className={styles.lead}>{fill(rewrite?.intro ?? page.intro)}</p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="#clases">Ver las clases</Link>
              {freeLesson ? <Link className={styles.secondaryButton} href={freeLesson.href}>Clase gratis: {freeLesson.title}</Link> : <Link className={styles.secondaryButton} href="/demo/noche-abierta">Probar una clase gratis</Link>}
              {guide ? <Link className={styles.secondaryButton} href={guide.path}>Actividades y ejercicio en PDF</Link> : null}
            </div>
            <ElePageDates dates={dates} />
          </section>
          </HeroWithClass>
          <InlineProOffer path={page.path} trialReturnTo={heroClass?.lessonPath} />
          {preview ? <ElePreviewVideo lesson={preview} pathname={page.path} /> : null}
          {featured ? <EleFeaturedLesson lesson={featured} /> : null}
          <RewriteSections rewrite={rewrite} />
          {levelPages.length ? (
            <Section title={`${page.name} por nivel`} intro="Cada nivel con sus propias clases, una página por nivel.">
              <div className={styles.cardGrid}>
                {levelPages.map((levelPage) => <Link className={styles.levelCard} key={levelPage.path} href={levelPage.path}><em>{levelPage.level}</em><b>{page.name} {levelPage.level}</b><span>{levelPage.lessonIds.length} clases{levelPage.freeCount ? ` · ${levelPage.freeCount} gratis` : ""}</span></Link>)}
              </div>
            </Section>
          ) : null}

          <Section id="clases" title={`Clases para enseñar ${lower}`} intro={`${lessons.length === 1 ? "Una clase interactiva" : `${lessons.length} clases interactivas`} para compartir en pantalla, ordenadas de lo más básico a lo más avanzado. Las gratis se abren con una cuenta gratuita, sin tarjeta.`}>
            <EleLessonGrid lessons={lessons} compact={Boolean(rewrite)} />
          </Section>

          <EleNewsletterInline source={page.path} />
          <EleFichaLinks lessonIds={page.lessonIds} name={lower} />

          {!rewrite && page.goals.length ? (
            <Section title={`Qué aprende el alumno con ${lower}`} intro="Objetivos tomados de las propias clases: lo que el alumno puede hacer con el español al terminar.">
              <div className={styles.panel}><ul>{page.goals.map((goal) => <li key={goal}>{goal}</li>)}</ul></div>
            </Section>
          ) : null}

          {!rewrite && (page.warmups.length || page.speaking.length) ? (
            <Section title="Para empezar y para conversar" intro="Preguntas de calentamiento y de producción oral que estas clases usan. Sirven también sin la pantalla, en cualquier clase sobre el tema.">
              <div className={styles.panel}>
                {page.warmups.length ? <><h3>Para empezar</h3><ul>{page.warmups.map((item) => <li key={item}>{item}</li>)}</ul></> : null}
                {page.speaking.length ? <><h3>Para conversar</h3><ul>{page.speaking.map((item) => <li key={item}>{item}</li>)}</ul></> : null}
              </div>
            </Section>
          ) : null}

          <Section title={`Cómo se trabaja ${lower} en SpanishCue`}>
            <div className={styles.panel}><ol>{group.method.map((step) => <li key={step}>{step}</li>)}</ol></div>
          </Section>

          {guide ? (
            <Section title="Guía con actividades y ejercicio" intro={`Si quieres material para llevar a clase sin pantalla, la guía «${guide.h1}» trae ${guide.activities.length} actividades con pasos y frases modelo${guide.exercise ? ", un ejercicio con soluciones" : ""} y una ficha en PDF.`}>
              <Link className={styles.primaryButton} href={guide.path}>Abrir la guía</Link>
              {ejercicioBySlug.get(guide.slug) ? <p><Link className={styles.textLink} href={livePath(ejercicioBySlug.get(guide.slug)!.path)}>Ejercicios de {lower} con soluciones y corrección automática →</Link></p> : null}
            </Section>
          ) : null}

          <NivelesTabla name={page.name} total={page.lessonIds.length} free={page.freeCount} rows={levelPages.filter((level) => !isPrunedPath(level.path)).map((level) => ({ level: level.level, classes: level.lessonIds.length, free: level.freeCount, href: livePath(level.path) }))} />
          <ListoParaClase lines={extract.listo} path={page.path} />
          <Section title="Preguntas frecuentes"><Faq items={faq} /></Section>
          <Section title="Compartir">
            <ShareSnippet path={page.path} title={`${page.name}: clases y actividades de español`} description={description} />
          </Section>

          {related.length ? (
            <Section title={`Más temas de ${group.label.toLowerCase()}`}>
              <TemaCards pages={related} />
            </Section>
          ) : null}
          <Section title="Explorar por grupo">
            <TemaGroupCards current={page.group} />
            <TemaLevelLinks />
          </Section>
          <EleBuyBand path={page.path} trialReturnTo={heroClass?.lessonPath} />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
