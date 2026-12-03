import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../growth/components";
import { collectionPageSchema, faqPageSchema } from "../../growth/schema";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata } from "../components";
import { ListoParaClase, Respuesta } from "../ListoParaClase";
import { ACTIVIDADES_PATH, CORTAS_PATH, cortasDescription, cortasLevels, cortasPages, cortasTitle } from "../actividades";
import { MATERIAL_ELE_PATH } from "../data";
import { pageDates } from "../indice";
import { richText } from "../guia-components";
import styles from "../../growth/growth.module.css";
import ele from "../material-ele.module.css";

export const metadata = eleMetadata(CORTAS_PATH, cortasTitle, cortasDescription);

const count = cortasPages.length;
const upTo8 = (level: string) => cortasLevels.find((group) => group.level === level)!.pages.filter((page) => page.activity.minutes <= 8).length;
const answer = `${count} actividades de español de 5 a 10 minutos, de A1 a B2, para empezar una clase, cerrarla o cubrir un hueco. Cada una tiene pasos, frases modelo, corrección y ficha en PDF.`;

const faq = [
  { question: "¿Qué actividad uso en los últimos 10 minutos de clase?", answer: "Una que pida hablar con lo que se vio en la clase, no una nueva explicación. Busca en la tabla de tu nivel una actividad de 8 o 10 minutos del mismo tema y usa su versión online si das la clase por videollamada." },
  { question: "¿Las actividades de 10 minutos son gratis?", answer: "Sí. Cada actividad tiene su página con pasos, frases modelo, corrección y versión online, y se imprime o se guarda en PDF sin registro." },
  { question: "¿Sirven si tengo que sustituir a otro profesor sin preparar nada?", answer: "Sirven para llenar los huecos de esa clase: un calentamiento, un cambio de ritmo y un cierre. Para la sesión entera, combina tres actividades del mismo nivel o usa la guía para preparar una clase en 10 minutos." },
  { question: "¿Por qué no hay actividades cortas de C1 y C2?", answer: "Porque en esos niveles el banco trabaja con tareas más largas, de 12 a 15 minutos. Algunas actividades de B2 están escritas para B2–C1 y funcionan con grupos avanzados." },
];

const steps = [
  "**Elige por nivel y momento.** Para empezar, una actividad de 6 u 8 minutos con preguntas personales; para cerrar, una de 10 que use lo que se trabajó en la clase.",
  "**Abre la página de la actividad.** Arriba están los pasos y las frases modelo; lee solo los pasos antes de entrar en clase.",
  "**Proyecta o imprime.** Cada actividad tiene ficha en PDF y una versión para clase online con pantalla compartida.",
  "**Corrige al final.** La página trae la corrección y una respuesta modelo: úsala para los tres errores más repetidos, no para corregir cada frase.",
];

export default function CortasPage() {
  const dates = pageDates(CORTAS_PATH);
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={collectionPageSchema({ pathname: CORTAS_PATH, name: cortasTitle, description: cortasDescription, inLanguage: "es", about: ["actividades ELE de 10 minutos", "actividades de relleno", "cubrir una clase de español"], items: cortasPages.map((page) => ({ name: page.activity.name, href: page.path })) })} />
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Banco de actividades", href: ACTIVIDADES_PATH }, { name: "Actividades de 10 minutos", href: CORTAS_PATH }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Material ELE · Cubrir un hueco</p>
            <h1 className={styles.title}>Actividades de 10 minutos para clase de ELE, por nivel</h1>
            <Respuesta text={answer} />
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="#por-nivel">Ver las {count} actividades</Link>
            </div>
            <ElePageDates dates={dates} />
          </section>
          <Section id="por-nivel" title="Cuántas hay en cada nivel" intro="Cada nivel enlaza a su lista. Las actividades de 8 minutos o menos son las mejores para empezar la clase.">
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr><th scope="col">Nivel</th><th scope="col">Actividades</th><th scope="col">De 5 a 8 minutos</th><th scope="col">De 10 minutos</th></tr></thead>
                <tbody>
                  {cortasLevels.map((group) => (
                    <tr key={group.level}><th scope="row"><a href={`#${group.level.toLowerCase()}`}>{group.level}</a></th><td>{group.pages.length}</td><td>{upTo8(group.level)}</td><td>{group.pages.length - upTo8(group.level)}</td></tr>
                  ))}
                  <tr><th scope="row">C1 y C2</th><td colSpan={3}>No hay actividades cortas propias: usa las de B2–C1 de la lista de B2.</td></tr>
                </tbody>
              </table>
            </div>
          </Section>
          <Section id="como-usarlas" title="Cómo usar una actividad de 10 minutos en 4 pasos">
            <div className={styles.panel}><ol>{steps.map((step) => <li key={step}>{richText(step)}</li>)}</ol></div>
            <p>Si lo que tienes que cubrir es una clase entera, la guía <Link href="/material-ele/guia/preparar-una-clase-de-espanol-rapido">cómo preparar una clase de español en 10 minutos</Link> explica cómo encadenar calentamiento, práctica y conversación. Para un alumno nuevo, usa el guion de la <Link href="/material-ele/primera-clase-de-espanol">primera clase de español</Link>, y para un grupo cansado, los <Link href="/material-ele/juegos-para-clase-de-espanol">juegos para clase de español</Link>.</p>
          </Section>
          {cortasLevels.map((group) => (
            <Section key={group.level} id={group.level.toLowerCase()} title={`Actividades de 10 minutos para ${group.level}`} intro={`${group.pages.length} actividades que empiezan en ${group.level}, de la más corta a la más larga. Si una sirve para varios niveles, la tarjeta lo dice.`}>
              <div className={styles.cardGrid}>
                {group.pages.map((page) => <Link className={styles.levelCard} key={page.path} href={page.path}><em>{page.level} · {page.activity.minutes} min</em><b>{page.activity.name}</b><span>{page.activity.goal}</span></Link>)}
              </div>
            </Section>
          ))}
          <ListoParaClase path={CORTAS_PATH} lines={[`Actividades de 10 minutos para clase de ELE: ${count} actividades de A1 a B2.`, ...cortasLevels.map((group) => `${group.level}: ${group.pages.length} actividades (${upTo8(group.level)} de 8 minutos o menos).`)]} />
          <Section title="Preguntas frecuentes"><Faq items={faq} /></Section>
          <p>Todas las actividades, ejercicios y preguntas del sitio están en el <Link href={ACTIVIDADES_PATH}>banco de actividades ELE</Link>.</p>
          <EleBuyBand />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
