import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroWithClass } from "../../../marketing/ClassOffer";
import InlineProOffer from "../../../marketing/InlineProOffer";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../../growth/components";
import { faqPageSchema, learningResourceSchema, webPageSchema } from "../../../growth/schema";
import { isPrunedNoindexPath, isPrunedPath } from "../../../seo-prune";
import { ejercicioBySlug, preguntasPages } from "../../actividades";
import { skillClassFor } from "../../clase-afin";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata } from "../../components";
import { MATERIAL_ELE_PATH, eleLevels } from "../../data";
import { dictadoLevelBySlug } from "../../dictados";
import { escrituraLevelBySlug } from "../../escritura";
import { pageDates } from "../../indice";
import { ListoParaClase, Respuesta } from "../../ListoParaClase";
import { EleNewsletterInline } from "../../PopularLinks";
import ShareSnippet from "../../ShareSnippet";
import { temaLevelPageByPath } from "../../temas";
import { LecturaBlock, LecturaLevelCards, LecturaTable } from "../../lectura-components";
import { LECTURA_OG, LECTURA_PATH, lecturaLevelBySlug, lecturaLevelPages, lecturaQuestionCount, lecturas } from "../../lecturas";
import styles from "../../../growth/growth.module.css";
import print from "../../print.module.css";

type Props = { params: Promise<{ nivel: string }> };
export function generateStaticParams() { return lecturaLevelPages.map((page) => ({ nivel: page.slug })); }
export async function generateMetadata({ params }: Props) {
  const page = lecturaLevelBySlug.get((await params).nivel);
  return page ? eleMetadata(page.path, page.title, page.description, LECTURA_OG) : {};
}

/** Pages of the same level a teacher opens next; a page that redirects or is noindex is left out. */
function sameLevel(level: string) {
  const slug = level.toLowerCase();
  const listening = `${MATERIAL_ELE_PATH}/formatos/comprension-auditiva/${slug}`;
  const exercise = ejercicioBySlug.get(slug);
  const questions = preguntasPages.find((page) => page.level === level);
  const guide = eleLevels.find((page) => page.code === level);
  const dictation = dictadoLevelBySlug.get(slug);
  const writing = escrituraLevelBySlug.get(slug);
  return [
    temaLevelPageByPath.has(listening) ? { href: listening, label: `Comprensión auditiva ${level}`, note: "Audios con preguntas y transcripción" } : null,
    dictation ? { href: dictation.path, label: `Dictados de español ${level}`, note: "Textos cortos para dictar, con las pausas marcadas" } : null,
    writing ? { href: writing.path, label: `Expresión escrita ${level}`, note: "Tareas de escritura con frases útiles y texto modelo" } : null,
    exercise ? { href: exercise.path, label: `Ejercicio ${level} con soluciones`, note: "Para repasar la gramática del nivel" } : null,
    questions ? { href: questions.path, label: `Preguntas de conversación ${level}`, note: "Para seguir hablando después de leer" } : null,
    guide ? { href: guide.path, label: guide.label, note: "Clases y actividades del nivel" } : null,
  ].filter((link): link is { href: string; label: string; note: string } => Boolean(link) && !isPrunedPath(link!.href) && !isPrunedNoindexPath(link!.href));
}

export default async function LecturaLevelRoute({ params }: Props) {
  const page = lecturaLevelBySlug.get((await params).nivel);
  if (!page) notFound();
  const dates = pageDates(page.path);
  // Reading has no class of its own in the catalog: the nearest finished class is the comprehension class of the level.
  const heroClass = skillClassFor(page.level, "Escucha", page.path);
  const count = page.texts.length;
  const questions = lecturaQuestionCount(page.texts);
  const links = sameLevel(page.level);
  const listo = [
    `Comprensión lectora ${page.level}: ${count} textos con ${questions} preguntas y soluciones.`,
    "1. Antes de leer (2 min): el título y tres palabras del vocabulario.",
    "2. Lectura en silencio (3 a 5 min), sin diccionario.",
    "3. Opción múltiple y verdadero o falso (6 min): cada respuesta, con la frase del texto que la demuestra.",
    "4. Corrección en parejas y conversación (8 min). La escritura queda para casa.",
  ];
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: page.path, name: page.title, description: page.description, about: [`comprensión lectora ${page.level}`, "textos en español con preguntas", "español como lengua extranjera", page.level], inLanguage: "es", educationalLevel: page.level, image: LECTURA_OG, dates })} />
          <JsonLd data={learningResourceSchema({ pathname: page.path, name: page.title, description: page.description, learningResourceType: "comprensión lectora", interactivityType: "active", educationalLevel: page.level, teaches: page.texts.map((text) => text.practises) })} />
          <JsonLd data={faqPageSchema(page.faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Comprensión lectora", href: LECTURA_PATH }, { name: page.level, href: page.path }]} />
          <p className={print.printOnly}>
            <strong>Ficha de SpanishCue · Comprensión lectora {page.level}</strong><br />
            Más material: spanishcue.com{page.path}
          </p>
          <HeroWithClass lesson={heroClass}>
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Comprensión lectora · {page.level}</p>
            <h1 className={styles.title}>{page.h1}</h1>
            <Respuesta text={page.answer} />
            <p className={styles.lead}>{page.reads}</p>
            <div className={`${styles.heroActions} ${print.noPrint}`}>
              <Link className={styles.primaryButton} href="#pdf">Descargar los {lecturas.length} textos en PDF</Link>
              <Link className={styles.secondaryButton} href={`#${page.texts[0].slug}`}>Leer el primer texto</Link>
              <Link className={styles.secondaryButton} href={LECTURA_PATH}>Todos los niveles</Link>
            </div>
            <ElePageDates dates={dates} />
          </section>
          </HeroWithClass>

          <Section id="textos" title={`Los ${count} textos de ${page.level}`} intro={page.grammar}>
            <LecturaTable page={page} />
          </Section>

          <div id="pdf" className={print.noPrint}><EleNewsletterInline source={page.path} /></div>

          {page.texts.map((text, index) => (
            <div key={text.slug}>
              <LecturaBlock text={text} number={index + 1} />
              {index === 1 ? <div className={print.noPrint}><InlineProOffer path={page.path} trialReturnTo={heroClass?.lessonPath} /></div> : null}
            </div>
          ))}

          <Section id="en-clase" title={`Cómo usar los textos de ${page.level} en clase`} intro={`Cada texto, con sus preguntas y la conversación, ocupa de ${page.minutes}.`}>
            <div className={styles.panel}>
              <ol>
                <li><strong>Antes de leer.</strong> Escribe el título en la pizarra y pregunta de qué puede tratar el texto. Aclara dos o tres palabras del vocabulario.</li>
                <li><strong>Lectura en silencio.</strong> Primera lectura sin diccionario y sin detenerse en cada palabra.</li>
                <li><strong>Preguntas.</strong> Primero la opción múltiple y después el verdadero o falso, siempre con la frase del texto que justifica la respuesta.</li>
                <li><strong>Corrección.</strong> En parejas primero y después con todo el grupo.</li>
                <li><strong>Conversación y escritura.</strong> Dos de las tres preguntas para conversar en clase; la tarea de escritura, para casa.</li>
              </ol>
            </div>
            <p>{page.tip}</p>
          </Section>

          <ListoParaClase lines={listo} path={page.path} />

          <Section title="Comprensión lectora en otros niveles">
            <LecturaLevelCards current={page.level} />
          </Section>

          {links.length ? (
            <Section title={`Más material de ${page.level}`}>
              <div className={styles.cardGrid}>
                {links.map((link) => <Link className={styles.levelCard} key={link.href} href={link.href}><em>{page.level}</em><b>{link.label}</b><span>{link.note}</span></Link>)}
              </div>
            </Section>
          ) : null}

          <Section title="Preguntas frecuentes"><Faq items={page.faq} /></Section>
          <div className={print.noPrint}><Section title="Compartir"><ShareSnippet path={page.path} title={`Comprensión lectora ${page.level}: textos con preguntas`} description={page.description} /></Section></div>
          <div className={print.noPrint}><EleBuyBand path={page.path} trialReturnTo={heroClass?.lessonPath} /></div>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
