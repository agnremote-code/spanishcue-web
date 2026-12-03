import type { CSSProperties } from "react";
import Link from "next/link";
import { Breadcrumbs, GrowthFooter, JsonLd, Section } from "../growth/components";
import { collectionPageSchema } from "../growth/schema";
import { EleTopbar, eleMetadata } from "../material-ele/components";
import { FICHAS_GRATIS_PATH } from "../material-ele/fichas-gratis";
import { MANUALES_PATH, manualSeries, manualUnits, manualesDescription, manualesTitle } from "./data";
import styles from "../growth/growth.module.css";
import man from "./manuales.module.css";

export const metadata = eleMetadata(MANUALES_PATH, manualesTitle, manualesDescription);

/** The series cards are our own illustration (gradient and shapes), never the publisher's cover. */
export default function ManualesPage() {
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={collectionPageSchema({ pathname: MANUALES_PATH, name: manualesTitle, description: manualesDescription, inLanguage: "es", about: ["manuales de ELE", "Aula Internacional"], items: manualUnits.map((item) => ({ name: `${item.levelLabel}, unidad ${item.number}`, href: item.path })) })} />
          <EleTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Manuales", href: MANUALES_PATH }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Material por unidad de manual</p>
            <h1 className={styles.title}>Material ELE para cada unidad de tu manual</h1>
            <p className={styles.lead}>
              Si das clase con un manual, aquí encuentras material propio para cada unidad: qué gramática y qué funciones trabaja, tres fichas gratis
              para practicarla, un juego de conversación y el error típico de la unidad. Empezamos por Aula Internacional Plus 1 y vamos sumando niveles y series.
            </p>
          </section>

          <Section title="Series">
            <div className={man.series}>
              {manualSeries.map((series) => (
                <a key={series.slug} href={`#${series.slug}`} className={man.cover} style={{ background: `linear-gradient(135deg, ${series.palette[0]}, ${series.palette[1]})` } as CSSProperties} aria-label={`${series.name}, de ${series.publisher}`}>
                  <b>{series.name}</b>
                  <span>{series.publisher}{series.levels.length ? ` · ${series.levels.length} niveles` : ""}</span>
                  <small>{series.note}</small>
                </a>
              ))}
            </div>
          </Section>

          {manualSeries.map((series) => (
            <Section key={series.slug} id={series.slug} title={series.name}>
              {series.levels.length ? series.levels.map((level) => {
                const units = manualUnits.filter((item) => item.level === level.slug);
                return (
                  <div key={level.slug} id={level.slug} className={man.level}>
                    <h3>{level.label} · {level.cefr}</h3>
                    {level.live && units.length ? (
                      <ul className={man.units}>
                        {units.map((item) => (
                          <li key={item.path}><Link href={item.path}><b>Unidad {item.number}: {item.manualTitle}</b><span>{item.grammar.slice(0, 3).join(" · ")}</span></Link></li>
                        ))}
                      </ul>
                    ) : <p className={man.pending}>En preparación.</p>}
                  </div>
                );
              }) : <p className={man.pending}>{series.note}</p>}
            </Section>
          ))}

          <Section title="Cómo están hechas estas páginas">
            <div className={styles.prose}>
              <p>Cada página resume con nuestras palabras lo que el índice público del libro dice de la unidad y cita la fuente. No reproducimos textos, imágenes ni ejercicios de ningún manual: las fichas, los juegos y las explicaciones son material propio de SpanishCue, pensado para usar junto al libro.</p>
              <p>SpanishCue no está afiliado a Difusión, Edinumen ni a ninguna otra editorial. Los nombres de los manuales solo indican con qué libro es compatible cada página. Si buscas fichas sin manual, tienes las <Link className={styles.textLink} href={FICHAS_GRATIS_PATH}>fichas ELE completas y gratis</Link> de A1 a C2.</p>
            </div>
          </Section>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
