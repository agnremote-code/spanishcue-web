import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../growth/components";
import { breadcrumbSchema, faqPageSchema, webPageSchema } from "../../growth/schema";
import { CatalogFact } from "../../growth/CatalogFact";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata } from "../../material-ele/components";
import { Respuesta } from "../../material-ele/ListoParaClase";
import { canonicalUrl } from "../../seo";
import EmbedCode from "../EmbedCode";
import { INFOGRAFIAS_DATE, INFOGRAFIAS_PATH, LICENSE_URL, embedCode, infografiaBySlug, infografiaPath, infografias } from "../data";
import styles from "../../growth/growth.module.css";
import ele from "../../material-ele/material-ele.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return infografias.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const item = infografiaBySlug.get((await params).slug);
  return item ? { ...eleMetadata(infografiaPath(item), item.title, item.description, item.og), keywords: item.keywords } : {};
}

const dates = { datePublished: INFOGRAFIAS_DATE, dateModified: INFOGRAFIAS_DATE };

export default async function InfografiaPage({ params }: Props) {
  const item = infografiaBySlug.get((await params).slug);
  if (!item) notFound();
  const path = infografiaPath(item);
  const crumbs = [{ name: "SpanishCue", href: "/" }, { name: "Infografías", href: INFOGRAFIAS_PATH }, { name: item.h1, href: path }];
  const imageObject = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    "@id": `${canonicalUrl(path)}#infografia`,
    name: item.h1,
    description: item.definition,
    contentUrl: canonicalUrl(item.image.png),
    thumbnailUrl: canonicalUrl(item.image.webp),
    width: item.image.width,
    height: item.image.height,
    encodingFormat: "image/png",
    inLanguage: "es",
    license: LICENSE_URL,
    acquireLicensePage: canonicalUrl(path),
    creditText: "SpanishCue",
    copyrightNotice: "SpanishCue · CC BY 4.0",
    creator: { "@id": "https://spanishcue.com/#organization" },
    datePublished: INFOGRAFIAS_DATE,
  };
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: path, name: item.title, description: item.description, about: item.keywords, inLanguage: "es", image: item.og, dates })} />
          <JsonLd data={imageObject} />
          <JsonLd data={faqPageSchema(item.faq, "es")} />
          <JsonLd data={breadcrumbSchema(crumbs)} />
          <EleTopbar />
          <Breadcrumbs items={crumbs} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>{item.kicker}</p>
            <h1 className={styles.title}>{item.h1}</h1>
            <Respuesta text={item.answer} />
            <p className={styles.sectionIntro}><strong>Qué es:</strong> {item.definition}</p>
            <ElePageDates dates={dates} />
            <CatalogFact className={styles.sectionIntro} />
          </section>
          <figure style={{ margin: "0 0 32px" }}>
            <img src={item.image.webp} alt={item.image.alt} width={item.image.width} height={item.image.height} style={{ width: "100%", height: "auto", borderRadius: 16 }} fetchPriority="high" />
            <figcaption className={styles.sectionIntro}>
              {item.h1} · SpanishCue · <a className={styles.textLink} href={LICENSE_URL} rel="license">CC BY 4.0</a> ·{" "}
              <a className={styles.textLink} href={item.image.png} download>Descargar PNG en alta resolución</a>
            </figcaption>
          </figure>
          <Section id="tabla" title={item.table.caption}>
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr>{item.table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
                <tbody>{item.table.rows.map((row) => <tr key={row.cells[0]}><th scope="row">{row.cells[0]}</th>{row.cells.slice(1).map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </Section>
          <Section id="uso" title="Cómo usarla en clase">
            <ul>{item.howTo.map((line) => <li key={line}>{line}</li>)}</ul>
          </Section>
          <Section id="insertar" title="Insértala en tu web o blog" intro="Licencia Creative Commons BY 4.0: puedes copiarla, imprimirla, adaptarla e insertarla, también con fines comerciales, citando a SpanishCue con un enlace. Este código ya incluye el crédito.">
            <EmbedCode code={embedCode(item)} label={`Código para insertar la infografía ${item.h1}`} />
          </Section>
          <Section id="sigue" title="Para seguir">
            <ul>{item.links.map((link) => <li key={link.href}><Link className={styles.textLink} href={link.href}>{link.label}</Link></li>)}</ul>
            <p><Link className={styles.textLink} href={INFOGRAFIAS_PATH}>Todas las infografías</Link></p>
          </Section>
          <Section id="faq" title="Preguntas frecuentes">
            <Faq items={item.faq} />
          </Section>
          <EleBuyBand />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
