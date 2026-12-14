import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../growth/components";
import { breadcrumbSchema, faqPageSchema, webPageSchema } from "../growth/schema";
import { CatalogFact } from "../growth/CatalogFact";
import { EleBuyBand, EleTopbar, ElePageDates, eleMetadata } from "../material-ele/components";
import { Respuesta } from "../material-ele/ListoParaClase";
import { COMPARATIVAS_PATH } from "./data";
import { metodoPages, metodoPath } from "./metodos";
import styles from "../growth/growth.module.css";
import ele from "../material-ele/material-ele.module.css";

const dates = { datePublished: "2026-12-08", dateModified: "2026-12-08" };
const pageFor = (slug: string) => metodoPages.find((page) => page.slug === slug)!;

export function metodoMetadata(slug: string) {
  const page = pageFor(slug);
  return eleMetadata(metodoPath(page), page.title, page.description);
}

/** SpanishCue frente a una forma de preparar clase (app/comparativas/metodos.ts). */
export default function MetodoComparativa({ slug }: { slug: string }) {
  const page = pageFor(slug);
  const path = metodoPath(page);
  const crumbs = [{ name: "SpanishCue", href: "/" }, { name: "Comparativas", href: COMPARATIVAS_PATH }, { name: page.h1, href: path }];
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: path, name: page.title, description: page.description, inLanguage: "es", dates })} />
          <JsonLd data={faqPageSchema(page.faq, "es")} />
          <JsonLd data={breadcrumbSchema(crumbs)} />
          <EleTopbar />
          <Breadcrumbs items={crumbs} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Comparativa para profesores de ELE</p>
            <h1 className={styles.title}>{page.h1}</h1>
            <Respuesta text={page.answer} />
            <ElePageDates dates={dates} />
            <CatalogFact className={styles.sectionIntro} />
          </section>
          <Section title={`SpanishCue frente a ${page.other.toLowerCase()}, en una tabla`}>
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr><th scope="col">Qué miramos</th><th scope="col">SpanishCue</th><th scope="col">{page.other}</th></tr></thead>
                <tbody>{page.rows.map((row) => <tr key={row.label}><th scope="row">{row.label}</th><td>{row.us}</td><td>{row.other}</td></tr>)}</tbody>
              </table>
            </div>
          </Section>
          <Section title={`Cuándo conviene ${page.other.toLowerCase()}`}><ul>{page.chooseOther.map((line) => <li key={line}>{line}</li>)}</ul></Section>
          <Section title="Cuándo conviene SpanishCue"><ul>{page.chooseUs.map((line) => <li key={line}>{line}</li>)}</ul>
            <p><Link className={styles.textLink} href="/clase-gratis">Probar una clase completa gratis</Link> · <Link className={styles.textLink} href={COMPARATIVAS_PATH}>Todas las comparativas</Link></p>
          </Section>
          <Section title="Preguntas frecuentes"><Faq items={page.faq} /></Section>
          <EleBuyBand />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
