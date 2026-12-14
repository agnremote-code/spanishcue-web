import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../growth/components";
import { TEAM_PATH, articleSchema, datasetSchema, faqPageSchema } from "../../growth/schema";
import { EleTopbar } from "../../material-ele/components";
import { MATERIAL_ELE_PATH } from "../../material-ele/data";
import { canonicalUrl } from "../../seo";
import { PACKS_PATH } from "../../lesson-packs";
import {
  CATALOGO_CSV_PATH,
  CATALOGO_LEVELS,
  CATALOGO_PATH,
  CERVANTES_2025,
  FICHAS_GRATIS_PATH,
  byCategoryLevel,
  catalogTotal,
  catalogoDates,
  fichasGratisByLevel,
  freeTotal,
  levelTotals,
  packClassTotal,
  packRows,
  singleClassPrice,
} from "../catalogo";
import { DATOS_PATH } from "../informes";
import styles from "../../growth/growth.module.css";

const grammar = byCategoryLevel.find((row) => row.category === "Gramática")!;
const conversation = byCategoryLevel.find((row) => row.category === "Conversación")!;
const fichasTotal = fichasGratisByLevel.reduce((sum, row) => sum + row.count, 0);
const h1 = "SpanishCue en cifras: clases por nivel, packs y fichas gratis";
const title = `SpanishCue en cifras: ${catalogTotal} clases ELE por nivel y categoría`;
const description = `Datos propios del catálogo de SpanishCue: ${catalogTotal} clases de ELE (${grammar.total} de gramática, ${conversation.total} de conversación), cuántas hay por nivel A0–C2, qué trae cada pack y ${fichasTotal} fichas gratis. Con CSV.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl(CATALOGO_PATH) },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonicalUrl(CATALOGO_PATH), type: "article" },
};

const faq = [
  {
    question: "¿Cuántas clases tiene SpanishCue?",
    answer: `${catalogTotal} clases de español listas para dar: ${grammar.total} de gramática, ${conversation.total} de conversación y el resto de escucha, fonética y vocabulario. ${freeTotal} se pueden abrir gratis con una cuenta.`,
  },
  {
    question: "¿Qué nivel cubre cada pack de gramática?",
    answer: `Cada pack abre todas las clases PRO de gramática de un nivel: ${packRows.map((row) => `${row.level}, ${row.classes}`).join("; ")}. Cuesta ${packRows[0].price} un solo pago, sin suscripción.`,
  },
  {
    question: "¿Cuántos profesores de ELE hay en el mundo?",
    answer: `No hay una cifra oficial publicada de profesores. Lo que sí publica el Instituto Cervantes (Informe 2025) es que hay ${CERVANTES_2025.learners} estudiantes de español como lengua extranjera, un ${CERVANTES_2025.learnersGrowth} más que el año anterior.`,
  },
  {
    question: "¿Puedo citar estos datos?",
    answer: "Sí, con un enlace a esta página (licencia CC BY 4.0). Las cifras salen del catálogo publicado el día de la fecha y el CSV tiene las mismas tablas.",
  },
];

export default function CatalogoEnCifrasPage() {
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={articleSchema({ pathname: CATALOGO_PATH, headline: h1, description, dates: catalogoDates, inLanguage: "es", about: ["material ELE", "clases de español por nivel", "MCER", "packs de gramática"] })} />
          <JsonLd
            data={datasetSchema({
              pathname: CATALOGO_PATH,
              name: "Catálogo de SpanishCue en cifras (diciembre de 2026)",
              description: `Clases de español de SpanishCue por categoría y nivel MCER (${catalogTotal} en total), clases incluidas en cada pack de gramática y fichas completas gratis por nivel, a fecha del 3 de diciembre de 2026.`,
              temporalCoverage: catalogoDates.datePublished,
              variableMeasured: ["categoría", "nivel MCER", "número de clases", "clases gratis", "clases por pack", "fichas gratis"],
              csvPath: CATALOGO_CSV_PATH,
              keywords: ["material ELE", "clases de español", "A1", "B1", "C2", "packs de gramática", "fichas ELE gratis"],
              dates: catalogoDates,
            })}
          />
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Datos", href: DATOS_PATH }, { name: h1, href: CATALOGO_PATH }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Datos de SpanishCue · Catálogo</p>
            <h1 className={styles.title}>{h1}</h1>
            <p className={styles.lead}>
              <strong>SpanishCue tiene {catalogTotal} clases de español listas para dar en clase:</strong> {grammar.total} de gramática de A1 a C2,{" "}
              {conversation.total} de conversación de A0 a C2 y el resto de escucha, fonética y vocabulario. Los {packRows.length} packs de gramática
              abren {packClassTotal} clases y hay {fichasTotal} fichas completas gratis, sin cuenta.
            </p>
            <p>
              Cifras sacadas del catálogo publicado el 3 de diciembre de 2026, no estimadas. Por <Link className={styles.textLink} href={TEAM_PATH}>Ale</Link>,
              profesor de ELE.
            </p>
          </section>

          <Section title="Clases por categoría y nivel" intro="Cada familia de conversación con versiones por nivel cuenta una vez, en su nivel principal, igual que en la biblioteca.">
            <div className={`${styles.panel} ${styles.tableWrap}`}>
              <table>
                <caption>Clases de SpanishCue por categoría y nivel MCER</caption>
                <thead>
                  <tr><th scope="col">Categoría</th>{CATALOGO_LEVELS.map((level) => <th key={level} scope="col">{level}</th>)}<th scope="col">Total</th><th scope="col">Gratis</th></tr>
                </thead>
                <tbody>
                  {byCategoryLevel.map((row) => (
                    <tr key={row.category}><th scope="row">{row.category}</th>{row.levels.map((count, index) => <td key={CATALOGO_LEVELS[index]}>{count}</td>)}<td>{row.total}</td><td>{row.free}</td></tr>
                  ))}
                  <tr><th scope="row">Total</th>{levelTotals.map((count, index) => <td key={CATALOGO_LEVELS[index]}>{count}</td>)}<td>{catalogTotal}</td><td>{freeTotal}</td></tr>
                </tbody>
              </table>
            </div>
            <div className={styles.prose}>
              <p>
                La gramática está repartida casi por igual entre A1 y C1 (de {Math.min(...grammar.levels.slice(1, 6))} a {Math.max(...grammar.levels.slice(1, 6))} clases por
                nivel). La conversación se concentra en los primeros niveles: {conversation.levels[0] + conversation.levels[1]} de sus {conversation.total} clases
                son de A0 o A1.
              </p>
            </div>
          </Section>

          <Section id="packs" title="Qué trae cada pack de gramática" intro={`Un pago único por nivel. Una clase suelta cuesta ${singleClassPrice}.`}>
            <div className={`${styles.panel} ${styles.tableWrap}`}>
              <table>
                <caption>Packs de gramática de SpanishCue por nivel</caption>
                <thead><tr><th scope="col">Pack</th><th scope="col">Clases</th><th scope="col">Precio</th><th scope="col">Por clase</th></tr></thead>
                <tbody>
                  {packRows.map((row) => (
                    <tr key={row.level}><th scope="row"><Link className={styles.textLink} href={row.path}>{row.name}</Link></th><td>{row.classes}</td><td>{row.price}</td><td>{row.perClass}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={styles.prose}>
              <p>
                Cada pack incluye todas las clases PRO de gramática de su nivel, con el PDF del tema. Las clases gratis no entran porque ya se abren sin
                pagar. Más detalle en <Link className={styles.textLink} href={PACKS_PATH}>la página de los packs</Link>.
              </p>
            </div>
          </Section>

          <Section title="Fichas completas gratis por nivel" intro="Teoría, errores típicos, ejercicios con soluciones y conversación, sin cuenta ni pago.">
            <div className={`${styles.panel} ${styles.tableWrap}`}>
              <table>
                <caption>Fichas ELE completas y gratis por nivel</caption>
                <thead><tr><th scope="col">Nivel</th><th scope="col">Fichas</th></tr></thead>
                <tbody>
                  {fichasGratisByLevel.map((row) => <tr key={row.level}><th scope="row">{row.level}</th><td>{row.count}</td></tr>)}
                  <tr><th scope="row">Total</th><td>{fichasTotal}</td></tr>
                </tbody>
              </table>
            </div>
            <div className={styles.prose}>
              <p>Están todas en <Link className={styles.textLink} href={FICHAS_GRATIS_PATH}>fichas ELE completas para imprimir</Link>.</p>
            </div>
          </Section>

          <Section title="El contexto: cuánta gente estudia español">
            <div className={styles.prose}>
              <p>
                Según el Instituto Cervantes, en 2025 hay <strong>{CERVANTES_2025.learners} estudiantes de español</strong> como lengua extranjera, un{" "}
                {CERVANTES_2025.learnersGrowth} más que el año anterior, y {CERVANTES_2025.potentialSpeakers} usuarios potenciales del idioma
                ({CERVANTES_2025.nativeSpeakers} con dominio nativo). Fuente:{" "}
                <a className={styles.textLink} href={CERVANTES_2025.url} rel="noopener">{CERVANTES_2025.title}</a>.
              </p>
              <p>
                ¿Cuántos profesores de ELE hay? El informe no publica una cifra mundial de profesores y no conocemos ninguna fuente fiable que la tenga, así
                que no damos un número.
              </p>
            </div>
          </Section>

          <Section title="Cómo se hizo">
            <div className={styles.panel}>
              <ul>
                <li><b>Fuente.</b> El catálogo de clases publicado en spanishcue.com el 3 de diciembre de 2026. Las tablas se calculan desde ese catálogo, no a mano.</li>
                <li><b>Cómo contamos.</b> Cada clase cuenta en su nivel principal. Las clases de conversación con una versión por nivel cuentan una vez, como en la biblioteca.</li>
                <li><b>Gratis.</b> Clases que se abren con una cuenta gratuita, sin pagar.</li>
                <li><b>Límites.</b> Son datos de un solo catálogo y cambian cuando se publican clases nuevas; la fecha de esta página dice a qué día corresponden.</li>
                <li><b>Descarga.</b> <a className={styles.textLink} href={CATALOGO_CSV_PATH} download>CSV con las tres tablas</a> (licencia CC BY 4.0: cita con enlace a esta página).</li>
              </ul>
            </div>
          </Section>

          <Section title="Preguntas frecuentes">
            <Faq items={faq} />
          </Section>
          <div className={styles.prose}>
            <p><Link className={styles.textLink} href={DATOS_PATH}>Más informes con datos de SpanishCue</Link>.</p>
          </div>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
