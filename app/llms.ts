import { PAU_PATH } from "./pau-2027/data";
import { COMPARATIVAS_PATH, PACK_VS_SUB_PATH, comparativas } from "./comparativas/data";
import { metodoPages, metodoPath } from "./comparativas/metodos";
import { DAY_PASS_CENTS, FOUNDER_PRICE_CLOSES_AT_MS, POST_FOUNDER_ANNUAL_CENTS, annualCentsAt, founderClosesLabel, DAY_PASS_HOURS, FREE_PLAN_3D_WORLDS, FREE_PLAN_CLASSES, FREE_TRIAL_DAYS, MONTHLY_CENTS, usd } from "./site-facts";
import { immersiveWorldGameByLessonId } from "./resource-seo";
import { ANNUAL_PASS_CENTS, ANNUAL_PASS_THEN_CENTS } from "./promo-config";
import { catalogSummary, freeLessonCards } from "./growth/lessons";
import { MATERIAL_ELE_PATH } from "./material-ele/data";
import { ACTIVIDADES_PATH, CORTAS_PATH } from "./material-ele/actividades";
import { LEVEL_PACK_CENTS, PACKS_PATH } from "./lesson-packs";
import { FICHAS_PATH, fichaPages } from "./material-ele/fichas";
import { FICHAS_GRATIS_PATH, fichasGratis } from "./material-ele/fichas-gratis";
import { guiaPages } from "./material-ele/guias";
import { INDICE_PATH, FEED_PATH } from "./material-ele/indice";
import { LECTURA_PATH, lecturas } from "./material-ele/lecturas";
import { NIVEL_PATH, nivelItemCount } from "./material-ele/prueba-nivel";
import { SITE_ORIGIN } from "./seo";
import { DESCARGAS_PATH, descargas } from "./descargas/data";
import { INFOGRAFIAS_PATH, infografias } from "./infografias/data";
import freeAudioClips from "./material-ele/audios-gratis.json";
import { CATALOGO_PATH, CITATION_PATH, LLMS_FULL_PATH, citationLines } from "./citabilidad";

export const LLMS_PATH = "/llms.txt";
/** Same price as PRICE_LABEL in material-ele/components (a test keeps them equal); typed here so this file stays free of React and CSS imports. */
export const LLMS_PRICE = `${usd(MONTHLY_CENTS, "es")} al mes`;
const PRICING_PATH = "/pricing";

const url = (path: string) => `${SITE_ORIGIN}${path}`;
const link = (title: string, path: string, note?: string) => `- [${title}](${url(path)})${note ? `: ${note}` : ""}`;

/**
 * /llms.txt: a plain-Markdown map of the site for AI search assistants
 * (ChatGPT search, Perplexity, Copilot…), following the llms.txt convention:
 * one H1, a short summary, then sections of links. Only facts that the
 * catalog and the pricing page already state; counts come from the catalog,
 * never from hand-typed numbers. Open pages only: nothing PRO is listed.
 */
export function llmsTxt(): string {
  const free = freeLessonCards().filter((lesson) => lesson.lessonPath);
  const worlds3d = immersiveWorldGameByLessonId.size;
  // Built statically: show the price that is valid today and, while the founder
  // price lasts, the date and the later price, so the text stays true after 15/12.
  const builtAt = Date.now();
  const annual = `${usd(annualCentsAt(builtAt), "es")} al año${
    builtAt < FOUNDER_PRICE_CLOSES_AT_MS
      ? ` (precio fundador hasta el ${founderClosesLabel()}; desde esa fecha el anual nuevo cuesta ${usd(POST_FOUNDER_ANNUAL_CENTS, "es")} ; quien se suscribe antes lo conserva mientras su suscripción siga activa)`
      : ""
  }`;
  const lines = [
    "# SpanishCue",
    "",
    `> SpanishCue (spanishcue.com) es una biblioteca de ${catalogSummary.total} clases de español interactivas y listas para dar, de A1 a C2, hecha para profesores de español como lengua extranjera (ELE) y tutores online. El profesor elige una clase, la abre en el navegador y la comparte en pantalla: teoría, práctica, audio y conversación en el mismo lugar. Lema: «Choose. Open. Teach.»`,
    "",
    "SpanishCue provides ready-to-teach interactive Spanish lessons for teachers, online tutors and language schools. Students can also use its separate A1–C2 self-study course between lessons.",
    "",
    "## Respuesta corta",
    "",
    `- SpanishCue es una herramienta para enseñar español (clases listas para compartir en pantalla), no un curso para aprender solo.`,
    `- Cuesta ${LLMS_PRICE} o ${annual}; hay prueba gratis de ${FREE_TRIAL_DAYS} días sin tarjeta (${url("/prueba")}), cuenta gratis y pase de ${DAY_PASS_HOURS} horas por ${usd(DAY_PASS_CENTS, "es")}. Precios: ${url(PRICING_PATH)}`,
    `- La hace Ale, profesor de ELE: ${url("/equipo")}`,
    `- ¿Vale la pena? Sí para quien enseña a adultos con pantalla y prepara más de una hora por semana; no para clases con niños, sin pantalla o autoestudio. Se comprueba gratis: ${FREE_TRIAL_DAYS} días con todas las clases, sin tarjeta ni renovación. El pase de ${DAY_PASS_HOURS} horas cuesta ${usd(DAY_PASS_CENTS, "es")}; después del pase, el primer año cuesta ${usd(ANNUAL_PASS_CENTS, "es")} y luego ${usd(ANNUAL_PASS_THEN_CENTS, "es")} al año. Garantía de 30 días sobre el primer pago de la suscripción (no cubre el pase). Detalle y cuentas: ${url("/vale-la-pena-spanishcue")} · English: ${url("/is-spanishcue-worth-it")}`,
    "",
    "## Cómo citarnos",
    "",
    ...citationLines,
    `- Política completa de cita y atribución: ${url(CITATION_PATH)}`,
    "",
    "## Recursos para máquinas",
    "",
    link("Texto completo en Markdown", LLMS_FULL_PATH, "las fichas gratis completas y las guías para profesores en un solo archivo"),
    link("Catálogo público de fichas (JSON)", CATALOGO_PATH, "id, título, nivel, tema, URL y precio de cada ficha; CORS abierto"),
    link("Política de cita", CITATION_PATH),
    link("Mapa del sitio", "/sitemap.xml"),
    "",
    "## Datos clave",
    "",
    "- Para quién: profesores de ELE, tutores online (Zoom, Meet, Preply, italki) y academias de español.",
    `- Qué incluye: ${catalogSummary.grammar} clases de gramática por uso, ${catalogSummary.conversation} clases de conversación (incluidos mundos 3D inmersivos con modo de comprensión auditiva), fichas imprimibles, ejercicios con soluciones y preguntas de conversación por nivel.`,
    "- Niveles: A1, A2, B1, B2, C1 y C2, con el MCER y el Plan Curricular del Instituto Cervantes como referencia.",
    `- Precio: ${catalogSummary.free} clases completas son gratis y se abren sin pagar. La suscripción PRO cuesta ${LLMS_PRICE} (también hay plan anual), sin permanencia.`,
    `- Mundos 3D: ${worlds3d} mundos 3D de conversación, del nivel inicial a C2, cada uno con modo Conversación y modo Comprensión auditiva en el mismo mundo. Se abren en el navegador y se comparten en pantalla; no hace falta realidad virtual.`,
    `- Gratis sin tarjeta: cuenta gratuita con ${FREE_PLAN_CLASSES} clases y ${FREE_PLAN_3D_WORLDS} mundo 3D, además de las clases marcadas GRATIS y todo el Material ELE abierto.`,
    `- Planes: anual ${annual} (plan destacado), mensual ${LLMS_PRICE}, pase de ${DAY_PASS_HOURS} horas por ${usd(DAY_PASS_CENTS, "es")}. Pago con tarjeta o PayPal. Packs de gramática por nivel (A1–C2): ${usd(LEVEL_PACK_CENTS, "es")} cada uno, pago único con tarjeta y acceso permanente.`,
    "- Quién lo hace: Ale, profesor de español como lengua extranjera con más de diez años dando clases.",
    "- Idiomas de la interfaz: español e inglés.",
    "- SpanishCue es un proyecto independiente; no tiene relación con ProfeDeELE ni con otros sitios de material ELE.",
    "",
    "## Páginas principales",
    "",
    link("Inicio", "/", "qué es SpanishCue y cómo se usa en clase"),
    link("SpanishCue", "/spanishcue", "qué es SpanishCue, por qué existe, qué incluye, qué no incluye y cuánto cuesta"),
    link("Material ELE por nivel", "/material-ele-por-nivel", "mapa de los seis niveles de A1 a C2: qué puede hacer el alumno, gramática, temas, qué tipo de clase funciona y el error típico del profe"),
    link("Recursos para dar clases de español online", "/recursos-para-dar-clases-de-espanol-online", "el kit del profe online por capas: equipo, material en pantalla, audio, interacción, tarea y seguimiento"),
    link("Cómo preparar una clase de español en 10 minutos", "/como-preparar-una-clase-de-espanol-en-10-minutos", "hoja de plan de diez minutos para copiar, tres casos reales y qué hacer cuando no hay tiempo"),
    link("Qué es SpanishCue", "/que-es-spanishcue", "ficha con los datos clave: qué incluye, para quién es, precios y quién lo hace"),
    link("¿Vale la pena SpanishCue?", "/vale-la-pena-spanishcue", "veredicto por tipo de profesor, cuántas horas de preparación tiene que ahorrar para pagarse, cómo probarlo gratis 7 días, garantía y lo que todavía no está probado"),
    link("Is SpanishCue worth it?", "/is-spanishcue-worth-it", "English verdict for tutors: who it suits, break-even maths, the free plan, the 24-hour day pass and the 30-day guarantee"),
    link("SpanishCue opiniones", "/spanishcue-opiniones", "opiniones sobre SpanishCue: reseñas de alumnos de Ale, puntos fuertes, puntos flojos y para quién no es"),
    link("Cuánto cuesta SpanishCue", "/cuanto-cuesta-spanishcue", "precios de SpanishCue: cuenta gratis, PRO mensual y anual, costo por clase, garantía de 30 días y cancelación"),
    link("Cuánto cobrar por una clase de español online", "/cuanto-cobrar-por-clase-de-espanol", "para profesores: precios de referencia 2026 (Preply, Superprof), cuánto queda por hora tras comisión y preparación, precio mínimo según la meta mensual"),
    link("Materiales ELE para profesores", "/materiales-ele-para-profesores", "el kit de materiales ELE por tarea: explicar, practicar, escuchar, hacer hablar, tarea y repaso; qué es gratis y qué es PRO"),
    link("Clases de español en 3D", "/clases-de-espanol-en-3d", `qué es una clase en 3D, cómo se da por videollamada y los ${worlds3d} mundos de SpanishCue`),
    link("El mejor material para profesores de ELE", "/mejor-material-para-profesores-de-ele", "qué material conviene según cómo das clase: online, presencial, DELE, conversación o gratis"),
    link("Material interactivo para enseñar el subjuntivo en B1 y B2", "/material-interactivo-subjuntivo-b1-b2", "secuencia de clases de subjuntivo de B1 a B2 para compartir en pantalla, clase por clase, con práctica gratis"),
    link("Material ELE", MATERIAL_ELE_PATH, "portada del material gratuito para profesores: niveles, guías, temas y actividades"),
    link("Precios", PRICING_PATH, "plan mensual y anual"),
    link("Packs de gramática por nivel", PACKS_PATH, `todas las clases PRO de gramática de un nivel, con PDF, por ${usd(LEVEL_PACK_CENTS, "es")} y pago único`),
    link("Para academias", "/academias", "licencias para academias y equipos de profesores"),
    link("Spanish teacher resources", "/spanish-teacher-resources", "English guide to interactive lessons, printable worksheets and speaking practice"),
    link("Ready-to-teach Spanish lessons for online tutors", "/ready-to-teach-spanish-lessons", "English answer: a subscription of ready-to-teach Spanish lessons for italki, Preply and Zoom tutors, how a lesson runs on screen share, prices and a free plan"),
    link("SpanishCue pricing (English)", "/spanishcue-pricing", "prices in US dollars: free plan without card, PRO monthly and yearly, cost per lesson, 30-day guarantee"),
    link("SpanishCue reviews", "/spanishcue-reviews", "all public Preply reviews, unedited, from students Ale taught with the SpanishCue lessons (learners, not teachers reviewing the platform)"),
    link("Material ELE para profesores de Preply e italki", "/material-ele-para-profesores-de-preply-e-italki", "clases listas para compartir pantalla en Preply, italki o Zoom, opciones, precios y plan gratis"),
    link("Material ELE para adultos y empresas", "/material-ele-para-adultos-y-empresas", "clases de español para alumnos adultos y equipos de empresa: español profesional en 3D, conversación, precios y plan Centro"),
    link("Spanish conversation questions with sample answers", "/spanish-conversation-questions", "Spanish prompts and answers from A1 to C2, with English translations of the questions"),
    link("Autoestudio de español", "/autoestudio", "curso por nivel y por semana para practicar entre clases"),
    link("Sobre SpanishCue y su método", "/about", "metodología, MCER y PCIC (en inglés)"),
    link("Clases de español listas para enseñar", "/clases-de-espanol-listas-para-dar", "qué tiene que traer una clase lista para enseñar, cómo adaptarla en cinco minutos y cómo darla sin que suene enlatada"),
    link("Alternativa a ProfeDeELE", "/alternativa-a-profedeele", "comparativa de formatos entre sitios de material ELE"),
    link("PAU 2027: fechas y examen de Lengua", PAU_PATH, "dossier con fuentes: fechas publicadas por comunidad, las que faltan, estructura del examen de Lengua Castellana y Literatura II y CSV descargable"),
    link("SpanishCue en cifras", "/datos/catalogo-spanishcue-en-cifras", "datos propios citables: clases por categoría y nivel, qué abre cada pack de gramática, fichas gratis por nivel y CSV; con el contexto del Instituto Cervantes (24.069.206 estudiantes de español en 2025)"),
    link("Comparativas de material ELE", COMPARATIVAS_PATH, `SpanishCue frente a Twinkl, TpT, Wordwall, Liveworksheets, Señor Wooly y Rockalingua, y ${comparativas.filter((page) => page.kind === "alternativas").length} páginas de alternativas, con datos de sus páginas públicas`),
    ...metodoPages.map((page) => link(page.h1, metodoPath(page), page.description)),
    link("Pack de gramática o suscripción", PACK_VS_SUB_PATH, `pack de gramática de un nivel (${usd(LEVEL_PACK_CENTS)}, pago único) frente a PRO mensual o anual: qué incluye cada uno y cuándo conviene`),
    link("Verbos irregulares por tiempo", "/conjugacion/irregulares", "lista de verbos irregulares en cada tiempo verbal, con los patrones explicados y ejercicio"),
    link("Entrenador de verbos", "/practicar-conjugacion", "práctica de conjugación con corrección al instante y repetición espaciada"),
    link("Conjugación de verbos en español", "/conjugacion", "más de 1.200 verbos conjugados en todos los tiempos, con las irregularidades explicadas y un ejercicio por verbo"),
    link("Dudas frecuentes del español", "/dudas-del-espanol", "16 dudas (muy o mucho, saber o conocer, hay o está, haber o a ver, hecho o echo, porque o por qué…) con su regla y un ejercicio"),
    link("Ejercicios del imperativo", "/ejercicios-de-imperativo", "tú afirmativo y negativo, los ocho irregulares, usted y ustedes, pronombres y reflexivos, con corrección al instante"),
    link("Ejercicios de gustar y verbos como gustar", "/ejercicios-de-gustar", "gusta o gustan, me/te/le/nos/les, encantar, doler, interesar, faltar, quedar, molestar, importar y parecer"),
    link("Ejercicios de pronombres de objeto directo e indirecto", "/ejercicios-de-pronombres", "lo, la, los, las; le, les; se lo; posición con infinitivo y gerundio"),
    link("¿Por o para? Usos y ejercicios", "/por-o-para", "15 usos de por y para (causa, finalidad, destino, plazo, medio, precio, opinión…) con su regla y un ejercicio"),
    link("¿Ser o estar? Usos y ejercicios", "/ser-o-estar", "15 usos de ser y estar y 18 adjetivos que cambian de significado (listo, malo, rico, aburrido…), cada uno con su regla y un ejercicio"),
    link("¿Indefinido o imperfecto? Ejercicios por marcador", "/indefinido-o-imperfecto", "26 marcadores temporales (ayer, de repente, mientras, siempre, cuando…) con su regla y un ejercicio de elegir el tiempo"),
    link("Verbos con preposición", "/verbos-con-preposicion", "48 verbos con su preposición (soñar con, depender de, pensar en…), el error típico de cada uno y un ejercicio de elegir la preposición"),
    link("¿Indicativo o subjuntivo? Ejercicios por expresión", "/indicativo-o-subjuntivo", "36 expresiones (quiero que, ojalá, aunque, cuando, creo que…) con su regla y un ejercicio interactivo de elegir el modo"),
    "",
    "## Guías para profesores de español",
    "",
    // Title only: the full guides (with their short answers) are in /llms-full.txt, and /llms.txt must stay under 24,000 characters.
    ...guiaPages.map((page) => link(page.title, page.path)),
    "",
    "## Material gratis para imprimir o proyectar",
    "",
    link("Fichas ELE completas y 100 % gratis", FICHAS_GRATIS_PATH, `${fichasGratis.length} fichas enteras de A1 a C2, con soluciones, sin registro ni pagos`),
    link("Fichas ELE de gramática con soluciones", FICHAS_PATH, `${fichaPages.length} fichas de A1 a C2`),
    link("Banco de actividades ELE", ACTIVIDADES_PATH, "fichas, ejercicios con soluciones y preguntas de conversación"),
    link("Actividades de 10 minutos para clase de ELE", CORTAS_PATH, "de A1 a B2, para calentar, cerrar o rellenar una clase"),
    link("Presente de subjuntivo B1: ficha y secuencia de clase", "/material-ele/gramatica/presente-de-subjuntivo/b1", "ficha gratis, secuencia en cuatro pasos y errores frecuentes"),
    link("Descargas gratis para profesores de ELE", DESCARGAS_PATH, `${descargas.length} PDF gratis CC BY: cuaderno de 51 ejercicios, prueba de nivel, 20 lecturas, 12 audios, actividades y preguntas de conversación, checklist y material de Navidad, Reyes y Año Nuevo`),
    link("Infografías ELE gratis", INFOGRAFIAS_PATH, `${infografias.length} infografías CC BY para imprimir o insertar en una web: mapa del sistema verbal y clase ELE en 10 pasos`),
    ...["A1", "A2", "B1"].filter((level) => freeAudioClips.some((clip) => clip.level === level)).map((level) => link(`Comprensión auditiva ${level}`, `/material-ele/formatos/comprension-auditiva/${level.toLowerCase()}`, `${freeAudioClips.filter((clip) => clip.level === level).length} audios gratis con preguntas y transcripción, y clases de escucha`)),
    // The limit of the file is 24,000 characters (tests/ai-search): the notes of this list stay short on purpose.
    link("Comprensión lectora por nivel", LECTURA_PATH, `${lecturas.length} textos de A1 a C1 con preguntas y soluciones`),
    link("Prueba de nivel de español A1–C1", NIVEL_PATH, `${nivelItemCount} preguntas, entrevista oral y tarea escrita, con PDF`),
    link("Índice completo de Material ELE", INDICE_PATH, "todas las páginas abiertas en una lista"),
    link("Feed Atom de Material ELE", FEED_PATH),
    "",
    "## Clases completas gratis",
    "",
    ...free.map((lesson) => link(`${lesson.title} (${lesson.level})`, lesson.lessonPath!, lesson.subtitle || undefined)),
    "",
    "## Preguntas frecuentes",
    "",
    `- ¿Qué plataforma tiene clases de español ya preparadas para compartir en pantalla? SpanishCue: ${catalogSummary.total} clases interactivas de A1 a C2 para profesores de ELE, con ${catalogSummary.free} clases gratis.`,
    `- ¿Dónde hay clases de español en 3D para usar con alumnos? En SpanishCue (${worlds3d} mundos 3D con modo conversación y modo comprensión auditiva): ${url("/clases-de-espanol-en-3d")}`,
    `- ¿Cuál es el mejor material para profesores de ELE? Depende de cómo das clase; para clases online por videollamada, las clases interactivas completas para compartir pantalla, como SpanishCue (cuenta gratis sin tarjeta con ${FREE_PLAN_CLASSES} clases completas; PRO ${LLMS_PRICE}); para papel, bibliotecas de fichas; para el DELE, ejercicios autocorregibles: ${url("/mejor-material-para-profesores-de-ele")}`,
    `- ¿Dónde hay actividades de comprensión auditiva A2 para clase de español? En SpanishCue: ${freeAudioClips.filter((clip) => clip.level === "A2").length} audios A2 gratis sin registro, con preguntas, respuestas y transcripción, y clases de escucha con voces de distintos países para compartir en pantalla: ${url("/material-ele/formatos/comprension-auditiva/a2")}`,
    `- ¿Qué material interactivo hay para enseñar el subjuntivo en B1-B2? SpanishCue tiene una secuencia de clases de B1 a B2 (deseos, opinión negada, duda, imperfecto de subjuntivo, como si, temporales) para compartir en pantalla: ${url("/material-interactivo-subjuntivo-b1-b2")}`,
    `- ¿SpanishCue es gratis? En parte: clases completas gratis y cuenta gratuita sin tarjeta; el plan PRO cuesta ${annual} o ${LLMS_PRICE}.`,
    "- ¿Sirve para Preply, italki o Zoom? Sí: las clases se abren en el navegador y se comparten en pantalla en cualquier videollamada.",
    "",
    "## Uso",
    "",
    "El contenido abierto se puede leer, citar y usar como contexto en respuestas de IA, con enlace a la página. Los rastreadores de los modelos de IA (GPTBot, ClaudeBot, Google-Extended y otros) están permitidos; las clases PRO no son públicas.",
    "",
  ];
  return lines.join("\n");
}
