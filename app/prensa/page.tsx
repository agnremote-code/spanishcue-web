import Link from "next/link";
import kit from "../../public/brand/ads/manifest.json";
import { Breadcrumbs, GrowthFooter, JsonLd, Section } from "../growth/components";
import { webPageSchema, TEAM_PATH } from "../growth/schema";
import { EleTopbar, eleMetadata } from "../material-ele/components";
import { QUE_ES_PATH, answer } from "../que-es-spanishcue/page";
import styles from "../growth/growth.module.css";
import ele from "../material-ele/material-ele.module.css";

/**
 * Press kit: the boilerplate paragraph, the logo files and the brand facts, so
 * whoever writes about SpanishCue copies the right name, description and link
 * instead of inventing them (SEO audit, 2026-12-02). Every fact comes from the
 * entity page (/que-es-spanishcue) or the brand kit manifest; nothing here is a
 * claim that is not already published elsewhere on the site.
 */
export const PRENSA_PATH = "/prensa";
const title = "Prensa y kit de marca de SpanishCue: logo, descripción y datos";
const description = "Kit de prensa de SpanishCue: el párrafo para describir la marca, el logo en SVG y PNG, los colores y los datos clave, listos para copiar.";

export const metadata = eleMetadata(PRENSA_PATH, `${title} | SpanishCue`, description);

const shortLine = "SpanishCue: clases de español interactivas y listas para dar, de A1 a C2, para profesores de ELE.";

const logos = [
  { label: "Logo para fondo claro (SVG)", href: "/brand/ads/spanishcue-logo-light.svg" },
  { label: "Logo para fondo oscuro (SVG)", href: "/brand/ads/spanishcue-logo-dark.svg" },
  { label: "Icono (PNG, 512 × 512)", href: "/icon-512.png" },
  { label: "Logo (PNG, 256 × 256)", href: "/brand/spanishcue-logo.png" },
];

const colorNames: Record<string, string> = { navy: "Azul noche", blue: "Azul", cyan: "Celeste", paper: "Papel" };

export default function PrensaPage() {
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: PRENSA_PATH, name: title, description, inLanguage: "es", about: ["SpanishCue", "kit de prensa", "logo de SpanishCue"] })} />
          <EleTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Prensa", href: PRENSA_PATH }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Prensa y kit de marca</p>
            <h1 className={styles.title}>Kit de prensa de SpanishCue</h1>
            <p className={styles.lead}>Si vas a mencionar SpanishCue en un artículo, una lista de recursos o un directorio, aquí tienes la descripción, el logo y los datos para copiar tal cual.</p>
          </section>

          <Section title="Cómo se escribe">
            <div className={styles.panel}>
              <p><strong>SpanishCue</strong>, en una sola palabra, con S y C mayúsculas. En el logo aparece como SPANISHCUE. La web es <strong>spanishcue.com</strong>.</p>
              <p>Lema: <strong>{kit.brand.tagline}</strong></p>
            </div>
          </Section>

          <Section title="Descripción en una línea">
            <div className={styles.panel}><p>{shortLine}</p></div>
          </Section>

          <Section title="Descripción larga">
            <div className={styles.panel}><p>{answer}</p></div>
          </Section>

          <Section title="Logo">
            <div className={styles.panel}>
              <ul>{logos.map((logo) => <li key={logo.href}><a className={styles.textLink} href={logo.href} download>{logo.label}</a></li>)}</ul>
              <p>Usa el logo sin deformarlo ni cambiarle los colores, y enlázalo a https://spanishcue.com.</p>
            </div>
          </Section>

          <Section title="Colores">
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <tbody>
                  {Object.entries(kit.brand.colors).map(([name, hex]) => (
                    <tr key={name}><th scope="row">{colorNames[name] ?? name}</th><td><span aria-hidden="true" style={{ display: "inline-block", width: 14, height: 14, borderRadius: 3, background: hex, border: "1px solid #c8d3e0", marginRight: 8, verticalAlign: "middle" }} />{hex}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="Datos y contacto">
            <div className={styles.panel}>
              <ul>
                <li><Link className={styles.textLink} href={QUE_ES_PATH}>Qué es SpanishCue</Link>: qué incluye, para quién es, precios y quién lo hace.</li>
                <li><Link className={styles.textLink} href={TEAM_PATH}>Quién hace SpanishCue</Link>.</li>
                <li><Link className={styles.textLink} href="/contact">Contacto</Link> para entrevistas, datos o permisos.</li>
              </ul>
            </div>
          </Section>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
