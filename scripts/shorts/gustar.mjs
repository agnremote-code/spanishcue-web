// Series «Gustar y verbos como gustar»: one Short per page of the free hub /ejercicios-de-gustar
// (items in app/ejercicios-gramatica/families.ts `gustar`). Only the two options per Short, their
// English glosses, the matchers and the order are written here; the builder is gap-series.mjs.
import { gapShorts, loadFamily } from "./gap-series.mjs";

export const GUSTAR = {
  "gusta-o-gustan": { opts: ["GUSTA", "GUSTAN"], en: ["one thing or an action", "plural things"], a: /^gusta$/, b: /^gustan$/, say: "¿Gusta o gustan?" },
  "me-te-le-nos-les": { opts: ["LE", "LES"], en: ["to him, her, you (usted)", "to them, you all"], a: /^le$/, b: /^les$/, say: "¿Le o les?" },
  encantar: { opts: ["ENCANTA", "ENCANTAN"], en: ["I love it (one thing)", "I love them (plural)"], a: /^encanta$/, b: /^encantan$/, say: "¿Encanta o encantan?" },
  doler: { opts: ["DUELE", "DUELEN"], en: ["it hurts (one part)", "they hurt (plural)"], a: /^duele$/, b: /^duelen$/, say: "¿Duele o duelen?" },
  "faltar-y-quedar": { opts: ["FALTAR", "QUEDAR"], en: ["to be missing, short of", "to have left"], a: /^falt/, b: /^qued/, say: "¿Faltar o quedar?" },
  interesar: { opts: ["INTERESA", "INTERESAN"], en: ["one thing interests me", "plural things interest me"], a: /^interesa$/, b: /^interesan$/, say: "¿Interesa o interesan?" },
  "molestar-e-importar": { opts: ["MOLESTAR", "IMPORTAR"], en: ["to bother, annoy", "to matter, to mind"], a: /^molest/, b: /^import/, say: "¿Molestar o importar?" },
  parecer: { opts: ["PARECE", "PARECEN"], en: ["one thing seems", "plural things seem"], a: /^parec(e|ió)$/, b: /^parecen$/, say: "¿Parece o parecen?" },
};

export async function gustarShorts(repoRoot) {
  return gapShorts(await loadFamily(repoRoot, "gustar"), GUSTAR, {
    series: "gustar",
    hashtags: "#spanish #learnspanish #gustar #spanishgrammar #español #shorts",
    tags: ["spanish gustar", "verbs like gustar"],
  });
}
