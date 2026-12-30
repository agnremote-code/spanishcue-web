/**
 * Descargas CC BY con captura de email (plan SEO 2026-12-08, nivel 5 punto 18). The PDFs are built from the
 * site's own data (scripts/descargas/). The email goes to the existing newsletter (/api/newsletter → D1 +
 * Resend segment «SpanishCue · Newsletter profes ELE»), tagged with the source path of the download page.
 *
 * 2026-12-22 («PDF, después clase, después pago»): GSC 28 d gave 2.157 clicks and not one sale from Google. The only
 * page that turned visitors into contacts was a PDF for an email (/descargas/material-ele-de-navidad: 522 clicks,
 * 134 emails) while the other pages got about 27 emails from 1.620 clicks with the «clase de regalo» block. So
 * every page with that block now offers the PDF that matches what the visitor came for (descargaForPath), the
 * screen after the email opens the gift class and shows the US$1 pass, and the PDF also arrives by email.
 */
export const DESCARGAS_PATH = "/descargas";
export const DESCARGAS_DATE = "2026-12-08";
export const LICENSE_URL = "https://creativecommons.org/licenses/by/4.0/deed.es";

export type Descarga = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  definition: string;
  file: string;
  pages: number;
  og: string;
  includes: string[];
  table: { head: [string, string]; rows: [string, string][] };
  faq: { question: string; answer: string }[];
  keywords: string[];
  /** Fórmula 60 d (13/12): enlaces internos de la descarga a la guía y a las clases del mismo tema. */
  related?: { href: string; label: string; note: string }[];
  /** Short name: funnel_events.variant is «pdf:<key>» for a lead that asked for this PDF (24 characters at most). */
  key: string;
  /** First page of the PDF, shown next to the email form (480 px wide WebP; 621 px tall for US Letter, 679 for A4). */
  preview: string;
  previewHeight: number;
  /** The offer on other pages (PdfDoor): what the teacher takes away, in one line each. */
  door: { title: string; lead: string };
  /** Publication date when it is not DESCARGAS_DATE. */
  date?: string;
  /** The PDF is its guide on paper (seasonal material): the guide offers it right under the hero. */
  top?: true;
};

export const descargas: Descarga[] = [
  {
    slug: "35-actividades-de-conversacion-por-nivel",
    title: "35 actividades de conversación ELE por nivel (PDF gratis)",
    description: "PDF gratis con 35 actividades de conversación para clase de español, siete por nivel de A1 a C2, con pasos, frase modelo y corrección. Licencia CC BY.",
    h1: "35 actividades de conversación por nivel (PDF gratis)",
    answer: "Un PDF gratis de 13 páginas con 35 actividades de conversación para clases de español, siete por nivel de A1 a C2. Cada actividad dura entre 6 y 15 minutos y trae pasos, una frase modelo, cómo corregir y cómo hacerla online. Tiene licencia CC BY: puedes imprimirla, adaptarla y compartirla citando a SpanishCue.",
    definition: "Las 35 actividades de conversación son un cuadernillo de dinámicas cortas que hacen hablar al alumno adulto de español, ordenadas por nivel del MCER.",
    file: "/descargas/35-actividades-de-conversacion-por-nivel-spanishcue.pdf",
    pages: 13,
    og: "/descargas/og-actividades.jpg",
    includes: ["7 actividades de A1, 7 de A2, 7 de B1, 7 de B2 y 7 de C1–C2", "Pasos numerados para llevarla en clase", "Frase modelo y corrección del error típico", "Versión para clase online o grupo"],
    table: { head: ["Nivel", "Ejemplos de actividades"], rows: [["A1", "La oficina compartida, Pregunta y repregunta, La entrevista al revés"], ["A2", "Veinte preguntas con pista, Detective de coartadas, ¿Mejor o peor que hace diez años?"], ["B1", "Promesas de campaña, Tres ofertas, una decisión, La excusa perfecta"], ["B2", "Debate con condiciones, Por mucho que insistas, Noticias y reacciones"], ["C1–C2", "Sí, pero..., Mismo mensaje, tres oyentes, Dilo sin decirlo"]] },
    faq: [
      { question: "¿Cuánto dura cada actividad?", answer: "Entre 6 y 15 minutos. Se pueden encadenar dos o tres en una clase de 45 minutos o usar una como calentamiento." },
      { question: "¿Sirven para clases particulares online?", answer: "Sí. Cada actividad incluye cómo hacerla en clase individual online y cómo adaptarla a un grupo." },
      { question: "¿Puedo compartir el PDF con otros profes?", answer: "Sí. La licencia Creative Commons BY 4.0 permite copiarlo, adaptarlo y compartirlo, también con fines comerciales, citando a SpanishCue." },
    ],
    key: "actividades",
    preview: "/descargas/preview-actividades.webp",
    previewHeight: 621,
    door: { title: "Llévate 35 actividades de conversación en PDF", lead: "Siete por nivel, de A1 a C2, con pasos, frase modelo, corrección y versión para clase online." },
    keywords: ["actividades de conversación ELE", "actividades de conversación por nivel", "actividades para hablar en clase de español PDF"],
  },
  {
    slug: "banco-de-200-preguntas-de-conversacion",
    title: "Banco de 200 preguntas de conversación A1–C2 (PDF gratis)",
    description: "PDF gratis con 200 preguntas de conversación en español ordenadas por nivel, de A1 a C2, para empezar o cerrar la clase. Licencia CC BY.",
    h1: "Banco de 200 preguntas de conversación A1–C2 (PDF gratis)",
    answer: "Un PDF gratis de 6 páginas con 200 preguntas de conversación en español, entre 30 y 35 por nivel de A1 a C2. Son preguntas abiertas para empezar o cerrar una clase, de las más personales a las de opinión. Tiene licencia CC BY: puedes imprimirlo, adaptarlo y compartirlo citando a SpanishCue.",
    definition: "El banco de 200 preguntas es una lista de preguntas abiertas de conversación en español, ordenadas por nivel del MCER, para que el alumno hable desde el primer minuto.",
    file: "/descargas/banco-200-preguntas-de-conversacion-a1-c2-spanishcue.pdf",
    pages: 6,
    og: "/descargas/og-preguntas.jpg",
    includes: ["34 preguntas de A1, 34 de A2, 35 de B1, 35 de B2, 32 de C1 y 30 de C2", "Numeradas para elegir rápido en clase", "Un truco de repregunta para alargar cada respuesta"],
    table: { head: ["Nivel", "Tipo de pregunta"], rows: [["A1", "Datos personales, rutina, gustos"], ["A2", "Experiencias pasadas y comparaciones"], ["B1", "Planes, deseos y opiniones con razones"], ["B2", "Dilemas y debate con matices"], ["C1–C2", "Temas abstractos, hipótesis y argumentación"]] },
    faq: [
      { question: "¿Las preguntas tienen respuestas modelo?", answer: "No en el PDF: son preguntas abiertas. En spanishcue.com/spanish-conversation-questions hay preguntas con respuesta modelo por nivel." },
      { question: "¿Cómo las uso sin que la clase sea un interrogatorio?", answer: "Elige dos o tres por clase y repregunta con «¿por qué?» o «¿y entonces qué pasó?». Comparte también tu respuesta para que sea una conversación." },
      { question: "¿Puedo usarlas en mis materiales?", answer: "Sí, con licencia Creative Commons BY 4.0: cita a SpanishCue con un enlace." },
    ],
    key: "preguntas",
    preview: "/descargas/preview-preguntas.webp",
    previewHeight: 621,
    door: { title: "Llévate las 200 preguntas de conversación en PDF", lead: "De A1 a C2, numeradas para elegir rápido en clase, con un truco de repregunta para alargar cada respuesta." },
    keywords: ["preguntas de conversación en español", "preguntas de conversación ELE por nivel", "banco de preguntas de conversación PDF"],
  },
  {
    slug: "checklist-clase-ele-en-10-minutos",
    title: "Checklist: preparar una clase ELE en 10 minutos (PDF)",
    description: "Checklist gratis de una página para preparar una clase de español en 10 minutos: objetivo, material, conversación, plan B y cierre. PDF con licencia CC BY.",
    h1: "Checklist: preparar una clase ELE en 10 minutos",
    answer: "Una página para imprimir con 11 casillas que ordenan la preparación de una clase de español en 10 minutos: objetivo en los minutos 1 y 2, material del 3 al 6, preguntas de conversación en el 7 y el 8, y plan B con cierre en el 9 y el 10. Incluye tres casillas para revisar durante la clase.",
    definition: "La checklist de clase ELE en 10 minutos es una lista de comprobación de una página que reparte la preparación de una clase de español en cuatro bloques con su minuto.",
    file: "/descargas/checklist-clase-ele-en-10-minutos-spanishcue.pdf",
    pages: 1,
    og: "/descargas/og-checklist.jpg",
    includes: ["11 casillas en cuatro bloques con su minuto", "Tres comprobaciones para hacer durante la clase", "Enlace a la guía completa con ejemplos por nivel"],
    table: { head: ["Minutos", "Qué preparas"], rows: [["1–2", "El objetivo en una frase"], ["3–6", "Material con contexto, práctica, soluciones y conversación"], ["7–8", "Dos preguntas personales y sus repreguntas"], ["9–10", "Actividad de reserva, hoja de errores y tarea"]] },
    faq: [
      { question: "¿Diez minutos alcanzan de verdad?", answer: "Sí, si el material ya trae la secuencia hecha (contexto, práctica y cierre). La checklist sirve para elegir y comprobar, no para crear desde cero." },
      { question: "¿Hay una versión con ejemplos?", answer: "Sí: la guía «Cómo preparar una clase de español en 10 minutos» tiene un ejemplo por nivel, de principiantes absolutos a C2." },
      { question: "¿Puedo traducirla o adaptarla?", answer: "Sí. La licencia Creative Commons BY 4.0 permite adaptarla citando a SpanishCue." },
    ],
    key: "checklist",
    preview: "/descargas/preview-checklist.webp",
    previewHeight: 621,
    door: { title: "Llévate la checklist para preparar una clase en 10 minutos", lead: "Una página para imprimir con 11 casillas: objetivo, material, conversación, plan B y cierre." },
    keywords: ["checklist clase ELE", "preparar una clase de español en 10 minutos", "plantilla para preparar clases de español"],
  },
  {
    slug: "material-ele-de-navidad",
    title: "Material ELE de Navidad A1–B2 (PDF gratis)",
    description: "Material ELE de Navidad gratis en PDF: 8 actividades para la última semana de clase, de A1 a B2, con objetivo, minutos y frase para arrancar. Licencia CC BY.",
    h1: "Material ELE de Navidad: 8 actividades A1–B2 (PDF gratis)",
    answer: "Un PDF gratis de 2 páginas con 8 actividades de Navidad para clases de español, de A1 a B2. Cada actividad dice nivel, minutos (de 8 a 15), objetivo gramatical y la frase con la que arrancar, y al final hay 7 datos de la Navidad hispana para abrir conversación. Licencia CC BY: puedes imprimirlo, adaptarlo y compartirlo.",
    definition: "El material ELE de Navidad es un cuadernillo de actividades con tema navideño que hace hablar a los alumnos en la última semana de clase de español, ordenado por nivel del MCER.",
    file: "/descargas/material-ele-navidad-a1-b2-spanishcue.pdf",
    pages: 2,
    og: "/descargas/og-navidad.jpg",
    includes: ["8 actividades: 2 de A1, 2 de A2, 2 de A2–B1, 1 de B1 y 1 de B2", "Objetivo gramatical y minutos de cada una", "Qué cambia de un nivel a otro", "7 datos de la Navidad hispana para preguntas de apertura"],
    table: { head: ["Nivel", "Actividades"], rows: [["A1", "La mesa de Nochebuena, Mi familia en Navidad"], ["A2", "Regalos para todos"], ["A2–B1", "¿A quién se lo regalas?, El peor regalo de mi vida"], ["B1", "Deseos para el año que viene, En mi país se celebra así"], ["B2", "Debate: ¿Papá Noel o los Reyes?"]] },
    faq: [
      { question: "¿Sirve si mis alumnos no celebran la Navidad?", answer: "Sí. La actividad «En mi país se celebra así» compara la fiesta familiar más importante de cada alumno con la Navidad hispana, sin dar nada por supuesto." },
      { question: "¿Cuántas actividades caben en una clase?", answer: "Tres en una clase de 45 minutos: una corta de entrada, una larga en el centro y una de cierre." },
      { question: "¿Hay una versión web?", answer: "Sí: la guía «Actividades de Navidad para clase de español» tiene las mismas ocho actividades con enlaces a la ficha completa de cada una." },
    ],
    key: "navidad",
    top: true,
    preview: "/descargas/preview-navidad.webp",
    previewHeight: 621,
    door: { title: "Llévate las 8 actividades de Navidad en PDF", lead: "De A1 a B2, con nivel, minutos, objetivo y la frase para arrancar, más 7 datos de la Navidad hispana." },
    keywords: ["material ELE navidad", "material ELE de Navidad PDF", "actividades de Navidad para clase de español A1 B2"],
    related: [
      { href: "/material-ele/guia/actividades-de-navidad-para-clase-de-espanol", label: "Actividades de Navidad para clase de español", note: "La guía web con las mismas 8 actividades y la ficha completa de cada una (gratis)." },
      { href: "/navidad-calle-de-la-estrella", label: "Nochebuena en la Calle de la Estrella", note: "Clase 3D para todos los niveles, para la última semana: 18 escenas en una calle donde cada casa celebra como un país distinto, con modo escucha (PRO)." },
      { href: "/nochevieja-cuenta-atras-2027", label: "Nochevieja: la cuenta atrás a 2027", note: "Clase 3D para todos los niveles, para despedir el año: el reloj de la plaza se paró y quedan tres horas para las doce campanadas, en 18 escenas (PRO)." },
      { href: "/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol", label: "Actividades de Reyes Magos en clase de español", note: "Para la primera clase de enero (gratis)." },
      { href: "/descargas/material-ele-de-san-valentin", label: "Material ELE de San Valentín", note: "8 actividades para febrero, de A1 a C1 (PDF gratis)." },
      { href: "/descargas/material-ele-de-carnaval", label: "Material ELE de Carnaval", note: "8 actividades para febrero, de A1 a C1 (PDF gratis)." },
    ],
  },
  {
    slug: "material-ele-de-reyes-magos",
    title: "Material ELE de Reyes Magos A1–B2 (PDF gratis)",
    description: "Material ELE de Reyes Magos gratis en PDF: 8 actividades para la primera clase de enero, de A1 a B2, con objetivo, minutos y una sesión de 45 minutos. CC BY.",
    h1: "Material ELE de Reyes Magos: 8 actividades A1–B2 (PDF gratis)",
    answer: "Un PDF gratis de 2 páginas con 8 actividades del Día de Reyes para la primera clase de español de enero, de A1 a B2. Cada actividad dice nivel, minutos (de 8 a 12), objetivo gramatical y la frase para arrancar, y al final hay una sesión de 45 minutos. Licencia CC BY: puedes imprimirlo, adaptarlo y compartirlo.",
    definition: "El material ELE de Reyes Magos es un cuadernillo de actividades sobre el Día de Reyes que hace hablar a los alumnos en la primera clase de español de enero, ordenado por nivel del MCER.",
    file: "/descargas/material-ele-reyes-magos-a1-b2-spanishcue.pdf",
    pages: 2,
    og: "/descargas/og-reyes.jpg",
    includes: ["8 actividades: 2 de A1–A2, 2 de A2, 1 de A2–B1, 2 de B1 y 1 de B2", "Objetivo gramatical y minutos de cada una", "Qué cambia de un nivel a otro", "España y América: perfecto o indefinido, roscón o rosca y quién trae los regalos", "Una sesión de 45 minutos para A2–B1"],
    table: { head: ["Nivel", "Actividades"], rows: [["A1–A2", "¿Qué te trajeron los Reyes?, El regalo perfecto"], ["A2", "La carta a los Reyes, El roscón y la sorpresa"], ["A2–B1", "La cabalgata en imperfecto"], ["B1", "La carta en versión B1, Tres países, una fiesta"], ["B2", "¿Carbón o regalos?"]] },
    faq: [
      { question: "¿Sirve si mis alumnos no celebran Reyes?", answer: "Sí. «Tres países, una fiesta» compara las costumbres de México, Puerto Rico y España con la fiesta de invierno de cada alumno, sin dar nada por supuesto." },
      { question: "¿Cuándo conviene usarlo?", answer: "En la primera clase de enero. Los Reyes llegan la noche del 5 al 6 de enero, así que el tema sigue vivo toda esa semana." },
      { question: "¿Hay una versión web?", answer: "Sí: la guía «Actividades de Reyes Magos para clase de español» tiene las mismas ocho actividades con enlaces a la ficha y a la clase de cada una." },
    ],
    key: "reyes",
    top: true,
    preview: "/descargas/preview-reyes.webp",
    previewHeight: 679,
    door: { title: "Llévate las 8 actividades de Reyes en PDF", lead: "De A1 a B2, con nivel, minutos y objetivo de cada una, y una sesión de 45 minutos ya ordenada." },
    date: "2026-12-22",
    keywords: ["material ELE Reyes Magos", "actividades de Reyes Magos para clase de español PDF", "Día de Reyes en clase de ELE"],
    related: [
      { href: "/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol", label: "Actividades de Reyes Magos para clase de español", note: "La guía web con las mismas 8 actividades y la ficha completa de cada una (gratis)." },
      { href: "/gramatica/indefinido-e-imperfecto", label: "Indefinido e imperfecto: evento y contexto", note: "La clase interactiva para «La cabalgata en imperfecto». Con la cuenta gratis, sin tarjeta, se abre entera." },
      { href: "/descargas/material-ele-de-ano-nuevo", label: "Material ELE de Año Nuevo", note: "8 actividades de propósitos para la misma semana, de A2 a C1 (PDF gratis)." },
      { href: "/descargas/material-ele-de-san-valentin", label: "Material ELE de San Valentín", note: "8 actividades para febrero, de A1 a C1 (PDF gratis)." },
      { href: "/descargas/material-ele-de-carnaval", label: "Material ELE de Carnaval", note: "8 actividades para febrero, de A1 a C1 (PDF gratis)." },
    ],
  },
  {
    slug: "material-ele-de-ano-nuevo",
    title: "Material ELE de Año Nuevo: propósitos A2–C1 (PDF gratis)",
    description: "PDF gratis con 8 actividades de propósitos de año nuevo para clase de español, de A2 a C1, con errores típicos y una sesión de 45 minutos. Licencia CC BY.",
    h1: "Propósitos de año nuevo: 8 actividades ELE A2–C1 (PDF gratis)",
    answer: "Un PDF gratis de 2 páginas con 8 actividades de propósitos de año nuevo para clases de español, de A2 a C1. Cada una practica un punto, desde «ir a» + infinitivo hasta ojalá con subjuntivo, en 8 a 15 minutos. Incluye errores típicos, cuatro tradiciones de fin de año y una sesión de 45 minutos. Licencia CC BY.",
    definition: "El material ELE de Año Nuevo es un cuadernillo de actividades sobre propósitos y balance del año que hace hablar a los alumnos en las primeras clases de español de enero, ordenado por nivel del MCER.",
    file: "/descargas/material-ele-ano-nuevo-a2-c1-spanishcue.pdf",
    pages: 2,
    og: "/descargas/og-ano-nuevo.jpg",
    includes: ["8 actividades: 1 de A2, 3 de A2–B1, 3 de B1 y 1 de B2–C1", "Qué cambia de un nivel a otro, de A2 a C1", "4 errores típicos al hablar de propósitos", "4 tradiciones de fin de año del mundo hispano", "Una sesión de 45 minutos para B1"],
    table: { head: ["Nivel", "Actividades"], rows: [["A2", "«Este año voy a…»"], ["A2–B1", "«El balance del año», «Mi plan de estudio», «El horóscopo de la clase»"], ["B1", "«Dejar de, empezar a, volver a», «Si cumplo mi propósito…», «Ojalá este año…»"], ["B2–C1", "«¿Por qué fallan los propósitos?»"]] },
    faq: [
      { question: "¿Sirve para la última clase de diciembre?", answer: "Sí. «El balance del año» y «Este año voy a…» funcionan igual de bien antes de las fiestas; el resto encaja mejor en las primeras clases de enero." },
      { question: "¿Qué gramática se practica?", answer: "Ir a + infinitivo, pretérito perfecto o indefinido, perífrasis (dejar de, empezar a, volver a), condicionales reales, futuro simple, ojalá con subjuntivo y futuro de probabilidad." },
      { question: "¿Hay una versión web?", answer: "Sí: la guía «Propósitos de año nuevo: actividades para clase de español» tiene las mismas ocho actividades con enlaces a la ficha y a la clase de cada una." },
    ],
    key: "ano-nuevo",
    top: true,
    preview: "/descargas/preview-ano-nuevo.webp",
    previewHeight: 679,
    door: { title: "Llévate las 8 actividades de propósitos de año nuevo en PDF", lead: "De A2 a C1, con los errores típicos, cuatro tradiciones de fin de año y una sesión de 45 minutos ya ordenada." },
    date: "2026-12-22",
    keywords: ["propósitos de año nuevo ELE", "actividades de año nuevo para clase de español PDF", "material ELE año nuevo"],
    related: [
      { href: "/material-ele/guia/propositos-de-ano-nuevo-actividades-ele", label: "Propósitos de año nuevo: actividades para clase de español", note: "La guía web con las mismas 8 actividades y la ficha completa de cada una (gratis)." },
      { href: "/material-ele/ejercicio/futuro", label: "Ejercicio de futuro: ir a, presente o futuro simple", note: "20 frases con soluciones para después de «El horóscopo de la clase» (gratis)." },
      { href: "/descargas/material-ele-de-reyes-magos", label: "Material ELE de Reyes Magos", note: "8 actividades del Día de Reyes para la misma semana, de A1 a B2 (PDF gratis)." },
      { href: "/descargas/material-ele-de-san-valentin", label: "Material ELE de San Valentín", note: "8 actividades para febrero, de A1 a C1 (PDF gratis)." },
      { href: "/descargas/material-ele-de-carnaval", label: "Material ELE de Carnaval", note: "8 actividades para febrero, de A1 a C1 (PDF gratis)." },
    ],
  },
  {
    slug: "material-ele-de-san-valentin",
    title: "Material ELE de San Valentín A1–C1 (PDF gratis)",
    description: "Material ELE de San Valentín gratis en PDF: 8 actividades para clase de español, de A1 a C1, con vocabulario del amor por nivel y una sesión de 45 minutos. CC BY.",
    h1: "Material ELE de San Valentín: 8 actividades A1–C1 (PDF gratis)",
    answer: "Un PDF gratis de 3 páginas con 8 actividades de San Valentín para la clase de español, de A1 a C1. Cada actividad dice nivel, minutos (de 8 a 15) y objetivo, y al final hay vocabulario por nivel, diferencias entre España y América y una sesión de 45 minutos. Licencia CC BY: puedes imprimirlo, adaptarlo y compartirlo.",
    definition: "El material ELE de San Valentín es un cuadernillo de actividades sobre el amor y la amistad que hace hablar a los alumnos en la clase de español de febrero, ordenado por nivel del MCER.",
    file: "/descargas/material-ele-san-valentin-a1-c1-spanishcue.pdf",
    pages: 3,
    og: "/descargas/og-san-valentin.jpg",
    includes: ["8 actividades: 1 de A1, 1 de A1–A2, 1 de A2, 1 de A2–B1, 1 de B1, 2 de B1–B2 y 1 de B2–C1", "Objetivo gramatical y minutos de cada una", "Qué cambia de un nivel a otro, de A1 a C1", "Vocabulario del amor por nivel", "España y América: el nombre del día, te quiero o te amo, novio, pololo o enamorado", "6 errores típicos al hablar de amor en español", "Una sesión de 45 minutos para A2–B1"],
    table: { head: ["Nivel", "Actividades"], rows: [["A1", "Corazones con gustos"], ["A1–A2", "Amigo secreto con cumplidos"], ["A2", "Cómo se conocieron"], ["A2–B1", "¿Te quiero o te amo?"], ["B1", "El consultorio sentimental"], ["B1–B2", "Busco a alguien que…, ¿Red flag o no?"], ["B2–C1", "El debate de la media naranja"]] },
    faq: [
      { question: "¿Sirve si mis alumnos no tienen pareja?", answer: "Sí. Las actividades hablan de gustos, de amigos y de parejas famosas o inventadas; ninguna obliga a contar la vida sentimental propia." },
      { question: "¿Sirve para adolescentes?", answer: "Sí, con el enfoque del Día del Amor y la Amistad: «Corazones con gustos», «Amigo secreto con cumplidos» y las señales de un buen amigo en «¿Red flag o no?»." },
      { question: "¿Hay una versión web?", answer: "Sí: la guía «Actividades de San Valentín para clase de español» tiene las mismas ocho actividades con enlaces a la ficha y a la clase de cada una." },
    ],
    key: "san-valentin",
    top: true,
    preview: "/descargas/preview-san-valentin.webp",
    previewHeight: 679,
    door: { title: "Llévate las 8 actividades de San Valentín en PDF", lead: "De A1 a C1, con el vocabulario del amor por nivel, lo que cambia entre España y América y una sesión de 45 minutos ya ordenada." },
    date: "2026-12-22",
    keywords: ["material ELE San Valentín", "actividades de San Valentín para clase de español PDF", "San Valentín en clase de ELE"],
    related: [
      { href: "/material-ele/guia/actividades-de-san-valentin-para-clase-de-espanol", label: "Actividades de San Valentín para clase de español", note: "La guía web con las mismas 8 actividades y la ficha completa de cada una (gratis)." },
      { href: "/ejercicios-de-gustar", label: "Ejercicios de gustar y verbos como gustar", note: "Ejercicio interactivo para después de «Corazones con gustos» (gratis)." },
      { href: "/descargas/material-ele-de-carnaval", label: "Material ELE de Carnaval", note: "8 actividades de Carnaval para el mismo mes, de A1 a C1 (PDF gratis)." },
    ],
  },
  {
    slug: "material-ele-de-carnaval",
    title: "Material ELE de Carnaval A1–C1 (PDF gratis)",
    description: "Material ELE de Carnaval gratis en PDF: 8 actividades para clase de español, de A1 a C1, con vocabulario por nivel, cinco carnavales y una sesión de 45 minutos. CC BY.",
    h1: "Material ELE de Carnaval: 8 actividades A1–C1 (PDF gratis)",
    answer: "Un PDF gratis de 2 páginas con 8 actividades de Carnaval para la clase de español, de A1 a C1. Cada actividad dice nivel, minutos (de 8 a 15) y objetivo, y al final hay vocabulario por nivel, cinco carnavales del mundo hispano y una sesión de 45 minutos. Licencia CC BY: puedes imprimirlo, adaptarlo y compartirlo.",
    definition: "El material ELE de Carnaval es un cuadernillo de actividades sobre disfraces, desfiles y carnavales del mundo hispano que hace hablar a los alumnos en la clase de español de febrero, ordenado por nivel del MCER.",
    file: "/descargas/material-ele-carnaval-a1-c1-spanishcue.pdf",
    pages: 2,
    og: "/descargas/og-carnaval.jpg",
    includes: ["8 actividades: 1 de A1, 1 de A1–A2, 1 de A2, 1 de A2–B1, 1 de B1, 1 de B1–B2, 1 de B2 y 1 de B2–C1", "Objetivo gramatical y minutos de cada una", "Vocabulario de Carnaval por nivel", "Cinco carnavales: Cádiz, Santa Cruz de Tenerife, Barranquilla, Oruro y Montevideo", "Una sesión de 45 minutos para A2–B1"],
    table: { head: ["Nivel", "Actividades"], rows: [["A1", "¿De qué vas disfrazado?"], ["A1–A2", "El desfile en directo"], ["A2", "De pequeño me disfrazaba de…"], ["A2–B1", "Las normas del carnaval"], ["B1", "Así se vive el carnaval"], ["B1–B2", "¿Quién va detrás de la máscara?"], ["B2", "Si pudiera ser otra persona por un día"], ["B2–C1", "La chirigota de la clase"]] },
    faq: [
      { question: "¿Sirve si mis alumnos no conocen el Carnaval?", answer: "Sí. «Así se vive el carnaval» presenta cuatro carnavales en una frase cada uno, y cada alumno lo compara con una fiesta de su país." },
      { question: "¿Cuándo conviene usarlo?", answer: "En las dos semanas anteriores al martes de Carnaval, que en 2027 es el 9 de febrero. La fecha cambia cada año porque depende de la Semana Santa." },
      { question: "¿Hay una versión web?", answer: "Sí: la guía «Actividades de Carnaval para clase de español» tiene las mismas ocho actividades con enlaces a la ficha y a la clase de cada una." },
    ],
    key: "carnaval",
    top: true,
    preview: "/descargas/preview-carnaval.webp",
    previewHeight: 679,
    door: { title: "Llévate las 8 actividades de Carnaval en PDF", lead: "De A1 a C1, con el vocabulario por nivel, cinco carnavales del mundo hispano y una sesión de 45 minutos ya ordenada." },
    date: "2026-12-22",
    keywords: ["material ELE Carnaval", "actividades de Carnaval para clase de español PDF", "Carnaval en clase de ELE"],
    related: [
      { href: "/material-ele/guia/actividades-de-carnaval-para-clase-de-espanol", label: "Actividades de Carnaval para clase de español", note: "La guía web con las mismas 8 actividades y la ficha completa de cada una (gratis)." },
      { href: "/material-ele/ejercicio/estar-gerundio", label: "Ejercicios de estar + gerundio", note: "Frases con soluciones para después de «El desfile en directo» (gratis)." },
      { href: "/descargas/material-ele-de-san-valentin", label: "Material ELE de San Valentín", note: "8 actividades de San Valentín para el mismo mes, de A1 a C1 (PDF gratis)." },
    ],
  },
  {
    slug: "material-ele-del-dia-de-la-mujer",
    title: "Material ELE del Día de la Mujer A1–C1 (PDF gratis)",
    description: "Material ELE del Día de la Mujer (8M) gratis en PDF: 8 actividades para clase de español, de A1 a C1, con vocabulario por nivel, seis biografías y una sesión de 45 minutos.",
    h1: "Material ELE del Día de la Mujer: 8 actividades A1–C1 (PDF gratis)",
    answer: "Un PDF gratis de 3 páginas con 8 actividades del Día de la Mujer para la clase de español, de A1 a C1. Cada actividad dice nivel, minutos (de 8 a 15) y objetivo, y al final hay vocabulario por nivel, seis mujeres del mundo hispano y una sesión de 45 minutos. Licencia CC BY: puedes imprimirlo, adaptarlo y compartirlo.",
    definition: "El material ELE del Día de la Mujer es un cuadernillo de actividades sobre profesiones, biografías, derechos y opiniones que hace hablar a los alumnos en la clase de español del 8 de marzo, ordenado por nivel del MCER.",
    file: "/descargas/material-ele-dia-de-la-mujer-a1-c1-spanishcue.pdf",
    pages: 3,
    og: "/descargas/og-dia-de-la-mujer.jpg",
    includes: ["8 actividades: 1 de A1, 1 de A1–A2, 1 de A2, 1 de A2–B1, 1 de B1, 1 de B1–B2, 1 de B2 y 1 de B2–C1", "Objetivo gramatical y minutos de cada una", "Qué cambia de un nivel a otro, de A1 a C1", "Vocabulario del Día de la Mujer por nivel", "Seis mujeres del mundo hispano para las biografías: Sor Juana, Clara Campoamor, Gabriela Mistral, Frida Kahlo, Rigoberta Menchú y Margarita Salas", "6 errores típicos al hablar del tema en español", "Una sesión de 45 minutos para A2–B1"],
    table: { head: ["Nivel", "Actividades"], rows: [["A1", "Profesiones en femenino"], ["A1–A2", "Una mujer importante en mi vida"], ["A2", "Biografías en seis tarjetas"], ["A2–B1", "Adivina quién es"], ["B1", "La vida de mi abuela y la mía"], ["B1–B2", "Es injusto que…"], ["B2", "Mejor o peor que hace veinte años"], ["B2–C1", "El debate de las palabras"]] },
    faq: [
      { question: "¿Cuándo conviene usarlo?", answer: "En la semana del 8 de marzo, que en 2027 cae en lunes. Las biografías y las profesiones en femenino también sirven en cualquier otra semana del curso." },
      { question: "¿Hace falta hablar de política?", answer: "No. Las actividades parten de personas concretas, de biografías y de la vida de antes y la de ahora; las opiniones llegan al final, y cada alumno puede estar de acuerdo o no." },
      { question: "¿Hay una versión web?", answer: "Sí: la guía «Actividades del Día de la Mujer para clase de español» tiene las mismas ocho actividades con enlaces a la ficha y a la clase de cada una." },
    ],
    key: "mujer",
    top: true,
    preview: "/descargas/preview-dia-de-la-mujer.webp",
    previewHeight: 679,
    door: { title: "Llévate las 8 actividades del Día de la Mujer en PDF", lead: "De A1 a C1, con el vocabulario por nivel, seis mujeres del mundo hispano para las biografías y una sesión de 45 minutos ya ordenada." },
    date: "2026-12-30",
    keywords: ["material ELE Día de la Mujer", "actividades del Día de la Mujer para clase de español PDF", "8M en clase de ELE"],
    related: [
      { href: "/material-ele/guia/actividades-del-dia-de-la-mujer-para-clase-de-espanol", label: "Actividades del Día de la Mujer para clase de español", note: "La guía web con las mismas 8 actividades y la ficha completa de cada una (gratis)." },
      { href: "/material-ele/ejercicio/preterito-indefinido", label: "Ejercicios de pretérito indefinido", note: "Frases con soluciones para después de «Biografías en seis tarjetas» (gratis)." },
      { href: "/descargas/material-ele-de-carnaval", label: "Material ELE de Carnaval", note: "8 actividades de Carnaval para febrero, de A1 a C1 (PDF gratis)." },
    ],
  },
  {
    slug: "comprension-auditiva-audios-con-preguntas",
    title: "Comprensión auditiva ELE: 12 audios con preguntas (PDF gratis)",
    description: "PDF gratis con las hojas de 12 audios de comprensión auditiva en español, de A1 a B1: preguntas, soluciones, transcripción y conversación. Licencia CC BY.",
    h1: "Comprensión auditiva: 12 audios con preguntas A1–B1 (PDF gratis)",
    answer: "Un PDF gratis de 9 páginas para trabajar 12 audios cortos de comprensión auditiva en español, cuatro por nivel de A1 a B1. Cada audio dura entre 22 y 46 segundos y trae cuatro preguntas de opción múltiple, tres preguntas para conversar, las soluciones y la transcripción completa. Los audios se escuchan gratis en SpanishCue. Licencia CC BY.",
    definition: "El cuadernillo de comprensión auditiva es un conjunto de hojas de trabajo que acompaña a doce audios cortos en español con voces de distintos países, ordenado por nivel del MCER.",
    file: "/descargas/comprension-auditiva-12-audios-a1-b1-spanishcue.pdf",
    pages: 9,
    og: "/descargas/og-escucha.jpg",
    includes: ["12 hojas para el alumno: 4 de A1, 4 de A2 y 4 de B1", "4 preguntas de opción múltiple y 3 preguntas para conversar por audio", "Las soluciones de los 12 audios en una tabla", "La transcripción completa de cada audio, con el nombre de quien habla", "El enlace para escuchar cada audio gratis en el navegador"],
    table: { head: ["Nivel", "Audios"], rows: [["A1", "¿Dónde está mi pasaporte?, El metro a Coyoacán, Primera vez con patines, La torta ahogada"], ["A2", "Dejé el banco por una mochila, La trajinera perdida, Boda en la gasolinera, El mole de la abuela"], ["B1", "Los efectos del turismo, La Guelaguetza de verdad, La casa amarilla, Chapala se seca"]] },
    faq: [
      { question: "¿Dónde están los audios?", answer: "En las páginas de comprensión auditiva de SpanishCue, por nivel (A1, A2 y B1). Se escuchan gratis en el navegador y el PDF enlaza cada uno." },
      { question: "¿Cuánto dura la actividad con cada audio?", answer: "Unos quince minutos: primera escucha sin texto, las cuatro preguntas, segunda escucha con la transcripción y cinco minutos de conversación." },
      { question: "¿De qué países son las voces?", answer: "De doce: Colombia, Costa Rica, Cuba, Ecuador, El Salvador, Estados Unidos, Honduras, México, Perú, Puerto Rico, Uruguay y Venezuela." },
    ],
    key: "escucha",
    preview: "/descargas/preview-escucha.webp",
    previewHeight: 679,
    door: { title: "Llévate los 12 audios en un PDF: preguntas, soluciones y transcripción", lead: "Una hoja por audio para el alumno, de A1 a B1, con cuatro preguntas de comprensión y tres para conversar, más las soluciones y las transcripciones completas." },
    date: "2026-12-22",
    keywords: ["comprensión auditiva ELE PDF", "audios en español con preguntas", "ejercicios de comprensión auditiva A1 A2 B1"],
    related: [
      { href: "/material-ele/formatos/comprension-auditiva/a1", label: "Comprensión auditiva A1: audios con preguntas", note: "Los cuatro audios de A1 para escuchar en el navegador (gratis)." },
      { href: "/material-ele/formatos/comprension-auditiva/a2", label: "Comprensión auditiva A2: audios con preguntas", note: "Los cuatro audios de A2 (gratis)." },
      { href: "/material-ele/formatos/comprension-auditiva/b1", label: "Comprensión auditiva B1: audios con preguntas", note: "Los cuatro audios de B1 (gratis)." },
      { href: "/latinoamerica-al-oido", label: "Latinoamérica al Oído", note: "Una clase de escucha completa, con voces regionales y 10 preguntas por país. Con la cuenta gratis, sin tarjeta, se abre entera." },
    ],
  },
  {
    slug: "cuaderno-de-ejercicios-ele",
    title: "Cuaderno de ejercicios ELE con soluciones A1–C1 (PDF gratis)",
    description: "PDF gratis con 66 ejercicios de español para extranjeros, de A1 a C1: 1280 frases de gramática, vocabulario y ortografía con todas las soluciones. CC BY.",
    h1: "Cuaderno de ejercicios ELE: 1280 frases con soluciones (PDF gratis)",
    answer: "Un PDF gratis de 39 páginas con 66 ejercicios de español para extranjeros, de A1 a C1: 1280 frases para completar sobre gramática, vocabulario y ortografía, con todas las soluciones al final. Cada ejercicio entra entero en una página, así que se puede fotocopiar suelto. Licencia CC BY: puedes imprimirlo, adaptarlo y compartirlo citando a SpanishCue.",
    definition: "El cuaderno de ejercicios ELE es una colección de ejercicios de rellenar huecos que repasa la gramática del español por temas, de A1 a C1, con las soluciones al final.",
    file: "/descargas/cuaderno-de-ejercicios-ele-a1-c1-spanishcue.pdf",
    pages: 39,
    og: "/descargas/og-ejercicios.jpg",
    includes: ["4 repasos cortos de 8 frases, uno por nivel de A1 a B2", "62 ejercicios por tema, de 20 a 22 frases cada uno", "Un índice con el nivel de cada ejercicio", "El solucionario completo, con la razón entre paréntesis donde suele haber dudas"],
    table: { head: ["Empiezan en", "Algunos de los temas"], rows: [["A1", "Ser y estar, gustar, artículos, presente regular e irregular, hay y estar, muy y mucho, la hora, los números, preposiciones de lugar"], ["A2", "Indefinido, imperfecto y el contraste entre los dos, por y para, imperativo, futuro, saber y conocer, conectores, oraciones de relativo"], ["B1", "Presente de subjuntivo, oraciones condicionales, estilo indirecto, condicional, perífrasis verbales, verbos de cambio, oraciones concesivas"], ["B2", "Imperfecto de subjuntivo y «si hubiera sabido»: pluscuamperfecto de subjuntivo y condicional compuesto"]] },
    faq: [
      { question: "¿Los ejercicios traen soluciones?", answer: "Sí. Las 1280 soluciones están al final, numeradas por ejercicio, y muchas llevan entre paréntesis la razón o la alternativa que también vale." },
      { question: "¿Puedo imprimir un solo ejercicio?", answer: "Sí. Ningún ejercicio queda partido entre dos páginas, así que basta con imprimir la página que lo contiene." },
      { question: "¿Hay una versión para hacer en pantalla?", answer: "Sí: cada ejercicio tiene su página en SpanishCue, donde se pulsa cada frase para ver la solución." },
    ],
    key: "ejercicios",
    preview: "/descargas/preview-ejercicios.webp",
    previewHeight: 679,
    door: { title: "Llévate el cuaderno de ejercicios en PDF: 1280 frases con soluciones", lead: "66 ejercicios de gramática, vocabulario y ortografía, de A1 a C1. Cada uno entra entero en una página y el solucionario va al final." },
    date: "2026-12-22",
    keywords: ["ejercicios ELE con soluciones PDF", "cuaderno de ejercicios de español para extranjeros", "ejercicios de gramática española PDF"],
    related: [
      { href: "/material-ele/guia/ejercicios-ele-con-soluciones", label: "Ejercicios ELE con soluciones: por nivel y por tema", note: "La guía con el enlace a la página de cada ejercicio (gratis)." },
      { href: "/gramatica/indefinido-e-imperfecto", label: "Indefinido e imperfecto: evento y contexto", note: "Una clase de gramática completa para proyectar. Con la cuenta gratis, sin tarjeta, se abre entera." },
      { href: "/material-ele/fichas-gratis", label: "100 fichas ELE completas y gratis", note: "Fichas con soluciones por nivel, de A1 a C2, para imprimir o proyectar." },
    ],
  },
  {
    slug: "comprension-lectora-textos-con-preguntas",
    title: "Comprensión lectora ELE: 20 textos con preguntas (PDF gratis)",
    description: "PDF gratis con 20 textos de comprensión lectora en español, de A1 a C1: una hoja por texto con preguntas y vocabulario, y las soluciones al final. CC BY.",
    h1: "Comprensión lectora: 20 textos con preguntas A1–C1 (PDF gratis)",
    answer: "Un PDF gratis de 24 páginas con 20 textos originales de comprensión lectora en español, cuatro por nivel de A1 a C1, de 107 a 396 palabras. Cada texto ocupa una hoja con cinco preguntas de opción múltiple, cuatro de verdadero o falso, vocabulario, conversación y escritura. Las soluciones van al final. Licencia CC BY.",
    definition: "El cuadernillo de comprensión lectora es una colección de veinte textos originales en español que va de A1 a C1, con una hoja de trabajo por texto y las soluciones al final.",
    file: "/descargas/comprension-lectora-20-textos-a1-c1-spanishcue.pdf",
    pages: 24,
    og: "/descargas/og-lectura.jpg",
    includes: ["20 hojas para el alumno: 4 de cada nivel, de A1 a C1", "5 preguntas de opción múltiple y 4 de verdadero o falso por texto: 180 en total", "Vocabulario con definiciones sencillas, 3 preguntas para conversar y una tarea de escritura en cada hoja", "Las soluciones de los 20 textos al final, con la frase que justifica cada verdadero o falso", "Una secuencia de 15 a 20 minutos para usar cada hoja en clase"],
    table: { head: ["Nivel", "Textos"], rows: [["A1", "Me llamo Karim, El día de Mateo, Se alquila habitación, ¿Quedamos el sábado?"], ["A2", "Un fin de semana en Granada, Los veranos en casa de mi abuela, Opiniones del restaurante La Parra, Aviso a los vecinos"], ["B1", "De Madrid a un pueblo de trescientos habitantes, Reclamación por una maleta perdida, ¿Teletrabajo sí o no?, Aprender un idioma después de los cuarenta"], ["B2", "La semana laboral de cuatro días, Patinetes en la acera, Ropa de segunda mano: ¿moda o necesidad?, «Interpretar no es cambiar palabras»"], ["C1", "Elogio del aburrimiento, Palabras con pasaporte, La última clienta, El anonimato en internet: ¿derecho o coartada?"]] },
    faq: [
      { question: "¿Cada texto cabe en una hoja?", answer: "Sí. Cada texto, con sus preguntas, el vocabulario y las tareas, ocupa exactamente una página A4, así que puedes fotocopiar solo el que necesites." },
      { question: "¿Las soluciones están en la misma hoja?", answer: "No. Van todas juntas al final del PDF, para que las hojas del alumno se puedan repartir tal cual." },
      { question: "¿Hay una versión para hacer en pantalla?", answer: "Sí: cada nivel tiene su página en SpanishCue, donde el alumno pulsa la opción que cree correcta y ve al momento si acierta y por qué." },
    ],
    key: "lectura",
    preview: "/descargas/preview-lectura.webp",
    previewHeight: 679,
    door: { title: "Llévate los 20 textos en PDF: una hoja por texto y las soluciones aparte", lead: "Cuatro textos por nivel, de A1 a C1, cada uno en una página con preguntas de opción múltiple, verdadero o falso, vocabulario y conversación. Las soluciones van al final." },
    date: "2026-12-22",
    keywords: ["comprensión lectora ELE PDF", "textos en español con preguntas PDF", "lecturas en español por nivel"],
    related: [
      { href: "/material-ele/comprension-lectora", label: "Comprensión lectora en español por nivel", note: "Los 20 textos en la web, con corrección al pulsar cada respuesta (gratis)." },
      { href: "/material-ele/comprension-lectora/a1", label: "Comprensión lectora A1: 4 textos con preguntas", note: "Un perfil, una rutina, un anuncio y un chat, en presente (gratis)." },
      { href: "/material-ele/comprension-lectora/a2", label: "Comprensión lectora A2: 4 textos con preguntas", note: "Un correo de viaje, un blog, reseñas y un aviso, con los pasados (gratis)." },
      { href: "/material-ele/comprension-lectora/b1", label: "Comprensión lectora B1: 4 textos con preguntas", note: "Un testimonio, una reclamación, un foro y un artículo con consejos (gratis)." },
      { href: "/descargas/comprension-auditiva-audios-con-preguntas", label: "Comprensión auditiva: 12 audios con preguntas", note: "El cuadernillo hermano, con audios de A1 a B1 (PDF gratis)." },
    ],
  },
  {
    slug: "prueba-de-nivel-de-espanol",
    title: "Prueba de nivel de español A1–C1 para imprimir (PDF gratis)",
    description: "PDF gratis con una prueba de nivel de español para extranjeros: 50 preguntas de A1 a C1, entrevista oral, tarea escrita, clave y hoja de resultados. CC BY.",
    h1: "Prueba de nivel de español A1–C1 para imprimir (PDF gratis)",
    answer: "Un PDF gratis de 7 páginas con una prueba de nivel de español para extranjeros: 50 preguntas de opción múltiple en cinco bloques, de A1 a C1, una entrevista oral y una tarea escrita. Trae las hojas del alumno sin soluciones, la clave con lo que mide cada pregunta y una hoja de resultados. Licencia CC BY.",
    definition: "La prueba de nivel de español es un test orientativo de cincuenta preguntas que coloca a un alumno nuevo entre A1 y C1 antes de su primera clase.",
    file: "/descargas/prueba-de-nivel-de-espanol-a1-c1-spanishcue.pdf",
    pages: 7,
    og: "/descargas/og-nivel.jpg",
    includes: ["3 hojas para el alumno con las 50 preguntas, sin soluciones", "Instrucciones para el profesor y la tabla para interpretar el resultado", "Entrevista oral: dos preguntas por nivel y qué escuchar en cada una", "Tarea escrita en tres tramos: A1–A2, B1 y B2–C1", "Clave de respuestas con lo que mide cada pregunta y una hoja de resultados"],
    table: { head: ["Bloque", "Qué mide"], rows: [["A1 · preguntas 1–10", "Presentarse, ser, estar y hay, el presente regular, gustar, los posesivos y las preguntas básicas"], ["A2 · preguntas 11–20", "Los pasados básicos, estar + gerundio, ir a + infinitivo, las comparaciones, los pronombres de objeto y el imperativo afirmativo"], ["B1 · preguntas 21–30", "El contraste de pasados, el futuro y el condicional, el presente de subjuntivo, el imperativo negativo y los pronombres combinados"], ["B2 · preguntas 31–40", "El imperfecto de subjuntivo, las condicionales irreales, el estilo indirecto en pasado, las perífrasis y los verbos de cambio"], ["C1 · preguntas 41–50", "Las construcciones cultas, el futuro compuesto de probabilidad, los conectores de registro elevado, el régimen preposicional y las locuciones"]] },
    faq: [
      { question: "¿La prueba trae la clave de respuestas?", answer: "Sí. La clave va en una página aparte, para el profesor, e indica qué mide cada pregunta: así los fallos del alumno dicen también qué conviene repasar primero." },
      { question: "¿Hace falta que el alumno responda los cinco bloques?", answer: "No. Un principiante puede parar cuando falle la mayoría de un bloque. El nivel de entrada es el primer bloque con menos de 7 aciertos de 10." },
      { question: "¿Sirve como certificado de nivel?", answer: "No. Es una prueba orientativa para decidir por dónde empezar con un alumno nuevo. Para acreditar un nivel existen exámenes oficiales como el DELE o el SIELE." },
    ],
    key: "nivel",
    preview: "/descargas/preview-nivel.webp",
    previewHeight: 679,
    door: { title: "Llévate la prueba de nivel en PDF: hojas del alumno, clave y hoja de resultados", lead: "Las 50 preguntas de A1 a C1 en tres hojas para el alumno, la entrevista oral, la tarea escrita y la clave con lo que mide cada pregunta. Lista para imprimir." },
    date: "2026-12-22",
    keywords: ["prueba de nivel español PDF", "test de nivel español para imprimir", "prueba de nivel ELE"],
    related: [
      { href: "/material-ele/prueba-de-nivel-de-espanol", label: "Prueba de nivel de español en pantalla", note: "Las 50 preguntas en la web, con corrección al pulsar cada respuesta (gratis)." },
      { href: "/material-ele/plantillas/primera-clase-analisis-de-necesidades", label: "Ficha de primera clase: análisis de necesidades", note: "Objetivos, experiencia previa y temas del alumno, en una hoja (PDF gratis)." },
      { href: "/material-ele/guia/clase-de-prueba-de-espanol-online", label: "Clase de prueba de español online", note: "Cómo repartir los minutos de la primera clase con un alumno nuevo." },
      { href: "/material-ele/comprension-lectora", label: "Comprensión lectora por nivel", note: "20 textos de A1 a C1 con preguntas, para empezar en el nivel que salió (gratis)." },
      { href: "/descargas/cuaderno-de-ejercicios-ele", label: "Cuaderno de ejercicios ELE A1–C1", note: "66 ejercicios con soluciones para repasar lo que la prueba detecta (PDF gratis)." },
    ],
  },
];

export const descargaBySlug = new Map(descargas.map((item) => [item.slug, item]));
export const descargaPath = (item: Descarga) => `${DESCARGAS_PATH}/${item.slug}`;
/** The name a teacher reads on the button and in the email: the H1 without the «(PDF gratis)» tail. */
export const descargaLabel = (item: Descarga) => item.h1.replace(/ \(PDF gratis\)$/, "");
export const descargaDate = (item: Descarga) => item.date ?? DESCARGAS_DATE;
/** Newest publication date, for the /descargas index. */
export const DESCARGAS_UPDATED = descargas.map(descargaDate).sort().at(-1) ?? DESCARGAS_DATE;

/**
 * The PDF a page offers for an email: the one that matches what the visitor searched for. First match wins; grammar,
 * exercise and conjugation pages (most of the Google clicks) fall through to the exercise workbook.
 */
const DOORS: [RegExp, string][] = [
  [/reyes/, "material-ele-de-reyes-magos"],
  [/ano-nuevo|nochevieja/, "material-ele-de-ano-nuevo"],
  [/navidad/, "material-ele-de-navidad"],
  [/san-valentin/, "material-ele-de-san-valentin"],
  [/carnaval/, "material-ele-de-carnaval"],
  [/dia-de-la-mujer/, "material-ele-del-dia-de-la-mujer"],
  [/comprension-auditiva|escucha|listening/, "comprension-auditiva-audios-con-preguntas"],
  [/comprension-lectora|reading-comprehension/, "comprension-lectora-textos-con-preguntas"],
  [/prueba-de-nivel|test-de-nivel|nivelacion/, "prueba-de-nivel-de-espanol"],
  [/^\/material-ele\/(preguntas|vocabulario|cultura)(\/|$)|preguntas-de-conversacion|conversation-questions/, "banco-de-200-preguntas-de-conversacion"],
  [/^\/material-ele\/(actividad|funciones)(\/|$)|conversacion|roleplays|juegos-|alumno-de-espanol-que-no-habla/, "35-actividades-de-conversacion-por-nivel"],
  [/preparar-una-clase|clase-de-prueba|como-dar-clases|primera-clase/, "checklist-clase-ele-en-10-minutos"],
];
export const DEFAULT_DOOR_SLUG = "cuaderno-de-ejercicios-ele";
export function descargaForPath(path: string): Descarga {
  const clean = path.toLowerCase().split(/[?#]/)[0];
  const slug = DOORS.find(([pattern]) => pattern.test(clean))?.[1] ?? DEFAULT_DOOR_SLUG;
  return descargaBySlug.get(slug) ?? descargas[0];
}
