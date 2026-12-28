import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroWithClass } from "../../../marketing/ClassOffer";
import InlineProOffer from "../../../marketing/InlineProOffer";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../../growth/components";
import { faqPageSchema, learningResourceSchema, webPageSchema } from "../../../growth/schema";
import { isPrunedNoindexPath, isPrunedPath } from "../../../seo-prune";
import { ejercicioBySlug, preguntasPages } from "../../actividades";
import { skillClassFor } from "../../clase-afin";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata, heroClassFor } from "../../components";
import { MATERIAL_ELE_PATH, elePageBySlug } from "../../data";
import { dictadoLevelBySlug } from "../../dictados";
import { pageDates } from "../../indice";
import { ListoParaClase, Respuesta } from "../../ListoParaClase";
import { EleNewsletterInline } from "../../PopularLinks";
import PrintButton from "../../PrintButton";
import ShareSnippet from "../../ShareSnippet";
import TableroJuego from "../../TableroJuego";
import { ErroresTable, ReglasList, SolucionesTable, TableroCards } from "../../tablero-components";
import { TABLEROS_PATH, TABLERO_BANDS, TABLERO_CASILLAS, TABLERO_FRASES, tableroBySlug, tableroCasillas, tableros, tablerosForBand, type Tablero } from "../../tableros";
import styles from "../../../growth/growth.module.css";
import css from "../../tablero.module.css";
import print from "../../print.module.css";

type Props = { params: Promise<{ tablero: string }> };
export function generateStaticParams() { return tableros.map((board) => ({ tablero: board.slug })); }
export async function generateMetadata({ params }: Props) {
  const board = tableroBySlug.get((await params).tablero);
  return board ? eleMetadata(board.path, board.title, board.description) : {};
}

type PageLink = { href: string; label: string; note: string };
/** Pages about the same content that a teacher opens before or after the game; redirected and noindex pages are left out. */
function sameContent(board: Tablero): PageLink[] {
  const page = elePageBySlug.get(board.topic);
  const exercise = ejercicioBySlug.get(board.topic);
  const questions = board.kind === "conversacion" ? preguntasPages.find((item) => item.level === board.band) : undefined;
  const dictation = board.kind === "conversacion" ? dictadoLevelBySlug.get(board.topic) : undefined;
  return [
    page ? { href: page.path, label: page.label, note: page.kind === "level" ? "Clases y actividades del nivel" : "Explicación, actividades y errores frecuentes" } : null,
    exercise ? { href: exercise.path, label: `Ejercicio de ${board.kind === "gramatica" ? page?.label.toLowerCase() ?? board.level : board.level} con soluciones`, note: "Para practicar por escrito antes de jugar" } : null,
    questions ? { href: questions.path, label: `Preguntas de conversación ${board.band}`, note: "Para seguir hablando después de la partida" } : null,
    dictation ? { href: dictation.path, label: `Dictados de español ${dictation.level}`, note: "Textos cortos con las pausas marcadas" } : null,
  ].filter((link): link is PageLink => Boolean(link) && !isPrunedPath(link!.href) && !isPrunedNoindexPath(link!.href));
}

/** The boards of the same level; a level with fewer than three others also shows the level before. */
function nearby(board: Tablero) {
  const same = tablerosForBand(board.band).filter((item) => item.slug !== board.slug);
  const before = TABLERO_BANDS[TABLERO_BANDS.indexOf(board.band) - 1];
  return same.length >= 3 || !before ? same : [...same, ...tablerosForBand(before)];
}

export default async function TableroRoute({ params }: Props) {
  const board = tableroBySlug.get((await params).tablero);
  if (!board) notFound();
  const dates = pageDates(board.path);
  const grammar = board.kind === "gramatica";
  const casillas = tableroCasillas(board);
  const links = sameContent(board);
  // The class beside the title: the grammar class of the board's topic, or the conversation class of its level
  // (the «Tableros» class when the catalog has one). Its button starts the free trial inside that class.
  const topic = elePageBySlug.get(board.topic);
  const heroClass = grammar ? (topic ? heroClassFor(topic.lessonIds, board.path) : undefined) : skillClassFor(board.band, "Conversación", board.path, "Tableros");
  const listo = [
    `${board.label}: ${TABLERO_CASILLAS} casillas, ${board.planMinutes + 6} minutos de clase.`,
    "1. Preparar (2 min): grupos de tres o cuatro, una ficha por jugador y un dado; en línea, la pantalla compartida.",
    "2. Modelo (1 min): el profesor juega una casilla de ejemplo y enseña qué pasa al fallar.",
    `3. Partida (${board.planMinutes} min, con alarma): tirar, ${grammar ? "decir la frase completa" : `hablar ${board.seconds} segundos`} y quedarse en la casilla solo si está bien. Al sonar la alarma gana quien esté más cerca de la meta.`,
    "4. Cierre (3 min): los tres errores más repetidos, a la pizarra, y la tarea de después.",
  ];
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: board.path, name: board.title, description: board.description, about: [board.name.toLowerCase(), "tableros para clase de español", "juegos de mesa para ELE", "español como lengua extranjera", board.level], inLanguage: "es", educationalLevel: board.level, dates })} />
          <JsonLd data={learningResourceSchema({ pathname: board.path, name: board.title, description: board.description, learningResourceType: "juego de mesa", interactivityType: "active", educationalLevel: board.level, teaches: [board.practises] })} />
          <JsonLd data={faqPageSchema(board.faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Tableros", href: TABLEROS_PATH }, { name: board.name, href: board.path }]} />
          <p className={print.printOnly}>
            <strong>Ficha de SpanishCue · {board.label}</strong><br />
            Más tableros: spanishcue.com{TABLEROS_PATH}
          </p>
          <div className={css.heroSheet}>
            <HeroWithClass lesson={heroClass}>
              <section className={`${styles.hero} ${css.compact}`}>
                <p className={`${styles.eyebrow} ${print.noPrint}`}>Tableros · {board.level}</p>
                <h1 className={styles.title}>{board.h1}</h1>
                <div className={print.noPrint}><Respuesta text={board.answer} /></div>
                <p className={`${styles.lead} ${print.noPrint}`}>Practica: {board.practises.charAt(0).toLowerCase()}{board.practises.slice(1)}. Una partida dura de {board.minutes}.</p>
                <div className={`${styles.heroActions} ${print.noPrint}`}>
                  <PrintButton label="Imprimir el tablero o guardarlo en PDF" fileName={`${board.name}-${board.level}-spanishcue`} />
                  <Link className={styles.secondaryButton} href="#tablero">Jugar en pantalla</Link>
                  <Link className={styles.secondaryButton} href={grammar ? "#soluciones" : "#frases-de-apoyo"}>{grammar ? "Ver las soluciones" : "Frases de apoyo"}</Link>
                </div>
                <div className={print.noPrint}><ElePageDates dates={dates} /></div>
              </section>
            </HeroWithClass>
          </div>

          {/* On paper the title, the task and the thirty squares share the first sheet: the heading of the section is left out. */}
          <div className={css.boardSheet}>
            <Section id="tablero" title={`El tablero: ${TABLERO_CASILLAS} casillas`}>
              <TableroJuego casillas={casillas} task={board.task} seconds={grammar ? undefined : board.seconds} />
            </Section>
          </div>

          {/* Second sheet on paper: what the teacher needs during the game. The answer key of a grammar board follows on a
              sheet of its own, so a pupil can referee with it. */}
          <div className={css.sheet}>
            <Section id="como-se-juega" title="Cómo se juega" intro="De dos a cuatro jugadores o parejas por tablero. Hace falta un dado y una ficha por jugador; con la pantalla compartida, el dado y las fichas son los de esta página.">
              <div className={`${styles.panel} ${css.rules}`}><ReglasList board={board} /></div>
            </Section>

            <div className={print.noPrint}><EleNewsletterInline source={board.path} /></div>

            {grammar ? (
              <Section id="errores" title="Tres errores que vas a oír en la partida" intro="Cuando aparezca uno, la ficha vuelve atrás y el jugador repite la frase con la forma correcta.">
                <ErroresTable board={board} />
              </Section>
            ) : (
              <Section id="frases-de-apoyo" title="Frases de apoyo para los jugadores" intro="Escríbelas en la pizarra o déjalas a la vista: ayudan a empezar a hablar y a no quedarse en una sola palabra.">
                <ul className={css.support}>{(board.support ?? []).map((phrase) => <li key={phrase}>{phrase}</li>)}</ul>
                <p style={{ marginTop: 14 }}>Durante la partida no se corrige en voz alta. Anota dos o tres errores por turno y llévalos a la pizarra al final, sin decir de quién son.</p>
              </Section>
            )}

            <Section id="despues" title="Después de la partida">
              <p>{board.after}</p>
              <p className={print.noPrint}>Otras formas de jugar con el mismo tablero (por parejas, contra reloj, con moneda o en una clase individual) están en <Link className={styles.textLink} href={`${TABLEROS_PATH}#variantes`}>variantes de los tableros</Link>.</p>
            </Section>
          </div>

          {grammar ? (
            <div className={css.sheet}>
              <Section id="soluciones" title={`Soluciones del ${board.name.toLowerCase()}`} intro={`Las ${TABLERO_FRASES} frases del tablero con su respuesta. Quien haga de árbitro solo necesita esta tabla.`}>
                <SolucionesTable board={board} />
              </Section>
            </div>
          ) : null}

          <div className={print.noPrint}><InlineProOffer path={board.path} topic={grammar && topic?.kind === "topic" ? topic.label.toLowerCase() : undefined} trialReturnTo={heroClass?.lessonPath} /></div>

          <div className={print.noPrint}><ListoParaClase lines={listo} path={board.path} /></div>

          {links.length ? (
            <div className={print.noPrint}>
              <Section title={grammar ? "Para explicar y practicar antes de jugar" : `Más material de ${board.level}`}>
                <div className={styles.cardGrid}>
                  {links.map((link) => <Link className={styles.levelCard} key={link.href} href={link.href}><em>{board.level}</em><b>{link.label}</b><span>{link.note}</span></Link>)}
                </div>
              </Section>
            </div>
          ) : null}

          <div className={print.noPrint}>
            <Section title="Otros tableros para la clase">
              <TableroCards items={nearby(board)} />
              <p style={{ marginTop: 14 }}><Link className={styles.textLink} href={TABLEROS_PATH}>Ver los {tableros.length} tableros de gramática y conversación →</Link></p>
            </Section>
          </div>

          <div className={print.noPrint}><Section title="Preguntas frecuentes"><Faq items={board.faq} /></Section></div>
          <div className={print.noPrint}><Section title="Compartir"><ShareSnippet path={board.path} title={`${board.label} para clase de ELE`} description={board.description} /></Section></div>
          <div className={print.noPrint}><EleBuyBand path={board.path} trialReturnTo={heroClass?.lessonPath} /></div>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
