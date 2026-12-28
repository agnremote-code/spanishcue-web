import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../../growth/components";
import { collectionPageSchema, faqPageSchema, webPageSchema } from "../../growth/schema";
import { HeroWithClass } from "../../marketing/ClassOffer";
import InlineProOffer from "../../marketing/InlineProOffer";
import { skillClassFor } from "../clase-afin";
import { EleBuyBand, ElePageDates, EleTopbar, eleMetadata } from "../components";
import { MATERIAL_ELE_PATH } from "../data";
import { pageDates } from "../indice";
import { ListoParaClase, Respuesta } from "../ListoParaClase";
import { EleNewsletterInline } from "../PopularLinks";
import { ReglasList, SinDadoTable, TableroCards, TableroTable, VariantesTable } from "../tablero-components";
import { TABLEROS_PATH, TABLERO_CASILLAS, TABLERO_FRASES, tableroHub, tableros, tablerosDeConversacion, tablerosDeGramatica, variantesTablero } from "../tableros";
import styles from "../../growth/growth.module.css";
import css from "../tablero.module.css";
import print from "../print.module.css";

export const metadata = eleMetadata(TABLEROS_PATH, tableroHub.title, tableroHub.description);

export default function TablerosHubPage() {
  const dates = pageDates(TABLEROS_PATH);
  // The catalog has classes that are boards too («Tableros»): the B1 one stands beside the title, and its button
  // starts the free trial inside that class.
  const heroClass = skillClassFor("B1", "Conversación", TABLEROS_PATH, "Tableros");
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: TABLEROS_PATH, name: tableroHub.title, description: tableroHub.description, about: ["tableros para clase de español", "juegos de mesa para ELE", "juegos de gramática", "español como lengua extranjera"], inLanguage: "es", dates })} />
          <JsonLd data={collectionPageSchema({ pathname: TABLEROS_PATH, name: tableroHub.title, description: tableroHub.description, inLanguage: "es", about: ["tableros ELE", "juegos de mesa para la clase de español"], items: tableros.map((board) => ({ name: board.h1, href: board.path })) })} />
          <JsonLd data={faqPageSchema(tableroHub.faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Tableros", href: TABLEROS_PATH }]} />
          <HeroWithClass lesson={heroClass}>
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Material ELE · Tableros</p>
            <h1 className={styles.title}>{tableroHub.h1}</h1>
            <Respuesta text={tableroHub.answer} />
            <div className={`${styles.heroActions} ${print.noPrint}`}>
              <Link className={styles.primaryButton} href="#gramatica">Tableros de gramática</Link>
              <Link className={styles.secondaryButton} href="#conversacion">Tableros de conversación</Link>
              <Link className={styles.secondaryButton} href="#como-se-juega">Cómo se juega</Link>
            </div>
            <ElePageDates dates={dates} />
          </section>
          </HeroWithClass>

          <Section id="gramatica" title={`${tablerosDeGramatica.length} tableros de gramática con soluciones`} intro={`Cada tablero tiene ${TABLERO_FRASES} frases para completar, la tabla de soluciones y los tres errores más frecuentes. Se imprime en una hoja o se juega con el dado de la página.`}>
            <TableroTable items={tablerosDeGramatica} />
          </Section>

          <div className={print.noPrint}><EleNewsletterInline source={TABLEROS_PATH} /></div>

          <Section id="conversacion" title={`${tablerosDeConversacion.length} tableros de conversación, de A1 a B2`} intro={`Cada casilla es un tema para hablar durante un tiempo fijo, de 20 segundos en A1 a un minuto en B2. Llevan frases de apoyo en lugar de soluciones.`}>
            <TableroTable items={tablerosDeConversacion} />
          </Section>

          <Section id="como-se-juega" title="Cómo se juega a un tablero en clase" intro={`Las reglas son las mismas en los ${tableros.length} tableros: ${TABLERO_CASILLAS} casillas, de dos a cuatro fichas y una partida de 15 a 20 minutos en los de gramática. En los de conversación dura más cuanto más alto es el nivel.`}>
            <div className={styles.panel}><ReglasList /></div>
          </Section>

          <div className={print.noPrint}><InlineProOffer path={TABLEROS_PATH} trialReturnTo={heroClass?.lessonPath} /></div>

          <Section id="sin-dado" title="Jugar sin dado y en clases online" intro="En una clase por videollamada el profesor comparte la pantalla con el tablero: el dado y las fichas están en la página. En el aula, cualquiera de estas opciones sustituye al dado.">
            <SinDadoTable />
          </Section>

          <Section id="variantes" title={`${variantesTablero.length} variantes para el mismo tablero`} intro="Un tablero da para más de una clase si cambian las reglas: quién responde, cuánto dura o qué hay que añadir a la frase.">
            <VariantesTable />
          </Section>

          <Section id="corregir" title="Cómo corregir sin frenar el juego">
            <div className={styles.panel}>
              <ol className={css.steps}>
                <li><strong>El jurado son los compañeros.</strong> Antes de mirar las soluciones, el resto de jugadores dice si la frase está bien. Así escuchan todos, no solo quien tiene el turno.</li>
                <li><strong>Un árbitro con la hoja de soluciones.</strong> En grupos de cuatro, un alumno puede jugar como árbitro: no tira, pero tiene la tabla de respuestas y decide.</li>
                <li><strong>El error se repite bien.</strong> Quien falla vuelve a su casilla, pero antes dice la frase correcta en voz alta.</li>
                <li><strong>Los errores de la partida, a la pizarra.</strong> Anota los tres más repetidos mientras juegan y corrígelos al final con toda la clase, sin decir de quién eran.</li>
              </ol>
            </div>
          </Section>

          <ListoParaClase path={TABLEROS_PATH} lines={[
            `Tableros para clase de ELE: ${tableros.length} juegos de ${TABLERO_CASILLAS} casillas, de A1 a B2.`,
            "1. Preparar (2 min): grupos de tres o cuatro, una ficha por jugador y un dado; en línea, la pantalla compartida.",
            "2. Modelo (1 min): el profesor juega una casilla de ejemplo y enseña qué pasa al fallar.",
            "3. Partida (15 min, con alarma): tirar, responder con una frase completa y quedarse en la casilla solo si está bien.",
            "4. Cierre (3 min): los tres errores más repetidos, a la pizarra, y una tarea corta con las mismas frases.",
          ]} />

          <Section title="Todos los tableros"><TableroCards /></Section>
          <Section title="Preguntas frecuentes"><Faq items={tableroHub.faq} /></Section>
          <p>Más material para la clase: <Link href={`${MATERIAL_ELE_PATH}/juegos-para-clase-de-espanol`}>juegos para clase de español</Link>, <Link href={`${MATERIAL_ELE_PATH}/actividades`}>banco de actividades ELE</Link>, <Link href={`${MATERIAL_ELE_PATH}/guia/ejercicios-ele-con-soluciones`}>ejercicios ELE con soluciones</Link>, <Link href={`${MATERIAL_ELE_PATH}/preguntas-de-conversacion`}>preguntas de conversación</Link> y <Link href={`${MATERIAL_ELE_PATH}/dictados`}>dictados por nivel</Link>.</p>
          <div className={print.noPrint}><EleBuyBand path={TABLEROS_PATH} trialReturnTo={heroClass?.lessonPath} /></div>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
