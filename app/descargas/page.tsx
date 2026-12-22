import Link from "next/link";
import { Breadcrumbs, GrowthFooter, JsonLd } from "../growth/components";
import { breadcrumbSchema, collectionPageSchema } from "../growth/schema";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata } from "../material-ele/components";
import { Respuesta } from "../material-ele/ListoParaClase";
import { DESCARGAS_DATE, DESCARGAS_PATH, DESCARGAS_UPDATED, descargaDate, descargaPath, descargas } from "./data";
import styles from "../growth/growth.module.css";

const title = "Descargas gratis para profesores de ELE (PDF, CC BY) | SpanishCue";
const description = `${descargas.length} PDF gratis para clase de español: ejercicios con soluciones, prueba de nivel, comprensión lectora y auditiva, conversación y material de Navidad, Reyes, San Valentín y Carnaval.`;
export const metadata = eleMetadata(DESCARGAS_PATH, title, description, "/descargas/og-descargas.jpg");
const dates = { datePublished: DESCARGAS_DATE, dateModified: DESCARGAS_UPDATED };
/** Newest first: the seasonal material and the last additions lead the page. */
const ordered = [...descargas].sort((a, b) => descargaDate(b).localeCompare(descargaDate(a)));

export default function DescargasPage() {
  const crumbs = [{ name: "SpanishCue", href: "/" }, { name: "Descargas", href: DESCARGAS_PATH }];
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={collectionPageSchema({ pathname: DESCARGAS_PATH, name: title, description, inLanguage: "es", items: ordered.map((item) => ({ name: item.h1, href: descargaPath(item) })) })} />
          <JsonLd data={breadcrumbSchema(crumbs)} />
          <EleTopbar />
          <Breadcrumbs items={crumbs} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>PDF gratis · Creative Commons BY 4.0</p>
            <h1 className={styles.title}>Descargas gratis para profesores de ELE</h1>
            <Respuesta text={`${descargas.length} PDF gratis de SpanishCue para preparar clases de español: un cuaderno de 51 ejercicios con soluciones, una prueba de nivel de A1 a C1, 20 textos de comprensión lectora con preguntas, las hojas de 12 audios de comprensión auditiva, 35 actividades y 200 preguntas de conversación, una checklist para preparar una clase en 10 minutos y material de Navidad, Reyes Magos, Año Nuevo, San Valentín y Carnaval. Tienen licencia CC BY, así que puedes compartirlos y adaptarlos citando a SpanishCue.`} />
            <ElePageDates dates={dates} />
          </section>
          <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", marginBottom: 32 }}>
            {ordered.map((item) => (
              <Link key={item.slug} href={descargaPath(item)} className={styles.panel} style={{ textDecoration: "none" }}>
                <img src={item.og} alt={item.h1} width={1200} height={630} style={{ width: "100%", height: "auto", borderRadius: 12 }} loading="lazy" />
                <h2 style={{ fontSize: 22, margin: "12px 0 6px" }}>{item.h1}</h2>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
          <p><Link className={styles.textLink} href="/infografias">También: infografías CC BY para clase de español</Link></p>
          <EleBuyBand />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
