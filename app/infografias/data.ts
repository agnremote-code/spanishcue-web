/**
 * Infografías CC BY 4.0 (plan SEO 2026-12-08, nivel 3 punto 13): link magnets that teachers may reuse
 * with credit. Images are generated from scripts/infografias/*.html (headless Chrome → PNG → WebP < 200 KB).
 * The verbal map comes from app/verbal-system/lesson-data.ts (same levels as /sistema-verbal).
 */
export const INFOGRAFIAS_PATH = "/infografias";
export const INFOGRAFIAS_DATE = "2026-12-08";
export const LICENSE_URL = "https://creativecommons.org/licenses/by/4.0/deed.es";

export type InfografiaRow = { cells: string[] };
export type Infografia = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  /** 40–60 words, under the H1. */
  answer: string;
  /** «X es [categoría] que [función]». */
  definition: string;
  image: { webp: string; png: string; width: number; height: number; alt: string };
  og: string;
  table: { caption: string; head: string[]; rows: InfografiaRow[] };
  howTo: string[];
  faq: { question: string; answer: string }[];
  links: { href: string; label: string }[];
  keywords: string[];
};

export const infografias: Infografia[] = [
  {
    slug: "mapa-sistema-verbal-espanol",
    title: "Mapa del sistema verbal español A1–C2 (infografía gratis)",
    description: "Infografía gratis con los 17 tiempos verbales del español ordenados por nivel MCER, de A1 a C2, con ejemplos. Licencia CC BY: descárgala o insértala en tu web.",
    h1: "Mapa del sistema verbal español A1–C2",
    kicker: "Infografía gratis · CC BY 4.0",
    answer: "El sistema verbal español tiene 17 tiempos repartidos en tres modos: indicativo, subjuntivo e imperativo. En A1 se enseña el presente; en A2, los pasados, el futuro y el imperativo; en B1 llega el subjuntivo presente; en B2, el imperfecto de subjuntivo y los compuestos; C1 y C2 cierran con formas receptivas o históricas.",
    definition: "El mapa del sistema verbal es una infografía de referencia que ordena los tiempos y modos del español según el nivel del MCER en que se enseñan, con una forma de ejemplo del verbo hablar en cada casilla.",
    image: { webp: "/infografias/mapa-sistema-verbal-espanol-a1-c2.webp", png: "/infografias/mapa-sistema-verbal-espanol-a1-c2.png", width: 1600, height: 1038, alt: "Mapa del sistema verbal español A1–C2: tiempos de indicativo, subjuntivo e imperativo por nivel MCER con ejemplos del verbo hablar" },
    og: "/infografias/og-mapa-sistema-verbal-espanol.jpg",
    table: {
      caption: "Tiempos verbales del español por nivel (ejemplo: hablar, yo)",
      head: ["Nivel", "Indicativo", "Subjuntivo", "Imperativo"],
      rows: [
        { cells: ["A1", "Presente (hablo)", "—", "—"] },
        { cells: ["A2", "Pretérito perfecto compuesto (he hablado), pretérito perfecto simple (hablé), pretérito imperfecto (hablaba), futuro simple (hablaré)", "—", "Afirmativo y negativo (habla, hablá, no hables)"] },
        { cells: ["B1", "Condicional simple (hablaría), pluscuamperfecto (había hablado)", "Presente (hable), pretérito perfecto (haya hablado)", "—"] },
        { cells: ["B2", "Condicional compuesto (habría hablado), futuro compuesto (habré hablado)", "Pretérito imperfecto (hablara / hablase), pluscuamperfecto (hubiera hablado)", "—"] },
        { cells: ["C1", "Pretérito anterior (hube hablado), receptivo", "Futuro simple (hablare), histórico", "—"] },
        { cells: ["C2", "—", "Futuro perfecto (hubiere hablado), histórico", "—"] },
      ],
    },
    howTo: [
      "Proyéctala al empezar un tiempo nuevo para que el alumno vea dónde está y qué viene después.",
      "Pide que marque los tiempos que ya usa sin pensar y los que todavía evita: es un diagnóstico de dos minutos.",
      "Imprímela en A4 horizontal para la carpeta del alumno; el PNG está a 1600 px.",
    ],
    faq: [
      { question: "¿Cuántos tiempos verbales tiene el español?", answer: "Diecisiete en este mapa: diez de indicativo (incluidos los dos condicionales), seis de subjuntivo y el imperativo. Dos formas de subjuntivo, el futuro simple y el futuro perfecto, solo aparecen hoy en textos legales y fórmulas fijas." },
      { question: "¿Es el mismo «mapa operativo» de la gramática cognitiva?", answer: "No. El mapa operativo del sistema verbal de José Plácido Ruiz Campillo ordena las formas por su lógica (espacio actual e inactual, perspectiva del hablante). Este mapa es otra cosa: ordena los tiempos por el nivel del MCER en que se enseñan, para planificar un curso." },
      { question: "¿En qué nivel se enseña el subjuntivo?", answer: "El presente de subjuntivo se presenta en B1, junto con el pretérito perfecto de subjuntivo. El imperfecto y el pluscuamperfecto de subjuntivo son de B2." },
      { question: "¿Puedo usar la infografía en mi blog o en clase?", answer: "Sí. Tiene licencia Creative Commons BY 4.0: puedes copiarla, imprimirla, insertarla y adaptarla, también con fines comerciales, siempre que cites a SpanishCue con un enlace a esta página." },
      { question: "¿Por qué aparece «hablá» en el imperativo?", answer: "Es el imperativo de vos, que se usa en Argentina, Uruguay, Paraguay y Centroamérica. SpanishCue muestra vos junto a tú en todas sus tablas de conjugación." },
    ],
    links: [
      { href: "/sistema-verbal", label: "Las 17 clases del sistema verbal, una por tiempo" },
      { href: "/practicar-conjugacion", label: "Entrenador de conjugación gratis" },
      { href: "/conjugacion", label: "Conjugador de verbos con vos" },
    ],
    keywords: ["mapa del sistema verbal español", "tiempos verbales por nivel", "sistema verbal A1 C2", "infografía tiempos verbales"],
  },
  {
    slug: "clase-ele-en-10-pasos",
    title: "Clase ELE en 10 pasos: infografía gratis para profes",
    description: "Infografía gratis con los 10 pasos de una clase de español de 60 minutos para adultos, con minutos por paso. Licencia CC BY: descárgala, imprímela o insértala.",
    h1: "Clase ELE en 10 pasos",
    kicker: "Infografía gratis · CC BY 4.0",
    answer: "Una clase de ELE de 60 minutos funciona en 10 pasos: objetivo, calentamiento, muestra de lengua, descubrir la regla, explicación breve, práctica controlada, práctica guiada, conversación libre, corrección diferida y cierre con tarea. La mitad del tiempo es práctica y un cuarto es conversación libre, así que el alumno termina hablando.",
    definition: "La clase ELE en 10 pasos es una plantilla de planificación que reparte 60 minutos de clase de español para adultos entre presentación, práctica y producción oral, con el tiempo de cada paso.",
    image: { webp: "/infografias/clase-ele-en-10-pasos.webp", png: "/infografias/clase-ele-en-10-pasos.png", width: 1200, height: 1426, alt: "Clase ELE en 10 pasos: plan de una clase de español de 60 minutos para adultos con los minutos de cada paso" },
    og: "/infografias/og-clase-ele-en-10-pasos.jpg",
    table: {
      caption: "Los 10 pasos de una clase de español de 60 minutos",
      head: ["Paso", "Qué pasa", "Minutos"],
      rows: [
        { cells: ["1. Objetivo", "Una frase que dice qué podrá hacer el alumno al final", "1"] },
        { cells: ["2. Calentamiento", "Una pregunta real sobre su vida que ya usa el tema", "5"] },
        { cells: ["3. Muestra de lengua", "Texto, audio o imagen con la estructura en uso", "5"] },
        { cells: ["4. Descubrir la regla", "El alumno encuentra el patrón antes de la explicación", "7"] },
        { cells: ["5. Explicación breve", "Forma y uso en una pantalla", "5"] },
        { cells: ["6. Práctica controlada", "Huecos y transformaciones con corrección inmediata", "8"] },
        { cells: ["7. Práctica guiada", "Frases propias con modelos y palabras clave", "7"] },
        { cells: ["8. Conversación libre", "Preguntas abiertas; el profesor escucha y anota", "15"] },
        { cells: ["9. Corrección diferida", "Tres errores anotados que el alumno corrige", "4"] },
        { cells: ["10. Cierre y tarea", "Qué puede decir ahora y una tarea de 10 minutos", "3"] },
      ],
    },
    howTo: [
      "Úsala como guion al preparar: escribe una línea por paso y la clase está planificada.",
      "En clases de 45 minutos, recorta los pasos 3 y 7 a la mitad y deja intacta la conversación libre.",
      "Compártela con profes que empiezan: es la estructura que siguen las clases interactivas de SpanishCue.",
    ],
    faq: [
      { question: "¿Sirve para clases online?", answer: "Sí. Los diez pasos funcionan igual compartiendo pantalla; en online conviene que la muestra de lengua y la práctica controlada estén ya preparadas para no perder minutos buscando material." },
      { question: "¿Por qué la conversación libre dura 15 minutos?", answer: "Porque es la parte que el alumno adulto no consigue fuera de clase. Con la práctica controlada y guiada antes, llega con las frases necesarias para sostener la conversación." },
      { question: "¿Qué es la corrección diferida?", answer: "Anotar los errores durante la conversación sin interrumpir y revisarlos al final, sin decir quién los cometió. El alumno corrige primero; el profesor confirma." },
      { question: "¿Puedo usar la infografía en mi web?", answer: "Sí, con licencia Creative Commons BY 4.0: puedes copiarla, imprimirla y adaptarla citando a SpanishCue con un enlace a esta página. Abajo tienes el código para insertarla." },
    ],
    links: [
      { href: "/material-ele/guia/preparar-una-clase-de-espanol-rapido", label: "Cómo preparar una clase en 10 minutos" },
      { href: "/clase-gratis", label: "Una clase completa gratis para probar" },
      { href: "/material-ele", label: "Material ELE por nivel y tema" },
    ],
    keywords: ["clase ELE en 10 pasos", "plan de clase de español", "estructura de una clase de español", "infografía clase ELE"],
  },
];

export const infografiaBySlug = new Map(infografias.map((item) => [item.slug, item]));
export const infografiaPath = (item: Infografia) => `${INFOGRAFIAS_PATH}/${item.slug}`;

/** Copy-paste embed: the image linked to its page, plus the CC BY credit with a brand anchor. */
export function embedCode(item: Infografia): string {
  const url = `https://spanishcue.com${infografiaPath(item)}`;
  return `<a href="${url}"><img src="https://spanishcue.com${item.image.webp}" alt="${item.image.alt}" width="${item.image.width}" height="${item.image.height}" style="max-width:100%;height:auto" loading="lazy"></a>\n<p>Infografía: <a href="${url}">SpanishCue</a> · Licencia <a href="${LICENSE_URL}" rel="license">CC BY 4.0</a></p>`;
}
