import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../growth/components";
import { collectionPageSchema, faqPageSchema, webPageSchema } from "../../growth/schema";
import { HeroWithClass } from "../../marketing/ClassOffer";
import InlineProOffer from "../../marketing/InlineProOffer";
import { skillClassFor } from "../clase-afin";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata } from "../components";
import { MATERIAL_ELE_PATH } from "../data";
import { pageDates } from "../indice";
import { ListoParaClase, Respuesta } from "../ListoParaClase";
import { EleNewsletterInline } from "../PopularLinks";
import { LecturaLevelCards } from "../lectura-components";
import { LECTURA_LEVELS, LECTURA_OG, LECTURA_PATH, lecturaHub, lecturaLevelPages, lecturaPath, lecturaQuestionCount, lecturaRange, lecturaWords, lecturas } from "../lecturas";
import { temaLevelPageByPath } from "../temas";
import styles from "../../growth/growth.module.css";
import ele from "../material-ele.module.css";
import css from "../lectura.module.css";
import print from "../print.module.css";

export const metadata = eleMetadata(LECTURA_PATH, lecturaHub.title, lecturaHub.description, LECTURA_OG);

const first = LECTURA_LEVELS[0];
const last = LECTURA_LEVELS[LECTURA_LEVELS.length - 1];
const listening = LECTURA_LEVELS.map((level) => ({ level, path: `${MATERIAL_ELE_PATH}/formatos/comprension-auditiva/${level.toLowerCase()}` })).filter((item) => temaLevelPageByPath.has(item.path));

export default function LecturaHubPage() {
  const dates = pageDates(LECTURA_PATH);
  const heroClass = skillClassFor("A2", "Escucha", LECTURA_PATH);
  const questions = lecturaQuestionCount(lecturas);
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: LECTURA_PATH, name: lecturaHub.title, description: lecturaHub.description, about: ["comprensión lectora", "textos en español por nivel", "lecturas ELE con preguntas", "español como lengua extranjera"], inLanguage: "es", image: LECTURA_OG, dates })} />
          <JsonLd data={collectionPageSchema({ pathname: LECTURA_PATH, name: lecturaHub.title, description: lecturaHub.description, inLanguage: "es", about: ["comprensión lectora ELE", "textos en español con preguntas"], items: lecturaLevelPages.map((page) => ({ name: page.h1, href: page.path })) })} />
          <JsonLd data={faqPageSchema(lecturaHub.faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Comprensión lectora", href: LECTURA_PATH }]} />
          <HeroWithClass lesson={heroClass}>
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Material ELE · Comprensión lectora</p>
            <h1 className={styles.title}>{lecturaHub.h1}</h1>
            <Respuesta text={lecturaHub.answer} />
            <div className={`${styles.heroActions} ${print.noPrint}`}>
              <Link className={styles.primaryButton} href="#pdf">Descargar los {lecturas.length} textos en PDF</Link>
              <Link className={styles.secondaryButton} href="#por-nivel">Elegir un nivel</Link>
            </div>
            <ElePageDates dates={dates} />
          </section>
          </HeroWithClass>

          <Section id="por-nivel" title={`Textos de comprensión lectora por nivel, de ${first} a ${last}`} intro={`${lecturas.length} textos y ${questions} preguntas. Cada nivel tiene su página, con los textos, las preguntas y las soluciones.`}>
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr><th scope="col">Nivel</th><th scope="col">Textos</th><th scope="col">Palabras por texto</th><th scope="col">Gramática y léxico</th></tr></thead>
                <tbody>
                  {lecturaLevelPages.map((page) => {
                    const [min, max] = lecturaRange(page.level);
                    return <tr key={page.level}><th scope="row"><Link href={page.path}>Comprensión lectora {page.level}</Link></th><td>{page.texts.length}</td><td>{min} a {max}</td><td>{page.grammar}</td></tr>;
                  })}
                </tbody>
              </table>
            </div>
          </Section>

          <div id="pdf" className={print.noPrint}><EleNewsletterInline source={LECTURA_PATH} /></div>

          {lecturaLevelPages.map((page) => (
            <Section key={page.level} id={page.slug} title={`Comprensión lectora ${page.level}`} intro={page.reads}>
              <div className={ele.tableWrap}>
                <table className={ele.compare}>
                  <thead><tr><th scope="col">Texto</th><th scope="col">Tipo de texto</th><th scope="col">Palabras</th><th scope="col">Qué practica</th></tr></thead>
                  <tbody>
                    {page.texts.map((text) => <tr key={text.slug}><th scope="row"><Link href={lecturaPath(text)}>{text.title}</Link></th><td>{text.kind}</td><td>{lecturaWords(text)}</td><td>{text.practises}</td></tr>)}
                  </tbody>
                </table>
              </div>
              <p style={{ marginTop: 14 }}><Link className={styles.textLink} href={page.path}>Abrir los {page.texts.length} textos de {page.level} con preguntas y soluciones →</Link></p>
            </Section>
          ))}

          <div className={print.noPrint}><InlineProOffer path={LECTURA_PATH} trialReturnTo={heroClass?.lessonPath} /></div>

          <Section id="en-clase" title="Cómo trabajar un texto en 15 o 20 minutos" intro="La misma secuencia sirve para todos los niveles; solo cambia el tiempo de lectura.">
            <div className={styles.panel}>
              <ol>
                <li><strong>Antes de leer (2 min).</strong> Escribe el título en la pizarra y pregunta de qué puede tratar el texto. Aclara dos o tres palabras del vocabulario.</li>
                <li><strong>Lectura en silencio (3 a 5 min).</strong> Primera lectura sin diccionario y sin detenerse en cada palabra.</li>
                <li><strong>Preguntas (6 min).</strong> Opción múltiple y verdadero o falso. Pide siempre la frase del texto que justifica la respuesta.</li>
                <li><strong>Corrección (3 min).</strong> En parejas primero y después con todo el grupo.</li>
                <li><strong>Conversación (5 min).</strong> Dos de las tres preguntas para conversar. La tarea de escritura queda para casa.</li>
              </ol>
            </div>
            <ul className={css.titles}>
              {lecturaLevelPages.map((page) => <li key={page.level}><strong>{page.level}.</strong> {page.tip}</li>)}
            </ul>
          </Section>

          {listening.length ? (
            <Section title="Después de leer, escuchar" intro="Los audios de comprensión auditiva siguen el mismo esquema: preguntas, soluciones, conversación y transcripción.">
              <div className={styles.cardGrid}>
                {listening.map((item) => <Link className={styles.levelCard} key={item.path} href={item.path}><em>{item.level}</em><b>Comprensión auditiva {item.level}</b><span>Audios con preguntas y transcripción</span></Link>)}
              </div>
            </Section>
          ) : null}

          <ListoParaClase path={LECTURA_PATH} lines={[
            `Comprensión lectora en español: ${lecturas.length} textos de ${first} a ${last} con ${questions} preguntas y soluciones.`,
            ...lecturaLevelPages.slice(0, 4).map((page) => `${page.level}: ${page.texts.map((text) => text.title).join(" / ")}.`),
          ]} />

          <Section title="Todos los niveles"><LecturaLevelCards /></Section>
          <Section title="Preguntas frecuentes"><Faq items={lecturaHub.faq} /></Section>
          <p>Más material para la clase: <Link href={`${MATERIAL_ELE_PATH}/actividades`}>banco de actividades ELE</Link>, <Link href={`${MATERIAL_ELE_PATH}/guia/ejercicios-ele-con-soluciones`}>ejercicios ELE con soluciones</Link>, <Link href={`${MATERIAL_ELE_PATH}/prueba-de-nivel-de-espanol`}>prueba de nivel de español</Link> y <Link href="/descargas">descargas gratis en PDF</Link>.</p>
          <div className={print.noPrint}><EleBuyBand path={LECTURA_PATH} trialReturnTo={heroClass?.lessonPath} /></div>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
