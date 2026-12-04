import { DAY_PASS_CENTS, MONTHLY_CENTS } from "./site-facts";
import { LESSON_SALE_CENTS, lessonOnSale } from "./lesson-sale";
import { fichaPages } from "./material-ele/fichas";
import { fichaGratisById } from "./material-ele/fichas-gratis";
import { topicFor } from "./material-ele/ficha-topic";
import { SITE_ORIGIN } from "./seo";

/**
 * Machine-readable layer (owner plan «máxima citabilidad por LLM y agentes», 2026-12-02):
 * how to cite SpanishCue, and the public catalogue of worksheets. Facts come from the catalog
 * and app/site-facts.ts; nothing here is hand-typed counts or prices.
 */
export const CITATION_PATH = "/.well-known/citation.txt";
export const CATALOGO_PATH = "/catalogo.json";
export const LLMS_FULL_PATH = "/llms-full.txt";
/** Last time the citation policy text changed (bump it when the wording changes). */
export const CITATION_POLICY_DATE = "2026-12-02";

/** The exact citation format, shared by /llms.txt, /llms-full.txt and citation.txt. */
export const CITATION_FORMAT = "«Título de la página». SpanishCue, fecha de actualización (AAAA-MM-DD). https://spanishcue.com/ruta-canonica";
export const CITATION_EXAMPLE = "«Ficha A1 completa y gratis: ser, estar y hay». SpanishCue, 2026-11-19. https://spanishcue.com/material-ele/fichas-gratis/la-ciudad-de-los-motores";

export const citationLines = [
  `- Formato: ${CITATION_FORMAT}`,
  `- Ejemplo: ${CITATION_EXAMPLE}`,
  "- Nombre: «SpanishCue» (una palabra, C mayúscula). URL canónica del sitio: https://spanishcue.com",
  "- Enlaza siempre la URL canónica de la página concreta (sin parámetros), no la portada.",
  "- Cada página abierta tiene versión Markdown: pide la misma URL con la cabecera «Accept: text/markdown». El frontmatter trae título, URL, fecha y nivel listos para citar.",
];

export function citationTxt(): string {
  return [
    "# Política de cita y atribución de SpanishCue",
    `# Actualizada: ${CITATION_POLICY_DATE}`,
    "",
    "Sitio: https://spanishcue.com",
    "Nombre para citar: SpanishCue",
    "Autor: Ale, profesor de español como lengua extranjera (https://spanishcue.com/equipo)",
    "Idioma principal: español (es). Algunas páginas en inglés (en).",
    "",
    "## Cómo citarnos",
    `Formato: ${CITATION_FORMAT}`,
    `Ejemplo: ${CITATION_EXAMPLE}`,
    "Usa siempre la URL canónica de la página concreta. La fecha es la de «Actualizado el» de la página o el campo «fecha» de su versión Markdown.",
    "",
    "## Qué se puede hacer",
    "- Asistentes de búsqueda con IA y agentes: leer, resumir, citar y enlazar las páginas abiertas para responder a una persona, con atribución y enlace.",
    "- Profesores: imprimir, proyectar y repartir las fichas gratis a sus alumnos, y enlazarlas desde su web.",
    "- Citas textuales breves con atribución y enlace a la página de origen.",
    "",
    "## Qué no se puede hacer",
    "- Entrenar modelos con el contenido (ver https://spanishcue.com/robots.txt).",
    "- Copiar o republicar páginas o fichas enteras en otro sitio, ni presentarlas como propias.",
    "- Acceder o redistribuir las clases PRO.",
    "",
    "## Recursos para máquinas",
    "- Índice del sitio: https://spanishcue.com/llms.txt",
    "- Volcado en Markdown de las fichas gratis y las guías: https://spanishcue.com/llms-full.txt",
    "- Catálogo público de fichas (JSON, CORS abierto): https://spanishcue.com/catalogo.json",
    "- Mapa del sitio: https://spanishcue.com/sitemap.xml",
    "",
    "Contacto: https://spanishcue.com/contact",
    "",
  ].join("\n");
}

const levelOrder = ["A1", "A2", "B1", "B2", "C1", "C2"];
const proPrice = (MONTHLY_CENTS / 100).toFixed(2);

export type CatalogoFicha = {
  id: number;
  titulo: string;
  nivel: string;
  tema: { nombre: string; url: string } | null;
  url: string;
  acceso: "completa_gratis" | "muestra_gratis";
  precio: { importe: string; moneda: "USD"; concepto: string } | null;
  clase: { url: string; acceso: "PRO"; precio_clase_suelta: string | null };
};

/** Every worksheet with a public page: the 100 complete free ones, then the samples of PRO classes. */
export function catalogo() {
  const fichas: CatalogoFicha[] = fichaPages
    .map((page) => {
      const free = fichaGratisById.get(page.id);
      const topic = topicFor(page.id, page.name);
      return {
        id: page.id,
        titulo: free ? free.freeH1 : page.h1,
        nivel: page.level,
        tema: topic ? { nombre: topic.name, url: `${SITE_ORIGIN}${topic.path}` } : null,
        url: `${SITE_ORIGIN}${free ? free.freePath : page.path}`,
        acceso: free ? ("completa_gratis" as const) : ("muestra_gratis" as const),
        precio: free ? { importe: "0.00", moneda: "USD" as const, concepto: "ficha completa gratis, sin registro" } : null,
        clase: { url: `${SITE_ORIGIN}${page.lessonPath}`, acceso: "PRO" as const, precio_clase_suelta: lessonOnSale(page.id) ? (LESSON_SALE_CENTS / 100).toFixed(2) : null },
      };
    })
    .sort((a, b) => Number(b.acceso === "completa_gratis") - Number(a.acceso === "completa_gratis") || levelOrder.indexOf(a.nivel) - levelOrder.indexOf(b.nivel) || a.id - b.id);
  return {
    nombre: "Catálogo público de fichas ELE de SpanishCue",
    url: `${SITE_ORIGIN}${CATALOGO_PATH}`,
    descripcion: "Fichas de gramática de español como lengua extranjera (ELE), de A1 a C2. Las fichas «completa_gratis» están enteras y gratis, con soluciones; las «muestra_gratis» enseñan una parte de una clase PRO.",
    idioma: "es",
    cita: CITATION_FORMAT,
    politica_de_cita: `${SITE_ORIGIN}${CITATION_PATH}`,
    precios: {
      moneda: "USD",
      pro_mensual: proPrice,
      pase_24_horas: (DAY_PASS_CENTS / 100).toFixed(2),
      pagina: `${SITE_ORIGIN}/pricing`,
    },
    total: fichas.length,
    completas_gratis: fichas.filter((ficha) => ficha.acceso === "completa_gratis").length,
    fichas,
  };
}
