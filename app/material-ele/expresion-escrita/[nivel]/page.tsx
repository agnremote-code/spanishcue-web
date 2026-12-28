import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroWithClass } from "../../../marketing/ClassOffer";
import InlineProOffer from "../../../marketing/InlineProOffer";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../../growth/components";
import { faqPageSchema, learningResourceSchema, webPageSchema } from "../../../growth/schema";
import { isPrunedNoindexPath, isPrunedPath } from "../../../seo-prune";
import { ejercicioBySlug, preguntasPages } from "../../actividades";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata, heroClassFor } from "../../components";
import { MATERIAL_ELE_PATH, eleLevels } from "../../data";
import { pageDates } from "../../indice";
import { ListoParaClase, Respuesta } from "../../ListoParaClase";
import { EleNewsletterInline } from "../../PopularLinks";
import PrintButton from "../../PrintButton";
import ShareSnippet from "../../ShareSnippet";
import { temaLevelPageByPath } from "../../temas";
import { lecturaLevelBySlug } from "../../lecturas";
import { dictadoLevelBySlug } from "../../dictados";
import { ConectoresTable, EscrituraLevelCards, PasosEscritura, TareaBlock, TareaTable } from "../../escritura-components";
import { ESCRITURA_PATH, RUBRICA_MAX, escrituraLevelBySlug, escrituraLevelPages } from "../../escritura";
import styles from "../../../growth/growth.module.css";
import css from "../../escritura.module.css";
import print from "../../print.module.css";

type Props = { params: Promise<{ nivel: string }> };
export function generateStaticParams() { return escrituraLevelPages.map((page) => ({ nivel: page.slug })); }
export async function generateMetadata({ params }: Props) {
  const page = escrituraLevelBySlug.get((await params).nivel);
  return page ? eleMetadata(page.path, page.title, page.description) : {};
}

/** Pages of the same level a teacher opens next; a page that redirects or is noindex is left out. */
function sameLevel(level: string) {
  const slug = level.toLowerCase();
  const reading = lecturaLevelBySlug.get(slug);
  const dictation = dictadoLevelBySlug.get(slug);
  const listening = `${MATERIAL_ELE_PATH}/formatos/comprension-auditiva/${slug}`;
  const exercise = ejercicioBySlug.get(slug);
  const questions = preguntasPages.find((page) => page.level === level);
  const guide = eleLevels.find((page) => page.code === level);
  return [
    reading ? { href: reading.path, label: `Comprensión lectora ${level}`, note: "Textos con preguntas y soluciones: más modelos para leer antes de escribir" } : null,
    dictation ? { href: dictation.path, label: `Dictados de español ${level}`, note: "Textos cortos para dictar, con las pausas marcadas" } : null,
    temaLevelPageByPath.has(listening) ? { href: listening, label: `Comprensión auditiva ${level}`, note: "Audios con preguntas y transcripción" } : null,
    exercise ? { href: exercise.path, label: `Ejercicio ${level} con soluciones`, note: "Para repasar la gramática del nivel" } : null,
    questions ? { href: questions.path, label: `Preguntas de conversación ${level}`, note: "Para hablar del tema antes de escribir" } : null,
    guide ? { href: guide.path, label: guide.label, note: "Clases y actividades del nivel" } : null,
  ].filter((link): link is { href: string; label: string; note: string } => Boolean(link) && !isPrunedPath(link!.href) && !isPrunedNoindexPath(link!.href));
}

export default async function EscrituraLevelRoute({ params }: Props) {
  const page = escrituraLevelBySlug.get((await params).nivel);
  if (!page) notFound();
  const dates = pageDates(page.path);
  const count = page.items.length;
  const [min, max] = page.band;
  const links = sameLevel(page.level);
  // The catalog has no class called «writing»: the class beside the title is the grammar class of this level that
  // ends in a written text, and its button starts the free trial inside that class.
  const heroClass = heroClassFor(page.classIds, page.path);
  const listo = [
    `Expresión escrita ${page.level}: ${count} tareas de ${min} a ${max} palabras.`,
    "1. Modelo (5 min): leer un texto del mismo tipo y subrayar lo que se puede reutilizar.",
    "2. Plan (5 min): una idea por cada punto de la tarea.",
    "3. Escribir: sin diccionario al principio y con el número de palabras a la vista.",
    "4. Revisar y reescribir: la lista «Para revisar» antes de entregar y el texto a limpio después de la corrección.",
  ];
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: page.path, name: page.title, description: page.description, about: [`expresión escrita ${page.level}`, "expresión escrita en español", "tareas de escritura", "español como lengua extranjera", page.level], inLanguage: "es", educationalLevel: page.level, dates })} />
          <JsonLd data={learningResourceSchema({ pathname: page.path, name: page.title, description: page.description, learningResourceType: "tarea de expresión escrita", interactivityType: "active", educationalLevel: page.level, teaches: page.items.map((item) => item.practises) })} />
          <JsonLd data={faqPageSchema(page.faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Expresión escrita", href: ESCRITURA_PATH }, { name: page.level, href: page.path }]} />
          <p className={print.printOnly}>
            <strong>Ficha de SpanishCue · Expresión escrita {page.level}</strong><br />
            Más material: spanishcue.com{page.path}
          </p>
          <HeroWithClass lesson={heroClass}>
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Expresión escrita · {page.level}</p>
            <h1 className={styles.title}>{page.h1}</h1>
            <Respuesta text={page.answer} />
            <p className={styles.lead}>{page.can}</p>
            <div className={`${styles.heroActions} ${print.noPrint}`}>
              <PrintButton label="Imprimir o guardar en PDF" fileName={`expresion-escrita-${page.slug}-spanishcue`} />
              <Link className={styles.secondaryButton} href={`#${page.items[0].slug}`}>Ir a la primera tarea</Link>
              <Link className={styles.secondaryButton} href={ESCRITURA_PATH}>Todos los niveles</Link>
            </div>
            <ElePageDates dates={dates} />
          </section>
          </HeroWithClass>

          <Section id="tareas" title={`Las ${count} tareas de ${page.level}`} intro={page.focus}>
            <TareaTable page={page} />
            <p className={css.note}>Los nombres, las obras y las cifras de los textos modelo son inventados: sirven para enseñar cómo se escribe cada tipo de texto.</p>
          </Section>

          {page.items.map((item, index) => (
            <div className={css.page} key={item.slug}>
              <TareaBlock item={item} number={index + 1} band={page.band} />
              {index === 0 ? <div className={print.noPrint}><EleNewsletterInline source={page.path} /></div> : null}
              {index === 2 ? <div className={print.noPrint}><InlineProOffer path={page.path} trialReturnTo={heroClass?.lessonPath} /></div> : null}
            </div>
          ))}

          <div className={css.page}>
            <Section id="como-trabajar" title={`Cómo trabajar la expresión escrita en ${page.level}`} intro={`Cada tarea, con su preparación y su revisión, ocupa unos ${page.minutes} de clase. ${page.how}`}>
              <PasosEscritura />
              <p style={{ marginTop: 14 }}>Para corregir sin dar la solución y para poner nota, la página general tiene el <Link className={styles.textLink} href={`${ESCRITURA_PATH}#codigo`}>código de corrección</Link> y la <Link className={styles.textLink} href={`${ESCRITURA_PATH}#rubrica`}>rúbrica de {RUBRICA_MAX} puntos</Link>.</p>
            </Section>

            <Section id="conectores" title={`Conectores para escribir en ${page.level}`} intro={page.level === "A1" ? "Los cuatro conectores con los que un alumno de A1 ya une sus frases." : `Los conectores que un alumno de ${page.level} ya puede usar: los de su nivel y los de los niveles anteriores.`}>
              <ConectoresTable upTo={page.level} />
            </Section>
          </div>

          <ListoParaClase lines={listo} path={page.path} />

          <div className={print.noPrint}>
            <Section title="Expresión escrita de otros niveles">
              <EscrituraLevelCards current={page.level} />
            </Section>
          </div>

          {links.length ? (
            <div className={print.noPrint}>
              <Section title={`Más material de ${page.level}`}>
                <div className={styles.cardGrid}>
                  {links.map((link) => <Link className={styles.levelCard} key={link.href} href={link.href}><em>{page.level}</em><b>{link.label}</b><span>{link.note}</span></Link>)}
                </div>
              </Section>
            </div>
          ) : null}

          <Section title="Preguntas frecuentes"><Faq items={page.faq} /></Section>
          <div className={print.noPrint}><Section title="Compartir"><ShareSnippet path={page.path} title={`Expresión escrita ${page.level} para clase de ELE`} description={page.description} /></Section></div>
          <div className={print.noPrint}><EleBuyBand path={page.path} trialReturnTo={heroClass?.lessonPath} /></div>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
