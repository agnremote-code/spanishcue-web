import { ANNUAL_CENTS, MONTHLY_CENTS, usd } from "../site-facts";
import { MATERIAL_ELE_PATH } from "./data";
import { ACTIVIDADES_PATH, actividadPages, ejercicioPages, preguntasPages } from "./actividades";
import { temasByGroup } from "./temas";
import { catalogSummary } from "../growth/lessons";
import { longtailGuias } from "./guias-longtail";
import { longtailGuias2 } from "./guias-longtail-ensenar";
import { longtailGuias3 } from "./guias-longtail-ensenar-b";
import { growthGuias } from "./guias-growth-2026-12-09";
import { febreroGuias } from "./guias-febrero";
import { marzoGuias } from "./guias-marzo";

/**
 * Long-form guides of Material ELE: one page per pillar query a teacher types
 * into Google. Each guide is authored prose with real internal links and a
 * FAQ, so the page answers the query instead of listing classes. Counts come
 * from the catalog and the activity bank, never from hand-typed numbers.
 */
export const GUIAS_PATH = `${MATERIAL_ELE_PATH}/guia`;

/** Inline text may carry `**bold**` and `[label](/path)` links; the renderer turns both into elements. */
export type GuiaBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };
export type GuiaSection = { id: string; title: string; blocks: GuiaBlock[]; subsections?: { title: string; blocks: GuiaBlock[] }[] };
export type GuiaPage = {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  intro: string;
  keywords: string[];
  published: string;
  /** Classes the guide points at; the first free one is the hero button, the covers feed og:image and the sitemap. */
  lessonIds: number[];
  sections: GuiaSection[];
  faq: { question: string; answer: string }[];
  /** Topic slugs of `elePages` shown under «Sigue con». */
  related: string[];
};

const total = catalogSummary.total;
const free = catalogSummary.free;
const activities = actividadPages.length;
const exercises = ejercicioPages.length;
const questions = preguntasPages.reduce((n, page) => n + page.set.items.length, 0);
const worlds3d = temasByGroup("formatos").find((page) => page.slug === "mundos-3d")?.lessonIds.length ?? 0;
const conversationGames = temasByGroup("formatos").find((page) => page.slug === "juegos-de-conversacion")?.lessonIds.length ?? 0;
const roleplays = temasByGroup("formatos").find((page) => page.slug === "roleplays")?.lessonIds.length ?? 0;

export const guiaPages: GuiaPage[] = [
  {
    slug: "materiales-para-ensenar-espanol",
    path: `${GUIAS_PATH}/materiales-para-ensenar-espanol`,
    title: "Materiales para enseñar español gratis, por nivel | SpanishCue",
    description:
      "Qué materiales para enseñar español necesitas por nivel, dónde conseguirlos gratis, cómo evaluarlos y cómo convertir una ficha en una clase completa de 45 minutos.",
    h1: "Materiales para enseñar español: guía completa para profesores",
    kicker: "Guía para profesores de ELE",
    intro:
      "Si enseñas español como lengua extranjera, ya conoces el problema: hay miles de materiales sueltos y muy pocos que entren en una clase real de 45 minutos sin que tengas que montarlos tú. Esta guía ordena qué materiales necesita cada nivel, dónde encontrarlos gratis, cómo saber si valen y cómo pasar de una ficha a una clase completa que puedas dar hoy, en persona o por pantalla compartida.",
    keywords: ["materiales para enseñar español", "materiales para profesores de español", "recursos ELE", "material ELE gratis", "materiales ELE por niveles", "fichas ELE"],
    published: "2026-11-02",
    lessonIds: [239, 36, 223, 240, 244],
    sections: [
      {
        id: "que-son",
        title: "Qué entendemos por «materiales para enseñar español»",
        blocks: [
          { type: "p", text: "Un material para enseñar español es cualquier recurso que ponga al alumno a entender, practicar y producir lengua con un objetivo claro: una ficha de gramática, un audio con preguntas, una lista de preguntas de conversación, un juego, un texto adaptado, una unidad didáctica entera. Lo que separa un buen material de uno mediocre no es el formato, sino tres cosas:" },
          { type: "ol", items: [
            "**Tiene un objetivo comunicativo**, no solo una regla: «dar consejos a un amigo» en vez de «el condicional».",
            "**Está secuenciado**: presenta, practica con corrección y termina con producción. Un ejercicio de huecos sin cierre oral es media clase.",
            "**Indica el nivel con honestidad** (MCER y, si se puede, PCIC). «Para todos los niveles» suele significar «para ninguno».",
          ] },
        ],
      },
      {
        id: "por-nivel",
        title: "Materiales por nivel: qué pedir en cada etapa",
        blocks: [],
        subsections: [
          { title: "Principiantes absolutos y A1", blocks: [
            { type: "p", text: "El alumno necesita decir cosas desde la primera hora. Los materiales útiles son los que traen **vocabulario con apoyo visual y bilingüe**, frases mínimas y una situación donde usarlas: presentarse, pedir en un bar, decir de dónde eres. Una clase inicial que funcione tiene que terminar con el alumno diciendo diez frases sobre sí mismo. En SpanishCue, la [Clase inicial](/gramatica/clase-inicial) es gratis y está pensada exactamente para esa primera hora; el resto del nivel está en [Material ELE A1](/material-ele/a1)." },
          ] },
          { title: "A2", blocks: [
            { type: "p", text: "Aquí entran los pasados, los gustos, la ciudad, la comida, las rutinas. Pide materiales con **contraste** (indefinido frente a imperfecto, ser frente a estar) y con escenas reales: un mercado, un hospital, un viaje. Las páginas de [pretérito indefinido](/material-ele/gramatica/preterito-indefinido) y [ser y estar](/material-ele/gramatica/ser-y-estar) reúnen las clases que lo enseñan, ordenadas de lo regular a lo irregular." },
          ] },
          { title: "B1", blocks: [
            { type: "p", text: "El nivel donde el alumno se estanca si solo hace ejercicios. Necesita **tareas de producción largas**: narrar, aconsejar, quejarse, hacer planes. Los materiales que mejor funcionan son los que lo obligan a decidir: un roleplay con consecuencias, un debate con posiciones asignadas, una historia que tiene que contar. Mira las [funciones comunicativas](/material-ele/funciones) y [Material ELE B1](/material-ele/b1)." },
          ] },
          { title: "B2", blocks: [
            { type: "p", text: "Subjuntivo por usos, estilo indirecto, argumentación. Busca materiales que presenten **un uso por sesión** (deseos hoy, valoraciones mañana) y no «el subjuntivo» entero en una tabla. La página de [presente de subjuntivo](/material-ele/gramatica/presente-de-subjuntivo) está organizada así." },
          ] },
          { title: "C1 y C2", blocks: [
            { type: "p", text: "Matices, ironía, registro, variedades del español. Aquí el mejor material es una **situación compleja** con lengua auténtica y preguntas que no tienen respuesta correcta. Los [mundos 3D de SpanishCue](/material-ele/formatos/mundos-3d) cambian lo que hay que hacer con la lengua según el nivel: el mismo aeropuerto pide frases mínimas en A1 y leer el subtexto en C2." },
          ] },
        ],
      },
      {
        id: "donde-gratis",
        title: "Dónde encontrar materiales gratis (y qué esperar de cada sitio)",
        blocks: [
          { type: "p", text: "Estos son los sitios en español que más aparecen cuando un profesor busca materiales, con lo que ofrecían en noviembre de 2026 según sus propias webs:" },
          { type: "ul", items: [
            "**ProfeDeELE.es**: actividades interactivas por nivel, categoría y formato (dictados, canciones, escape rooms). Parte gratis, descargables y formación con membresía de pago.",
            "**profe-de-espanol.de**: blog con recursos por destrezas, tipología y foco, muchos gratis, más membresía y cursos de formación.",
            "**Lección-E**: tienda de materiales por unidad (guías de lectura, secuencias, ejercicios DELE) que se compran uno a uno, con algunos recursos gratuitos.",
            "**DELE Ahora**: ejercicios autocorregibles por categoría, pensados para el alumno más que para el profesor.",
            "**Lesson Here**: materiales interactivos para profes online con un plan gratis limitado y planes de pago.",
            `**SpanishCue · Material ELE**: cientos de páginas gratis en español con ${activities} actividades, ${exercises} ejercicios con soluciones, preguntas de conversación por nivel y el índice de las ${total} clases interactivas (${free} gratis), organizadas por nivel, tema y formato: [spanishcue.com/material-ele](/material-ele).`,
          ] },
          { type: "p", text: "El patrón es el mismo en todos: lo gratis sirve para probar; la clase completa, secuenciada y lista para compartir en pantalla suele ser de pago. La diferencia está en qué compras: fichas sueltas para montar tú, o clases que ya están montadas." },
        ],
      },
      {
        id: "lista-por-tema",
        title: "Materiales gratis por tema: actividades y ejercicios con soluciones",
        blocks: [
          { type: "p", text: "Si lo que buscas es material para el tema de mañana, empieza por aquí. Cada página tiene cinco actividades listas para clase (con pasos, preguntas, modelo de respuesta y corrección frecuente) y un ejercicio con soluciones explicadas, gratis y sin registro:" },
          { type: "ul", items: [
            "**Verbos de A1–A2**: [presente de indicativo](/material-ele/presente-de-indicativo), [ser y estar](/material-ele/ser-y-estar), [verbos reflexivos](/material-ele/verbos-reflexivos), [gustar](/material-ele/gustar) e [imperativo](/material-ele/imperativo).",
            "**Pasados**: [pretérito perfecto](/material-ele/preterito-perfecto), [indefinido e imperfecto](/material-ele/indefinido-e-imperfecto) y [pretérito pluscuamperfecto](/material-ele/preterito-pluscuamperfecto).",
            "**Futuro, hipótesis y subjuntivo**: [futuro](/material-ele/futuro), [condicional](/material-ele/condicional), [subjuntivo](/material-ele/subjuntivo) y [estilo indirecto](/material-ele/estilo-indirecto).",
            "**El grupo nominal**: [artículos](/material-ele/articulos), [género y número](/material-ele/genero-y-numero), [demostrativos y posesivos](/material-ele/demostrativos-y-posesivos), [cuantificadores](/material-ele/cuantificadores) y [comparativos y superlativos](/material-ele/comparativos-y-superlativos).",
            "**Pronombres y oraciones**: [pronombres de objeto](/material-ele/pronombres-de-objeto), [oraciones de relativo](/material-ele/oraciones-de-relativo), [interrogativos](/material-ele/interrogativos), [negación](/material-ele/negacion) y [se impersonal y pasiva](/material-ele/se-impersonal-y-pasiva).",
            "**Preposiciones y conectores**: [preposiciones](/material-ele/preposiciones), [por y para](/material-ele/por-y-para) y [conectores](/material-ele/conectores).",
            "**Destrezas**: [comprensión auditiva](/material-ele/comprension-auditiva) con audios gratis de A1 a B1, y [preguntas de conversación](/material-ele/preguntas-de-conversacion) por nivel.",
          ] },
          { type: "p", text: "Los ejercicios de los temas más buscados (gustar, ser y estar, subjuntivo, por y para, imperativo y otros) tienen más de veinte frases ordenadas de fácil a difícil, para usarlos como práctica en clase o como tarea." },
        ],
      },
      {
        id: "evaluar",
        title: "Cómo evaluar un material en dos minutos",
        blocks: [
          { type: "p", text: "Antes de llevar algo a clase, hazle estas preguntas:" },
          { type: "ul", items: [
            "¿Dice el nivel y se nota en la lengua que usa?",
            "¿Tiene un **cierre de producción** (hablar o escribir) o termina en el último hueco?",
            "¿Las instrucciones las puede leer el alumno en pantalla sin que tú las traduzcas?",
            "¿Funciona en pantalla compartida? Un PDF de tres columnas y letra 9 no funciona.",
            "¿Te da la respuesta modelo y la corrección frecuente, o te deja solo?",
            "¿Puedes reutilizarlo con otro alumno sin rehacerlo?",
          ] },
          { type: "p", text: "Si falla dos de estas, no es un material: es materia prima." },
        ],
      },
      {
        id: "clase-45",
        title: "De una ficha a una clase de 45 minutos",
        blocks: [
          { type: "p", text: "Una secuencia que funciona con casi cualquier material:" },
          { type: "ol", items: [
            "**Entrar hablando (5 min)**: una pregunta de calentamiento sobre la vida del alumno relacionada con el tema. En [preguntas de conversación por nivel](/material-ele/preguntas-de-conversacion) hay 60 listas para copiar.",
            "**Entender (8 min)**: la regla o el léxico con ejemplos marcados. Mejor en pantalla que en explicación oral.",
            `**Practicar con corrección (12 min)**: ejercicios cortos con respuesta inmediata. El [banco de actividades](${ACTIVIDADES_PATH}) tiene ${exercises} ejercicios con soluciones.`,
            "**Escuchar (5 min)**: un audio corto con dos preguntas. Si no tienes audio, lee tú un texto breve dos veces.",
            "**Conversar (10 min)**: una tarea donde el alumno necesita el punto de la clase para decir lo que quiere decir. Un roleplay, una decisión, una historia.",
            "**Cerrar (5 min)**: el alumno resume en tres frases qué puede hacer ahora que antes no podía. Esa es tu evaluación.",
          ] },
          { type: "p", text: "Las clases de gramática de SpanishCue siguen exactamente este orden en siete pasos, en una sola pantalla que avanza contigo. Puedes abrir gratis la [clase inicial](/gramatica/clase-inicial) y la de [indefinido e imperfecto](/gramatica/indefinido-e-imperfecto)." },
        ],
      },
      {
        id: "por-formato",
        title: "Materiales por formato: cuando no buscas un tema sino un tipo de clase",
        blocks: [
          { type: "p", text: "A veces lo que necesitas es «algo para romper el hielo» o «una hora entera sin preparar». Por eso Material ELE también se organiza por [formato](/material-ele/formatos): [mundos 3D de conversación](/material-ele/formatos/mundos-3d), [comprensión auditiva](/material-ele/formatos/comprension-auditiva), [juegos de conversación](/material-ele/formatos/juegos-de-conversacion), [roleplays](/material-ele/formatos/roleplays), [clases para principiantes absolutos](/material-ele/formatos/principiantes-absolutos), [para adultos](/material-ele/formatos/ele-para-adultos) y [para fines específicos](/material-ele/formatos/fines-especificos)." },
        ],
      },
    ],
    faq: [
      { question: "¿Qué materiales necesito para empezar a enseñar español online?", answer: "Una clase inicial lista, una lista de preguntas de conversación por nivel y un material de gramática secuenciado para A1 y A2. Con eso cubres las primeras semanas con cualquier alumno." },
      { question: "¿Hay materiales para enseñar español gratis de verdad?", answer: `Sí. En Material ELE todas las fichas, ejercicios y preguntas son gratis sin registro, y hay ${free} clases interactivas gratis: la Clase inicial, Indefinido e imperfecto y Latinoamérica al Oído. Los sitios de la lista de arriba también tienen parte gratuita.` },
      { question: "¿Cuánto cuesta tener todas las clases?", answer: `En SpanishCue, ${usd(MONTHLY_CENTS, "es")} al mes o ${usd(ANNUAL_CENTS)} al año, con tarjeta o PayPal, y se cancela cuando quieras. Se prueban primero las clases marcadas GRATIS.` },
      { question: "¿Dónde hay ejercicios de español con soluciones gratis?", answer: "En las páginas de tema de Material ELE: cada una trae un ejercicio con soluciones explicadas y cinco actividades de clase. Los temas más buscados, como gustar, ser y estar o por y para, tienen más de veinte frases." },
      { question: "¿Sirven para clases presenciales?", answer: "Sí: cada guía tiene una ficha imprimible, y las clases interactivas se proyectan igual que se comparten por pantalla." },
      { question: "¿Cómo sé el nivel de un material?", answer: "Por el MCER y el PCIC. Cada clase y cada página de SpanishCue indica su nivel y, en los mundos 3D, el nivel se elige dentro." },
    ],
    related: ["a1", "b1", "preguntas-de-conversacion", "primera-clase-de-espanol", "juegos-para-clase-de-espanol", "comprension-auditiva"],
  },
  {
    slug: "preparar-una-clase-de-espanol-rapido",
    path: `${GUIAS_PATH}/preparar-una-clase-de-espanol-rapido`,
    title: "Cómo preparar una clase de español en 10 minutos (con ejemplos por nivel)",
    description:
      "Método en seis pasos para preparar una clase de español rápido: objetivo, material listo, calentamiento, práctica, conversación y cierre. Con ejemplos de A1 a C2.",
    h1: "Cómo preparar una clase de español en 10 minutos (con ejemplos por nivel)",
    kicker: "Guía para profesores de ELE",
    intro:
      "¿Pierdes horas preparando clases cada semana? Preparar una clase de español no debería costar más que darla. Si cada sesión de 45 minutos te lleva una hora de búsqueda, recorte y montaje, el problema no eres tú: es que trabajas con materia prima en vez de con clases. Esta guía te da un método de diez minutos que funciona con cualquier alumno, un ejemplo concreto por nivel y los enlaces a las clases ya montadas para que mañana solo tengas que elegir, abrir y enseñar.",
    keywords: ["preparar clases de español rápido", "cómo preparar una clase de español", "planificar una clase de ELE", "plan de clase de español", "clases de español listas", "profesor de español online"],
    published: "2026-11-02",
    lessonIds: [239, 350, 389, 439, 468, 515],
    sections: [
      {
        id: "por-que-tarda",
        title: "¿Por qué pierdo horas preparando clases? (y qué cambia cuando no)",
        blocks: [
          { type: "p", text: "La preparación se come el tiempo en tres sitios: buscar (abrir diez pestañas para encontrar una actividad decente), adaptar (recortar un PDF pensado para un grupo de veinte y convertirlo en algo que sirva para un alumno por videollamada) y montar (pegar la explicación, los ejercicios, el audio y las preguntas en un documento que puedas compartir en pantalla). Ninguno de los tres es enseñar." },
          { type: "p", text: "Cuando el material ya viene secuenciado, el único trabajo real es decidir **qué** necesita tu alumno hoy. Ese es el paso que vale tu tiempo, y es el único que esta guía te pide hacer con cuidado. El resto se resuelve con enlaces." },
          { type: "p", text: "Si solo te falta llenar un hueco de la clase, un calentamiento o un cierre, elige una de las [actividades de 10 minutos por nivel](/material-ele/actividades-de-10-minutos)." },
        ],
      },
      {
        id: "metodo",
        title: "El método de diez minutos, paso a paso",
        blocks: [
          { type: "ol", items: [
            "**Minuto 1 a 2: un objetivo que se pueda decir.** No «el pretérito indefinido» sino «contar qué hizo el fin de semana con cinco verbos en pasado». Si el objetivo cabe en una frase que el alumno podría decir al final, está bien formulado. Si no, es un tema, no un objetivo.",
            `**Minuto 3 a 4: elegir la clase ya montada.** Busca el tema en [Material ELE](/material-ele): hay ${total} clases interactivas organizadas por [nivel](/material-ele#niveles), por [tema de gramática](/material-ele/gramatica), por [vocabulario](/material-ele/vocabulario), por [función comunicativa](/material-ele/funciones) y por [formato](/material-ele/formatos). Cada página de tema dice qué clases lo enseñan y en qué nivel.`,
            `**Minuto 5: la pregunta de entrada.** Copia una o dos de las [preguntas de conversación por nivel](/material-ele/preguntas-de-conversacion) relacionadas con el tema. Son ${questions} preguntas ordenadas de fácil a difícil, pensadas para que el alumno hable de su vida, no de la gramática.`,
            `**Minuto 6 a 7: la práctica con corrección.** Si la clase elegida ya trae ejercicios, no busques más. Si quieres uno extra, el [banco de actividades](${ACTIVIDADES_PATH}) tiene ${activities} actividades con pasos y respuesta modelo y ${exercises} ejercicios con soluciones, uno por nivel y punto gramatical.`,
            "**Minuto 8 a 9: la tarea de producción.** Decide qué va a hacer el alumno con la lengua durante diez minutos: contar, aconsejar, quejarse, negociar, convencer. Un [roleplay](/material-ele/formatos/roleplays) o un [juego de conversación](/material-ele/formatos/juegos-de-conversacion) resuelven esto sin que tengas que inventar nada.",
            "**Minuto 10: el cierre.** Escribe la pregunta final: «¿Qué puedes decir ahora que antes no podías?». El alumno responde con tres frases. Esa respuesta es tu evaluación y, de paso, el punto de partida de la clase siguiente.",
          ] },
          { type: "p", text: "Diez minutos. Nada de buscar, nada de recortar, nada de montar. Lo que has hecho es decidir y enlazar." },
        ],
      },
      {
        id: "ejemplos",
        title: "Un ejemplo por nivel, de principiantes absolutos a C2",
        blocks: [],
        subsections: [
          { title: "Principiantes absolutos y A1: la primera clase", blocks: [
            { type: "p", text: "Objetivo: que el alumno diga diez frases sobre sí mismo. Clase: la [Clase inicial](/gramatica/clase-inicial), que es gratis y está pensada para la primera hora, con el inglés al lado cuando hace falta. Entrada: «¿De dónde eres?». Producción: presentarse a un compañero imaginario. Cierre: tres frases con «soy», «vivo» y «me gusta». El resto del nivel está en [Material ELE A1](/material-ele/a1) y en las clases para [principiantes absolutos](/material-ele/formatos/principiantes-absolutos)." },
          ] },
          { title: "A2: contar el fin de semana", blocks: [
            { type: "p", text: "Objetivo: narrar con indefinido e imperfecto sin mezclarlos. Clase: [Indefinido e imperfecto: evento y contexto](/gramatica/indefinido-e-imperfecto), gratis en este nivel. Entrada: «¿Qué hiciste el sábado?». Práctica: el ejercicio de [indefinido o imperfecto](/material-ele/ejercicio/a2). Producción: contar una anécdota real con un detalle inventado que el profesor tiene que detectar. Más clases en [Material ELE A2](/material-ele/a2) y en la página de [contraste de pasados](/material-ele/gramatica/contraste-de-pasados)." },
          ] },
          { title: "B1: dar consejos a un amigo", blocks: [
            { type: "p", text: "Objetivo: expresar deseos y dar consejos con subjuntivo. Clase: [Deseos: querer que, esperar que, ojalá](/gramatica/deseos-querer-que-esperar-que-ojala). Entrada: «¿Qué le deseas a alguien que conoces esta semana?». Producción: un amigo tiene tres problemas y el alumno le aconseja; la página de [dar consejos y recomendaciones](/material-ele/funciones/dar-consejos-y-recomendaciones) tiene las clases que lo trabajan. Cierre: tres consejos con «te recomiendo que»." },
          ] },
          { title: "B2: hablar del futuro incierto", blocks: [
            { type: "p", text: "Objetivo: usar «cuando», «en cuanto» y «hasta que» con subjuntivo para planes. Clase: [Temporales con subjuntivo para futuro incierto](/gramatica/temporales-con-subjuntivo-para-futuro-incierto). Entrada: «¿Qué vas a hacer cuando termine el curso?». Producción: planificar un viaje con un presupuesto que cambia. Más en [oraciones temporales](/material-ele/gramatica/oraciones-temporales) y [Material ELE B2](/material-ele/b2)." },
          ] },
          { title: "C1: tomar postura", blocks: [
            { type: "p", text: "Objetivo: elegir indicativo o subjuntivo según la actitud del hablante. Clase: [Alternancia de indicativo y subjuntivo según postura](/gramatica/alternancia-de-indicativo-y-subjuntivo-segun). Entrada: una noticia polémica y «¿Qué opinas?». Producción: defender una posición que no es la propia. La página de [argumentar y debatir](/material-ele/funciones/argumentar-y-debatir) reúne las clases de debate." },
          ] },
          { title: "C2: cambiar de registro", blocks: [
            { type: "p", text: "Objetivo: pasar de «tú» a «usted» y a «vos» según la situación. Clase: [Voseo, tuteo y ustedeo](/gramatica/voseo-tuteo-y-ustedeo-cambios-pragmaticos). Entrada: «¿Con quién usas usted en tu lengua, si existe?». Producción: la misma queja a un amigo, a un jefe y a un desconocido en Buenos Aires. Más en [registro y cortesía](/material-ele/gramatica/registro-y-cortesia) y [variedades del español](/material-ele/cultura/variedades-del-espanol)." },
          ] },
        ],
      },
      {
        id: "sin-preparar",
        title: "Cuando no tienes ni diez minutos: clases que se dan sin preparar",
        blocks: [
          { type: "p", text: `Hay días en que el alumno aparece sin avisar o la clase anterior se alarga. Para eso existen las clases que no necesitan preparación porque la secuencia ya está dentro: las [clases de gramática en vivo](/material-ele/formatos/clases-de-gramatica-en-vivo) avanzan contigo en siete pasos (entender, explorar, practicar, escuchar, conversar, escribir, cerrar) en una sola pantalla, y los [mundos 3D de conversación](/material-ele/formatos/mundos-3d) (${worlds3d} en total) traen la situación, las preguntas y la escucha dentro del mismo mundo, con el nivel elegible desde principiantes hasta C2.` },
          { type: "p", text: "En los dos casos tu única decisión es el nivel. Lo demás lo hace la clase mientras tú escuchas y corriges, que es para lo que te pagan." },
        ],
      },
      {
        id: "errores",
        title: "Cinco errores que alargan la preparación",
        blocks: [
          { type: "ul", items: [
            "**Preparar «el tema» entero.** Una clase es un objetivo, no un capítulo. El subjuntivo son doce clases, no una.",
            "**Buscar el material perfecto.** No existe. Existe el material secuenciado que termina en producción; lo demás se corrige en clase.",
            "**Traducir instrucciones.** Si el alumno no puede leer la consigna en pantalla, el material no era para pantalla compartida.",
            "**Empezar por la gramática.** Empieza por una pregunta sobre su vida. La gramática llega cuando el alumno la necesita para responder.",
            "**No cerrar.** Sin las tres frases finales, el alumno sale sin saber qué aprendió y tú sin saber qué preparar la próxima vez.",
          ] },
        ],
      },
    ],
    faq: [
      { question: "¿Cuánto tiempo debería tardar en preparar una clase de español de 45 minutos?", answer: "Con material secuenciado, entre cinco y diez minutos: elegir el objetivo, la clase, la pregunta de entrada y la tarea de producción. Más de veinte minutos suele significar que estás montando material en vez de eligiéndolo." },
      { question: "¿Sirve el mismo método para clases presenciales?", answer: "Sí. Los seis pasos son los mismos; cambia solo el soporte: proyectas en vez de compartir pantalla, y las fichas se imprimen desde cada guía." },
      { question: "¿Qué hago si el alumno no sabe su nivel?", answer: "Empieza por la pregunta de entrada de un nivel por debajo del que crees. Si responde con soltura, sube. La respuesta a tres preguntas de conversación te dice más que un test de huecos." },
      { question: "¿Puedo preparar varias clases de golpe?", answer: "Sí, y es lo más eficiente: elige el objetivo de las próximas cuatro sesiones en la página de nivel de tu alumno y guarda las clases como favoritas. Cada día solo ajustas la pregunta de entrada según lo que pasó en la clase anterior." },
      { question: "¿Las clases de SpanishCue son gratis?", answer: `Hay ${free} clases gratis (la Clase inicial, Indefinido e imperfecto y Latinoamérica al Oído) y todas las fichas, ejercicios y preguntas de Material ELE son gratis sin registro. El resto de clases está en la suscripción de ${usd(MONTHLY_CENTS, "es")} al mes.` },
    ],
    related: ["primera-clase-de-espanol", "a1", "a2", "b1", "indefinido-e-imperfecto", "subjuntivo"],
  },
  {
    slug: "fichas-ele-para-imprimir-y-proyectar",
    path: `${GUIAS_PATH}/fichas-ele-para-imprimir-y-proyectar`,
    title: `Fichas ELE para imprimir y proyectar: ${activities + exercises} fichas gratis por nivel y tema`,
    description:
      "Fichas ELE gratis para imprimir o compartir en pantalla: actividades con respuesta modelo, ejercicios con soluciones y preguntas de conversación, de A1 a C2.",
    h1: "Fichas ELE para imprimir y proyectar: fichas gratis por nivel y tema",
    kicker: "Guía para profesores de ELE",
    intro:
      `Una ficha ELE buena hace dos cosas: le da al alumno algo que leer y hacer, y te da a ti la respuesta modelo y la forma de corregir. Esta guía explica qué tipos de fichas existen, cómo elegir la correcta según el nivel y el momento de la clase, y dónde están las ${activities + exercises} fichas gratuitas de SpanishCue, cada una con su página, su versión imprimible y su versión para pantalla compartida.`,
    keywords: ["fichas ELE", "fichas ELE para imprimir", "fichas de español para extranjeros", "fichas ELE gratis", "actividades ELE imprimibles", "ejercicios ELE con soluciones"],
    published: "2026-11-02",
    lessonIds: [239, 350, 389, 36, 223],
    sections: [
      {
        id: "tipos",
        title: "Los cuatro tipos de ficha ELE y para qué sirve cada uno",
        blocks: [
          { type: "ul", items: [
            "**Ficha de actividad comunicativa.** Una situación, pasos numerados, frases que el alumno puede usar y una respuesta modelo. Sirve para la parte de «conversar» de la clase. Ejemplo: [La oficina compartida](/material-ele/actividad/la-oficina-compartida) o [Mi semana en cinco frases](/material-ele/actividad/mi-semana-en-cinco-frases).",
            "**Ficha de ejercicio con soluciones.** Diez frases para completar o elegir, con las respuestas y la explicación del error más frecuente. Sirve para «practicar con corrección». Ejemplo: [ser, estar o hay](/material-ele/ejercicio/a1), [indefinido o imperfecto](/material-ele/ejercicio/a2), [infinitivo, indicativo o subjuntivo](/material-ele/ejercicio/b1).",
            `**Ficha de preguntas de conversación.** Diez preguntas por nivel, ordenadas de fácil a difícil, para abrir la clase o cerrarla. Hay ${questions} en [preguntas de conversación por nivel](/material-ele/preguntas-de-conversacion).`,
            "**Ficha de tema.** La guía completa de un punto gramatical o de un tema de vocabulario: objetivos, calentamiento, tarea de producción y errores frecuentes, más las clases interactivas que lo enseñan. Ejemplo: [ser y estar](/material-ele/ser-y-estar), [por y para](/material-ele/por-y-para), [el imperativo](/material-ele/imperativo).",
          ] },
          { type: "p", text: "Las cuatro se imprimen con el botón «Descargar ficha en PDF» de cada página, que quita los menús y deja solo lo que va al papel, y las cuatro se comparten en pantalla tal cual, porque están escritas para que el alumno lea la consigna sin que tú la traduzcas." },
        ],
      },
      {
        id: "por-nivel",
        title: "Qué ficha elegir según el nivel",
        blocks: [],
        subsections: [
          { title: "Principiantes absolutos y A1", blocks: [
            { type: "p", text: "Fichas con mucho apoyo visual, instrucciones de una línea y vocabulario antes que reglas. Empieza por la [Clase inicial](/gramatica/clase-inicial), gratis, y sigue con las fichas de [Material ELE A1](/material-ele/a1): presentarse, la familia, la casa, los números y las horas. El ejercicio de [ser, estar o hay](/material-ele/ejercicio/a1) es el primero que conviene hacer dos veces." },
          ] },
          { title: "A2", blocks: [
            { type: "p", text: "Fichas de contraste: pasados, gustos, rutinas, la ciudad. Las de [Material ELE A2](/material-ele/a2) terminan todas con una producción corta (contar, describir, pedir). El tema estrella es [indefinido e imperfecto](/material-ele/indefinido-e-imperfecto), con su ejercicio y su actividad de anécdotas." },
          ] },
          { title: "B1 y B2", blocks: [
            { type: "p", text: "Fichas que obligan a decidir: aconsejar, quejarse, hacer planes, argumentar. Mira [Material ELE B1](/material-ele/b1) y [B2](/material-ele/b2), y las fichas de [funciones comunicativas](/material-ele/funciones) cuando lo que necesitas no es un punto gramatical sino «que el alumno sepa negociar». Para el subjuntivo, la [guía del subjuntivo](/material-ele/subjuntivo) presenta un uso por ficha." },
          ] },
          { title: "C1 y C2", blocks: [
            { type: "p", text: "Fichas con lengua auténtica, registro y variedades. Las de [Material ELE C1](/material-ele/c1) y [C2](/material-ele/c2) no tienen respuesta única: la respuesta modelo es un punto de partida para discutir matices. Las fichas de [estilo indirecto](/material-ele/estilo-indirecto) y de [conectores](/material-ele/conectores) son las que más piden los alumnos que preparan exámenes." },
          ] },
        ],
      },
      {
        id: "como-usar",
        title: "Cómo usar una ficha en clase sin que se convierta en deberes",
        blocks: [
          { type: "ol", items: [
            "**Léela con el alumno, no para el alumno.** La consigna está escrita para que la lea él en pantalla. Tú escuchas cómo la lee: ahí ya hay corrección.",
            "**Haz la mitad en clase y deja la otra mitad para la próxima.** Diez frases son demasiadas para una sesión si cada una genera conversación, que es lo que quieres.",
            "**Corrige con la respuesta modelo, no contra ella.** Si el alumno dice algo distinto pero correcto, gana él. La respuesta modelo existe para que tú no tengas que improvisar la explicación.",
            "**Termina con producción.** Cada ficha de actividad acaba en una tarea oral o escrita. No la saltes: es la parte que el alumno recuerda.",
            "**Guarda la ficha para el cierre.** Al final, el alumno vuelve a la ficha y marca qué puede hacer ahora. Eso es la evaluación, sin examen.",
          ] },
        ],
      },
      {
        id: "imprimir-o-proyectar",
        title: "Imprimir o proyectar: cuándo conviene cada cosa",
        blocks: [
          { type: "p", text: "Imprime cuando el alumno escribe a mano (dictados, completar, escribir un párrafo) o cuando la clase es presencial y quieres que se lleve algo. Proyecta o comparte pantalla cuando la ficha se usa para hablar: la consigna a la vista, el alumno responde, tú anotas. En clases online, la ficha compartida en pantalla funciona mejor que el PDF enviado antes, porque el alumno no la hace solo de antemano." },
          { type: "p", text: `Cuando la ficha se queda corta, la clase interactiva del mismo tema la continúa: cada página de tema enlaza las clases que lo enseñan, de las que ${free} son gratis. Y si lo que buscas es una clase entera sin preparar, mira las [clases de gramática en vivo](/material-ele/formatos/clases-de-gramatica-en-vivo) o el [banco de actividades](${ACTIVIDADES_PATH}) completo.` },
        ],
      },
      {
        id: "diez-para-empezar",
        title: "Diez fichas para empezar esta semana",
        blocks: [
          { type: "p", text: "Si no sabes por dónde empezar, estas diez cubren una semana de clases con alumnos de niveles distintos. Cada una se abre, se imprime o se comparte en pantalla en un clic:" },
          { type: "ol", items: [
            "[¿Dónde está la lámpara?](/material-ele/actividad/donde-esta-la-lampara): la casa y las preposiciones de lugar para A1, con un plano que el alumno describe.",
            "[Mi semana en cinco frases](/material-ele/actividad/mi-semana-en-cinco-frases): rutinas y frecuencia en A1, cierre oral obligatorio.",
            "[Ejercicio A1: ser, estar o hay](/material-ele/ejercicio/a1): el contraste que más errores produce en el primer mes, con soluciones y explicación.",
            "[Preguntas de conversación A2](/material-ele/preguntas/a2): diez preguntas de pasados y planes para abrir cualquier clase de A2.",
            "[Ejercicio A2: indefinido o imperfecto](/material-ele/ejercicio/a2): diez frases de una anécdota para elegir el pasado correcto.",
            "[La oficina compartida](/material-ele/actividad/la-oficina-compartida): quejas, normas y negociación entre compañeros, de B1 en adelante.",
            "[Ejercicio B1: infinitivo, indicativo o subjuntivo](/material-ele/ejercicio/b1): la primera decisión de modo, explicada frase a frase.",
            "[Preguntas de conversación B2](/material-ele/preguntas/b2): hipótesis y valoraciones para que el alumno se moje.",
            "[Guía de por y para](/material-ele/por-y-para): la ficha de tema completa, con calentamiento, producción y errores frecuentes.",
            "[Preguntas de conversación C1](/material-ele/preguntas/c1): matices e ironía para alumnos que ya hablan y quieren afinar.",
          ] },
          { type: "p", text: "Después de esta semana, el resto está ordenado por tema y por nivel en el banco completo, y cada ficha enlaza la clase interactiva que la continúa." },
        ],
      },
      {
        id: "por-tema",
        title: "Fichas por tema: gramática, vocabulario, funciones y cultura",
        blocks: [
          { type: "p", text: "Además de por nivel, cada ficha está clasificada por tema, que es como suele buscarse en el momento de preparar: [gramática](/material-ele/gramatica) (tiempos verbales, pronombres, preposiciones, oraciones), [vocabulario](/material-ele/vocabulario) (familia, casa, ciudad, comida, trabajo, viajes), [funciones](/material-ele/funciones) (saludar, describir, narrar, opinar, aconsejar, negociar) y [cultura](/material-ele/cultura) (países, fiestas, historia, cine, variedades del español). Y cuando lo que falta es un tipo de clase y no un tema, por [formato](/material-ele/formatos)." },
        ],
      },
    ],
    faq: [
      { question: "¿Las fichas ELE son gratis de verdad?", answer: "Sí. Todas las fichas de actividad, los ejercicios con soluciones y las preguntas de conversación de Material ELE se abren e imprimen sin registro. Lo que es de pago son las clases interactivas marcadas PRO." },
      { question: "¿En qué formato se descargan?", answer: "En PDF desde el botón «Descargar ficha en PDF» de cada página, que usa la impresión del navegador y quita menús y botones. No hay archivos sueltos que mantener: la ficha siempre es la versión actual de la página." },
      { question: "¿Sirven para grupos o solo para clases individuales?", answer: "Sirven para las dos cosas. Las fichas de actividad tienen pasos pensados para un alumno, pero cada paso se reparte sin cambios entre parejas o grupos pequeños." },
      { question: "¿Vienen con las soluciones?", answer: "Los ejercicios sí, con la explicación del error más frecuente. Las actividades comunicativas traen una respuesta modelo, que es una posibilidad, no la única correcta." },
      { question: "¿Cómo sé el nivel de cada ficha?", answer: "Cada ficha indica su nivel del MCER en la cabecera y en su página de nivel. Si dudas entre dos, elige la inferior: una ficha fácil que termina en conversación rinde más que una difícil que termina en silencio." },
    ],
    related: ["a1", "a2", "b1", "ser-y-estar", "preguntas-de-conversacion", "vocabulario-por-temas"],
  },
  {
    slug: "actividades-de-conversacion-en-espanol-para-adultos",
    path: `${GUIAS_PATH}/actividades-de-conversacion-en-espanol-para-adultos`,
    title: `Actividades de conversación en español para adultos (A1–C2)`,
    description:
      "Actividades de conversación en español para adultos por nivel: preguntas, roleplays, juegos y mundos 3D que ponen al alumno a hablar de su vida real.",
    h1: "Actividades de conversación en español para adultos: de las preguntas a los mundos 3D",
    kicker: "Guía para profesores de ELE",
    intro:
      "¿Tus alumnos no hablan en clase, o contestan con una palabra y esperan la siguiente pregunta? Casi nunca es timidez: es la actividad. Los adultos no quieren jugar a ser niños ni hablar de temas de manual. Quieren contar su trabajo, quejarse de su casero, decidir qué hacer en un aeropuerto cerrado o convencer a un vecino en una reunión de consorcio. Esta guía reúne las actividades de conversación que funcionan con adultos, de principiantes a C2, explica cómo llevarlas sin que se conviertan en un interrogatorio y enlaza cada una a la página donde ya está lista.",
    keywords: ["actividades de conversación en español", "actividades de conversación para adultos", "conversación ELE", "temas de conversación en español", "roleplays en español", "juegos de conversación ELE"],
    published: "2026-11-02",
    lessonIds: [36, 223, 240, 244, 245, 243],
    sections: [
      {
        id: "que-funciona",
        title: "Mis alumnos no hablan en clase: qué hace que una actividad funcione con adultos",
        blocks: [
          { type: "p", text: "Tres condiciones. Primera: el alumno habla de algo que le importa o que tiene que resolver, no de un tema abstracto. «¿Qué opinas de la tecnología?» produce silencio; «¿Qué aplicación borrarías hoy del teléfono y por qué?» produce tres minutos. Segunda: hay una decisión o un desenlace, para que hablar sirva para algo. Tercera: el nivel está controlado por el profesor, no por el tema; la misma situación se puede jugar en A1 con frases mínimas y en C2 leyendo el subtexto." },
          { type: "p", text: "Todo lo que sigue cumple las tres." },
        ],
      },
      {
        id: "preguntas",
        title: `${questions} preguntas de conversación por nivel`,
        blocks: [
          { type: "p", text: "La base. Diez preguntas por nivel, ordenadas de fácil a difícil, sobre la vida real del alumno: rutinas, dinero, vecinos, trabajo, manías, decisiones. Se usan para abrir la clase, para rellenar diez minutos que sobran o como cierre. Cada lista tiene su página para copiarla al chat o proyectarla:" },
          { type: "ul", items: [
            "[Preguntas A1](/material-ele/preguntas/a1): presente, gustos, rutina, familia.",
            "[Preguntas A2](/material-ele/preguntas/a2): pasados, ciudad, comida, planes.",
            "[Preguntas B1](/material-ele/preguntas/b1): consejos, experiencias, opiniones con «creo que».",
            "[Preguntas B2](/material-ele/preguntas/b2): hipótesis, valoraciones, desacuerdo cortés.",
            "[Preguntas C1](/material-ele/preguntas/c1): matices, ironía, posturas incómodas.",
            "[Preguntas C2](/material-ele/preguntas/c2): registro, variedades, lo que no se dice.",
          ] },
          { type: "p", text: "Regla para llevarlas: una pregunta, una repregunta, y después el alumno te la hace a ti. Si te la hace, la actividad funcionó." },
        ],
      },
      {
        id: "roleplays",
        title: `Roleplays con desenlace: ${roleplays} clases`,
        blocks: [
          { type: "p", text: "Un roleplay para adultos necesita un conflicto y un final abierto: reclamar un cobro, negociar un alquiler, convencer a un jefe, pedir un favor incómodo. Los [roleplays de SpanishCue](/material-ele/formatos/roleplays) traen el papel del alumno, el del profesor y las frases que cada uno puede usar, con el nivel marcado. Las funciones que más se practican con ellos tienen su propia página: [expresar quejas y reclamar](/material-ele/funciones/expresar-quejas-y-reclamar), [negociar y convencer](/material-ele/funciones/negociar-y-convencer), [invitar y hacer planes](/material-ele/funciones/invitar-y-hacer-planes) y [dar consejos](/material-ele/funciones/dar-consejos-y-recomendaciones)." },
        ],
      },
      {
        id: "juegos",
        title: `Juegos de conversación: ${conversationGames} clases para hablar sin darse cuenta`,
        blocks: [
          { type: "p", text: "Los juegos funcionan con adultos cuando el reto es intelectual, no infantil: detectar la mentira en una anécdota, decidir con un presupuesto que cambia, sobrevivir a una noche en una ciudad desconocida. En los [juegos de conversación](/material-ele/formatos/juegos-de-conversacion) la lengua es la herramienta para ganar, y por eso el alumno habla más de lo que hablaría en un ejercicio. Si lo que quieres es un juego corto para empezar, los [juegos para clase de español](/material-ele/juegos-para-clase-de-espanol) tienen varios de cinco minutos." },
        ],
      },
      {
        id: "mundos-3d",
        title: `Mundos 3D: ${worlds3d} situaciones donde la conversación es el juego`,
        blocks: [
          { type: "p", text: "Es el diferencial de SpanishCue y lo que más engancha a los adultos: el alumno camina por un lugar real (un aeropuerto con el vuelo cancelado, un hospital, un edificio de Buenos Aires en plena reunión de consorcio, una ciudad de noche) y cada persona con la que se cruza abre una conversación. El profesor elige el nivel dentro del mundo: la misma situación pide frases mínimas a un principiante y leer el subtexto a un C2. Cada mundo tiene también su modo de comprensión auditiva, con escuchas por zona." },
          { type: "ul", items: [
            "[Estados Unidos](/estados-unidos-a2-b1), en PRO: seis estados, cinco lugares cada uno y escuchas cortas.",
            "[Vuelo cancelado](/recursos/actividad-de-conversacion-a0-c2-vuelo-cancelado): un aeropuerto cerrado, decisiones con tiempo y dinero, quejas y negociación.",
            "[El consorcio](/recursos/actividad-de-conversacion-a0-c2-el-consorcio): la reunión de vecinos donde hay que convencer, ceder y votar.",
            "[Hospital San Casi Vivo](/recursos/actividad-de-conversacion-a0-c2-hospital-san-casi-vivo): pacientes, médicos y familiares con más de cien audios de voz.",
            "[Noche abierta](/recursos/actividad-de-conversacion-a0-c2-noche-abierta): una noche en la ciudad, con el centro gratis para probar.",
            "[Más allá: cielo e infierno](/recursos/actividad-de-conversacion-a0-c2-mas-alla-cielo-e-infierno): doce encuentros con preguntas que no tienen respuesta correcta.",
          ] },
          { type: "p", text: "Todos están en [mundos 3D de conversación](/material-ele/formatos/mundos-3d), con su nivel y su escucha. Se juegan por pantalla compartida: el alumno dice adónde ir y qué responder, el profesor mueve y corrige." },
        ],
      },
      {
        id: "temas",
        title: "Doce temas de conversación que funcionan con adultos (y la pregunta que los abre)",
        blocks: [
          { type: "p", text: "Los temas de manual (la familia, las vacaciones, el medio ambiente) no fallan por el tema sino por la pregunta. Estos doce, con su pregunta de apertura, producen conversación real en casi cualquier nivel; abajo de cada uno, la página de tema con las clases que lo trabajan:" },
          { type: "ol", items: [
            "**Dinero**: «¿En qué gastas más de lo que deberías?» → [compras y dinero](/material-ele/vocabulario/compras-y-dinero).",
            "**Vecinos**: «¿Qué haría falta para que te mudaras?» → [la casa](/material-ele/vocabulario/la-casa).",
            "**Trabajo**: «¿Qué parte de tu trabajo haría mejor una máquina?» → [trabajo y profesiones](/material-ele/vocabulario/trabajo-y-profesiones).",
            "**Comida**: «¿Qué plato no volverías a pedir nunca?» → [comida y restaurante](/material-ele/vocabulario/comida-y-restaurante).",
            "**Viajes**: «¿Cuál fue el peor hotel de tu vida?» → [viajes y transporte](/material-ele/vocabulario/viajes-y-transporte).",
            "**Tecnología**: «¿Qué aplicación borrarías hoy?» → [tecnología y medios](/material-ele/vocabulario/tecnologia-y-medios).",
            "**Salud**: «¿Cuándo fue la última vez que fuiste al médico sin querer ir?» → [el cuerpo y la salud](/material-ele/vocabulario/el-cuerpo-y-la-salud).",
            "**Emociones**: «¿Qué te pone de mal humor antes de las nueve?» → [emociones y sentimientos](/material-ele/vocabulario/emociones-y-sentimientos).",
            "**Tiempo libre**: «¿Qué hobby abandonaste y por qué?» → [ocio y tiempo libre](/material-ele/vocabulario/ocio-y-tiempo-libre).",
            "**Opinión**: «¿En qué tema cambiaste de opinión el último año?» → [expresar opinión](/material-ele/funciones/expresar-opinion).",
            "**Hipótesis**: «¿Qué harías con un mes libre y sin dinero?» → [expresar hipótesis y probabilidad](/material-ele/funciones/expresar-hipotesis-y-probabilidad).",
            "**Cultura**: «¿Qué costumbre de otro país adoptarías?» → [fiestas y tradiciones](/material-ele/cultura/fiestas-y-tradiciones).",
          ] },
          { type: "p", text: "Con un principiante, la misma pregunta se hace con dos opciones («¿té o café?») y se responde con una frase. Con un C2, se pide la razón, la excepción y la opinión contraria. El tema no cambia; cambia lo que se exige." },
        ],
      },
      {
        id: "clasicas",
        title: "Una clase entera de conversación con temas de la vida adulta",
        blocks: [
          { type: "p", text: "Cuando quieres una hora completa de conversación y no solo diez minutos, las clases de conversación por categorías mezclan muchos temas de la vida en la misma clase. El título es solo el gancho: el alumno elige una carta o tira un dado, sale un tema y hay cinco preguntas abiertas en su nivel, de principiante a C2. Las más nuevas:" },
          { type: "ul", items: [
            "[Nadie es perfecto](/nadie-es-perfecto): del barrio, las mañanas y los despistes a las críticas, el éxito o el ego.",
            "[Lo que nadie te enseña](/lo-que-nadie-te-ensena): del nombre propio y los mercados a los límites, la autoridad o la lealtad.",
            "[Cambiar de vida](/cambiar-de-vida): de las mudanzas y los abuelos a la confianza, la identidad o envejecer.",
            "[Si pudiera volver atrás](/si-pudiera-volver-atras): de la infancia y los talentos a la memoria, el riesgo o la gratitud.",
            "[Vivir en la ciudad](/vivir-en-la-ciudad): del barrio y las fiestas al dinero, la pareja o la nostalgia.",
          ] },
        ],
      },
      {
        id: "por-gramatica",
        title: "Actividades de conversación para practicar cada tema de gramática",
        blocks: [
          { type: "p", text: "Con adultos funciona mejor practicar la gramática hablando de su vida que completando huecos. Estas páginas tienen actividades de conversación de 6 a 10 minutos pensadas para un tema concreto, con preguntas, modelo de respuesta y la corrección que más vas a necesitar:" },
          { type: "ul", items: [
            "**Rutina y presente**: «Mi día de principio a fin» en [presente de indicativo](/material-ele/presente-de-indicativo) y las rutinas de [verbos reflexivos](/material-ele/verbos-reflexivos).",
            "**Gustos y opiniones**: [gustar](/material-ele/gustar), con reacciones de acuerdo y desacuerdo («a mí también», «a mí tampoco»).",
            "**Experiencias**: «¿Alguna vez has…?» en [pretérito perfecto](/material-ele/preterito-perfecto) y anécdotas con [indefinido e imperfecto](/material-ele/indefinido-e-imperfecto).",
            "**Planes y predicciones**: el alumno organiza su próximo año en [futuro](/material-ele/futuro).",
            "**Consejos e hipótesis**: «¿Qué harías si…?» en [condicional](/material-ele/condicional) y deseos y recomendaciones en [subjuntivo](/material-ele/subjuntivo).",
            "**Comparar y decidir**: «Tres ofertas, una decisión» en [comparativos y superlativos](/material-ele/comparativos-y-superlativos).",
            "**Quejarse y negociar**: «El hotel desastroso» en [negación](/material-ele/negacion) y «Quiero, puedo, prefiero» en [presente de indicativo](/material-ele/presente-de-indicativo).",
            "**Escuchar antes de hablar**: audios cortos con preguntas en [comprensión auditiva](/material-ele/comprension-auditiva), que sirven de arranque para la conversación.",
          ] },
        ],
      },
      {
        id: "llevarlas",
        title: "Cómo llevar una actividad de conversación sin que sea un interrogatorio",
        blocks: [
          { type: "ol", items: [
            "**Tú primero.** Responde tú la primera pregunta en dos frases. Das modelo, bajas la tensión y muestras el nivel esperado.",
            "**Repregunta antes de corregir.** «¿Y por qué?» produce más lengua que «se dice *fui*». La corrección va después, agrupada.",
            "**Anota, no interrumpas.** Tres errores recurrentes apuntados valen más que diez correcciones en vivo. Al final se repasan con el alumno.",
            "**Cierra con una decisión.** ¿Qué harías? ¿A quién le darías la razón? Una decisión obliga a usar lo que se practicó.",
            "**Reutiliza.** La misma actividad, un nivel más arriba, es otra clase. Los mundos 3D están diseñados para eso.",
          ] },
          { type: "p", text: `Las clases que lo trabajan de forma guiada están en [funciones comunicativas](/material-ele/funciones) y en [Material ELE por nivel](/material-ele#niveles); de las ${total} clases, ${free} son gratis para empezar hoy.` },
        ],
      },
    ],
    faq: [
      { question: "¿Qué actividades de conversación funcionan con adultos principiantes?", answer: "Preguntas cerradas sobre su vida con apoyo visual, roleplays de una situación cotidiana (pedir en un bar, presentarse) y un mundo 3D en nivel principiante, donde cada escena trae cuatro o seis palabras clave. La Clase inicial gratis termina con el alumno diciendo diez frases sobre sí mismo." },
      { question: "¿Cómo evito que el alumno conteste con monosílabos?", answer: "Pregunta por decisiones y razones, no por hechos: «¿qué harías?» y «¿por qué?» en vez de «¿te gusta?». Y responde tú primero: el modelo baja la tensión y marca la longitud esperada." },
      { question: "¿Sirven estas actividades para clases presenciales en grupo?", answer: "Sí. Las preguntas y los roleplays se reparten en parejas sin cambios; los mundos 3D se proyectan y el grupo decide adónde ir y qué responder." },
      { question: "¿Las actividades de conversación son gratis?", answer: `Las preguntas de conversación, las fichas y los ejercicios de Material ELE son gratis sin registro. De los mundos 3D, Noche abierta tiene el centro gratis; el resto está en la suscripción de ${usd(MONTHLY_CENTS, "es")} al mes, que incluye las ${total} clases.` },
      { question: "¿Cómo practico gramática con conversación en clases de adultos?", answer: "Elige una situación de su vida en la que necesite el tema: planes para el futuro, consejos para el condicional, anécdotas para el pasado. Las páginas de tema de Material ELE traen actividades así, con modelo y corrección." },
      { question: "¿Cuánto dura una actividad de conversación?", answer: "Una lista de preguntas, de cinco a diez minutos; un roleplay, de diez a quince; un mundo 3D, la clase entera de 45 minutos, con su escucha incluida." },
    ],
    related: ["preguntas-de-conversacion", "juegos-para-clase-de-espanol", "comprension-auditiva", "b1", "b2", "c1"],
  },
  {
    slug: "ejercicios-ele-con-soluciones",
    path: `${GUIAS_PATH}/ejercicios-ele-con-soluciones`,
    title: `Ejercicios ELE con soluciones: ${exercises} ejercicios gratis por nivel y tema`,
    description:
      "Ejercicios ELE con soluciones, gratis y sin registro: por nivel y por tema (ser y estar, pasados, subjuntivo, por y para…), con tres formas de corregirlos en clase.",
    h1: "Ejercicios ELE con soluciones: por nivel, por tema y listos para corregir en clase",
    kicker: "Guía para profesores de ELE",
    intro:
      "Un ejercicio sin solución es trabajo para el profesor; un ejercicio con solución es un material que se corrige solo, en clase o en casa. Esta guía reúne los ejercicios ELE con soluciones que puedes usar hoy, ordenados por nivel y por tema, y explica cómo corregirlos sin que la clase se convierta en una lectura de respuestas: qué hacer antes, qué hacer con el error y cómo pasar del ejercicio a una conversación.",
    keywords: ["ejercicios ELE con soluciones", "ejercicios de español con soluciones", "ejercicios ELE", "ejercicios de gramática española con respuestas", "ejercicios ser y estar con soluciones", "ejercicios subjuntivo con soluciones"],
    published: "2026-11-03",
    lessonIds: [239, 350, 389, 439, 48, 374],
    sections: [
      {
        id: "que-es",
        title: "Qué tiene que tener un ejercicio ELE con soluciones para servir en clase",
        blocks: [
          { type: "p", text: "No todos los ejercicios con respuestas valen lo mismo. Para que uno funcione en una clase real, en persona o por pantalla compartida, tiene que cumplir cuatro condiciones. **Una sola cosa por ejercicio**: ocho frases sobre ser y estar, no ocho frases que mezclan ser, estar, pasados y pronombres. **Frases con contexto**: «Mi profesora ___ argentina» se entiende sola; «___ alto» no. **Una solución visible a voluntad**: el alumno decide cuándo mirarla, el profesor decide si la proyecta. **Una consigna de una línea**: si la instrucción necesita un párrafo, el ejercicio está mal diseñado." },
          { type: "p", text: `Los ${exercises} ejercicios del [banco de actividades](/material-ele/actividades) de SpanishCue cumplen las cuatro: los de nivel tienen entre seis y diez frases y los de cada tema de gramática, veinte o más, ordenadas de más fácil a más difícil; una consigna, y el alumno escribe, pulsa «Comprobar respuestas» y ve la solución explicada. Son gratis y no piden registro. Abajo están ordenados por nivel y por tema, con lo que practica cada uno.` },
        ],
      },
      {
        id: "por-nivel",
        title: "Ejercicios con soluciones por nivel",
        blocks: [
          { type: "p", text: "Un ejercicio por nivel, pensado como prueba rápida de lo que el alumno debería dominar al terminar ese nivel. Sirven para la primera clase con un alumno nuevo (diez minutos y sabes dónde está) y para repasar antes de un examen." },
          { type: "ul", items: [
            "[Ejercicio A1: ser, estar o hay](/material-ele/ejercicio/a1). La confusión más frecuente del primer año, en frases de la vida diaria.",
            "[Ejercicio A2: indefinido o imperfecto](/material-ele/ejercicio/a2). Elegir el pasado correcto en un relato corto.",
            "[Ejercicio B1: infinitivo, indicativo o subjuntivo](/material-ele/ejercicio/b1). La decisión que separa un B1 de un A2.",
            "[Ejercicio B2: oraciones condicionales](/material-ele/ejercicio/b2). Reales, posibles e imposibles, con la concordancia de tiempos.",
          ] },
          { type: "p", text: "Para C1 y C2 no hay un ejercicio de huecos porque a ese nivel el error ya no es de forma sino de registro y de matiz; lo que corresponde ahí son las [preguntas de conversación C1](/material-ele/preguntas/c1) y [C2](/material-ele/preguntas/c2), que obligan a elegir cómo decir las cosas, no solo qué forma usar." },
        ],
      },
      {
        id: "por-tema",
        title: "Ejercicios con soluciones por tema",
        blocks: [
          { type: "p", text: "Cada tema de gramática de Material ELE tiene su ejercicio con soluciones, enlazado desde la guía del tema. Aquí están agrupados por el tipo de dificultad que trabajan." },
        ],
        subsections: [
          {
            title: "Las parejas que siempre se confunden",
            blocks: [
              { type: "ul", items: [
                "[Ser, estar o hay](/ser-o-estar) (A1–B1), con la [guía de ser y estar](/material-ele/ser-y-estar) para explicar antes de practicar.",
                "[Indefinido o imperfecto](/indefinido-o-imperfecto) (A2–B1): conjugar el verbo en el pasado que pide el relato. La [guía de los pasados](/material-ele/indefinido-e-imperfecto) tiene la explicación con ejemplos.",
                "[Por o para](/por-o-para) (A2–B1), veintidós frases con los usos que más errores producen; guía en [por y para](/material-ele/por-y-para).",
                "[Indicativo o subjuntivo](/material-ele/ejercicio/subjuntivo) (B1–C1): elegir el modo en frases con «creo que», «no creo que», «cuando», «aunque». Explicación en la [guía del subjuntivo](/material-ele/subjuntivo).",
              ] },
            ],
          },
          {
            title: "Verbos y tiempos",
            blocks: [
              { type: "ul", items: [
                "[Pretérito perfecto](/material-ele/ejercicio/preterito-perfecto) (A1–A2): el primer pasado que aprende un alumno, con «hoy», «esta semana», «ya» y «todavía no».",
                "[Futuro: ir a, presente o futuro simple](/material-ele/ejercicio/futuro) (A2–B1): la forma más natural para cada plan, no la más gramatical.",
                "[Condicional y oraciones con si](/material-ele/ejercicio/condicional) (B1–B2): condicional simple, compuesto o imperfecto de subjuntivo.",
                "[Imperativo afirmativo y negativo](/ejercicios-de-imperativo) (A2–B1), con la persona indicada en cada frase.",
                "[Verbos reflexivos](/material-ele/ejercicio/verbos-reflexivos) (A1–A2): el pronombre y la forma en presente.",
                "[Perífrasis verbales](/material-ele/ejercicio/perifrasis-verbales) (B1–B2): «acabar de», «seguir + gerundio», «volver a», «dejar de».",
                "[Verbos de cambio](/material-ele/ejercicio/verbos-de-cambio) (B1–B2): ponerse, volverse, hacerse, quedarse, convertirse en, llegar a ser.",
                "[Gustar, encantar, interesar, doler](/ejercicios-de-gustar) (A1–A2): pronombre más verbo concordado con lo que gusta.",
              ] },
            ],
          },
          {
            title: "Pronombres, conectores y textos",
            blocks: [
              { type: "ul", items: [
                "[Lo, la, le, se lo](/ejercicios-de-pronombres) (A1–B1): completar respuestas con el pronombre o los pronombres correctos.",
                "[Conectores](/material-ele/ejercicio/conectores) (A2–C1): porque, como, por eso, sin embargo, además, en el lugar que pide cada frase.",
                "[Estilo indirecto](/material-ele/ejercicio/estilo-indirecto) (B1–B2): transmitir un mensaje con el verbo introductor en pasado.",
                "[Acentuación](/material-ele/ejercicio/acentuacion) (A1–B2): escribir la palabra con tilde si la necesita.",
                "[Vocabulario por temas](/material-ele/ejercicio/vocabulario-por-temas) (A1–B1): la palabra del tema que falta en cada frase.",
                "[Comprensión auditiva](/material-ele/ejercicio/comprension-auditiva) (A1–C2): un mensaje de voz que lees dos veces y seis preguntas con solución; el único ejercicio de la lista que se corrige escuchando.",
              ] },
            ],
          },
          {
            title: "Artículos, sustantivos y la frase básica",
            blocks: [
              { type: "ul", items: [
                "[Presente de indicativo](/material-ele/ejercicio/presente-de-indicativo) (A1–A2): de los regulares a los irregulares en primera persona (salgo, conozco, traduzco).",
                "[Artículos](/material-ele/ejercicio/articulos) (A1–B1): el, un o ningún artículo (Ø), con profesiones, idiomas, horas y gustar.",
                "[Género y número](/material-ele/ejercicio/genero-y-numero) (A1–B1): el problema, la mano, el agua, los lápices y los adjetivos que no cambian.",
                "[Demostrativos y posesivos](/material-ele/ejercicio/demostrativos-y-posesivos) (A1–A2): este, ese, aquel, esto, y mío, tuyo, suyo detrás del verbo.",
                "[Interrogativos](/material-ele/ejercicio/interrogativos) (A1–B1): qué o cuál, preposición delante («¿de dónde?», «¿con quién?») y preguntas indirectas con tilde.",
                "[La negación](/material-ele/ejercicio/negacion) (A1–B1): doble negación, nunca delante del verbo, ninguno, tampoco y ni.",
                "[Cuantificadores](/material-ele/ejercicio/cuantificadores) (A1–B1): muy o mucho, bastante, demasiado, algo, alguien, ninguno.",
                "[Comparativos y superlativos](/material-ele/ejercicio/comparativos-y-superlativos) (A1–B1): más que, tan como, tanto como, mejor, peor, mayor, menor y «más de lo que».",
                "[Preposiciones](/material-ele/ejercicio/preposiciones) (A1–B1): a, de, en, con, por, para, desde y los verbos que las piden (pensar en, soñar con, tardar en).",
              ] },
            ],
          },
          {
            title: "Oraciones complejas",
            blocks: [
              { type: "ul", items: [
                "[Oraciones de relativo](/material-ele/ejercicio/oraciones-de-relativo) (A2–B2): que, donde, lo que, quien, el que, el cual y cuyo, con subjuntivo cuando el antecedente es desconocido.",
                "[Pretérito pluscuamperfecto](/material-ele/ejercicio/preterito-pluscuamperfecto) (B1–B2): lo que había pasado antes, con participios irregulares y el pluscuamperfecto de subjuntivo.",
                "[Se impersonal y pasiva](/material-ele/ejercicio/se-impersonal-y-pasiva) (A2–B2): se vende, se busca, fue construida, y el se accidental («se le cayó»).",
              ] },
            ],
          },
        ],
      },
      {
        id: "como-corregir",
        title: "Tres formas de corregir un ejercicio con soluciones en clase",
        blocks: [
          { type: "p", text: "La solución visible cambia quién corrige. Hay tres maneras de aprovecharlo, y conviene alternarlas." },
          { type: "ol", items: [
            "**Corrección a ciegas.** El alumno completa todas las frases sin abrir nada. Después abre las soluciones una por una y marca sus errores. Tú solo intervienes en los que marcó: ahí está la explicación que necesita, no en las frases que acertó.",
            "**Corrección en voz alta.** Proyectas el ejercicio en pantalla compartida, el alumno lee cada frase completa y justifica la forma en una palabra («es porque es nacionalidad»). Abres la solución después de la justificación, nunca antes. Sirve para B1 en adelante, donde explicar la regla es parte de la práctica.",
            "**Corrección invertida.** Abres primero todas las soluciones y el alumno tiene que explicar por qué cada una es correcta, o inventar una frase nueva con la misma forma. Es la versión para repasar un tema que ya conoce: no busca el acierto sino la regla.",
          ] },
          { type: "p", text: "En las tres, el error es el material. Un ejercicio de ocho frases en el que el alumno falla dos te da los dos puntos exactos para la siguiente explicación; uno en el que acierta todo te dice que el tema está cerrado y puedes pasar a la producción." },
        ],
      },
      {
        id: "de-ejercicio-a-clase",
        title: "Del ejercicio a la clase completa",
        blocks: [
          { type: "p", text: "Un ejercicio dura diez minutos; una clase, cuarenta y cinco. El error habitual es encadenar cuatro ejercicios y llamarlo clase. Lo que funciona es la secuencia **entender, practicar, usar**: una explicación corta con ejemplos, el ejercicio con soluciones y una tarea de producción en la que el alumno use la forma para decir algo suyo." },
          { type: "p", text: "Las clases de gramática de SpanishCue ya vienen con esa secuencia montada en siete pasos (entender, explorar, practicar, escuchar, conversar, escribir, cerrar), con el modo profesor que oculta las respuestas en la pantalla del alumno. La [clase inicial](/gramatica/clase-inicial) y la de [indefinido e imperfecto](/gramatica/indefinido-e-imperfecto) son gratis y muestran el formato; las de [A1](/material-ele/a1), [A2](/material-ele/a2), [B1](/material-ele/b1), [B2](/material-ele/b2), [C1](/material-ele/c1) y [C2](/material-ele/c2) tienen vista previa para probar antes de pagar." },
          { type: "p", text: "Si prefieres montar la clase tú, la guía [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido) explica cómo elegir el ejercicio, la explicación y la producción para cada nivel, y [fichas ELE para imprimir y proyectar](/material-ele/guia/fichas-ele-para-imprimir-y-proyectar) cubre la versión en papel." },
        ],
      },
      {
        id: "errores",
        title: "Cinco errores al usar ejercicios con soluciones",
        blocks: [
          { type: "ul", items: [
            "**Darlos como deberes sin volver sobre ellos.** Si el alumno corrige solo en casa y nadie mira qué falló, el ejercicio no enseñó nada. Pide que te mande las dos frases que falló, no las ocho.",
            "**Mezclar temas para «hacerlo más difícil».** Un ejercicio difícil no es uno que mezcla; es uno con frases más largas o más ambiguas sobre el mismo punto.",
            "**Corregir el acierto.** Explicar por qué una frase correcta es correcta aburre al que ya lo sabía. Explica solo el error.",
            "**Usar el ejercicio como examen.** Con la solución a un clic, no mide nada. Mide la corrección en voz alta, donde el alumno justifica.",
            "**Saltar la producción.** Ocho huecos bien rellenados no demuestran que el alumno pueda usar la forma hablando. Cierra siempre con dos minutos de conversación sobre el tema; las [preguntas de conversación por nivel](/material-ele/preguntas-de-conversacion) sirven para eso.",
          ] },
        ],
      },
      {
        id: "imprimir",
        title: "Imprimir, proyectar o compartir",
        blocks: [
          { type: "p", text: "Cada ejercicio tiene su propia página, con el botón «Descargar ficha en PDF» para imprimirlo o mandarlo por el chat de la clase. Proyectado en pantalla compartida, las soluciones se abren frase por frase, así que no hace falta una versión «para el profesor» y otra «para el alumno»: es la misma página. El [índice completo de Material ELE](/material-ele/indice) lista los ejercicios junto con las fichas y las preguntas, y el [banco de actividades](/material-ele/actividades) los agrupa por nivel." },
        ],
      },
    ],
    faq: [
      { question: "¿Los ejercicios ELE con soluciones son gratis?", answer: `Sí. Los ${exercises} ejercicios del banco de actividades se abren sin registro, se pueden imprimir en PDF y cada frase muestra su solución. Las clases completas de gramática a las que enlazan son de pago, salvo la clase inicial y la de indefinido e imperfecto.` },
      { question: "¿Para qué niveles hay ejercicios?", answer: "De A1 a B2 por nivel y de A1 a C1 por tema (conectores, subjuntivo). Para C1 y C2 el material recomendado son las preguntas de conversación y las clases de esos niveles, porque el error ya no es de forma." },
      { question: "¿Cómo se ven las soluciones?", answer: "Cada frase del ejercicio se abre al tocarla o al hacer clic y muestra la respuesta. El alumno puede corregirse solo y el profesor puede abrirlas una por una en pantalla compartida." },
      { question: "¿Puedo usar los ejercicios en una clase online?", answer: "Sí. Están pensados para pantalla compartida: una página, una consigna de una línea y soluciones que se abren a voluntad. También se pueden mandar como PDF por el chat de la clase." },
    ],
    related: ["ser-y-estar", "indefinido-e-imperfecto", "subjuntivo", "por-y-para", "a1", "b1"],
  },
  {
    slug: "como-dar-clases-de-espanol-online",
    path: `${GUIAS_PATH}/como-dar-clases-de-espanol-online`,
    title: "Cómo dar clases de español online: guía práctica para profesores de ELE",
    description:
      "Cómo dar clases de español online que funcionen: la pantalla, el ritmo de 45 minutos, qué compartir en cada nivel y cómo hacer hablar al alumno desde el primer día.",
    h1: "Cómo dar clases de español online: pantalla, ritmo y materiales que funcionan",
    kicker: "Guía para profesores de ELE",
    intro:
      "¿Hablas tú más que tu alumno en la clase online? Dar clases de español online no es dar la misma clase de siempre delante de una cámara. Cambia lo que el alumno ve, cambia el ritmo y cambia lo que cuenta como material. Esta guía reúne lo que funciona en clases particulares y grupos pequeños por videollamada: cómo preparar la pantalla, cómo repartir los 45 minutos, qué compartir en cada nivel y cómo conseguir que el alumno hable más que tú.",
    keywords: ["cómo dar clases de español online", "clases de español online", "enseñar español online", "profesor de español online", "dar clases de ELE online", "material para clases de español online"],
    published: "2026-11-03",
    lessonIds: [239, 332, 358, 390, 36, 28],
    sections: [
      {
        id: "que-cambia",
        title: "Qué cambia cuando la clase de español es online",
        blocks: [
          { type: "p", text: "En una clase presencial el alumno mira al profesor, a la pizarra, al libro y a sus compañeros. En una clase online mira **una sola ventana**. Todo lo que no está en esa ventana no existe: la ficha que tienes en el escritorio, el gesto que haces fuera de cámara, el ejemplo que escribiste en un papel. Por eso la primera regla de una clase online es que el material tiene que estar pensado para la pantalla compartida, no adaptado a ella." },
          { type: "p", text: "La segunda diferencia es la atención. Delante de una pantalla el alumno tiene el correo, el móvil y otra pestaña a un clic. Una explicación de diez minutos sin interacción pierde a cualquiera, en cualquier nivel. Lo que funciona son bloques cortos, de cinco a ocho minutos, que terminan siempre con el alumno haciendo algo: contestar, elegir, leer en voz alta, contar." },
          { type: "p", text: "La tercera es a favor: la clase online permite cosas que en el aula son difíciles. El alumno puede escuchar un audio con buenos auriculares, ver una imagen a pantalla completa, moverse por un escenario o corregirse solo abriendo una solución. Una buena clase online aprovecha eso en lugar de imitar la pizarra." },
        ],
      },
      {
        id: "preparar-pantalla",
        title: "Cómo preparar la pantalla antes de empezar",
        blocks: [
          { type: "p", text: "Cinco minutos de preparación técnica ahorran diez de clase perdida. Antes de cada sesión:" },
          { type: "ol", items: [
            "**Abre todo lo que vas a compartir en pestañas de un mismo navegador**, en el orden de la clase. Cambiar de programa en mitad de la clase es donde se pierde el ritmo.",
            "**Comparte la pestaña, no la pantalla entera.** El alumno no necesita ver tus notificaciones ni tu escritorio, y el audio de la pestaña llega mejor.",
            "**Comprueba el audio compartido** si la clase tiene escucha. Muchas plataformas de videollamada necesitan que actives «compartir sonido» al compartir la pestaña.",
            "**Ten las respuestas fuera de la vista del alumno.** Si el material muestra las soluciones en la misma página, necesitas un modo que las oculte; si no, el ejercicio se corrige solo antes de empezar.",
            "**Prepara un plan B sin pantalla compartida**: tres preguntas de conversación por si falla la conexión. Las [preguntas de conversación por nivel](/material-ele/preguntas-de-conversacion) sirven para eso.",
          ] },
          { type: "p", text: "Las clases de SpanishCue están pensadas para este punto: cada una se abre en una pestaña, ocupa la pantalla compartida y tiene un **modo profesor** que oculta las respuestas en la pantalla del alumno. Puedes probar el formato completo con la [Clase inicial](/gramatica/clase-inicial), que es gratis." },
        ],
      },
      {
        id: "estructura-45",
        title: "La estructura de una clase online de 45 minutos",
        blocks: [
          { type: "p", text: "Una clase online de 45 minutos funciona mejor con una secuencia fija que el alumno reconoce. La que usan las clases de gramática de SpanishCue tiene siete pasos, y sirve también si montas la clase con tu propio material:" },
          { type: "ol", items: [
            "**Entrada (3 minutos).** Una pregunta personal que conecta con el tema: «¿Qué hiciste el sábado?» antes de los pasados, «¿Qué te gusta hacer los domingos?» antes de gustar.",
            "**Entender (7 minutos).** La regla con ejemplos en pantalla. Corta: tres ejemplos claros valen más que una tabla completa.",
            "**Explorar (5 minutos).** El alumno descubre la forma en un texto o en un diálogo antes de practicarla.",
            "**Practicar (10 minutos).** Ejercicios con solución, que el alumno contesta en voz alta. Los [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) explican tres formas de corregirlos.",
            "**Escuchar (5 minutos).** Un audio corto con la forma en uso. La [comprensión auditiva](/material-ele/comprension-auditiva) es donde más gana la clase online frente a la presencial.",
            "**Conversar (10 minutos).** Preguntas abiertas que obligan a usar lo aprendido para decir algo propio.",
            "**Cerrar (5 minutos).** Tres frases que el alumno escribe en el chat. Te las quedas: son el punto de partida de la próxima clase.",
          ] },
          { type: "p", text: "Si quieres montar esta secuencia con tus propios materiales, la guía [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido) explica cómo elegir cada pieza. Si prefieres no montarla, las [clases de gramática en vivo](/material-ele/formatos/clases-de-gramatica-en-vivo) ya la traen hecha, con la clase inicial y la de indefinido e imperfecto gratis." },
        ],
      },
      {
        id: "por-nivel",
        title: "Qué compartir en pantalla en cada nivel",
        blocks: [
          { type: "p", text: "La pantalla compartida no es igual de útil en todos los niveles. Lo que necesita el alumno cambia mucho de A1 a C2." },
        ],
        subsections: [
          {
            title: "A1 y A2: imagen, palabra y frase mínima",
            blocks: [
              { type: "p", text: "En los primeros niveles la pantalla hace el trabajo que en el aula hacen los gestos y los objetos. Funciona el vocabulario con imagen, el apoyo bilingüe cuando hace falta y frases cortas que el alumno pueda repetir y cambiar. Una clase de [gustar y encantar](/gramatica/gustar-y-encantar) o de [imperativo](/material-ele/imperativo) se entiende mejor con una imagen por ejemplo que con una tabla de conjugación. Material de los dos niveles en [Material ELE A1](/material-ele/a1) y [A2](/material-ele/a2)." },
            ],
          },
          {
            title: "B1 y B2: texto, contraste y opinión",
            blocks: [
              { type: "p", text: "A partir de B1 la pantalla sirve para mostrar contraste: dos frases casi iguales con un modo distinto, un mensaje con dos interpretaciones, un texto corto con los conectores marcados. Es el nivel del [subjuntivo](/material-ele/subjuntivo), de las [recomendaciones con «que»](/gramatica/recomendaciones-sugerir-que-aconsejar-que) y de la opinión argumentada. Comparte poco texto y deja que el alumno lo comente: a este nivel la producción es la clase. Más en [Material ELE B1](/material-ele/b1) y [B2](/material-ele/b2)." },
            ],
          },
          {
            title: "C1 y C2: registro, matiz y situación",
            blocks: [
              { type: "p", text: "En los niveles altos la pantalla compartida casi desaparece: lo que importa es la conversación. Comparte una situación, un fragmento o un dilema, y el resto es hablar. El error ya no es de forma sino de registro, así que la corrección se hace sobre cómo dijo el alumno algo, no sobre qué dijo. Ideas para esos niveles en [Material ELE C1](/material-ele/c1) y [C2](/material-ele/c2)." },
            ],
          },
        ],
      },
      {
        id: "hacer-hablar",
        title: "Cómo conseguir que el alumno hable más que tú",
        blocks: [
          { type: "p", text: "El problema más común de las clases online es que el profesor habla demasiado. La cámara invita a explicar, y el alumno, que no quiere interrumpir con el micrófono, escucha. Algunas reglas que lo corrigen:" },
          { type: "ul", items: [
            "**Pregunta en segunda persona desde el minuto uno.** No «el pretérito indefinido se usa para…», sino «¿qué hiciste ayer?».",
            "**Cuenta los minutos que hablas.** Si en un bloque de diez minutos hablaste más de cuatro, el bloque era una explicación, no una práctica.",
            "**Usa el silencio.** En videollamada parece más largo de lo que es. Espera cinco segundos antes de reformular una pregunta.",
            "**Da una tarea con un motivo para hablar.** Un [juego de conversación](/material-ele/formatos/juegos-de-conversacion) o un [roleplay](/material-ele/formatos/roleplays) da al alumno algo que conseguir, no solo algo que contestar.",
            "**Corrige después, no durante.** Anota los errores en el chat y repásalos al final del bloque; interrumpir cada frase en una videollamada corta la conversación.",
          ] },
          { type: "p", text: "La guía [actividades de conversación en español para adultos](/material-ele/guia/actividades-de-conversacion-en-espanol-para-adultos) tiene actividades concretas por nivel, y los [juegos para la clase de español](/material-ele/juegos-para-clase-de-espanol) funcionan igual de bien por pantalla compartida." },
        ],
      },
      {
        id: "mundos-3d",
        title: "Lo que solo se puede hacer online: escenarios para recorrer",
        blocks: [
          { type: "p", text: "Una ventaja de la clase online que casi nadie aprovecha es que el alumno puede **recorrer un lugar**. En lugar de describir un aeropuerto con una ficha, el alumno camina por uno, encuentra a una persona con un problema y tiene que resolverlo hablando. Es la diferencia entre practicar el vocabulario del viaje y vivir un vuelo cancelado." },
          { type: "p", text: "SpanishCue tiene varios [mundos 3D](/material-ele/formatos/mundos-3d) pensados para eso: el alumno se mueve por la escena y cada punto de conversación abre preguntas para su nivel. Puedes probar la [demo gratis de Noche abierta](/demo/noche-abierta), una ciudad de noche con locales para conversar, o ver la vista previa de [Estados Unidos](/estados-unidos-a2-b1). Para escuchar, [Latinoamérica al Oído](/latinoamerica-al-oido) es gratis y trabaja acentos de distintos países." },
        ],
      },
      {
        id: "primera-clase",
        title: "La primera clase online con un alumno nuevo",
        blocks: [
          { type: "p", text: "La primera clase decide si el alumno vuelve. En una clase online, además, es cuando el alumno descubre si la tecnología le va a complicar la vida. Tres objetivos para esa clase: que hable en español en los primeros cinco minutos, que tú sepas su nivel real al final y que se lleve algo que pueda usar." },
          { type: "p", text: "Para lo primero, empieza con preguntas personales en el nivel más bajo posible y sube hasta que el alumno se trabe. Para lo segundo, usa un ejercicio corto con solución: diez minutos de [ejercicio por nivel](/material-ele/ejercicio/a1) dicen más que una prueba larga. Para lo tercero, cierra con tres frases escritas en el chat. La guía de la [primera clase de español](/material-ele/primera-clase-de-espanol) tiene la secuencia completa." },
        ],
      },
      {
        id: "errores",
        title: "Cinco errores frecuentes al dar clases de español online",
        blocks: [
          { type: "ul", items: [
            "**Compartir un PDF y leerlo.** Un documento pensado para imprimir es pequeño, denso y obliga a hacer zoom. Si usas fichas, que sean las que están pensadas para proyectar; las [fichas ELE para imprimir y proyectar](/material-ele/guia/fichas-ele-para-imprimir-y-proyectar) explican la diferencia.",
            "**Cambiar de herramienta cada diez minutos.** Una pizarra digital, un documento, un vídeo y un juego en cuatro programas distintos es una clase de informática.",
            "**Mostrar las respuestas sin querer.** Si el alumno ve la solución antes de contestar, el ejercicio no sirvió.",
            "**No dejar nada escrito.** Sin pizarra física, el alumno olvida lo que no está en el chat o en su cuaderno. Termina siempre con algo escrito.",
            "**Preparar cada clase desde cero.** Es el error que más horas cuesta. Un banco de clases y actividades por nivel, como el [banco de actividades de Material ELE](/material-ele/actividades), te deja preparar en diez minutos.",
          ] },
        ],
      },
    ],
    faq: [
      { question: "¿Qué necesito para dar clases de español online?", answer: "Una plataforma de videollamada que permita compartir una pestaña con sonido, un navegador con el material abierto en el orden de la clase y un material pensado para la pantalla compartida, con las respuestas ocultas para el alumno." },
      { question: "¿Cuánto debe durar una clase de español online?", answer: "Lo habitual son 45 o 60 minutos. Con 45 minutos y una secuencia fija (entrada, explicación, práctica, escucha, conversación y cierre) el alumno no pierde la atención y hay tiempo para que hable." },
      { question: "¿Qué material uso para clases de español online?", answer: "Material pensado para pantalla compartida: clases que ocupan la pantalla y avanzan contigo, ejercicios con soluciones que se abren a voluntad y preguntas de conversación por nivel. En Material ELE los ejercicios y las preguntas son gratis y sin registro, y la Clase inicial y la de indefinido e imperfecto se abren gratis con una cuenta gratuita." },
      { question: "¿Cómo hago que el alumno hable más en una clase online?", answer: "Pregunta en segunda persona desde el primer minuto, da tareas con un motivo para hablar (juegos, roleplays, escenarios), espera antes de reformular y corrige al final del bloque, no en mitad de cada frase." },
    ],
    related: ["primera-clase-de-espanol", "preguntas-de-conversacion", "juegos-para-clase-de-espanol", "comprension-auditiva", "a1", "b1"],
  },
  {
    slug: "recursos-ele-gratis",
    path: `${GUIAS_PATH}/recursos-ele-gratis`,
    title: "Recursos ELE gratis: clases, fichas, ejercicios y audios por nivel",
    description:
      "Recursos ELE gratis, ordenados por tipo y por nivel: fichas, ejercicios con soluciones, preguntas y audios sin registro, y clases completas con cuenta gratuita.",
    h1: "Recursos ELE gratis: qué hay, dónde está y cómo usarlo en clase",
    kicker: "Guía para profesores de ELE",
    intro:
      "Buscar recursos ELE gratis suele terminar en veinte pestañas abiertas y ninguna clase lista. Esta guía es un mapa: qué recursos gratuitos hay en Material ELE de SpanishCue, dónde está cada uno, para qué nivel sirve y cómo combinarlos para tener una clase completa sin pagar nada. Las fichas, los ejercicios, las preguntas y los audios se abren sin registro; las clases interactivas gratis piden una cuenta gratuita, sin tarjeta.",
    keywords: ["recursos ELE gratis", "material ELE gratis", "recursos para profesores de español gratis", "fichas ELE gratis", "clases de español gratis para profesores", "recursos de español para extranjeros"],
    published: "2026-11-04",
    lessonIds: [239, 332, 374, 390, 461, 28],
    sections: [
      {
        id: "mapa",
        title: "El mapa: seis tipos de recursos ELE gratis",
        blocks: [
          { type: "p", text: "Un profesor de ELE necesita, casi siempre, las mismas seis cosas: una **clase completa** para cuando no hay tiempo de preparar, **fichas** para una actividad suelta, **ejercicios con soluciones** para practicar una forma, **preguntas de conversación** para hacer hablar, **audios** para entrenar el oído y **guías** para pensar la clase. Material ELE tiene las seis gratis, organizadas por nivel y por tema." },
          { type: "ol", items: [
            `**Clases completas gratis**: ${free} clases interactivas, la Clase inicial, Indefinido e imperfecto y Latinoamérica al Oído.`,
            `**Fichas de actividades**: ${activities} fichas con consigna, pasos y respuesta modelo, en el [banco de actividades](/material-ele/actividades).`,
            `**Ejercicios con soluciones**: ${exercises} ejercicios por nivel y por tema, cada frase con su solución.`,
            `**Preguntas de conversación**: ${questions} preguntas ordenadas de A1 a C2.`,
            "**Audios y comprensión auditiva**: mensajes de voz con preguntas y una clase de escucha gratis.",
            "**Guías largas**: cómo preparar, dar y corregir una clase, con ejemplos por nivel.",
          ] },
          { type: "p", text: "Si quieres verlo todo en una sola lista, el [índice de Material ELE](/material-ele/indice) enumera cada página; si prefieres navegar por categoría, empieza por [gramática](/material-ele/gramatica), [vocabulario](/material-ele/vocabulario), [funciones](/material-ele/funciones), [cultura](/material-ele/cultura) o [formatos](/material-ele/formatos)." },
        ],
      },
      {
        id: "clases-gratis",
        title: "Clases completas, nivel por nivel",
        blocks: [
          { type: "p", text: "Una clase completa es el recurso que más tiempo ahorra: trae explicación, práctica, audio, conversación y escritura en una secuencia de unos 45 minutos, con un modo profesor que oculta las respuestas en la pantalla del alumno. Se abren gratis la Clase inicial y la de indefinido e imperfecto; estas son las de gramática por nivel, en PRO y con vista previa sin registro:" },
        ],
        subsections: [
          {
            title: "A1 y A2",
            blocks: [
              { type: "ul", items: [
                "A1: la [Clase inicial](/gramatica/clase-inicial) para la primera hora, [sustantivos](/la-fabrica-de-los-nombres), [adjetivos y concordancia](/el-atelier-de-la-concordancia) y [gustar y encantar](/gramatica/gustar-y-encantar).",
                "A2: [indefinido e imperfecto](/gramatica/indefinido-e-imperfecto), el imperativo afirmativo y [por y para](/gramatica/por-y-para-motivo-y-destino).",
              ] },
            ],
          },
          {
            title: "B1 y B2",
            blocks: [
              { type: "ul", items: [
                "B1: [deseos con «querer que» y «ojalá»](/gramatica/deseos-querer-que-esperar-que-ojala), [recomendaciones](/gramatica/recomendaciones-sugerir-que-aconsejar-que) y [condiciones reales con si](/gramatica/condiciones-reales-si-presente-y-futuro).",
                "B2: [como si](/gramatica/como-si-imperfecto-pluscuamperfecto-subjuntivo), [temporales con subjuntivo](/gramatica/temporales-con-subjuntivo-para-futuro-incierto) y [futuro y condicional de probabilidad](/gramatica/futuro-y-condicional-de-probabilidad).",
              ] },
            ],
          },
          {
            title: "C1 y C2",
            blocks: [
              { type: "ul", items: [
                "C1: [alternancia de indicativo y subjuntivo](/gramatica/alternancia-de-indicativo-y-subjuntivo-segun), [queísmo y dequeísmo](/gramatica/queismo-y-dequeismo-regimen-y-norma) y [pronombres átonos](/gramatica/pronombres-atonos-leismo-laismo-loismo-y).",
                "C2: [selección fina de indicativo y subjuntivo](/gramatica/seleccion-fina-de-indicativo-y-subjuntivo), una clase de registro y tratamiento, e [ironía, litotes y negación pragmática](/gramatica/ironia-litotes-y-negacion-pragmatica).",
              ] },
              { type: "p", text: "Todas siguen el mismo formato de siete pasos, descrito en [clases de gramática en vivo](/material-ele/formatos/clases-de-gramatica-en-vivo). Probar una del nivel de tu alumno es la forma más rápida de saber si el formato te sirve." },
            ],
          },
        ],
      },
      {
        id: "fichas-ejercicios",
        title: "Fichas y ejercicios gratis para una actividad suelta",
        blocks: [
          { type: "p", text: "Cuando ya tienes la clase y te falta una pieza, lo que necesitas es una ficha o un ejercicio. El [banco de actividades](/material-ele/actividades) tiene las dos cosas separadas por nivel." },
          { type: "ul", items: [
            "**Fichas de actividades**: cada una con objetivo, consigna, pasos y respuesta modelo. Se imprimen con el botón de PDF o se proyectan en pantalla compartida. La guía [fichas ELE para imprimir y proyectar](/material-ele/guia/fichas-ele-para-imprimir-y-proyectar) explica cuándo conviene cada formato.",
            "**Ejercicios con soluciones**: entre seis y diez frases sobre un solo punto, con la solución oculta hasta que el alumno la abre. Hay uno por nivel, como el de [ser, estar o hay en A1](/material-ele/ejercicio/a1), y uno por tema, como [ser y estar](/ser-o-estar). La guía [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) los lista todos con tres formas de corregirlos.",
          ] },
          { type: "p", text: "Cada tema de gramática tiene además su propia página con explicación, actividades y la clase recomendada: por ejemplo [ser y estar](/material-ele/ser-y-estar), [subjuntivo](/material-ele/subjuntivo) o [por y para](/material-ele/por-y-para)." },
        ],
      },
      {
        id: "conversacion",
        title: "Recursos gratis para hacer hablar al alumno",
        blocks: [
          { type: "p", text: "La conversación es la parte de la clase que más improvisamos y la que más se nota cuando falla. Tres recursos gratuitos para que no dependa de la inspiración del día:" },
          { type: "ol", items: [
            "**Preguntas de conversación por nivel.** Preguntas personales y de actualidad, de [A1](/material-ele/preguntas/a1) a [C2](/material-ele/preguntas/c2), que obligan a usar la gramática del nivel. Todas juntas en [preguntas de conversación](/material-ele/preguntas-de-conversacion).",
            "**Juegos de conversación.** Dinámicas con un motivo para hablar, explicadas en [juegos para la clase de español](/material-ele/juegos-para-clase-de-espanol) y en la guía [actividades de conversación para adultos](/material-ele/guia/actividades-de-conversacion-en-espanol-para-adultos).",
            "**Escenarios para recorrer.** La [demo gratis de Noche abierta](/demo/noche-abierta) es una ciudad 3D donde el alumno camina hasta cada local y conversa según su nivel; la de [Estados Unidos](/estados-unidos-a2-b1) está en PRO.",
          ] },
        ],
      },
      {
        id: "audio",
        title: "Audios y comprensión auditiva gratis",
        blocks: [
          { type: "p", text: "El audio es el recurso más difícil de encontrar gratis con calidad y con preguntas preparadas. En Material ELE hay dos entradas:" },
          { type: "ul", items: [
            "**Clase de escucha gratis**: [Latinoamérica al Oído](/latinoamerica-al-oido), una clase de escucha gratis con acentos de distintos países, pensada para A2.",
            "**Ejercicio de comprensión auditiva**: el [ejercicio de escucha](/material-ele/ejercicio/comprension-auditiva) es un mensaje de voz con seis preguntas y sus soluciones, más la página del tema [comprensión auditiva](/material-ele/comprension-auditiva) con actividades por nivel.",
          ] },
          { type: "p", text: "Las clases de gramática de PRO también traen su propio audio en el paso «Escuchar», así que cada una sirve como recurso de escucha para su tema." },
        ],
      },
      {
        id: "combinar",
        title: "Cómo armar una clase completa solo con recursos gratis",
        blocks: [
          { type: "p", text: "Con lo anterior se puede dar una clase de 45 minutos sin pagar nada. Un ejemplo para B1, sobre recomendaciones:" },
          { type: "ol", items: [
            "**Entrada (5 minutos):** dos [preguntas de conversación B1](/material-ele/preguntas/b1) sobre un problema real del alumno.",
            "**Clase (30 minutos):** la clase de [recomendaciones](/gramatica/recomendaciones-sugerir-que-aconsejar-que), en pantalla compartida y con el modo profesor.",
            "**Práctica extra (5 minutos):** el [ejercicio de subjuntivo](/material-ele/ejercicio/subjuntivo) con corrección en voz alta.",
            "**Cierre (5 minutos):** el alumno escribe en el chat tres consejos para un amigo que se muda a otro país.",
          ] },
          { type: "p", text: "La misma estructura funciona en cualquier nivel cambiando la clase y las preguntas. Si quieres el paso a paso para prepararla en poco tiempo, está en [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido); si la clase es por videollamada, en [cómo dar clases de español online](/material-ele/guia/como-dar-clases-de-espanol-online)." },
        ],
      },
      {
        id: "gratis-y-pro",
        title: "Qué es gratis y qué no",
        blocks: [
          { type: "p", text: "Para que no haya sorpresas: son gratis y sin registro todas las fichas, todos los ejercicios, todas las preguntas y las guías. También son gratis, con una cuenta gratuita que no pide tarjeta, la Clase inicial, Indefinido e imperfecto, Latinoamérica al Oído y la demo de Noche abierta. El resto de las clases interactivas, incluidos la mayoría de los mundos 3D y el resto de la gramática, son de la suscripción de SpanishCue, cuyos detalles están en [precios](/pricing)." },
          { type: "p", text: "Si estás comparando sitios de material ELE, la guía [materiales para enseñar español](/material-ele/guia/materiales-para-ensenar-espanol) repasa los principales y qué ofrece gratis cada uno." },
        ],
      },
    ],
    faq: [
      { question: "¿Dónde encuentro recursos ELE gratis?", answer: `En Material ELE de SpanishCue hay ${activities} fichas, ${exercises} ejercicios con soluciones, ${questions} preguntas de conversación y guías, todo sin registro y ordenado por nivel y tema, y ${free} clases interactivas gratis con una cuenta gratuita.` },
      { question: "¿Hay clases de español completas gratis para profesores?", answer: "Sí. La Clase inicial, Indefinido e imperfecto y Latinoamérica al Oído se abren gratis, con un modo profesor que oculta las respuestas. El resto de las clases está en PRO y cada una tiene vista previa." },
      { question: "¿Los recursos gratis se pueden imprimir?", answer: "Las fichas y los ejercicios tienen un botón para descargarlos en PDF. Las clases interactivas están pensadas para proyectar o compartir en pantalla." },
      { question: "¿Necesito registrarme para usar los recursos?", answer: "Para las fichas, los ejercicios, las preguntas y las guías, no: se abren sin cuenta. Las clases interactivas gratis piden una cuenta gratuita, sin tarjeta, que también guarda el progreso de tus alumnos." },
    ],
    related: ["preguntas-de-conversacion", "ser-y-estar", "subjuntivo", "comprension-auditiva", "a1", "b1"],
  },
  {
    slug: "como-ensenar-el-subjuntivo",
    path: `${GUIAS_PATH}/como-ensenar-el-subjuntivo`,
    title: "Cómo enseñar el subjuntivo en ELE: secuencia de B1 a C2 con clases",
    description:
      "Cómo enseñar el subjuntivo en clase de ELE paso a paso: qué va primero, cómo explicarlo sin listas eternas, errores típicos y clases y fichas gratis por nivel.",
    h1: "Cómo enseñar el subjuntivo en ELE: una secuencia que funciona de B1 a C2",
    kicker: "Guía para profesores de ELE",
    intro:
      "El subjuntivo es el tema que más miedo da a los alumnos y el que más tiempo nos hace dudar a los profesores: ¿por dónde empiezo?, ¿le doy la lista de verbos?, ¿cuándo paso al imperfecto? Esta guía propone una secuencia concreta, nivel por nivel, con una forma de explicarlo que no depende de memorizar listas, los errores que vas a ver en cada etapa y las clases, fichas y ejercicios de Material ELE que puedes usar en cada paso, muchos de ellos gratis y sin registro.",
    keywords: ["cómo enseñar el subjuntivo", "enseñar subjuntivo ELE", "subjuntivo para extranjeros", "actividades de subjuntivo", "subjuntivo B1", "presente de subjuntivo ejercicios", "secuencia didáctica subjuntivo"],
    published: "2026-11-05",
    lessonIds: [389, 390, 148, 393, 439, 468],
    sections: [
      {
        id: "idea",
        title: "La idea que ordena todo: el subjuntivo no informa, reacciona",
        blocks: [
          { type: "p", text: "Antes de cualquier tabla, el alumno necesita una idea que pueda aplicar en el momento de hablar. La más útil en clase es esta: **con el indicativo informo de algo; con el subjuntivo no lo presento como información, sino que reacciono ante ello, lo deseo, lo valoro, lo pido o lo pongo en duda**. «Sé que viene» informa; «quiero que venga», «me alegra que venga» o «no creo que venga» no informan de su llegada, la desean, la valoran o la niegan." },
          { type: "p", text: "Esta idea no explica cada caso del sistema, pero explica los suficientes para que el alumno deje de verlo como una lista arbitraria. Cuando aparezca un caso que no encaja, como las temporales de futuro, se presenta como un uso con su propia lógica: lo que todavía no ha pasado no se puede afirmar como hecho." },
          { type: "p", text: "Si quieres una explicación del tema lista para proyectar, la página de [subjuntivo](/material-ele/subjuntivo) de Material ELE resume los usos con ejemplos por nivel, y la guía [materiales para enseñar español](/material-ele/guia/materiales-para-ensenar-espanol) sitúa el tema dentro del resto del programa." },
        ],
      },
      {
        id: "secuencia",
        title: "La secuencia: qué enseñar en cada nivel",
        blocks: [
          { type: "p", text: "El error más común es querer enseñar todo el subjuntivo en una semana. Funciona mejor repartirlo en etapas cortas, cada una con una función comunicativa clara y una sola forma nueva. Esta es la secuencia que siguen las clases de gramática de SpanishCue:" },
        ],
        subsections: [
          {
            title: "A2: el primer contacto, sin nombrarlo",
            blocks: [
              { type: "p", text: "En A2 el alumno ya usa formas de subjuntivo sin saberlo: el [imperativo negativo](/material-ele/imperativo) («no hables», «no vengas») se forma con el presente de subjuntivo. No hace falta llamarlo así todavía; basta con que la forma le suene cuando llegue a B1." },
            ],
          },
          {
            title: "B1: presente de subjuntivo con funciones concretas",
            blocks: [
              { type: "p", text: "B1 es el nivel del presente de subjuntivo. El orden que mejor funciona es este:" },
              { type: "ol", items: [
                "**La forma**, con los verbos regulares primero y los irregulares después: [ficha de presente de subjuntivo](/material-ele/ficha/presente-de-subjuntivo).",
                "**Deseos**, porque es el uso más fácil de sentir: [querer que, esperar que, ojalá](/gramatica/deseos-querer-que-esperar-que-ojala).",
                "**Consejos y recomendaciones**, muy útiles en la vida real: [sugerir que, aconsejar que](/gramatica/recomendaciones-sugerir-que-aconsejar-que).",
                "**Valoraciones y emociones**: [es importante que](/material-ele/ficha/valoraciones-es-importante-que-es-bueno) y [me alegra que](/material-ele/ficha/emociones-y-reacciones-con-que-subjuntivo).",
                "**Opinión afirmada y negada**, el contraste clave del nivel: [creo que / no creo que](/material-ele/ficha/opinion-afirmativa-frente-a-opinion-negada).",
                "**Mismo sujeto u otro sujeto**: [quiero ir / quiero que vayas](/material-ele/ficha/infinitivo-o-que-subjuntivo-mismo-sujeto).",
              ] },
              { type: "p", text: "Al final del nivel entra el [perfecto de subjuntivo](/material-ele/ficha/preterito-perfecto-subjuntivo) para valorar algo que ya pasó: «me alegra que hayas venido»." },
            ],
          },
          {
            title: "B2: el imperfecto y las oraciones complejas",
            blocks: [
              { type: "p", text: "En B2 aparece el [imperfecto de subjuntivo](/material-ele/ficha/preterito-imperfecto-subjuntivo) y, con él, la concordancia en pasado: «me pidió que lo llamara». Después vienen las [temporales con subjuntivo](/gramatica/temporales-con-subjuntivo-para-futuro-incierto) («cuando llegues»), las condicionales irreales con [si + imperfecto de subjuntivo](/material-ele/ficha/si-fuera-distinto), las concesivas con [aunque](/material-ele/ficha/aunque-cambie-el-dato) y [como si](/gramatica/como-si-imperfecto-pluscuamperfecto-subjuntivo)." },
            ],
          },
          {
            title: "C1 y C2: elegir según la intención",
            blocks: [
              { type: "p", text: "En los niveles superiores ya no se enseñan formas nuevas sino elecciones: la [alternancia de indicativo y subjuntivo según la postura](/gramatica/alternancia-de-indicativo-y-subjuntivo-segun) del hablante, el subjuntivo en [relativas no específicas](/material-ele/ficha/subjuntivo-en-relativas-no-especificas-y), la [concordancia temporal en contextos complejos](/material-ele/ficha/subjuntivo-pais-maravillas) y, en C2, la [selección fina según la perspectiva](/gramatica/seleccion-fina-de-indicativo-y-subjuntivo)." },
            ],
          },
        ],
      },
      {
        id: "explicar",
        title: "Cómo explicarlo en clase sin listas eternas",
        blocks: [
          { type: "p", text: "Las listas de verbos que «llevan subjuntivo» tienen un problema: el alumno las memoriza para el examen y las olvida al hablar. Tres técnicas que funcionan mejor:" },
          { type: "ol", items: [
            "**Contrastar pares mínimos.** Pon en la pantalla «Creo que viene» y «No creo que venga», o «Sé que está» y «Espero que esté». Pregunta qué cambia en la intención, no en la forma. El alumno descubre la regla y la recuerda mejor.",
            "**Partir de una situación real.** Un amigo se muda a otro país: ¿qué le aconsejas?, ¿qué esperas?, ¿qué te preocupa? Las frases salen solas con subjuntivo y el alumno ve para qué sirve.",
            "**Una función por clase.** Deseos un día, consejos otro, valoraciones otro. Mezclarlo todo el primer día es la receta para que el alumno sienta que «el subjuntivo es imposible».",
          ] },
          { type: "p", text: "Las clases interactivas siguen este orden: primero la teoría en pantalla, después ejemplos con contraste, práctica guiada, audio y una producción final. El formato completo está explicado en [clases de gramática en vivo](/material-ele/formatos/clases-de-gramatica-en-vivo)." },
        ],
      },
      {
        id: "errores",
        title: "Los errores típicos en cada etapa",
        blocks: [
          { type: "p", text: "Saber qué error va a aparecer ayuda a corregirlo sin cortar la conversación. Los más frecuentes:" },
          { type: "ul", items: [
            "**«Quiero que voy».** El alumno conoce la regla pero no tiene la forma automatizada. Solución: práctica corta y frecuente de la forma antes de la función, por ejemplo con el [ejercicio de subjuntivo](/material-ele/ejercicio/subjuntivo).",
            "**«Creo que venga».** Generaliza el subjuntivo a toda oración con «que». Solución: el contraste afirmado/negado con pares mínimos.",
            "**«Quiero que yo vaya».** No distingue mismo sujeto y otro sujeto. Solución: dibujar dos personas en la pizarra y preguntar quién hace la acción.",
            "**«Cuando llegaré».** Traslada el futuro de su lengua a las temporales. Solución: presentar «cuando + subjuntivo» como la forma normal de hablar de un futuro que todavía no es un hecho.",
            "**«Me pidió que lo llame».** Concordancia en pasado en B2. Solución: trabajar la concordancia con historias contadas en pasado, no con frases sueltas.",
          ] },
          { type: "p", text: "La guía [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) propone tres formas de corregir estos errores en clase sin que el alumno se bloquee." },
        ],
      },
      {
        id: "practica",
        title: "Actividades para practicar el subjuntivo",
        blocks: [
          { type: "p", text: "La práctica controlada es necesaria, pero el subjuntivo se fija cuando el alumno lo necesita para decir algo. Algunas actividades que funcionan en clase individual y en grupo:" },
          { type: "ul", items: [
            "**Consultorio sentimental.** Cada alumno escribe un problema; el otro responde con tres consejos («te recomiendo que…», «es mejor que…»).",
            "**Deseos para el año.** Cinco deseos personales con «ojalá» y «espero que», y una pregunta de seguimiento para cada uno.",
            "**Debate con «no creo que».** Una afirmación polémica y la obligación de responder con opinión negada antes de dar la propia.",
            "**Instrucciones para el futuro.** «Cuando llegues a casa…», «antes de que te vayas…»: el alumno prepara instrucciones para alguien que va a cuidar su casa.",
          ] },
          { type: "p", text: "Hay más dinámicas en el [banco de actividades](/material-ele/actividades) y preguntas listas para B1 en [preguntas de conversación](/material-ele/preguntas-de-conversacion). Si prefieres material para imprimir, en [fichas de gramática](/material-ele/fichas) hay una ficha por clase, con soluciones." },
        ],
      },
      {
        id: "clase-ejemplo",
        title: "Una clase de 45 minutos de ejemplo (B1, deseos)",
        blocks: [
          { type: "p", text: "Para la primera clase de subjuntivo en B1, esta secuencia deja al alumno usando la forma en una conversación real:" },
          { type: "ol", items: [
            "**Entrada (5 minutos):** «¿Qué quieres hacer este año?». Respuestas con infinitivo, sin corregir nada.",
            "**Contraste (5 minutos):** «Quiero viajar» frente a «Quiero que mi hermano viaje conmigo». ¿Qué cambia?",
            "**Clase (25 minutos):** la clase de [deseos con querer que, esperar que y ojalá](/gramatica/deseos-querer-que-esperar-que-ojala), con el modo profesor en pantalla compartida.",
            "**Producción (10 minutos):** cinco deseos para alguien importante, con una pregunta de seguimiento para cada uno.",
          ] },
          { type: "p", text: "Si la clase es por videollamada, la guía [cómo dar clases de español online](/material-ele/guia/como-dar-clases-de-espanol-online) explica cómo preparar la pantalla; si tienes poco tiempo, [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido) da el paso a paso." },
        ],
      },
      {
        id: "gratis",
        title: "Qué material de subjuntivo es gratis",
        blocks: [
          { type: "p", text: "Son gratis y sin registro todas las fichas, ejercicios y preguntas. Las clases de [deseos](/gramatica/deseos-querer-que-esperar-que-ojala) y [recomendaciones](/gramatica/recomendaciones-sugerir-que-aconsejar-que) de B1, las de [temporales con subjuntivo](/gramatica/temporales-con-subjuntivo-para-futuro-incierto) y [como si](/gramatica/como-si-imperfecto-pluscuamperfecto-subjuntivo) de B2, la de alternancia de C1, la de selección fina de C2 y el resto de clases de subjuntivo forman parte de la suscripción, cuyos detalles están en [precios](/pricing), y cada una tiene una ficha de muestra gratis." },
          { type: "p", text: "Para ver todo lo gratuito ordenado por tipo y nivel, consulta la guía [recursos ELE gratis](/material-ele/guia/recursos-ele-gratis)." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseña el subjuntivo?", answer: "El presente de subjuntivo se enseña en B1, con funciones como deseos, consejos, valoraciones y opinión negada. El imperfecto y las oraciones complejas llegan en B2, y en C1 y C2 se trabaja la elección entre indicativo y subjuntivo según la intención." },
      { question: "¿Cuál es la mejor forma de explicar el subjuntivo?", answer: "Partir de una idea general (el indicativo informa; el subjuntivo desea, valora, pide o duda) y contrastar pares mínimos como «creo que viene» y «no creo que venga», enseñando una función por clase en lugar de una lista de verbos." },
      { question: "¿Qué se enseña primero, la forma o el uso?", answer: "La forma regular del presente de subjuntivo va primero, en una sesión corta, y enseguida se aplica a una función concreta como los deseos. Los irregulares se incorporan poco a poco en las clases siguientes." },
      { question: "¿Hay clases de subjuntivo gratis?", answer: "Sí. En Material ELE de SpanishCue hay fichas, ejercicios con soluciones y preguntas de conversación de subjuntivo, todo sin registro. Las clases interactivas de subjuntivo están en PRO y cada una tiene vista previa." },
    ],
    related: ["subjuntivo", "b1", "b2", "c1"],
  },
  {
    slug: "como-ensenar-ser-y-estar",
    path: `${GUIAS_PATH}/como-ensenar-ser-y-estar`,
    title: "Cómo enseñar ser y estar en ELE: secuencia de A1 a B1 con fichas",
    description:
      "Cómo enseñar ser y estar paso a paso: qué va primero, una regla que el alumno puede usar al hablar, errores típicos, actividades y fichas gratis de A1 a B1.",
    h1: "Cómo enseñar ser y estar en ELE: una secuencia clara de A1 a B1",
    kicker: "Guía para profesores de ELE",
    intro:
      "Ser y estar es el primer gran problema de gramática de casi cualquier alumno de español, y uno de los que más vuelve. Las listas de usos («ser para profesión, origen, material, hora…») sirven para un examen, pero no ayudan a decidir en medio de una frase. Esta guía propone una secuencia concreta de A1 a B1, una idea que el alumno puede aplicar al hablar, los errores que vas a ver en cada etapa y las clases, fichas y ejercicios de Material ELE para cada paso, gratis y sin registro.",
    keywords: ["cómo enseñar ser y estar", "ser y estar ELE", "ser y estar para extranjeros", "actividades ser y estar", "ser y estar A1", "diferencia entre ser y estar", "fichas ser y estar"],
    published: "2026-11-06",
    lessonIds: [239, 311, 312, 48, 375, 537],
    sections: [
      {
        id: "idea",
        title: "La idea que ordena todo: qué es algo frente a cómo está o dónde está",
        blocks: [
          { type: "p", text: "Antes de cualquier lista, el alumno necesita una pregunta que pueda hacerse en el momento de hablar. La más útil en clase es esta: **¿estoy diciendo qué es algo o quién es alguien, o estoy diciendo cómo está o dónde está?** «Ana es médica» dice quién es Ana; «Ana está cansada» dice cómo está hoy; «Ana está en el hospital» dice dónde está." },
          { type: "p", text: "Esta idea no cubre todos los casos, pero cubre los suficientes para que el alumno deje de adivinar. Los casos que no encajan, como «la fiesta es en mi casa» o «está muerto», se presentan después como excepciones con su propia lógica, nunca el primer día." },
          { type: "p", text: "Evita la explicación de «permanente frente a temporal». Es intuitiva, pero falla pronto: «es joven» no es permanente y «está muerto» no es temporal. El alumno que la aprende tiene que desaprenderla en A2. La página de [ser y estar](/material-ele/ser-y-estar) de Material ELE resume los usos con ejemplos listos para proyectar." },
        ],
      },
      {
        id: "secuencia",
        title: "La secuencia: qué enseñar en cada nivel",
        blocks: [
          { type: "p", text: "El error más común es presentar ser y estar juntos y completos en una sola clase. Funciona mejor separarlos y juntarlos después, con una función nueva en cada paso. Esta es la secuencia de las clases de gramática de SpanishCue:" },
        ],
        subsections: [
          {
            title: "Primera clase: presentarse con ser",
            blocks: [
              { type: "p", text: "La [Clase inicial](/gramatica/clase-inicial) arranca con «soy», «me llamo» y «soy de…». El alumno usa ser antes de saber que hay otro verbo, y eso está bien: primero necesita frases que funcionen." },
            ],
          },
          {
            title: "A1: ser, estar y hay por separado",
            blocks: [
              { type: "ol", items: [
                "**Ser para identidad, profesión y origen**: [ficha de ser](/material-ele/ficha/ser-identidad-y-origen).",
                "**Estar para estados y lugares**: [ficha de estar](/material-ele/ficha/estar-estados-y-lugares). Estados de ánimo y ubicación de personas y cosas conocidas.",
                "**Hay frente a estar**: [ficha de hay y estar](/material-ele/ficha/la-ciudad-de-los-motores). «Hay un banco en la plaza» frente a «el banco está en la plaza».",
                "**El presente irregular**: [ser, estar, ir y tener](/material-ele/ficha/presente-irregular-ser-estar-ir-tener), para que la forma no frene el uso.",
              ] },
              { type: "p", text: "Al final de A1 entra [estar + gerundio](/material-ele/ficha/estar-gerundio) para hablar de lo que está pasando ahora." },
            ],
          },
          {
            title: "A2: describir personas y cosas",
            blocks: [
              { type: "p", text: "En A2 se juntan los dos verbos para describir: «es alto, pero hoy está muy serio», «lleva una camisa azul». La ficha de [ser, estar y llevar para descripciones](/material-ele/ficha/ser-estar-y-llevar-para-descripciones) trabaja este contraste con fotos y personas reales." },
            ],
          },
          {
            title: "B1: participios y adjetivos que cambian de significado",
            blocks: [
              { type: "p", text: "En B1 llegan [estar + participio](/material-ele/ficha/estar-participio-para-estados-resultantes) («la puerta está cerrada»), la [diferencia entre ser + participio y estar + participio](/material-ele/ficha/diferencia-entre-ser-participio-y-estar) y los [adjetivos que cambian de significado](/material-ele/ficha/ser-y-estar-con-adjetivos-que-cambian-de-significado): ser listo y estar listo, ser rico y estar rico, ser aburrido y estar aburrido." },
            ],
          },
        ],
      },
      {
        id: "explicar",
        title: "Cómo explicarlo en clase sin listas de usos",
        blocks: [
          { type: "p", text: "Tres técnicas que funcionan mejor que la lista de usos:" },
          { type: "ol", items: [
            "**Pares mínimos.** «Es nervioso» frente a «está nervioso», «es aburrido» frente a «está aburrido». Pregunta qué cambia en la persona, no en el verbo. El alumno descubre la diferencia y la recuerda.",
            "**Una persona real.** Pide al alumno que describa a alguien de su familia: cómo es y cómo está esta semana. Ser y estar salen en la misma frase, con un motivo real.",
            "**Un mapa.** Para hay y estar, un plano del barrio en la pantalla: qué hay en la plaza y dónde está la farmacia. Es la forma más rápida de que el contraste se vea.",
          ] },
          { type: "p", text: "Las clases interactivas siguen este orden: teoría en pantalla, ejemplos con contraste, práctica guiada, audio y una producción final. El formato está explicado en [clases de gramática en vivo](/material-ele/formatos/clases-de-gramatica-en-vivo)." },
        ],
      },
      {
        id: "errores",
        title: "Los errores típicos en cada etapa",
        blocks: [
          { type: "p", text: "Saber qué error va a aparecer ayuda a corregirlo sin cortar la conversación:" },
          { type: "ul", items: [
            "**«Estoy profesor».** Usa estar para la profesión, a menudo por influencia de su lengua. Solución: la pregunta «¿qué es o cómo está?» y un ejercicio corto de presentarse.",
            "**«Soy en casa».** Usa ser para la ubicación. Solución: el mapa del barrio y la regla «dónde está = estar».",
            "**«Hay el banco en la plaza».** Usa hay con algo ya conocido. Solución: el contraste hay + un/una frente a el/la + está.",
            "**«Es cansado».** Confunde una característica con un estado. Solución: pares mínimos con adjetivos de ánimo.",
            "**«La fiesta está en mi casa».** El caso de los eventos. Solución: presentarlo como excepción en A2, con ejemplos de conciertos, reuniones y clases.",
          ] },
          { type: "p", text: "El [ejercicio de ser y estar](/ser-o-estar) y el [ejercicio de A1](/material-ele/ejercicio/a1) sirven para practicar estos puntos con soluciones. La guía [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) propone tres formas de corregirlos sin bloquear al alumno." },
        ],
      },
      {
        id: "practica",
        title: "Actividades para practicar ser y estar",
        blocks: [
          { type: "p", text: "La práctica controlada fija la forma; la conversación fija la elección. Actividades que funcionan en clase individual y en grupo:" },
          { type: "ul", items: [
            "**¿Quién es?** El alumno describe a un famoso con ser (profesión, origen, carácter) y el otro adivina.",
            "**Hoy estoy…** Cada clase empieza con «hoy estoy… porque…». Dos minutos, todos los días, y estar se automatiza.",
            "**El piso ideal.** Qué hay en el piso y dónde está cada cosa, con un plano dibujado en la pantalla.",
            "**Antes y ahora.** Una foto de alguien hace diez años y hoy: cómo era, cómo es y cómo está.",
          ] },
          { type: "p", text: "Hay más dinámicas en el [banco de actividades](/material-ele/actividades) y preguntas listas para el nivel en [preguntas de conversación de A1](/material-ele/preguntas/a1). Si prefieres material para imprimir, en [fichas de gramática](/material-ele/fichas) hay una ficha por clase, con soluciones." },
        ],
      },
      {
        id: "clase-ejemplo",
        title: "Una clase de 45 minutos de ejemplo (A1, ser y estar)",
        blocks: [
          { type: "p", text: "Para la primera clase que junta los dos verbos en A1, esta secuencia deja al alumno eligiendo con criterio:" },
          { type: "ol", items: [
            "**Entrada (5 minutos):** «¿Cómo estás hoy?» y «¿De dónde eres?». Respuestas libres, sin corregir.",
            "**Contraste (10 minutos):** tres pares mínimos en la pantalla y la pregunta «¿qué es o cómo está?».",
            "**Práctica (15 minutos):** la [ficha de estar](/material-ele/ficha/estar-estados-y-lugares), con corrección en voz alta.",
            "**Producción (15 minutos):** el alumno describe a una persona de su familia, cómo es y cómo está esta semana, y el profesor hace dos preguntas de seguimiento.",
          ] },
          { type: "p", text: "Si la clase es por videollamada, la guía [cómo dar clases de español online](/material-ele/guia/como-dar-clases-de-espanol-online) explica cómo preparar la pantalla; si tienes poco tiempo, [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido) da el paso a paso." },
        ],
      },
      {
        id: "gratis",
        title: "Qué material de ser y estar es gratis",
        blocks: [
          { type: "p", text: "Se abren gratis y sin registro todas las fichas de esta guía, el ejercicio de ser y estar y las preguntas de conversación, y la [Clase inicial](/gramatica/clase-inicial) se abre gratis con una cuenta gratuita. Las clases interactivas completas de ser y estar forman parte de la suscripción, cuyos detalles están en [precios](/pricing), y cada una tiene su ficha abierta con teoría y ejercicios." },
          { type: "p", text: "Si estás preparando también el resto del nivel, la página de [A1](/material-ele/a1) ordena todo el material del nivel, y la guía [recursos ELE gratis](/material-ele/guia/recursos-ele-gratis) reúne todo lo gratuito por tipo. Para el siguiente gran tema, sigue con [cómo enseñar el subjuntivo](/material-ele/guia/como-ensenar-el-subjuntivo)." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseña ser y estar?", answer: "Desde A1. Primero ser para identidad y origen, después estar para estados y lugares y el contraste entre hay y estar. En A2 se juntan para describir, y en B1 llegan estar + participio y los adjetivos que cambian de significado." },
      { question: "¿Cuál es la mejor forma de explicar ser y estar?", answer: "Con una pregunta que el alumno pueda hacerse al hablar: ¿digo qué es algo, o cómo está o dónde está? Funciona mejor que la regla de permanente y temporal, que falla con ejemplos como «es joven» o «está muerto»." },
      { question: "¿Cómo se explica la diferencia entre hay y estar?", answer: "Hay presenta algo nuevo, con un, una o sin artículo: «hay un banco en la plaza». Estar ubica algo ya conocido, con el o la: «el banco está en la plaza». Un plano del barrio en la pantalla es la forma más rápida de practicarlo." },
      { question: "¿Hay fichas de ser y estar gratis?", answer: "Sí. En Material ELE de SpanishCue hay fichas gratis de ser, estar, hay y estar, descripciones y adjetivos que cambian de significado, con soluciones y sin registro, además de un ejercicio de ser y estar y preguntas de conversación." },
    ],
    related: ["ser-y-estar", "a1", "a2", "b1"],
  },
  {
    slug: "como-ensenar-indefinido-e-imperfecto",
    path: `${GUIAS_PATH}/como-ensenar-indefinido-e-imperfecto`,
    title: "Cómo enseñar indefinido e imperfecto en ELE: secuencia A2–B1",
    description:
      "Cómo enseñar el pretérito indefinido y el imperfecto paso a paso: qué va primero, cómo explicar el contraste, errores típicos, actividades y fichas gratis.",
    h1: "Cómo enseñar el indefinido y el imperfecto en ELE: una secuencia de A2 a B1",
    kicker: "Guía para profesores de ELE",
    intro:
      "El contraste entre el pretérito indefinido y el imperfecto es el gran tema de A2 y uno de los que más tiempo de clase consume en B1. Las reglas de «acción terminada frente a acción habitual» ayudan al principio, pero se quedan cortas cuando el alumno empieza a contar historias de verdad. Esta guía propone una secuencia concreta, una forma de explicar el contraste que funciona al narrar, los errores que vas a ver en cada etapa y las clases, fichas y ejercicios de Material ELE para cada paso, muchos gratis y sin registro.",
    keywords: ["cómo enseñar indefinido e imperfecto", "indefinido e imperfecto ELE", "contraste pasados español", "actividades indefinido imperfecto", "pretérito indefinido A2", "imperfecto ejercicios", "secuencia didáctica pasados"],
    published: "2026-11-10",
    lessonIds: [350, 142, 348, 143, 141, 18],
    sections: [
      {
        id: "idea",
        title: "La idea que ordena todo: la historia y el escenario",
        blocks: [
          { type: "p", text: "Antes de cualquier tabla, el alumno necesita una imagen que pueda usar al contar. La más útil en clase es la de una película: **el indefinido cuenta lo que pasa, los hechos que hacen avanzar la historia; el imperfecto describe el escenario, cómo eran las cosas mientras tanto**. «Ana llegó a casa, abrió la puerta y vio a su hermano» avanza; «era tarde, llovía y no había nadie en la calle» pinta el fondo." },
          { type: "p", text: "Esta idea funciona mejor que «terminado frente a no terminado», porque «vivió diez años en Madrid» está terminado y también dura mucho. El alumno que piensa en hechos que avanzan y en fondo que describe elige bien en la mayoría de las frases que va a decir en clase." },
          { type: "p", text: "La página de [indefinido e imperfecto](/material-ele/indefinido-e-imperfecto) de Material ELE resume los usos con ejemplos listos para proyectar, y la de [pretérito perfecto](/material-ele/preterito-perfecto) cubre el tercer pasado que el alumno ya conoce." },
        ],
      },
      {
        id: "secuencia",
        title: "La secuencia: qué enseñar en cada paso",
        blocks: [
          { type: "p", text: "El error más común es presentar las dos formas y el contraste en la misma semana. Funciona mejor separar las formas, automatizarlas y juntarlas después. Esta es la secuencia de las clases de gramática de SpanishCue:" },
        ],
        subsections: [
          {
            title: "Antes: el pretérito perfecto",
            blocks: [
              { type: "p", text: "Muchos programas empiezan los pasados con el [pretérito perfecto para experiencias](/material-ele/ficha/preterito-perfecto-compuesto-indicativo) («¿has estado en México?»), porque se forma con un verbo que el alumno ya conoce. Más adelante conviene mostrar la [variación regional entre perfecto e indefinido](/material-ele/ficha/perfecto-e-indefinido-variacion), sobre todo si el alumno escucha español de América." },
            ],
          },
          {
            title: "A2: las formas, una por una",
            blocks: [
              { type: "ol", items: [
                "**Indefinido regular**: [ficha del indefinido regular](/material-ele/ficha/preterito-perfecto-simple-indicativo), con marcadores como ayer, el año pasado, en 2019.",
                "**Indefinido irregular de alta frecuencia**: [ficha de irregulares](/material-ele/ficha/indefinido-irregular). Fui, tuve, hice, estuve, dije: pocos verbos, mucho uso.",
                "**Imperfecto para hábitos y descripciones**: [ficha del imperfecto](/material-ele/ficha/preterito-imperfecto-indicativo). «Cuando era pequeño, vivía en el campo y jugaba en la calle».",
              ] },
            ],
          },
          {
            title: "A2: el contraste",
            blocks: [
              { type: "p", text: "Con las tres formas automatizadas llega el contraste: la clase gratis de [indefinido e imperfecto](/gramatica/indefinido-e-imperfecto), evento y contexto. Después, la ficha de [duración y frecuencia en pasado](/material-ele/ficha/expresar-duracion-y-frecuencia-en-pasado) («estuve dos horas», «iba todos los días»)." },
            ],
          },
          {
            title: "B1: contar con intención",
            blocks: [
              { type: "p", text: "En B1 se repasan los pasados para contar historias con intención, en la ficha de [revisión de pasados](/material-ele/ficha/past-b1), y entra el [pluscuamperfecto](/material-ele/ficha/preterito-pluscuamperfecto-indicativo) para lo que había pasado antes: «cuando llegué, la película ya había empezado»." },
            ],
          },
        ],
      },
      {
        id: "explicar",
        title: "Cómo explicarlo en clase sin listas de marcadores",
        blocks: [
          { type: "p", text: "Las listas de marcadores («ayer va con indefinido, siempre va con imperfecto») funcionan hasta que aparece «ayer hacía mucho frío». Tres técnicas que funcionan mejor:" },
          { type: "ol", items: [
            "**La línea del tiempo.** Dibuja una línea larga para el escenario (imperfecto) y puntos encima para los hechos (indefinido). «Llovía» es la línea; «sonó el teléfono» es el punto.",
            "**La misma historia, dos versiones.** Cuenta una anécdota solo con indefinido y pregunta qué falta. Después añade el imperfecto y el alumno ve que la historia «se ve».",
            "**Pares mínimos.** «Iba al gimnasio» frente a «fui al gimnasio», «tenía un perro» frente a «tuve un perro». Pregunta qué cambia en lo que imagina el oyente.",
          ] },
          { type: "p", text: "Las clases interactivas siguen este orden: teoría en pantalla, ejemplos con contraste, práctica guiada, audio y una producción final. El formato está explicado en [clases de gramática en vivo](/material-ele/formatos/clases-de-gramatica-en-vivo)." },
        ],
      },
      {
        id: "errores",
        title: "Los errores típicos en cada etapa",
        blocks: [
          { type: "p", text: "Saber qué error va a aparecer ayuda a corregirlo sin cortar la historia:" },
          { type: "ul", items: [
            "**«Yo fue», «él hací».** Formas sin automatizar. Solución: práctica corta y diaria de la forma antes del contraste, por ejemplo con el [ejercicio de A2](/material-ele/ejercicio/a2).",
            "**«Ayer estaba en el cine y vi una película» para un hecho cerrado.** Usa el imperfecto para todo lo que «dura». Solución: la línea del tiempo y la pregunta «¿hace avanzar la historia?».",
            "**«Cuando fui pequeño…».** Usa el indefinido para una etapa de la vida. Solución: presentar «cuando era…» como bloque fijo desde el primer día.",
            "**Todo en indefinido.** El alumno cuenta una lista de hechos sin escenario. Solución: pedir siempre dos frases de fondo antes de empezar la historia.",
            "**«Ya empezó cuando llegué».** Falta el pluscuamperfecto en B1. Solución: dos hechos en la línea del tiempo y la pregunta «¿cuál pasó antes?».",
          ] },
          { type: "p", text: "El [ejercicio de indefinido e imperfecto](/indefinido-o-imperfecto) practica estos puntos con soluciones. La guía [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) propone tres formas de corregirlos sin bloquear al alumno." },
        ],
      },
      {
        id: "practica",
        title: "Actividades para practicar los pasados",
        blocks: [
          { type: "p", text: "La práctica controlada fija la forma; contar historias fija la elección. Actividades que funcionan en clase individual y en grupo:" },
          { type: "ul", items: [
            "**Mi primer día.** El primer día de trabajo, de colegio o en otro país: dos frases de escenario y tres hechos.",
            "**La foto antigua.** Una foto de la infancia del alumno: cómo era todo (imperfecto) y qué pasó ese día (indefinido).",
            "**Historia en cadena.** El profesor da el escenario; el alumno añade un hecho; el profesor añade otro; y así hasta un final.",
            "**El interrogatorio.** «¿Qué hacías ayer a las ocho?» y «¿qué pasó después?»: el alumno defiende su coartada con los dos pasados.",
          ] },
          { type: "p", text: "Hay más dinámicas en el [banco de actividades](/material-ele/actividades) y preguntas listas para el nivel en [preguntas de conversación de A2](/material-ele/preguntas/a2). Si prefieres material para imprimir, en [fichas de gramática](/material-ele/fichas) hay una ficha por clase, con soluciones." },
        ],
      },
      {
        id: "clase-ejemplo",
        title: "Una clase de 45 minutos de ejemplo (A2, contraste)",
        blocks: [
          { type: "p", text: "Para la primera clase de contraste en A2, esta secuencia deja al alumno contando una historia con los dos pasados:" },
          { type: "ol", items: [
            "**Entrada (5 minutos):** «¿Qué hiciste el fin de semana?». Respuestas libres, sin corregir.",
            "**Contraste (5 minutos):** la misma anécdota en dos versiones, solo hechos y con escenario. ¿Qué cambia?",
            "**Clase (25 minutos):** la clase gratis de [indefinido e imperfecto](/gramatica/indefinido-e-imperfecto), con el modo profesor en pantalla compartida.",
            "**Producción (10 minutos):** el alumno cuenta su primer día en un trabajo o en un país nuevo, con dos frases de escenario y tres hechos.",
          ] },
          { type: "p", text: "Si la clase es por videollamada, la guía [cómo dar clases de español online](/material-ele/guia/como-dar-clases-de-espanol-online) explica cómo preparar la pantalla; si tienes poco tiempo, [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido) da el paso a paso." },
        ],
      },
      {
        id: "gratis",
        title: "Qué material de pasados es gratis",
        blocks: [
          { type: "p", text: "La clase interactiva de [indefinido e imperfecto](/gramatica/indefinido-e-imperfecto) se abre gratis con una cuenta gratuita, sin tarjeta. Se abren sin registro su ficha completa de doce ejercicios, todas las fichas de esta guía, el ejercicio de indefinido e imperfecto y las preguntas de conversación. El resto de clases de pasados forman parte de la suscripción, cuyos detalles están en [precios](/pricing), y cada una tiene su ficha abierta." },
          { type: "p", text: "Para preparar el resto del nivel, la página de [A2](/material-ele/a2) ordena todo el material, y la guía [recursos ELE gratis](/material-ele/guia/recursos-ele-gratis) reúne lo gratuito por tipo. Las guías anteriores de esta serie son [cómo enseñar ser y estar](/material-ele/guia/como-ensenar-ser-y-estar) y [cómo enseñar el subjuntivo](/material-ele/guia/como-ensenar-el-subjuntivo)." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseña el contraste entre indefinido e imperfecto?", answer: "En A2. Primero se enseñan las formas por separado (indefinido regular, irregulares frecuentes e imperfecto) y después el contraste. En B1 se repasa para contar historias con intención y se añade el pluscuamperfecto." },
      { question: "¿Cuál es la mejor forma de explicar la diferencia?", answer: "Con la imagen de una película: el indefinido cuenta los hechos que hacen avanzar la historia y el imperfecto describe el escenario. Funciona mejor que «terminado frente a no terminado», que falla con frases como «vivió diez años en Madrid»." },
      { question: "¿Qué se enseña primero, el indefinido o el imperfecto?", answer: "Lo más habitual es empezar por el indefinido regular y los irregulares frecuentes, porque sirven para contar qué hiciste. El imperfecto llega después para hábitos y descripciones, y el contraste cuando las tres formas ya salen sin esfuerzo." },
      { question: "¿Hay una clase gratis de indefinido e imperfecto?", answer: "Sí. La clase interactiva de indefinido e imperfecto de SpanishCue se abre gratis con una cuenta gratuita, y en Material ELE su ficha completa, las demás fichas, un ejercicio con soluciones y las preguntas de conversación se abren sin registro." },
    ],
    related: ["indefinido-e-imperfecto", "preterito-perfecto", "a2", "b1"],
  },
  {
    slug: "como-ensenar-por-y-para",
    path: `${GUIAS_PATH}/como-ensenar-por-y-para`,
    title: "Cómo enseñar por y para en ELE: secuencia de A1 a B1 con fichas",
    description:
      "Cómo enseñar por y para paso a paso: una idea que el alumno puede usar al hablar, qué va en cada nivel, errores típicos, actividades y una clase interactiva de A2.",
    h1: "Cómo enseñar por y para en ELE: una secuencia clara de A1 a B1",
    kicker: "Guía para profesores de ELE",
    intro:
      "Por y para es el error de preposición que más se repite en clase de español, y uno de los que más dura: hay alumnos de C1 que todavía dudan entre «gracias por» y «gracias para». Las listas de usos tienen diez o doce entradas por preposición y no ayudan a decidir en medio de una frase. Esta guía propone una secuencia concreta de A1 a B1, una idea que el alumno puede aplicar al hablar, los errores que vas a ver en cada etapa y las clases, fichas y ejercicios de Material ELE para cada paso, con fichas y ejercicios gratis.",
    keywords: ["cómo enseñar por y para", "por y para ELE", "por y para para extranjeros", "actividades por y para", "diferencia entre por y para", "ejercicios por y para", "fichas por y para"],
    published: "2026-11-11",
    lessonIds: [374, 231, 212, 327, 373, 117],
    sections: [
      {
        id: "idea",
        title: "La idea que ordena todo: la causa detrás y la meta delante",
        blocks: [
          { type: "p", text: "Antes de cualquier lista, el alumno necesita una imagen que pueda usar al hablar. La más útil en clase es una flecha: **para mira hacia delante, a la meta, al destino o al destinatario; por mira hacia atrás, a la causa o al motivo, o señala el camino por donde se pasa**. «Estudio para aprobar» mira a la meta; «estudio por mis padres» mira al motivo; «paseo por el parque» señala el camino." },
          { type: "p", text: "Esta idea cubre la mayoría de las frases que el alumno va a decir en A2 y B1. Los usos que no encajan del todo, como el precio («lo compró por diez euros») o el medio («hablamos por teléfono»), se presentan después como bloques fijos, nunca el primer día." },
          { type: "p", text: "La página de [por y para](/material-ele/por-y-para) de Material ELE resume los usos con ejemplos listos para proyectar, y la de [conectores](/material-ele/conectores) cubre las formas de causa y finalidad que vienen después." },
        ],
      },
      {
        id: "secuencia",
        title: "La secuencia: qué enseñar en cada nivel",
        blocks: [
          { type: "p", text: "El error más común es presentar por y para juntos, con todos sus usos, en una sola clase. Funciona mejor empezar por la idea de causa y finalidad, separar las preposiciones y juntarlas cuando el alumno ya tiene frases que funcionan. Esta es la secuencia de las clases de gramática de SpanishCue:" },
        ],
        subsections: [
          {
            title: "A1: porque y para, antes de por",
            blocks: [
              { type: "ol", items: [
                "**Causa y finalidad con porque y para + infinitivo**: [ficha de causa y finalidad](/material-ele/ficha/ideas-dentro-de-ideas). «Estudio español porque me gusta» y «estudio español para viajar».",
                "**Preposiciones básicas**: [ficha de a, de, en, con y sin](/material-ele/ficha/preposiciones-basicas), para que el alumno tenga el sistema antes de los casos difíciles.",
              ] },
              { type: "p", text: "En A1 conviene no introducir por como preposición de causa: «porque» ya cumple esa función y evita la confusión temprana." },
            ],
          },
          {
            title: "A2: el primer contraste",
            blocks: [
              { type: "p", text: "Con la base de A1 llega la clase de [por y para: motivo y destino](/gramatica/por-y-para-motivo-y-destino), que trabaja los usos más frecuentes: para + destino, destinatario y finalidad; por + motivo y lugar de paso. Al lado, la ficha de [preposiciones de movimiento y ubicación](/material-ele/ficha/preposiciones-de-movimiento-y-ubicacion) ayuda con «por el centro» frente a «al centro»." },
            ],
          },
          {
            title: "B1: plazo, precio, medio y causa formal",
            blocks: [
              { type: "p", text: "En B1 se amplía con la ficha de [por y para: causa, propósito, plazo y destinatario](/material-ele/ficha/por-para-razones-objetivos): «para el viernes», «por la mañana», «por diez euros», «por correo». Al mismo tiempo entran los [conectores causales](/material-ele/ficha/causales-ya-que-puesto-que-como) ya que, puesto que y como, que dan al alumno alternativas para explicar motivos." },
            ],
          },
          {
            title: "B2: verbos con preposición fija",
            blocks: [
              { type: "p", text: "En B2 el foco pasa a los [verbos que rigen preposición](/material-ele/ficha/verbos-que-piden-una-estructura): preocuparse por, luchar por, servir para. Aquí la flecha ayuda menos y conviene trabajar los verbos como bloques de vocabulario." },
            ],
          },
        ],
      },
      {
        id: "explicar",
        title: "Cómo explicarlo en clase sin listas de usos",
        blocks: [
          { type: "p", text: "Tres técnicas que funcionan mejor que la lista de usos:" },
          { type: "ol", items: [
            "**La flecha en la pantalla.** Dibuja una persona en el centro: a la derecha, la meta (para); a la izquierda, el motivo (por). Cada frase nueva se coloca en un lado.",
            "**Pares mínimos.** «Lo hago para ti» frente a «lo hago por ti», «salgo para Madrid» frente a «paso por Madrid». Pregunta qué cambia en la situación, no en la preposición.",
            "**Bloques fijos aparte.** Gracias por, por favor, por ejemplo, por teléfono, para siempre: una lista corta de expresiones que se aprenden enteras, separadas de la regla.",
          ] },
          { type: "p", text: "Las clases interactivas siguen este orden: teoría en pantalla, ejemplos con contraste, práctica guiada, audio y una producción final. El formato está explicado en [clases de gramática en vivo](/material-ele/formatos/clases-de-gramatica-en-vivo)." },
        ],
      },
      {
        id: "errores",
        title: "Los errores típicos en cada etapa",
        blocks: [
          { type: "p", text: "Saber qué error va a aparecer ayuda a corregirlo sin cortar la conversación:" },
          { type: "ul", items: [
            "**«Gracias para todo».** El caso más frecuente. Solución: tratar «gracias por» como bloque fijo desde el primer día.",
            "**«Estudio por aprobar».** Usa por para la finalidad. Solución: la flecha y la pregunta «¿es la meta o el motivo?».",
            "**«Para qué no viniste».** Confunde la pregunta de finalidad con la de causa. Solución: contrastar «¿por qué?» y «¿para qué?» con respuestas con porque y para.",
            "**«Trabajo para la mañana».** Usa para con partes del día. Solución: presentar por la mañana, por la tarde y por la noche como bloque.",
            "**«Necesito el informe por el viernes».** Plazo con por. Solución: en B1, para + fecha límite con ejemplos reales de trabajo.",
          ] },
          { type: "p", text: "El [ejercicio de por y para](/material-ele/ejercicio/por-y-para) practica estos puntos con soluciones, y el [ejercicio de A2](/material-ele/ejercicio/a2) los mezcla con el resto del nivel. La guía [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) propone tres formas de corregirlos sin bloquear al alumno." },
        ],
      },
      {
        id: "practica",
        title: "Actividades para practicar por y para",
        blocks: [
          { type: "p", text: "La práctica controlada fija la regla; la conversación fija la elección. Actividades que funcionan en clase individual y en grupo:" },
          { type: "ul", items: [
            "**Regalos.** El alumno elige tres regalos: para quién son, para qué sirven y por qué los eligió.",
            "**El viaje.** Un itinerario en el mapa: salgo para Lima, paso por Cusco, voy en tren por el valle.",
            "**¿Por qué o para qué?** Diez decisiones de la vida del alumno (estudiar español, vivir en su ciudad, su trabajo) y una respuesta con cada pregunta.",
            "**Lo haría por…** «¿Qué harías por un amigo?» frente a «¿qué harías para ser feliz?»: una conversación que obliga a elegir.",
          ] },
          { type: "p", text: "Hay más dinámicas en el [banco de actividades](/material-ele/actividades) y preguntas listas para el nivel en [preguntas de conversación de A2](/material-ele/preguntas/a2) y de [B1](/material-ele/preguntas/b1). Si prefieres material para imprimir, en [fichas de gramática](/material-ele/fichas) hay una ficha por clase, con soluciones." },
        ],
      },
      {
        id: "clase-ejemplo",
        title: "Una clase de 45 minutos de ejemplo (A2, por y para)",
        blocks: [
          { type: "p", text: "Para la primera clase de contraste en A2, esta secuencia deja al alumno eligiendo con criterio:" },
          { type: "ol", items: [
            "**Entrada (5 minutos):** «¿Por qué estudias español? ¿Para qué?». Respuestas libres, sin corregir.",
            "**Contraste (5 minutos):** la flecha en la pantalla y tres pares mínimos.",
            "**Clase (25 minutos):** la clase de [por y para: motivo y destino](/gramatica/por-y-para-motivo-y-destino), con el modo profesor en pantalla compartida.",
            "**Producción (10 minutos):** el alumno cuenta un viaje que quiere hacer: para dónde sale, por dónde pasa, para qué va y por qué ese lugar.",
          ] },
          { type: "p", text: "Si la clase es por videollamada, la guía [cómo dar clases de español online](/material-ele/guia/como-dar-clases-de-espanol-online) explica cómo preparar la pantalla; si tienes poco tiempo, [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido) da el paso a paso." },
        ],
      },
      {
        id: "gratis",
        title: "Qué material de por y para es gratis",
        blocks: [
          { type: "p", text: "Se abren gratis y sin registro todas las fichas de esta guía, el ejercicio de por y para y las preguntas de conversación. La clase interactiva de [por y para: motivo y destino](/gramatica/por-y-para-motivo-y-destino) y el resto de clases forman parte de la suscripción, cuyos detalles están en [precios](/pricing), y cada una tiene su ficha abierta." },
          { type: "p", text: "Para preparar el resto del nivel, la página de [A2](/material-ele/a2) ordena todo el material, y la guía [recursos ELE gratis](/material-ele/guia/recursos-ele-gratis) reúne lo gratuito por tipo. Las otras guías de esta serie son [cómo enseñar ser y estar](/material-ele/guia/como-ensenar-ser-y-estar), [cómo enseñar el indefinido y el imperfecto](/material-ele/guia/como-ensenar-indefinido-e-imperfecto) y [cómo enseñar el subjuntivo](/material-ele/guia/como-ensenar-el-subjuntivo)." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseña por y para?", answer: "El primer contraste llega en A2, con los usos más frecuentes: para + meta, destino y destinatario; por + motivo y lugar de paso. En A1 conviene trabajar antes porque y para + infinitivo. En B1 se añaden plazo, precio, medio y partes del día." },
      { question: "¿Cuál es la mejor forma de explicar la diferencia entre por y para?", answer: "Con una flecha: para mira hacia delante, a la meta o al destinatario; por mira hacia atrás, al motivo, o señala el camino. Los usos que no encajan, como el precio o el medio, se enseñan como bloques fijos." },
      { question: "¿Por qué los alumnos dicen «gracias para»?", answer: "Porque en muchas lenguas la misma preposición sirve para causa y finalidad. La solución más eficaz es enseñar «gracias por» como expresión fija desde el primer día, separada de la regla general." },
      { question: "¿Hay una clase gratis de por y para?", answer: "En Material ELE hay fichas, un ejercicio con soluciones y preguntas de conversación de por y para, todo gratis y sin registro. La clase interactiva de A2 está en PRO y tiene vista previa." },
    ],
    related: ["por-y-para", "conectores", "a2", "b1"],
  },
  {
    slug: "como-ensenar-gustar",
    path: `${GUIAS_PATH}/como-ensenar-gustar`,
    title: "Cómo enseñar gustar en ELE: secuencia de A1 a B1 con fichas",
    description:
      "Cómo enseñar gustar y los verbos como gustar: la idea que evita «yo gusto», qué va en cada nivel, errores típicos, actividades y una clase interactiva de A1.",
    h1: "Cómo enseñar gustar en ELE: una secuencia clara de A1 a B1",
    kicker: "Guía para profesores de ELE",
    intro:
      "Gustar es de los primeros verbos que un alumno quiere usar y de los que más tarda en dominar: «yo gusto el café», «me gusta los libros» o «a mí me gusto» aparecen en A1 y siguen apareciendo en B1. El problema casi nunca es la forma, que es sencilla, sino que la frase está construida al revés de lo que el alumno espera. Esta guía propone una secuencia concreta de A1 a B1, una idea que el alumno puede aplicar al hablar, los errores que vas a ver en cada etapa y las clases, fichas y ejercicios de Material ELE para cada paso, con fichas y ejercicios gratis.",
    keywords: ["cómo enseñar gustar", "gustar ELE", "verbos como gustar", "actividades gustar", "gustar para extranjeros", "ejercicios gustar", "fichas gustar"],
    published: "2026-11-12",
    lessonIds: [332, 362, 363, 333, 392, 463],
    sections: [
      {
        id: "idea",
        title: "La idea que ordena todo: la cosa es la que gusta",
        blocks: [
          { type: "p", text: "Antes de cualquier tabla, el alumno necesita entender quién hace qué en la frase. La imagen más útil en clase es esta: **en «me gusta el café», el sujeto es el café; el café produce algo en mí**. Por eso el verbo concuerda con la cosa: «me gusta el café», «me gustan los libros». La persona va con un pronombre de objeto indirecto: me, te, le, nos, os, les." },
          { type: "p", text: "Con esta idea, la mayoría de los errores se corrigen con una sola pregunta: «¿qué es lo que gusta?». Si es una cosa, gusta; si son varias, gustan; si es una acción en infinitivo, gusta. La forma «a mí», «a ti», «a ella» se presenta después, como forma de dar énfasis o de aclarar a quién." },
          { type: "p", text: "La página de [gustar](/material-ele/gustar) de Material ELE resume la estructura con ejemplos listos para proyectar, y la de [pronombres de objeto](/material-ele/pronombres-de-objeto) cubre el sistema de me, te, le que sostiene todo el tema." },
        ],
      },
      {
        id: "secuencia",
        title: "La secuencia: qué enseñar en cada nivel",
        blocks: [
          { type: "p", text: "El error más común es presentar gustar, encantar, interesar, doler y parecer en la misma clase, con todas las personas. Funciona mejor empezar por me gusta y te gusta, añadir el plural y el infinitivo, y abrir el grupo de verbos cuando la estructura ya es automática. Esta es la secuencia de las clases de gramática de SpanishCue:" },
        ],
        subsections: [
          {
            title: "A1: me gusta, me gustan y me encanta",
            blocks: [
              { type: "ol", items: [
                "**Gustar y encantar con nombre e infinitivo**: la clase de [gustar y encantar](/gramatica/gustar-y-encantar). «Me gusta el cine», «me gustan las series», «me encanta cocinar».",
                "**Pronombres tras preposición**: [ficha de a mí, a ti, conmigo](/material-ele/ficha/pronombres-tras-preposicion), para que «a mí también» y «a mí tampoco» lleguen con la forma correcta.",
              ] },
              { type: "p", text: "En A1 conviene trabajar sobre todo la primera y la segunda persona: el alumno habla de sus gustos y pregunta por los del otro. Le y les pueden esperar unas semanas." },
            ],
          },
          {
            title: "A2: el grupo de verbos y la tercera persona",
            blocks: [
              { type: "p", text: "Con la base de A1 llega la ficha de [gustar, interesar, doler y faltar](/material-ele/ficha/gustar-interesar-doler-faltar-concordancia): «me duele la cabeza», «nos falta tiempo», «le interesan los idiomas». Al lado, la ficha de [objeto indirecto: le, les, me, te](/material-ele/ficha/objeto-indirecto-le-les-me-te) ordena el sistema completo de pronombres y explica por qué decimos «a mi hermana le gusta» con los dos elementos." },
            ],
          },
          {
            title: "B1: me gusta que + subjuntivo",
            blocks: [
              { type: "p", text: "En B1, gustar abre la puerta al subjuntivo: «me gusta que me llames», «me molesta que llegue tarde». La ficha de [emociones y reacciones con que + subjuntivo](/material-ele/ficha/emociones-y-reacciones-con-que-subjuntivo) trabaja este paso, que funciona mejor si el alumno ya usa gustar con infinitivo sin pensar. La regla práctica: mismo sujeto, infinitivo; sujeto distinto, que + subjuntivo." },
            ],
          },
          {
            title: "B2: duplicación y foco",
            blocks: [
              { type: "p", text: "En B2 el foco pasa a la [duplicación de pronombres y el foco](/material-ele/ficha/pronombres-redundancia-duplicacion-y-foco): por qué «a Juan le gusta» lleva los dos elementos y cómo cambia el sentido al poner la persona delante o detrás. Aquí también entran verbos como parecer, caer bien o quedar bien con valoraciones." },
            ],
          },
        ],
      },
      {
        id: "explicar",
        title: "Cómo explicarlo en clase sin tablas eternas",
        blocks: [
          { type: "p", text: "Tres técnicas que funcionan mejor que la tabla completa de personas:" },
          { type: "ol", items: [
            "**La flecha al revés.** Dibuja la cosa a la izquierda y a la persona a la derecha, con una flecha de la cosa a la persona. La cosa es el sujeto; la persona recibe el efecto.",
            "**Pares de frases.** «Me gusta el libro» frente a «me gustan los libros», «me gusta leer» frente a «me gustan las novelas». Pregunta qué cambia en la cosa, no en la persona.",
            "**Respuestas cortas aparte.** A mí también, a mí tampoco, a mí sí, a mí no: un bloque de cuatro respuestas que se practica en conversación desde el primer día.",
          ] },
          { type: "p", text: "Las clases interactivas siguen este orden: teoría en pantalla, ejemplos con contraste, práctica guiada, audio y una producción final. El formato está explicado en [clases de gramática en vivo](/material-ele/formatos/clases-de-gramatica-en-vivo)." },
        ],
      },
      {
        id: "errores",
        title: "Los errores típicos en cada etapa",
        blocks: [
          { type: "p", text: "Saber qué error va a aparecer ayuda a corregirlo sin cortar la conversación:" },
          { type: "ul", items: [
            "**«Yo gusto el café».** El alumno traslada la estructura de su lengua. Solución: la flecha al revés y la pregunta «¿qué es lo que gusta?».",
            "**«Me gusta los libros».** Falta la concordancia con el plural. Solución: pares de frases con singular y plural, siempre con la cosa subrayada.",
            "**«A mí gusta la música».** Falta el pronombre. Solución: presentar «a mí me gusta» como bloque y explicar que «a mí» es opcional y «me» no.",
            "**«Le gusta a ellos».** Confusión entre le y les. Solución: en A2, contar las personas que reciben el efecto antes de elegir el pronombre.",
            "**«Me gusta que vienes».** Indicativo después de que en B1. Solución: la regla del sujeto distinto y ejemplos de reacciones reales.",
          ] },
          { type: "p", text: "El [ejercicio de gustar](/ejercicios-de-gustar) practica estos puntos con soluciones, el de [pronombres de objeto](/ejercicios-de-pronombres) refuerza el sistema completo y el [ejercicio de A1](/material-ele/ejercicio/a1) los mezcla con el resto del nivel. La guía [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) propone tres formas de corregirlos sin bloquear al alumno." },
        ],
      },
      {
        id: "practica",
        title: "Actividades para practicar gustar",
        blocks: [
          { type: "p", text: "La práctica controlada fija la forma; la conversación fija el uso. Actividades que funcionan en clase individual y en grupo:" },
          { type: "ul", items: [
            "**Gustos en común.** La actividad [gustos en común](/material-ele/actividad/gustos-en-comun): el alumno busca tres cosas que le gustan a los dos y tres que no, con a mí también y a mí tampoco.",
            "**El médico.** Un juego de roles en la consulta: ¿qué te duele?, me duele la espalda, me duelen los pies.",
            "**La lista del otro.** El alumno adivina qué le gusta y qué le molesta a una persona famosa o a alguien de su familia, en tercera persona.",
            "**Lo que me molesta.** En B1, cinco situaciones cotidianas y una reacción con me molesta que o me encanta que.",
          ] },
          { type: "p", text: "Hay más dinámicas en el [banco de actividades](/material-ele/actividades), materiales de la función [expresar gustos](/material-ele/funciones/expresar-gustos) y preguntas listas para el nivel en [preguntas de conversación de A1](/material-ele/preguntas/a1). Si prefieres material para imprimir, en [fichas de gramática](/material-ele/fichas) hay una ficha por clase, con soluciones." },
        ],
      },
      {
        id: "clase-ejemplo",
        title: "Una clase de 45 minutos de ejemplo (A1, gustar)",
        blocks: [
          { type: "p", text: "Para la primera clase de gustar en A1, esta secuencia deja al alumno hablando de sus gustos con la estructura correcta:" },
          { type: "ol", items: [
            "**Entrada (5 minutos):** fotos de comida, deportes y lugares en pantalla. El alumno señala lo que prefiere, sin estructura todavía.",
            "**Contraste (5 minutos):** la flecha al revés y tres pares de frases en singular y plural.",
            "**Clase (25 minutos):** la clase de [gustar y encantar](/gramatica/gustar-y-encantar), con el modo profesor en pantalla compartida.",
            "**Producción (10 minutos):** el alumno describe un fin de semana perfecto: qué le gusta hacer, qué le encanta comer y qué no le gusta nada. El profesor responde con a mí también o a mí no.",
          ] },
          { type: "p", text: "Si la clase es por videollamada, la guía [cómo dar clases de español online](/material-ele/guia/como-dar-clases-de-espanol-online) explica cómo preparar la pantalla; si tienes poco tiempo, [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido) da el paso a paso." },
        ],
      },
      {
        id: "gratis",
        title: "Qué material de gustar es gratis",
        blocks: [
          { type: "p", text: "Se abren gratis y sin registro todas las fichas de esta guía, el ejercicio de gustar y las preguntas de conversación. La clase interactiva de [gustar y encantar](/gramatica/gustar-y-encantar) y el resto de clases forman parte de la suscripción, cuyos detalles están en [precios](/pricing), y cada una tiene su ficha abierta." },
          { type: "p", text: "Para preparar el resto del nivel, la página de [A1](/material-ele/a1) ordena todo el material, y la guía [recursos ELE gratis](/material-ele/guia/recursos-ele-gratis) reúne lo gratuito por tipo. Las otras guías de esta serie son [cómo enseñar por y para](/material-ele/guia/como-ensenar-por-y-para), [cómo enseñar ser y estar](/material-ele/guia/como-ensenar-ser-y-estar) y [cómo enseñar el indefinido y el imperfecto](/material-ele/guia/como-ensenar-indefinido-e-imperfecto)." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseña gustar?", answer: "Desde A1, con me gusta, me gustan y me encanta con nombres e infinitivos. En A2 se amplía a la tercera persona y a verbos como interesar, doler y faltar. En B1 llega me gusta que + subjuntivo." },
      { question: "¿Cuál es la mejor forma de explicar gustar?", answer: "Con la idea de que la cosa es el sujeto: en «me gusta el café», el café produce algo en la persona. Por eso el verbo concuerda con la cosa y la persona va con me, te, le, nos, os o les." },
      { question: "¿Por qué los alumnos dicen «yo gusto»?", answer: "Porque en muchas lenguas la persona es el sujeto del verbo equivalente. La solución más eficaz es la pregunta «¿qué es lo que gusta?», que obliga a buscar el sujeto real de la frase." },
      { question: "¿Hay una clase gratis de gustar?", answer: "En Material ELE hay fichas, un ejercicio con soluciones y preguntas de conversación de gustar, todo gratis y sin registro. La clase interactiva de A1 está en PRO y tiene vista previa." },
    ],
    related: ["gustar", "pronombres-de-objeto", "a1", "a2"],
  },
  {
    slug: "como-ensenar-pronombres-de-objeto",
    path: `${GUIAS_PATH}/como-ensenar-pronombres-de-objeto`,
    title: "Cómo enseñar los pronombres de objeto en ELE: lo, la, le, se lo",
    description:
      "Cómo enseñar los pronombres de objeto directo e indirecto: qué va en cada nivel, cómo explicar «se lo», errores típicos, actividades y fichas con soluciones.",
    h1: "Cómo enseñar los pronombres de objeto directo e indirecto en ELE",
    kicker: "Guía para profesores de ELE",
    intro:
      "Lo, la, le, se lo: los pronombres de objeto son cortos, se parecen entre sí y cambian de lugar según el verbo. Por eso muchos alumnos los entienden en la explicación y los evitan al hablar: repiten el sustantivo («compré el libro y leí el libro») o dicen «le lo di». Esta guía propone una secuencia concreta de A1 a B1, una forma de explicar cada paso sin tablas eternas, los errores que vas a ver en cada etapa y las clases, fichas y ejercicios de Material ELE para trabajarlos.",
    keywords: ["cómo enseñar los pronombres de objeto", "pronombres de objeto directo e indirecto ELE", "actividades pronombres de objeto", "ejercicios lo la le", "se lo ELE", "pronombres átonos ELE", "fichas pronombres de objeto"],
    published: "2026-11-13",
    lessonIds: [106, 363, 364, 365, 422, 481, 332],
    sections: [
      {
        id: "idea",
        title: "La idea que ordena todo: el pronombre evita repetir",
        blocks: [
          { type: "p", text: "Antes de hablar de objeto directo e indirecto, el alumno necesita ver para qué sirve un pronombre: **para no repetir algo que los dos ya conocemos**. «¿Tienes las llaves? Sí, las tengo» suena natural; «sí, tengo las llaves» suena a libro de texto. Si la clase empieza por esa necesidad, la terminología llega después y pesa menos." },
          { type: "p", text: "Dos preguntas bastan para elegir el pronombre en los niveles iniciales: **¿qué?** para la cosa (lo, la, los, las) y **¿a quién?** para la persona que recibe (me, te, le, nos, os, les). «Compro flores (¿qué?) a mi madre (¿a quién?)» se convierte en «las compro» o «le compro flores»." },
          { type: "p", text: "La página de [pronombres de objeto](/material-ele/pronombres-de-objeto) de Material ELE resume el sistema con ejemplos listos para proyectar, y el tema de [gramática de pronombres de objeto](/material-ele/gramatica/pronombres-de-objeto) reúne todas las clases por nivel." },
        ],
      },
      {
        id: "secuencia",
        title: "La secuencia: qué enseñar en cada nivel",
        blocks: [
          { type: "p", text: "El error más común es presentar el objeto directo, el indirecto, la combinación «se lo» y la posición con infinitivo en la misma semana. Funciona mejor un paso por clase, y no avanzar hasta que el anterior sale sin pensar. Esta es la secuencia de las clases de gramática de SpanishCue:" },
        ],
        subsections: [
          {
            title: "A1: lo, la, los, las para no repetir",
            blocks: [
              { type: "ol", items: [
                "**Objeto directo e indirecto, primera vuelta**: [ficha de evitar repeticiones](/material-ele/ficha/la-estacion-de-los-dos-destinos). «¿El billete? Lo tengo». Siempre con el pronombre delante del verbo conjugado.",
                "**Me, te, le con gustar**: la clase de [gustar y encantar](/gramatica/gustar-y-encantar) deja practicados los pronombres de persona antes de llamarlos «indirectos».",
                "**A mí, a ti, conmigo**: [ficha de pronombres tras preposición](/material-ele/ficha/pronombres-tras-preposicion), para no mezclarlos con me y te.",
              ] },
            ],
          },
          {
            title: "A2: le y les, se lo y la posición",
            blocks: [
              { type: "p", text: "A2 es el nivel de los pronombres. Tres clases, en este orden: la ficha de [objeto indirecto: le, les, me, te, nos](/material-ele/ficha/objeto-indirecto-le-les-me-te), la de [dos pronombres: se lo, me lo, te la](/material-ele/ficha/dos-pronombres-se-lo-me-lo) y la de [posición con infinitivo e imperativo](/material-ele/ficha/posicion-de-pronombres-con-infinitivo-e): «voy a comprarlo» o «lo voy a comprar», «dámelo». La página de [pronombres de objeto en A2](/material-ele/gramatica/pronombres-de-objeto/a2) las ordena." },
              { type: "p", text: "La posición con imperativo se apoya en el material de [imperativo](/material-ele/imperativo), que incluye una clase de imperativo afirmativo: conviene que el alumno domine «compra», «pon» y «di» antes de pegarles un pronombre." },
            ],
          },
          {
            title: "B1: orden y combinaciones más largas",
            blocks: [
              { type: "p", text: "En B1 se consolida con la ficha de [orden de pronombres y clíticos](/material-ele/ficha/orden-de-pronombres-y-cliticos-mas): perífrasis, gerundio («estoy leyéndolo»), imperativo negativo («no me lo digas») y verbos pronominales con objeto («se me olvidó»)." },
            ],
          },
          {
            title: "B2 y C1: duplicación, foco y leísmo",
            blocks: [
              { type: "p", text: "En los niveles altos el tema deja de ser la forma y pasa a ser el uso: la ficha de [redundancia, duplicación y foco](/material-ele/ficha/pronombres-redundancia-duplicacion-y-foco) explica «a Juan le di el libro» y «el libro lo compré ayer», y la clase de [leísmo, laísmo y loísmo](/gramatica/pronombres-atonos-leismo-laismo-loismo-y) trabaja la variación entre países. La página de [pronombres de objeto en C1](/material-ele/gramatica/pronombres-de-objeto/c1) reúne ese material." },
            ],
          },
        ],
      },
      {
        id: "explicar",
        title: "Cómo explicar «se lo» y la posición sin tablas eternas",
        blocks: [
          { type: "p", text: "Tres técnicas que funcionan mejor que la tabla completa:" },
          { type: "ol", items: [
            "**Tarjetas que se mueven.** Escribe la frase en tarjetas: «Doy · el libro · a Ana». Cambia «el libro» por «lo» y «a Ana» por «le», y mueve las dos delante del verbo. El alumno ve el orden: primero la persona, después la cosa.",
            "**Le + lo no existe.** Presenta «se lo» como una regla de sonido, sin más teoría: le lo y les lo no se dicen; le y les cambian a se. Una sola línea en la pantalla y diez frases de práctica.",
            "**Dos lugares, nunca en el medio.** Con dos verbos, el pronombre va delante del primero o pegado al segundo: «lo quiero ver» o «quiero verlo». Nunca «quiero lo ver». Pide siempre las dos versiones.",
          ] },
          { type: "p", text: "Las clases interactivas siguen este orden: teoría en pantalla, ejemplos con contraste, práctica guiada, audio y una producción final. El formato está explicado en [clases de gramática en vivo](/material-ele/formatos/clases-de-gramatica-en-vivo)." },
        ],
      },
      {
        id: "errores",
        title: "Los errores típicos en cada etapa",
        blocks: [
          { type: "p", text: "Saber qué error va a aparecer ayuda a corregirlo sin cortar la conversación:" },
          { type: "ul", items: [
            "**Repetir el sustantivo.** «Compré el libro y leí el libro». No es un error de forma, pero indica que el alumno evita el pronombre. Solución: preguntas cortas que obligan a usarlo: «¿y lo leíste?».",
            "**«Le lo di».** La combinación que no existe. Solución: la regla de sonido y práctica oral rápida con se lo, se la, se los, se las.",
            "**«Quiero lo comprar».** El pronombre en el medio. Solución: las dos versiones correctas en la pantalla y el gesto de moverlo al principio o al final.",
            "**«Lo di el libro a Ana».** Confunde directo e indirecto. Solución: las dos preguntas, ¿qué? y ¿a quién?, antes de elegir.",
            "**«Dame lo».** Separado o sin tilde en el imperativo. Solución: escribir dámelo, dímelo y póntelo como palabras enteras.",
            "**Le por lo.** «Le vi ayer» por «lo vi ayer»: es leísmo, aceptado en parte de España para personas. Conviene explicarlo como variación y no corregirlo como error grave.",
          ] },
          { type: "p", text: "El [ejercicio de pronombres de objeto](/ejercicios-de-pronombres) practica estos puntos con soluciones, y el [ejercicio de A2](/material-ele/ejercicio/a2) los mezcla con el resto del nivel. La guía [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) propone tres formas de corregirlos sin bloquear al alumno." },
        ],
      },
      {
        id: "practica",
        title: "Actividades para practicar los pronombres de objeto",
        blocks: [
          { type: "p", text: "La práctica controlada fija la forma; la conversación fija el reflejo de no repetir. Actividades que funcionan en clase individual y en grupo:" },
          { type: "ul", items: [
            "**¿Con pronombre o sin pronombre?** La actividad [con pronombre o sin pronombre](/material-ele/actividad/con-pronombre-o-sin-pronombre): el alumno decide cuándo suena natural repetir y cuándo no.",
            "**¿Dónde va el pronombre?** La actividad [dónde va el pronombre](/material-ele/actividad/donde-va-el-pronombre): frases con dos verbos y dos posiciones posibles.",
            "**La maleta.** «¿Llevas el pasaporte? Sí, lo llevo. ¿Y las gafas? No, no las llevo». Preguntas rápidas con objetos reales de un viaje.",
            "**¿A quién se lo regalas?** Cinco objetos y cinco personas de la vida del alumno: «el libro se lo regalo a mi hermana».",
            "**Órdenes en la cocina.** Una receta con imperativo: córtala, ponlo, añádeselo. Sirve para la posición y la tilde.",
          ] },
          { type: "p", text: "Hay más dinámicas en el [banco de actividades](/material-ele/actividades) y preguntas listas para el nivel en [preguntas de conversación de A2](/material-ele/preguntas/a2) y de [B1](/material-ele/preguntas/b1). Si prefieres material para imprimir, en [fichas de gramática](/material-ele/fichas) hay una ficha por clase, con soluciones." },
        ],
      },
      {
        id: "clase-ejemplo",
        title: "Una clase de 45 minutos de ejemplo (A2, se lo)",
        blocks: [
          { type: "p", text: "Para la primera clase de dos pronombres en A2, con le y lo ya trabajados por separado:" },
          { type: "ol", items: [
            "**Entrada (5 minutos):** «¿Qué regalaste la última vez? ¿A quién?». Respuestas libres; el profesor reformula con se lo y se la sin explicarlo todavía.",
            "**Contraste (10 minutos):** las tarjetas que se mueven y la regla de sonido: le lo no existe, se dice se lo.",
            "**Práctica (20 minutos):** la ficha de [dos pronombres](/material-ele/ficha/dos-pronombres-se-lo-me-lo), con los ejercicios en pantalla compartida y corrección inmediata.",
            "**Producción (10 minutos):** el alumno reparte cinco objetos de su casa entre familiares y amigos, y explica a quién se los da y por qué.",
          ] },
          { type: "p", text: "Si la clase es por videollamada, la guía [cómo dar clases de español online](/material-ele/guia/como-dar-clases-de-espanol-online) explica cómo preparar la pantalla; si tienes poco tiempo, [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido) da el paso a paso." },
        ],
      },
      {
        id: "gratis",
        title: "Qué material de pronombres es gratis",
        blocks: [
          { type: "p", text: "Se abren gratis y sin registro todas las fichas de esta guía, el ejercicio de pronombres de objeto y las dos actividades del banco. Las clases interactivas de [gustar y encantar](/gramatica/gustar-y-encantar), la de imperativo afirmativo que está en [imperativo](/material-ele/imperativo), la de [leísmo, laísmo y loísmo](/gramatica/pronombres-atonos-leismo-laismo-loismo-y) y las de pronombres de A2 y B1 forman parte de la suscripción, cuyos detalles están en [precios](/pricing), y cada una tiene su ficha abierta." },
          { type: "p", text: "Para preparar el resto del nivel, la página de [A2](/material-ele/a2) ordena todo el material, y la guía [recursos ELE gratis](/material-ele/guia/recursos-ele-gratis) reúne lo gratuito por tipo. Las otras guías de esta serie son [cómo enseñar gustar](/material-ele/guia/como-ensenar-gustar), [cómo enseñar por y para](/material-ele/guia/como-ensenar-por-y-para) y [cómo enseñar ser y estar](/material-ele/guia/como-ensenar-ser-y-estar)." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseñan los pronombres de objeto?", answer: "Lo, la, los y las aparecen en A1 para evitar repeticiones. En A2 se trabajan le y les, la combinación se lo y la posición con infinitivo e imperativo. En B1 se consolidan el orden y las combinaciones largas, y en B2 y C1 llegan la duplicación y el leísmo." },
      { question: "¿Cómo se explica «se lo»?", answer: "Como una regla de sonido: le lo y les lo no se dicen, así que le y les cambian a se delante de lo, la, los y las. Funciona mejor una línea en la pantalla y mucha práctica oral que una explicación larga." },
      { question: "¿Dónde va el pronombre con dos verbos?", answer: "Delante del verbo conjugado o pegado al infinitivo o al gerundio: «lo quiero ver» o «quiero verlo». Nunca en el medio. Con imperativo afirmativo va siempre pegado: «dámelo»." },
      { question: "¿Hay material gratis para practicar los pronombres de objeto?", answer: "Sí. En Material ELE de SpanishCue hay fichas con soluciones, un ejercicio y dos actividades de pronombres de objeto, todo sin registro. Las clases interactivas de gustar, de imperativo afirmativo y de leísmo, laísmo y loísmo están en PRO y tienen vista previa." },
    ],
    related: ["pronombres-de-objeto", "gustar", "imperativo", "a2"],
  },
  {
    slug: "como-ensenar-el-preterito-perfecto",
    path: `${GUIAS_PATH}/como-ensenar-el-preterito-perfecto`,
    title: "Cómo enseñar el pretérito perfecto en ELE: secuencia y actividades",
    description:
      "Cómo enseñar el pretérito perfecto: la idea que lo une al presente, participios irregulares, marcadores, contraste con el indefinido, errores y actividades.",
    h1: "Cómo enseñar el pretérito perfecto en ELE: de «hoy he…» al contraste con el indefinido",
    kicker: "Guía para profesores de ELE",
    intro:
      "El pretérito perfecto suele ser el primer pasado que ve un alumno, y parece fácil: haber más participio. Los problemas llegan después: «he escribido», «ha hecho» sin saber cuándo usarlo, «hoy he ido» mezclado con «ayer he ido». Esta guía propone una secuencia concreta para A2, una forma de explicar para qué sirve sin depender de listas de marcadores, los errores que vas a ver y las clases, fichas y ejercicios de Material ELE para trabajarlo.",
    keywords: ["cómo enseñar el pretérito perfecto", "pretérito perfecto ELE", "actividades pretérito perfecto", "ejercicios pretérito perfecto", "participios irregulares ELE", "pretérito perfecto o indefinido", "alguna vez has"],
    published: "2026-11-14",
    lessonIds: [141, 346, 351, 142, 350, 149],
    sections: [
      {
        id: "idea",
        title: "La idea que ordena todo: un pasado que toca el presente",
        blocks: [
          { type: "p", text: "Antes de la tabla de haber, el alumno necesita saber para qué sirve este tiempo. La imagen más útil es esta: **el pretérito perfecto habla de algo pasado dentro de un tiempo que todavía no ha terminado**. «Hoy he desayunado tarde» funciona porque hoy sigue abierto. «Este año ha viajado mucho» funciona porque el año no se ha acabado. Y «¿has estado en México?» funciona porque la vida de la persona sigue." },
          { type: "p", text: "Con esa idea, los marcadores dejan de ser una lista para memorizar. Hoy, esta semana, este mes, alguna vez, nunca, ya y todavía no comparten lo mismo: **el periodo incluye el momento en que hablamos**. Si el alumno entiende eso, puede decidir solo con marcadores que no ha visto antes." },
          { type: "p", text: "La página de [pretérito perfecto](/material-ele/preterito-perfecto) de Material ELE resume el tiempo con actividades listas para usar, y el tema de [gramática del pretérito perfecto](/material-ele/gramatica/preterito-perfecto) reúne todas las clases por nivel." },
        ],
      },
      {
        id: "secuencia",
        title: "La secuencia: qué enseñar y en qué orden",
        blocks: [
          { type: "p", text: "El pretérito perfecto se trabaja sobre todo en A2, y cada paso necesita producción oral antes de pasar al siguiente. Este orden evita mezclar forma y uso en la misma clase." },
        ],
        subsections: [
          {
            title: "Paso 1: la forma con participios regulares",
            blocks: [
              { type: "p", text: "Empieza con el presente de haber y participios regulares de verbos que el alumno ya usa: hablar, comer, vivir, trabajar, estudiar. El contexto natural es el día de hoy: «¿qué has hecho hoy?». Dos reglas bastan: **haber no se separa del participio** («no he comido», nunca «he no comido») y **el participio no cambia** («ella ha llegado», no «ha llegada»)." },
              { type: "p", text: "La clase de [participios regulares e irregulares frecuentes](/material-ele/ficha/participios-frecuentes) trabaja justo este paso con las tareas del día, y la de [pretérito perfecto: contar experiencias y novedades](/material-ele/ficha/preterito-perfecto-compuesto-indicativo) lo lleva a una conversación completa." },
            ],
          },
          {
            title: "Paso 2: los participios irregulares que más se usan",
            blocks: [
              { type: "p", text: "No presentes los irregulares como una lista de quince. Empieza con los seis que aparecen en cualquier conversación: **hecho, dicho, visto, escrito, puesto y vuelto**. Después añade abierto, roto y muerto cuando el tema los pida." },
              { type: "ol", items: [
                "Presenta cada participio dentro de una pregunta real: «¿qué has hecho este fin de semana?», «¿has visto alguna película esta semana?».",
                "Haz que el alumno pregunte a su vez: la forma se fija cuando la usa para obtener información.",
                "Recicla los irregulares en las clases siguientes, tres o cuatro minutos al empezar.",
              ] },
              { type: "p", text: "La actividad [Participios a la carta](/material-ele/actividad/participios-a-la-carta) del banco convierte este paso en un juego corto, sin preparación." },
            ],
          },
          {
            title: "Paso 3: experiencias con «alguna vez» y «nunca»",
            blocks: [
              { type: "p", text: "Es el uso que más conversación da. «¿Alguna vez has…?» permite que el alumno hable de su vida con una sola estructura, y la respuesta abre el camino a contar más: dónde, con quién, cómo estuvo. La actividad [¿Alguna vez has…?](/material-ele/actividad/alguna-vez-has) trae preguntas, frases de apoyo y una forma de corregir." },
            ],
          },
          {
            title: "Paso 4: «ya» y «todavía no»",
            blocks: [
              { type: "p", text: "Con una lista de tareas, el alumno dice qué ha hecho ya y qué no ha hecho todavía. Es un contexto muy claro porque la lista sigue abierta: lo que falta se puede hacer. La actividad [Hoy ya, hoy todavía no](/material-ele/actividad/hoy-ya-hoy-todavia-no) sirve para una clase individual por videollamada o para parejas." },
            ],
          },
          {
            title: "Paso 5: el contraste con el indefinido",
            blocks: [
              { type: "p", text: "Solo cuando el perfecto sale con soltura conviene presentar el indefinido al lado. La pregunta que ordena el contraste es la misma idea del principio: **¿el periodo sigue abierto o ya terminó?** «Esta semana ha trabajado mucho» frente a «la semana pasada trabajó mucho». El tema de [contraste de pasados](/material-ele/gramatica/contraste-de-pasados) reúne las clases para esta etapa, y el [pretérito indefinido](/material-ele/gramatica/preterito-indefinido) tiene las suyas." },
            ],
          },
        ],
      },
      {
        id: "variedades",
        title: "España y América: qué decir sobre la variación",
        blocks: [
          { type: "p", text: "Muchos profesores evitan el tema, pero el alumno lo va a oír. En buena parte de España se dice «hoy ha llovido mucho»; en gran parte de América, «hoy llovió mucho». Las dos formas son correctas. Lo honesto es contarlo pronto y con calma: **el alumno debe reconocer las dos y elegir una con coherencia**, la de su profesor o la del lugar donde va a usar el español." },
          { type: "ul", items: [
            "Si enseñas la norma peninsular, mantén la regla del periodo abierto y avisa de que en América oirá el indefinido con «hoy».",
            "Si enseñas una variedad americana, presenta el perfecto para experiencias («¿has estado en…?», «nunca he probado…») y para lo que sigue vigente, y usa el indefinido para lo demás.",
            "En los dos casos, no corrijas como error lo que es otra variedad: pregunta al alumno dónde lo oyó.",
          ] },
          { type: "p", text: "La clase [perfecto e indefinido: variación regional](/material-ele/ficha/perfecto-e-indefinido-variacion) trabaja este punto en A2 con ejemplos de las dos orillas, y en niveles altos existe la ficha sobre la [variación regional del pasado perfecto](/material-ele/ficha/variacion-regional-del-pasado-perfecto-y)." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos y cómo corregirlos",
        blocks: [
          { type: "p", text: "Estos son los errores que aparecen en casi todos los grupos, con una corrección que funciona mejor que repetir la regla." },
          { type: "ul", items: [
            "**«He escribido», «ha hacido».** Regulariza el participio. Corrección: no expliques de nuevo; pregunta «¿escribido o…?» y deja que se corrija solo. Vuelve a los seis irregulares al empezar la clase siguiente.",
            "**«He no comido», «he ya terminado».** Separa haber del participio, como en otras lenguas. Corrección: escribe haber y el participio dentro de un mismo recuadro; nada entra ahí.",
            "**«Ella ha llegada».** Concuerda el participio como si fuera un adjetivo. Corrección: contrasta «la puerta está abierta» (adjetivo, cambia) con «ha abierto la puerta» (tiempo verbal, no cambia).",
            "**«Ayer he ido al cine».** Usa el perfecto con un periodo cerrado. Corrección: «¿ayer sigue abierto o terminó?». Es la misma pregunta de siempre, y por eso conviene enseñarla desde el primer día.",
            "**«Tengo comido».** Usa tener en lugar de haber por influencia de su lengua. Corrección: tener es para lo que posees; haber, para formar el tiempo.",
          ] },
          { type: "p", text: "Para practicar con corrección inmediata, el [ejercicio de pretérito perfecto con soluciones](/material-ele/ejercicio/preterito-perfecto) se puede proyectar o mandar como tarea, y en [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) hay más del mismo nivel." },
        ],
      },
      {
        id: "actividades",
        title: "Actividades que hacen hablar",
        blocks: [
          { type: "p", text: "El pretérito perfecto se aprende preguntando y contestando. Estas actividades no necesitan material impreso y funcionan en clases individuales y en grupo." },
          { type: "ol", items: [
            "**Encuentra a alguien que…** Cada alumno recibe cinco experiencias («ha montado a caballo», «ha vivido en otro país») y pregunta hasta encontrar a quien las ha hecho. En clase individual, el alumno adivina cuáles ha hecho el profesor.",
            "**Tres experiencias, una mentira.** El alumno cuenta tres cosas que ha hecho en su vida; una es falsa. Los demás preguntan detalles para descubrirla.",
            "**El día hasta ahora.** A mitad de la clase, cada uno cuenta tres cosas que ha hecho hoy y una que todavía no ha hecho.",
            "**Noticias de la semana.** El alumno trae una novedad personal o del mundo: «esta semana ha pasado algo…». Sirve como calentamiento fijo durante un mes.",
            "**La lista de la vida.** Diez cosas que quiere hacer antes de los cincuenta: marca las que ya ha hecho y explica una.",
          ] },
          { type: "p", text: "Si buscas más ideas con pasos y respuesta modelo, el [banco de actividades](/material-ele/actividades) las ordena por tema y duración, y las [preguntas de conversación de A2](/material-ele/preguntas/a2) incluyen varias con «alguna vez». La guía de [actividades de conversación para adultos](/material-ele/guia/actividades-de-conversacion-en-espanol-para-adultos) propone más formatos para hablar." },
        ],
      },
      {
        id: "clase",
        title: "Una clase de 45 minutos, paso a paso",
        blocks: [
          { type: "p", text: "Este plan sirve para la primera clase de experiencias en A2, cuando el alumno ya conoce la forma con participios regulares." },
          { type: "ol", items: [
            "**Calentamiento (5 min).** «¿Qué has hecho hoy antes de la clase?» Tres frases por alumno, sin corregir todavía.",
            "**Presentación (8 min).** Dos fotos de lugares y la pregunta «¿has estado aquí?». Escribe «alguna vez» y «nunca» y marca que la vida es un periodo abierto.",
            "**Participios irregulares (7 min).** Hecho, dicho, visto, escrito, puesto y vuelto, cada uno dentro de una pregunta.",
            "**Práctica guiada (10 min).** Preguntas en parejas con «¿alguna vez has…?»; quien contesta que sí añade un detalle.",
            "**Producción (12 min).** Tres experiencias, una mentira.",
            "**Cierre (3 min).** Cada alumno dice algo que nunca ha hecho y quiere hacer.",
          ] },
          { type: "p", text: "Cuando el perfecto esté asentado, el paso siguiente es el relato en pasado: la clase gratis de [indefinido e imperfecto](/gramatica/indefinido-e-imperfecto) se abre con una cuenta gratuita, y la guía [cómo enseñar indefinido e imperfecto](/material-ele/guia/como-ensenar-indefinido-e-imperfecto) explica esa etapa. En B1, la misma forma vuelve con el subjuntivo: la ficha del [perfecto de subjuntivo](/material-ele/ficha/preterito-perfecto-subjuntivo) lo usa para reaccionar a lo que ha pasado." },
          { type: "p", text: "Para preparar el resto del nivel, la página de [A2](/material-ele/a2) ordena todo el material, las [fichas de gramática](/material-ele/fichas) se imprimen o se proyectan, y la guía [recursos ELE gratis](/material-ele/guia/recursos-ele-gratis) reúne lo gratuito por tipo." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseña el pretérito perfecto?", answer: "Sobre todo en A2: primero la forma con participios regulares, después los irregulares más frecuentes, las experiencias con alguna vez y nunca, ya y todavía no, y al final el contraste con el indefinido." },
      { question: "¿Cuál es la mejor forma de explicar el pretérito perfecto?", answer: "Con la idea del periodo abierto: se usa para algo pasado dentro de un tiempo que todavía no ha terminado, como hoy, esta semana o la vida de la persona. Así los marcadores se entienden en lugar de memorizarse." },
      { question: "¿Qué participios irregulares conviene enseñar primero?", answer: "Los seis que aparecen en cualquier conversación: hecho, dicho, visto, escrito, puesto y vuelto. Después se añaden abierto, roto y muerto cuando el tema los necesita." },
      { question: "¿Se usa el pretérito perfecto en América?", answer: "Sí, pero menos que en España. En gran parte de América se prefiere el indefinido con hoy o esta semana, y el perfecto se mantiene para experiencias y para lo que sigue vigente. Las dos normas son correctas." },
      { question: "¿Hay material gratis para practicar el pretérito perfecto?", answer: "Sí. En Material ELE hay actividades con pasos y respuesta modelo, un ejercicio con soluciones y preguntas de conversación de A2, todo sin registro, además de muestras de las fichas de cada clase." },
    ],
    related: ["preterito-perfecto", "indefinido-e-imperfecto", "a2", "b1"],
  },
  {
    slug: "como-ensenar-el-imperativo",
    path: `${GUIAS_PATH}/como-ensenar-el-imperativo`,
    title: "Cómo enseñar el imperativo en ELE: secuencia, errores y actividades",
    description:
      "Cómo enseñar el imperativo afirmativo y negativo: qué va primero, tú y usted, pronombres pegados, errores típicos, actividades y una clase interactiva de A2.",
    h1: "Cómo enseñar el imperativo en ELE: de «pasa, siéntate» al imperativo negativo",
    kicker: "Guía para profesores de ELE",
    intro:
      "El imperativo aparece en el aula desde el primer día («escucha», «repite», «abre el libro»), pero cuando llega la hora de enseñarlo se convierte en un bloque de tablas: afirmativo, negativo, tú, usted, irregulares y pronombres. El resultado es conocido: el alumno dice «no come eso», «dame lo» o evita el imperativo y lo cambia todo por «puedes…». Esta guía propone una secuencia concreta de A2 a B1, una forma de presentar cada paso sin tablas eternas, los errores que vas a ver y las clases, fichas y ejercicios de Material ELE para trabajarlo.",
    keywords: ["cómo enseñar el imperativo", "imperativo ELE", "actividades imperativo", "ejercicios imperativo", "imperativo afirmativo y negativo", "imperativo con pronombres", "imperativo para extranjeros"],
    published: "2026-11-15",
    lessonIds: [358, 145, 365, 376, 396, 402],
    sections: [
      {
        id: "idea",
        title: "La idea que ordena todo: el imperativo sirve para cuatro cosas",
        blocks: [
          { type: "p", text: "Muchos alumnos creen que el imperativo es solo para dar órdenes, y por eso les suena brusco y lo evitan. Conviene empezar por ahí: **en español el imperativo se usa todo el tiempo y casi nunca es una orden**. Sirve para invitar («pasa, siéntate»), para dar instrucciones («gira a la derecha»), para aconsejar («prueba el pescado») y para pedir algo con confianza («pásame la sal, por favor»)." },
          { type: "p", text: "Si la clase empieza por esos cuatro usos, el alumno entiende para qué necesita la forma antes de ver la tabla. Y entiende algo más: la cortesía en español no depende de evitar el imperativo, sino del tono, de «por favor» y de elegir bien entre tú y usted." },
          { type: "p", text: "La página de [imperativo](/material-ele/imperativo) de Material ELE resume las formas con actividades listas para usar, y el tema de [gramática del imperativo](/material-ele/gramatica/imperativo) reúne todas las clases por nivel. Las funciones relacionadas tienen página propia: [dar órdenes e instrucciones](/material-ele/funciones/dar-ordenes-e-instrucciones) y [dar consejos y recomendaciones](/material-ele/funciones/dar-consejos-y-recomendaciones)." },
        ],
      },
      {
        id: "secuencia",
        title: "La secuencia: qué enseñar y en qué orden",
        blocks: [
          { type: "p", text: "El imperativo se trabaja sobre todo en A2 y se completa en B1. Este orden separa las dificultades para que cada clase tenga una sola novedad." },
        ],
        subsections: [
          {
            title: "Paso 1: afirmativo de tú con verbos regulares",
            blocks: [
              { type: "p", text: "La forma de tú es la más fácil de todas: **es igual a la tercera persona del presente**. «Él habla» y «habla más despacio»; «ella come» y «come algo». El alumno ya conoce esa forma, así que la clase puede dedicarse a usarla: instrucciones para llegar a un sitio, pasos de una receta, consejos para un amigo que visita la ciudad." },
              { type: "p", text: "La ficha de [imperativo: instrucciones afirmativas y negativas](/material-ele/ficha/imperativo) acompaña este paso, y en [imperativo para A2](/material-ele/gramatica/imperativo/a2) están las clases del nivel." },
            ],
          },
          {
            title: "Paso 2: los ocho irregulares de tú",
            blocks: [
              { type: "p", text: "Son pocos y muy frecuentes: **di, haz, ve, pon, sal, sé, ten y ven**. No hace falta una regla; hace falta oírlos muchas veces dentro de frases útiles." },
              { type: "ol", items: [
                "Presenta cada uno en una frase de la vida real: «ven aquí», «ten cuidado», «pon la mesa», «sal de ahí», «haz la cama», «di la verdad».",
                "Jueguen a «Simón dice» con esas ocho formas: el cuerpo ayuda a fijarlas.",
                "Recíclalos como instrucciones de clase durante las semanas siguientes: «ven a la pizarra», «di otra frase».",
              ] },
            ],
          },
          {
            title: "Paso 3: usted y ustedes",
            blocks: [
              { type: "p", text: "Para usted cambia la vocal: los verbos en -ar toman -e («hable, pase, espere») y los verbos en -er e -ir toman -a («coma, abra, escriba»). Para ustedes se añade una -n. Los contextos naturales son una farmacia, un hotel, una oficina o las indicaciones a un desconocido en la calle. El tema de [registro y cortesía](/material-ele/gramatica/registro-y-cortesia) ayuda a decidir cuándo usar cada tratamiento." },
            ],
          },
          {
            title: "Paso 4: el imperativo negativo",
            blocks: [
              { type: "p", text: "Aquí está la dificultad real, porque para tú la forma cambia: «habla» pero «no hables»; «come» pero «no comas». La explicación más corta es esta: **el negativo de tú es la forma de usted con una -s**. «Hable» pasa a «no hables»; «coma» pasa a «no comas». Si el paso 3 está asentado, el negativo no necesita una tabla nueva." },
              { type: "p", text: "Un buen contexto son las normas: lo que se puede y no se puede hacer en un piso compartido, en un museo o en un parque. La actividad [Las reglas de la casa](/material-ele/actividad/las-reglas-de-la-casa) del banco trabaja exactamente eso." },
            ],
          },
          {
            title: "Paso 5: el imperativo con pronombres",
            blocks: [
              { type: "p", text: "La regla tiene dos mitades y conviene verlas juntas: **en afirmativo, el pronombre va pegado detrás («dímelo», «siéntate», «cómpralo»); en negativo, va delante y separado («no me lo digas», «no te sientes», «no lo compres»)**. La tilde aparece porque la palabra se alarga, y es mejor mostrarla que explicarla." },
              { type: "p", text: "La ficha sobre la [posición de pronombres con infinitivo e imperativo](/material-ele/ficha/posicion-de-pronombres-con-infinitivo-e) trabaja este paso, y la guía [cómo enseñar los pronombres de objeto](/material-ele/guia/como-ensenar-pronombres-de-objeto) explica qué debe saber el alumno antes de llegar aquí." },
            ],
          },
          {
            title: "Paso 6: en B1, la conexión con el subjuntivo",
            blocks: [
              { type: "p", text: "Cuando el alumno llega al presente de subjuntivo descubre que ya conocía sus formas: son las del imperativo de usted y las del negativo. Dilo en voz alta en clase, porque quita miedo al subjuntivo. La ficha de [imperativo y peticiones indirectas con subjuntivo](/material-ele/ficha/imperativo-y-peticiones-indirectas-con-subjuntivo) une los dos temas («ven» frente a «te pido que vengas»), y en el tema de [imperativo](/material-ele/gramatica/imperativo) están todas las clases. La guía [cómo enseñar el subjuntivo](/material-ele/guia/como-ensenar-el-subjuntivo) sigue desde ahí." },
            ],
          },
        ],
      },
      {
        id: "alternativas",
        title: "Otras formas de pedir: cuándo no usar el imperativo",
        blocks: [
          { type: "p", text: "Enseñar el imperativo también es enseñar sus alternativas. El alumno necesita un pequeño abanico para elegir según la situación." },
          { type: "ul", items: [
            "**¿Puedes…? / ¿Podría…?** para pedir un favor a alguien que no tiene obligación de hacerlo.",
            "**Infinitivo** en carteles e instrucciones escritas: «no fumar», «empujar».",
            "**Se impersonal** en recetas y manuales: «se cortan las cebollas», «se añade sal».",
            "**Presente** para instrucciones orales paso a paso: «primero abres la aplicación, después eliges el idioma».",
          ] },
          { type: "p", text: "La ficha del [se impersonal para instrucciones](/material-ele/ficha/se-impersonal-introductorio-instrucciones) cubre el tercer caso. Un ejercicio que funciona bien es dar la misma instrucción de tres maneras y discutir cuál suena mejor en cada situación." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos y cómo corregirlos",
        blocks: [
          { type: "p", text: "Estos errores aparecen en casi todos los grupos. La corrección más eficaz casi nunca es repetir la regla." },
          { type: "ul", items: [
            "**«No come eso», «no habla tan rápido».** Usa la forma afirmativa en el negativo. Corrección: «¿cómo se lo dices a un señor mayor?» («no coma»), y después «ahora añade una -s».",
            "**«Dame lo», «no dímelo».** Coloca mal el pronombre. Corrección: escribe los dos modelos en la pizarra, «dímelo» y «no me lo digas», y deja que el alumno compare antes de repetir.",
            "**«Pone la mesa», «hace la cama».** Regulariza los irregulares de tú. Corrección: vuelve a las ocho formas cortas con un juego de un minuto al empezar la clase.",
            "**«Sientate», «digame».** Olvida la tilde al escribir. Corrección: lee la palabra en voz alta con el acento en otro lugar para que oiga la diferencia.",
            "**«¿Puedes abrir la ventana?» para todo.** Evita el imperativo porque le suena brusco. Corrección: muestra diálogos reales entre amigos y en una tienda, y pide que cuente cuántos imperativos hay.",
          ] },
          { type: "p", text: "Para practicar con corrección inmediata, el [ejercicio de imperativo con soluciones](/material-ele/ejercicio/imperativo) se puede proyectar o mandar como tarea, y en [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) hay más del mismo nivel." },
        ],
      },
      {
        id: "actividades",
        title: "Actividades que hacen hablar",
        blocks: [
          { type: "p", text: "El imperativo se aprende haciendo que alguien haga algo. Estas actividades funcionan en clases individuales por videollamada y en grupo." },
          { type: "ol", items: [
            "**El robot.** Un alumno guía a otro, o al profesor, para dibujar algo o moverse por la sala solo con imperativos. Si la instrucción no es clara, el robot se equivoca.",
            "**La receta en directo.** El alumno explica una receta sencilla paso a paso mientras el profesor finge cocinarla. Está en el banco como [La receta en directo](/material-ele/actividad/la-receta-en-directo).",
            "**Cómo llegar.** Con un mapa compartido en pantalla, el alumno da indicaciones desde un punto a otro: «sigue recto, gira a la izquierda, cruza la plaza».",
            "**Consejos para un viaje.** Un amigo visita la ciudad del alumno: qué ver, qué probar y qué evitar. La actividad [Consejos para un viaje](/material-ele/actividad/consejos-para-un-viaje) trae frases de apoyo y respuesta modelo.",
            "**El cartel.** En parejas, escriben las normas de un lugar inventado (un gimnasio para gatos, una biblioteca nocturna) y las presentan en afirmativo y negativo.",
          ] },
          { type: "p", text: "Si buscas más ideas con pasos y duración, el [banco de actividades](/material-ele/actividades) las ordena por tema, y los [juegos para la clase de español](/material-ele/juegos-para-clase-de-espanol) incluyen varios que se adaptan al imperativo." },
        ],
      },
      {
        id: "clase",
        title: "Una clase de 45 minutos, paso a paso",
        blocks: [
          { type: "p", text: "Este plan sirve para la primera clase de imperativo afirmativo en A2." },
          { type: "ol", items: [
            "**Calentamiento (5 min).** Da instrucciones de clase y pide al alumno que las cumpla: «levanta la mano», «escribe tu nombre», «di una palabra con erre».",
            "**Descubrimiento (8 min).** Muestra un diálogo corto en el que alguien recibe a un invitado. El alumno subraya las formas y nota que son iguales al presente de él o ella.",
            "**Irregulares (7 min).** Las ocho formas cortas, cada una en una frase útil, y una ronda rápida de «Simón dice».",
            "**Práctica guiada (10 min).** Indicaciones con un mapa en pantalla: el profesor sigue la ruta que el alumno dicta.",
            "**Producción (12 min).** La receta en directo o los consejos para un viaje.",
            "**Cierre (3 min).** Cada alumno da un consejo al grupo para aprender español.",
          ] },
          { type: "p", text: "En SpanishCue hay una clase de imperativo afirmativo de A2, con vista previa sin registro desde la página de [imperativo](/material-ele/imperativo#clases), con teoría, audio y práctica para proyectar. Para preparar el resto del nivel, la página de [A2](/material-ele/a2) ordena todo el material, las [fichas de gramática](/material-ele/fichas) se imprimen o se proyectan, y la guía [recursos ELE gratis](/material-ele/guia/recursos-ele-gratis) reúne lo gratuito por tipo." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseña el imperativo?", answer: "Sobre todo en A2: primero el afirmativo de tú, después los irregulares, usted y ustedes, el negativo y los pronombres. En B1 se conecta con el presente de subjuntivo y las peticiones indirectas." },
      { question: "¿Qué se enseña primero, el imperativo afirmativo o el negativo?", answer: "El afirmativo de tú, porque es igual a la tercera persona del presente y el alumno ya la conoce. El negativo llega después de usted, porque el negativo de tú es la forma de usted con una -s." },
      { question: "¿Cómo explicar el imperativo con pronombres?", answer: "Con dos modelos juntos: en afirmativo el pronombre va pegado detrás, como en dímelo o siéntate; en negativo va delante y separado, como en no me lo digas o no te sientes." },
      { question: "¿Cuáles son los imperativos irregulares de tú?", answer: "Ocho formas cortas y muy frecuentes: di, haz, ve, pon, sal, sé, ten y ven. Se aprenden mejor dentro de frases útiles que en una lista." },
      { question: "¿Hay una clase gratis de imperativo?", answer: "En Material ELE hay actividades, un ejercicio con soluciones y fichas de muestra, todo sin registro." },
    ],
    related: ["imperativo", "pronombres-de-objeto", "subjuntivo", "a2"],
  },
  {
    slug: "como-ensenar-los-conectores",
    path: `${GUIAS_PATH}/como-ensenar-los-conectores`,
    title: "Cómo enseñar los conectores en ELE: secuencia de A1 a C1",
    description:
      "Cómo enseñar los conectores en español: qué va en cada nivel, cómo pasar de la lista al uso, errores típicos, actividades para hablar y fichas con soluciones.",
    h1: "Cómo enseñar los conectores en ELE: de «y, pero, porque» al texto argumentativo",
    kicker: "Guía para profesores de ELE",
    intro:
      "Los conectores suelen enseñarse con una lista: de adición, de contraste, de causa, de consecuencia. El alumno la memoriza, y en su siguiente texto aparecen «sin embargo» y «por lo tanto» en cada línea, a veces donde no hay contraste ni consecuencia. El problema no es la lista, es el orden: primero hay que tener dos ideas que unir y después elegir la palabra. Esta guía propone qué conectores trabajar en cada nivel, cómo presentarlos a partir de las ideas, los errores que vas a ver y las clases, fichas y ejercicios de Material ELE para practicarlos.",
    keywords: ["cómo enseñar los conectores", "conectores ELE", "actividades conectores", "ejercicios conectores español", "conectores por niveles", "marcadores del discurso ELE", "conectores argumentativos"],
    published: "2026-11-16",
    lessonIds: [211, 213, 377, 350, 217, 417, 456, 489],
    sections: [
      {
        id: "idea",
        title: "La idea que ordena todo: un conector une dos ideas",
        blocks: [
          { type: "p", text: "Un conector no adorna una frase: **dice qué relación hay entre dos ideas**. Si el alumno no ve la relación, ninguna lista le ayuda. Por eso conviene empezar siempre por las ideas: «Llueve. Salgo a correr.» ¿Qué relación hay? Si es sorprendente, «llueve, pero salgo a correr». Si es la causa, «salgo a correr porque no llueve». La palabra llega al final, como respuesta a una pregunta." },
          { type: "p", text: "Las relaciones que el alumno necesita son pocas y se repiten en todos los niveles: **sumar, oponer, explicar la causa, sacar una consecuencia, ordenar en el tiempo y aclarar**. Lo que cambia de A1 a C1 no son las relaciones, sino el registro y la precisión de las palabras que las expresan: de «pero» a «sin embargo» y a «ahora bien»." },
          { type: "p", text: "La página de [conectores](/material-ele/conectores) de Material ELE resume los grupos con actividades listas para usar, y el tema de [gramática de conectores](/material-ele/gramatica/conectores) reúne todas las clases por nivel." },
        ],
      },
      {
        id: "secuencia",
        title: "La secuencia: qué conectores en cada nivel",
        blocks: [
          { type: "p", text: "Esta progresión sigue el orden en que el alumno necesita unir ideas, de la frase al texto. En cada nivel bastan cinco o seis conectores bien usados." },
        ],
        subsections: [
          {
            title: "A1: y, o, pero, porque, también",
            blocks: [
              { type: "p", text: "En A1 el objetivo es salir de las frases sueltas. Con **y, o, pero, porque y también** el alumno ya puede hablar de sí mismo con algo de hilo: «vivo en Lyon, pero trabajo en Ginebra porque…». Un detalle que conviene enseñar pronto: «porque» responde y «¿por qué?» pregunta." },
            ],
          },
          {
            title: "A2: ordenar y explicar",
            blocks: [
              { type: "p", text: "A2 es el nivel del relato, y el relato necesita orden: **primero, después, luego, al final, entonces, cuando, mientras**. Se añaden **por eso, así que y es que** para explicar. El mejor contexto es contar algo que pasó: un viaje, un día que salió mal, una receta." },
              { type: "p", text: "La ficha de [conectores de secuencia y explicación](/material-ele/ficha/conectores-de-secuencia-y-explicacion) trabaja este paso, y en [conectores para A2](/material-ele/gramatica/conectores/a2) están las clases del nivel. La clase gratis de [indefinido e imperfecto](/gramatica/indefinido-e-imperfecto) da el relato sobre el que practicarlos." },
            ],
          },
          {
            title: "B1: opinar y matizar",
            blocks: [
              { type: "p", text: "En B1 el alumno empieza a defender una opinión, y para eso necesita **además, incluso, en cambio, sin embargo, aunque, ya que, como y por lo tanto**. Aquí aparece la diferencia entre conectores que van dentro de la frase («aunque llueve, salgo») y conectores que van después de una pausa («Llueve. Sin embargo, salgo»)." },
              { type: "p", text: "Para este nivel sirven la ficha de [conectores argumentativos](/material-ele/ficha/conectores-argumentativos-ademas-incluso-en-cambio), la de [causales con ya que, puesto que y como](/material-ele/ficha/causales-ya-que-puesto-que-como) y la de [consecutivas con así que y por eso](/material-ele/ficha/consecutivas-asi-que-por-eso-de). Las clases están en [conectores para B1](/material-ele/gramatica/conectores/b1)." },
            ],
          },
          {
            title: "B2: conceder, objetar y organizar una exposición",
            blocks: [
              { type: "p", text: "B2 pide textos y exposiciones orales con estructura. Entran los organizadores (**en primer lugar, por un lado, por otro, en conclusión**) y los conectores de concesión y objeción (**a pesar de que, si bien, no obstante, de todos modos**). El trabajo ya no es entender cada conector, sino no repetir siempre el mismo." },
              { type: "p", text: "Las fichas de [concesión y objeción](/material-ele/ficha/conectores-de-concesion-y-objecion) y de [exposición y refutación](/material-ele/ficha/conectores-para-exposicion-y-refutacion) cubren este nivel, junto con las clases de [conectores para B2](/material-ele/gramatica/conectores/b2) y el tema de [oraciones concesivas](/material-ele/gramatica/oraciones-concesivas)." },
            ],
          },
          {
            title: "C1: reformular y restringir",
            blocks: [
              { type: "p", text: "En C1 el alumno afina: **es decir, o sea, mejor dicho, a saber** para reformular, y **ahora bien, con todo, eso sí** para restringir lo que acaba de decir. También aprende a notar el registro: «o sea» es de conversación y «a saber» es de texto formal. La ficha de [conectores de reformulación](/material-ele/ficha/conectores-de-reformulacion-es-decir-a) y la de [contraargumentativos y restrictivos](/material-ele/ficha/conectores-contraargumentativos-y-restrictivos) trabajan estos matices." },
            ],
          },
        ],
      },
      {
        id: "presentar",
        title: "Cómo presentarlos: de las ideas a la palabra",
        blocks: [
          { type: "p", text: "Esta rutina funciona en cualquier nivel y evita que el conector se convierta en un adorno." },
          { type: "ol", items: [
            "**Dos ideas sin unir.** Escribe dos frases separadas que el alumno entienda sin esfuerzo.",
            "**La pregunta.** «¿La segunda idea suma, se opone, explica o es una consecuencia?» El alumno decide antes de ver ninguna palabra.",
            "**El conector.** Presenta dos opciones para esa relación, una ya conocida y una nueva: «pero» y «sin embargo».",
            "**El lugar y la puntuación.** Muestra dónde va cada una y si lleva coma o punto delante.",
            "**El cambio.** Cambia una de las ideas y pregunta si el conector todavía sirve. Si la relación cambia, la palabra cambia.",
          ] },
          { type: "p", text: "Con textos, el camino inverso también ayuda: quita los conectores de un texto corto y pide al alumno que lo lea. Lo que se pierde al quitarlos es exactamente lo que el conector aportaba." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos y cómo corregirlos",
        blocks: [
          { type: "p", text: "Estos son los errores más frecuentes, con una corrección que funciona mejor que volver a la lista." },
          { type: "ul", items: [
            "**Un conector en cada frase.** El texto parece un ejercicio. Corrección: pide que tache la mitad y lea de nuevo; muchas relaciones se entienden sin palabra.",
            "**«Sin embargo» sin contraste.** Usa el conector porque suena formal. Corrección: «¿qué dos ideas se oponen aquí?». Si no las encuentra, el conector sobra.",
            "**«Porque» al principio en lugar de «como».** «Porque llovía, no salimos.» Corrección: cuando la causa va primero, el español prefiere «como»: «como llovía, no salimos».",
            "**«Aunque» y «pero» juntos.** «Aunque estaba cansado, pero fue.» Corrección: una sola marca de contraste por frase; que elija una.",
            "**Registro mezclado.** «O sea» en un correo formal o «no obstante» en un mensaje a un amigo. Corrección: clasificar los conectores conocidos en dos columnas, conversación y texto formal.",
            "**Puntuación.** «Llueve sin embargo salgo.» Corrección: leer en voz alta y marcar la pausa; donde hay pausa larga, hay punto o punto y coma.",
          ] },
          { type: "p", text: "Para practicar con corrección inmediata, el [ejercicio de conectores con soluciones](/material-ele/ejercicio/conectores) se puede proyectar o mandar como tarea, y en [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) hay más por nivel." },
        ],
      },
      {
        id: "actividades",
        title: "Actividades que hacen hablar",
        blocks: [
          { type: "p", text: "Los conectores se suelen practicar por escrito, pero se fijan hablando. Estas actividades no necesitan material impreso." },
          { type: "ol", items: [
            "**Ordena el desastre.** Los hechos de un mal día aparecen desordenados; el alumno los cuenta en orden usando primero, después, entonces y al final. Está en el banco como [Ordena el desastre](/material-ele/actividad/ordena-el-desastre).",
            "**Sí, pero…** Un alumno da una opinión y el siguiente debe aceptarla en parte y añadir una objeción. La actividad [Sí, pero...](/material-ele/actividad/si-pero) trae frases de apoyo.",
            "**La cadena.** Cada alumno continúa la frase del anterior con el conector que le toca en una tarjeta: además, en cambio, por eso, aunque.",
            "**El mismo hecho, tres relaciones.** Con dos ideas fijas («estudia mucho» y «suspende»), el alumno construye tres frases con tres conectores distintos y explica qué cambia.",
            "**Un minuto con estructura.** El alumno habla un minuto sobre un tema con tres organizadores obligatorios: por un lado, por otro, en conclusión.",
          ] },
          { type: "p", text: "Para llevar los conectores a la conversación, las páginas de [expresar opinión](/material-ele/funciones/expresar-opinion) y de [argumentar y debatir](/material-ele/funciones/argumentar-y-debatir) reúnen clases por nivel, y el [banco de actividades](/material-ele/actividades) ordena más ideas por tema y duración." },
        ],
      },
      {
        id: "clase",
        title: "Una clase de 45 minutos, paso a paso",
        blocks: [
          { type: "p", text: "Este plan sirve para una clase de B1 sobre conectores de contraste." },
          { type: "ol", items: [
            "**Calentamiento (5 min).** Dos frases en la pizarra sobre la ciudad del alumno, una positiva y una negativa. «¿Cómo las unimos?»",
            "**Descubrimiento (8 min).** Un texto corto de opinión con pero, sin embargo, aunque y en cambio. El alumno subraya y dice qué ideas se oponen en cada caso.",
            "**Forma (7 min).** Dónde va cada conector y qué puntuación lleva. Dos columnas: dentro de la frase y después de pausa.",
            "**Práctica guiada (10 min).** El mismo hecho, tres relaciones, en parejas o con el profesor.",
            "**Producción (12 min).** Sí, pero…, con temas que le importen al alumno.",
            "**Cierre (3 min).** Cada alumno dice una frase sobre su semana con «aunque».",
          ] },
          { type: "p", text: "Para preparar el resto del nivel, la página de [B1](/material-ele/b1) ordena todo el material, las [fichas de gramática](/material-ele/fichas) se imprimen o se proyectan, y la guía [recursos ELE gratis](/material-ele/guia/recursos-ele-gratis) reúne lo gratuito por tipo. Si el alumno ya escribe textos largos, la guía [cómo enseñar el subjuntivo](/material-ele/guia/como-ensenar-el-subjuntivo) cubre las concesivas con «aunque» y subjuntivo." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseñan los conectores?", answer: "En todos. En A1 bastan y, o, pero, porque y también; en A2 se añaden los de orden y explicación; en B1 los de opinión y matiz; en B2 los de concesión y los organizadores; en C1 los de reformulación y restricción." },
      { question: "¿Cómo enseñar los conectores sin una lista?", answer: "Partiendo de dos ideas sin unir y preguntando qué relación hay entre ellas: sumar, oponer, causa o consecuencia. El conector se presenta después, como respuesta a esa pregunta." },
      { question: "¿Cuál es el error más frecuente con los conectores?", answer: "Usar demasiados o usarlos sin la relación que expresan, sobre todo sin embargo y por lo tanto. Se corrige pidiendo al alumno que señale las dos ideas que el conector une." },
      { question: "¿Qué diferencia hay entre pero y sin embargo?", answer: "Los dos oponen ideas. Pero va dentro de la frase y es de cualquier registro; sin embargo va después de una pausa, con punto o punto y coma delante, y es más formal." },
      { question: "¿Hay material gratis para practicar conectores?", answer: "Sí. En Material ELE hay actividades con pasos y respuesta modelo, un ejercicio con soluciones y muestras de las fichas de cada clase, todo sin registro." },
    ],
    related: ["conectores", "subjuntivo", "b1", "b2"],
  },
  {
    slug: "como-ensenar-el-futuro",
    path: `${GUIAS_PATH}/como-ensenar-el-futuro`,
    title: "Cómo enseñar el futuro en español (ELE): secuencia de A1 a B2",
    description:
      "Cómo enseñar el futuro en ELE: ir a + infinitivo, presente y futuro simple, irregulares, probabilidad, errores típicos, actividades y fichas con soluciones.",
    h1: "Cómo enseñar el futuro en ELE: de «voy a» a «serán las diez»",
    kicker: "Guía para profesores de ELE",
    intro:
      "El futuro simple parece el tiempo más fácil del español: una sola serie de terminaciones para las tres conjugaciones y doce irregulares. Y sin embargo el alumno que lo acaba de aprender dice «mañana iré al cine con Ana» donde un hablante diría «mañana voy al cine con Ana». La dificultad no está en la forma, sino en la elección: el español habla del futuro con tres formas, y además usa el futuro simple para suponer cosas del presente. Esta guía propone en qué orden enseñarlas, cómo presentar cada una, los errores que vas a ver y las clases, fichas y ejercicios de Material ELE para practicarlas.",
    keywords: ["cómo enseñar el futuro", "futuro simple ELE", "actividades futuro simple", "ir a + infinitivo ELE", "futuro de probabilidad", "ejercicios futuro español", "futuro irregular español"],
    published: "2026-11-17",
    lessonIds: [339, 144, 356, 402, 398, 461, 153],
    sections: [
      {
        id: "idea",
        title: "La idea que ordena todo: tres formas para un solo futuro",
        blocks: [
          { type: "p", text: "Para hablar de mañana, el español elige entre **ir a + infinitivo**, el **presente** y el **futuro simple**. Las tres son correctas y las tres hablan del futuro. Lo que cambia es cómo ve el hablante lo que dice: una intención ya tomada, algo ya organizado o una predicción que todavía no depende de nadie." },
          { type: "ul", items: [
            "**«Voy a llamar a Ana.»** Intención o plan: la decisión ya está tomada.",
            "**«Mañana como con Ana.»** Algo acordado, casi de agenda, siempre con un marcador de tiempo.",
            "**«Ana llegará tarde.»** Predicción, promesa o suposición: nadie lo ha organizado.",
          ] },
          { type: "p", text: "Si el alumno entiende este mapa antes de conjugar nada, el futuro simple llega como una pieza más y no como «el futuro verdadero» que sustituye a todo lo anterior. La página de [el futuro en español](/material-ele/futuro) resume las tres formas con actividades listas, y el tema de [gramática del futuro simple](/material-ele/gramatica/futuro-simple) reúne las clases por nivel." },
        ],
      },
      {
        id: "secuencia",
        title: "La secuencia: qué enseñar en cada nivel",
        blocks: [
          { type: "p", text: "Este orden sigue lo que el alumno necesita decir, no el orden de la tabla de conjugación." },
        ],
        subsections: [
          {
            title: "A1: ir a + infinitivo y el presente con marcador",
            blocks: [
              { type: "p", text: "En A1 el alumno solo necesita contar planes: «el sábado voy a cenar con unos amigos». **Ir a + infinitivo** se construye con un verbo que ya conoce y no tiene irregulares nuevos. Se añade el presente con marcador («mañana trabajo») para lo que ya está en la agenda. Con eso basta para [invitar y hacer planes](/material-ele/funciones/invitar-y-hacer-planes), que es la función del nivel." },
            ],
          },
          {
            title: "A2: el futuro simple, regular e irregular",
            blocks: [
              { type: "p", text: "En A2 llega el futuro simple con sus dos usos básicos: **predecir** («en 2050 viviremos más años») y **prometer** («te llamaré»). Las terminaciones se añaden al infinitivo completo, y eso conviene mostrarlo antes de presentar los irregulares. La ficha de [futuro simple](/material-ele/ficha/futuro-simple-indicativo) trabaja la forma, y la de [ir a + infinitivo frente al futuro simple](/material-ele/ficha/ir-a-infinitivo-frente-al-futuro) trabaja la elección." },
              { type: "p", text: "Las clases del nivel están en [futuro simple para A2](/material-ele/gramatica/futuro-simple/a2)." },
            ],
          },
          {
            title: "B1: el futuro dentro de frases más largas",
            blocks: [
              { type: "p", text: "En B1 el futuro deja de ir solo. Aparece en las **condiciones reales** («si llueve, nos quedaremos en casa») y junto a las **temporales** («cuando llegues, cenaremos»), donde el alumno descubre que después de «cuando» no va futuro, sino subjuntivo. La clase de [condiciones reales con si + presente y futuro](/gramatica/condiciones-reales-si-presente-y-futuro) tiene vista previa sin registro, y la ficha de [temporales futuras con cuando, en cuanto y hasta que](/material-ele/ficha/temporales-futuras-cuando-en-cuanto-hasta) cubre el segundo punto." },
              { type: "p", text: "Las clases están en [futuro simple para B1](/material-ele/gramatica/futuro-simple/b1) y el tema de [oraciones temporales](/material-ele/gramatica/oraciones-temporales) amplía el contraste." },
            ],
          },
          {
            title: "B2: probabilidad y futuro compuesto",
            blocks: [
              { type: "p", text: "En B2 el futuro cambia de significado: **«serán las diez»** no habla de después, sino de ahora, y quiere decir «creo que son las diez». Es el futuro de probabilidad, muy frecuente en la conversación y casi ausente en lo que produce el alumno. Se completa con el **futuro compuesto** para suponer algo ya terminado («habrá salido tarde») o prever un resultado («en junio habremos terminado»)." },
              { type: "p", text: "La clase de [futuro y condicional de probabilidad](/gramatica/futuro-y-condicional-de-probabilidad) presenta el contraste completo. Para practicar están la ficha de [futuro y condicional de probabilidad](/material-ele/ficha/futuro-y-condicional-de-probabilidad), la de [futuro compuesto](/material-ele/ficha/futuro-compuesto-indicativo) y las clases de [futuro simple para B2](/material-ele/gramatica/futuro-simple/b2)." },
            ],
          },
        ],
      },
      {
        id: "presentar",
        title: "Cómo presentar el futuro simple en A2",
        blocks: [
          { type: "p", text: "Esta rutina ocupa unos veinte minutos y deja la forma lista para usar." },
          { type: "ol", items: [
            "**Un contexto de predicción.** Una pregunta que nadie puede responder con un plan: «¿Cómo será tu ciudad dentro de veinte años?». Así el alumno no puede escapar hacia «voy a».",
            "**El infinitivo entero.** Escribe hablar, comer y vivir y añade la misma terminación a los tres: hablaré, comeré, viviré. El alumno ve que no hay que quitar nada.",
            "**Las terminaciones como algo conocido.** -é, -ás, -á, -emos, -éis, -án se parecen al presente de haber: he, has, ha, hemos, habéis, han. Es una ayuda de memoria que funciona.",
            "**Las tildes.** Todas las personas llevan tilde menos nosotros. Se practica leyendo en voz alta: el acento va al final.",
            "**Los irregulares en tres grupos.** Solo cambia la raíz; las terminaciones son las mismas.",
            "**El contraste.** Tres frases sobre el mismo sábado, una con cada forma, y la pregunta: ¿qué sabe el hablante en cada una?",
          ] },
          { type: "p", text: "Los doce irregulares se aprenden mejor agrupados por lo que le pasa a la raíz:" },
          { type: "ul", items: [
            "**Pierden la vocal:** poder, podré; saber, sabré; querer, querré; haber, habré; caber, cabré.",
            "**Cambian la vocal por una d:** tener, tendré; poner, pondré; salir, saldré; venir, vendré; valer, valdré.",
            "**Raíz corta:** decir, diré; hacer, haré.",
          ] },
          { type: "p", text: "Un detalle que ahorra trabajo más adelante: estas mismas raíces sirven para el [condicional](/material-ele/condicional), así que lo que se fija ahora no hay que volver a aprenderlo." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos y cómo corregirlos",
        blocks: [
          { type: "p", text: "Estos son los errores más frecuentes, con una corrección breve para cada uno." },
          { type: "ul", items: [
            "**Futuro simple para todo.** «Esta tarde iré al dentista.» Es correcto, pero suena lejano o solemne. Corrección: «¿ya tienes cita?». Si la tiene, es presente o ir a.",
            "**«Voy a» sin la a o sin infinitivo.** «Voy estudiar», «voy a estudio». Corrección: tres piezas fijas, ir conjugado, a e infinitivo; el alumno las cuenta con los dedos.",
            "**La raíz regular en un irregular.** «Poneré», «saliré», «teneré». Corrección: volver a los tres grupos y pedir la frase completa, no el verbo suelto.",
            "**Futuro después de «cuando».** «Cuando llegaré, te llamo.» Corrección: en B1, mostrar el par «cuando llegue, te llamaré» y preguntar cuál de las dos acciones es segura.",
            "**Futuro después de «si».** «Si tendré tiempo, iré.» Corrección: después de si va presente; el futuro va en la otra mitad de la frase.",
            "**Tildes olvidadas.** «Hablare», «comera». Corrección: leer en voz alta y marcar la sílaba fuerte; sin tilde, la palabra es otra o no existe.",
            "**No reconocer la probabilidad.** El alumno oye «estará en casa» y entiende que alguien va a estar en casa después. Corrección: pedir que reformule con «creo que» o «a lo mejor».",
          ] },
          { type: "p", text: "Para practicar con corrección inmediata, el [ejercicio de futuro con soluciones](/material-ele/ejercicio/futuro) pide elegir entre ir a, presente y futuro simple. En [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) hay más por nivel." },
        ],
      },
      {
        id: "actividades",
        title: "Actividades que hacen hablar",
        blocks: [
          { type: "p", text: "Cada actividad obliga a usar una de las formas por una razón real, y ninguna necesita material impreso." },
          { type: "ol", items: [
            "**El fin de semana ya decidido.** Cada alumno cuenta tres planes cerrados y uno que todavía no ha decidido; el grupo adivina cuál es. Practica ir a + infinitivo y está en el banco como [El fin de semana ya decidido](/material-ele/actividad/el-fin-de-semana-ya-decidido).",
            "**El mundo dentro de veinte años.** Predicciones sobre trabajo, transporte y ciudades, con acuerdo y desacuerdo. [El mundo dentro de veinte años](/material-ele/actividad/el-mundo-dentro-de-veinte-anos) trae los temas y frases de apoyo.",
            "**Promesas de campaña.** Los alumnos son candidatos a la alcaldía y prometen cinco cosas; el resto pregunta cómo las van a pagar. Es la actividad [Promesas de campaña](/material-ele/actividad/promesas-de-campana).",
            "**¿Dónde estará?** Falta alguien conocido y el grupo hace suposiciones: «estará en un atasco», «se habrá dormido». [¿Dónde estará?](/material-ele/actividad/donde-estara) trabaja el futuro de probabilidad desde la primera frase.",
            "**El horóscopo de la clase.** Cada alumno escribe una predicción amable para un compañero sin decir para quién es, y la clase decide a quién le corresponde. Está en [El horóscopo de la clase](/material-ele/actividad/el-horoscopo-de-la-clase).",
          ] },
          { type: "p", text: "Para alumnos de A1 que todavía no tienen el futuro simple, [El plan del fin de semana](/material-ele/actividad/el-plan-del-fin-de-semana) se resuelve entera con ir a + infinitivo." },
        ],
      },
      {
        id: "clase",
        title: "Una clase de 45 minutos de futuro simple (A2)",
        blocks: [
          { type: "p", text: "Este plan sirve para una clase individual o un grupo pequeño en línea." },
          { type: "ol", items: [
            "**Entrada (5 min).** «¿Qué vas a hacer este fin de semana?» El alumno responde con lo que ya sabe, ir a + infinitivo.",
            "**Contexto (5 min).** Cambia la pregunta: «¿Y cómo será tu vida dentro de diez años?». Anota en la pizarra lo que el alumno intenta decir.",
            "**Forma (10 min).** Infinitivo entero más terminaciones, tildes y los tres grupos de irregulares.",
            "**Práctica guiada (10 min).** Completar predicciones y transformarlas en preguntas para el compañero o para el profesor.",
            "**Contraste (5 min).** El mismo sábado con tres formas: plan, agenda y predicción.",
            "**Producción (10 min).** Una de las actividades de arriba; la corrección se deja para el final.",
          ] },
          { type: "p", text: "Como tarea, la ficha del tema con soluciones o cinco predicciones escritas sobre la próxima semana, que se comprueban en la clase siguiente: es una de las pocas tareas que el alumno tiene ganas de corregir." },
          { type: "p", text: "Si prefieres llevar la clase ya armada, en [material por nivel A2](/material-ele/a2) están las clases interactivas del nivel, y la guía de [cómo enseñar el imperativo](/material-ele/guia/como-ensenar-el-imperativo) sigue el mismo esquema para el otro gran tema de A2." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseña el futuro simple?", answer: "En A2, después de ir a + infinitivo, que se trabaja en A1. En B1 se combina con las condiciones reales y las oraciones temporales, y en B2 se añaden el futuro de probabilidad y el futuro compuesto." },
      { question: "¿Qué se enseña primero, ir a + infinitivo o el futuro simple?", answer: "Ir a + infinitivo. Se forma con un verbo que el alumno ya conoce, no tiene irregulares nuevos y cubre lo que necesita en A1: hablar de planes e intenciones." },
      { question: "¿Cuáles son los verbos irregulares en futuro?", answer: "Doce muy frecuentes, en tres grupos: poder, saber, querer, haber y caber pierden la vocal; tener, poner, salir, venir y valer la cambian por una d; decir y hacer tienen raíz corta. Las terminaciones no cambian." },
      { question: "¿Cómo explicar la diferencia entre «voy a» y el futuro simple?", answer: "Con tres frases sobre el mismo día. Ir a + infinitivo presenta una intención ya tomada, el presente algo ya acordado y el futuro simple una predicción, una promesa o una suposición." },
      { question: "¿Qué es el futuro de probabilidad?", answer: "Es el uso del futuro simple para suponer algo del presente: «serán las diez» significa «creo que son las diez». Se trabaja en B2, junto con el futuro compuesto para suposiciones sobre algo ya terminado." },
      { question: "¿Hay una clase gratis sobre el futuro?", answer: "En Material ELE hay actividades, un ejercicio con soluciones y fichas de muestra sin registro. Las clases de condiciones reales con si + presente y futuro, de B1, y de futuro y condicional de probabilidad, de B2, están en PRO y tienen vista previa." },
    ],
    related: ["futuro", "condicional", "a2", "b1"],
  },
  {
    slug: "como-ensenar-el-condicional",
    path: `${GUIAS_PATH}/como-ensenar-el-condicional`,
    title: "Cómo enseñar el condicional en ELE: secuencia de A2 a C1",
    description:
      "Cómo enseñar el condicional en español: cortesía, consejos, hipótesis con si, condicional compuesto, errores típicos, actividades para hablar y fichas.",
    h1: "Cómo enseñar el condicional en ELE: de «me gustaría» a «si lo hubiera sabido»",
    kicker: "Guía para profesores de ELE",
    intro:
      "El condicional tiene una forma fácil y un uso que se enseña demasiado tarde. La forma es el infinitivo más unas terminaciones que el alumno ya conoce del imperfecto, con los mismos doce irregulares del futuro. El uso, en cambio, suele presentarse pegado a las oraciones con «si» y al imperfecto de subjuntivo, cuando el alumno lleva meses necesitando decir «me gustaría», «¿podrías repetir?» o «yo que tú, no iría». Esta guía propone separar esos pasos: qué usos trabajar en cada nivel, cómo presentar la forma, los errores que vas a ver y las clases, fichas y ejercicios de Material ELE para practicar.",
    keywords: ["cómo enseñar el condicional", "condicional ELE", "actividades condicional", "condicional simple español", "oraciones condicionales ELE", "ejercicios condicional", "condicional compuesto"],
    published: "2026-11-17",
    lessonIds: [146, 31, 219, 461, 23, 152, 436, 508],
    sections: [
      {
        id: "idea",
        title: "La idea que ordena todo: el condicional pone distancia",
        blocks: [
          { type: "p", text: "Todos los usos del condicional comparten una idea que el alumno puede entender en una frase: **el hablante se aleja un paso de lo que dice**. Se aleja para ser amable («¿podrías abrir la ventana?»), para no imponer un consejo («yo iría al médico»), para hablar de algo que no es real («viviría en la playa») o para no comprometerse con una información («el ministro dimitiría mañana»)." },
          { type: "p", text: "Con esa idea, el alumno no memoriza cuatro usos sin relación: reconoce el mismo gesto en cuatro situaciones. Y el profesor puede ordenarlos por necesidad, empezando por los que el alumno usa en su vida diaria. La página de [el condicional](/material-ele/condicional) resume los usos con actividades listas, y el tema de [gramática del condicional simple](/material-ele/gramatica/condicional-simple) reúne las clases por nivel." },
        ],
      },
      {
        id: "secuencia",
        title: "La secuencia: qué enseñar en cada nivel",
        blocks: [
          { type: "p", text: "Esta progresión va de las fórmulas hechas a la hipótesis, y de la frase suelta a la oración compleja." },
        ],
        subsections: [
          {
            title: "A2: fórmulas de cortesía y deseo",
            blocks: [
              { type: "p", text: "En A2 no hace falta presentar el tiempo completo. Bastan tres fórmulas que el alumno necesita en un bar, una tienda o una clase: **me gustaría**, **¿podrías…?** y **¿te importaría…?** Se aprenden como expresiones, igual que «quería un café». Encajan en la función de [registro y cortesía](/material-ele/gramatica/registro-y-cortesia), y la actividad [Lo mismo, pero con cortesía](/material-ele/actividad/lo-mismo-pero-con-cortesia) las practica transformando órdenes directas." },
            ],
          },
          {
            title: "B1: la forma completa, consejos e hipótesis sencillas",
            blocks: [
              { type: "p", text: "En B1 se presenta la conjugación y se abren dos usos: **aconsejar** («yo que tú, hablaría con ella», «deberías descansar») e **imaginar** («con un año libre, viajaría por América»). Todavía sin la oración con «si» completa: el contexto hace de condición. La ficha de [condicional simple](/material-ele/ficha/condicional-simple-indicativo) trabaja la forma, y la función de [dar consejos y recomendaciones en B1](/material-ele/funciones/dar-consejos-y-recomendaciones/b1) reúne las clases para usarla." },
              { type: "p", text: "Las clases del nivel están en [condicional simple para B1](/material-ele/gramatica/condicional-simple/b1), y la ficha de [condicionales de B1](/material-ele/ficha/condicionales-b1) prepara el paso siguiente." },
            ],
          },
          {
            title: "B2: si + imperfecto de subjuntivo, probabilidad y condicional compuesto",
            blocks: [
              { type: "p", text: "En B2 llega la estructura completa: **si tuviera tiempo, estudiaría más**. El alumno ya domina el condicional, así que toda la atención va al imperfecto de subjuntivo. Después se añaden el **condicional compuesto** para lo que ya no puede cambiarse («si lo hubiera sabido, habría venido») y el **condicional de probabilidad** para suponer algo del pasado («serían las tres cuando llegó»)." },
              { type: "p", text: "La clase de [futuro y condicional de probabilidad](/gramatica/futuro-y-condicional-de-probabilidad) tiene vista previa sin registro, igual que la de [como si + imperfecto de subjuntivo](/gramatica/como-si-imperfecto-pluscuamperfecto-subjuntivo). Para practicar están las fichas de [condicionales](/material-ele/ficha/condicionales), de [condicional compuesto](/material-ele/ficha/condicional-compuesto-indicativo) y de [condicionales mixtas](/material-ele/ficha/condicionales-mixtas-pasado-y-consecuencia-presente). Las clases están en [condicional simple para B2](/material-ele/gramatica/condicional-simple/b2) y en el tema de [oraciones condicionales](/material-ele/gramatica/oraciones-condicionales)." },
            ],
          },
          {
            title: "C1: rumor, hipótesis remotas y atenuación",
            blocks: [
              { type: "p", text: "En C1 el alumno aprende a leer el condicional de los titulares («el gobierno estudiaría una subida») como marca de información no confirmada, y a usar hipótesis remotas con valor retórico. Las fichas de [valores del condicional de rumor](/material-ele/ficha/valores-discursivos-del-condicional-de-rumor) y de [hipótesis remotas](/material-ele/ficha/hipotesis-remotas-y-contrafactualidad-retorica) trabajan estos usos, y las clases están en [condicional simple para C1](/material-ele/gramatica/condicional-simple/c1)." },
            ],
          },
        ],
      },
      {
        id: "presentar",
        title: "Cómo presentar la forma en B1",
        blocks: [
          { type: "p", text: "La forma se presenta en diez minutos si se apoya en lo que el alumno ya sabe." },
          { type: "ol", items: [
            "**Parte de una fórmula conocida.** Escribe «me gustaría» y pregunta de qué verbo viene. El alumno descubre que ya usa el condicional.",
            "**El infinitivo entero.** hablar, comer y vivir reciben la misma terminación: hablaría, comería, viviría. No se quita nada.",
            "**Terminaciones conocidas.** -ía, -ías, -ía, -íamos, -íais, -ían son las del imperfecto de comer y vivir. Lo nuevo es solo dónde se ponen.",
            "**Los irregulares, sin lista nueva.** Son las raíces del futuro: tendría, pondría, saldría, vendría, podría, sabría, querría, habría, diría, haría. Si el alumno ya trabajó el futuro, es un repaso.",
            "**Una pregunta para usarlo enseguida.** «¿Qué harías con un año libre?» Cada alumno responde con tres verbos distintos.",
          ] },
          { type: "p", text: "Si el grupo todavía no tiene el futuro simple, conviene verlo antes: la guía de [cómo enseñar el futuro](/material-ele/guia/como-ensenar-el-futuro) agrupa los irregulares en tres familias que sirven para los dos tiempos." },
          { type: "p", text: "Un aviso útil para la pronunciación: todas las formas llevan tilde en la í, y la sílaba fuerte es siempre la misma. Leer la serie en voz alta evita «hablária» y «comeriá»." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos y cómo corregirlos",
        blocks: [
          { type: "p", text: "Estos son los errores más frecuentes, con una corrección breve para cada uno." },
          { type: "ul", items: [
            "**Condicional después de «si».** «Si tendría dinero, viajaría.» Es el error más extendido. Corrección: una regla corta y visual, «si» nunca va con condicional; el condicional va en la otra mitad.",
            "**Raíz regular en un irregular.** «Tenería», «ponería», «hacería». Corrección: volver a la raíz del futuro y pedir la frase completa.",
            "**Imperfecto por condicional.** «Yo que tú, iba al médico.» Existe en la lengua hablada, pero en clase conviene fijar primero «iría». Corrección: repetir la frase con el condicional y seguir.",
            "**«Me gustaría que» con indicativo.** «Me gustaría que vienes.» Corrección: en B2, mostrar el par «me gustaría ir» y «me gustaría que vinieras»: mismo sujeto, infinitivo; otro sujeto, subjuntivo.",
            "**Demasiada cortesía o ninguna.** El alumno usa «quiero un café» en todas partes o «¿le importaría si pudiera…?» con un amigo. Corrección: ordenar tres peticiones de más directa a más amable y decidir con quién se usa cada una.",
            "**Confundir «habría» y «hubiera».** «Si lo habría sabido, hubiera venido.» Corrección: el mismo esquema que en la hipótesis simple; después de «si», subjuntivo.",
          ] },
          { type: "p", text: "Para practicar con corrección inmediata, el [ejercicio de condicional con soluciones](/material-ele/ejercicio/condicional) combina el tiempo suelto con las oraciones con «si»." },
        ],
      },
      {
        id: "actividades",
        title: "Actividades que hacen hablar",
        blocks: [
          { type: "p", text: "El condicional se presta a hablar porque casi todos sus usos son reacciones a otra persona." },
          { type: "ol", items: [
            "**Yo que tú.** Un alumno cuenta un problema pequeño y el resto aconseja sin repetir verbo. Está en el banco como [Yo que tú](/material-ele/actividad/yo-que-tu).",
            "**La otra vida posible.** Cada alumno describe cómo sería su vida en otro país u otra profesión. [La otra vida posible](/material-ele/actividad/la-otra-vida-posible) trae preguntas de apoyo.",
            "**Si tuviera, haría.** Cadena de hipótesis: el final de una frase es el principio de la siguiente. Es la actividad [Si tuviera, haría](/material-ele/actividad/si-tuviera-haria).",
            "**Lo que habría pasado.** A partir de una decisión real del alumno, la clase imagina la alternativa con el condicional compuesto: [Lo que habría pasado](/material-ele/actividad/lo-que-habria-pasado).",
            "**Debate con condiciones.** Cada postura debe aceptarse con una condición: «lo apoyaría si…». [Debate con condiciones](/material-ele/actividad/debate-con-condiciones) funciona desde B2.",
          ] },
          { type: "p", text: "Para viajes y recomendaciones, [Consejos para un viaje](/material-ele/actividad/consejos-para-un-viaje) permite reciclar «deberías» y «yo llevaría» con alumnos de B1." },
        ],
      },
      {
        id: "clase",
        title: "Una clase de 45 minutos de condicional (B1)",
        blocks: [
          { type: "p", text: "Este plan sirve para una clase individual o un grupo pequeño en línea." },
          { type: "ol", items: [
            "**Entrada (5 min).** «¿Qué te gustaría hacer este año?» El alumno responde con la fórmula que ya conoce.",
            "**Descubrimiento (5 min).** De «me gustaría» a «gustar»: el alumno deduce la forma.",
            "**Forma (10 min).** Infinitivo más terminaciones, irregulares del futuro y lectura en voz alta.",
            "**Práctica guiada (10 min).** Tres problemas cotidianos; el alumno da dos consejos para cada uno con «yo que tú» y «deberías».",
            "**Producción (10 min).** «Un año libre y sin límite de dinero»: el alumno cuenta qué haría y responde a las preguntas del profesor.",
            "**Cierre (5 min).** Corrección de dos o tres errores anotados y una frase para llevarse.",
          ] },
          { type: "p", text: "Como tarea, cinco consejos escritos para un amigo que llega a vivir a su ciudad. En [material por nivel B1](/material-ele/b1) están las clases interactivas del nivel ya armadas." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseña el condicional?", answer: "Las fórmulas de cortesía como «me gustaría» y «¿podrías?» en A2. La conjugación completa, los consejos y las hipótesis sencillas en B1. Las oraciones con si + imperfecto de subjuntivo, el condicional compuesto y la probabilidad en B2." },
      { question: "¿Cómo se forma el condicional simple?", answer: "Con el infinitivo completo más las terminaciones -ía, -ías, -ía, -íamos, -íais, -ían. Los irregulares usan la misma raíz que el futuro: tendría, pondría, saldría, vendría, podría, sabría, querría, habría, diría y haría." },
      { question: "¿Por qué los alumnos dicen «si tendría»?", answer: "Porque en muchas lenguas la condición y la consecuencia llevan la misma forma. En español, después de «si» nunca va condicional: va imperfecto de subjuntivo, y el condicional queda en la otra mitad de la frase." },
      { question: "¿Qué se enseña primero, el condicional o el imperfecto de subjuntivo?", answer: "El condicional. Se puede usar solo durante todo B1 para aconsejar, pedir con cortesía e imaginar, y así en B2 la atención se concentra en el imperfecto de subjuntivo." },
      { question: "¿Hay una clase gratis de condicional?", answer: "En Material ELE hay actividades, un ejercicio con soluciones y fichas de muestra sin registro. La clase interactiva de futuro y condicional de probabilidad, de B2, está en PRO y tiene vista previa." },
    ],
    related: ["condicional", "futuro", "subjuntivo", "b1"],
  },
  {
    slug: "como-ensenar-las-preposiciones",
    path: `${GUIAS_PATH}/como-ensenar-las-preposiciones`,
    title: "Cómo enseñar las preposiciones en ELE: secuencia de A1 a B2",
    description:
      "Cómo enseñar las preposiciones en español: a, de, en, con, lugar y movimiento, por y para, verbos con preposición, errores típicos, actividades y fichas.",
    h1: "Cómo enseñar las preposiciones en ELE: de «en casa» a «depende de»",
    kicker: "Guía para profesores de ELE",
    intro:
      "Las preposiciones son palabras cortas y muy frecuentes, y casi nunca se traducen una por una. El alumno que busca la equivalencia con su lengua dice «pienso sobre ti», «voy en Madrid» o «depende en el precio», y ninguna lista de usos lo evita, porque al hablar no hay tiempo de consultar una lista. Lo que sí funciona es enseñarlas en tres capas: primero con su significado en el espacio, después dentro de expresiones fijas y por último pegadas al verbo que las exige. Esta guía propone qué trabajar en cada nivel, cómo presentarlas, los errores que vas a ver y las clases, fichas y ejercicios de Material ELE para practicarlas.",
    keywords: ["cómo enseñar las preposiciones", "preposiciones ELE", "actividades preposiciones", "preposiciones de lugar español", "verbos con preposición ELE", "ejercicios preposiciones español", "a de en con"],
    published: "2026-11-17",
    lessonIds: [327, 328, 333, 373, 374, 410, 117, 234],
    sections: [
      {
        id: "idea",
        title: "La idea que ordena todo: tres capas, no una lista",
        blocks: [
          { type: "p", text: "Una preposición puede funcionar de tres maneras, y cada una se aprende de forma distinta." },
          { type: "ul", items: [
            "**Con significado propio.** «El libro está en la mesa», «voy a Lima», «vengo de Quito». Aquí la preposición dibuja un lugar o un movimiento, y se puede enseñar con un dibujo.",
            "**Dentro de una expresión.** «A las ocho», «por la mañana», «de vacaciones», «en serio». No hay lógica que deducir: se aprenden enteras, como una palabra.",
            "**Exigida por un verbo.** «Depender de», «pensar en», «soñar con», «acordarse de». La preposición forma parte del verbo y se aprende con él.",
          ] },
          { type: "p", text: "Decirle esto al alumno cambia su forma de estudiar: deja de preguntar «¿qué significa de?» y empieza a preguntar «¿con qué preposición va este verbo?». La página de [preposiciones](/material-ele/preposiciones) trae cinco actividades listas y un ejercicio resuelto, y el tema de [gramática de las preposiciones](/material-ele/gramatica/preposiciones) reúne las clases por nivel." },
        ],
      },
      {
        id: "secuencia",
        title: "La secuencia: qué enseñar en cada nivel",
        blocks: [
          { type: "p", text: "Esta progresión sigue las tres capas, de lo que se puede dibujar a lo que hay que memorizar." },
        ],
        subsections: [
          {
            title: "A1: a, de, en, con, sin y las contracciones",
            blocks: [
              { type: "p", text: "En A1 el alumno necesita cinco preposiciones para hablar de sí mismo: **soy de** Brasil, **vivo en** Oporto, **voy a** clase, **trabajo con** niños, **un café sin** azúcar. Se añaden las dos contracciones, **al** y **del**, que son obligatorias y se olvidan durante años si no se fijan pronto." },
              { type: "p", text: "La ficha de [preposiciones básicas](/material-ele/ficha/preposiciones-basicas) y la de [contracciones al y del](/material-ele/ficha/contracciones-al-y-del) cubren este paso. Las clases están en [preposiciones para A1](/material-ele/gramatica/preposiciones/a1), y la ficha de [pronombres tras preposición](/material-ele/ficha/pronombres-tras-preposicion) añade «para mí», «contigo» y «sin ti»." },
            ],
          },
          {
            title: "A1–A2: lugar y movimiento",
            blocks: [
              { type: "p", text: "Las locuciones de lugar (**encima de, debajo de, al lado de, entre, enfrente de, detrás de**) se enseñan con objetos reales o un plano. En A2 se suma el movimiento: **a, hacia, hasta, desde, por**. El contraste que más ayuda es el de dirección frente a lugar: «voy a la oficina» y «estoy en la oficina»." },
              { type: "p", text: "La ficha de [preposiciones de movimiento y ubicación](/material-ele/ficha/preposiciones-de-movimiento-y-ubicacion) trabaja ese contraste, el tema de [preposiciones de lugar](/material-ele/gramatica/preposiciones-de-lugar) reúne las clases y la ficha de [estar para estados y lugares](/material-ele/ficha/estar-estados-y-lugares) conecta con el verbo que las acompaña. El vocabulario de [la ciudad](/material-ele/vocabulario/la-ciudad) da el contexto para dar direcciones." },
            ],
          },
          {
            title: "A2–B1: por y para",
            blocks: [
              { type: "p", text: "Por y para merecen su propio espacio, porque muchas lenguas usan una sola palabra para las dos. Conviene presentarlas después de las preposiciones de movimiento, cuando el alumno ya asocia «por» con el camino y «para» con el destino. La guía de [cómo enseñar por y para](/material-ele/guia/como-ensenar-por-y-para) desarrolla la secuencia completa, y la clase de [por y para: motivo y destino](/gramatica/por-y-para-motivo-y-destino) tiene vista previa sin registro." },
            ],
          },
          {
            title: "B1: verbos con preposición",
            blocks: [
              { type: "p", text: "En B1 empieza la tercera capa. Los verbos más frecuentes se presentan en grupos pequeños y dentro de frases: **pensar en, soñar con, acordarse de, enamorarse de, casarse con, tratar de, acostumbrarse a, depender de, insistir en**. Cinco o seis por clase, nunca una tabla de cincuenta." },
              { type: "p", text: "La ficha de [acostumbrarse a, tratar de, pensar en](/material-ele/ficha/acostumbrarse-a-tratar-de-pensar-en) trabaja el primer grupo con frases para completar y preguntas para hablar." },
            ],
          },
          {
            title: "B2: relativos con preposición y régimen",
            blocks: [
              { type: "p", text: "En B2 la preposición viaja con el relativo: «la ciudad **en la que** nací», «el amigo **con quien** hablo», «el tema **del que** discutimos». Es difícil porque el alumno debe recordar la preposición del verbo antes de terminar la frase. La ficha de [relativos con preposición](/material-ele/ficha/relativos-con-preposicion) lo practica paso a paso, y las clases están en [preposiciones para B2](/material-ele/gramatica/preposiciones/b2)." },
              { type: "p", text: "Para niveles altos, la clase de [queísmo y dequeísmo](/gramatica/queismo-y-dequeismo-regimen-y-norma) explica cuándo «de que» es obligatorio y cuándo sobra, con su [ficha](/material-ele/ficha/queismo-y-dequeismo-regimen-y-norma)." },
            ],
          },
        ],
      },
      {
        id: "presentar",
        title: "Cómo presentarlas: dibujo, bloque y verbo",
        blocks: [
          { type: "p", text: "Cada capa tiene su técnica, y mezclarlas es lo que confunde." },
          { type: "ol", items: [
            "**Lo espacial, con un dibujo.** Una caja y una pelota bastan para encima, debajo, dentro, al lado y entre. El alumno mueve la pelota y dice la frase; no hace falta traducir.",
            "**Las expresiones, como bloques.** «A las ocho», «por la tarde», «en verano», «de lunes a viernes» se escriben siempre completas y se repasan dentro de una rutina.",
            "**El verbo, con su preposición puesta.** En la pizarra y en el cuaderno se anota «depender de», nunca «depender». Así el alumno la recupera junta.",
            "**Una frase personal para cada verbo.** «Sueño con…», «me acuerdo de…», «no me acostumbro a…». La frase verdadera se recuerda mejor que el ejemplo del libro.",
            "**Repaso espaciado.** Tres minutos al empezar la clase siguiente: el profesor dice el verbo y el alumno responde con la preposición y una frase.",
          ] },
          { type: "p", text: "Un detalle sobre «a»: la **a personal** («veo a María» frente a «veo la casa») no tiene significado espacial y conviene enseñarla aparte, cuando aparece el objeto directo de persona. La guía de [pronombres de objeto](/material-ele/guia/como-ensenar-pronombres-de-objeto) la retoma." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos y cómo corregirlos",
        blocks: [
          { type: "p", text: "Estos son los errores más frecuentes, con una corrección breve para cada uno." },
          { type: "ul", items: [
            "**«En» por «a» con movimiento.** «Voy en Madrid.» Corrección: una flecha para «a» y un punto para «en»; el alumno decide si hay movimiento.",
            "**Contracciones olvidadas.** «Voy a el cine», «vengo de el trabajo». Corrección: leer en voz alta; «a el» cuesta pronunciarlo y «al» sale solo.",
            "**La preposición de la otra lengua.** «Pienso sobre ti», «depende en», «sueño de». Corrección: devolver el verbo con su preposición y pedir una frase nueva.",
            "**Falta la a personal.** «Conozco tu hermano.» Corrección: preguntar «¿persona o cosa?» y repetir la frase.",
            "**«En» con días y partes del día.** «En el lunes», «en la mañana» donde el español general dice «el lunes» y «por la mañana». Corrección: tratarlas como bloques y practicarlas con la agenda de la semana.",
            "**Preposición al final.** «La persona que hablo con.» Corrección: en B2, mostrar que la preposición va delante del relativo: «la persona con la que hablo».",
            "**«De que» de más o de menos.** «Pienso de que», «me acuerdo que». Corrección: sustituir la oración por «eso»: «pienso eso», «me acuerdo de eso».",
          ] },
          { type: "p", text: "Para practicar con corrección inmediata, el [ejercicio de por y para con soluciones](/material-ele/ejercicio/por-y-para) se puede proyectar, y en [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) hay más por nivel." },
        ],
      },
      {
        id: "actividades",
        title: "Actividades que hacen hablar",
        blocks: [
          { type: "p", text: "Estas actividades hacen que la preposición sea necesaria para entenderse, y ninguna pide material impreso." },
          { type: "ol", items: [
            "**¿Dónde está la lámpara?** Un alumno describe una habitación y el otro la dibuja sin verla. Está en el banco como [¿Dónde está la lámpara?](/material-ele/actividad/donde-esta-la-lampara).",
            "**¿Dónde está?** Preguntas y respuestas sobre objetos escondidos en la imagen o en la sala: [¿Dónde está?](/material-ele/actividad/donde-esta).",
            "**El mapa de mi barrio.** Cada alumno explica cómo llegar de su casa a tres lugares. [El mapa de mi barrio](/material-ele/actividad/el-mapa-de-mi-barrio) practica a, hasta, por y desde.",
            "**La casa en cuatro habitaciones.** Describir y comparar dos casas con locuciones de lugar: [La casa en cuatro habitaciones](/material-ele/actividad/la-casa-en-cuatro-habitaciones).",
            "**Cinco verbos, cinco verdades.** El profesor dicta cinco verbos con preposición y cada alumno completa una frase verdadera con cada uno; el compañero pregunta por la que más le sorprende.",
          ] },
          { type: "p", text: "Con alumnos de A1, cualquiera de las tres primeras llena veinte minutos de conversación con vocabulario muy limitado." },
        ],
      },
      {
        id: "clase",
        title: "Una clase de 45 minutos de verbos con preposición (B1)",
        blocks: [
          { type: "p", text: "Este plan sirve para una clase individual o un grupo pequeño en línea." },
          { type: "ol", items: [
            "**Entrada (5 min).** «¿En qué piensas cuando no puedes dormir?» El profesor anota la respuesta sin corregir.",
            "**Las tres capas (5 min).** Un ejemplo de cada una, para que el alumno sepa qué tipo de preposición va a estudiar hoy.",
            "**Seis verbos (10 min).** pensar en, soñar con, acordarse de, depender de, tratar de, acostumbrarse a. Cada uno con una frase modelo.",
            "**Frases personales (10 min).** El alumno completa una frase verdadera con cada verbo y la lee.",
            "**Conversación (10 min).** Preguntas con los seis verbos: «¿De qué depende tu fin de semana?», «¿A qué no te acostumbras en este país?».",
            "**Cierre (5 min).** El profesor dice el verbo y el alumno responde solo con la preposición.",
          ] },
          { type: "p", text: "Como tarea, la ficha del tema con soluciones y un repaso de tres minutos al empezar la clase siguiente. En [material por nivel B1](/material-ele/b1) están las clases interactivas del nivel ya armadas." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué orden se enseñan las preposiciones en español?", answer: "Primero a, de, en, con y sin con las contracciones al y del, en A1. Después las de lugar y movimiento, por y para entre A2 y B1, los verbos con preposición en B1 y los relativos con preposición en B2." },
      { question: "¿Cómo enseñar las preposiciones de lugar?", answer: "Con objetos o un dibujo, sin traducir. El alumno mueve un objeto y dice dónde está: encima de, debajo de, al lado de, entre, delante de, detrás de. Después describe una habitación o su barrio." },
      { question: "¿Cómo se aprenden los verbos con preposición?", answer: "Junto con el verbo, como una sola unidad: «depender de», no «depender». Funciona presentar cinco o seis por clase, crear una frase personal con cada uno y repasarlos en la clase siguiente." },
      { question: "¿Por qué los alumnos se equivocan tanto con las preposiciones?", answer: "Porque traducen la preposición de su lengua, y las preposiciones casi nunca coinciden entre lenguas. Ayuda distinguir cuándo la preposición tiene significado propio, cuándo forma parte de una expresión y cuándo la exige el verbo." },
      { question: "¿Hay una clase gratis sobre preposiciones?", answer: "En Material ELE hay actividades, un ejercicio con soluciones y fichas de muestra sin registro. La clase interactiva de por y para de A2 está en PRO y tiene vista previa." },
    ],
    related: ["preposiciones", "por-y-para", "a1", "b1"],
  },
  {
    slug: "ia-de-google-en-busquedas-de-profes-de-ele",
    path: `${GUIAS_PATH}/ia-de-google-en-busquedas-de-profes-de-ele`,
    title: "La IA de Google sale en 37 de 42 búsquedas de profes de ELE",
    description:
      "Medimos 42 búsquedas reales de profesores de ELE en Google: la vista creada con IA salió en 37. Qué fuentes cita, qué desaparece y qué cambia al buscar material.",
    h1: "La vista creada con IA de Google en las búsquedas de profes de ELE: 37 de 42",
    kicker: "Datos · noviembre de 2026",
    intro:
      "El 26 de noviembre de 2026 buscamos en Google 42 cosas que un profesor de español como lengua extranjera escribe cuando prepara clase: «material ele», «fichas ele gratis pdf», «ser y estar ejercicios», «spanish lesson plans» y otras 38. En 37 de las 42, lo primero que mostró Google no fue una lista de enlaces sino una vista creada con IA. Esta página publica lo que vimos, cómo lo medimos y qué límites tiene la muestra, para que cualquier profe pueda usar el dato o comprobarlo.",
    keywords: ["vista creada con IA", "IA de Google profesores de español", "AI Overview ELE", "buscar material ELE en Google", "búsquedas de profesores de ELE", "Google y recursos ELE"],
    published: "2026-11-26",
    lessonIds: [239, 36, 244],
    sections: [
      {
        id: "como-se-midio",
        title: "Cómo se midió",
        blocks: [
          { type: "p", text: "Las búsquedas se hicieron el **26 de noviembre de 2026 a las 09:09 UTC**, desde Chrome en un ordenador con conexión doméstica en España y con una sesión de Google iniciada. Cada búsqueda llevó sus parámetros de idioma y país (español y España para las búsquedas en español; inglés para las búsquedas en inglés) y el parámetro que pide resultados sin personalizar. Aun así, puede quedar algo de personalización: es un límite real de la medición." },
          { type: "p", text: "Se eligieron **42 búsquedas**: 31 en español y 11 en inglés. Salen de tres fuentes: las consultas que ya traen visitas de Google a SpanishCue, las que escribe un profe que busca material, ejercicios o clases, y una de control por cada tipo de página que publicamos (conjugación, verbos con preposición). La búsqueda de nuestra propia marca se midió aparte y no está en estas cifras." },
          { type: "p", text: "De cada página de resultados se anotó si había vista creada con IA, qué dominios citaba en los enlaces visibles sin desplegarla, qué resultados orgánicos salían y si había fragmentos destacados, preguntas de otros usuarios, vídeos o documentos PDF. **No se usaron volúmenes de búsqueda**: no sabemos cuántas veces al mes se escribe cada consulta, y por eso todas cuentan igual." },
          { type: "ul", items: [
            "**Lo que la muestra dice:** qué vio una persona en España, un día concreto, para 42 búsquedas típicas de un profe de ELE.",
            "**Lo que no dice:** qué ve un profe en México, Argentina o Estados Unidos, ni cómo cambia de una semana a otra. Google modifica estos bloques con frecuencia.",
            "**Lo que no medimos:** el texto de cada respuesta de la IA ni si era correcto. Solo su presencia y sus fuentes visibles.",
          ] },
        ],
      },
      {
        id: "resultado",
        title: "La vista creada con IA sale en 37 de 42 búsquedas",
        blocks: [
          { type: "p", text: "En **37 de las 42 búsquedas (88 %)** apareció una vista creada con IA encima de los resultados. Por idioma, la diferencia es clara: salió en **26 de las 31 búsquedas en español** y en **las 11 búsquedas en inglés**." },
          { type: "p", text: "Las cinco búsquedas sin vista creada con IA fueron «comprensión auditiva a1 español», «comprensión auditiva a2 español», «futuro ele», «ejercicios verbo gustar» e «indefinido e imperfecto ejercicios». Cuatro de las cinco piden algo para hacer (un audio, ejercicios), no una explicación. Con cinco casos no se puede sacar una regla, pero coincide con lo que se ve en el resto de la muestra: cuanto más concreto es lo que se pide, más espacio queda para los enlaces." },
          { type: "p", text: "Cada vista creada con IA mostró una **mediana de 7 fuentes enlazadas**: 6 en las búsquedas en español y 8 en las de inglés. En total hubo 238 citas a 107 dominios distintos. La vista creada con IA no reemplaza a las fuentes: las elige y las pone arriba, y eso cambia qué páginas ve primero un profe." },
        ],
      },
      {
        id: "quien-sale-citado",
        title: "Qué páginas cita la IA de Google",
        blocks: [
          { type: "p", text: "La fuente más citada no es una web de ELE: es **YouTube, en 25 de las 37 vistas creadas con IA**. En 15 de ellas el vídeo aparece dentro del propio bloque de la IA. Para un profe que busca cómo explicar el condicional o una actividad de conversación, esto significa que la primera recomendación muchas veces es un vídeo, no una ficha." },
          { type: "p", text: "Después de YouTube, los dominios más citados en la muestra fueron estos (número de vistas creadas con IA en las que aparecen):" },
          { type: "ul", items: [
            "profedeele.es: 16 de las 26 vistas en español.",
            "profe-de-espanol.de: 10.",
            "todoele.net: 8.",
            "spanishunicorn.com: 7.",
            "deleahora.com: 5.",
            "eleinternacional.com, facebook.com, aprenderespanol.org, espanol.lingolia.com y formacionele.com: 4 cada uno.",
          ] },
          { type: "p", text: "La mayoría de las citas vienen de páginas que ya estaban en los resultados normales de la misma búsqueda: **163 de 238 (68 %)**, y en español **116 de 160 (72 %)**. El dominio del primer resultado orgánico estaba citado en 27 de las 37 vistas. De las 75 citas que llegan de fuera de los resultados orgánicos, 24 son de YouTube. Dicho de otra forma: la IA de Google cita sobre todo lo que Google ya posicionaba, más vídeos." },
        ],
      },
      {
        id: "que-desaparece",
        title: "Lo que casi no aparece: fragmentos, preguntas y resultados",
        blocks: [
          { type: "ul", items: [
            "**Fragmentos destacados: ninguno** en las 42 búsquedas. El recuadro con un párrafo extraído de una web, que durante años fue el premio de una buena página, no salió ni una vez.",
            "**«Otras preguntas de los usuarios»: ninguna en las 31 búsquedas en español** y sí en 9 de las 11 en inglés.",
            "**Menos resultados orgánicos por página.** Google mostró 8 resultados en 25 de las 42 búsquedas y 10 solo en una. Con la vista creada con IA arriba, el quinto resultado queda lejos de la primera pantalla.",
            "**Documentos PDF, todavía muchos.** Hubo al menos un PDF entre los resultados en 19 de las 31 búsquedas en español. «Fichas ele gratis pdf» tuvo seis.",
          ] },
          { type: "p", text: "Las búsquedas en inglés tienen otro problema: «spanish teacher resources» y «spanish lesson plans» devuelven sobre todo material escolar de Estados Unidos, pensado para institutos, no para clases de adultos ni para ELE en el sentido europeo o latinoamericano." },
        ],
      },
      {
        id: "para-quien-busca",
        title: "Qué cambia para el profe que busca material",
        blocks: [
          { type: "p", text: "La vista creada con IA resume bien qué es algo («qué son los conectores», «cuándo se usa por y cuándo para»). Sirve menos cuando lo que necesitas es una actividad que puedas dar hoy, con nivel y soluciones. Tres hábitos ayudan:" },
          { type: "ol", items: [
            "**Pide el formato y el nivel en la búsqueda.** «ser y estar ejercicios B1 con soluciones» devuelve páginas más concretas que «ser y estar». En nuestra muestra, las búsquedas de ejercicios fueron las que más veces salieron sin vista creada con IA o con menos fuentes (3 o 4).",
            "**Abre las fuentes, no solo el resumen.** Las fuentes citadas suelen ser las mismas páginas del top 10, así que el resumen no te ahorra comprobar el nivel, la variedad de español y si el material trae soluciones.",
            "**Busca en español para material de ELE.** En inglés, la IA y los resultados se inclinan hacia el sistema escolar de Estados Unidos.",
          ] },
          { type: "p", text: "Si buscas por tema, en Material ELE tienes páginas que ya vienen ordenadas por nivel: [conectores](/material-ele/conectores), [perífrasis verbales](/material-ele/perifrasis-verbales), [preposiciones](/material-ele/preposiciones), [ser y estar](/material-ele/ser-y-estar), [por y para](/material-ele/por-y-para), [indefinido e imperfecto](/material-ele/indefinido-e-imperfecto), [subjuntivo](/material-ele/subjuntivo), [imperativo](/material-ele/imperativo), [gustar](/material-ele/gustar) y [futuro](/material-ele/futuro). Para comprensión auditiva, una de las búsquedas que se quedó sin IA, está [comprensión auditiva por nivel](/material-ele/comprension-auditiva)." },
          { type: "p", text: "Para elegir entre todo lo que encuentres, la guía [materiales para enseñar español](/material-ele/guia/materiales-para-ensenar-espanol) explica cinco criterios, y [recursos ELE gratis](/material-ele/guia/recursos-ele-gratis) reúne webs abiertas de otros autores. Si buscas ejercicios para corregir en clase, [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) explica tres formas de hacerlo." },
        ],
      },
      {
        id: "para-quien-publica",
        title: "Qué cambia para el profe que publica material",
        blocks: [
          { type: "p", text: "Muchos profes de ELE tienen un blog, una tienda de materiales o un canal. Para ellos, la muestra deja tres observaciones. Son observaciones de un día y 42 búsquedas, no reglas de Google:" },
          { type: "ol", items: [
            "**Estar en los resultados sigue siendo la puerta de entrada.** Siete de cada diez citas en español fueron a páginas que ya estaban entre los resultados orgánicos de esa búsqueda.",
            "**El vídeo tiene un sitio propio.** YouTube fue la fuente más citada y la única que entra con frecuencia sin estar en los resultados orgánicos. Un vídeo corto que explique el mismo punto que tu ficha amplía dónde puede aparecer tu trabajo.",
            "**El clic no está garantizado.** Si la vista creada con IA ya contesta qué es el pretérito perfecto, la visita llega cuando la página ofrece algo que el resumen no trae: la actividad, el audio, las soluciones o la secuencia de una clase.",
          ] },
          { type: "p", text: "Por eso nuestras páginas de tema muestran algo que se usa en clase, no solo una explicación: la tabla de [preguntas de conversación](/material-ele/preguntas-de-conversacion) con la pregunta de seguimiento y el error típico, o el mapa del [nivel B2](/material-ele/b2) de función a gramática y clase." },
        ],
      },
      {
        id: "spanishcue",
        title: "Dónde sale SpanishCue en estas búsquedas",
        blocks: [
          { type: "p", text: "Lo publicamos también porque nos afecta. En la muestra, SpanishCue salió entre los diez primeros resultados en **tres búsquedas**: 2.º en «ejercicios ele con soluciones», 3.º en «spanish subjunctive lesson plan» y 7.º en «actividades de conversación en español para adultos». Las tres páginas son guías escritas a mano. La vista creada con IA nos citó en dos de las tres; en «ejercicios ele con soluciones», aun estando segundos, no aparecimos entre sus enlaces visibles." },
          { type: "p", text: "Ninguna de nuestras páginas generadas por plantilla entró en el top 10 de estas búsquedas. Es una de las razones por las que estamos reescribiendo a mano las páginas de tema con un elemento propio en cada una, en lugar de publicar más páginas." },
          { type: "p", text: "Las guías que sí salieron son [ejercicios ELE con soluciones](/material-ele/guia/ejercicios-ele-con-soluciones) y [actividades de conversación para adultos](/material-ele/guia/actividades-de-conversacion-en-espanol-para-adultos), además de la guía en inglés del subjuntivo." },
        ],
      },
      {
        id: "las-42-busquedas",
        title: "Las 42 búsquedas, una por una",
        blocks: [
          { type: "p", text: "Esta es la lista completa, en el orden en que se buscaron. «Fuentes visibles» son los dominios enlazados en la vista creada con IA sin desplegarla." },
          { type: "ul", items: [
            "**material ele**: vista creada con IA con 10 fuentes visibles, YouTube entre ellas.",
            "**fichas ele**: vista creada con IA con 5 fuentes visibles.",
            "**fichas ele gratis pdf**: vista creada con IA con 5 fuentes visibles.",
            "**actividades de conversación en español para adultos**: vista creada con IA con 10 fuentes visibles, YouTube entre ellas.",
            "**actividades ele conversación**: vista creada con IA con 6 fuentes visibles, YouTube entre ellas.",
            "**comprensión auditiva a1 español**: sin vista creada con IA.",
            "**comprensión auditiva a2 español**: sin vista creada con IA.",
            "**comprensión auditiva b1 español**: vista creada con IA con 6 fuentes visibles, YouTube entre ellas.",
            "**juegos de conversación en español**: vista creada con IA con 6 fuentes visibles, YouTube entre ellas.",
            "**recursos para profesores de español**: vista creada con IA con 8 fuentes visibles, YouTube entre ellas.",
            "**materiales para enseñar español**: vista creada con IA con 10 fuentes visibles, YouTube entre ellas.",
            "**ejercicios ele con soluciones**: vista creada con IA con 4 fuentes visibles.",
            "**futuro ele**: sin vista creada con IA.",
            "**ejercicios del imperativo**: vista creada con IA con 3 fuentes visibles.",
            "**ejercicios verbo gustar**: sin vista creada con IA.",
            "**objeto directo e indirecto ejercicios**: vista creada con IA con 6 fuentes visibles, YouTube entre ellas.",
            "**verbos reflexivos ele**: vista creada con IA con 5 fuentes visibles, YouTube entre ellas.",
            "**preposiciones ele ejercicios**: vista creada con IA con 3 fuentes visibles.",
            "**condicional ele**: vista creada con IA con 7 fuentes visibles, YouTube entre ellas.",
            "**ser y estar ejercicios**: vista creada con IA con 5 fuentes visibles, YouTube entre ellas.",
            "**por y para ejercicios**: vista creada con IA con 4 fuentes visibles, YouTube entre ellas.",
            "**indefinido e imperfecto ejercicios**: sin vista creada con IA.",
            "**presente de subjuntivo ejercicios**: vista creada con IA con 3 fuentes visibles.",
            "**perífrasis verbales ele**: vista creada con IA con 6 fuentes visibles, YouTube entre ellas.",
            "**conectores ele**: vista creada con IA con 8 fuentes visibles, YouTube entre ellas.",
            "**preguntas para clase de conversación en español**: vista creada con IA con 7 fuentes visibles, YouTube entre ellas.",
            "**roleplays en español**: vista creada con IA con 5 fuentes visibles, YouTube entre ellas.",
            "**material ele b2**: vista creada con IA con 10 fuentes visibles, YouTube entre ellas.",
            "**planes de clase ele**: vista creada con IA con 7 fuentes visibles, YouTube entre ellas.",
            "**conjugación verbo tener**: vista creada con IA con 6 fuentes visibles, YouTube entre ellas.",
            "**verbos con preposición**: vista creada con IA con 5 fuentes visibles, YouTube entre ellas.",
            "**spanish conversation questions** (en inglés): vista creada con IA sin enlaces visibles.",
            "**spanish teaching resources** (en inglés): vista creada con IA con 7 fuentes visibles.",
            "**spanish teacher resources** (en inglés): vista creada con IA con 7 fuentes visibles.",
            "**spanish tutor cost** (en inglés): vista creada con IA con 7 fuentes visibles.",
            "**how much do spanish tutors charge** (en inglés): vista creada con IA con 8 fuentes visibles.",
            "**how to teach spanish online** (en inglés): vista creada con IA con 7 fuentes visibles.",
            "**spanish conversation activities** (en inglés): vista creada con IA con 8 fuentes visibles, YouTube entre ellas.",
            "**por vs para activities** (en inglés): vista creada con IA con 8 fuentes visibles, YouTube entre ellas.",
            "**spanish lesson plans** (en inglés): vista creada con IA con 8 fuentes visibles, YouTube entre ellas.",
            "**spanish subjunctive lesson plan** (en inglés): vista creada con IA con 8 fuentes visibles, YouTube entre ellas.",
            "**tener conjugation** (en inglés): vista creada con IA con 10 fuentes visibles, YouTube entre ellas.",
          ] },
        ],
      },
      {
        id: "citar",
        title: "Cómo citar estos datos",
        blocks: [
          { type: "p", text: "Puedes citar estas cifras en un artículo, un podcast o una formación de profesores. Pedimos dos cosas: que digas que es una muestra de **42 búsquedas, desde España, el 26 de noviembre de 2026**, y que enlaces esta página, donde están el método y la lista completa." },
          { type: "p", text: "Una forma corta de citarlo: «Según una medición de SpanishCue del 26/11/2026, la vista creada con IA de Google apareció en 37 de 42 búsquedas típicas de profesores de ELE hechas desde España». Si repetimos la medición, la publicaremos con su fecha y dejaremos esta como referencia." },
          { type: "p", text: "Si te interesa el lado práctico, la guía [cómo dar clases de español online](/material-ele/guia/como-dar-clases-de-espanol-online) y las [fichas ELE para imprimir y proyectar](/material-ele/guia/fichas-ele-para-imprimir-y-proyectar) siguen siendo el punto de partida para preparar una clase sin depender de lo que muestre Google ese día." },
        ],
      },
    ],
    faq: [
      { question: "¿Qué es la vista creada con IA de Google?", answer: "Es el bloque que Google muestra encima de los resultados con un resumen escrito por su IA y enlaces a las páginas que usó. En inglés se llama AI Overview. En nuestra medición del 26/11/2026 apareció en 37 de 42 búsquedas de profesores de ELE." },
      { question: "¿En qué búsquedas de profes de ELE no salió la IA de Google?", answer: "En cinco: «comprensión auditiva a1 español», «comprensión auditiva a2 español», «futuro ele», «ejercicios verbo gustar» e «indefinido e imperfecto ejercicios». Cuatro de ellas piden ejercicios o audios concretos." },
      { question: "¿Qué webs cita más la IA de Google cuando un profe busca material de ELE?", answer: "En la muestra, YouTube fue la más citada (25 de 37 vistas creadas con IA). Entre las webs de ELE, profedeele.es apareció en 16 de las 26 vistas en español, profe-de-espanol.de en 10 y todoele.net en 8." },
      { question: "¿Los datos sirven para otros países?", answer: "No directamente. Las búsquedas se hicieron desde España, con sesión de Google iniciada, un solo día. En otros países y en otras fechas los resultados pueden ser distintos." },
      { question: "¿Puedo usar estos datos en un artículo o un podcast?", answer: "Sí. Indica que es una muestra de 42 búsquedas desde España del 26 de noviembre de 2026 y enlaza esta página, que tiene el método y la lista completa." },
    ],
    related: ["preguntas-de-conversacion", "conectores", "comprension-auditiva", "b2"],
  },
  {
    slug: "actividades-de-navidad-para-clase-de-espanol",
    path: `${GUIAS_PATH}/actividades-de-navidad-para-clase-de-espanol`,
    title: "Actividades de Navidad para clase de español (A1–B2, sin preparación)",
    description: "Ocho actividades de Navidad para la última semana de clase de español, de A1 a B2: nivel, tiempo, objetivo y qué decir. Para imprimir o proyectar.",
    h1: "Actividades de Navidad para la última semana de clase (A1–B2)",
    kicker: "Guía estacional · Diciembre",
    intro: "Material ELE de Navidad para la última semana antes de las vacaciones: ocho actividades de A1 a B2, cada una con nivel, minutos, objetivo y la frase con la que arrancar. También está en PDF gratis, al final de esta guía.",
    keywords: ["actividades de navidad para clase de español", "material ELE navidad", "navidad ELE", "actividades navideñas español", "última clase antes de navidad español", "navidad clase de español adultos"],
    published: "2026-12-03",
    lessonIds: [389, 288, 289, 332],
    sections: [
      {
        id: "ultima-semana",
        title: "Cómo usar la última semana antes de Navidad",
        blocks: [
          { type: "p", text: "La última semana de diciembre no es buen momento para gramática nueva: los alumnos llegan cansados y con la cabeza en las vacaciones. Funciona mejor repasar lo del trimestre con un tema que les apetece. Las ocho actividades de abajo hacen eso: cada una recicla un punto que el alumno ya conoce (gustar, pronombres, deseos, pasado) dentro de una situación navideña." },
          { type: "p", text: "Elige dos o tres por sesión. Para una clase de 45 minutos, una actividad corta de entrada, una larga en el centro y una de cierre. Si no tienes tiempo de preparar nada, la guía [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido) explica cómo encadenarlas." },
        ],
      },
      {
        id: "ocho-actividades",
        title: "Ocho actividades de Navidad, de A1 a B2",
        blocks: [
          { type: "ol", items: [
            "**La mesa de Nochebuena (A1, 10 min).** Objetivo: gustar y vocabulario de comida. Cada alumno dibuja o enumera lo que se come el 24 en su casa y dice qué le gusta y qué no. Qué decir: «En mi casa cenamos… A mí me encanta… No me gusta nada…». Repaso previo: [gustar y encantar](/gramatica/gustar-y-encantar), la clase de A1.",
            "**Mi familia en Navidad (A1, 8 min).** Objetivo: familia y presente. ¿Quién viene a casa, quién cocina, quién llega tarde? Se apoya en la actividad [Mi familia, tu familia](/material-ele/actividad/mi-familia-tu-familia).",
            "**Regalos para todos (A2, 8 min).** Objetivo: pronombres de objeto indirecto. El alumno reparte regalos imaginarios: «A mi hermana le regalo un libro». La versión completa está en [Regalos para todos](/material-ele/actividad/regalos-para-todos).",
            "**¿A quién se lo regalas? (A2–B1, 12 min).** Objetivo: pronombres dobles. Con tarjetas de objetos, cada alumno decide a quién se lo da y por qué: «Se lo regalo a mi padre porque…». Actividad del banco: [¿A quién se lo regalas?](/material-ele/actividad/a-quien-se-lo-regalas).",
            "**El peor regalo de mi vida (A2–B1, 10 min).** Objetivo: indefinido e imperfecto. «Tenía ocho años, era Navidad y me regalaron…». El fondo en imperfecto, la acción en indefinido. Repaso gratis: [indefinido e imperfecto](/gramatica/indefinido-e-imperfecto).",
            "**Deseos para el año que viene (B1, 8 min).** Objetivo: ojalá y querer que + subjuntivo. Cada alumno escribe tres deseos para otra persona de la clase y se los lee. Actividad: [Ojalá, ojalá](/material-ele/actividad/ojala-ojala); teoría en la clase [Deseos: querer que, esperar que, ojalá](/gramatica/deseos-querer-que-esperar-que-ojala).",
            "**En mi país se celebra así (B1, 8 min).** Objetivo: se impersonal. «En mi país se cena el 24, se abren los regalos el 25…». Comparan costumbres sin juzgar. Base: [En mi país se](/material-ele/actividad/en-mi-pais-se).",
            "**Debate: ¿Papá Noel o los Reyes? (B2, 15 min).** Objetivo: opinar y conceder. Dos equipos defienden cuándo deben llegar los regalos, con «aunque», «es verdad que… pero» y «no creo que». Para preparar el lenguaje: [indicativo o subjuntivo](/material-ele/indicativo-o-subjuntivo).",
          ] },
        ],
      },
      {
        id: "por-nivel",
        title: "Qué cambia de un nivel a otro",
        blocks: [
          { type: "ul", items: [
            "**A1:** vocabulario concreto (comida, familia, regalos) con gustar y presente. Nada de comparar culturas en abstracto: listas, dibujos y frases cortas.",
            "**A2:** el pasado entra en juego. El alumno cuenta una Navidad de su infancia y reparte regalos con pronombres.",
            "**B1:** deseos con subjuntivo y costumbres con «se». Es el nivel en el que las actividades de Navidad sirven de verdad para practicar gramática nueva sin que se note.",
            "**B2:** opinión y argumentación. El tema da para debatir consumo, familia y tradiciones con concesivas.",
          ] },
          { type: "p", text: "Para más material del mismo tema por niveles, mira [fiestas y tradiciones](/material-ele/cultura/fiestas-y-tradiciones) y su página de [B2](/material-ele/cultura/fiestas-y-tradiciones/b2)." },
        ],
      },
      {
        id: "navidad-hispana",
        title: "Datos de la Navidad hispana que dan conversación",
        blocks: [
          { type: "ul", items: [
            "**El 22 de diciembre** se sortea en España la Lotería de Navidad, «el Gordo». Muchos españoles la consideran el inicio real de las fiestas.",
            "**Del 16 al 24 de diciembre** se celebran en México las posadas: nueve noches que recuerdan el viaje de María y José buscando alojamiento, con piñatas y ponche.",
            "**El 24 de diciembre** es Nochebuena, y en casi todo el mundo hispano la cena principal es esa noche, no el 25.",
            "**El 28 de diciembre** es el Día de los Santos Inocentes: se gastan bromas, como el 1 de abril en otros países.",
            "**El 31 de diciembre** en España se toman doce uvas con las campanadas de medianoche.",
            "**En el hemisferio sur** (Argentina, Chile, Uruguay) la Navidad cae en verano: mucha gente cena al aire libre y hay fuegos artificiales a medianoche.",
            "**El nacimiento** se llama belén en España, pesebre en gran parte de Sudamérica y nacimiento en México. Es un buen ejemplo de variación léxica para B1.",
          ] },
          { type: "p", text: "Cada dato sirve como pregunta de apertura: «¿Qué se hace en tu país el 28 de diciembre?». Hay más preguntas por nivel en [preguntas de conversación](/material-ele/preguntas-de-conversacion)." },
        ],
      },
      {
        id: "clases-3d",
        title: "Dos clases 3D para la semana de fiestas",
        blocks: [
          { type: "p", text: "Si quieres una clase entera en pantalla, SpanishCue tiene dos mundos 3D de temporada: [Nochebuena en la Calle de la Estrella](/recursos/actividad-de-conversacion-a0-c2-nochebuena-en-la-calle-de-la-estrella) y [Nochevieja: la cuenta atrás a 2027](/recursos/actividad-de-conversacion-a0-c2-nochevieja-la-cuenta-atras-a-2027). El alumno recorre una calle en fiestas, habla con los vecinos y escucha las conversaciones. Son clases PRO; las actividades de esta página son gratis." },
          { type: "p", text: "Para grupos que prefieren jugar, los [juegos para clase de español](/material-ele/juegos-para-clase-de-espanol) funcionan con cualquier tema, también el navideño." },
        ],
      },
      {
        id: "grupo-y-particular",
        title: "Clase particular online y grupo grande",
        blocks: [
          { type: "p", text: "Con un solo alumno por videollamada, el profesor hace de compañero: reparte también regalos, cuenta su peor regalo y escribe deseos para el alumno. Así hay modelo de lengua y la actividad no se convierte en un interrogatorio. Las fichas se comparten en pantalla y el alumno escribe en el chat." },
          { type: "p", text: "Con un grupo de más de quince, las actividades de A2 y B1 se hacen en parejas y solo dos o tres parejas salen a contar el resultado. El debate de B2 funciona mejor con cuatro equipos y un turno de un minuto por equipo, con alguien que controla el tiempo." },
        ],
      },
      {
        id: "imprimir",
        title: "Cómo imprimir y corregir",
        blocks: [
          { type: "p", text: "Si prefieres el cuadernillo ya maquetado, descarga el [material ELE de Navidad en PDF](/descargas/material-ele-de-navidad): dos páginas con las ocho actividades y los datos de la Navidad hispana, con licencia CC BY." },
          { type: "p", text: "El botón de imprimir de esta página genera un PDF con las ocho actividades. Cada actividad enlazada tiene su propia ficha con pasos, frases modelo y corrección. Para corregir sin cortar la conversación, apunta los errores mientras hablan y dedica los tres últimos minutos a los tres más repetidos." },
          { type: "p", text: "Si quieres ejercicios con soluciones para el mismo repaso, usa los de [pronombres de objeto](/material-ele/ejercicio/pronombres-de-objeto) y [subjuntivo](/material-ele/ejercicio/subjuntivo)." },
          { type: "p", text: "Después de las fiestas, el mismo formato sigue en febrero con las [actividades de San Valentín](/material-ele/guia/actividades-de-san-valentin-para-clase-de-espanol) y las [actividades de Carnaval](/material-ele/guia/actividades-de-carnaval-para-clase-de-espanol)." },
        ],
      },
    ],
    faq: [
      { question: "¿Qué actividad de Navidad hago con alumnos adultos de A1?", answer: "La mesa de Nochebuena: cada alumno cuenta qué se come el 24 en su casa y qué le gusta. Solo necesita gustar, presente y vocabulario de comida, y dura diez minutos." },
      { question: "¿Cómo trabajo la Navidad si mis alumnos no la celebran?", answer: "Con la actividad «En mi país se celebra así»: cada uno explica su fiesta familiar más importante y la compara con la Navidad. El objetivo lingüístico es el mismo y nadie queda fuera." },
      { question: "¿Cuántas actividades caben en una clase de 45 minutos?", answer: "Tres: una corta de entrada (8 o 10 minutos), una larga en el centro (12 a 15) y una de cierre. Con la corrección final, cubren la sesión entera." },
      { question: "¿Las actividades de Navidad son gratis?", answer: "Sí. Esta guía y todas las actividades enlazadas se abren e imprimen sin registro. Las clases interactivas completas son PRO, salvo «Indefinido e imperfecto», que se abre entera con la cuenta gratis." },
    ],
    related: ["subjuntivo", "pronombres-de-objeto", "preguntas-de-conversacion", "juegos-para-clase-de-espanol"],
  },
  {
    slug: "actividades-de-reyes-magos-en-clase-de-espanol",
    path: `${GUIAS_PATH}/actividades-de-reyes-magos-en-clase-de-espanol`,
    title: "Reyes Magos en clase de español: 8 actividades ELE (A1–B2)",
    description: "Actividades de Reyes Magos para clase de español, de A1 a B2: la carta, el roscón, la cabalgata y costumbres de España, México y Puerto Rico. Para imprimir.",
    h1: "Actividades de Reyes Magos para clase de español (A1–B2)",
    kicker: "Guía estacional · Enero",
    intro: "Ocho actividades del Día de Reyes para la primera clase de enero, de A1 a B2: la carta a los Reyes, el roscón, la cabalgata y cómo se celebra en España, México y Puerto Rico. Esta página se imprime en PDF con el botón de arriba.",
    keywords: ["reyes magos clase de español", "día de reyes actividades ELE", "carta a los reyes magos español", "roscón de reyes clase de español", "6 de enero clase de español"],
    published: "2026-12-03",
    lessonIds: [389, 288, 332, 350],
    sections: [
      {
        id: "primera-clase-enero",
        title: "Por qué el 6 de enero funciona en la primera clase del año",
        blocks: [
          { type: "p", text: "En España y en buena parte de América Latina los regalos de Navidad los traen los Reyes Magos la noche del 5 al 6 de enero. Para muchos alumnos es una sorpresa cultural, y eso ya es conversación. Además cae justo cuando vuelven las clases, así que sirve para retomar el ritmo sin empezar con gramática nueva." },
          { type: "p", text: "Las actividades reciclan lo que el alumno ya sabe: deseos, pronombres, pasados y descripción. Si la vuelta de vacaciones te pilla sin nada preparado, empieza por la guía [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido)." },
        ],
      },
      {
        id: "ocho-actividades",
        title: "Ocho actividades de Reyes, de A1 a B2",
        blocks: [
          { type: "ol", items: [
            "**¿Qué te trajeron los Reyes? (A1–A2, 8 min).** Objetivo: pretérito perfecto o indefinido según la variedad. «Me han traído…» en España, «me trajeron…» en América. Cada alumno dice un regalo real o inventado.",
            "**La carta a los Reyes (A2, 10 min).** Objetivo: quiero y me gustaría + nombre. El alumno escribe una carta con cinco peticiones y una excusa por lo que hizo mal en el año. Base: [Quiero, puedo, prefiero](/material-ele/actividad/quiero-puedo-prefiero).",
            "**La carta, versión B1 (B1, 10 min).** Objetivo: quiero que + subjuntivo. Ahora las peticiones son para otras personas: «Quiero que mi jefe me suba el sueldo». Teoría en la clase [Deseos: querer que, esperar que, ojalá](/gramatica/deseos-querer-que-esperar-que-ojala).",
            "**El regalo perfecto (A1–A2, 12 min).** Objetivo: describir objetos y justificar. Cada alumno elige un regalo para un compañero sin decir qué es; el resto adivina. Actividad completa: [El regalo perfecto](/material-ele/actividad/el-regalo-perfecto).",
            "**El roscón y la sorpresa (A2, 8 min).** Objetivo: hay y estar, comida. En España el roscón lleva dentro una figurita y un haba: a quien le toca la figurita lo coronan, y quien encuentra el haba paga el roscón. El alumno explica una costumbre de comida de su país con la misma estructura. Repaso: [hay y estar](/material-ele/ejercicio/hay-y-estar).",
            "**La cabalgata en imperfecto (A2–B1, 10 min).** Objetivo: describir en pasado. Con una foto de una cabalgata del 5 de enero, el alumno cuenta qué había, cómo era y qué hacía la gente. Repaso gratis: [indefinido e imperfecto](/gramatica/indefinido-e-imperfecto).",
            "**Tres países, una fiesta (B1, 12 min).** Objetivo: comparar con «mientras que» y «en cambio». En México, quien encuentra el niño en la rosca invita a tamales el 2 de febrero; en Puerto Rico, los niños dejan hierba en una caja para los camellos; en España, los niños dejan los zapatos en la ventana o junto al árbol. El alumno compara las tres costumbres con la suya.",
            "**¿Carbón o regalos? (B2, 12 min).** Objetivo: valorar el año con subjuntivo y concesivas. A los niños que se portan mal, según la tradición, los Reyes les dejan carbón. Cada alumno defiende si merece carbón o regalos por su año: «Aunque no haya ido al gimnasio, he…». Práctica: [oraciones concesivas](/material-ele/ejercicio/oraciones-concesivas).",
          ] },
        ],
      },
      {
        id: "por-nivel",
        title: "Qué cambia de un nivel a otro",
        blocks: [
          { type: "ul", items: [
            "**A1:** regalos y objetos con presente y «me gusta». La carta se queda en una lista con «quiero».",
            "**A2:** pasado reciente para contar los regalos y «me gustaría» para pedir con cortesía; buen momento para [pedir con cortesía](/material-ele/ejercicio/pedir-con-cortesia).",
            "**B1:** la carta pasa a subjuntivo y la comparación de costumbres pide conectores de contraste.",
            "**B2:** el balance del año con concesivas y subjuntivo da para un debate largo.",
          ] },
          { type: "p", text: "Más material del tema por niveles en [fiestas y tradiciones](/material-ele/cultura/fiestas-y-tradiciones)." },
        ],
      },
      {
        id: "variedades",
        title: "Variación entre España y América que conviene explicar",
        blocks: [
          { type: "ul", items: [
            "**Pasado:** en España, «los Reyes me han traído» (perfecto, porque es hoy); en América, «me trajeron» (indefinido). Las dos son correctas en su variedad: explica las dos y deja que el alumno elija la de su profesor o su objetivo.",
            "**Rosca o roscón:** «roscón de Reyes» en España, «rosca de Reyes» en México.",
            "**Quién trae los regalos:** en algunos países los trae el Niño Jesús o Papá Noel el 25, y los Reyes solo traen algo pequeño, o nada.",
          ] },
          { type: "p", text: "Para trabajar más diferencias de registro y variedad, la clase de C2 [voseo, tuteo y ustedeo](/gramatica/voseo-tuteo-y-ustedeo-cambios-pragmaticos) es útil con grupos avanzados." },
        ],
      },
      {
        id: "sesion-45",
        title: "Una sesión de 45 minutos con las actividades de Reyes (A2–B1)",
        blocks: [
          { type: "ol", items: [
            "**Entrada (8 min).** «¿Qué te trajeron los Reyes?»: cada alumno dice un regalo, real o inventado, y el resto pregunta quién se lo regaló y si le gustó. Si el grupo duda con los pronombres, repasa antes [¿A quién se lo regalas?](/material-ele/actividad/a-quien-se-lo-regalas).",
            "**Lectura cultural (7 min).** El profesor cuenta en dos minutos cómo es la noche del 5 de enero en España: la cabalgata, los zapatos, el carbón y el roscón. Los alumnos anotan tres cosas que en su país se hacen distinto.",
            "**La carta (15 min).** Cada alumno escribe su carta a los Reyes con cinco peticiones y una disculpa. En A2, con «quiero» y «me gustaría»; en B1, con «quiero que» y subjuntivo. Se leen en voz alta y la clase decide quién merece carbón.",
            "**Comparación (10 min).** Tres países, una fiesta: México, Puerto Rico y España frente a la fiesta de invierno de cada alumno, con la estructura de [En mi país se](/material-ele/actividad/en-mi-pais-se).",
            "**Cierre (5 min).** Los tres errores más repetidos en la pizarra, sin nombres, y una frase correcta de cada alumno.",
          ] },
        ],
      },
      {
        id: "grupo-y-particular",
        title: "Clase particular online y grupo grande",
        blocks: [
          { type: "p", text: "Con un alumno por videollamada, el profesor escribe también su carta y la lee primero: el alumno oye el modelo antes de producir. La comparación de países se hace con fotos compartidas en pantalla. Con grupos grandes, la carta se escribe en parejas y solo se leen cuatro o cinco; el resto se cuelga en la pared o en un documento compartido para leerlas al final." },
        ],
      },
      {
        id: "imprimir",
        title: "Cómo imprimir y seguir después de Reyes",
        blocks: [
          { type: "p", text: "El botón de imprimir de esta página genera el PDF con las ocho actividades. Para el resto de la semana de vuelta, las [preguntas de conversación por nivel](/material-ele/preguntas-de-conversacion) y los [juegos para clase de español](/material-ele/juegos-para-clase-de-espanol) dan para varias sesiones sin preparar nada." },
          { type: "p", text: "Si los alumnos llegan con propósitos para el año, enlaza con las [actividades de propósitos de año nuevo](/material-ele/guia/propositos-de-ano-nuevo-actividades-ele)." },
          { type: "p", text: "Y para febrero, las [actividades de San Valentín](/material-ele/guia/actividades-de-san-valentin-para-clase-de-espanol) y las [actividades de Carnaval](/material-ele/guia/actividades-de-carnaval-para-clase-de-espanol) siguen el mismo formato." },
          { type: "p", text: "Si quieres una clase entera en pantalla, el mundo 3D [Nochebuena en la Calle de la Estrella](/recursos/actividad-de-conversacion-a0-c2-nochebuena-en-la-calle-de-la-estrella) tiene una escena de Reyes Magos contra Papá Noel y casas que celebran como en España, México, Puerto Rico y otros países. Sirve para todos los niveles, de principiante a C2, para comparar quién trae los regalos en cada casa. Es una clase PRO; las actividades de esta página son gratis." },
        ],
      },
    ],
    faq: [
      { question: "¿Cuándo se celebra el Día de Reyes?", answer: "El 6 de enero. La noche del 5 los niños dejan los zapatos preparados y por la mañana encuentran los regalos. La tarde del 5 hay cabalgatas en muchas ciudades de España." },
      { question: "¿Qué actividad de Reyes sirve para A1?", answer: "«¿Qué te trajeron los Reyes?»: cada alumno dice un regalo con una frase. Para A1 basta con «me han traído» o «me trajeron» y el nombre del objeto." },
      { question: "¿Cómo se explica la diferencia entre «me han traído» y «me trajeron»?", answer: "En España se usa el perfecto para algo que pasó hoy; en gran parte de América se usa el indefinido. Las dos formas son correctas: lo importante es que el alumno sea coherente con la variedad que aprende." },
      { question: "¿Las actividades de Reyes son gratis?", answer: "Sí. La guía y las actividades enlazadas se abren e imprimen sin registro. Las clases interactivas completas son PRO, salvo «Indefinido e imperfecto», que se abre entera con la cuenta gratis." },
    ],
    related: ["subjuntivo", "indefinido-e-imperfecto", "preguntas-de-conversacion", "juegos-para-clase-de-espanol"],
  },
  {
    slug: "propositos-de-ano-nuevo-actividades-ele",
    path: `${GUIAS_PATH}/propositos-de-ano-nuevo-actividades-ele`,
    title: "Propósitos de año nuevo en clase de español: 8 actividades ELE",
    description: "Actividades de propósitos de año nuevo para clase de español, de A2 a C1: futuro, ir a, condicionales, subjuntivo y balance del año. Para imprimir.",
    h1: "Propósitos de año nuevo: actividades para clase de español (A2–C1)",
    kicker: "Guía estacional · Enero",
    intro: "Ocho actividades de propósitos de año nuevo para las primeras clases de enero, de A2 a C1. Cada una practica un punto concreto: ir a, futuro, condicionales, subjuntivo o el balance del año en pasado. Esta página se imprime en PDF con el botón de arriba.",
    keywords: ["propósitos de año nuevo clase de español", "actividades año nuevo ELE", "propósitos año nuevo español futuro", "primera clase de enero español"],
    published: "2026-12-03",
    lessonIds: [402, 389, 461],
    sections: [
      {
        id: "por-que",
        title: "Por qué los propósitos funcionan en enero",
        blocks: [
          { type: "p", text: "Los propósitos de año nuevo son el tema perfecto para practicar el futuro, porque todo el mundo tiene alguno y casi nadie lo cumple. Eso da para hablar con humor y sin miedo a contar algo demasiado personal. Las ocho actividades van de A2 a C1 y cada una se centra en una estructura, para que la clase tenga un objetivo claro." },
          { type: "p", text: "Si la primera semana de enero llega sin plan, la guía [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido) explica cómo montar la sesión con estas actividades." },
        ],
      },
      {
        id: "ocho-actividades",
        title: "Ocho actividades de propósitos, de A2 a C1",
        blocks: [
          { type: "ol", items: [
            "**Este año voy a… (A2, 8 min).** Objetivo: ir a + infinitivo. Cada alumno dice tres planes y la clase vota cuál es más realista. Base: [El fin de semana ya decidido](/material-ele/actividad/el-fin-de-semana-ya-decidido).",
            "**El balance del año (A2–B1, 10 min).** Objetivo: pretérito perfecto o indefinido. «Este año he aprendido… / no he conseguido…», o con indefinido según la variedad del grupo. Repaso: [pretérito perfecto](/material-ele/ejercicio/preterito-perfecto).",
            "**Mi plan de estudio (A2–B1, 10 min).** Objetivo: planes con horarios y frecuencia. El alumno organiza cómo va a estudiar español este año. Actividad completa: [Mi plan de estudio](/material-ele/actividad/mi-plan-de-estudio).",
            "**Dejar de, empezar a, volver a (B1, 10 min).** Objetivo: perífrasis. «Voy a dejar de fumar, voy a empezar a correr, voy a volver a leer». Práctica: [perífrasis verbales](/material-ele/ejercicio/perifrasis-verbales) y la actividad [Antes solía, ahora suelo](/material-ele/actividad/antes-solia-ahora-suelo).",
            "**Si cumplo mi propósito… (B1, 10 min).** Objetivo: condicionales reales. «Si voy al gimnasio tres veces por semana, en junio podré correr diez kilómetros». Teoría en la clase [Condiciones reales: si + presente y futuro](/gramatica/condiciones-reales-si-presente-y-futuro) y la actividad [Planes con condiciones](/material-ele/actividad/planes-con-condiciones).",
            "**El horóscopo de la clase (A2–B1, 10 min).** Objetivo: futuro simple. Cada alumno escribe el horóscopo del año de un compañero: «Conocerás a alguien importante». Actividad: [El horóscopo de la clase](/material-ele/actividad/el-horoscopo-de-la-clase).",
            "**Ojalá este año… (B1, 8 min).** Objetivo: ojalá + subjuntivo para lo que no depende de nosotros. «Ojalá haga buen tiempo en mis vacaciones». Teoría: [Deseos: querer que, esperar que, ojalá](/gramatica/deseos-querer-que-esperar-que-ojala).",
            "**¿Por qué fallan los propósitos? (B2–C1, 15 min).** Objetivo: hipótesis y argumentación. El grupo explica por qué la mayoría abandona sus propósitos con futuro de probabilidad y condicional: «Será que nos ponemos metas demasiado grandes». Teoría: [futuro y condicional de probabilidad](/gramatica/futuro-y-condicional-de-probabilidad).",
          ] },
        ],
      },
      {
        id: "por-nivel",
        title: "Qué cambia de un nivel a otro",
        blocks: [
          { type: "ul", items: [
            "**A2:** ir a + infinitivo y el balance del año con pasado reciente. Frases cortas, propósitos concretos.",
            "**B1:** condicionales reales, perífrasis y ojalá. El alumno ya explica cómo va a cumplir el propósito y qué pasará si lo cumple.",
            "**B2:** la conversación pasa de los propósitos propios a por qué la gente los abandona, con hipótesis.",
            "**C1:** argumentar con matices: «Por mucho que me lo proponga…», «De no ser por…».",
          ] },
          { type: "p", text: "Para el futuro en todos los niveles, la página de [futuro](/material-ele/futuro) reúne actividades y clases, y el [ejercicio de futuro](/material-ele/ejercicio/futuro) tiene soluciones." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos al hablar de propósitos",
        blocks: [
          { type: "ul", items: [
            "**«Voy a ir al gimnasio más»:** el adverbio va detrás del complemento, «voy a ir más al gimnasio».",
            "**«Si iré al gimnasio…»:** detrás de «si» condicional no va futuro: «si voy al gimnasio, adelgazaré».",
            "**«Ojalá voy de vacaciones»:** con «ojalá», subjuntivo: «ojalá vaya».",
            "**«Dejar fumar»:** falta la preposición, «dejar de fumar». Lo mismo con «empezar a» y «volver a».",
          ] },
          { type: "p", text: "Cuatro errores, cuatro frases: apúntalos en la pizarra al principio y pide a los alumnos que los eviten durante toda la sesión. Funciona mejor que corregir al final." },
        ],
      },
      {
        id: "tradiciones",
        title: "Tradiciones de fin de año en el mundo hispano",
        blocks: [
          { type: "ul", items: [
            "**Doce uvas:** en España se toma una uva con cada campanada de medianoche, y la costumbre ha pasado a otros países.",
            "**Ropa interior de color:** en muchos países se lleva ropa interior roja o amarilla para atraer el amor o el dinero en el año nuevo.",
            "**La maleta:** en Colombia y otros países hay quien da una vuelta a la manzana con una maleta a medianoche para viajar durante el año.",
            "**El año viejo:** en Ecuador y en partes de Colombia se quema un muñeco que representa el año que termina.",
          ] },
          { type: "p", text: "Cada costumbre es una pregunta de apertura: «¿Qué haces tú a medianoche?». Más preguntas por nivel en [preguntas de conversación](/material-ele/preguntas-de-conversacion), y la clase 3D [Nochevieja: la cuenta atrás a 2027](/recursos/actividad-de-conversacion-a0-c2-nochevieja-la-cuenta-atras-a-2027) recorre estas costumbres en pantalla (PRO)." },
        ],
      },
      {
        id: "sesion-45",
        title: "Una sesión de 45 minutos sobre propósitos (B1)",
        blocks: [
          { type: "ol", items: [
            "**Entrada (5 min).** El profesor cuenta su propio propósito y lo poco que duró el del año pasado. Pregunta: «¿Tú cumpliste el tuyo?».",
            "**Balance (10 min).** Cada alumno dice dos cosas que ha conseguido este año y una que no, con pretérito perfecto o indefinido según la variedad.",
            "**Propósitos con condiciones (15 min).** Tres propósitos por alumno, cada uno con su condición: «Si me levanto a las siete, iré a correr antes del trabajo». El compañero propone un obstáculo y el alumno responde con otra condición.",
            "**Ojalá (8 min).** Deseos que no dependen del alumno, para cerrar la parte de gramática.",
            "**Cierre (7 min).** La clase elige el propósito más realista y el menos realista, y el profesor repasa los tres errores más repetidos.",
          ] },
        ],
      },
      {
        id: "grupo-y-particular",
        title: "Clase particular online y grupo grande",
        blocks: [
          { type: "p", text: "Con un solo alumno, el profesor hace de compañero y comparte sus propios propósitos; así el alumno tiene modelo y la conversación no se convierte en entrevista. Con grupos grandes, los propósitos se escriben en tarjetas anónimas, se mezclan y cada alumno lee uno y adivina de quién es. La adivinanza obliga a reformular en tercera persona: «Creo que Ana va a dejar de comer chocolate»." },
        ],
      },
      {
        id: "imprimir",
        title: "Cómo imprimir y seguir el resto del trimestre",
        blocks: [
          { type: "p", text: "El botón de imprimir de esta página genera el PDF con las ocho actividades. Guarda los propósitos que escriban los alumnos: en marzo se pueden recuperar para una actividad de pretérito perfecto («¿Has cumplido tu propósito?»)." },
          { type: "p", text: "Para practicar la diferencia entre futuro e ir a con más frases, usa el [ejercicio de futuro](/material-ele/ejercicio/futuro), y para la primera clase con un alumno nuevo en enero, el guion de la [primera clase de español](/material-ele/primera-clase-de-espanol)." },
          { type: "p", text: "En febrero, el trimestre sigue con las [actividades de San Valentín](/material-ele/guia/actividades-de-san-valentin-para-clase-de-espanol) y las [actividades de Carnaval](/material-ele/guia/actividades-de-carnaval-para-clase-de-espanol), con el mismo formato." },
        ],
      },
    ],
    faq: [
      { question: "¿Qué tiempo verbal se practica con los propósitos de año nuevo?", answer: "Sobre todo ir a + infinitivo en A2 y el futuro simple en B1, con condicionales reales («si voy al gimnasio, adelgazaré») y ojalá para lo que no depende del alumno." },
      { question: "¿Cómo hago la actividad si el alumno no tiene propósitos?", answer: "Que invente los de otra persona: un famoso, un compañero o su mascota. La estructura es la misma y quita presión." },
      { question: "¿Sirve para una clase particular online?", answer: "Sí. Todas las actividades funcionan con un solo alumno: el profesor hace de compañero y comparte sus propios propósitos para dar modelo." },
      { question: "¿Las actividades de propósitos son gratis?", answer: "Sí. La guía y las actividades enlazadas se abren e imprimen sin registro. Las clases interactivas completas son PRO." },
    ],
    related: ["futuro", "condicional", "perifrasis-verbales", "preguntas-de-conversacion"],
  },
  ...longtailGuias,
  ...longtailGuias2,
  ...longtailGuias3,
  ...growthGuias,
  ...febreroGuias,
  ...marzoGuias,
];

/** «Cómo enseñar…» guides that belong to a grammar topic page: the topic is
 *  one of the guide's related slugs (level slugs excluded), so the topic page
 *  can link to the teaching sequence for it. */
// General guides linked from the topic pages that earn the most impressions.
const MATERIALES = "materiales-para-ensenar-espanol";
const CONVERSACION_ADULTOS = "actividades-de-conversacion-en-espanol-para-adultos";
// Fórmula 60 d, 14/12: la guía estacional de propósitos (pos. ~5 en su pico de enero) desde la página de futuro.
const PROPOSITOS = "propositos-de-ano-nuevo-actividades-ele";
const featuredGuidesByTopic: Record<string, string[]> = {
  futuro: [CONVERSACION_ADULTOS, MATERIALES, PROPOSITOS],
  "comprension-auditiva": [CONVERSACION_ADULTOS, MATERIALES],
  "verbos-reflexivos": [CONVERSACION_ADULTOS, MATERIALES],
  condicional: [CONVERSACION_ADULTOS, MATERIALES],
  gustar: [CONVERSACION_ADULTOS, MATERIALES],
  "preterito-perfecto": [CONVERSACION_ADULTOS, MATERIALES],
  "perifrasis-verbales": [MATERIALES],
  imperativo: [MATERIALES],
  "presente-de-indicativo": [CONVERSACION_ADULTOS, MATERIALES],
};

export const teachingGuidesForTopic = (slug: string) =>
  /^(a|b|c)[12]$/.test(slug) ? [] : guiaPages.filter((guide) =>
    (guide.slug.startsWith("como-ensenar-") && guide.related.includes(slug)) || (featuredGuidesByTopic[slug]?.includes(guide.slug) ?? false));

export const guiaBySlug = new Map(guiaPages.map((page) => [page.slug, page]));
