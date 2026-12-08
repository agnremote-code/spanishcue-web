import Link from "next/link";
import { Breadcrumbs, GrowthFooter, JsonLd } from "../growth/components";
import { breadcrumbSchema, collectionPageSchema } from "../growth/schema";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata } from "../material-ele/components";
import { Respuesta } from "../material-ele/ListoParaClase";
import { DESCARGAS_DATE, DESCARGAS_PATH, descargaPath, descargas } from "./data";
import styles from "../growth/growth.module.css";

const title = "Descargas gratis para profesores de ELE (PDF, CC BY) | SpanishCue";
const description = "PDF gratis para clase de español: 35 actividades de conversación por nivel, 200 preguntas de conversación A1–C2 y una checklist para preparar clase en 10 minutos.";
export const metadata = eleMetadata(DESCARGAS_PATH, title, description, "/descargas/og-descargas.jpg");
const dates = { datePublished: DESCARGAS_DATE, dateModified: DESCARGAS_DATE };

export default function DescargasPage() {
  const crumbs = [{ name: "SpanishCue", href: "/" }, { name: "Descargas", href: DESCARGAS_PATH }];
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={collectionPageSchema({ pathname: DESCARGAS_PATH, name: title, description, inLanguage: "es", items: descargas.map((item) => ({ name: item.h1, href: descargaPath(item) })) })} />
          <JsonLd data={breadcrumbSchema(crumbs)} />
          <EleTopbar />
          <Breadcrumbs items={crumbs} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>PDF gratis · Creative Commons BY 4.0</p>
            <h1 className={styles.title}>Descargas gratis para profesores de ELE</h1>
            <Respuesta text="Tres PDF gratis de SpanishCue para preparar clases de español: 35 actividades de conversación por nivel, un banco de 200 preguntas de conversación de A1 a C2 y una checklist de una página para preparar una clase en 10 minutos. Tienen licencia CC BY, así que puedes compartirlos y adaptarlos citando a SpanishCue." />
            <ElePageDates dates={dates} />
          </section>
          <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", marginBottom: 32 }}>
            {descargas.map((item) => (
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
