// Series «Pronombres»: one Short per page of the free hub /ejercicios-de-pronombres
// (items in app/ejercicios-gramatica/families.ts `pronombres`). Only the two options per Short, their
// English glosses, the matchers and the order are written here; the builder is gap-series.mjs.
import { gapShorts, loadFamily } from "./gap-series.mjs";

export const PRONOMBRES = {
  "lo-la-los-las": { opts: ["LO", "LA"], en: ["it, him (masculine)", "it, her (feminine)"], a: /^los?$/, b: /^las?$/, say: "¿Lo o la?" },
  "le-les": { opts: ["LE", "LES"], en: ["to him, her, you", "to them, you all"], a: /^le$/, b: /^les$/, say: "¿Le o les?" },
  "se-lo": { opts: ["SE LO", "SE LA"], en: ["it (masculine) to him/her", "it (feminine) to him/her"], a: /^se los?$/, b: /^se las?$/, say: "¿Se lo o se la?" },
  posicion: { opts: ["VERLA", "LA VEO"], en: ["joined to the infinitive", "before the conjugated verb"], a: /^\S{4,}$/, b: /^l(o|a)s?$/, say: "¿Verla o la veo?" },
};

export async function pronombresShorts(repoRoot) {
  return gapShorts(await loadFamily(repoRoot, "pronombres"), PRONOMBRES, {
    series: "pronombres",
    hashtags: "#spanish #learnspanish #spanishgrammar #pronombres #español #shorts",
    tags: ["spanish pronouns", "spanish object pronouns"],
  });
}
