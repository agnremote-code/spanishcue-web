import InlineProOffer from "../../marketing/InlineProOffer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../growth/components";
import { breadcrumbSchema, faqPageSchema, webPageSchema } from "../../growth/schema";
import { CatalogFact } from "../../growth/CatalogFact";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata } from "../../material-ele/components";
import { Respuesta } from "../../material-ele/ListoParaClase";
import { canonicalUrl } from "../../seo";
import DownloadSignup from "../DownloadSignup";
import TrialLink, { CtaLink } from "../../prueba/TrialLink";
import { SITE_CLASS_COUNT } from "../../site-facts";
import { TRIAL_DAYS } from "../../prueba/trial";
import { DESCARGAS_PATH, LICENSE_URL, descargaBySlug, descargaDate, descargaLabel, descargaPath, descargas } from "../data";
import door from "../pdf-door.module.css";
import styles from "../../growth/growth.module.css";
import ele from "../../material-ele/material-ele.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return descargas.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const item = descargaBySlug.get((await params).slug);
  return item ? { ...eleMetadata(descargaPath(item), item.title, item.description, item.og), keywords: item.keywords } : {};
}

export default async function DescargaPage({ params }: Props) {
  const item = descargaBySlug.get((await params).slug);
  if (!item) notFound();
  const path = descargaPath(item);
  const label = descargaLabel(item);
  const dates = { datePublished: descargaDate(item), dateModified: descargaDate(item) };
  const crumbs = [{ name: "SpanishCue", href: "/" }, { name: "Descargas", href: DESCARGAS_PATH }, { name: item.h1, href: path }];
  const resource = {
    "@context": "https://schema.org",
    "@type": ["LearningResource", "DigitalDocument"],
    "@id": `${canonicalUrl(path)}#pdf`,
    name: item.h1,
    description: item.definition,
    url: canonicalUrl(path),
    encodingFormat: "application/pdf",
    numberOfPages: item.pages,
    inLanguage: "es",
    isAccessibleForFree: true,
    license: LICENSE_URL,
    learningResourceType: "Material para el profesor",
    audience: { "@type": "EducationalAudience", educationalRole: "teacher" },
    publisher: { "@id": "https://spanishcue.com/#organization" },
    datePublished: descargaDate(item),
  };
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: path, name: item.title, description: item.description, about: item.keywords, inLanguage: "es", image: item.og, dates })} />
          <JsonLd data={resource} />
          <JsonLd data={faqPageSchema(item.faq, "es")} />
          <JsonLd data={breadcrumbSchema(crumbs)} />
          <EleTopbar />
          <Breadcrumbs items={crumbs} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>PDF gratis · {item.pages === 1 ? "1 página" : `${item.pages} páginas`} · CC BY 4.0</p>
            <h1 className={styles.title}>{item.h1}</h1>
            <Respuesta text={item.answer} />
            <p className={styles.sectionIntro}><strong>Qué es:</strong> {item.definition}</p>
            <ElePageDates dates={dates} />
          </section>
          {item.upNext ? (
            <aside className={door.upNext} aria-label={item.upNext.title}>
              <p className={door.upNextTitle}>{item.upNext.title}</p>
              <p className={door.lead}>{item.upNext.lead}</p>
              <div className={door.upNextLinks}>
                {item.upNext.links.map((link) => <CtaLink key={link.href} className={door.upNextLink} href={link.href} placement="descarga_up_next" ctaType="pdf">{link.label}</CtaLink>)}
              </div>
              <p className={`${door.more} trial-cta`}>¿Quieres la clase ya hecha para proyectar? <TrialLink placement="descarga_up_next_trial">Abre las {SITE_CLASS_COUNT} clases {TRIAL_DAYS} días gratis, sin tarjeta →</TrialLink></p>
            </aside>
          ) : null}
          <Section id="descargar" title="Recíbelo gratis" intro="Deja tu email y el PDF se descarga al instante; también te lo enviamos por email. Lo usamos para la newsletter de SpanishCue para profes de ELE (una o dos veces al mes); puedes darte de baja cuando quieras.">
            <div className={`${door.door} ${door.top}`} data-pdf-door={item.key}>
              <div className={door.copy}><DownloadSignup source={path} slug={item.slug} file={item.file} label={label} /></div>
              <img className={door.preview} src={item.preview} alt={`Primera página de «${label}»`} width={480} height={item.previewHeight} />
            </div>
          </Section>
          {/* 2026-12-22: the PDF first; the US$1 pass card comes after the form (and inside it once the email is in). */}
          <InlineProOffer path={path} />
          <Section id="incluye" title="Qué incluye">
            <ul>{item.includes.map((line) => <li key={line}>{line}</li>)}</ul>
          </Section>
          <Section id="resumen" title="Resumen en una tabla">
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr>{item.table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
                <tbody>{item.table.rows.map((row) => <tr key={row[0]}><th scope="row">{row[0]}</th><td>{row[1]}</td></tr>)}</tbody>
              </table>
            </div>
            <CatalogFact className={styles.sectionIntro} />
          </Section>
          {item.related?.length ? (
            <Section id="en-clase" title="Para llevarlo a la clase en vivo">
              <ul>{item.related.map((link) => <li key={link.href}><Link className={styles.textLink} href={link.href}>{link.label}</Link>: {link.note}</li>)}</ul>
            </Section>
          ) : null}
          <Section id="licencia" title="Licencia">
            <p>Creative Commons <a className={styles.textLink} href={LICENSE_URL} rel="license">BY 4.0</a>: puedes copiar, imprimir, adaptar y compartir este material, también con fines comerciales, citando «SpanishCue» con un enlace a esta página.</p>
            <p><Link className={styles.textLink} href={DESCARGAS_PATH}>Todas las descargas gratis</Link> · <Link className={styles.textLink} href="/infografias">Infografías CC BY</Link></p>
          </Section>
          <Section id="faq" title="Preguntas frecuentes">
            <Faq items={item.faq} />
          </Section>
          <EleBuyBand path={path} />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
