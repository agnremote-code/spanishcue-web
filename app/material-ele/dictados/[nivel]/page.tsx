import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroWithClass } from "../../../marketing/ClassOffer";
import InlineProOffer from "../../../marketing/InlineProOffer";
import { skillClassFor } from "../../clase-afin";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../../growth/components";
import { faqPageSchema, learningResourceSchema, webPageSchema } from "../../../growth/schema";
import { isPrunedNoindexPath, isPrunedPath } from "../../../seo-prune";
import { ejercicioBySlug, preguntasPages } from "../../actividades";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata } from "../../components";
import { MATERIAL_ELE_PATH, eleLevels } from "../../data";
import { pageDates } from "../../indice";
import { ListoParaClase, Respuesta } from "../../ListoParaClase";
import { EleNewsletterInline } from "../../PopularLinks";
import PrintButton from "../../PrintButton";
import ShareSnippet from "../../ShareSnippet";
import { temaLevelPageByPath } from "../../temas";
import { lecturaLevelBySlug } from "../../lecturas";
import { escrituraLevelBySlug } from "../../escritura";
import { DictadoBlock, DictadoLevelCards, DictadoTable } from "../../dictado-components";
import { DICTADOS_PATH, dictadoLevelBySlug, dictadoLevelPages, dictadoRange, dictadoSigns } from "../../dictados";
import styles from "../../../growth/growth.module.css";
import css from "../../dictado.module.css";
import print from "../../print.module.css";

type Props = { params: Promise<{ nivel: string }> };
export function generateStaticParams() { return dictadoLevelPages.map((page) => ({ nivel: page.slug })); }
export async function generateMetadata({ params }: Props) {
  const page = dictadoLevelBySlug.get((await params).nivel);
  return page ? eleMetadata(page.path, page.title, page.description) : {};
}

/** Pages of the same level a teacher opens next; a page that redirects or is noindex is left out. */
function sameLevel(level: string) {
  const slug = level.toLowerCase();
  const reading = lecturaLevelBySlug.get(slug);
  const writing = escrituraLevelBySlug.get(slug);
  const listening = `${MATERIAL_ELE_PATH}/formatos/comprension-auditiva/${slug}`;
  const exercise = ejercicioBySlug.get(slug);
  const questions = preguntasPages.find((page) => page.level === level);
  const guide = eleLevels.find((page) => page.code === level);
  return [
    reading ? { href: reading.path, label: `Comprensión lectora ${level}`, note: "Textos con preguntas y soluciones" } : null,
    writing ? { href: writing.path, label: `Expresión escrita ${level}`, note: "Tareas de escritura con frases útiles y texto modelo" } : null,
    temaLevelPageByPath.has(listening) ? { href: listening, label: `Comprensión auditiva ${level}`, note: "Audios con preguntas y transcripción" } : null,
    exercise ? { href: exercise.path, label: `Ejercicio ${level} con soluciones`, note: "Para repasar la gramática del nivel" } : null,
    questions ? { href: questions.path, label: `Preguntas de conversación ${level}`, note: "Para hablar después de escribir" } : null,
    guide ? { href: guide.path, label: guide.label, note: "Clases y actividades del nivel" } : null,
  ].filter((link): link is { href: string; label: string; note: string } => Boolean(link) && !isPrunedPath(link!.href) && !isPrunedNoindexPath(link!.href));
}

export default async function DictadoLevelRoute({ params }: Props) {
  const page = dictadoLevelBySlug.get((await params).nivel);
  if (!page) notFound();
  const dates = pageDates(page.path);
  const count = page.items.length;
  const [min, max] = dictadoRange(page.level);
  const signs = dictadoSigns(page.level);
  const links = sameLevel(page.level);
  // A dictation is listening practice: the class beside the title is the listening class of the same level, and its
  // button starts the free trial inside that class.
  const heroClass = skillClassFor(page.level, "Escucha", page.path);
  const listo = [
    `Dictados de español ${page.level}: ${count} textos de ${min} a ${max} palabras.`,
    "1. Antes (1 min): las palabras difíciles en la pizarra y el tema del texto.",
    "2. Primera lectura (1 min): el texto completo, a velocidad normal; nadie escribe.",
    "3. Segunda lectura (5 min): grupo por grupo, con una pausa para escribir en cada barra.",
    "4. Tercera lectura y corrección (5 min): revisar, comparar con el original y reescribir bien cada error.",
  ];
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: page.path, name: page.title, description: page.description, about: [`dictados de español ${page.level}`, "dictados para extranjeros", "ortografía del español", "español como lengua extranjera", page.level], inLanguage: "es", educationalLevel: page.level, dates })} />
          <JsonLd data={learningResourceSchema({ pathname: page.path, name: page.title, description: page.description, learningResourceType: "dictado", interactivityType: "active", educationalLevel: page.level, teaches: page.items.map((item) => item.practises) })} />
          <JsonLd data={faqPageSchema(page.faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Dictados", href: DICTADOS_PATH }, { name: page.level, href: page.path }]} />
          <p className={print.printOnly}>
            <strong>Ficha de SpanishCue · Dictados de español {page.level}</strong><br />
            Más material: spanishcue.com{page.path}
          </p>
          <HeroWithClass lesson={heroClass}>
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Dictados · {page.level}</p>
            <h1 className={styles.title}>{page.h1}</h1>
            <Respuesta text={page.answer} />
            <p className={styles.lead}>{page.writes}</p>
            <div className={`${styles.heroActions} ${print.noPrint}`}>
              <PrintButton label="Imprimir o guardar en PDF" fileName={`dictados-de-espanol-${page.slug}-spanishcue`} />
              <Link className={styles.secondaryButton} href={`#${page.items[0].slug}`}>Ir al primer dictado</Link>
              <Link className={styles.secondaryButton} href={DICTADOS_PATH}>Todos los niveles</Link>
            </div>
            <ElePageDates dates={dates} />
          </section>
          </HeroWithClass>

          <Section id="dictados" title={`Los ${count} dictados de ${page.level}`} intro={page.focus}>
            <DictadoTable page={page} />
          </Section>

          {page.items.map((item, index) => (
            <div key={item.slug}>
              <DictadoBlock item={item} number={index + 1} />
              {index === 0 ? <div className={print.noPrint}><EleNewsletterInline source={page.path} /></div> : null}
              {index === 2 ? <div className={print.noPrint}><InlineProOffer path={page.path} trialReturnTo={heroClass?.lessonPath} /></div> : null}
            </div>
          ))}

          <Section id="como-dictar" title={`Cómo dictar un texto de ${page.level}`} intro={`Cada dictado, con su preparación y su corrección, ocupa ${page.minutes} de clase.`}>
            <div className={styles.panel}>
              <ol className={css.steps}>
                <li><strong>Antes de dictar.</strong> Escribe en la pizarra las palabras de «Antes de dictar» y di en una frase de qué trata el texto.</li>
                <li><strong>Primera lectura.</strong> Lee el texto completo a velocidad normal. Nadie escribe: solo se escucha.</li>
                <li><strong>Segunda lectura.</strong> {page.how}</li>
                <li><strong>Tercera lectura.</strong> Lee otra vez el texto completo para que cada alumno revise lo que ha escrito.</li>
                <li><strong>Corrección.</strong> Muestra el texto. Cada alumno compara, rodea sus errores y escribe bien cada palabra en una frase nueva.</li>
              </ol>
            </div>
            <p style={{ marginTop: 14 }}>Signos que aparecen en los dictados de {page.level}: {signs.join(", ")}. La tabla de <Link className={styles.textLink} href={`${DICTADOS_PATH}#signos`}>cómo se dice cada signo al dictar</Link> y el <Link className={styles.textLink} href={`${DICTADOS_PATH}#correccion`}>código de corrección</Link> están en la página de dictados.</p>
            <p><strong>Variante para {page.level}: {page.variant.name.toLowerCase()}.</strong> {page.variant.how}</p>
          </Section>

          <ListoParaClase lines={listo} path={page.path} />

          <div className={print.noPrint}>
            <Section title="Dictados de otros niveles">
              <DictadoLevelCards current={page.level} />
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
          <div className={print.noPrint}><Section title="Compartir"><ShareSnippet path={page.path} title={`Dictados de español ${page.level} para clase de ELE`} description={page.description} /></Section></div>
          <div className={print.noPrint}><EleBuyBand path={page.path} trialReturnTo={heroClass?.lessonPath} /></div>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
