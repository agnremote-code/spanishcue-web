// Series «Dudas del español»: one Short per classic doubt (muy o mucho, saber o conocer…). Sentences
// come from app/ejercicios-gramatica/families.ts (the items of the free page /dudas-del-espanol/<slug>),
// loaded with Node's type stripping; only the English glosses, the option matchers and the order are
// written here. Each Short teaches one example of each option, then quizzes a third sentence.
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register("./ts-hook.mjs", import.meta.url);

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

const cap = (s) => s[0].toUpperCase() + s.slice(1);

export async function dudasShorts(repoRoot) {
  const { dudas } = await import(pathToFileURL(`${repoRoot}/app/ejercicios-gramatica/families.ts`).href);
  const bySlug = Object.fromEntries(dudas.pages.map((p) => [p.slug, p]));
  return Object.entries(DUDAS).map(([slug, d], i) => {
    const p = bySlug[slug];
    if (!p) throw new Error(`Unknown doubt: ${slug}`);
    const items = p.items.map((raw) => {
      const [gap, form, ...wrong] = raw.split("|");
      const side = d.a.test(form) ? 0 : d.b.test(form) ? 1 : -1;
      return { gap, form, wrong, side, full: gap.replace("___", form) };
    });
    const exA = items.find((x) => x.side === 0);
    const exB = items.find((x) => x.side === 1);
    if (!exA || !exB) throw new Error(`${slug}: needs one example of each option`);
    const rest = items.filter((x) => x !== exA && x !== exB && x.side >= 0);
    const q = rest.find((x) => x.side === (i + 1) % 2) || rest[0];
    const other = q.wrong[0];
    const options = q.side === 0 ? [q.form, other] : [other, q.form];
    const [A, B] = d.opts;
    const [enA, enB] = d.en;
    const say = `¿${p.name.replace(/[¿?]/g, "")}?`;
    return {
      id: `dudas-${slug}`,
      series: "dudas",
      index: i,
      path: `/dudas-del-espanol/${slug}`,
      title: `${A} or ${B}? ${cap(enA)} vs ${enB} | Spanish in 30 seconds`,
      hook: { lines: [A, B], sep: "o", say },
      teach: [
        { tag: A, tagClass: "ser", eq: [A, enA], ex: { full: exA.full, form: exA.form, voice: "f" } },
        { tag: B, tagClass: "estar", eq: [B, enB], ex: { full: exB.full, form: exB.form, voice: "m" } },
      ],
      quiz: { gap: q.gap, options, answer: q.side === 0 ? 0 : 1, full: q.full, form: q.form, voice: "f", say: "¿Cuál es?" },
      cta: { say: "Practica gratis en SpanishCue." },
      meta: {
        lines: [`${A} = ${enA}. ${B} = ${enB}. ${p.rule}`, `${exA.full}\n${exB.full}`],
        hashtags: "#spanish #learnspanish #spanishgrammar #spanishtips #español #shorts",
        tags: ["learn spanish", `${A.toLowerCase()} vs ${B.toLowerCase()}`, `${A.toLowerCase()} o ${B.toLowerCase()}`, "spanish grammar", "common spanish mistakes", "spanish lesson", "español"],
      },
    };
  });
}
