import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../growth/components";
import { breadcrumbSchema, faqPageSchema, webPageSchema } from "../../growth/schema";
import { EleBuyBand, EleTopbar, ElePageDates, eleMetadata } from "../../material-ele/components";
import { FICHAS_GRATIS_PATH } from "../../material-ele/fichas-gratis";
import { Respuesta } from "../../material-ele/ListoParaClase";
import { COMPARATIVAS_CHECKED, COMPARATIVAS_DATE, COMPARATIVAS_PATH, comparativaBySlug, comparativaPath, comparativas, dimensions, siteByKey, spanishcue, type Site } from "../data";
import styles from "../../growth/growth.module.css";
import ele from "../../material-ele/material-ele.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return comparativas.map((page) => ({ slug: page.slug })); }

const pageFor = async (params: Props["params"]) => comparativaBySlug.get((await params).slug);

export async function generateMetadata({ params }: Props) {
  const page = await pageFor(params);
  return page ? eleMetadata(comparativaPath(page), page.title, page.description) : {};
}

const dates = { datePublished: COMPARATIVAS_DATE, dateModified: COMPARATIVAS_DATE };

function CompareTable({ sites }: { sites: Site[] }) {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">Dimensión</th>{sites.map((site) => <th key={site.key} scope="col">{site.name}</th>)}</tr></thead>
        <tbody>
          {dimensions.map((dimension) => (
            <tr key={dimension.key}><th scope="row">{dimension.label}</th>{sites.map((site) => <td key={site.key}>{site.facts[dimension.key]}</td>)}</tr>
          ))}
          <tr><th scope="row">Encaja mejor para</th>{sites.map((site) => <td key={site.key}>{site.bestFor}</td>)}</tr>
        </tbody>
      </table>
    </div>
  );
}

/** One comparison (SpanishCue vs X) or one list of alternatives to X, both from ../data.ts. */
export default async function ComparativaPage({ params }: Props) {
  const page = await pageFor(params);
  if (!page) notFound();
  const path = comparativaPath(page);
  const other = siteByKey.get(page.other)!;
  const sites = page.kind === "vs" ? [spanishcue, other] : (page.alternatives ?? []).map((key) => siteByKey.get(key)!).filter(Boolean);
  const listed = page.kind === "vs" ? [other] : [other, ...sites.filter((site) => site.key !== "spanishcue")];
  const faq = [
    { question: `¿SpanishCue tiene relación con ${other.name}?`, answer: `No. Son proyectos independientes y ${other.name} es una marca de sus propietarios. Esta página describe formatos con datos de sus páginas públicas consultadas el ${COMPARATIVAS_CHECKED}.` },
    { question: "¿Por qué no aparecen los precios de los otros sitios?", answer: "Porque cambian y sus propias páginas no siempre coinciden. Cada sitio publica sus precios en su web; enlazamos a cada una." },
    { question: "¿Se puede probar SpanishCue sin pagar?", answer: `Sí. ${spanishcue.facts.gratis}` },
  ];
  const crumbs = [{ name: "SpanishCue", href: "/" }, { name: "Comparativas", href: COMPARATIVAS_PATH }, { name: page.h1, href: path }];
  const related = comparativas.filter((item) => item.slug !== page.slug && (item.other === page.other || item.kind === page.kind)).slice(0, 4);
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: path, name: page.title, description: page.description, inLanguage: "es", dates, about: ["material ELE", other.name, "comparativa"] })} />
          <JsonLd data={breadcrumbSchema(crumbs)} />
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar />
          <Breadcrumbs items={crumbs} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Comparativa para profesores de ELE</p>
            <h1 className={styles.title}>{page.h1}</h1>
            <Respuesta text={page.answer} />
            <ElePageDates dates={dates} />
          </section>

          <Section title={page.kind === "vs" ? `SpanishCue y ${other.name}, lado a lado` : `${other.name} y sus alternativas, en una tabla`} intro={`Datos tomados de las páginas públicas de cada sitio el ${COMPARATIVAS_CHECKED}. Si algo cambió, avísanos y lo corregimos.`}>
            <CompareTable sites={page.kind === "vs" ? sites : [other, ...sites]} />
          </Section>

          <Section title="Cuándo conviene cada uno">
            <div className={styles.twoCol}>
              <article className={styles.panel}>
                <h3>{page.kind === "vs" ? `Elige ${other.name} si...` : `Quédate con ${other.name} si...`}</h3>
                <ul>{page.chooseOther.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
              <article className={styles.panel}>
                <h3>Elige SpanishCue si...</h3>
                <ul>{page.chooseUs.map((item) => <li key={item}>{item}</li>)}</ul>
                <p>Antes de decidir, prueba las <Link className={styles.textLink} href={FICHAS_GRATIS_PATH}>fichas ELE completas y gratis</Link> o una clase del plan gratis.</p>
              </article>
            </div>
          </Section>

          <Section title="Fuentes">
            <ul>
              {listed.map((site) => <li key={site.key}><a className={styles.textLink} href={site.url} rel="nofollow noopener" target="_blank">Web oficial de {site.name}</a></li>)}
              <li><Link className={styles.textLink} href="/que-es-spanishcue">Qué es SpanishCue: datos clave y precios</Link></li>
            </ul>
            <p className={styles.footnote}>Todos son proyectos independientes de SpanishCue y marcas de sus propietarios. SpanishCue no tiene relación con ninguno.</p>
          </Section>

          <Section title="Más comparativas">
            <ul>
              {related.map((item) => <li key={item.slug}><Link className={styles.textLink} href={comparativaPath(item)}>{item.h1}</Link></li>)}
              <li><Link className={styles.textLink} href="/alternativa-a-profedeele">SpanishCue y ProfeDeELE comparados</Link></li>
              <li><Link className={styles.textLink} href={COMPARATIVAS_PATH}>Todas las comparativas de material ELE</Link></li>
            </ul>
          </Section>

          <Section title="Preguntas frecuentes">
            <Faq items={faq} />
          </Section>
          <EleBuyBand />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
