import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../growth/components";
import { breadcrumbSchema, faqPageSchema, webPageSchema } from "../../growth/schema";
import { EleBuyBand, EleTopbar, ElePageDates, eleMetadata } from "../../material-ele/components";
import { Respuesta } from "../../material-ele/ListoParaClase";
import { PACK_LEVELS, PACKS_PATH, packLessons, packPath } from "../../lesson-packs";
import { LESSON_SALE_CENTS } from "../../lesson-sale";
import {
  ANNUAL_CENTS, DAY_PASS_CENTS, DAY_PASS_HOURS, FREE_PLAN_CLASSES, LEVEL_PACK_CENTS, MONTHLY_CENTS, MONTHLY_TEST_ENDS_AT,
  REGULAR_MONTHLY_CENTS, SITE_CLASS_COUNT, usd,
} from "../../site-facts";
import { COMPARATIVAS_PATH, PACK_VS_SUB_PATH } from "../data";
import styles from "../../growth/growth.module.css";
import ele from "../../material-ele/material-ele.module.css";

/**
 * «Pack de gramática vs suscripción» (Ale, 2026-12-03: comparison pages capture whoever is already comparing).
 * Every figure comes from app/site-facts.ts, app/lesson-sale.ts and app/lesson-packs.ts.
 */
const pack = usd(LEVEL_PACK_CENTS);
const monthly = usd(MONTHLY_CENTS);
const annual = usd(ANNUAL_CENTS);
const regularMonthly = usd(REGULAR_MONTHLY_CENTS);
const [testYear, testMonth, testDay] = MONTHLY_TEST_ENDS_AT.split("-");
const testEnds = `${Number(testDay)}/${Number(testMonth)}/${testYear}`;
const counts = PACK_LEVELS.map((level) => packLessons(level).length);
const minCount = Math.min(...counts);
const maxCount = Math.max(...counts);
/** Months of the monthly plan that cost more than one pack. */
const monthsOverPack = Math.ceil(LEVEL_PACK_CENTS / MONTHLY_CENTS);
/** Packs whose total costs more than the year. */
const packsOverYear = Math.ceil(ANNUAL_CENTS / LEVEL_PACK_CENTS);

const title = `Pack de gramática o suscripción PRO: cuál conviene | SpanishCue`;
const h1 = "Pack de gramática o suscripción: ¿qué conviene a un profesor de español?";
const description = `Pack de gramática de un nivel (${pack}, pago único) frente a PRO mensual (${monthly}) o anual (${annual}): qué incluye cada uno y cuándo conviene.`;
const answer = `Si solo das gramática de un nivel, el pack (${pack}, un pago, para siempre) es lo más barato. Si das varios niveles, conversación o mundos 3D, el anual (${annual}) trae las ${SITE_CLASS_COUNT} clases.`;

export const metadata = eleMetadata(PACK_VS_SUB_PATH, title, description);
const dates = { datePublished: "2026-12-03", dateModified: "2026-12-03" };

const rows: { label: string; pack: string; monthly: string; annual: string }[] = [
  { label: "Precio", pack: `${pack}, un solo pago`, monthly: `${monthly} al mes`, annual: `${annual} al año` },
  { label: "Qué incluye", pack: `Todas las clases PRO de gramática de un nivel (${minCount} a ${maxCount} según el nivel)`, monthly: `Las ${SITE_CLASS_COUNT} clases, de A1 a C2`, annual: `Las ${SITE_CLASS_COUNT} clases, de A1 a C2` },
  { label: "Gramática", pack: "Un nivel, el que elijas", monthly: "Todos los niveles", annual: "Todos los niveles" },
  { label: "Conversación, escucha y mundos 3D", pack: "No", monthly: "Sí", annual: "Sí" },
  { label: "Cuánto dura", pack: "Para siempre: las clases quedan en tu cuenta", monthly: "Mientras sigas suscrito", annual: "Un año, renovable" },
];

const faq = [
  { question: "¿El pack se renueva o cobra todos los meses?", answer: `No. El pack de gramática se paga una vez (${pack}) y sus clases quedan en tu cuenta para siempre. No hay renovación.` },
  { question: "¿Cuándo sale más barato el pack que el mensual?", answer: `Desde el mes ${monthsOverPack}: ${monthsOverPack} meses de PRO mensual (${usd(MONTHLY_CENTS * monthsOverPack)}) ya cuestan más que un pack (${pack}). A cambio, el mensual incluye todos los niveles y la conversación.` },
  { question: "¿Y si necesito varios niveles?", answer: `Con ${packsOverYear} packs (${usd(LEVEL_PACK_CENTS * packsOverYear)}) ya pagas más que el anual (${annual}), que incluye todos los niveles y el resto de la biblioteca.` },
  { question: "¿El mensual se queda en ese precio?", answer: `${monthly} es el precio de prueba de este mes. Desde el ${testEnds}, las suscripciones mensuales nuevas vuelven a ${regularMonthly}; las que ya existan conservan su precio.` },
  { question: "¿Hay otras formas de probar antes de pagar?", answer: `Sí: el plan gratis con ${FREE_PLAN_CLASSES} clases, sin tarjeta; el pase de ${usd(DAY_PASS_CENTS)} por ${DAY_PASS_HOURS} horas; o una clase suelta por ${usd(LESSON_SALE_CENTS)}.` },
];

/** SpanishCue's own options compared: grammar level pack vs PRO subscription. */
export default function PackVsSuscripcionPage() {
  const crumbs = [{ name: "SpanishCue", href: "/" }, { name: "Comparativas", href: COMPARATIVAS_PATH }, { name: h1, href: PACK_VS_SUB_PATH }];
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: PACK_VS_SUB_PATH, name: title, description, inLanguage: "es", dates, about: ["material ELE", "pack de gramática", "suscripción"] })} />
          <JsonLd data={breadcrumbSchema(crumbs)} />
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar />
          <Breadcrumbs items={crumbs} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Comparativa de planes de SpanishCue</p>
            <h1 className={styles.title}>{h1}</h1>
            <Respuesta text={answer} />
            <ElePageDates dates={dates} />
          </section>

          <Section title="Pack, mensual y anual, lado a lado">
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr><th scope="col">Dimensión</th><th scope="col">Pack de gramática</th><th scope="col">PRO mensual</th><th scope="col">PRO anual</th></tr></thead>
                <tbody>
                  {rows.map((row) => <tr key={row.label}><th scope="row">{row.label}</th><td>{row.pack}</td><td>{row.monthly}</td><td>{row.annual}</td></tr>)}
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="Cuándo conviene cada uno">
            <div className={styles.twoCol}>
              <article className={styles.panel}>
                <h3>Elige el pack si...</h3>
                <ul>
                  <li>Tus alumnos están casi todos en el mismo nivel.</li>
                  <li>Buscas clases de gramática listas para proyectar, no conversación.</li>
                  <li>Prefieres pagar una vez y no tener suscripción.</li>
                </ul>
                <p><Link className={styles.textLink} href={PACKS_PATH}>Ver los packs de gramática por nivel</Link></p>
              </article>
              <article className={styles.panel}>
                <h3>Elige PRO si...</h3>
                <ul>
                  <li>Das clase a alumnos de varios niveles.</li>
                  <li>Quieres también conversación, escucha y mundos 3D.</li>
                  <li>Quieres la biblioteca entera, sin elegir nivel.</li>
                </ul>
                <p><Link className={styles.textLink} href="/pricing">Ver los planes PRO</Link></p>
              </article>
            </div>
          </Section>

          <Section title="Los seis packs">
            <ul>{PACK_LEVELS.map((level, index) => <li key={level}><Link className={styles.textLink} href={packPath(level)}>Pack de gramática {level}</Link>: {counts[index]} clases, {pack}</li>)}</ul>
          </Section>

          <Section title="Preguntas frecuentes">
            <Faq items={faq} />
          </Section>

          <Section title="Más comparativas">
            <ul>
              <li><Link className={styles.textLink} href={COMPARATIVAS_PATH}>SpanishCue frente a otros sitios de material ELE</Link></li>
              <li><Link className={styles.textLink} href="/alternativa-a-profedeele">SpanishCue y ProfeDeELE comparados</Link></li>
            </ul>
          </Section>
          <EleBuyBand />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
