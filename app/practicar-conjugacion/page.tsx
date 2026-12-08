import Link from "next/link";
import { Section } from "../growth/components";
import { eleMetadata } from "../material-ele/components";
import styles from "../growth/growth.module.css";
import { ConjugacionFrame, VerbLinks } from "../conjugacion/components";
import { CONJUGACION_PATH, TOP_VERBS, verbos } from "../conjugacion/verbos";
import { IRREGULARES_PATH, tiempoPages } from "../conjugacion/tiempos";
import { HUB_PATH } from "../jugar/worlds.mjs";
import { DRILL_TENSES, formatCount, TRAINER_PATH } from "./drill";
import EntrenadorApp from "./EntrenadorApp";
import "./trainer.css";

const title = "Practicar conjugación de verbos en español: entrenador gratis | SpanishCue";
// Snippet targeting (plan SEO 2026-12-08, nivel 4): the results ranking above lead with their verb count, so the
// description opens with ours, read from the conjugator.
const description = `Entrenador de conjugación gratis con ${formatCount(verbos.length)} verbos en español: presente e indefinido sin registro, repetición espaciada, voseo y meta diaria.`;

export const metadata = eleMetadata(TRAINER_PATH, title, description);

const freeTenses = DRILL_TENSES.filter((tense) => !tense.pro);
const proTenses = DRILL_TENSES.filter((tense) => tense.pro);

const faq = [
  { question: "¿Cómo funciona el entrenador de verbos?", answer: "Cada tarjeta es una sola forma: un verbo, un tiempo y una persona (por ejemplo, comer · indefinido · nosotros). En modo Tarjetas piensas la respuesta, la muestras y marcas Difícil o Fácil. En modo Escribir la escribes o la dices en voz alta y se corrige sola, con la parte que cambia marcada." },
  { question: "¿Qué es la repetición espaciada?", answer: "Cada forma tiene su propio historial. Si la sabes la primera vez que sale, no vuelve hasta dentro de tres días; después, cada vez más tarde: una semana, dos semanas, un mes, dos meses. Las que marcas Difícil vuelven después de unas pocas tarjetas, sin repetirse seguidas, hasta que te salen. Saber «tengo» no marca como sabido «tuve»: cada forma avanza sola." },
  { question: "¿En qué orden salen los verbos?", answer: "Primero los repasos que tocan hoy, después las formas que te costaron y, por último, formas nuevas. Los verbos se turnan: sale una forma de ser, otra de estar, de tener, de hacer, de ir… y van entrando verbos nuevos, de los más usados a los menos usados, hasta recorrer los más de 1.200 verbos del diccionario." },
  { question: "¿Puedo practicar el voseo o el español de España?", answer: "Sí. En Ajustes eliges la variante: Latinoamérica (tú, ustedes), España (tú, vosotros), Río de la Plata (vos hablás, ustedes) o Chile. La variante decide las personas que salen; puedes sumar otras a mano." },
  { question: "¿Necesito una cuenta?", answer: "No. El entrenador es gratis y guarda en este navegador tu progreso, tu meta diaria, tu racha, tus ajustes y los verbos o formas que excluyes." },
  { question: "¿Qué incluye la versión gratis?", answer: `${freeTenses.map((tense) => tense.label.toLowerCase()).join(" y ")}, con los ${formatCount(verbos.length)} verbos del diccionario y listas propias sin límite. Con SpanishCue PRO se abren además ${proTenses.map((tense) => tense.label.toLowerCase()).join(", ")}, el gerundio, el participio y estar + gerundio.` },
  { question: "¿Las tildes cuentan?", answer: "Por defecto sí, porque en español una tilde cambia la palabra (hablo y habló no son lo mismo). Si escribes desde un teclado sin tildes, desactiva «Las tildes cuentan» en Ajustes: el entrenador te avisará igual de la tilde que falta. Al responder hablando, las tildes no se oyen y no cuentan." },
  { question: "¿Puedo usarlo con mis alumnos?", answer: "Sí. Elige los tiempos, la variante y tu lista de verbos y pulsa «Copiar enlace para tus alumnos»: el enlace abre el entrenador con esa misma práctica. Si tienes SpanishCue PRO, tus alumnos con tu enlace de alumno tienen todos los tiempos abiertos." },
];

export default function PracticarConjugacion() {
  return (
    <ConjugacionFrame
      path={TRAINER_PATH} title={title} description={description} h1="Entrenador de verbos"
      kicker="Practicar conjugación · Gratis" crumbs={[{ name: "Entrenador de verbos", href: TRAINER_PATH }]} faq={faq}
      about={["practicar conjugación de verbos en español", "ejercicios de conjugación", "verbos irregulares", "repetición espaciada", "ELE"]}
      hero={<EntrenadorApp />}
    >
      <Section title="Cómo se practica" intro="Una forma por tarjeta, repaso espaciado y progreso por cada forma.">
        <ol className="vt-how">
          <li><b>Eliges</b> la variante (Latinoamérica, España, Río de la Plata o Chile), los tiempos, las personas y los verbos: por frecuencia, por terminación, regulares o irregulares, o tu propia lista.</li>
          <li><b>Respondes</b> con tarjetas (muestras la respuesta y marcas Difícil o Fácil) o escribiendo y hablando, con corrección automática.</li>
          <li><b>Repasas</b> justo a tiempo: lo difícil vuelve pronto, lo fácil cada vez más tarde. Tu meta diaria, tu racha y tus estadísticas se guardan en este navegador.</li>
        </ol>
      </Section>
      <Section title="Tiempos que puedes practicar" intro={`Gratis: ${freeTenses.map((tense) => tense.label.toLowerCase()).join(", ")}. Con SpanishCue PRO, además: ${proTenses.map((tense) => tense.label.toLowerCase()).join(", ")}.`}>
        <p className={styles.sectionIntro}>Para repasar la teoría antes de practicar, cada tiempo tiene su lista de verbos irregulares con los patrones explicados:</p>
        <ul className="vt-links">
          {tiempoPages.map((page) => <li key={page.slug}><Link href={page.path}>{page.h1}</Link></li>)}
          <li><Link href={IRREGULARES_PATH}>Todos los irregulares</Link></li>
        </ul>
      </Section>
      <Section title="Los verbos que más se practican" intro="Si no sabes por dónde empezar, empieza por estos: casi todos son irregulares y aparecen en cualquier conversación.">
        <VerbLinks verbs={TOP_VERBS} href={(verb) => `${TRAINER_PATH}?v=${encodeURIComponent(verb)}`} />
        <p className={styles.sectionIntro}>¿Quieres ver la tabla completa de un verbo? Está en la <Link className={styles.textLink} href={CONJUGACION_PATH}>conjugación de más de 1.200 verbos</Link>.</p>
      </Section>
      <Section title="En tu teléfono">
        <p className={styles.sectionIntro}>El entrenador funciona en el móvil con el teclado normal. Para tenerlo a mano junto con los mundos 3D de SpanishCue, abre <Link className={styles.textLink} href={HUB_PATH}>Jugar</Link> y añádelo a tu pantalla de inicio.</p>
      </Section>
    </ConjugacionFrame>
  );
}
