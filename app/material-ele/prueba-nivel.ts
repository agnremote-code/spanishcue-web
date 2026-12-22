import type { QuizItem } from "../mini-apps/ChoiceQuiz";
import { MATERIAL_ELE_PATH } from "./data";

/**
 * Prueba de nivel imprimible (2026-12-22). Google's autocomplete for teacher searches asks for «prueba de nivel
 * español para extranjeros pdf», «test de nivel español para imprimir», «prueba de nivel ele pdf» and the same by
 * level (a1, a1-a2, b1, b1 b2), and the site had no placement test. One page holds the whole test: fifty sentences in
 * five blocks of ten, from A1 to C1, an oral interview and a writing task; the PDF is built from this same file
 * (scripts/descargas/build-prueba-nivel.mjs), so the page, the PDF and their figures never disagree.
 *
 * Rules of the items: one option is right and the other two are wrong for any standard variety of Spanish (no item
 * depends on perfecto against indefinido with «hoy» or «esta mañana»); A1 is present tense only; the position of the
 * right option changes without a pattern. The test places a new student; it is not an official exam and no page
 * may say it certifies a level.
 */
export const NIVEL_PATH = `${MATERIAL_ELE_PATH}/prueba-de-nivel-de-espanol`;
/** Production day (UTC), for the visible date line, the WebPage schema, the sitemap and the feed. */
export const nivelPublished = "2026-12-22";
export const nivelBookletPath = "/descargas/prueba-de-nivel-de-espanol";
export const NIVEL_OG = "/descargas/og-nivel.jpg";

export type NivelLevel = "A1" | "A2" | "B1" | "B2" | "C1";
export type NivelItem = { before: string; after: string; options: [string, string, string]; answer: 0 | 1 | 2; why: string; /** What the sentence measures, for the answer key. */ measures: string };
export type NivelBlock = { level: NivelLevel; /** What a student who passes the block controls, in a teacher's words. */ covers: string; items: NivelItem[] };

const q = (before: string, after: string, options: [string, string, string], answer: 0 | 1 | 2, why: string, measures: string): NivelItem => ({ before, after, options, answer, why, measures });

export const nivelBlocks: NivelBlock[] = [
  {
    level: "A1",
    covers: "Presentarse, ser, estar y hay, el presente de los verbos regulares, gustar, los posesivos y las preguntas básicas.",
    items: [
      q("Hola, me ", " Laura y soy de Colombia.", ["llamo", "llama", "llamas"], 0, "Yo me llamo: el verbo llamarse en primera persona.", "presentarse: llamarse"),
      q("Mi hermano ", " veinte años.", ["es", "está", "tiene"], 2, "La edad se expresa con tener: tiene veinte años.", "tener + edad"),
      q("—¿De dónde ", " ustedes? —De Italia.", ["están", "son", "hay"], 1, "El origen se expresa con ser: ser de un lugar.", "ser + origen"),
      q("En mi barrio ", " dos supermercados y una farmacia.", ["son", "están", "hay"], 2, "Hay presenta lo que existe en un lugar.", "hay (existencia)"),
      q("Mis padres ", " en un pueblo cerca de Valencia.", ["viven", "vive", "vivimos"], 0, "Mis padres son ellos: viven.", "presente regular y concordancia"),
      q("A mí ", " mucho los gatos.", ["me gusta", "me gustan", "gusto"], 1, "Los gatos es plural: me gustan.", "gustar + plural"),
      q("—¿", " hora es? —Son las tres y media.", ["Cuál", "Cuánta", "Qué"], 2, "Para preguntar la hora se dice ¿Qué hora es?", "interrogativos y la hora"),
      q("Esta es Marta y este es ", " marido, Pablo.", ["su", "sus", "suyo"], 0, "Un solo marido: su. Sus es para el plural y suyo va detrás del nombre.", "posesivos"),
      q("Los sábados voy ", " cine con mis amigos.", ["en el", "al", "a la"], 1, "Ir a + el se contrae: voy al cine.", "ir a + lugar y contracción al"),
      q("Hoy ", " muy cansada porque trabajo mucho.", ["soy", "tengo", "estoy"], 2, "Un estado de hoy se expresa con estar: estoy cansada.", "estar + estado"),
    ],
  },
  {
    level: "A2",
    covers: "Los pasados básicos (perfecto, indefinido e imperfecto), estar + gerundio, ir a + infinitivo, las comparaciones, los pronombres de objeto y el imperativo afirmativo.",
    items: [
      q("Ayer ", " al cine con mi hermana.", ["voy", "fui", "iré"], 1, "Ayer pide un pasado terminado: fui, pretérito indefinido de ir.", "pretérito indefinido (ir)"),
      q("¿Alguna vez ", " en Argentina?", ["has estado", "estás", "estabas"], 0, "Alguna vez pregunta por experiencias: pretérito perfecto.", "pretérito perfecto (experiencias)"),
      q("Cuando era pequeño, ", " al fútbol todos los días.", ["jugué", "he jugado", "jugaba"], 2, "Un hábito del pasado va en imperfecto: jugaba.", "pretérito imperfecto (hábitos)"),
      q("Ahora no puedo hablar: estoy ", ".", ["conduciendo", "conducir", "conducido"], 0, "Estar + gerundio expresa una acción que ocurre en este momento.", "estar + gerundio"),
      q("El próximo fin de semana ", " a visitar a mis abuelos.", ["fui", "voy", "he ido"], 1, "Ir a + infinitivo expresa planes: voy a visitar.", "ir a + infinitivo (planes)"),
      q("Madrid es ", " grande que Sevilla.", ["muy", "tan", "más"], 2, "La comparación de superioridad es más… que.", "comparativos"),
      q("—No encuentro mis gafas. —Yo ", " he visto en la cocina.", ["los", "las", "les"], 1, "Las gafas es femenino plural: las.", "pronombres de objeto directo"),
      q("A mis padres ", " he comprado un regalo.", ["los", "le", "les"], 2, "A mis padres es objeto indirecto plural: les.", "pronombres de objeto indirecto"),
      q("Por favor, ", " la ventana, que hace frío.", ["cierra", "cierras", "cerrar"], 0, "Una petición directa a tú va en imperativo: cierra.", "imperativo afirmativo"),
      q("No tengo ", " dinero, pero puedo invitarte a un café.", ["muy", "mucho", "muchos"], 1, "Delante de un nombre en singular va mucho; muy va con adjetivos y adverbios.", "muy y mucho"),
    ],
  },
  {
    level: "B1",
    covers: "El contraste de pasados y el pluscuamperfecto, el futuro y el condicional, el presente de subjuntivo (deseos, opinión negada, cuando, para que), el imperativo negativo y los pronombres combinados.",
    items: [
      q("Cuando llegué a casa, mi familia ya ", ".", ["ha cenado", "cenaría", "había cenado"], 2, "Una acción anterior a otra del pasado va en pluscuamperfecto.", "pretérito pluscuamperfecto"),
      q("Ayer, mientras ", " la cena, sonó el teléfono.", ["preparaba", "preparé", "he preparado"], 0, "La acción en curso va en imperfecto; la que la interrumpe, en indefinido.", "contraste de imperfecto e indefinido"),
      q("Espero que ", " un buen viaje.", ["tienes", "tengas", "tendrás"], 1, "Esperar que expresa un deseo y pide subjuntivo.", "presente de subjuntivo (deseos)"),
      q("Cuando ", " a Madrid, te llamaré.", ["llegaré", "llegue", "llego"], 1, "Cuando + una acción futura pide presente de subjuntivo.", "cuando + subjuntivo"),
      q("No creo que Marta ", " razón.", ["tenga", "tiene", "tendrá"], 0, "No creer que pide subjuntivo.", "opinión negada + subjuntivo"),
      q("Luis no contesta al teléfono: ", " en la biblioteca.", ["esté", "estaría", "estará"], 2, "El futuro expresa una suposición sobre el presente: estará.", "futuro de probabilidad"),
      q("Yo, en tu lugar, ", " con ella cuanto antes.", ["hablaría", "hablaré", "hable"], 0, "Para aconsejar poniéndose en el lugar del otro se usa el condicional.", "condicional (consejos)"),
      q("—¿Le has dado las llaves a Carmen? —Sí, ", " he dado esta mañana.", ["le las", "las le", "se las"], 2, "Le + las se convierte en se las, con el indirecto primero.", "pronombres combinados"),
      q("Por favor, no ", " nada a nadie: es una sorpresa.", ["dices", "digas", "di"], 1, "El imperativo negativo usa las formas del subjuntivo: no digas.", "imperativo negativo"),
      q("Te lo explico otra vez ", " lo entiendas bien.", ["para que", "porque", "por lo que"], 0, "Para que + subjuntivo expresa finalidad.", "para que + subjuntivo"),
    ],
  },
  {
    level: "B2",
    covers: "El imperfecto y el pluscuamperfecto de subjuntivo, las condicionales irreales, el subjuntivo en las oraciones de relativo, el estilo indirecto en pasado, las perífrasis y los verbos de cambio.",
    items: [
      q("Si ", " más tiempo, aprendería a tocar el piano.", ["tendría", "tuviera", "tengo"], 1, "Una condición irreal en el presente: si + imperfecto de subjuntivo y condicional.", "condicional irreal de presente"),
      q("Si me lo hubieras dicho antes, te ", ".", ["había ayudado", "haya ayudado", "habría ayudado"], 2, "Una condición irreal en el pasado: si + pluscuamperfecto de subjuntivo y condicional compuesto.", "condicional irreal de pasado"),
      q("Me pidió que ", " a recogerlo al aeropuerto.", ["fuera", "iría", "fui"], 0, "Una petición en pasado (pidió que) pide imperfecto de subjuntivo.", "imperfecto de subjuntivo (peticiones en pasado)"),
      q("Buscamos a alguien que ", " hablar chino.", ["sabe", "sabrá", "sepa"], 2, "Cuando no se conoce a la persona que se busca, la oración de relativo va en subjuntivo.", "subjuntivo en oraciones de relativo"),
      q("Lleva tres años ", " en esta empresa.", ["trabajado", "trabajando", "a trabajar"], 1, "Llevar + tiempo + gerundio expresa la duración de una acción que continúa.", "perífrasis llevar + gerundio"),
      q("Habla de Italia como si ", " allí toda la vida.", ["hubiera vivido", "ha vivido", "viviría"], 0, "Como si va siempre con imperfecto o pluscuamperfecto de subjuntivo.", "como si + subjuntivo"),
      q("Ojalá ", " más cerca: te echo mucho de menos.", ["vives", "vivirías", "vivieras"], 2, "Ojalá + imperfecto de subjuntivo expresa un deseo que ahora no se cumple.", "ojalá + imperfecto de subjuntivo"),
      q("Al oír la noticia, ", " muy nervioso.", ["se hizo", "se puso", "se volvió"], 1, "Ponerse + adjetivo expresa un cambio rápido y pasajero del estado de ánimo.", "verbos de cambio"),
      q("El director dijo que ", " los resultados la semana siguiente.", ["publicaría", "publique", "ha publicado"], 0, "En estilo indirecto en pasado, el futuro se convierte en condicional.", "estilo indirecto en pasado"),
      q("No es que no ", " ir, es que no puedo.", ["quiero", "quiera", "querría"], 1, "No es que rechaza una explicación y pide subjuntivo.", "no es que + subjuntivo"),
    ],
  },
  {
    level: "C1",
    covers: "Las construcciones cultas con subjuntivo e infinitivo, el futuro compuesto de probabilidad, los conectores de registro elevado, el régimen preposicional y las locuciones.",
    items: [
      q("De ", " sabido que venías, habría preparado algo especial.", ["haber", "haya", "hubiera"], 0, "De + infinitivo compuesto equivale a si hubiera sabido.", "de + infinitivo compuesto (condición)"),
      q("No encuentro las llaves; me las ", " en la oficina.", ["haya dejado", "habré dejado", "hubiera dejado"], 1, "El futuro compuesto expresa una suposición sobre algo que ya ha ocurrido.", "futuro compuesto de probabilidad"),
      q("Ha llovido muchísimo estos días; ", " los ríos vayan tan crecidos.", ["así que", "por eso", "de ahí que"], 2, "De ahí que introduce una consecuencia y pide subjuntivo; así que y por eso van con indicativo.", "conectores consecutivos con subjuntivo"),
      q("Te presto el coche ", " me lo devuelvas con el depósito lleno.", ["con tal de que", "ya que", "puesto que"], 0, "Con tal de que + subjuntivo expresa la condición mínima para hacer algo.", "condicionales con con tal de que"),
      q("¡Ni que ", " el dueño de la empresa!", ["es", "sea", "fuera"], 2, "Ni que + imperfecto de subjuntivo rechaza con ironía una actitud exagerada.", "ni que + imperfecto de subjuntivo"),
      q("Tendremos que atenernos ", " lo que diga el contrato.", ["de", "a", "con"], 1, "Atenerse rige la preposición a: atenerse a algo.", "régimen preposicional"),
      q("Tras muchas dudas, ", " por aceptar la oferta.", ["acabó", "dejó", "volvió"], 0, "Acabar por + infinitivo expresa el resultado final de un proceso.", "perífrasis acabar por + infinitivo"),
      q("", " que pueda parecer, nunca ha salido de su ciudad.", ["Aunque extraño", "Tan extraño", "Por extraño"], 2, "Por + adjetivo + que + subjuntivo forma una concesiva: por extraño que parezca.", "concesivas con por + adjetivo + que"),
      q("Lo dijo con tanta seguridad que nadie se atrevió a llevarle ", ".", ["lo contrario", "la contraria", "al contrario"], 1, "Llevar la contraria es oponerse a lo que alguien dice.", "locuciones verbales"),
      q("El comité dio ", " la reunión a las nueve en punto.", ["de concluida", "como concluido", "por concluida"], 2, "Dar por + participio: dar algo por terminado, concluido o sabido.", "dar por + participio"),
    ],
  },
];

export const NIVEL_LEVELS: NivelLevel[] = nivelBlocks.map((block) => block.level);
export const nivelItems: NivelItem[] = nivelBlocks.flatMap((block) => block.items);
export const nivelItemCount = nivelItems.length;
/** Number of the first sentence of a block, counting from 1 across the whole test. */
export const nivelFirstNumber = (level: NivelLevel) => nivelBlocks.slice(0, NIVEL_LEVELS.indexOf(level)).reduce((sum, block) => sum + block.items.length, 0) + 1;
/** The quiz of the page: the same sentences without the label of what they measure, which would give the answer away. */
export const nivelQuiz = (block: NivelBlock): QuizItem[] => block.items.map(({ before, after, options, answer, why }) => ({ before, after, options, answer, why }));
export const nivelLetter = (index: number) => "abc"[index];

/* ---------------------------------------------------------------- Scoring */
export const NIVEL_BLOCK_SIZE = 10;
/** A block is passed with seven right answers out of ten. */
export const NIVEL_PASS = 7;
const choose = (n: number, k: number) => { let result = 1; for (let i = 1; i <= k; i++) result = (result * (n - k + i)) / i; return result; };
/** Probability of passing a block by pure guessing with three options (binomial): 0.0197, so «menos de 2 de cada 100» in the copy. */
export const nivelGuessProbability = (() => {
  let p = 0;
  for (let k = NIVEL_PASS; k <= NIVEL_BLOCK_SIZE; k++) p += choose(NIVEL_BLOCK_SIZE, k) * (1 / 3) ** k * (2 / 3) ** (NIVEL_BLOCK_SIZE - k);
  return p;
})();

export type NivelResult = { failed: NivelLevel | null; start: string; note: string };
/** The entry level is the first block the student does not pass. */
export const nivelResults: NivelResult[] = [
  { failed: "A1", start: "A1", note: "Empieza desde el principio del A1. Si acierta 4 o más, ya reconoce estructuras: avanza rápido por las primeras unidades." },
  { failed: "A2", start: "A2", note: "Tiene la base del A1. Empieza el A2 por los pasados, que es donde más se nota la diferencia." },
  { failed: "B1", start: "B1", note: "Controla el A2. Empieza el B1 por el contraste de pasados y el presente de subjuntivo." },
  { failed: "B2", start: "B2", note: "Controla el B1. Empieza el B2 por el imperfecto de subjuntivo y las condicionales irreales." },
  { failed: "C1", start: "C1", note: "Controla el B2. Empieza el C1 por los conectores, el registro y el léxico culto." },
  { failed: null, start: "C1 avanzado o C2", note: "Supera los cinco bloques. Trabaja con textos auténticos, matices de registro y expresión escrita exigente." },
];

/* ---------------------------------------------------------------- Oral and writing */
export type NivelOral = { level: NivelLevel; questions: [string, string]; listen: string };
export const nivelOral: NivelOral[] = [
  { level: "A1", questions: ["¿Cómo te llamas y en qué ciudad vives ahora?", "¿Qué haces un martes normal, desde la mañana hasta la noche?"], listen: "Responde con frases cortas en presente y da datos personales, aunque necesite que le repitas la pregunta." },
  { level: "A2", questions: ["¿Qué hiciste en tus últimos días libres?", "¿Cómo era tu ciudad cuando eras pequeño?"], listen: "Cuenta hechos pasados con frases sencillas y enlaza ideas con y, pero y porque." },
  { level: "B1", questions: ["Cuéntame un viaje o un día que recuerdes bien: ¿qué pasó y cómo te sentías?", "¿Dónde te ves dentro de cinco años y qué tendría que pasar para llegar ahí?"], listen: "Narra con orden, combina los pasados y explica planes, deseos y opiniones con razones sencillas." },
  { level: "B2", questions: ["¿Qué harías si pudieras vivir un año en cualquier país?", "¿Qué se gana y qué se pierde cuando una ciudad se llena de turistas?"], listen: "Formula hipótesis, defiende una postura con argumentos a favor y en contra y se corrige sin perder el hilo." },
  { level: "C1", questions: ["¿Hasta qué punto crees que la tecnología nos ha hecho más libres?", "Defiende ahora, durante un minuto, la postura contraria a la que acabas de dar."], listen: "Habla con fluidez de temas abstractos, matiza, elige el registro y usa un vocabulario preciso y variado." },
];

export type NivelWriting = { band: string; words: string; task: string; look: string };
export const nivelWriting: NivelWriting[] = [
  { band: "A1–A2", words: "40 a 60 palabras", task: "Escribe un mensaje a un amigo nuevo: preséntate, cuenta qué haces un día normal y qué te gusta hacer el fin de semana.", look: "Frases completas, concordancia de género y número y verbos en presente bien conjugados. En A2, alguna frase en pasado." },
  { band: "B1", words: "80 a 100 palabras", task: "Escribe un correo a un amigo para contarle un viaje o una experiencia reciente: qué pasó, cómo fue y si lo recomiendas.", look: "Un relato ordenado, con indefinido e imperfecto bien repartidos y conectores como primero, después, aunque o por eso." },
  { band: "B2–C1", words: "150 a 180 palabras", task: "Da tu opinión sobre esta afirmación: «Hoy es más fácil aprender un idioma que hace treinta años». Escribe argumentos a favor y en contra y una conclusión.", look: "Párrafos con una idea cada uno, subjuntivo cuando hace falta, conectores variados y, en C1, precisión léxica y registro cuidado." },
];

/* ---------------------------------------------------------------- Page */
type Faq = { question: string; answer: string };
/** Time of the written part when the student does the five blocks. */
export const NIVEL_MINUTES = "30 a 40 minutos";
const first = NIVEL_LEVELS[0];
const last = NIVEL_LEVELS[NIVEL_LEVELS.length - 1];
export const nivelPage = {
  path: NIVEL_PATH,
  title: `Prueba de nivel de español en PDF: test ${first}–${last} con soluciones`,
  description: `Test de nivel de español para extranjeros para imprimir o hacer en pantalla: ${nivelItemCount} preguntas de ${first} a ${last}, prueba oral y escrita, soluciones y resultados. PDF gratis.`,
  h1: `Prueba de nivel de español para extranjeros: ${nivelItemCount} preguntas de ${first} a ${last} con soluciones`,
  answer: `Una prueba de nivel con ${nivelItemCount} preguntas de opción múltiple en cinco bloques, de ${first} a ${last}, más una entrevista oral y una tarea escrita. El nivel de entrada es el primer bloque con menos de ${NIVEL_PASS} aciertos.`,
  minutes: NIVEL_MINUTES,
  faq: [
    { question: "¿Es una prueba de nivel oficial?", answer: "No. Es una prueba orientativa para colocar a un alumno nuevo en el nivel adecuado. No es un examen oficial ni da un certificado: para acreditar un nivel existen exámenes como el DELE o el SIELE." },
    { question: "¿Cuánto dura la prueba de nivel?", answer: `De ${NIVEL_MINUTES} la parte escrita si el alumno hace los cinco bloques. Con un principiante dura menos: puede parar cuando falle la mayoría de un bloque. La entrevista oral añade unos diez minutos.` },
    { question: "¿Cómo se interpreta el resultado?", answer: `Se corrige por bloques de ${NIVEL_BLOCK_SIZE} preguntas. Un bloque está superado con ${NIVEL_PASS} aciertos o más, y el nivel de entrada es el primer bloque que el alumno no supera. La entrevista y la tarea escrita confirman o ajustan ese resultado.` },
    { question: `¿Por qué ${NIVEL_PASS} aciertos de ${NIVEL_BLOCK_SIZE}?`, answer: `Porque con tres opciones por pregunta es muy difícil llegar a ${NIVEL_PASS} por azar: ocurre menos de 2 veces de cada 100. Con menos aciertos, el bloque todavía tiene lagunas que conviene trabajar.` },
    { question: "¿Se puede hacer en una clase en línea?", answer: "Sí. Comparte la pantalla con esta página y pide al alumno que diga su opción antes de pulsarla: cada bloque muestra cuántas respuestas lleva bien. Para que la haga solo, envíale el PDF y corrige con la clave." },
    { question: "¿Puedo imprimir la prueba y usarla con mis alumnos?", answer: "Sí. El PDF trae la prueba sin soluciones para el alumno, la clave con lo que mide cada pregunta y una hoja de resultados. Tiene licencia CC BY: puedes copiarla y adaptarla citando a SpanishCue." },
  ] satisfies Faq[],
};
