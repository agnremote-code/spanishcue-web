import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd, Section } from "../../growth/components";
import { webPageSchema } from "../../growth/schema";
import { eleMetadata } from "../../material-ele/components";
import { fichaContent } from "../../material-ele/ficha-content";
import { Bold } from "../../material-ele/ficha-components";
import { FICHAS_GRATIS_PATH } from "../../material-ele/fichas-gratis";
import { FreeBadge, FreeFooter, FreeHeader } from "../../material-ele/fichas-gratis/free-components";
import { MANUALES_PATH, manualUnits } from "../../manuales/data";
import { solucionarioBySlug, solucionarioPublished, solucionarios } from "../data";
import styles from "../../growth/growth.module.css";
import sheet from "../../material-ele/ficha.module.css";
import print from "../../material-ele/print.module.css";
import PrintButton from "../../material-ele/PrintButton";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return solucionarios.map((page) => ({ slug: page.ficha.slug }));
}

export async function generateMetadata({ params }: Props) {
  const page = solucionarioBySlug.get((await params).slug);
  return page ? eleMetadata(page.path, page.title, page.description) : {};
}

const kindLabel = { choice: "Elegir", fix: "Corregir", rewrite: "Transformar" } as const;

export default async function SolucionarioPage({ params }: Props) {
  const page = solucionarioBySlug.get((await params).slug);
  const content = page ? await fichaContent(page.ficha.id, false) : undefined;
  if (!page || !content) notFound();
  const { ficha } = page;
  const units = manualUnits.filter((item) => item.fichaIds.includes(ficha.id));
  const others = solucionarios.filter((other) => other.path !== page.path);
  const explained = content.exercises.filter((item) => item.why).length;
  return (
    <main className={styles.page} lang="es">
      <div className={styles.shell}>
        <JsonLd data={webPageSchema({ pathname: page.path, name: page.title, description: page.description, inLanguage: "es", educationalLevel: ficha.level, dates: { datePublished: solucionarioPublished, dateModified: solucionarioPublished }, about: ["solucionario ficha ELE", ficha.name, ficha.level] })} />
        <FreeHeader />
        <section className={styles.hero}>
          <p className={styles.eyebrow}><FreeBadge /> Solucionario · Ficha ELE {ficha.level}</p>
          <h1 className={styles.title}>{page.h1}</h1>
          <p className={styles.lead}>
            Aquí están las {content.exercises.length} respuestas de la ficha gratis «{ficha.name}»{explained ? <>, {explained === content.exercises.length ? "todas" : explained} con la explicación de por qué es así</> : null}
            {content.mistakes.length ? <>, y los {content.mistakes.length} errores típicos de la ficha corregidos y explicados</> : null}. Sirve para corregir en clase, para que el alumno se autocorrija en casa o para preparar la explicación antes de dar el tema.
          </p>
          <div className={`${styles.heroActions} ${print.noPrint}`}>
            <Link className={styles.primaryButton} href={ficha.freePath}>Abrir la ficha completa</Link>
            <PrintButton label="Imprimir el solucionario" fileName={`solucionario ficha ELE ${ficha.level} ${ficha.name} SpanishCue`} />
          </div>
        </section>

        <Section title="Respuestas de los ejercicios" intro="El número coincide con el del apartado «Practicar» de la ficha.">
          <ol className={sheet.items}>
            {content.exercises.map((item, index) => (
              <li key={index} data-solucion>
                <p><em>{kindLabel[item.kind]}. </em>{item.context ? <em><Bold text={item.context} /> </em> : null}<Bold text={item.prompt} /></p>
                {item.options ? <p>Opciones: {item.options.map((option, o) => <span key={o}>{o ? " · " : ""}<Bold text={option} /></span>)}</p> : null}
                <p><strong>Respuesta: <Bold text={item.answer} /></strong></p>
                {item.why ? <p>Por qué: <Bold text={item.why} /></p> : null}
              </li>
            ))}
          </ol>
        </Section>

        {content.mistakes.length ? (
          <Section title="Errores típicos explicados" intro="Los errores que más se repiten con este tema, con la forma correcta y la explicación.">
            <ul className={sheet.mistakes}>
              {content.mistakes.map((mistake) => <li key={mistake.wrong} data-error><s>{mistake.wrong}</s> → <strong>{mistake.right}</strong>. <Bold text={mistake.why} /></li>)}
            </ul>
          </Section>
        ) : null}

        <div className={print.noPrint}>
          <Section title="Cómo usar este solucionario">
            <div className={styles.prose}>
              <p>Deja que el alumno haga primero la ficha sin mirar. Después, en lugar de dar solo la respuesta, lee con la clase la explicación de los ejercicios que fallaron más: es ahí donde se aprende la regla. Si un error se repite en varios alumnos, vuelve a la parte «Entender» de la <Link className={styles.textLink} href={ficha.freePath}>ficha</Link> antes de seguir.</p>
              {units.length ? <p>Esta ficha acompaña {units.map((item, index) => <span key={item.path}>{index ? " y " : ""}la <Link className={styles.textLink} href={item.path}>unidad {item.number} de {item.levelLabel}</Link></span>)}: allí tienes un juego de conversación y el error típico de la unidad. Más manuales en <Link className={styles.textLink} href={MANUALES_PATH}>material por unidad de manual</Link>.</p> : null}
            </div>
          </Section>
          <Section title="Más solucionarios">
            <div className={styles.cardGrid}>{others.map((other) => <Link className={styles.levelCard} key={other.path} href={other.path}><em>{other.ficha.level}</em><b>{other.ficha.name}</b></Link>)}</div>
            <p><Link href={FICHAS_GRATIS_PATH}>Todas las fichas completas y gratis (A1–C2)</Link></p>
          </Section>
        </div>
        <FreeFooter />
      </div>
    </main>
  );
}
