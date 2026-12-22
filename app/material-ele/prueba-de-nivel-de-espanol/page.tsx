import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../growth/components";
import { faqPageSchema, learningResourceSchema, webPageSchema } from "../../growth/schema";
import InlineProOffer from "../../marketing/InlineProOffer";
import ChoiceQuiz from "../../mini-apps/ChoiceQuiz";
import { isPrunedNoindexPath, isPrunedPath } from "../../seo-prune";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata } from "../components";
import { MATERIAL_ELE_PATH, eleLevels } from "../data";
import { pageDates } from "../indice";
import { ListoParaClase, Respuesta } from "../ListoParaClase";
import { EleNewsletterInline } from "../PopularLinks";
import ShareSnippet from "../ShareSnippet";
import { lecturaLevelBySlug } from "../lecturas";
import { temaLevelPageByPath } from "../temas";
import { NIVEL_BLOCK_SIZE, NIVEL_LEVELS, NIVEL_OG, NIVEL_PASS, NIVEL_PATH, nivelBlocks, nivelFirstNumber, nivelItemCount, nivelOral, nivelPage, nivelQuiz, nivelResults, nivelWriting, type NivelLevel } from "../prueba-nivel";
import styles from "../../growth/growth.module.css";
import ele from "../material-ele.module.css";
import css from "../lectura.module.css";
import print from "../print.module.css";

export const metadata = eleMetadata(NIVEL_PATH, nivelPage.title, nivelPage.description, NIVEL_OG);

const first = NIVEL_LEVELS[0];
const last = NIVEL_LEVELS[NIVEL_LEVELS.length - 1];
const open = (path: string) => !isPrunedPath(path) && !isPrunedNoindexPath(path);

/** What a teacher opens once the level is known: the level guide, its reading texts and its listening audios. */
function materialFor(level: NivelLevel) {
  const slug = level.toLowerCase();
  const guide = eleLevels.find((page) => page.code === level);
  const reading = lecturaLevelBySlug.get(slug);
  const listening = `${MATERIAL_ELE_PATH}/formatos/comprension-auditiva/${slug}`;
  return {
    guide: guide && open(guide.path) ? guide.path : null,
    reading: reading && open(reading.path) ? reading.path : null,
    listening: temaLevelPageByPath.has(listening) && open(listening) ? listening : null,
  };
}

const firstClass = [
  { href: `${MATERIAL_ELE_PATH}/plantillas/primera-clase-analisis-de-necesidades`, label: "Ficha de primera clase y análisis de necesidades", note: "Las preguntas sobre objetivos, tiempo y experiencia que completan la prueba" },
  { href: `${MATERIAL_ELE_PATH}/guia/clase-de-prueba-de-espanol-online`, label: "Clase de prueba de español online", note: "Cómo repartir los minutos de la primera clase con un alumno nuevo" },
  { href: "/clase-de-nivelacion", label: "Clase de nivelación", note: "Una primera clase completa para compartir en pantalla, con ficha del alumno" },
].filter((link) => open(link.href));

export default function PruebaDeNivelPage() {
  const dates = pageDates(NIVEL_PATH);
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: NIVEL_PATH, name: nivelPage.title, description: nivelPage.description, about: ["prueba de nivel de español", "test de nivel de español para extranjeros", "español como lengua extranjera", "MCER"], inLanguage: "es", educationalLevel: `${first}–${last}`, image: NIVEL_OG, dates })} />
          <JsonLd data={learningResourceSchema({ pathname: NIVEL_PATH, name: nivelPage.title, description: nivelPage.description, learningResourceType: "prueba de nivel", interactivityType: "active", educationalLevel: `${first}–${last}`, teaches: nivelBlocks.map((block) => `${block.level}: ${block.covers}`) })} />
          <JsonLd data={faqPageSchema(nivelPage.faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Prueba de nivel", href: NIVEL_PATH }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Material ELE · Prueba de nivel</p>
            <h1 className={styles.title}>{nivelPage.h1}</h1>
            <Respuesta text={nivelPage.answer} />
            <p className={styles.lead}>Sirve para colocar a un alumno nuevo antes de la primera clase o durante la clase de prueba. La parte escrita dura de {nivelPage.minutes} y se corrige por bloques de {NIVEL_BLOCK_SIZE} preguntas.</p>
            <div className={`${styles.heroActions} ${print.noPrint}`}>
              <Link className={styles.primaryButton} href="#pdf">Descargar la prueba en PDF</Link>
              <Link className={styles.secondaryButton} href={`#${first.toLowerCase()}`}>Empezar por el bloque {first}</Link>
              <Link className={styles.secondaryButton} href="#resultado">Cómo se corrige</Link>
            </div>
            <ElePageDates dates={dates} />
          </section>

          <Section id="partes" title="Cómo se hace la prueba de nivel, paso a paso" intro={`${nivelItemCount} frases de opción múltiple, una entrevista oral y una tarea escrita. La parte de opción múltiple se puede enviar antes de la primera clase.`}>
            <div className={styles.panel}>
              <ol style={{ listStyle: "decimal" }}>
                <li><strong>Opción múltiple ({nivelPage.minutes}).</strong> El alumno completa cada frase con una de las tres opciones, del bloque {first} al {last}, sin diccionario y sin ayuda.</li>
                <li><strong>Corrección por bloques.</strong> Cuenta los aciertos de cada bloque de {NIVEL_BLOCK_SIZE}. Con {NIVEL_PASS} o más, el bloque está superado.</li>
                <li><strong>Entrevista oral (10 minutos).</strong> Dos preguntas del nivel que salió en la parte escrita y dos del siguiente, para ver hasta dónde llega hablando.</li>
                <li><strong>Tarea escrita (10 a 15 minutos).</strong> Un texto corto del tramo que le corresponde. Se puede dejar para casa.</li>
              </ol>
            </div>
            <p>Con un principiante no hace falta llegar al final: si falla la mayoría de un bloque, puede parar ahí.</p>
          </Section>

          <Section id="resultado" title="Cómo interpretar el resultado: tabla de niveles" intro={`El nivel de entrada es el primer bloque con menos de ${NIVEL_PASS} aciertos.`}>
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr><th scope="col">Primer bloque no superado</th><th scope="col">Nivel de entrada</th><th scope="col">Por dónde empezar</th></tr></thead>
                <tbody>
                  {nivelResults.map((result) => {
                    const guide = result.failed ? materialFor(result.failed).guide : null;
                    return (
                      <tr key={result.start}>
                        <th scope="row">{result.failed ? `Bloque ${result.failed}` : "Ninguno: supera los cinco"}</th>
                        <td>{guide ? <Link className={styles.textLink} href={guide}>{result.start}</Link> : result.start}</td>
                        <td>{result.note}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p style={{ marginTop: 14 }}>Cada pregunta tiene tres opciones, así que llegar a {NIVEL_PASS} aciertos de {NIVEL_BLOCK_SIZE} por azar ocurre menos de 2 veces de cada 100. Si la entrevista o la tarea escrita quedan claramente por debajo del resultado, empieza un nivel antes: es más fácil subir a un alumno que bajarlo.</p>
          </Section>

          <div id="pdf" className={print.noPrint}><EleNewsletterInline source={NIVEL_PATH} /></div>

          {nivelBlocks.map((block, index) => {
            const from = nivelFirstNumber(block.level);
            const material = materialFor(block.level);
            return (
              <div key={block.level}>
                <Section id={block.level.toLowerCase()} title={`Prueba de nivel ${block.level}: preguntas ${from} a ${from + block.items.length - 1}`} intro={`Mide: ${block.covers}`}>
                  <div className={css.task}>
                    <p>Pulsa la opción que completa cada frase. El bloque está superado con {NIVEL_PASS} aciertos o más.</p>
                    <ChoiceQuiz items={nivelQuiz(block)} start={from} />
                  </div>
                  <p>
                    Con menos de {NIVEL_PASS} aciertos, el nivel de entrada es {block.level}
                    {material.guide ? <>: <Link className={styles.textLink} href={material.guide}>material ELE de {block.level}</Link></> : null}
                    {material.reading ? <>, <Link className={styles.textLink} href={material.reading}>comprensión lectora {block.level}</Link></> : null}
                    {material.listening ? <> y <Link className={styles.textLink} href={material.listening}>comprensión auditiva {block.level}</Link></> : null}.
                  </p>
                </Section>
                {index === 1 ? <div className={print.noPrint}><InlineProOffer path={NIVEL_PATH} /></div> : null}
              </div>
            );
          })}

          <Section id="oral" title="Prueba oral: entrevista de 10 minutos por niveles" intro="Empieza por las preguntas del nivel que salió en la parte escrita. Si responde con soltura, sube un nivel; si se bloquea, baja uno.">
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr><th scope="col">Nivel</th><th scope="col">Preguntas</th><th scope="col">Qué escuchar</th></tr></thead>
                <tbody>
                  {nivelOral.map((row) => <tr key={row.level}><th scope="row">{row.level}</th><td>{row.questions.map((question) => <span key={question} style={{ display: "block" }}>{question}</span>)}</td><td>{row.listen}</td></tr>)}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="escrita" title="Prueba escrita: una tarea por tramo" intro="Elige la tarea del tramo que salió en la parte de opción múltiple. Sin diccionario ni traductor.">
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr><th scope="col">Tramo</th><th scope="col">Extensión</th><th scope="col">Tarea</th><th scope="col">Qué mirar</th></tr></thead>
                <tbody>
                  {nivelWriting.map((row) => <tr key={row.band}><th scope="row">{row.band}</th><td>{row.words}</td><td>{row.task}</td><td>{row.look}</td></tr>)}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="despues" title="Después de la prueba: material para cada nivel" intro="Con el nivel de entrada decidido, estas páginas tienen las clases, los textos y los audios para empezar.">
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr><th scope="col">Nivel</th><th scope="col">Clases y actividades</th><th scope="col">Lectura</th><th scope="col">Audio</th></tr></thead>
                <tbody>
                  {NIVEL_LEVELS.map((level) => {
                    const material = materialFor(level);
                    return (
                      <tr key={level}>
                        <th scope="row">{level}</th>
                        <td>{material.guide ? <Link className={styles.textLink} href={material.guide}>Material ELE {level}</Link> : "—"}</td>
                        <td>{material.reading ? <Link className={styles.textLink} href={material.reading}>Comprensión lectora {level}</Link> : "—"}</td>
                        <td>{material.listening ? <Link className={styles.textLink} href={material.listening}>Comprensión auditiva {level}</Link> : "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {firstClass.length ? (
              <div className={styles.cardGrid} style={{ marginTop: 18 }}>
                {firstClass.map((link) => <Link className={styles.levelCard} key={link.href} href={link.href}><em>Primera clase</em><b>{link.label}</b><span>{link.note}</span></Link>)}
              </div>
            ) : null}
          </Section>

          <ListoParaClase path={NIVEL_PATH} lines={[
            `Prueba de nivel de español: ${nivelItemCount} preguntas de ${first} a ${last}, entrevista oral y tarea escrita.`,
            `1. El alumno responde los bloques en orden, sin diccionario (${nivelPage.minutes}).`,
            `2. Corrige por bloques de ${NIVEL_BLOCK_SIZE}: superado con ${NIVEL_PASS} aciertos o más.`,
            `3. Nivel de entrada: el primer bloque con menos de ${NIVEL_PASS} aciertos.`,
            "4. La entrevista oral y la tarea escrita confirman o ajustan el resultado.",
          ]} />

          <Section title="Preguntas frecuentes"><Faq items={nivelPage.faq} /></Section>
          <p>Más material para la clase: <Link href={`${MATERIAL_ELE_PATH}/guia/ejercicios-ele-con-soluciones`}>ejercicios ELE con soluciones</Link>, <Link href={`${MATERIAL_ELE_PATH}/comprension-lectora`}>comprensión lectora por nivel</Link> y <Link href="/descargas">descargas gratis en PDF</Link>.</p>
          <div className={print.noPrint}><Section title="Compartir"><ShareSnippet path={NIVEL_PATH} title="Prueba de nivel de español: test A1–C1 con soluciones" description={nivelPage.description} /></Section></div>
          <div className={print.noPrint}><EleBuyBand path={NIVEL_PATH} /></div>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
