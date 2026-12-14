/**
 * Descargas CC BY con captura de email (plan SEO 2026-12-08, nivel 5 punto 18). The PDFs are built from the
 * site's own data (scripts/descargas/). The email goes to the existing newsletter (/api/newsletter → D1 +
 * Resend segment «SpanishCue · Newsletter profes ELE»), tagged with the source path of the download page.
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
    keywords: ["material ELE navidad", "material ELE de Navidad PDF", "actividades de Navidad para clase de español A1 B2"],
    related: [
      { href: "/material-ele/guia/actividades-de-navidad-para-clase-de-espanol", label: "Actividades de Navidad para clase de español", note: "La guía web con las mismas 8 actividades y la ficha completa de cada una (gratis)." },
      { href: "/navidad-calle-de-la-estrella", label: "Nochebuena en la Calle de la Estrella", note: "Clase 3D para todos los niveles, para la última semana: 18 escenas en una calle donde cada casa celebra como un país distinto, con modo escucha (PRO)." },
      { href: "/nochevieja-cuenta-atras-2027", label: "Nochevieja: la cuenta atrás a 2027", note: "Clase 3D para todos los niveles, para despedir el año: el reloj de la plaza se paró y quedan tres horas para las doce campanadas, en 18 escenas (PRO)." },
      { href: "/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol", label: "Actividades de Reyes Magos en clase de español", note: "Para la primera clase de enero (gratis)." },
    ],
  },
];

export const descargaBySlug = new Map(descargas.map((item) => [item.slug, item]));
export const descargaPath = (item: Descarga) => `${DESCARGAS_PATH}/${item.slug}`;
