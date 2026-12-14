import Link from "next/link";
import { Breadcrumbs, GrowthFooter, JsonLd } from "../growth/components";
import { breadcrumbSchema, collectionPageSchema } from "../growth/schema";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata } from "../material-ele/components";
import { Respuesta } from "../material-ele/ListoParaClase";
import { INFOGRAFIAS_DATE, INFOGRAFIAS_PATH, infografiaPath, infografias } from "./data";
import styles from "../growth/growth.module.css";

const title = "Infografías ELE gratis para profesores de español | SpanishCue";
const description = "Infografías gratis para clase de español: mapa del sistema verbal A1–C2 y clase ELE en 10 pasos. Licencia CC BY: descárgalas, imprímelas o insértalas en tu web.";
export const metadata = eleMetadata(INFOGRAFIAS_PATH, title, description, "/infografias/og-infografias-ele.jpg");
const dates = { datePublished: INFOGRAFIAS_DATE, dateModified: INFOGRAFIAS_DATE };

export default function InfografiasPage() {
  const crumbs = [{ name: "SpanishCue", href: "/" }, { name: "Infografías", href: INFOGRAFIAS_PATH }];
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={collectionPageSchema({ pathname: INFOGRAFIAS_PATH, name: title, description, inLanguage: "es", items: infografias.map((item) => ({ name: item.h1, href: infografiaPath(item) })) })} />
          <JsonLd data={breadcrumbSchema(crumbs)} />
          <EleTopbar />
          <Breadcrumbs items={crumbs} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Gratis · Creative Commons BY 4.0</p>
            <h1 className={styles.title}>Infografías ELE gratis para profesores de español</h1>
            <Respuesta text="Dos infografías de SpanishCue para proyectar, imprimir o insertar en tu web: el mapa del sistema verbal español de A1 a C2 y una clase ELE de 60 minutos en 10 pasos. Las dos tienen licencia CC BY 4.0, así que puedes usarlas y adaptarlas citando a SpanishCue con un enlace." />
            <ElePageDates dates={dates} />
          </section>
          <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", marginBottom: 32 }}>
            {infografias.map((item) => (
              <Link key={item.slug} href={infografiaPath(item)} className={styles.panel} style={{ textDecoration: "none" }}>
                <img src={item.image.webp} alt={item.image.alt} width={item.image.width} height={item.image.height} style={{ width: "100%", height: "auto", borderRadius: 12 }} loading="lazy" />
                <h2 style={{ fontSize: 22, margin: "12px 0 6px" }}>{item.h1}</h2>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
          <EleBuyBand />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
