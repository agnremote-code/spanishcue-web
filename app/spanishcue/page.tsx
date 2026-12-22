import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SpanishCueBrand } from "../SpanishCueBrand";
import { Faq, GrowthFooter, JsonLd } from "../growth/components";
import { faqPageSchema, organizationRef } from "../growth/schema";
import { eleMetadata, pageImage } from "../material-ele/components";
import { fichasGratis } from "../material-ele/fichas-gratis";
import { indiceCount } from "../material-ele/indice";
import { temaPages } from "../material-ele/temas";
import { immersiveWorldGameByLessonId } from "../resource-seo";
import { SITE_ORIGIN } from "../seo";
import {
  ANNUAL_CENTS,
  FOUNDER_LIMIT,
  FREE_PLAN_3D_WORLDS,
  FREE_PLAN_CLASSES,
  FREE_TRIAL_DAYS,
  MONTHLY_CENTS,
  FOUNDER_ANNUAL_CENTS,
  POST_FOUNDER_ANNUAL_CENTS,
  SITE_CLASS_COUNT,
  amount,
  annualCentsAt,
  founderClosesLabel,
  founderPriceOpen,
  usd,
} from "../site-facts";
import styles from "../growth/growth.module.css";

/**
 * Brand page for the query «SpanishCue» (Ale, 2026-12-08: one SEO page per
 * keyword, keyword 1 of his queue). Angle: what SpanishCue is and why it
 * exists. Ale asked for rioplatense Spanish with «vos», so this page is the
 * one exception to the site's neutral «tú» (exemptions registered in
 * docs/audits/neutral-spanish-20261003/exemptions.json).
 *
 * Rules from Ale's brief: at most three links in the body (home, pricing, one
 * real class), no third-party links, every figure from app/site-facts.ts or
 * the catalog, and up to three reviews from his private students, quoted
 * verbatim with his fixed disclaimer. Those reviews are about Ale's private
 * classes, not ratings of the platform, so there is no Review or
 * AggregateRating markup.
 */
export const SPANISHCUE_PATH = "/spanishcue";
export const SPANISHCUE_MODIFIED = "2026-12-08";

const FREE_CLASS_HREF = "/gramatica/indefinido-e-imperfecto";
const WORLDS_3D = immersiveWorldGameByLessonId.size;
const title = "SpanishCue: clases de español listas para enseñar";
const description = `SpanishCue es una biblioteca de ${SITE_CLASS_COUNT} clases de español para profesores de ELE, de A1 a C2. Qué es, por qué existe y cuánto cuesta.`;
const heroImage = pageImage([350]);

/** Share preview (Ale, 2026-12-08): image Ale had generated with ChatGPT, cropped to 1200×630. */
const OG_IMAGE = { url: `${SITE_ORIGIN}/social/spanishcue-pagina-marca-og.jpg`, width: 1200, height: 630, alt: "SpanishCue: tu próxima clase de español, lista en 1 minuto. Un profesor con auriculares comparte una clase en pantalla con una alumna" };
const baseMetadata = eleMetadata(SPANISHCUE_PATH, title, description);
export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, title, description, siteName: "SpanishCue", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
} satisfies Metadata;

type Review = { quote: string; translation: string; name: string; date: string; tag: string };

/** Verbatim, from Ale's export of his private-student reviews (2024–2026). Not reused on later pages of the queue. */
export const spanishcueReviews: Review[] = [
  {
    tag: "Sobre el material",
    quote: "SpanishCue is an excellent teacher, he is very well prepared he has excellent materials which ensure that I speak for the majority of the lesson",
    translation: "SpanishCue es un excelente profesor, viene muy preparado y tiene materiales excelentes que hacen que yo hable durante la mayor parte de la clase.",
    name: "Hugo",
    date: "febrero de 2026",
  },
  {
    tag: "Sobre el método",
    quote: "The lessons have been well structured, and SpanishCue has explained concepts of Spanish very well.",
    translation: "Las clases estuvieron bien estructuradas y SpanishCue explicó muy bien los conceptos del español.",
    name: "Gustavo",
    date: "noviembre de 2025",
  },
  {
    tag: "Sobre la progresión",
    quote: "I have been working with SpanishCue for the last few months, and I can see good improvements in my Spanish skills already! The lessons are individualised and set appropriate work when needed outside of lessons.",
    translation: "Trabajo con SpanishCue desde hace unos meses y ya veo buenas mejoras en mi español. Las clases son individualizadas y, cuando hace falta, deja tareas adecuadas para fuera de clase.",
    name: "Richard",
    date: "mayo de 2026",
  },
];

function priceCopy(nowMs: number) {
  const open = founderPriceOpen(nowMs);
  const annual = usd(annualCentsAt(nowMs), "es");
  const founder = open
    ? `El anual cuesta ${annual} a precio fundador. Ese precio vale para las primeras ${FOUNDER_LIMIT.toLocaleString("es-AR")} suscripciones y hasta el ${founderClosesLabel()}. Desde esa fecha, el anual nuevo pasa a ${usd(POST_FOUNDER_ANNUAL_CENTS, "es")}. Quien entra a ${usd(FOUNDER_ANNUAL_CENTS, "es")} conserva ese precio en cada renovación.`
    : `El anual cuesta ${annual}. El precio fundador de ${usd(FOUNDER_ANNUAL_CENTS, "es")} cerró el ${founderClosesLabel()}: quienes se suscribieron antes lo conservan en cada renovación.`;
  return { open, annual, founder };
}

function buildFaq(annual: string) {
  return [
    {
      question: "¿Puedo probar SpanishCue sin pagar?",
      answer: `Sí, de dos formas. La prueba gratis abre todas las clases durante ${FREE_TRIAL_DAYS} días, sin tarjeta y sin renovación: solo pide tu email. Y la cuenta gratis, que tampoco pide tarjeta y no vence, incluye ${FREE_PLAN_CLASSES} clases completas y ${FREE_PLAN_3D_WORLDS} mundo 3D de conversación. Una es la clase de indefinido e imperfecto, así que la podés usar hoy con un alumno.`,
    },
    {
      question: "¿Funciona con Zoom, Meet o Teams?",
      answer: "Sí. Las clases se abren en el navegador y se comparten como cualquier pestaña. No hay nada para instalar ni archivos para descargar antes de la clase.",
    },
    {
      question: "¿Sirve si doy clases presenciales?",
      answer: "Sí. En el aula proyectás la misma pantalla. La secuencia es igual: teoría, práctica, escucha y conversación. Lo único que cambia es que el grupo responde en voz alta o en papel.",
    },
    {
      question: "¿Tengo permanencia? ¿Cómo cancelo?",
      answer: `No hay permanencia. El mensual (${usd(MONTHLY_CENTS, "es")}) se renueva cada mes y el anual (${annual}) cada año. Cancelás desde Mi cuenta y no hay más renovaciones.`,
    },
    {
      question: "¿Qué pasa si pago y no me sirve?",
      answer: "Tenés 30 días desde tu primer pago para pedir la devolución completa de ese pago. Escribís a soporte desde el mail de tu cuenta y se reintegra por el mismo medio, tarjeta o PayPal. La garantía cubre el primer pago de cada cuenta.",
    },
    {
      question: "¿Hay clases para alumnos que empiezan de cero?",
      answer: "Sí. La progresión empieza desde cero y llega a C2. La clase inicial está pensada para la primera sesión de un principiante absoluto y las clases de nivel inicial tienen apoyo en inglés que activás solo si lo necesitás.",
    },
  ];
}

function jsonLd(nowMs: number, faq: { question: string; answer: string }[]) {
  const url = `${SITE_ORIGIN}${SPANISHCUE_PATH}`;
  const returnPolicy = {
    "@type": "MerchantReturnPolicy",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 30,
    refundType: "https://schema.org/FullRefund",
    returnFees: "https://schema.org/FreeReturn",
    description: "Garantía de 30 días sobre el primer pago de cada cuenta.",
  };
  const offer = (name: string, cents: number, unit: string, duration?: string) => ({
    "@type": "Offer",
    name,
    price: amount(cents, "en"),
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: `${SITE_ORIGIN}/pricing`,
    hasMerchantReturnPolicy: returnPolicy,
    ...(duration ? { priceSpecification: { "@type": "UnitPriceSpecification", price: amount(cents, "en"), priceCurrency: "USD", unitText: unit, billingDuration: duration } } : {}),
  });
  const offers = [
    { "@type": "Offer", name: "Cuenta gratis", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock", url: `${SITE_ORIGIN}${FREE_CLASS_HREF}` },
    offer("SpanishCue PRO mensual", MONTHLY_CENTS, "mes", "P1M"),
    offer("SpanishCue PRO anual", annualCentsAt(nowMs), "año", "P1Y"),
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "es",
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        about: { "@id": `${url}#app` },
        dateModified: SPANISHCUE_MODIFIED,
      },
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
        ...(heroImage ? { image: `${SITE_ORIGIN}${heroImage}` } : {}),
        offers,
      },
      {
        "@type": "Product",
        "@id": `${url}#product`,
        name: "SpanishCue PRO",
        brand: { "@type": "Brand", name: "SpanishCue" },
        description: `Acceso completo a las ${SITE_CLASS_COUNT} clases de SpanishCue: gramática, conversación, escucha, fonética y vocabulario, con ${WORLDS_3D} mundos 3D de conversación.`,
        ...(heroImage ? { image: `${SITE_ORIGIN}${heroImage}` } : {}),
        offers: offers.slice(1),
      },
      faqPageSchema(faq, "es"),
    ],
  };
}

/** Server clock at request time: the founder price closes by date, so the copy follows the clock. */
function requestTime() {
  return Date.now();
}

export default function SpanishCuePage() {
  const nowMs = requestTime();
  const price = priceCopy(nowMs);
  const faq = buildFaq(price.annual);
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={jsonLd(nowMs, faq)} />
          <div className={styles.topbar}>
            <Link href="/" aria-label="SpanishCue, ir a la biblioteca"><SpanishCueBrand variant="compact" /></Link>
          </div>

          <section className={styles.hero}>
            <p className={styles.eyebrow}>Qué es y por qué existe</p>
            <h1 className={styles.title}>SpanishCue: la biblioteca de clases para profesores de español</h1>
            <p className={styles.lead}>
              SpanishCue es una biblioteca de {SITE_CLASS_COUNT} clases de español listas para abrir y enseñar. Está hecha para profesores de español como lengua extranjera que dan clase online o en el aula. Elegís una clase por nivel, la abrís en el navegador y empezás. Va desde el primer día de un principiante hasta C2.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href={FREE_CLASS_HREF}>Abrir una clase gratis</Link>
              <Link className={styles.secondaryButton} href="/pricing">Ver precios</Link>
            </div>
            {heroImage ? (
              <Image
                src={heroImage}
                alt="Portada de la clase de SpanishCue «Indefinido e imperfecto: evento y contexto», nivel A2, que se comparte en pantalla durante la clase"
                width={720}
                height={405}
                priority
                style={{ width: "100%", height: "auto", borderRadius: 18 }}
              />
            ) : null}
          </section>

          <section className={styles.section} aria-labelledby="por-que-title">
            <h2 id="por-que-title">Por qué existe SpanishCue</h2>
            <div className={styles.panel}>
              <p>Si das clases de español, ya conocés la cuenta. Una clase de una hora te pide otra hora de preparación, a veces dos. Buscás un tema, juntás ejemplos, armás diapositivas y pensás qué preguntar al final para que el alumno hable. Al día siguiente llega otro alumno, con otro nivel, y empezás de nuevo.</p>
              <p>Ese tiempo no se cobra. Y tampoco se ve: el alumno ve la clase, no la noche anterior.</p>
              <p>SpanishCue nació de ahí. Ale, el profesor que lo hace, lleva más de diez años dando clases de español. Durante ese tiempo fue armando su propio material para cada clase particular: una secuencia que arranca con la teoría, sigue con práctica que se corrige en el momento y termina con conversación. Lo que funcionaba con un alumno volvía a servir con el siguiente.</p>
              <p>La biblioteca es ese material ordenado por nivel y por tema, para que otro profesor lo pueda abrir y usar sin rehacerlo. La idea es simple: que tu tiempo vaya a la clase y no a la preparación.</p>
              <p>Hay una segunda razón. Cuando la clase es online, el material tiene que verse bien en una pantalla compartida. Un PDF pensado para imprimir se lee mal en una videollamada, y una presentación armada a las apuradas no corrige ejercicios. Por eso cada clase de SpanishCue está hecha para la pantalla desde el principio: letra grande, un paso por vez y práctica que el alumno resuelve y ve corregida en el momento.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="como-title">
            <h2 id="como-title">Cómo funciona SpanishCue: elegir, abrir, enseñar</h2>
            <div className={styles.panel}>
              <ol>
                <li><strong>Elegís por nivel.</strong> Filtrás por A1, A2, B1, B2, C1 o C2, y por tema o ruta. Cada clase dice qué objetivo trabaja y cuánto dura, unos 60 minutos.</li>
                <li><strong>Abrís la clase.</strong> Se abre en el navegador. No hay que descargar nada ni preparar un PowerPoint aparte. Si das clase online, compartís esa pestaña; si estás en el aula, la proyectás.</li>
                <li><strong>Enseñás.</strong> La clase trae la secuencia completa. Vos guiás, corregís y decidís cuándo frenar o saltar una parte.</li>
              </ol>
              <p>Un ejemplo concreto: la clase de <Link className={styles.textLink} href={FREE_CLASS_HREF}>indefinido e imperfecto (A2, gratis)</Link> cuenta un pequeño accidente de tránsito visto desde una parada de colectivo. Primero el alumno separa la escena (era, había, llovía) de los hechos (salió, frenó, llegó). Después practica con corrección inmediata, escucha un mensaje de voz del ciclista, cuenta lo que vio como testigo y escribe su declaración. La clase va de «Entender» a «Cerrar» sin que tengas que armar nada.</p>
              <h3 style={{ marginTop: 18 }}>Cómo se ve en una semana normal</h3>
              <p>Lunes, un alumno A2 que viene a hablar de su viaje: abrís una clase de pasados y la usás tal cual. Miércoles, una alumna B2 que prepara entrevistas de trabajo: elegís una clase de conectores para opinar y saltás la parte que ya domina. Viernes, un principiante absoluto: abrís la clase inicial y activás el apoyo en inglés. Tres niveles distintos, cero diapositivas nuevas.</p>
              <p>Lo que sí hacés vos es lo que ninguna biblioteca puede hacer: escuchar al alumno, notar dónde se traba y decidir qué viene después. SpanishCue te saca de encima la parte repetida del trabajo.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="incluye-title">
            <h2 id="incluye-title">Qué incluye SpanishCue y qué no</h2>
            <div className={styles.panel}>
              <h3>Qué incluye</h3>
              <ul>
                <li>{SITE_CLASS_COUNT} clases reales en 5 rutas: gramática, conversación, escucha, fonética y vocabulario.</li>
                <li>Progresión desde principiantes absolutos hasta C2, con el MCER y el Plan Curricular del Instituto Cervantes como referencia. Las tablas de conjugación incluyen el voseo.</li>
                <li>{WORLDS_3D} mundos 3D de conversación: el alumno recorre una escena y habla para resolverla. Cada mundo tiene también un modo de comprensión auditiva.</li>
                <li>Un entrenador de verbos con repetición espaciada: lo que el alumno falla vuelve a aparecer hasta que lo domina.</li>
                <li>Un índice de material ELE con {temaPages.length} temas y {indiceCount.toLocaleString("es-AR")} páginas, y {fichasGratis.length} fichas gratis con soluciones.</li>
                <li>Guías para profesores sobre cómo preparar, dar y ordenar clases.</li>
              </ul>
              <p>Los mundos 3D merecen una aclaración. No son un juego aparte: son clases de conversación. El alumno entra, por ejemplo, a una recepción de hospital o a un refugio de montaña, y para avanzar tiene que preguntar, explicar o negociar en español. Vos lo acompañás desde tu pantalla. Funcionan en el navegador, sin anteojos de realidad virtual.</p>
              <h3 style={{ marginTop: 18 }}>Qué no incluye</h3>
              <ul>
                <li>No es un curso para alumnos que estudian solos. Las clases suponen un profesor que guía, corrige y conversa.</li>
                <li>No reemplaza tu criterio docente. Vos elegís qué clase sirve, qué parte saltear y cuándo volver atrás.</li>
                <li>No es un banco de fichas sueltas para imprimir. Cada clase es una secuencia completa pensada para la pantalla.</li>
                <li>No da certificados ni prepara exámenes oficiales por sí sola.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="precio-title">
            <h2 id="precio-title">Cuánto cuesta SpanishCue</h2>
            <div className={styles.panel}>
              <p><strong>Gratis.</strong> La cuenta gratis no pide tarjeta. Incluye {FREE_PLAN_CLASSES} clases completas y {FREE_PLAN_3D_WORLDS} mundo 3D de conversación, para probar con alumnos reales antes de decidir.</p>
              <p><strong>PRO.</strong> Abre toda la biblioteca. Cuesta {usd(MONTHLY_CENTS, "es")} por mes o {price.annual} por año. El anual sale primero en la página de precios porque es el más barato por clase.</p>
              <p><strong>Precio fundador.</strong> {price.founder}</p>
              <p><strong>Garantía.</strong> Tenés 30 días desde tu primer pago para pedir la devolución completa de ese pago, sin explicar por qué.</p>
              <p><strong>Cómo pagás.</strong> Con tarjeta o PayPal. El detalle de cada plan está en <Link className={styles.textLink} href="/pricing">la página de precios</Link>.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resenas-title">
            <h2 id="resenas-title">Lo que dicen los alumnos de Ale</h2>
            <p className={styles.sectionIntro}>Reseñas de alumnos de clases particulares, de 2024 a 2026. Texto sin editar salvo el nombre de la marca.</p>
            <div className={styles.panel}>
              <p>Estas reseñas hablan de las clases particulares de Ale, no de la plataforma. Las elegimos porque describen cómo prepara y ordena una clase, que es lo que la biblioteca intenta poner en tus manos.</p>
              {spanishcueReviews.map((review) => (
                <figure key={review.name} style={{ margin: "18px 0 0" }}>
                  <p className={styles.eyebrow} style={{ margin: "0 0 6px" }}>{review.tag}</p>
                  <blockquote lang="en" style={{ margin: 0, fontStyle: "italic" }}>«{review.quote}»</blockquote>
                  <p style={{ margin: "6px 0 0" }}>({review.translation})</p>
                  <figcaption style={{ margin: "6px 0 0", fontWeight: 700 }}>{review.name}, alumno particular, {review.date}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="para-quien-title">
            <h2 id="para-quien-title">Para quién es SpanishCue y para quién no</h2>
            <div className={styles.panel}>
              <h3>Es para vos si…</h3>
              <ul>
                <li>Das clases de español a adultos, online o presenciales.</li>
                <li>Preparás cada clase desde cero y querés recuperar esas horas.</li>
                <li>Trabajás con alumnos de niveles distintos en la misma semana.</li>
                <li>Querés que el alumno hable más y que vos expliques menos.</li>
              </ul>
              <h3 style={{ marginTop: 18 }}>No es para vos si…</h3>
              <ul>
                <li>Buscás un curso para aprender español sin profesor.</li>
                <li>Trabajás casi siempre con fichas en papel y sin pantalla.</li>
                <li>Necesitás material de otra lengua que no sea el español.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="faq-title">
            <h2 id="faq-title">Preguntas frecuentes sobre SpanishCue</h2>
            <Faq items={faq} />
          </section>

          <section className={styles.section} aria-labelledby="cierre-title">
            <h2 id="cierre-title">Probá una clase con tu próximo alumno</h2>
            <div className={styles.panel}>
              <p>La forma más rápida de saber si SpanishCue te sirve es usarlo en una clase real. La clase de indefinido e imperfecto se abre entera con la cuenta gratis, que no pide tarjeta y trae {FREE_PLAN_CLASSES} clases y un mundo 3D. Si no te sirve, no perdiste nada.</p>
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
