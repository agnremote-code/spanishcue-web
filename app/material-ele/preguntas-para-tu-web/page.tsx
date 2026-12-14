import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../growth/components";
import { faqPageSchema, webPageSchema } from "../../growth/schema";
import styles from "../../growth/growth.module.css";
import { EleTopbar, eleMetadata } from "../components";
import { MATERIAL_ELE_PATH } from "../data";
import { Respuesta } from "../ListoParaClase";
import EmbedCode from "../../infografias/EmbedCode";
import { conversationQuestions } from "../../growth/conversation-questions";

export const QUESTIONS_EMBED_PATH = `${MATERIAL_ELE_PATH}/preguntas-para-tu-web`;
const total = conversationQuestions.length;
const title = "Generador de preguntas de conversación para tu web (gratis) | SpanishCue";
const description = `Inserta gratis un generador de preguntas de conversación en español por nivel, de A1 a C2, en tu blog, Moodle o Google Sites: ${total} preguntas con respuesta modelo.`;
export const metadata = eleMetadata(QUESTIONS_EMBED_PATH, title, description);

const code = `<iframe src="https://spanishcue.com/embed/preguntas?nivel=A2" title="Generador de preguntas de conversación en español" width="100%" height="360" style="border:0;max-width:640px" loading="lazy"></iframe>\n<p><a href="https://spanishcue.com/material-ele/preguntas-para-tu-web" rel="nofollow">Preguntas de conversación por SpanishCue</a></p>`;

const faq = [
  { question: "¿Es gratis?", answer: "Sí. Se inserta sin registro y sin coste en cualquier web, blog o aula virtual. Solo pedimos mantener el enlace de crédito que acompaña al código." },
  { question: "¿Cómo cambio el nivel con el que se abre?", answer: "Cambia A2 por A1, B1, B2, C1 o C2 en el código (nivel=B1). El alumno también puede cambiarlo desde el propio generador." },
  { question: "¿Recoge datos de mis alumnos?", answer: "No. Es una página sin cookies, sin scripts y sin cuentas: muestra una pregunta y, si el alumno la abre, una respuesta modelo." },
  { question: "¿De dónde salen las preguntas?", answer: `Son ${total} preguntas de conversación de SpanishCue, de A1 a C2, cada una con una respuesta modelo, las mismas de la página de preguntas de conversación por nivel.` },
];

export default function QuestionsEmbedLanding() {
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: QUESTIONS_EMBED_PATH, name: title, description, about: ["preguntas de conversación en español", "recursos ELE gratis", "widget para profesores"], inLanguage: "es" })} />
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Preguntas para tu web", href: QUESTIONS_EMBED_PATH }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Gratis · Sin registro · Sin cookies</p>
            <h1 className={styles.title}>Generador de preguntas de conversación para tu web</h1>
            <Respuesta text={`Un widget gratuito que muestra preguntas de conversación en español por nivel, de A1 a C2, con una respuesta modelo opcional. Se copia como un iframe en tu blog, Moodle, Google Sites o web de academia; el alumno elige el nivel y pulsa «Otra pregunta». Son ${total} preguntas.`} />
          </section>
          <Section title="Así se ve" intro="Prueba a cambiar el nivel y pedir otra pregunta: es lo mismo que verán tus alumnos.">
            <iframe src="/embed/preguntas?nivel=A2" title="Generador de preguntas de conversación en español" width="100%" height={360} style={{ border: 0, maxWidth: 640, background: "#fff", borderRadius: 16 }} loading="lazy" />
          </Section>
          <Section title="Cópialo en tu sitio" intro="Pega este código en el editor HTML de tu web, blog o curso.">
            <EmbedCode code={code} label="Código para insertar el generador de preguntas" />
          </Section>
          <Section title="Para qué sirve en clase">
            <ul>
              <li>Calentamiento de cinco minutos al empezar la clase online: una pregunta, una repregunta.</li>
              <li>Práctica entre clases: el alumno responde por escrito o graba un audio.</li>
              <li>Junto al <Link className={styles.textLink} href="/descargas/banco-de-200-preguntas-de-conversacion">banco de 200 preguntas en PDF</Link> y el <Link className={styles.textLink} href={`${MATERIAL_ELE_PATH}/conjugador-para-tu-web`}>conjugador para tu web</Link>.</li>
            </ul>
          </Section>
          <Section title="Preguntas frecuentes"><Faq items={faq} /></Section>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
