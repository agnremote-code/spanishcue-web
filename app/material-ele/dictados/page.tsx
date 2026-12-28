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
import { CodigoTable, DictadoLevelCards, DictadoTable, SignosTable, TiposTable } from "../dictado-components";
import { DICTADOS_PATH, DICTADO_LEVELS, dictadoHub, dictadoLevelPages, dictadoRange, dictados, tiposDictado } from "../dictados";
import { LECTURA_PATH } from "../lecturas";
import { temaLevelPageByPath } from "../temas";
import styles from "../../growth/growth.module.css";
import ele from "../material-ele.module.css";
import css from "../dictado.module.css";
import print from "../print.module.css";

export const metadata = eleMetadata(DICTADOS_PATH, dictadoHub.title, dictadoHub.description);

const first = DICTADO_LEVELS[0];
const last = DICTADO_LEVELS[DICTADO_LEVELS.length - 1];
const listening = DICTADO_LEVELS.map((level) => ({ level, path: `${MATERIAL_ELE_PATH}/formatos/comprension-auditiva/${level.toLowerCase()}` })).filter((item) => temaLevelPageByPath.has(item.path));

export default function DictadosHubPage() {
  const dates = pageDates(DICTADOS_PATH);
  // A dictation is listening practice: a listening class stands beside the title (A2, the level most dictations are
  // looked for), and its button starts the free trial inside that class.
  const heroClass = skillClassFor("A2", "Escucha", DICTADOS_PATH);
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: DICTADOS_PATH, name: dictadoHub.title, description: dictadoHub.description, about: ["dictados en español", "dictados para extranjeros", "ortografía del español", "español como lengua extranjera"], inLanguage: "es", dates })} />
          <JsonLd data={collectionPageSchema({ pathname: DICTADOS_PATH, name: dictadoHub.title, description: dictadoHub.description, inLanguage: "es", about: ["dictados ELE", "dictados de español por nivel"], items: dictadoLevelPages.map((page) => ({ name: page.h1, href: page.path })) })} />
          <JsonLd data={faqPageSchema(dictadoHub.faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Dictados", href: DICTADOS_PATH }]} />
          <HeroWithClass lesson={heroClass}>
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Material ELE · Dictados</p>
            <h1 className={styles.title}>{dictadoHub.h1}</h1>
            <Respuesta text={dictadoHub.answer} />
            <div className={`${styles.heroActions} ${print.noPrint}`}>
              <Link className={styles.primaryButton} href="#por-nivel">Elegir un nivel</Link>
              <Link className={styles.secondaryButton} href="#como-dictar">Cómo dictar en clase</Link>
              <Link className={styles.secondaryButton} href="#tipos">Tipos de dictado</Link>
            </div>
            <ElePageDates dates={dates} />
          </section>
          </HeroWithClass>

          <Section id="por-nivel" title={`Dictados de español por nivel, de ${first} a ${last}`} intro={`${dictados.length} dictados. Cada nivel tiene su página, con los textos, las pausas, las palabras difíciles y una tarea para después.`}>
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr><th scope="col">Nivel</th><th scope="col">Dictados</th><th scope="col">Palabras por texto</th><th scope="col">Gramática y ortografía</th></tr></thead>
                <tbody>
                  {dictadoLevelPages.map((page) => {
                    const [min, max] = dictadoRange(page.level);
                    return <tr key={page.level}><th scope="row"><Link href={page.path}>Dictados {page.level}</Link></th><td>{page.items.length}</td><td>{min} a {max}</td><td>{page.focus}</td></tr>;
                  })}
                </tbody>
              </table>
            </div>
          </Section>

          <div className={print.noPrint}><EleNewsletterInline source={DICTADOS_PATH} /></div>

          {dictadoLevelPages.map((page) => (
            <Section key={page.level} id={page.slug} title={`Dictados de español ${page.level}`} intro={page.writes}>
              <DictadoTable page={page} link />
              <p style={{ marginTop: 14 }}><Link className={styles.textLink} href={page.path}>Abrir los {page.items.length} dictados de {page.level} con las pausas y la corrección →</Link></p>
            </Section>
          ))}

          <div className={print.noPrint}><InlineProOffer path={DICTADOS_PATH} trialReturnTo={heroClass?.lessonPath} /></div>

          <Section id="como-dictar" title="Cómo hacer un dictado en clase en 10 minutos" intro="La misma secuencia sirve para todos los niveles; cambian la velocidad, las repeticiones y los signos que se nombran.">
            <div className={styles.panel}>
              <ol className={css.steps}>
                <li><strong>Antes de dictar (1 min).</strong> Escribe en la pizarra dos o tres palabras difíciles del texto y di en una frase de qué trata.</li>
                <li><strong>Primera lectura (1 min).</strong> Lee el texto completo a velocidad normal. Nadie escribe: solo se escucha.</li>
                <li><strong>Segunda lectura (4 a 6 min).</strong> Lee grupo por grupo, con una pausa después de cada uno para que los alumnos escriban.</li>
                <li><strong>Tercera lectura (1 min).</strong> Lee otra vez el texto completo para que cada alumno revise lo que ha escrito.</li>
                <li><strong>Corrección (3 min).</strong> Muestra el texto. Cada alumno compara, rodea sus errores y escribe bien cada palabra en una frase nueva.</li>
              </ol>
            </div>
            <ul className={css.titles}>
              {dictadoLevelPages.map((page) => <li key={page.level}><strong>{page.level}.</strong> {page.how}</li>)}
            </ul>
          </Section>

          <Section id="signos" title="Cómo se dicen los signos de puntuación al dictar" intro="En A1 y A2 el profesor nombra cada signo. Conviene enseñar estos nombres antes del primer dictado.">
            <SignosTable />
          </Section>

          <Section id="tipos" title={`${tiposDictado.length} tipos de dictado para la clase de ELE`} intro="El dictado clásico no es el único. Estas variantes usan los mismos textos y cambian quién dicta, cuánto se escribe o qué se reconstruye.">
            <TiposTable />
          </Section>

          <Section id="correccion" title="Cómo corregir un dictado: código de corrección" intro="En lugar de escribir la palabra correcta, marca en el margen el tipo de error. El alumno busca el fallo en esa línea y lo corrige solo.">
            <CodigoTable />
            <p style={{ marginTop: 14 }}>Para poner nota, cuenta los errores por tipo y no por palabra: tres tildes olvidadas son un solo problema que hay que trabajar, no tres.</p>
          </Section>

          <Section title="Después de escribir, leer y escuchar" intro="Los textos de comprensión lectora y los audios de comprensión auditiva siguen los mismos niveles.">
            <div className={styles.cardGrid}>
              <Link className={styles.levelCard} href={LECTURA_PATH}><em>{first}–{last}</em><b>Comprensión lectora</b><span>Textos por nivel con preguntas y soluciones</span></Link>
              {listening.map((item) => <Link className={styles.levelCard} key={item.path} href={item.path}><em>{item.level}</em><b>Comprensión auditiva {item.level}</b><span>Audios con preguntas y transcripción</span></Link>)}
            </div>
          </Section>

          <ListoParaClase path={DICTADOS_PATH} lines={[
            `Dictados en español para extranjeros: ${dictados.length} textos de ${first} a ${last}.`,
            "1. Antes (1 min): dos o tres palabras difíciles en la pizarra y el tema del texto.",
            "2. Primera lectura (1 min): el texto completo, a velocidad normal; nadie escribe.",
            "3. Segunda lectura (5 min): grupo por grupo, con una pausa para escribir.",
            "4. Tercera lectura y corrección (4 min): revisar, comparar con el original y reescribir bien cada error.",
          ]} />

          <Section title="Todos los niveles"><DictadoLevelCards /></Section>
          <Section title="Preguntas frecuentes"><Faq items={dictadoHub.faq} /></Section>
          <p>Más material para la clase: <Link href={`${MATERIAL_ELE_PATH}/actividades`}>banco de actividades ELE</Link>, <Link href={`${MATERIAL_ELE_PATH}/guia/ejercicios-ele-con-soluciones`}>ejercicios ELE con soluciones</Link>, <Link href={`${MATERIAL_ELE_PATH}/acentuacion`}>acentuación</Link>, <Link href={`${MATERIAL_ELE_PATH}/prueba-de-nivel-de-espanol`}>prueba de nivel de español</Link> y <Link href="/descargas">descargas gratis en PDF</Link>.</p>
          <div className={print.noPrint}><EleBuyBand path={DICTADOS_PATH} trialReturnTo={heroClass?.lessonPath} /></div>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
