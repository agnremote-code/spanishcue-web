import { fichaGratisById, type FichaGratisPage } from "../material-ele/fichas-gratis";

/**
 * Solucionarios (owner request 2026-12-02): one page per free worksheet with every answer and, where the
 * class has it, the explanation of the mistake. Answers come only from the worksheet's real content
 * (fichaContent of a FREE-section sheet, which already prints its answer key at the end), so nothing
 * gated leaks. Batch 1 (≤20 URLs with the manual pages): the ten free sheets linked from the
 * Aula Internacional Plus 1 unit pages. Extend after measuring.
 */
export const SOLUCIONARIO_PATH = "/solucionario";
export const solucionarioPublished = "2026-12-02";
export const SOLUCIONARIO_IDS: readonly number[] = [311, 42, 140, 48, 43, 44, 331, 327, 373, 141];

export type SolucionarioPage = { ficha: FichaGratisPage; path: string; title: string; description: string; h1: string };

function solucionario(ficha: FichaGratisPage): SolucionarioPage {
  const long = `Solucionario: ${ficha.name} (ficha ${ficha.level})`;
  const title = long.length <= 78 ? long : `Solucionario ${ficha.level}: ${ficha.name}`.slice(0, 78).trim();
  const lower = `${ficha.name.charAt(0).toLowerCase()}${ficha.name.slice(1)}`;
  let description = `Respuestas de la ficha ELE ${ficha.level} gratis «${lower}», con la explicación de cada error. Para corregir en clase o en casa.`;
  if (description.length > 165) description = `Respuestas y explicación de los errores de la ficha ELE ${ficha.level} gratis: ${lower}`;
  if (description.length > 165) description = `${description.slice(0, 162).trim()}…`;
  if (description.length < 110) description = `${description} Sin registro.`;
  return { ficha, path: `${SOLUCIONARIO_PATH}/${ficha.slug}`, title, description, h1: `Solucionario de la ficha ${ficha.level}: ${ficha.name}` };
}

export const solucionarios: SolucionarioPage[] = SOLUCIONARIO_IDS
  .map((id) => fichaGratisById.get(id))
  .filter((page): page is FichaGratisPage => Boolean(page))
  .map(solucionario);
export const solucionarioBySlug = new Map(solucionarios.map((page) => [page.ficha.slug, page]));
export const solucionarioById = new Map(solucionarios.map((page) => [page.ficha.id, page]));
