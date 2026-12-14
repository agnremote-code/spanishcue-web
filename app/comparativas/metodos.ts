import { ANNUAL_CENTS, FREE_PLAN_3D_WORLDS, FREE_PLAN_CLASSES, MONTHLY_CENTS, SITE_CLASS_COUNT, usd } from "../site-facts";
import { COMPARATIVAS_PATH } from "./data";

/**
 * SpanishCue frente a otras formas de preparar clase (plan SEO 2026-12-08, nivel 5 punto 20): not brands, so no
 * third-party claims. Own figures come from app/site-facts.ts; no invented time savings.
 */
export type MetodoPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  other: string;
  rows: { label: string; us: string; other: string }[];
  chooseOther: string[];
  chooseUs: string[];
  faq: { question: string; answer: string }[];
};

const monthly = usd(MONTHLY_CENTS);
const annual = usd(ANNUAL_CENTS);
const free = `${FREE_PLAN_CLASSES} clases y ${FREE_PLAN_3D_WORLDS} mundo 3D gratis, sin tarjeta`;

export const metodoPages: MetodoPage[] = [
  {
    slug: "spanishcue-vs-crear-material-desde-cero",
    title: "SpanishCue vs crear tu material de ELE desde cero | SpanishCue",
    description: `Crear cada clase de español desde cero o usar ${SITE_CLASS_COUNT} clases listas: tiempo, control, audio, corrección y costo, comparados en una tabla.`,
    h1: "SpanishCue o crear el material desde cero: qué conviene a un profe de ELE",
    answer: `Crear desde cero da control total y no cuesta dinero, pero cada clase se paga en horas. SpanishCue trae ${SITE_CLASS_COUNT} clases listas de A1 a C2, con audio, práctica corregida y conversación; ${free}.`,
    other: "Crear desde cero",
    rows: [
      { label: "Tiempo antes de cada clase", us: "Elegir la clase y revisar el objetivo", other: "Buscar textos, escribir ejercicios, grabar o buscar audio y diseñar" },
      { label: "Control del contenido", us: "Secuencia hecha; tú decides qué partes usar y en qué orden", other: "Total: cada palabra es tuya" },
      { label: "Audio", us: "Incluido en las clases", other: "Hay que grabarlo o buscarlo" },
      { label: "Corrección de ejercicios", us: "Al instante, con la solución explicada", other: "Manual" },
      { label: "Conversación", us: "Preguntas abiertas por nivel y mundos 3D", other: "Depende de lo que prepares" },
      { label: "Niveles", us: "A1 a C2, alineado con MCER y PCIC", other: "Los que tengas tiempo de preparar" },
      { label: "Costo en dinero", us: `${free}; PRO ${monthly} al mes o ${annual} al año`, other: "Gratis, salvo tus horas" },
    ],
    chooseOther: ["Das un curso muy específico (un sector, un examen local) que ningún material cubre.", "Te gusta diseñar materiales y tienes tiempo para hacerlo cada semana."],
    chooseUs: ["Das varias clases al día y quieres preparar en minutos, no en horas.", "Necesitas cubrir varios niveles a la vez con la misma calidad.", "Quieres audio, corrección y conversación sin armar cada pieza."],
    faq: [
      { question: "¿Puedo combinar SpanishCue con mi propio material?", answer: "Sí. Muchos profes usan una clase de SpanishCue como columna y suman una ficha propia o un texto de actualidad para su alumno." },
      { question: "¿Qué pasa con mi estilo si uso clases hechas?", answer: "Tú decides qué partes usar, en qué orden y qué preguntas hacer. La clase es el guion; la conversación la llevas tú." },
      { question: "¿Cuánto cuesta probarlo?", answer: `Nada: el plan gratis trae ${FREE_PLAN_CLASSES} clases completas y ${FREE_PLAN_3D_WORLDS} mundo 3D, sin tarjeta.` },
    ],
  },
  {
    slug: "spanishcue-vs-word-y-excel",
    title: "SpanishCue vs Word, Excel y PDF para dar clases de ELE | SpanishCue",
    description: "Dar clase de español con documentos de Word, hojas de Excel y PDF o con clases interactivas en pantalla: qué cambia en la clase online, en una tabla.",
    h1: "SpanishCue o Word, Excel y PDF: qué funciona mejor en una clase de español",
    answer: `Word, Excel y PDF sirven para fichas y listas que ya tienes. Para compartir pantalla, SpanishCue suma audio, corrección al instante y conversación en ${SITE_CLASS_COUNT} clases interactivas de A1 a C2; ${free}.`,
    other: "Word, Excel y PDF",
    rows: [
      { label: "Formato", us: "Clase interactiva en el navegador", other: "Documento, hoja de cálculo o PDF" },
      { label: "En pantalla compartida", us: "Pensado para proyectar: una idea por pantalla", other: "Páginas largas para desplazar" },
      { label: "Audio", us: "Integrado en la clase", other: "Aparte, en otro archivo o enlace" },
      { label: "Ejercicios", us: "El alumno responde y ve la corrección", other: "Se completa a mano o en el chat" },
      { label: "Seguimiento del alumno", us: "Tareas y progreso por alumno", other: "Lo que anotes en tu hoja" },
      { label: "Imprimir", us: "Fichas en PDF para imprimir", other: "Sí, es su punto fuerte" },
      { label: "Costo", us: `${free}; PRO ${monthly} al mes o ${annual} al año`, other: "Licencia de ofimática que ya tengas" },
    ],
    chooseOther: ["Das clase presencial y todo va en papel.", "Ya tienes un banco de fichas propio que funciona y no necesitas audio."],
    chooseUs: ["Das clases online y compartes pantalla.", "Quieres que el alumno responda y vea la corrección en la clase.", "Necesitas audio y conversación sin abrir cinco archivos."],
    faq: [
      { question: "¿Puedo seguir usando mis fichas de Word?", answer: "Sí. Puedes usar una clase de SpanishCue para presentar y practicar, y tu ficha como tarea o repaso." },
      { question: "¿SpanishCue tiene material para imprimir?", answer: "Sí: Material ELE tiene fichas gratis por nivel en PDF, con soluciones." },
      { question: "¿Hace falta instalar algo?", answer: "No. Las clases se abren en el navegador y se comparten en Zoom, Meet, Teams o la plataforma que uses." },
    ],
  },
];

export const metodoPath = (page: MetodoPage) => `${COMPARATIVAS_PATH}/${page.slug}`;
export const metodoPaths = metodoPages.map(metodoPath);
