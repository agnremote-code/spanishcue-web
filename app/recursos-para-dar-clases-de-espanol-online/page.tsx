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
 * Page for the query «recursos para dar clases online» (Ale, 2026-12-08:
 * keyword 9 of his SEO queue). The long guide
 * /material-ele/guia/como-dar-clases-de-espanol-online (tú, link hub, one
 * impression in 28 days) stays as is. Angle here: the online teacher's
 * toolkit in layers (equipment, screen and material, audio, interaction,
 * homework and follow-up), what is essential and what is optional, without
 * naming third-party products.
 *
 * Ale's rules: rioplatense «vos» (exemptions in
 * docs/audits/neutral-spanish-20261003/exemptions.json), at most three body
 * links to spanishcue.com, no third-party links or competitors, figures from
 * app/site-facts.ts and the catalog, three verbatim reviews of his private
 * classes with his disclaimer, never reused, and no rating markup of any kind.
 */
export const RECURSOS_PATH = "/recursos-para-dar-clases-de-espanol-online";
export const RECURSOS_MODIFIED = "2026-12-08";

const FREE_CLASS_HREF = "/gramatica/indefinido-e-imperfecto";
const WORLDS_3D = immersiveWorldGameByLessonId.size;
const title = "Recursos para dar clases de español online";
const description = "Recursos para dar clases de español online: equipo mínimo, cómo compartir el material, audio, tareas y seguimiento. Qué hace falta y qué sobra.";

const baseMetadata = eleMetadata(RECURSOS_PATH, title, description);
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
    quote: "SpanishCue tailors his classes to fit my linguistic needs and goals, and the activities we do in class are always lively and engaging. Plus, he's all about fine-tuning my pronunciation and mastering phonetics.",
    translation: "SpanishCue adapta sus clases a mis necesidades y objetivos lingüísticos, y las actividades que hacemos en clase siempre son dinámicas y atrapantes. Además, se ocupa mucho de pulir mi pronunciación y la fonética.",
    name: "Olena",
    role: "alumna particular",
    date: "abril de 2024",
  },
  {
    tag: "Sobre el método",
    quote: "Really great tutor, caters specifically to what you ask, but in my opinion, most importantly is that his lessons are enjoyable and I always feel like we can have some funny conversations",
    translation: "Un profesor realmente muy bueno, que se ajusta a lo que le pedís, pero para mí lo más importante es que sus clases se disfrutan y siempre siento que podemos tener conversaciones divertidas.",
    name: "Danny",
    role: "alumno particular",
    date: "mayo de 2026",
  },
  {
    tag: "Sobre la progresión",
    quote: "SpanishCue has been amazing in teaching me both grammar and how to speak!",
    translation: "¡SpanishCue fue increíble para enseñarme tanto la gramática como a hablar!",
    name: "Theresa",
    role: "alumna particular",
    date: "diciembre de 2026",
  },
];

const layers: { name: string; essential: string; optional: string }[] = [
  { name: "Equipo", essential: "Una conexión estable por cable o con buen wifi, auriculares con micrófono y una cámara a la altura de los ojos.", optional: "Una segunda pantalla, un micrófono de escritorio, una luz frontal." },
  { name: "Pantalla y material", essential: "Material que se lea bien compartido: letra grande, un paso por pantalla, nada que haya que agrandar.", optional: "Una pizarra digital para escribir a mano alzada." },
  { name: "Audio", essential: "Audios cortos que se escuchen bien a través de la videollamada, con una tarea antes de darle play.", optional: "Grabaciones tuyas para tareas o mensajes de voz del alumno." },
  { name: "Interacción", essential: "Ejercicios que el alumno resuelve en pantalla y preguntas abiertas que lo hacen hablar.", optional: "Juegos, roleplays o escenas para cambiar el ritmo." },
  { name: "Tarea y seguimiento", essential: "Una forma simple de mandar tarea y de anotar qué le costó a cada alumno.", optional: "Un registro de progreso por alumno y repaso automático de lo que falló." },
];

function buildFaq(annual: string) {
  return [
    { question: "¿Qué recursos necesito como mínimo para dar clases de español online?", answer: "Conexión estable, auriculares con micrófono, una cámara y material que se lea bien en pantalla compartida. Con eso ya podés dar una clase completa; lo demás mejora la experiencia pero no es imprescindible." },
    { question: "¿Qué plataforma de videollamada conviene?", answer: "La que ya use tu alumno o la que te pida la escuela. Las clases de SpanishCue se abren en el navegador y se comparten como cualquier pestaña, así que funcionan con cualquier videollamada que permita compartir pantalla." },
    { question: "¿Sirven los PDF para clases online?", answer: "Sirven para la tarea o para imprimir, pero en pantalla compartida suelen leerse mal: letra chica, mucho texto junto, nada se corrige solo. Para la clase en vivo conviene material hecho para la pantalla." },
    { question: "¿Hay recursos gratis?", answer: `Sí. En SpanishCue tenés fichas con soluciones, un conjugador y actividades sin registro, y la cuenta gratis, sin tarjeta, incluye ${FREE_PLAN_CLASSES} clases completas y ${FREE_PLAN_3D_WORLDS} mundo 3D.` },
    { question: "¿Cuánto cuesta tener todas las clases?", answer: `El plan PRO abre las ${SITE_CLASS_COUNT} clases por ${usd(MONTHLY_CENTS, "es")} al mes o ${annual} al año, sin permanencia y con 30 días de garantía sobre el primer pago.` },
    { question: "¿Cómo hago para que el alumno hable más en una clase online?", answer: "Menos explicación en pantalla y más preguntas abiertas que lleguen a su vida. Una buena regla: si vos hablás más de la mitad del tiempo, el material está haciendo poco." },
  ];
}

function jsonLd(nowMs: number) {
  const url = `${SITE_ORIGIN}${RECURSOS_PATH}`;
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
    dateModified: RECURSOS_MODIFIED,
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
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Recursos para dar clases online", href: RECURSOS_PATH }]} />

          <section className={styles.hero}>
            <p className={styles.eyebrow}>El kit del profe online</p>
            <h1 className={styles.title}>Recursos para dar clases de español online: lo imprescindible y lo que sobra</h1>
            <p className={styles.lead}>
              Para dar clases de español online no hace falta un estudio ni diez programas abiertos. Hacen falta cinco capas bien resueltas: equipo, material para la pantalla, audio, interacción y seguimiento. Esta guía separa lo imprescindible de lo que podés sumar después.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="capas-title">
            <h2 id="capas-title">Los recursos para dar clases online, capa por capa</h2>
            <div className={styles.panel}>
              <p>Empezá por la columna de lo imprescindible. Cuando eso funciona sin pensar, sumá de la otra columna solo lo que te resuelva un problema concreto.</p>
              {layers.map((layer) => (
                <div key={layer.name} style={{ marginTop: 16 }}>
                  <h3>{layer.name}</h3>
                  <p><strong>Imprescindible.</strong> {layer.essential}</p>
                  <p><strong>Si querés sumar.</strong> {layer.optional}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="pantalla-title">
            <h2 id="pantalla-title">La capa que más se descuida: el material en pantalla</h2>
            <div className={styles.panel}>
              <p>La mayoría de los profes que pasan a dar clases online invierten primero en el micrófono y la cámara, y está bien. Pero el alumno pasa la hora mirando otra cosa: lo que vos compartís. Y ahí es donde más se nota la improvisación.</p>
              <p>Un PDF pensado para imprimir, compartido en una videollamada, obliga a agrandar, bajar, volver a subir. Una presentación armada a las apuradas no corrige ejercicios. Un documento de texto con la teoría y diez huecos no invita a hablar.</p>
              <p>El material para clases online tiene que cumplir tres cosas. Se tiene que leer bien en una ventana chica, con letra grande y una idea por pantalla. Tiene que corregir solo los ejercicios, para que no pierdas tiempo dictando respuestas. Y tiene que terminar en conversación, porque es lo que el alumno no puede hacer con una app.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="clase-title">
            <h2 id="clase-title">Cómo se ve una clase online bien resuelta</h2>
            <div className={styles.panel}>
              <ol>
                <li><strong>Antes:</strong> abrís la clase en una pestaña, la recorrés en cinco minutos y anotás una pregunta personal para tu alumno.</li>
                <li><strong>Al empezar:</strong> charlan dos minutos con la cámara y sin compartir nada. Ahí escuchás cómo llega.</li>
                <li><strong>Durante:</strong> compartís la pestaña. La pantalla lleva el orden; vos corregís, preguntás y decidís qué saltear.</li>
                <li><strong>Al cerrar:</strong> dejás de compartir y volvés a la cámara. El alumno te cuenta en tres frases qué puede decir ahora.</li>
                <li><strong>Después:</strong> mandás la tarea y anotás en una línea qué le costó.</li>
              </ol>
              <p>Para verlo funcionando, abrí la clase de <Link className={styles.textLink} href={FREE_CLASS_HREF}>indefinido e imperfecto (A2)</Link>: se abre entera con la cuenta gratis y está hecha para compartir en pantalla.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="errores-title">
            <h2 id="errores-title">Lo que sobra</h2>
            <div className={styles.panel}>
              <ul>
                <li><strong>Diez herramientas distintas.</strong> Cada cambio de ventana corta la clase. Mejor pocas, que domines.</li>
                <li><strong>Fondos y efectos.</strong> Distraen más de lo que suman. Una pared ordenada alcanza.</li>
                <li><strong>Material que tenés que explicar.</strong> Si una actividad necesita tres minutos de instrucciones, no es para pantalla.</li>
                <li><strong>Hablar todo el tiempo.</strong> En una clase online el silencio incomoda, y la tentación es llenarlo. Dejá que el alumno lo llene.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="spanishcue-title">
            <h2 id="spanishcue-title">Los recursos de SpanishCue para clases online</h2>
            <div className={styles.panel}>
              <p>SpanishCue resuelve las capas de material, audio, interacción y seguimiento con {SITE_CLASS_COUNT} clases de español listas para compartir en pantalla, de A1 a C2. Cada clase trae teoría, ejercicios que se corrigen solos, audio y conversación. Hay además {WORLDS_3D} mundos 3D de conversación que el alumno recorre desde su navegador, y desde tu cuenta podés dejar tareas y ver el progreso de cada alumno.</p>
              <p>La cuenta gratis no pide tarjeta e incluye {FREE_PLAN_CLASSES} clases y {FREE_PLAN_3D_WORLDS} mundo 3D. El plan PRO cuesta {usd(MONTHLY_CENTS, "es")} al mes o {annual} al año, sin permanencia; los detalles están en <Link className={styles.textLink} href="/pricing">la página de precios</Link>. Y para material suelto, tenés las <Link className={styles.textLink} href="/material-ele">fichas y actividades gratis</Link>.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resenas-title">
            <h2 id="resenas-title">Qué valora un alumno en una clase online</h2>
            <p className={styles.sectionIntro}>Reseñas de alumnos de clases particulares, de 2024 a 2026. Texto sin editar salvo el nombre de la marca.</p>
            <div className={styles.panel}>
              <p>Estas opiniones son de alumnos particulares de Ale, el profesor que hace SpanishCue, que da sus clases online. Hablan de sus clases, no de la plataforma. Las elegimos porque ninguna menciona la cámara ni el micrófono: hablan de actividades, de conversación y de avanzar.</p>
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
            <h2 id="para-quien-title">Para quién es esta guía y para quién no</h2>
            <div className={styles.panel}>
              <h3>Es para vos si…</h3>
              <ul>
                <li>Empezás a dar clases de español online o querés ordenar cómo las das.</li>
                <li>Trabajás con adultos, en clases particulares o grupos chicos.</li>
                <li>Sentís que preparás mucho y la clase igual sale improvisada.</li>
              </ul>
              <h3 style={{ marginTop: 18 }}>No es para vos si…</h3>
              <ul>
                <li>Das clases presenciales sin pantalla.</li>
                <li>Enseñás a niños, que necesitan otros recursos y otro ritmo.</li>
                <li>Buscás una comparación de plataformas de videollamada: acá no las nombramos.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="faq-title">
            <h2 id="faq-title">Preguntas frecuentes sobre recursos para dar clases de español online</h2>
            <Faq items={faq} />
          </section>

          <section className={styles.section} aria-labelledby="cierre-title">
            <h2 id="cierre-title">Probá una clase hecha para la pantalla</h2>
            <div className={styles.panel}>
              <p>La mejor forma de ver si tu kit está completo es dar una clase con material pensado para compartir. La de indefinido e imperfecto no pide cuenta: compartila en tu próxima videollamada y fijate qué capa te falta.</p>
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
