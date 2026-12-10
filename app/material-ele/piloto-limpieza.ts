/**
 * Piloto de limpieza de la fórmula SEO de 60 días (paso 13, 10/12/2026).
 *
 * 50 fichas de /material-ele/fichas-gratis/* sin una sola impresión en 90 días (GSC 11/9–9/12)
 * apuntan su canonical a la ficha del mismo tema en /material-ele/ficha/* (destino individual,
 * URL por URL, sin 301 y sin borrar nada) y salen del sitemap. La página sigue abierta igual para
 * quien llega por un enlace. Quedan fuera las 18 fichas de la tanda 1 (títulos en prueba) y las que
 * tienen impresiones. Grupo de control: las 8 restantes (una de cada siete, por orden alfabético).
 *
 * Ventana: 21 días, del 10/12/2026 al 31/12/2026. Revertir: vaciar CLEANUP_PILOT_SLUGS.
 * Log: reports/formula-60d/2026-12-10.md (paso 13) y reports/formula-60d/estado.md (E12).
 */
export const CLEANUP_PILOT_START = "2026-12-10";
export const CLEANUP_PILOT_READ = "2026-12-31";

export const CLEANUP_PILOT_SLUGS: ReadonlySet<string> = new Set([
  "antes-despues-cuando",
  "atenuacion-en-cierto-modo-hasta-cierto",
  "causales-ya-que-puesto-que-como",
  "concesivas-iniciales-aunque-indicativo",
  "condicional-compuesto-indicativo",
  "condicionales",
  "condicionales-elipticas-de-infinitivo-gerundio",
  "conectores-contraargumentativos-y-restrictivos",
  "conectores-raros-y-valores-especificos",
  "cuyo-a-os-as-y-relativos",
  "desde-hace-duracion",
  "discurso-referido-introductorio-dijo-que-pidio",
  "discursos-periodisticos-atribucion-y-precision",
  "dos-pronombres-se-lo-me-lo",
  "estar-estados-y-lugares",
  "estilo-indirecto-transmitir",
  "finales-con-subjuntivo-con-el-fin",
  "foco-presuposicion-y-estructura-informativa",
  "formas-de-obligacion-hay-que-deber",
  "futuro-compuesto-indicativo",
  "genero-de-sustantivos",
  "indefinido-irregular",
  "la-accion-vista-desde-dentro",
  "la-casa-de-las-pertenencias",
  "leismo-y-regimen-pronominal-en-variedades",
  "marcadores-conversacionales-de-negociacion-fina",
  "marcadores-temporales-ayer-antes-ya-todavia",
  "modalizacion-sutil-certeza-reserva-e-insinuacion",
  "opinion-afirmativa-frente-a-opinion-negada",
  "ortografia-academica-y-variacion-admisible",
  "preposiciones-de-movimiento-y-ubicacion",
  "presente-con-cambio-vocalico",
  "preterito-imperfecto-subjuntivo",
  "preterito-pluscuamperfecto-subjuntivo",
  "puntuacion-avanzada-punto-y-coma-dos",
  "relativas-especificativas-con-que",
  "relativos-con-preposicion",
  "se-accidental-y-responsabilidad-atenuada",
  "se-medio-se-reflexivo-se-dativo",
  "ser-estar-y-llevar-para-descripciones",
  "si-pasa-esto",
  "solia-infinitivo-y-costumbres-antiguas",
  "subjuntivo-en-relativas-no-especificas-y",
  "subjuntivo-pais-maravillas",
  "superlativos-relativos-y-absolutos-frecuentes",
  "tener-edad-y-sensaciones",
  "valoraciones-es-importante-que-es-bueno",
  "valores-interpretativos-del-gerundio-y-participio",
  "variacion-regional-del-pasado-perfecto-y",
  "verbos-de-cambio-hacerse-volverse-convertirse-en",
]);

/** Sin cambios: misma condición (0 impresiones), para comparar. */
export const CLEANUP_CONTROL_SLUGS: readonly string[] = [
  "comparativos-regulares",
  "consecutivas-asi-que-por-eso-de",
  "estilo-formal-impersonalidad-cortesia-y-precision",
  "hipotesis-remotas-y-contrafactualidad-retorica",
  "modalidad-epistemica-evidencialidad-y-grados-de",
  "preterito-perfecto-compuesto-indicativo",
  "se-pasivo-y-se-impersonal-introductorio",
  "temporales-futuras-cuando-en-cuanto-hasta",
];
