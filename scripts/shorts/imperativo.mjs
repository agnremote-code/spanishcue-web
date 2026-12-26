// Series «Imperativo»: one Short per page of the free hub /ejercicios-de-imperativo
// (items in app/ejercicios-gramatica/families.ts `imperativo`). Only the two options per Short, their
// English glosses, the matchers and the order are written here; the builder is gap-series.mjs.
// tu-irregulares has no two-way contrast in its answers, so it has no Short.
import { gapShorts, loadFamily } from "./gap-series.mjs";

export const IMPERATIVO = {
  "tu-afirmativo": { opts: ["HABLA", "COME"], en: ["-ar verbs end in -a", "-er/-ir verbs end in -e"], a: /a$/, b: /e$/, say: "¿Habla o come?" },
  "tu-negativo": { opts: ["NO HABLES", "NO COMAS"], en: ["-ar verbs: no + -es", "-er/-ir verbs: no + -as"], a: /es$/, b: /as$/, say: "¿No hables o no comas?" },
  "usted-y-ustedes": { opts: ["USTED", "USTEDES"], en: ["one person, formal", "several people"], a: /[ae]$/, b: /n$/, say: "¿Usted o ustedes?" },
  "con-pronombres": { opts: ["DÍMELO", "NO ME LO DIGAS"], en: ["do it: pronoun after", "don't: pronoun before"], a: /^\S+$/, b: / /, say: "¿Dímelo o no me lo digas?" },
  reflexivos: { opts: ["SIÉNTATE", "NO TE SIENTES"], en: ["do it: te at the end", "don't: te before"], a: /^\S+$/, b: / /, say: "¿Siéntate o no te sientes?" },
};

export async function imperativoShorts(repoRoot) {
  return gapShorts(await loadFamily(repoRoot, "imperativo"), IMPERATIVO, {
    series: "imperativo",
    hashtags: "#spanish #learnspanish #spanishgrammar #imperativo #español #shorts",
    tags: ["spanish imperative", "spanish commands"],
  });
}
