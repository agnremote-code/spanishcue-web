import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd } from "../growth/components";
import { faqPageSchema, organizationRef } from "../growth/schema";
import { EleTopbar, eleMetadata } from "../material-ele/components";
import { immersiveWorldGameByLessonId } from "../resource-seo";
import { SITE_ORIGIN } from "../seo";
import {
  FREE_PLAN_3D_WORLDS,
  FREE_PLAN_CLASSES,
  MONTHLY_CENTS,
  SITE_CLASS_COUNT,
  amount,
  annualCentsAt,
  usd,
} from "../site-facts";
import styles from "../growth/growth.module.css";

/**
 * Page for the query «cómo preparar una clase en 10 minutos» (Ale,
 * 2026-12-08: keyword 7 of his SEO queue). The long guide
 * /material-ele/guia/preparar-una-clase-de-espanol-rapido (tú, link hub,
 * no search traffic in the last 28 days) stays as is; this page takes a
 * different angle: a one-page plan sheet to copy, three real cases (online
 * one-to-one, a group, a brand-new student) and the zero-minute fallback.
 *
 * Ale's rules: rioplatense «vos» (exemptions in
 * docs/audits/neutral-spanish-20261003/exemptions.json), at most three body
 * links to spanishcue.com, no third-party links or competitors, figures from
 * app/site-facts.ts and the catalog, three verbatim reviews of his private
 * classes with his disclaimer, never reused, and no rating markup of any kind.
 */
export const PREPARAR_PATH = "/como-preparar-una-clase-de-espanol-en-10-minutos";
export const PREPARAR_MODIFIED = "2026-12-08";

const FREE_CLASS_HREF = "/gramatica/indefinido-e-imperfecto";
const WORLDS_3D = immersiveWorldGameByLessonId.size;
const title = "Cómo preparar una clase de español en 10 minutos";
const description = "Cómo preparar una clase de español en 10 minutos: una hoja de plan para copiar, tres casos reales y qué hacer cuando no tenés ni 10 minutos.";

const baseMetadata = eleMetadata(PREPARAR_PATH, title, description);
export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, title, description, siteName: "SpanishCue" },
  twitter: { card: "summary_large_image", title, description },
} satisfies Metadata;

type Review = { quote: string; translation: string; name: string; role: string; date: string; tag: string };

/** Verbatim (excerpts where shortened), from Ale's export of his private-student reviews (2024–2026). */
const reviews: Review[] = [
  {
    tag: "Sobre el material",
    quote: "Excellent preparation, great energy, motivates to learn and leads you through it! 10/10",
    translation: "Excelente preparación, mucha energía, te motiva a aprender y te guía en el proceso. 10/10.",
    name: "Pavlo",
    role: "alumno particular",
    date: "mayo de 2026",
  },
  {
    tag: "Sobre el método",
    quote: "He teaches in such a fun and engaging way that every lesson feels enjoyable and motivating. He always brings great energy, explains everything clearly, and makes sure I really understand the material.",
    translation: "Enseña de una forma tan divertida y atrapante que cada clase se disfruta y motiva. Siempre llega con mucha energía, explica todo con claridad y se asegura de que realmente entienda el contenido.",
    name: "Nalan",
    role: "alumna particular",
    date: "octubre de 2025",
  },
  {
    tag: "Sobre la progresión",
    quote: "Always so much fun and very interactive and I am learning a lot! He is very patient, very knowledgeable and supportive and makes the lessons a lot of fun that you don't even realise how much you're learning",
    translation: "Siempre es muy divertido y muy interactivo, ¡y estoy aprendiendo un montón! Es muy paciente, sabe muchísimo, te apoya y hace las clases tan divertidas que ni te das cuenta de cuánto estás aprendiendo.",
    name: "Emily",
    role: "alumna particular",
    date: "septiembre de 2025",
  },
];

const sheet: { minute: string; question: string; example: string }[] = [
  { minute: "Minuto 1", question: "¿Qué va a poder decir el alumno al terminar?", example: "«Contar qué hizo el fin de semana usando cinco verbos en pasado.»" },
  { minute: "Minutos 2 y 3", question: "¿Qué clase ya armada cubre eso?", example: "Una clase de indefinido de A2, abierta en otra pestaña." },
  { minute: "Minuto 4", question: "¿Qué parte salteo y qué parte estiro?", example: "Teoría rápida, porque ya la vio; más tiempo en la conversación." },
  { minute: "Minutos 5 y 6", question: "¿Con qué pregunta personal arranco?", example: "«¿Qué fue lo mejor que te pasó esta semana?»" },
  { minute: "Minutos 7 y 8", question: "¿Qué va a hacer con la lengua durante diez minutos?", example: "Contarme un viaje que salió mal, con detalles." },
  { minute: "Minuto 9", question: "¿Cómo cierro?", example: "Tres frases: qué puede decir hoy que antes no podía." },
  { minute: "Minuto 10", question: "¿Qué queda para la casa?", example: "Escribir el viaje en diez líneas y mandármelo." },
];

function buildFaq(annual: string) {
  return [
    { question: "¿Se puede preparar una clase de español en 10 minutos de verdad?", answer: "Sí, si no empezás de cero. Los diez minutos son para decidir: el objetivo, la clase, qué saltear, la pregunta de entrada y el cierre. Si además tenés que buscar y armar el material, no alcanza ni una hora." },
    { question: "¿Qué hago si el alumno es nuevo y no sé su nivel?", answer: "Prepará una clase un nivel por debajo del que creés y tres preguntas de conversación. Si responde con soltura, subís en la misma clase. Tres respuestas te dicen más que un test." },
    { question: "¿Sirve para clases presenciales?", answer: "Sí. La hoja es la misma. Cambia el soporte: proyectás en vez de compartir pantalla, y si trabajás con papel, imprimís la ficha del tema." },
    { question: "¿Necesito pagar para usar este método?", answer: `No. Funciona con cualquier material ya armado. Si querés probarlo con clases completas, la cuenta gratis de SpanishCue no pide tarjeta e incluye ${FREE_PLAN_CLASSES} clases y ${FREE_PLAN_3D_WORLDS} mundo 3D.` },
    { question: "¿Cuánto cuesta tener todas las clases listas?", answer: `El plan PRO abre las ${SITE_CLASS_COUNT} clases por ${usd(MONTHLY_CENTS, "es")} al mes o ${annual} al año, sin permanencia y con 30 días de garantía sobre el primer pago.` },
    { question: "¿Y si no tengo ni diez minutos?", answer: "Abrí una clase de gramática completa y dala tal cual. Ya trae la secuencia, las preguntas y el cierre. Tu única decisión es el nivel." },
  ];
}

function jsonLd(nowMs: number) {
  const url = `${SITE_ORIGIN}${PREPARAR_PATH}`;
  const returnPolicy = {
    "@type": "MerchantReturnPolicy",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 30,
    refundType: "https://schema.org/FullRefund",
    returnFees: "https://schema.org/FreeReturn",
    description: "Garantía de 30 días sobre el primer pago de cada cuenta.",
  };
  const offer = (name: string, cents: number, unit: string, duration: string) => ({
    "@type": "Offer",
    name,
    price: amount(cents, "en"),
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: `${SITE_ORIGIN}/pricing`,
    hasMerchantReturnPolicy: returnPolicy,
    priceSpecification: { "@type": "UnitPriceSpecification", price: amount(cents, "en"), priceCurrency: "USD", unitText: unit, billingDuration: duration },
  });
  const paid = [offer("SpanishCue PRO mensual", MONTHLY_CENTS, "mes", "P1M"), offer("SpanishCue PRO anual", annualCentsAt(nowMs), "año", "P1Y")];
  const free = { "@type": "Offer", name: "Cuenta gratis", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock", url: `${SITE_ORIGIN}${FREE_CLASS_HREF}` };
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "es",
    isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
    about: { "@id": `${url}#app` },
    dateModified: PREPARAR_MODIFIED,
  };
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: "SpanishCue",
        url: SITE_ORIGIN,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        inLanguage: ["es", "en"],
        description: `Biblioteca de ${SITE_CLASS_COUNT} clases de español interactivas y listas para enseñar, de A1 a C2, para profesores de español como lengua extranjera.`,
        audience: { "@type": "EducationalAudience", educationalRole: "teacher" },
        publisher: organizationRef,
        offers: [free, ...paid],
      },
      {
        "@type": "Product",
        "@id": `${url}#product`,
        name: "SpanishCue PRO",
        brand: { "@type": "Brand", name: "SpanishCue" },
        description: `Acceso completo a las ${SITE_CLASS_COUNT} clases de SpanishCue, con ${WORLDS_3D} mundos 3D de conversación y comprensión auditiva.`,
        offers: paid,
      },
    ],
  };
  return [webPage, graph];
}

/** Server clock at request time: the founder price closes by date, so the copy follows the clock. */
function requestTime() {
  return Date.now();
}

export default function Page() {
  const nowMs = requestTime();
  const annual = usd(annualCentsAt(nowMs), "es");
  const faq = buildFaq(annual);
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          {jsonLd(nowMs).map((data, index) => <JsonLd key={index} data={data} />)}
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Preparar una clase en 10 minutos", href: PREPARAR_PATH }]} />

          <section className={styles.hero}>
            <p className={styles.eyebrow}>Hoja de plan para copiar</p>
            <h1 className={styles.title}>Cómo preparar una clase de español en 10 minutos (y que salga bien)</h1>
            <p className={styles.lead}>
              Diez minutos alcanzan para preparar una buena clase de español si dejás de fabricar material y te dedicás solo a decidir. Acá tenés una hoja de plan de diez preguntas cronometradas, tres casos reales y un plan para los días en que no tenés ni eso.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="regla-title">
            <h2 id="regla-title">La regla: en 10 minutos se decide, no se fabrica</h2>
            <div className={styles.panel}>
              <p>Si preparar te lleva una hora, casi seguro que no estás preparando: estás fabricando. Buscás un texto, armás diapositivas, inventás ejercicios y pensás preguntas desde cero. Eso no entra en diez minutos ni en treinta.</p>
              <p>Preparar en serio es otra cosa: decidir qué necesita tu alumno hoy y elegir qué usar. Para eso, el material tiene que existir antes. Puede ser una biblioteca de clases ya armadas, tu propia carpeta ordenada o una mezcla de las dos. Lo que no puede ser es una hoja en blanco.</p>
              <p>Con el material resuelto, la preparación se reduce a una hoja con siete preguntas. Contestarlas lleva diez minutos.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="hoja-title">
            <h2 id="hoja-title">La hoja de plan para preparar una clase de español en 10 minutos</h2>
            <div className={styles.panel}>
              <p>Copiala en un papel o en una nota del teléfono y completala antes de cada clase. El ejemplo es de un alumno A2 que quiere hablar de su fin de semana.</p>
              <ol>
                {sheet.map((row) => (
                  <li key={row.minute}><strong>{row.minute}. {row.question}</strong> {row.example}</li>
                ))}
              </ol>
              <p>Fijate que no hay ningún paso de «buscar» ni de «armar». Si en el minuto 2 no encontrás una clase que cubra el objetivo, el problema no es tu preparación: es que te falta material. Resolvelo una vez y no todos los días.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="casos-title">
            <h2 id="casos-title">Tres casos reales</h2>
            <div className={styles.panel}>
              <h3>Clase online uno a uno, alumno de siempre</h3>
              <p>Es el caso más fácil. Ya sabés su nivel, qué le cuesta y de qué le gusta hablar. La hoja te lleva cinco minutos: elegís la clase siguiente en su recorrido, salteás lo que ya domina y preparás una pregunta sobre algo que te contó la semana pasada. Esa pregunta vale más que cualquier calentamiento genérico.</p>
              <h3 style={{ marginTop: 18 }}>Grupo pequeño con niveles mezclados</h3>
              <p>Elegí la clase por el nivel del alumno más flojo y prepará la conversación para el más fuerte. En el minuto 7 pensá una tarea con dos versiones: la simple («contá qué hiciste») y la exigente («contá qué hiciste y qué harías distinto»). Todos trabajan sobre lo mismo, cada uno a su altura.</p>
              <h3 style={{ marginTop: 18 }}>Alumno nuevo, nivel desconocido</h3>
              <p>No prepares una clase de diagnóstico: prepará una clase normal un nivel por debajo de lo que te dijo y tres preguntas de conversación de dificultad creciente. En los primeros minutos escuchás cómo responde y decidís si subís. Así la primera clase ya es una clase de verdad, no un examen.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="cero-title">
            <h2 id="cero-title">Cuando no tenés ni 10 minutos</h2>
            <div className={styles.panel}>
              <p>Pasa: el alumno anterior se alargó, alguien pidió una clase de último momento, el día se desarmó. Para esos casos conviene tener una clase que se dé sola: una secuencia completa con teoría, práctica, escucha, conversación y cierre, donde tu única decisión es el nivel.</p>
              <p>Probalo con la clase de <Link className={styles.textLink} href={FREE_CLASS_HREF}>indefinido e imperfecto (A2)</Link>, que se abre entera con la cuenta gratis, sin tarjeta. Si la das sin preparar nada y funciona, ya sabés que tenés un plan de emergencia para cada nivel.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="errores-title">
            <h2 id="errores-title">Cuatro errores que estiran la preparación</h2>
            <div className={styles.panel}>
              <ul>
                <li><strong>Preparar un tema entero.</strong> Una clase es un objetivo, no un capítulo. El subjuntivo no entra en una hora; pedir un favor con subjuntivo, sí.</li>
                <li><strong>Buscar el material perfecto.</strong> No existe. Sirve el que termina con el alumno hablando; lo demás se ajusta en clase.</li>
                <li><strong>Armar más de lo que vas a usar.</strong> Si siempre te sobra la mitad, preparás el doble de lo necesario.</li>
                <li><strong>Olvidarte del cierre.</strong> Sin las tres frases finales, el alumno no sabe qué aprendió y vos no sabés qué preparar la próxima vez.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="spanishcue-title">
            <h2 id="spanishcue-title">El material que hace posible los 10 minutos</h2>
            <div className={styles.panel}>
              <p>La hoja funciona con cualquier material ya armado. Si no tenés uno, SpanishCue es una biblioteca de {SITE_CLASS_COUNT} clases de español listas para enseñar, de A1 a C2, más {WORLDS_3D} mundos 3D de conversación. Cada clase resuelve los minutos 2 a 9 de la hoja: ya trae el orden, la práctica, las preguntas y el cierre.</p>
              <p>La cuenta gratis no pide tarjeta e incluye {FREE_PLAN_CLASSES} clases completas y {FREE_PLAN_3D_WORLDS} mundo 3D. El plan PRO cuesta {usd(MONTHLY_CENTS, "es")} al mes o {annual} al año, sin permanencia; el detalle está en <Link className={styles.textLink} href="/pricing">la página de precios</Link>. Para el material suelto, tenés las <Link className={styles.textLink} href="/material-ele">fichas y actividades gratis</Link>.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resenas-title">
            <h2 id="resenas-title">Lo que se nota cuando una clase está bien preparada</h2>
            <p className={styles.sectionIntro}>Reseñas de alumnos de clases particulares, de 2024 a 2026. Texto sin editar salvo el nombre de la marca.</p>
            <div className={styles.panel}>
              <p>Estas opiniones son de alumnos particulares de Ale, el profesor que hace SpanishCue, y hablan de sus clases, no de la plataforma. Las elegimos porque muestran lo que el alumno percibe de una buena preparación: energía, claridad y la sensación de avanzar sin esfuerzo.</p>
              {reviews.map((review) => (
                <figure key={review.name} style={{ margin: "18px 0 0" }}>
                  <p className={styles.eyebrow} style={{ margin: "0 0 6px" }}>{review.tag}</p>
                  <blockquote lang="en" style={{ margin: 0, fontStyle: "italic" }}>«{review.quote}»</blockquote>
                  <p style={{ margin: "6px 0 0" }}>({review.translation})</p>
                  <figcaption style={{ margin: "6px 0 0", fontWeight: 700 }}>{review.name}, {review.role}, {review.date}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="para-quien-title">
            <h2 id="para-quien-title">Para quién sirve este método y para quién no</h2>
            <div className={styles.panel}>
              <h3>Sirve si…</h3>
              <ul>
                <li>Das varias clases por día y la preparación te come las tardes.</li>
                <li>Trabajás con adultos, online o con proyector.</li>
                <li>Ya tenés material ordenado o estás dispuesto a tenerlo.</li>
              </ul>
              <h3 style={{ marginTop: 18 }}>No sirve si…</h3>
              <ul>
                <li>Querés crear todo tu material desde cero: eso lleva horas, y está bien que las lleve.</li>
                <li>Das clase a niños, donde la preparación incluye materiales físicos.</li>
                <li>Seguís un libro de texto al pie de la letra: ahí la clase ya está decidida.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="faq-title">
            <h2 id="faq-title">Preguntas frecuentes sobre cómo preparar una clase de español en 10 minutos</h2>
            <Faq items={faq} />
          </section>

          <section className={styles.section} aria-labelledby="cierre-title">
            <h2 id="cierre-title">Probá la hoja con tu próxima clase</h2>
            <div className={styles.panel}>
              <p>Copiá la hoja, abrí una clase ya armada y cronometrá los diez minutos. Si la clase de indefinido e imperfecto encaja con tu próximo alumno, empezá por ahí: no pide cuenta.</p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryButton} href={FREE_CLASS_HREF}>Abrir la clase gratis</Link>
              </div>
            </div>
          </section>

        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
