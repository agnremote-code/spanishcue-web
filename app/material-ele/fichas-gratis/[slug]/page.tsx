import Link from "next/link";
import { notFound } from "next/navigation";
import { ListoParaClase, Respuesta } from "../../ListoParaClase";
import { fichaExtractable } from "../../listo-para-clase";
import { Faq, JsonLd, Section } from "../../../growth/components";
import { faqPageSchema, learningResourceSchema, webPageSchema, collectionPageSchema } from "../../../growth/schema";
import { ElePageDates, eleMetadata } from "../../components";
import { pageDates } from "../../indice";
import { fichaContent } from "../../ficha-content";
import { CLEANUP_PILOT_SLUGS } from "../../piloto-limpieza";
import { canonicalUrl } from "../../../seo";
import { FICHAS_GRATIS_LEVELS, FICHAS_GRATIS_PATH, fichaGratisBySlug, fichasGratis, packLevelBySlug, packPath, packSlug } from "../../fichas-gratis";
import PrintButton from "../../PrintButton";
import { FichaSheet, FreeBadge, FreeFooter, FreeHeader } from "../free-components";
import { topicFor } from "../../ficha-topic";
import { guiaForFicha } from "../../guia-fichas";
import { solucionarioById } from "../../../solucionario/data";
import styles from "../../../growth/growth.module.css";
import print from "../../print.module.css";
import free from "../fichas-gratis.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return [...fichasGratis.map((page) => ({ slug: page.slug })), ...FICHAS_GRATIS_LEVELS.map((level) => ({ slug: packSlug(level) }))];
}

const packTitle = (level: string) => `Pack de fichas ELE ${level} completas y gratis (PDF)`;
const packDescription = (level: string, count: number) => `Las ${count} fichas ELE ${level} completas y gratis en un solo PDF: teoría, errores típicos, ejercicios y soluciones. Sin registro y sin pagos.`;

export async function generateMetadata({ params }: Props) {
  const slug = (await params).slug;
  const level = packLevelBySlug.get(slug);
  if (level) return eleMetadata(packPath(level), packTitle(level), packDescription(level, fichasGratis.filter((page) => page.level === level).length));
  const page = fichaGratisBySlug.get(slug);
  if (!page) return {};
  const metadata = eleMetadata(page.freePath, page.freeTitle, page.freeDescription);
  // Piloto de limpieza (fórmula 60 días, paso 13): canonical a la ficha del mismo tema.
  return CLEANUP_PILOT_SLUGS.has(page.slug) ? { ...metadata, alternates: { canonical: canonicalUrl(page.path) } } : metadata;
}

const printHeader = (level: string) => (
  <p className={print.printOnly}><strong>Ficha ELE {level} · completa y gratis</strong><br />spanishcue.com{FICHAS_GRATIS_PATH}</p>
);

async function PackPage({ level }: { level: string }) {
  const pages = fichasGratis.filter((page) => page.level === level);
  const contents = await Promise.all(pages.map((page) => fichaContent(page.id, false)));
  const title = packTitle(level);
  const description = packDescription(level, pages.length);
  return (
    <main className={styles.page} lang="es">
      <div className={styles.shell}>
        <JsonLd data={collectionPageSchema({ pathname: packPath(level), name: title, description, inLanguage: "es", about: ["fichas ELE gratis", `fichas ${level}`], items: pages.map((page) => ({ name: page.freeH1, href: page.freePath })) })} />
        <FreeHeader />
        <section className={styles.hero}>
          <p className={styles.eyebrow}><FreeBadge /> Pack {level} · 100 % gratis</p>
          <h1 className={styles.title}>Todas las fichas ELE {level} completas y gratis</h1>
          <p className={styles.lead}>{description}</p>
          <div className={`${styles.heroActions} ${print.noPrint}`}><PrintButton label={`Descargar el pack ${level} completo en PDF`} fileName={`pack fichas ELE ${level} completas SpanishCue`} /></div>
          <nav className={print.noPrint} aria-label={`Fichas del pack ${level}`}>
            <ol>{pages.map((page) => <li key={page.slug}><a href={`#${page.slug}`}>{page.name}</a></li>)}</ol>
          </nav>
        </section>
        {pages.map((page, index) => contents[index] ? (
          <article className={free.fichaBreak} id={page.slug} key={page.slug}>
            {printHeader(level)}
            <h2>{page.name}</h2>
            <p className={styles.lead}>{contents[index]!.subtitle}</p>
            <FichaSheet content={contents[index]!} prefix={`${page.slug}-`} headingLevel={3} />
          </article>
        ) : null)}
        <FreeFooter />
      </div>
    </main>
  );
}

// tanda1:start
/** One contextual link to the PRO class at the end of the sheet (owner copy, 2026-12-01); the variant rotates by level. Never printed. */
function ClassLink({ level, name, href }: { level: string; name: string; href: string }) {
  const variant = FICHAS_GRATIS_LEVELS.indexOf(level as never) % 3;
  const lines = variant === 0
    ? { lead: "Esta ficha es gratis y lo seguirá siendo.", body: "La clase entera —60 min, audio, conversación y escritura— ya está montada:", cta: `Abrir «${name}» →` }
    : variant === 1
    ? { lead: "¿La quieres entera y sin preparar nada?", body: "La clase de 60 min con esta misma teoría, audio y conversación está en PRO:", cta: "Ver la clase completa →" }
    : { lead: "Aquí tienes la teoría y la práctica en papel.", body: "La versión para compartir en pantalla, con audio y conversación, está en PRO:", cta: "Abrir la clase →" };
  return (
    <aside className={print.noPrint} data-ficha-clase aria-label="Clase completa">
      <p><strong>{lines.lead}</strong><br />{lines.body}<br /><Link href={href}>{lines.cta}</Link></p>
    </aside>
  );
}
// tanda1:end

export default async function FichaGratisPage({ params }: Props) {
  const slug = (await params).slug;
  const level = packLevelBySlug.get(slug);
  if (level) return <PackPage level={level} />;
  const page = fichaGratisBySlug.get(slug);
  const content = page ? await fichaContent(page.id, false) : undefined;
  if (!page || !content) notFound();
  const topic = topicFor(page.id, page.name);
  const guia = guiaForFicha(page.id);
  const extract = fichaExtractable({ name: page.name, level: page.level, path: page.freePath, free: true }, content);
  const solucionario = solucionarioById.get(page.id);
  const siblings = fichasGratis.filter((other) => other.level === page.level && other.slug !== page.slug);
  const faq = [
    { question: "¿Esta ficha es completa y gratis?", answer: "Sí. La ficha está entera, con teoría, errores típicos, ejercicios, escritura, conversación y soluciones. Se abre sin registro y no se paga nada." },
    { question: "¿Cómo la descargo en PDF?", answer: "Pulsa «Descargar ficha completa en PDF» y elige «Guardar como PDF» en el diálogo de impresión. Las soluciones salen en una página aparte, al final." },
    { question: "¿Puedo compartirla?", answer: "Sí. Puedes imprimirla, proyectarla, dársela a tus alumnos y enlazarla desde tu web o tu blog." },
  ];
  return (
    <main className={styles.page} lang="es">
      <div className={styles.shell}>
        <JsonLd data={webPageSchema({ pathname: page.freePath, name: page.freeTitle, description: page.freeDescription, inLanguage: "es", educationalLevel: page.level, dates: pageDates(page.freePath), about: ["ficha ELE gratis", page.name, page.level] })} />
        <JsonLd data={learningResourceSchema({ pathname: page.freePath, name: page.freeTitle, description: page.freeDescription, learningResourceType: "worksheet", interactivityType: "mixed", educationalLevel: page.level, teaches: [page.name] })} />
        <JsonLd data={faqPageSchema(faq, "es")} />
        <FreeHeader />
        {printHeader(page.level)}
        <section className={styles.hero}>
          <p className={styles.eyebrow}><FreeBadge /> Ficha ELE {page.level} · 100 % gratis</p>
          <h1 className={styles.title}>{page.freeH1}</h1>
          <Respuesta text={extract.answer} />
          <ElePageDates dates={pageDates(page.freePath)} />
          <p className={styles.lead}>{content.subtitle}</p>
          <div className={`${styles.heroActions} ${print.noPrint}`}>
            <PrintButton label="Descargar ficha completa en PDF" fileName={`ficha ELE ${page.level} ${page.name} gratis SpanishCue`} />
            <Link className={styles.secondaryButton} href={packPath(page.level)}>Pack {page.level} completo (PDF)</Link>
          </div>
        </section>
        <FichaSheet content={content} />
        <ListoParaClase lines={extract.listo} path={page.freePath} />
        {/* tanda1:start */}{page.classLink ? <ClassLink level={page.level} name={page.name} href={page.lessonPath} /> : null}{/* tanda1:end */}
        <div className={print.noPrint}>
          {topic ? <p data-ficha-tema>Actividades y clases de ELE sobre este tema: <Link href={topic.path}>{topic.name}</Link></p> : null}
          {solucionario ? <p data-ficha-solucionario>Respuestas con la explicación de cada error: <Link href={solucionario.path}>solucionario de esta ficha</Link></p> : null}
          {guia ? <p data-ficha-guia>Cómo enseñarlo: <Link href={guia.href}>{guia.anchor}</Link></p> : null}
          <Section title={`Más fichas ${page.level} completas y gratis`}>
            <div className={styles.cardGrid}>{siblings.map((sibling) => <Link className={styles.levelCard} key={sibling.freePath} href={sibling.freePath}><em><FreeBadge /> {sibling.level}</em><b>{sibling.name}</b></Link>)}</div>
            <p><Link href={FICHAS_GRATIS_PATH}>Todas las fichas completas y gratis (A1–C2)</Link></p>
          </Section>
          <Section title="Preguntas frecuentes"><Faq items={faq} /></Section>
        </div>
        <FreeFooter />
      </div>
    </main>
  );
}
