import Link from "next/link";
import { Breadcrumbs, GrowthFooter, JsonLd, Section } from "../growth/components";
import { breadcrumbSchema, collectionPageSchema } from "../growth/schema";
import { EleBuyBand, EleTopbar, ElePageDates, eleMetadata } from "../material-ele/components";
import { Respuesta } from "../material-ele/ListoParaClase";
import { COMPARATIVAS_CHECKED, COMPARATIVAS_DATE, COMPARATIVAS_PATH, PACK_VS_SUB_PATH, comparativaPath, comparativas, dimensions, others, spanishcue } from "./data";
import { metodoPages, metodoPath } from "./metodos";
import styles from "../growth/growth.module.css";
import ele from "../material-ele/material-ele.module.css";

const title = "Comparativas de material para profesores de español | SpanishCue";
const description = "SpanishCue frente a Twinkl, TpT, Wordwall, Liveworksheets, Señor Wooly y Rockalingua: formato, público, quién crea el contenido y qué hay gratis, en una tabla.";
export const metadata = eleMetadata(COMPARATIVAS_PATH, title, description);
const dates = { datePublished: COMPARATIVAS_DATE, dateModified: COMPARATIVAS_DATE };
const answer = `Siete sitios de material para profesores de español comparados en ${dimensions.length} dimensiones reales: qué es cada uno, para quién, en qué formato, quién crea el contenido, cómo se paga y qué hay gratis.`;

/** Hub of the comparison pages (../comparativas/data.ts): one table with every site, then the pages. */
export default function ComparativasPage() {
  const sites = [spanishcue, ...others];
  const crumbs = [{ name: "SpanishCue", href: "/" }, { name: "Comparativas", href: COMPARATIVAS_PATH }];
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={collectionPageSchema({ pathname: COMPARATIVAS_PATH, name: title, description, inLanguage: "es", items: [...comparativas.map((page) => ({ name: page.h1, href: comparativaPath(page) })), { name: "Pack de gramática o suscripción", href: PACK_VS_SUB_PATH }] })} />
          <JsonLd data={breadcrumbSchema(crumbs)} />
          <EleTopbar />
          <Breadcrumbs items={crumbs} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Comparativas para profesores de ELE</p>
            <h1 className={styles.title}>Comparativas de material para profesores de español</h1>
            <Respuesta text={answer} />
            <ElePageDates dates={dates} />
          </section>
          <Section title="Todos los sitios, en una tabla" intro={`Datos de las páginas públicas de cada sitio el ${COMPARATIVAS_CHECKED}, sin precios porque cambian. Todos son proyectos independientes y marcas de sus propietarios.`}>
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr><th scope="col">Sitio</th>{dimensions.filter((d) => d.key !== "que").map((d) => <th key={d.key} scope="col">{d.label}</th>)}</tr></thead>
                <tbody>
                  {sites.map((site) => (
                    <tr key={site.key}><th scope="row">{site.name}</th>{dimensions.filter((d) => d.key !== "que").map((d) => <td key={d.key}>{site.facts[d.key]}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
          <Section title="SpanishCue frente a cada sitio">
            <ul>{comparativas.filter((page) => page.kind === "vs").map((page) => <li key={page.slug}><Link className={styles.textLink} href={comparativaPath(page)}>{page.h1}</Link></li>)}</ul>
          </Section>
          <Section title="Alternativas">
            <ul>
              {comparativas.filter((page) => page.kind === "alternativas").map((page) => <li key={page.slug}><Link className={styles.textLink} href={comparativaPath(page)}>{page.h1}</Link></li>)}
              <li><Link className={styles.textLink} href="/alternativa-a-profedeele">Alternativa a ProfeDeELE</Link></li>
              <li><Link className={styles.textLink} href="/mejor-material-para-profesores-de-ele">El mejor material para profesores de ELE, según cómo das clase</Link></li>
            </ul>
          </Section>
          <Section title="Planes de SpanishCue">
            <ul><li><Link className={styles.textLink} href={PACK_VS_SUB_PATH}>Pack de gramática o suscripción: ¿qué conviene a un profesor de español?</Link></li></ul>
          </Section>
          <Section title="SpanishCue frente a otras formas de preparar clase">
            <ul>{metodoPages.map((page) => <li key={page.slug}><Link className={styles.textLink} href={metodoPath(page)}>{page.h1}</Link></li>)}</ul>
          </Section>
          <EleBuyBand />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
