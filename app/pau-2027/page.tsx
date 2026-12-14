import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../growth/components";
import { articleSchema, breadcrumbSchema, datasetSchema, faqPageSchema } from "../growth/schema";
import { EleTopbar, ElePageDates, eleMetadata } from "../material-ele/components";
import { ListoParaClase, Respuesta } from "../material-ele/ListoParaClase";
import { PAU_CHECKED, PAU_CSV_PATH, PAU_MODIFIED, PAU_PATH, PAU_PUBLISHED, lenguaStructures, pauCalendar, pauModels, pauPending } from "./data";
import styles from "../growth/growth.module.css";
import ele from "../material-ele/material-ele.module.css";

const title = "PAU 2027 (EBAU, Selectividad): fechas por comunidad y examen de Lengua | SpanishCue";
const h1 = "PAU 2027 (EBAU, Selectividad): fechas por comunidad y examen de Lengua";
const description = "Fechas oficiales de la PAU 2027 en las comunidades que ya las publicaron, las que faltan y cómo es el examen de Lengua Castellana y Literatura II. Con fuentes y CSV.";
export const metadata = eleMetadata(PAU_PATH, title, description);
const dates = { datePublished: PAU_PUBLISHED, dateModified: PAU_MODIFIED };
const answer = `La PAU 2027 ordinaria será a principios de junio: del 1 al 3 o al 4 de junio de 2027 en las ${pauCalendar.length} comunidades con fechas publicadas, y la extraordinaria entre finales de junio y julio. ${pauPending.length} comunidades aún no las publicaron.`;

const faq = [
  { question: "¿Es lo mismo PAU, EBAU, EvAU y Selectividad?", answer: "Sí. Es la prueba de acceso a la universidad en España. Desde el Real Decreto 534/2024 se llama PAU en todas las comunidades, aunque se siguen usando EBAU, EvAU y Selectividad." },
  { question: "¿Cuántas convocatorias tiene la PAU 2027?", answer: "Dos: una ordinaria y una extraordinaria, como fija el artículo 16 del Real Decreto 534/2024. Cada comunidad elige sus días dentro de los plazos del Ministerio." },
  { question: "¿Cuándo publican las fechas las comunidades que faltan?", answer: `No hay una fecha común. Esta página se revisa y muestra la última consulta (${PAU_CHECKED}); la fuente oficial es siempre la web de la universidad o la comisión organizadora de cada comunidad.` },
  { question: "¿La ortografía baja la nota en Lengua?", answer: "Sí. En el modelo homogeneizado los errores de ortografía y de expresión pueden restar hasta un punto, según informó El Español el 10/10/2026. Cada comunidad publica sus criterios de corrección." },
];

/** Dated dossier for teachers who prepare Bachillerato students: every figure with its source, plus a CSV. */
export default function Pau2027Page() {
  const crumbs = [{ name: "SpanishCue", href: "/" }, { name: "Datos", href: "/datos" }, { name: "PAU 2027", href: PAU_PATH }];
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={articleSchema({ pathname: PAU_PATH, headline: h1, description, dates, about: ["PAU 2027", "EBAU", "Selectividad", "Lengua Castellana y Literatura II"] })} />
          <JsonLd data={datasetSchema({ pathname: PAU_PATH, name: "Calendario de la PAU 2027 por comunidad autónoma", description: "Fechas de las convocatorias ordinaria y extraordinaria de la PAU 2027 publicadas por cada comunidad, con la fuente de cada fila.", temporalCoverage: "2027-06/2027-07", variableMeasured: ["convocatoria ordinaria", "convocatoria extraordinaria"], csvPath: PAU_CSV_PATH, keywords: ["PAU 2027", "EBAU 2027", "Selectividad 2027"], dates })} />
          <JsonLd data={breadcrumbSchema(crumbs)} />
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar />
          <Breadcrumbs items={crumbs} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Dossier con fuentes · consultado el {PAU_CHECKED}</p>
            <h1 className={styles.title}>{h1}</h1>
            <Respuesta text={answer} />
            <ElePageDates dates={dates} />
          </section>

          <Section id="fechas" title="Fechas publicadas de la PAU 2027" intro="Solo fechas que publicó una universidad, una comisión organizadora o un medio que cita la fuente oficial. Confírmalas siempre en la web de tu comunidad.">
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr><th scope="col">Comunidad</th><th scope="col">Ordinaria</th><th scope="col">Extraordinaria</th><th scope="col">Fuente</th></tr></thead>
                <tbody>
                  {pauCalendar.map((row) => (
                    <tr key={row.community}><th scope="row">{row.community}</th><td>{row.ordinary}</td><td>{row.extraordinary}</td><td><a className={styles.textLink} href={row.source.url} rel="nofollow noopener" target="_blank">{row.source.name}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={styles.footnote}>Descarga la tabla en CSV, con la fuente de cada fila: <a className={styles.textLink} href={PAU_CSV_PATH} download>pau-2027-fechas.csv</a> (licencia CC BY 4.0).</p>
          </Section>

          <Section title="Comunidades sin fechas publicadas">
            <p>{pauPending.join(", ")}. Según El Español (10/10/2026), aún no habían publicado su calendario oficial. Ya habían publicado modelos de examen de 2027: {pauModels.join(", ")}.</p>
          </Section>

          <Section id="lengua" title="El examen de Lengua Castellana y Literatura II" intro="La estructura cambia según la comunidad. Estos son dos ejemplos documentados; la referencia es el modelo oficial de tu universidad.">
            <ul>
              {lenguaStructures.map((item) => <li key={item.where}><strong>{item.where}.</strong> {item.parts} Fuente: <a className={styles.textLink} href={item.source.url} rel="nofollow noopener" target="_blank">{item.source.name}</a>.</li>)}
              <li><strong>Ortografía y expresión.</strong> Los errores pueden restar hasta un punto en el modelo homogeneizado (El Español, 10/10/2026).</li>
            </ul>
          </Section>

          <ListoParaClase path={PAU_PATH} title="Listo para clase: repaso de Lengua para la PAU" lines={[
            "1. Calendario (5 min): busca la fecha de tu comunidad en la tabla y cuenta las semanas que faltan",
            "2. Estructura (10 min): reparte los puntos del modelo de tu universidad entre las partes del examen",
            "3. Comentario (20 min): un texto de 250–300 palabras; tema, tipo de texto y rasgos lingüísticos",
            "4. Ortografía (10 min): diez frases con hay/ahí/ay, haber/a ver, porque/por qué; corrige y justifica",
            "5. Cierre (5 min): cada alumno anota sus tres errores más frecuentes para la próxima sesión",
          ]} />

          <Section title="Material para repasar">
            <ul>
              <li><Link className={styles.textLink} href="/dudas-del-espanol">Dudas frecuentes del español con ejercicio: haber o a ver, porque o por qué, hecho o echo</Link></li>
              <li><Link className={styles.textLink} href="/indicativo-o-subjuntivo">Indicativo o subjuntivo, expresión por expresión</Link></li>
              <li><Link className={styles.textLink} href="/datos">Otros informes con datos de SpanishCue</Link></li>
            </ul>
          </Section>

          <Section title="Preguntas frecuentes">
            <Faq items={faq} />
          </Section>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
