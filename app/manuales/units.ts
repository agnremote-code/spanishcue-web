import { fichaGratisById } from "../material-ele/fichas-gratis";
import { fichaPages } from "../material-ele/fichas";
import { solucionarioById } from "../solucionario/data";
import type { ManualUnit } from "./data";

const fichaById = new Map(fichaPages.map((page) => [page.id, page]));
/** Our worksheet for a class: the complete free sheet when there is one, otherwise the sample sheet. */
export function unitFichas(item: ManualUnit) {
  return item.fichaIds.map((id) => {
    const free = fichaGratisById.get(id);
    const page = fichaById.get(id);
    if (!page) return undefined;
    return { id, name: page.name, level: page.level, href: free?.freePath ?? page.path, complete: Boolean(free) || !page.sample, solucionario: solucionarioById.get(id)?.path };
  }).filter((ficha): ficha is NonNullable<typeof ficha> => Boolean(ficha));
}

export const unitTitle = (item: ManualUnit) => `${item.levelLabel}, unidad ${item.number}: fichas y juego`;
export const unitDescription = (item: ManualUnit) => {
  const text = `Material ELE compatible con la unidad ${item.number} de ${item.levelLabel} («${item.manualTitle}»): gramática, 3 fichas gratis, un juego de conversación y un error típico.`;
  return text.length <= 165 ? text : `${text.slice(0, 162).trim()}…`;
};

