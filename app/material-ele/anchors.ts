/**
 * Varied anchor text for the links between a class and its worksheet (Ale, 2026-12-03: «si el 80 % de tus
 * links dicen lo mismo, te penalizan»). Each link picks one wording by lesson id, so the same page always
 * shows the same text, and across the site about one link in four uses the exact topic name.
 */
const pick = <T,>(id: number, options: readonly T[]) => options[Math.abs(id) % options.length];

/** Class preview → its complete free worksheet. */
export function freeFichaAnchor(id: number, name: string, level: string) {
  return pick(id, [`Ficha de ${name} (${level}) gratis`, `${name}: ficha ${level} para imprimir`, "La ficha de esta clase, gratis y con soluciones", "Descargar la ficha en PDF"]);
}

/** Class preview → its sample worksheet. */
export function sampleFichaAnchor(id: number, name: string, level: string) {
  return pick(id, [`Ficha de ${name} con soluciones (${level})`, "Ficha de muestra con soluciones", `${name}: ejercicios de muestra ${level}`, "Ver una muestra de la ficha"]);
}

/** Sample worksheet → its class. */
export function classAnchor(id: number, name: string, level: string) {
  return pick(id, [`Clase completa de ${name} (${level})`, "Ver la clase completa", `La clase de ${name}, lista para dar`, "Abrir la clase interactiva"]);
}
