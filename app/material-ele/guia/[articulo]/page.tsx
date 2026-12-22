import InlineProOffer from "../../../marketing/InlineProOffer";
import ClassOffer from "../../../marketing/ClassOffer";
import Link from "next/link";
import { EleNewsletterInline } from "../../PopularLinks";
import PdfDoor from "../../../descargas/PdfDoor";
import { descargaForPath } from "../../../descargas/data";
import { notFound } from "next/navigation";
import { ListoParaClase, Respuesta } from "../../ListoParaClase";
import { guiaExtractable } from "../../listo-para-clase";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd } from "../../../growth/components";
import { articleSchema, faqPageSchema, webPageSchema } from "../../../growth/schema";
import { EleBuyBand, EleLessonGrid, ElePageDates, ElePreviewVideo, EleTopbar, EleTopicCards, PRICE_LABEL, PRICING_PATH, eleLessonCards, eleMetadata, elePreviewLesson, pageImage } from "../../components";
import { GuiaBlocks } from "../../guia-components";
import { guiaBySlug, guiaPages } from "../../guias";
import { guiaWithBody } from "../../../guide-bodies";
import { guiaRespuestas } from "../../guia-respuestas";
import { pageDates } from "../../indice";
import { fichasByGuia } from "../../guia-fichas";
import { MATERIAL_ELE_PATH } from "../../data";
import { pageRewrites } from "../../seo-rewrites";
import { RewriteSections } from "../../rewrite-components";
import styles from "../../../growth/growth.module.css";
import PrintButton from "../../PrintButton";
import print from "../../print.module.css";
import gd from "../../guia.module.css";
import { PACKS_PATH } from "../../../lesson-packs";
import { CatalogFact } from "../../../growth/CatalogFact";
import { FRESCURA_LABEL, guiaFrescura } from "../../guia-frescura";
import ele from "../../material-ele.module.css";

/** Varied anchors toward /packs (Ale 2026-12-03: never the same keyword anchor on every page). */
const PACK_ANCHORS = ["O compra solo la gramática de un nivel, pago único →", "Packs de gramática por nivel →", "Ver los packs A1–C2 con PDF →", "Prefiero pagar una vez por nivel →"];
import type { GuiaBlock } from "../../guias";

const blockWords = (blocks: GuiaBlock[]) => blocks.reduce((sum, block) => sum + (block.type === "p" ? block.text : block.items.join(" ")).split(/\s+/).length, 0);

type Props = { params: Promise<{ articulo: string }> };

export function generateStaticParams() {
  return guiaPages.map((page) => ({ articulo: page.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { articulo } = await params;
  const page = guiaBySlug.get(articulo);
  return page ? { ...eleMetadata(page.path, page.title, page.description, pageImage(page.lessonIds)), keywords: page.keywords } : {};
}

export default async function GuiaPage({ params }: Props) {
  const { articulo } = await params;
  const card = guiaBySlug.get(articulo);
  if (!card) notFound();
  const page = await guiaWithBody(card);
  const lessons = eleLessonCards(page.lessonIds);
  const freeLesson = lessons.find((lesson) => lesson.free);
  // «CTA que venda» (2026-12-22): beside the title on a desktop, the first PRO class the guide cites (its author put
  // the closest one first); its button starts the free trial inside that class.
  const heroClass = lessons.find((lesson) => !lesson.free);
  const dates = pageDates(page.path);
  const preview = elePreviewLesson(page.lessonIds);
  const respuesta = guiaRespuestas[page.slug];
  const frescura = guiaFrescura[page.slug];
  const door = descargaForPath(page.path);
  const topDoor = door.top ? door : undefined;
  const extract = guiaExtractable(page, respuesta);
  const words = page.sections.reduce((sum, section) => sum + blockWords(section.blocks) + (section.subsections ?? []).reduce((n, sub) => n + blockWords(sub.blocks), 0), 0);
  const minutes = Math.max(3, Math.round(words / 220));
  const toc = [
    ...(respuesta ? [{ id: "en-pocas-palabras", title: "En pocas palabras" }] : []),
    ...page.sections.map((section) => ({ id: section.id, title: section.title })),
    { id: "clases", title: "Clases de la guía" },
    { id: "faq", title: "Preguntas frecuentes" },
  ];
  return (
    <>
      <main className={`${styles.page} ${gd.guide}`} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: page.path, name: page.title, description: page.description, about: page.keywords, inLanguage: "es", image: pageImage(page.lessonIds), dates })} />
          <JsonLd data={articleSchema({ pathname: page.path, headline: page.h1, description: page.description, dates, inLanguage: "es", image: pageImage(page.lessonIds), about: page.keywords })} />
          <JsonLd data={faqPageSchema(page.faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: page.h1, href: page.path }]} />
          <p className={print.printOnly}>
            <strong>Guía de SpanishCue · {page.h1}</strong><br />
            Más actividades y clases interactivas: spanishcue.com{page.path}
          </p>
          <section className={heroClass ? `${gd.hero} ${gd.heroSplit}` : gd.hero}>
            <div className={gd.heroInner}>
            <p className={gd.kicker}>{page.kicker}</p>
            <h1 className={styles.title}>{page.h1}</h1>
            <Respuesta text={extract.answer} />
            <ul className={gd.meta} aria-label="Sobre esta guía">
              <li>{minutes} min de lectura</li>
              <li>{page.sections.length} secciones</li>
              <li>{lessons.length} clases citadas</li>
              {page.faq.length ? <li>{page.faq.length} preguntas frecuentes</li> : null}
            </ul>
            <p className={gd.lead}>{page.intro}</p>
            <div className={`${gd.heroActions} ${print.noPrint}`}>
              <Link className={styles.primaryButton} href={MATERIAL_ELE_PATH}>Ver Material ELE</Link>
              <PrintButton />
              {freeLesson ? <Link className={styles.secondaryButton} href={freeLesson.href}>Clase gratis: {freeLesson.title}</Link> : null}
            </div>
            <ElePageDates dates={dates} byline />
            <CatalogFact className={gd.lead} />
            </div>
            {heroClass ? <ClassOffer lesson={heroClass} placement="guide_hero_class" /> : null}
          </section>
          {/* 2026-12-22: where the PDF is this guide on paper (Navidad, Reyes, año nuevo) the email form takes the slot under
              the hero and the US$1 pass comes after the email; the other guides keep the pass card here and the PDF at the end. */}
          {topDoor ? <div className={print.noPrint}><PdfDoor source={page.path} item={topDoor} top /></div> : <InlineProOffer path={page.path} />}

          {frescura ? (
            <section className={gd.card} id="resumen" aria-labelledby="resumen-title">
              <p className={gd.kicker}>Actualizado en {FRESCURA_LABEL}</p>
              <h2 id="resumen-title">{frescura.caption}</h2>
              <div className={ele.tableWrap}>
                <table className={ele.compare}>
                  <thead><tr>{frescura.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
                  <tbody>{frescura.rows.map((row) => <tr key={row.join("|")}><th scope="row">{row[0]}</th><td>{row[1]}</td><td>{row[2]}</td></tr>)}</tbody>
                </table>
              </div>
            </section>
          ) : null}

          <div className={gd.layout}>
          <aside className={`${gd.toc} ${print.noPrint}`} aria-label="Índice de la guía">
            <nav className={gd.tocCard}>
              <p className={gd.tocTitle}>En esta guía</p>
              <ol>{toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.title}</a></li>)}</ol>
            </nav>
            {freeLesson ? (
              <div className={gd.tocCta}>
                <strong>Pruébalo en tu próxima clase</strong>
                <p>{freeLesson.title}: gratis, sin tarjeta.</p>
                <Link href={freeLesson.href}>Abrir la clase gratis →</Link>
              </div>
            ) : null}
          </aside>
          <div className={gd.content}>
          {respuesta ? (
            <article className={`${gd.card} ${gd.summary}`} id="en-pocas-palabras" aria-labelledby="en-pocas-palabras-title">
              <h2 id="en-pocas-palabras-title">En pocas palabras</h2>
              <div className={`${styles.panel} ${gd.prose}`}>
                <p>{respuesta.answer}</p>
                <ol>{respuesta.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              </div>
            </article>
          ) : null}
          {preview ? <div className={`${gd.plain} ${print.noPrint}`}><ElePreviewVideo lesson={preview} pathname={page.path} /></div> : null}

          {page.sections.map((section) => (
            <article className={`${gd.card} ${gd.numbered}`} id={section.id} key={section.id} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              <div className={gd.prose}>
                <GuiaBlocks blocks={section.blocks} />
                {section.subsections?.map((sub) => (
                  <section key={sub.title}>
                    <h3>{sub.title}</h3>
                    <GuiaBlocks blocks={sub.blocks} />
                  </section>
                ))}
              </div>
            </article>
          ))}

          <RewriteSections rewrite={pageRewrites.get(page.path)} />

          <div className={print.noPrint}>
            {/* A guide with the form under its hero shows the pass card here, not a second copy of the same form. */}
            {topDoor ? <InlineProOffer path={page.path} /> : <EleNewsletterInline source={page.path} />}
            <article className={gd.card} id="clases" aria-labelledby="clases-title">
              <h2 id="clases-title">Clases que se citan en esta guía</h2>
              <p className={styles.sectionIntro}>Las clases GRATIS se abren ya. Las PRO están incluidas en la suscripción de {PRICE_LABEL}.</p>
              <EleLessonGrid lessons={lessons} />
              <p><Link className={styles.textLink} href={PRICING_PATH}>Desbloquear todas las clases →</Link></p>
              <p><Link className={styles.textLink} href={PACKS_PATH}>{PACK_ANCHORS[page.slug.length % PACK_ANCHORS.length]}</Link></p>
            </article>
          </div>

          {fichasByGuia.get(page.slug)?.length ? (
            <article className={gd.card} id="fichas" aria-labelledby="fichas-title">
              <h2 id="fichas-title">Tres fichas para llevar esta guía a clase</h2>
              <ul>{fichasByGuia.get(page.slug)!.map((ficha) => <li key={ficha.href}><Link className={styles.textLink} href={ficha.href}>{ficha.anchor}</Link></li>)}</ul>
            </article>
          ) : null}

          <ListoParaClase lines={extract.listo} path={page.path} />

          <article className={gd.card} id="faq" aria-labelledby="faq-title">
            <h2 id="faq-title">Preguntas frecuentes</h2>
            <Faq items={page.faq} />
          </article>

          <div className={print.noPrint}>
            <article className={gd.card} aria-label="Sigue con">
              <h2>Sigue con</h2>
              <EleTopicCards slugs={page.related} />
            </article>
            <EleBuyBand path={page.path} trialReturnTo={heroClass?.lessonPath} />
          </div>
          </div>
          </div>
          <p className={print.printOnly}>Guía gratuita de SpanishCue. Clases interactivas de A1 a C2 para compartir en pantalla: spanishcue.com/material-ele</p>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
