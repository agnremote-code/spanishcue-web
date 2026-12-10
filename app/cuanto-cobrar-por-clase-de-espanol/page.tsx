import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, GrowthFooter, JsonLd } from "../growth/components";
import { TEAM_PATH, articleSchema } from "../growth/schema";
import { EleTopbar, eleMetadata } from "../material-ele/components";
import { SITE_CLASS_COUNT, annualCentsAt, usd } from "../site-facts";
import styles from "../growth/growth.module.css";
import ele from "../material-ele/material-ele.module.css";

/**
 * Fórmula SEO/GEO 60 días, paso 6 (2026-12-10): the teacher-side rates page.
 * The «spanish tutor cost» SERP is learner intent (marketplaces), so this page
 * answers the tutor's question instead: what to charge and what is left per
 * hour of real work. Market figures are the ones already published and sourced
 * in /guides/online-spanish-tutor-rates (Preply and Superprof directories,
 * December 2026); every other number is computed below from stated
 * assumptions, so the tables never drift from the arithmetic. The SpanishCue
 * price follows the server clock (the annual price changes when the founder
 * price closes). Neutral «tú», no FAQPage (not a buying page).
 */
export const COBRAR_PATH = "/cuanto-cobrar-por-clase-de-espanol";
const DATES = { datePublished: "2026-12-10", dateModified: "2026-12-10" };
const PREPLY_URL = "https://preply.com/en/online/spanish-tutors";
const SUPERPROF_URL = "https://www.superprof.com/lessons/spanish/online/";
/** Illustrative platform commission, stated as such on the page. */
const FEE = 0.2;
const LESSON_MIN = 50;

const title = "Cuánto cobrar por una clase de español online";
const description = "Cuánto cobrar por una clase de español online: precios de referencia de 2026, cuánto te queda por hora tras comisión y preparación, y tu precio mínimo.";

const baseMetadata = eleMetadata(COBRAR_PATH, title, description);
export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, title, description, siteName: "SpanishCue", type: "article" },
  twitter: { card: "summary_large_image", title, description },
} satisfies Metadata;

const money = (value: number) => {
  const rounded = Math.round(value * 100) / 100;
  return `US$${rounded.toLocaleString("es", { minimumFractionDigits: Number.isInteger(rounded) ? 0 : 2, maximumFractionDigits: 2 })}`;
};
const perHourOfWork = (price: number, prepMin: number) => (price * (1 - FEE) * 60) / (LESSON_MIN + prepMin);
const floorPrice = (monthlyGoal: number, lessonsPerMonth: number) => monthlyGoal / lessonsPerMonth / (1 - FEE);

const PRICES = [15, 20, 25, 30];
const PREPS = [0, 15, 30, 60];
const GOALS = [800, 1200, 1600];
const LOADS = [60, 80];

/** Server clock at request time: the founder price closes by date, so the copy follows the clock. */
function requestTime() {
  return Date.now();
}

export default function CuantoCobrarPage() {
  const annualCents = annualCentsAt(requestTime());
  const annualPerMonth = usd(Math.round(annualCents / 12), "es");
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={articleSchema({ pathname: COBRAR_PATH, headline: title, description, dates: DATES, inLanguage: "es", about: ["Tarifas de profesores de español", "Clases de español online", "Precio por clase"] })} />
          <EleTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Cuánto cobrar por clase", href: COBRAR_PATH }]} />

          <section className={styles.hero}>
            <p className={styles.eyebrow}>Para profesores de español · diciembre de 2026</p>
            <h1 className={styles.title}>Cuánto cobrar por una clase de español online: tablas con la cuenta hecha</h1>
            <p className={styles.lead}>
              Como referencia, en diciembre de 2026 el directorio de Preply mostraba un promedio de US$17 por clase de español de 50 minutos y
              el de Superprof en Estados Unidos, US$25 por hora. Son precios que publican los propios profesores. Lo que decide si tu precio
              funciona no es la cifra de la clase, sino lo que te queda por hora de trabajo: con una comisión del 20 % y 30 minutos de
              preparación, una clase de US$20 te deja {money(perHourOfWork(20, 30))} por hora.
            </p>
            <p className={ele.dates}>
              Por <Link href={TEAM_PATH} rel="author">Ale</Link>, profesor de ELE con más de diez años de clases · Publicado el 10 de diciembre de 2026
            </p>
          </section>

          <section className={styles.section} id="por-hora" aria-labelledby="por-hora-title">
            <h2 id="por-hora-title">Cuánto te queda por hora de trabajo</h2>
            <div className={styles.panel}>
              <p>
                Clase de {LESSON_MIN} minutos y comisión de plataforma del {FEE * 100} % (ilustrativa: cada plataforma cobra distinto, y si das
                clases por tu cuenta es 0 %). Las columnas suman el tiempo que dedicas a preparar cada clase.
              </p>
              <div className={ele.tableWrap}>
                <table className={ele.compare}>
                  <caption>Ingreso neto por hora de trabajo, en dólares, según el precio y la preparación</caption>
                  <thead><tr><th scope="col">Precio de la clase</th>{PREPS.map((prep) => <th scope="col" key={prep}>{prep ? `+${prep} min de preparación` : "Sin preparación"}</th>)}</tr></thead>
                  <tbody>
                    {PRICES.map((price) => (
                      <tr key={price}><th scope="row">{money(price)}</th>{PREPS.map((prep) => <td key={prep}>{money(perHourOfWork(price, prep))}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginTop: 14 }}>
                Mira la diagonal: una clase de US$25 con una hora de preparación rinde menos por hora ({money(perHourOfWork(25, 60))}) que
                una de US$15 sin preparación ({money(perHourOfWork(15, 0))}). Subir el precio ayuda, pero bajar la preparación ayuda igual o más.
              </p>
            </div>
          </section>

          <section className={styles.section} id="precio-minimo" aria-labelledby="minimo-title">
            <h2 id="minimo-title">Tu precio mínimo según lo que necesitas ganar</h2>
            <div className={styles.panel}>
              <p>
                El precio mínimo es el que cubre tu meta mensual después de la comisión. Sesenta clases al mes son unas quince por semana;
                ochenta, unas veinte.
              </p>
              <div className={ele.tableWrap}>
                <table className={ele.compare}>
                  <caption>Precio mínimo por clase con comisión del {FEE * 100} %</caption>
                  <thead><tr><th scope="col">Meta mensual neta</th>{LOADS.map((load) => <th scope="col" key={load}>{load} clases al mes</th>)}</tr></thead>
                  <tbody>
                    {GOALS.map((goal) => (
                      <tr key={goal}><th scope="row">{money(goal)}</th>{LOADS.map((load) => <td key={load}>{money(floorPrice(goal, load))}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginTop: 14 }}>
                Con ese mínimo arma tres precios: el mínimo (por debajo no aceptas alumnos nuevos), el objetivo (el que paga la mayoría) y uno
                más alto para probar cuando tengas la agenda llena o un nicho, como exámenes DELE o español para empresas.
              </p>
            </div>
          </section>

          <section className={styles.section} id="referencias" aria-labelledby="ref-title">
            <h2 id="ref-title">Precios de referencia y de dónde salen</h2>
            <div className={styles.panel}>
              <ul>
                <li><b>Preply:</b> promedio de US$17 por clase de 50 minutos en su directorio de profesores de español online (diciembre de 2026). <a className={styles.textLink} href={PREPLY_URL} rel="noreferrer">Fuente</a>.</li>
                <li><b>Superprof (Estados Unidos):</b> promedio de US$25 por hora para clases de español online (diciembre de 2026). <a className={styles.textLink} href={SUPERPROF_URL} rel="noreferrer">Fuente</a>.</li>
              </ul>
              <p>
                Son promedios de precios publicados, no de lo que cobra cada profesor ni de lo que le queda. Tu país, tu experiencia, la
                plataforma y el tipo de alumno cambian mucho la cifra: úsalos para ubicarte, no para copiar.
              </p>
            </div>
          </section>

          <section className={styles.section} id="preparacion" aria-labelledby="prep-title">
            <h2 id="prep-title">La forma más rápida de subir lo que ganas por hora</h2>
            <div className={styles.panel}>
              <p>
                Las tablas muestran que cada media hora de preparación que te ahorras vale tanto como subir el precio. SpanishCue es una
                herramienta para enseñar español: {SITE_CLASS_COUNT} clases interactivas listas para dar en pantalla compartida, con explicación,
                práctica, audio y conversación final. Con el plan anual sale {annualPerMonth} por mes: si te ahorra una sola preparación al mes,
                ya se pagó.
              </p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryButton} href="/pricing#anual">Ver el plan anual</Link>
                <Link className={styles.secondaryButton} href="/gramatica/indefinido-e-imperfecto">Probar una clase gratis</Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
