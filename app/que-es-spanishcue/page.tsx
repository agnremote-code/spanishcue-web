import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd } from "../growth/components";
import { catalogSummary } from "../growth/lessons";
import { faqPageSchema, organizationRef } from "../growth/schema";
import { EleTopbar, PRICE_LABEL, eleMetadata } from "../material-ele/components";
import { fichasGratis } from "../material-ele/fichas-gratis";
import { immersiveWorldGameByLessonId } from "../resource-seo";
import { SITE_ORIGIN } from "../seo";
import {
  ANNUAL_CENTS,
  FOUNDER_LIMIT,
  FREE_PLAN_3D_WORLDS,
  FREE_PLAN_CLASSES,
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
 * Entity page for the query «qué es SpanishCue» (Ale, 2026-12-08: keyword 2
 * of his SEO queue, rewrite of the 2026-12-02 fact sheet). Angle: what
 * SpanishCue is, piece by piece: what is inside one class, what the platform
 * adds around the classes, and how it differs from worksheets, apps and
 * courses. Keyword 1 (/spanishcue) tells why it exists; this page must not
 * repeat that story.
 *
 * Ale's rules: rioplatense «vos» (exemptions in
 * docs/audits/neutral-spanish-20261003/exemptions.json), at most three body
 * links to spanishcue.com, no third-party links, every figure from
 * app/site-facts.ts or the catalog, up to three verbatim reviews from his
 * private students with his fixed disclaimer, never reused from another page
 * of the queue. Those reviews are about Ale's private classes, so there is no
 * rating markup of any kind.
 *
 * `answer` stays neutral third person: the press kit quotes it.
 */
export const QUE_ES_PATH = "/que-es-spanishcue";
export const QUE_ES_MODIFIED = "2026-12-08";

const FREE_CLASS_HREF = "/gramatica/indefinido-e-imperfecto";
const BRAND_PAGE_HREF = "/spanishcue";
const WORLDS_3D = immersiveWorldGameByLessonId.size;
const ANNUAL_LABEL = `${usd(ANNUAL_CENTS, "es")} al año`;
const title = "Qué es SpanishCue y qué hay dentro de cada clase";
const description = `Qué es SpanishCue: ${SITE_CLASS_COUNT} clases de español listas para dar, de A1 a C2. Qué trae cada clase, qué suma la plataforma y qué no es.`;

const baseMetadata = eleMetadata(QUE_ES_PATH, title, description);
export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, title, description, siteName: "SpanishCue" },
  twitter: { card: "summary_large_image", title, description },
} satisfies Metadata;

export const answer = `SpanishCue (spanishcue.com) es una biblioteca de ${SITE_CLASS_COUNT} clases de español interactivas y listas para dar, de A1 a C2, hecha para profesores de español como lengua extranjera (ELE). El profesor elige una clase, la abre en el navegador y la comparte en pantalla: teoría, práctica corregida, audio y conversación, en orden. Incluye ${WORLDS_3D} mundos 3D de conversación y comprensión auditiva. Hay una cuenta gratis sin tarjeta y un plan PRO de ${PRICE_LABEL} o ${ANNUAL_LABEL}.`;

/** The seven stages every live grammar class follows (app/grammar-classroom/live/lessons/*.ts). */
const stages: { name: string; what: string }[] = [
  { name: "Entender", what: "La teoría, en pantallas cortas, con ejemplos, errores frecuentes y una pregunta de control al final de cada pantalla. Las tablas de conjugación incluyen las formas del voseo." },
  { name: "Explorar", what: "Una escena o un diálogo donde aparece lo nuevo en uso. El alumno toca las palabras marcadas, las ordena y comprueba si entendió la situación." },
  { name: "Practicar", what: "Ejercicios que el alumno resuelve en la pantalla y ve corregidos al instante. Vos no necesitás tener la clave al lado." },
  { name: "Escuchar", what: "Un audio con preguntas de comprensión: un mensaje de voz, un anuncio, una charla entre dos personas." },
  { name: "Conversar", what: "Preguntas abiertas que van más allá del tema gramatical, para que el alumno use lo nuevo hablando de su vida, sus opiniones y sus planes." },
  { name: "Escribir", what: "Una tarea breve de producción escrita, que también sirve como tarea para la casa." },
  { name: "Cerrar", what: "Un repaso de lo aprendido y una última producción del alumno, sin ayuda." },
];

type Review = { quote: string; translation: string; name: string; role: string; date: string; tag: string };

/** Verbatim, from Ale's export of his private-student reviews (2024–2026). Hugo, Gustavo and Richard are already on /spanishcue. */
export const queEsReviews: Review[] = [
  {
    tag: "Sobre el material",
    quote: "Very fun, clear, and extremely well prepared teacher right here. I'm focused on getting my Spanish good enough to lead corporate meetings. Not sure if SpanishCue studied my field of work, but he came in fully armed with great vocabulary and activities to hit the ground running.",
    translation: "Un profesor muy divertido, claro y extremadamente bien preparado. Mi objetivo es que mi español sea lo bastante bueno para dirigir reuniones de empresa. No sé si SpanishCue estudió mi área de trabajo, pero llegó con muy buen vocabulario y actividades para arrancar desde el primer minuto.",
    name: "Cintia",
    role: "alumna particular",
    date: "diciembre de 2025",
  },
  {
    tag: "Sobre el método",
    quote: "SpanishCue is a great teacher who has a plan for each class but is also flexible to go with the flow I show up to class with. I'm enjoying his classes and feel I'm making progress in a short amount of time.",
    translation: "SpanishCue es un gran profesor que tiene un plan para cada clase, pero también es flexible y se adapta a cómo llego yo ese día. Disfruto sus clases y siento que avanzo en poco tiempo.",
    name: "Kristin",
    role: "alumna particular",
    date: "julio de 2024",
  },
  {
    tag: "Sobre la progresión",
    quote: "I've been studying with him for over six months now, and he knows exactly how to make each lesson enriching and educational. He knows just when to challenge me so that I keep progressing, while always keeping the lessons incredibly fun and engaging. I feel wonderful progress from week to week, and it's all thanks to SpanishCue.",
    translation: "Estudio con él desde hace más de seis meses y sabe exactamente cómo hacer que cada clase sea enriquecedora y formativa. Sabe cuándo exigirme para que siga avanzando, y las clases siempre son muy divertidas y dinámicas. Noto un progreso enorme de una semana a otra, y es gracias a SpanishCue.",
    name: "Tammy",
    role: "alumna particular",
    date: "junio de 2026",
  },
];

function priceCopy(nowMs: number) {
  const annual = usd(annualCentsAt(nowMs), "es");
  const founder = founderPriceOpen(nowMs)
    ? `Hasta el ${founderClosesLabel()}, o hasta completar ${FOUNDER_LIMIT.toLocaleString("es-AR")} suscripciones, el anual está a precio fundador. Después pasa a ${usd(POST_FOUNDER_ANNUAL_CENTS, "es")} para las suscripciones nuevas; quien entró antes conserva su precio.`
    : `El precio fundador de ${usd(FOUNDER_ANNUAL_CENTS, "es")} cerró el ${founderClosesLabel()}; quienes se suscribieron antes lo conservan.`;
  return { annual, founder };
}

function buildFaq(annual: string) {
  return [
    {
      question: "¿Qué es SpanishCue, en una frase?",
      answer: `Una biblioteca de ${SITE_CLASS_COUNT} clases de español completas, de A1 a C2, que el profesor abre en el navegador y da tal cual, online o en el aula.`,
    },
    {
      question: "¿Es una app para que el alumno aprenda solo?",
      answer: "No. SpanishCue está pensado para que un profesor guíe la clase. El alumno ve la pantalla, responde y habla; vos corregís, preguntás y decidís el ritmo. Hay material para practicar entre clases, pero la biblioteca supone un profesor.",
    },
    {
      question: "¿Qué necesito para usarlo en una clase online?",
      answer: "Un navegador y una videollamada que permita compartir pantalla, como Zoom, Meet o Teams. No hay programa para instalar ni archivos para descargar antes de cada clase.",
    },
    {
      question: "¿Cuánto cuesta y hay que dejar la tarjeta para probar?",
      answer: `La cuenta gratis no pide tarjeta e incluye ${FREE_PLAN_CLASSES} clases completas y ${FREE_PLAN_3D_WORLDS} mundo 3D. El plan PRO abre toda la biblioteca por ${usd(MONTHLY_CENTS, "es")} al mes o ${annual} al año, sin permanencia.`,
    },
    {
      question: "¿Puedo pedir la devolución si no me sirve?",
      answer: "Sí. Tenés 30 días desde tu primer pago para pedir la devolución completa de ese pago, escribiendo a soporte desde el mail de tu cuenta. Se reintegra por el mismo medio, tarjeta o PayPal. La garantía cubre el primer pago de cada cuenta.",
    },
    {
      question: "¿Me sirve si tengo alumnos de niveles muy distintos?",
      answer: "Sí. Las clases están ordenadas de principiantes absolutos a C2 y filtradas por nivel y por tema, así que en la misma semana podés dar una clase inicial con apoyo en inglés y una de conectores de C1 sin preparar ninguna de las dos.",
    },
  ];
}

function jsonLd(nowMs: number) {
  const url = `${SITE_ORIGIN}${QUE_ES_PATH}`;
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
    dateModified: QUE_ES_MODIFIED,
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
        description: answer,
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

export default function QueEsSpanishCuePage() {
  const nowMs = requestTime();
  const price = priceCopy(nowMs);
  const faq = buildFaq(price.annual);
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          {jsonLd(nowMs).map((data, index) => <JsonLd key={index} data={data} />)}
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Qué es SpanishCue", href: QUE_ES_PATH }]} />

          <section className={styles.hero}>
            <p className={styles.eyebrow}>Pieza por pieza</p>
            <h1 className={styles.title}>Qué es SpanishCue: una clase de español entera, lista en tu pantalla</h1>
            <p className={styles.lead}>
              Si alguien te recomendó SpanishCue o lo viste nombrado en una búsqueda, esta página te lo explica por dentro: qué trae una clase minuto a minuto, qué suma la plataforma alrededor de las clases y qué cosas no hace.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href={FREE_CLASS_HREF}>Abrir una clase gratis</Link>
            </div>
          </section>

          <section className={styles.section} id="en-pocas-palabras" aria-labelledby="en-pocas-palabras-title">
            <h2 id="en-pocas-palabras-title">Qué es SpanishCue en pocas palabras</h2>
            <div className={styles.panel}>
              <p>SpanishCue es una biblioteca de {SITE_CLASS_COUNT} clases de español listas para dar, de A1 a C2, para profesores de español como lengua extranjera. No es un banco de fichas ni un curso para estudiar solo: cada clase es una secuencia completa de unos 60 minutos que abrís en el navegador y compartís en pantalla, o proyectás en el aula.</p>
              <p>La biblioteca tiene {catalogSummary.grammar} clases de gramática por uso, {catalogSummary.conversation} de conversación y otras de escucha, fonética y vocabulario. Además hay {WORLDS_3D} mundos 3D donde el alumno recorre una escena y habla para resolverla. La cuenta gratis no pide tarjeta; el plan PRO abre todo.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="anatomia-title">
            <h2 id="anatomia-title">Qué hay dentro de una clase de SpanishCue</h2>
            <div className={styles.panel}>
              <p>La mejor manera de entender qué es SpanishCue es mirar una clase por dentro. Las clases de gramática siguen siempre las mismas siete etapas, que ves como pestañas arriba de la pantalla. Cambian el tema, el nivel y los ejemplos, pero el recorrido es el mismo, así que después de la primera ya sabés dónde está cada cosa. En varias pantallas hay además una nota para el profesor, que el alumno no necesita leer, con una idea concreta para cerrar esa parte.</p>
              <ol>
                {stages.map((stage) => (
                  <li key={stage.name}><strong>{stage.name}.</strong> {stage.what}</li>
                ))}
              </ol>
              <p>El orden es una guía, no una obligación. Si tu alumno ya domina la teoría, saltás de Entender a Practicar. Si la conversación se pone buena, la estirás y dejás Escribir como tarea. La clase está dividida en etapas justamente para eso: vos ves dónde estás y decidís adónde ir. Una clase completa dura alrededor de una hora.</p>
              <p>Para verlo con un caso real, abrí la clase de <Link className={styles.textLink} href={FREE_CLASS_HREF}>indefinido e imperfecto (A2, gratis con la cuenta gratuita)</Link>. Gira alrededor de un accidente de tránsito chiquito: el alumno separa la escena de los hechos, practica con corrección inmediata, escucha el mensaje de voz de uno de los testigos y termina contando lo que vio.</p>
              <h3 style={{ marginTop: 18 }}>Y las clases de conversación</h3>
              <p>Las clases de conversación giran alrededor de un tema o una situación de la vida adulta y traen vocabulario, frases útiles, preguntas que van de lo concreto a lo personal y, en muchas, juegos de rol. Las preguntas están pensadas para que el alumno opine y cuente, no para que repita.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="plataforma-title">
            <h2 id="plataforma-title">Lo que suma la plataforma alrededor de las clases</h2>
            <div className={styles.panel}>
              <p>Las clases son el centro, pero SpanishCue tiene otras piezas que conviene conocer antes de decidir si te sirve.</p>
              <ul>
                <li><strong>Mundos 3D.</strong> Son {WORLDS_3D} clases de conversación en forma de escena que el alumno recorre: una recepción de hospital, una boda, un refugio de montaña. Para avanzar tiene que preguntar, explicar o negociar en español. Cada mundo tiene además un modo de comprensión auditiva, sin salir de la escena. Se usan en el navegador, sin anteojos de realidad virtual.</li>
                <li><strong>Alumnos y tareas.</strong> Desde tu cuenta creás a tus alumnos, les mandás tareas y ves su progreso, para que la clase siguiente arranque donde quedó la anterior.</li>
                <li><strong>Entrenador de verbos.</strong> Práctica de conjugación con repetición espaciada: lo que el alumno falla vuelve hasta que sale bien. Sirve como tarea entre clases.</li>
                <li><strong>Material ELE abierto.</strong> Un conjugador de más de 1.200 verbos y {fichasGratis.length} fichas completas con soluciones, gratis para cualquier profesor.</li>
                <li><strong>Apoyo en inglés en el nivel inicial.</strong> Las clases para principiantes tienen un botón que muestra la traducción. Está apagado por defecto y lo prendés solo si tu alumno lo necesita.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="no-es-title">
            <h2 id="no-es-title">Qué es SpanishCue y qué no es</h2>
            <div className={styles.panel}>
              <p>Muchas dudas sobre SpanishCue aparecen porque se lo compara con otras cosas. Estas son las diferencias concretas.</p>
              <ul>
                <li><strong>No es un banco de fichas.</strong> Una ficha te da un ejercicio; una clase de SpanishCue te da la hora entera, del calentamiento al cierre, en el orden en que se enseña.</li>
                <li><strong>No es una app de idiomas.</strong> Las apps están hechas para estudiar solo. SpanishCue supone que hay un profesor que escucha, corrige y conversa. Sin vos, la clase pierde la mitad de su valor.</li>
                <li><strong>No es un curso cerrado.</strong> No hay que seguir las clases en orden ni terminar un módulo para pasar al siguiente. Abrís la que necesitás para el alumno que tenés hoy.</li>
                <li><strong>No es un libro digitalizado.</strong> Nada está escaneado: cada clase está hecha para verse en una pantalla compartida, con letra grande, una cosa por vez y ejercicios que se corrigen solos.</li>
                <li><strong>No prepara exámenes oficiales por sí sola</strong> ni entrega certificados. Las clases usan el MCER y el Plan Curricular del Instituto Cervantes como referencia, pero no son un curso de preparación de examen.</li>
              </ul>
              <p>Si querés la historia de por qué existe y quién lo hace, está en <Link className={styles.textLink} href={BRAND_PAGE_HREF}>la página de SpanishCue</Link>.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="precio-title">
            <h2 id="precio-title">Cuánto cuesta</h2>
            <div className={styles.panel}>
              <p><strong>Gratis, sin tarjeta.</strong> {FREE_PLAN_CLASSES} clases completas y {FREE_PLAN_3D_WORLDS} mundo 3D para probar con alumnos reales.</p>
              <p><strong>PRO.</strong> Toda la biblioteca por {usd(MONTHLY_CENTS, "es")} al mes o {price.annual} al año, sin permanencia. Pagás con tarjeta o PayPal. {price.founder} El detalle está en <Link className={styles.textLink} href="/pricing">la página de precios</Link>.</p>
              <p><strong>Garantía.</strong> 30 días desde tu primer pago para pedir la devolución completa de ese pago.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resenas-title">
            <h2 id="resenas-title">Cómo prepara Ale una clase, según sus alumnos</h2>
            <p className={styles.sectionIntro}>Reseñas de alumnos de clases particulares, de 2024 a 2026. Texto sin editar salvo el nombre de la marca.</p>
            <div className={styles.panel}>
              <p>SpanishCue lo hace Ale, profesor de español con más de diez años de clases. Estas opiniones son de sus alumnos particulares y hablan de sus clases, no de la plataforma. Las elegimos porque describen lo mismo que la biblioteca intenta darte: material preparado, un plan claro y espacio para adaptarse al alumno.</p>
              {queEsReviews.map((review) => (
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
            <h2 id="para-quien-title">Para quién sí y para quién no</h2>
            <div className={styles.panel}>
              <h3>Sí, si…</h3>
              <ul>
                <li>Das clases de español a adultos, online o con proyector.</li>
                <li>Tenés varios alumnos de niveles distintos y no te da el tiempo para preparar cada clase.</li>
                <li>Querés una estructura fija que te deje libertad para salirte de ella.</li>
                <li>Empezás a dar clases y querés una secuencia probada mientras armás la tuya.</li>
              </ul>
              <h3 style={{ marginTop: 18 }}>No, si…</h3>
              <ul>
                <li>Buscás algo para aprender español solo, sin profesor.</li>
                <li>Das clase a niños: el material está pensado para adultos.</li>
                <li>Trabajás sin pantalla y solo con papel.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="faq-title">
            <h2 id="faq-title">Preguntas frecuentes sobre qué es SpanishCue</h2>
            <Faq items={faq} />
          </section>

          <section className={styles.section} aria-labelledby="cierre-title">
            <h2 id="cierre-title">Miralo por dentro con una clase real</h2>
            <div className={styles.panel}>
              <p>Leer qué es SpanishCue ayuda; darlo una vez con un alumno ayuda más. La clase de indefinido e imperfecto se abre entera con la cuenta gratis, sin tarjeta. Recorré las siete etapas, fijate cuáles usarías y cuáles saltearías, y con eso vas a saber si te sirve.</p>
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
