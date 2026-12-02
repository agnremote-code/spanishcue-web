/**
 * Dossier PAU 2027 (owner plan «máxima citabilidad», phase 5, 2026-12-02).
 *
 * Every row carries its source. Only dates an official body or a named outlet published; communities
 * without a published calendar say so. Update CHECKED and the rows when a community publishes; the
 * downloadable CSV (public/datos/pau-2027-fechas.csv) is generated from this list by the test suite check.
 */
export const PAU_PATH = "/pau-2027";
export const PAU_CSV_PATH = "/datos/pau-2027-fechas.csv";
export const PAU_PUBLISHED = "2026-12-02";
export const PAU_MODIFIED = "2026-12-02";
export const PAU_CHECKED = "2 de diciembre de 2026";

const EL_ESPANOL = { name: "El Español, 10/10/2026", url: "https://www.elespanol.com/observatorio-educacion/20261010/publican-fechas-pau-comunidades-modelos-examen-selectividad-curso/1003744415416_0.html" };
const UNIZAR = { name: "Universidad de Zaragoza, acuerdo de 13/05/2026", url: "https://academico.unizar.es/sites/academico/files/archivos/acceso/accescomis/reuni/20260513fecha.pdf" };
const OFFICIALPRESS = { name: "Official Press", url: "https://officialpress.es/pau-2027/" };

export type PauRow = { community: string; ordinary: string; extraordinary: string; source: { name: string; url: string } };

export const pauCalendar: PauRow[] = [
  { community: "Andalucía", ordinary: "1, 2, 3 y 4 de junio de 2027", extraordinary: "29 y 30 de junio y 1 de julio de 2027", source: EL_ESPANOL },
  { community: "Aragón", ordinary: "1, 2 y 3 de junio de 2027", extraordinary: "29 y 30 de junio y 1 de julio de 2027", source: UNIZAR },
  { community: "Asturias", ordinary: "1, 2 y 3 de junio de 2027", extraordinary: "Sin detallar en la fuente: consulta la Universidad de Oviedo", source: EL_ESPANOL },
  { community: "Canarias", ordinary: "1, 2, 3 y 4 de junio de 2027", extraordinary: "29 y 30 de junio y 1 de julio de 2027", source: EL_ESPANOL },
  { community: "Cataluña", ordinary: "1, 2 y 3 de junio de 2027", extraordinary: "En julio, por primera vez (antes era en septiembre)", source: EL_ESPANOL },
  { community: "Comunidad Valenciana", ordinary: "1, 2 y 3 de junio de 2027", extraordinary: "30 de junio y 1 y 2 de julio de 2027", source: OFFICIALPRESS },
  { community: "Región de Murcia", ordinary: "1, 2, 3 y 4 de junio de 2027", extraordinary: "29 y 30 de junio y 1 de julio de 2027", source: EL_ESPANOL },
];

/** Communities without an official 2027 calendar when El Español checked (10/10/2026). */
export const pauPending = ["Comunidad de Madrid", "Galicia", "Castilla y León", "Castilla-La Mancha", "Extremadura", "Islas Baleares", "Cantabria", "La Rioja", "Navarra", "País Vasco"];

/** Communities that had published 2027 exam models (same source). */
export const pauModels = ["Andalucía", "Comunidad de Madrid", "Galicia", "Castilla-La Mancha"];

export const lenguaStructures: { where: string; parts: string; source: { name: string; url: string } }[] = [
  { where: "Comunidad de Madrid (modelo 2026)", parts: "Tres bloques: Comunicación (4 puntos), con dos textos a elegir de unas 250–300 palabras; Reflexión sobre la lengua (3 puntos), con dos preguntas de sintaxis a elegir una; y Educación literaria (3 puntos).", source: { name: "Presentación PAU 2026 de Lengua, UAM", url: "https://www.uam.es/uam/media/doc/1607013406161/presentacion-pau-2026-lengua-uam.pdf" } },
  { where: "Castilla y León (examen de junio de 2026)", parts: "Comentario lingüístico del texto (hasta 4 puntos) y comentario literario (hasta 3 puntos), más el resto de preguntas hasta 10.", source: { name: "Universidad de Salamanca, PAU junio 2026", url: "https://usal.es/files/acceso/lengua_castellana_pau_junio_2026.pdf" } },
];

export function pauCsv(): string {
  const cell = (text: string) => `"${text.replace(/"/g, '""')}"`;
  return [["comunidad", "convocatoria_ordinaria", "convocatoria_extraordinaria", "fuente", "url_fuente", "consultado"].join(","),
    ...pauCalendar.map((row) => [row.community, row.ordinary, row.extraordinary, row.source.name, row.source.url, PAU_MODIFIED].map(cell).join(",")),
    ...pauPending.map((community) => [community, "Sin publicar", "Sin publicar", EL_ESPANOL.name, EL_ESPANOL.url, PAU_MODIFIED].map(cell).join(",")),
  ].join("\n") + "\n";
}
