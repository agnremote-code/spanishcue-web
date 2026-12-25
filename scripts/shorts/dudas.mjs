// Series «Dudas del español»: one Short per classic doubt (muy o mucho, saber o conocer…). Sentences
// come from app/ejercicios-gramatica/families.ts (the items of the free page /dudas-del-espanol/<slug>),
// loaded with Node's type stripping; only the English glosses, the option matchers and the order are
// written here. Each Short teaches one example of each option, then quizzes a third sentence.
import { gapShorts, loadFamily } from "./gap-series.mjs";

/** Upload order (spoken doubts interleaved with spelling ones): [option A, option B], English glosses,
 *  and a test that says whether an item's correct form belongs to option A (true), B (false) or neither. */
export const DUDAS = {
  "muy-o-mucho": { opts: ["MUY", "MUCHO"], en: ["very (+ adjective)", "a lot (+ noun or verb)"], a: /^muy$/, b: /^much/ },
  "si-o-si": { opts: ["SÍ", "SI"], en: ["yes", "if"], a: /^sí$/i, b: /^si$/i },
  "saber-o-conocer": { opts: ["SABER", "CONOCER"], en: ["to know facts, how to", "to know people, places"], a: /^(s[ée]|sab)/, b: /^conoc/ },
  "porque-o-por-que": { opts: ["POR QUÉ", "PORQUE"], en: ["why?", "because"], a: /^por qué$/, b: /^porque$/ },
  "pedir-o-preguntar": { opts: ["PEDIR", "PREGUNTAR"], en: ["to ask for something", "to ask a question"], a: /^p[ie]d/, b: /^pregunt/ },
  "tu-o-tu": { opts: ["TÚ", "TU"], en: ["you", "your"], a: /^tú$/, b: /^tu$/ },
  "hay-o-esta": { opts: ["HAY", "ESTÁ"], en: ["there is / there are", "is (located)"], a: /^hay$/, b: /^est/ },
  "haber-o-a-ver": { opts: ["HABER", "A VER"], en: ["to have / there be", "let's see"], a: /^haber$/, b: /^a ver$/ },
  "llevar-o-traer": { opts: ["LLEVAR", "TRAER"], en: ["to take (over there)", "to bring (here)"], a: /^llev/, b: /^tra/ },
  "mas-o-mas": { opts: ["MÁS", "MAS"], en: ["more", "but (formal)"], a: /^más$/, b: /^mas$/ },
  "ir-o-venir": { opts: ["IR", "VENIR"], en: ["to go (there)", "to come (here)"], a: /^(voy|vas|va|vamos|van|ve|ir)$/, b: /^(ven|vien|vin)/ },
  "hecho-o-echo": { opts: ["HECHO", "ECHO"], en: ["done, made / a fact", "I pour, I put in"], a: /^hecho$/, b: /^echo$/ },
  "tambien-o-tampoco": { opts: ["TAMBIÉN", "TAMPOCO"], en: ["too, also", "neither, not either"], a: /^también$/, b: /^tampoco$/ },
  "sino-o-si-no": { opts: ["SINO", "SI NO"], en: ["but rather", "if not, otherwise"], a: /^sino$/, b: /^si no$/ },
  "ahi-hay-o-ay": { opts: ["AHÍ", "HAY"], en: ["there", "there is / there are"], a: /^ahí$/, b: /^hay$/ },
  "aun-o-aun": { opts: ["AÚN", "AUN"], en: ["still, yet", "even"], a: /^aún$/, b: /^aun$/ },
};

export async function dudasShorts(repoRoot) {
  return gapShorts(await loadFamily(repoRoot, "dudas"), DUDAS, {
    series: "dudas",
    hashtags: "#spanish #learnspanish #spanishgrammar #spanishtips #español #shorts",
    tags: ["common spanish mistakes"],
  });
}
