import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../growth/components";
import { collectionPageSchema, faqPageSchema, webPageSchema } from "../../growth/schema";
import { HeroWithClass } from "../../marketing/ClassOffer";
import InlineProOffer from "../../marketing/InlineProOffer";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata, heroClassFor } from "../components";
import { MATERIAL_ELE_PATH } from "../data";
import { pageDates } from "../indice";
import { ListoParaClase, Respuesta } from "../ListoParaClase";
import { EleNewsletterInline } from "../PopularLinks";
import { CodigoEscrituraTable, ConectoresTable, EscrituraLevelCards, FormulasTable, PasosEscritura, RubricaTable, TareaTable } from "../escritura-components";
import { ESCRITURA_LEVELS, ESCRITURA_PATH, RUBRICA_MAX, escrituraClassIds, escrituraHub, escrituraLevelPages, tareasEscritas } from "../escritura";
import { DICTADOS_PATH } from "../dictados";
import { LECTURA_PATH } from "../lecturas";
import styles from "../../growth/growth.module.css";
import ele from "../material-ele.module.css";
import css from "../escritura.module.css";
import print from "../print.module.css";

export const metadata = eleMetadata(ESCRITURA_PATH, escrituraHub.title, escrituraHub.description);

const first = ESCRITURA_LEVELS[0];
const last = ESCRITURA_LEVELS[ESCRITURA_LEVELS.length - 1];

export default function EscrituraHubPage() {
  const dates = pageDates(ESCRITURA_PATH);
  // The catalog has no class called «writing»: the class beside the title is the A2 grammar class that ends in
  // written messages, and its button starts the free trial inside that class.
  const heroClass = heroClassFor(escrituraClassIds.A2, ESCRITURA_PATH);
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: ESCRITURA_PATH, name: escrituraHub.title, description: escrituraHub.description, about: ["expresión escrita en español", "tareas de escritura ELE", "corrección de textos", "español como lengua extranjera"], inLanguage: "es", dates })} />
          <JsonLd data={collectionPageSchema({ pathname: ESCRITURA_PATH, name: escrituraHub.title, description: escrituraHub.description, inLanguage: "es", about: ["expresión escrita ELE", "expresión escrita por nivel"], items: escrituraLevelPages.map((page) => ({ name: page.h1, href: page.path })) })} />
          <JsonLd data={faqPageSchema(escrituraHub.faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Expresión escrita", href: ESCRITURA_PATH }]} />
          <HeroWithClass lesson={heroClass}>
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Material ELE · Expresión escrita</p>
            <h1 className={styles.title}>{escrituraHub.h1}</h1>
            <Respuesta text={escrituraHub.answer} />
            <div className={`${styles.heroActions} ${print.noPrint}`}>
              <Link className={styles.primaryButton} href="#por-nivel">Elegir un nivel</Link>
              <Link className={styles.secondaryButton} href="#rubrica">Rúbrica para corregir</Link>
              <Link className={styles.secondaryButton} href="#conectores">Conectores por nivel</Link>
            </div>
            <ElePageDates dates={dates} />
          </section>
          </HeroWithClass>

          <Section id="por-nivel" title={`Expresión escrita por nivel, de ${first} a ${last}`} intro={`${tareasEscritas.length} tareas. Cada nivel tiene su página, con la situación de cada tarea, las frases útiles, el texto modelo y la lista para revisar.`}>
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr><th scope="col">Nivel</th><th scope="col">Tareas</th><th scope="col">Palabras</th><th scope="col">Tipos de texto</th><th scope="col">Gramática y conectores</th></tr></thead>
                <tbody>
                  {escrituraLevelPages.map((page) => <tr key={page.level}><th scope="row"><Link href={page.path}>Expresión escrita {page.level}</Link></th><td>{page.items.length}</td><td>{page.band[0]} a {page.band[1]}</td><td>{page.kinds}</td><td>{page.focus}</td></tr>)}
                </tbody>
              </table>
            </div>
          </Section>

          <div className={print.noPrint}><EleNewsletterInline source={ESCRITURA_PATH} /></div>

          {escrituraLevelPages.map((page) => (
            <Section key={page.level} id={page.slug} title={`Expresión escrita ${page.level}`} intro={page.can}>
              <TareaTable page={page} link />
              <p style={{ marginTop: 14 }}><Link className={styles.textLink} href={page.path}>Abrir las {page.items.length} tareas de {page.level} con sus textos modelo →</Link></p>
            </Section>
          ))}

          <div className={print.noPrint}><InlineProOffer path={ESCRITURA_PATH} trialReturnTo={heroClass?.lessonPath} /></div>

          <Section id="como-trabajar" title="Cómo trabajar la expresión escrita en clase" intro="La misma secuencia sirve para todos los niveles; cambian el tiempo de escritura y lo que se le pide al texto.">
            <PasosEscritura />
            <ul className={css.check} style={{ marginTop: 14 }}>
              {escrituraLevelPages.map((page) => <li key={page.level}><strong>{page.level} ({page.minutes}).</strong> {page.how}</li>)}
            </ul>
          </Section>

          <Section id="rubrica" title={`Rúbrica para corregir la expresión escrita: ${RUBRICA_MAX} puntos`} intro="Cuatro criterios, de uno a tres puntos cada uno. Sirve para todos los niveles, porque cada criterio se mide con lo que se espera de ese nivel.">
            <RubricaTable />
            <p className={css.note}>Un texto que no responde a la tarea no se puntúa en los otros criterios: primero se reescribe. Es una rúbrica de trabajo para la clase, no la escala de ningún examen oficial.</p>
          </Section>

          <Section id="codigo" title="Código de corrección para textos escritos" intro="En lugar de escribir la forma correcta, marca en el margen el tipo de error. El alumno busca el fallo en esa línea, lo corrige y vuelve a escribir el texto.">
            <CodigoEscrituraTable />
            <p className={css.note}>En A1 y A2 conviene marcar solo dos o tres tipos de error por texto, los de la gramática que se acaba de estudiar: un texto lleno de marcas desanima y no enseña más.</p>
          </Section>

          <Section id="conectores" title={`Conectores para escribir, por nivel (${first}–${last})`} intro="Lo que se le puede pedir a un texto de cada nivel. Cada nivel suma los suyos a los anteriores.">
            <ConectoresTable />
          </Section>

          <Section id="saludos" title="Saludos y despedidas de cartas y correos" intro="El registro se decide en la primera línea. Después del saludo van dos puntos y, después de la despedida, una coma.">
            <FormulasTable />
          </Section>

          <Section title="Antes de escribir, leer y escuchar" intro="Los textos de comprensión lectora son modelos de cada tipo de texto, y los dictados fijan la ortografía que después se necesita al escribir.">
            <div className={styles.cardGrid}>
              <Link className={styles.levelCard} href={LECTURA_PATH}><em>{first}–{last}</em><b>Comprensión lectora</b><span>Textos por nivel con preguntas y soluciones</span></Link>
              <Link className={styles.levelCard} href={DICTADOS_PATH}><em>{first}–{last}</em><b>Dictados en español</b><span>Textos cortos por nivel, con las pausas marcadas</span></Link>
            </div>
          </Section>

          <ListoParaClase path={ESCRITURA_PATH} lines={[
            `Expresión escrita en español: ${tareasEscritas.length} tareas de ${first} a ${last}.`,
            "1. Modelo (5 min): leer un texto del mismo tipo y subrayar lo que se puede reutilizar.",
            "2. Plan (5 min): una idea por cada punto de la tarea.",
            "3. Escribir (10 a 40 min): con el número de palabras a la vista.",
            "4. Revisar y reescribir: marcas en el margen con el código de corrección y el texto a limpio.",
          ]} />

          <Section title="Todos los niveles"><EscrituraLevelCards /></Section>
          <Section title="Preguntas frecuentes"><Faq items={escrituraHub.faq} /></Section>
          <p>Más material para la clase: <Link href={`${MATERIAL_ELE_PATH}/actividades`}>banco de actividades ELE</Link>, <Link href={`${MATERIAL_ELE_PATH}/guia/ejercicios-ele-con-soluciones`}>ejercicios ELE con soluciones</Link>, <Link href={`${MATERIAL_ELE_PATH}/prueba-de-nivel-de-espanol`}>prueba de nivel de español</Link> y <Link href="/descargas">descargas gratis en PDF</Link>.</p>
          <div className={print.noPrint}><EleBuyBand path={ESCRITURA_PATH} trialReturnTo={heroClass?.lessonPath} /></div>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
