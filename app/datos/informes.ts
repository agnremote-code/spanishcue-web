/**
 * Data reports listed on /datos. Only reports built on real, dated figures: each one says how many
 * answers or searches it analyses, from when to when, and its limits. Never list a report before it
 * is published, and never announce future figures.
 */
export const DATOS_PATH = "/datos";

export type Informe = { path: string; title: string; summary: string; source: string; published: string; /** True when the report page publishes a Dataset (table + CSV). */ dataset: boolean; /** /material-ele topic slugs whose guide links to this report. */ topics?: string[] };

export const informes: Informe[] = [
  {
    path: "/datos/catalogo-spanishcue-en-cifras",
    title: "SpanishCue en cifras: clases por nivel, packs y fichas gratis",
    summary: "367 clases de ELE contadas por categoría y nivel A0–C2, qué abre cada pack de gramática y cuántas fichas gratis hay por nivel.",
    source: "Catálogo publicado en spanishcue.com el 3 de diciembre de 2026, más el Informe 2025 del Instituto Cervantes para el contexto.",
    published: "2026-12-03",
    dataset: true,
  },
  {
    path: "/pau-2027",
    title: "PAU 2027: fechas por comunidad y examen de Lengua",
    summary: "7 comunidades con fechas publicadas (ordinaria del 1 al 3 o al 4 de junio de 2027) y 10 sin publicar, cada fila con su fuente.",
    source: "Universidades, comisiones organizadoras y prensa que las cita, consultadas el 2 de diciembre de 2026.",
    published: "2026-12-02",
    dataset: true,
  },
  {
    path: "/datos/que-autocompleta-google-en-gramatica",
    title: "Qué autocompleta Google cuando buscas gramática del español",
    summary: "2876 sugerencias de Google: «pdf» salió 100 veces en español e «interactivo», 11; en inglés, «interactive» ninguna.",
    source: "342 búsquedas de 18 temas en español y 18 en inglés, 26 de noviembre de 2026.",
    published: "2026-11-27",
    dataset: true,
  },
  {
    path: "/datos/errores-preterito-perfecto-a2",
    title: "Errores reales con el pretérito perfecto en A2",
    summary: "43 errores de 6 alumnos de A2: participios como «escribido» o «rompido», el auxiliar en la persona equivocada y «han salidos».",
    source: "Respuestas equivocadas en las tareas de Autoestudio A2, del 12 al 25 de noviembre de 2026.",
    published: "2026-11-26",
    dataset: true,
    topics: ["preterito-perfecto", "preterito-pluscuamperfecto"],
  },
  {
    path: "/material-ele/guia/ia-de-google-en-busquedas-de-profes-de-ele",
    title: "La IA de Google en las búsquedas de profesores de ELE",
    summary: "La vista creada con IA de Google salió en 37 de 42 búsquedas típicas de profesores de ELE y citó una mediana de 7 fuentes.",
    source: "42 búsquedas hechas el 26 de noviembre de 2026, desde España.",
    published: "2026-11-26",
    dataset: false,
  },
];

export function informesForTopic(slug: string): Informe[] {
  return informes.filter((informe) => informe.topics?.includes(slug));
}
