// Series «Indicativo o subjuntivo»: one Short per trigger expression. Sentences and verb forms come
// from app/indicativo-o-subjuntivo (the items of the free page /indicativo-o-subjuntivo/<slug>),
// conjugated by the site's engine and loaded with Node's type stripping; only the English glosses
// and the order are written here. «depende» expressions teach one indicative and one subjunctive
// example, so the contrast is the lesson.
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register("./ts-hook.mjs", import.meta.url);

/** Upload order (interleaved moods) and the English gloss shown on screen. */
export const EXPR_EN = {
  "quiero-que": "I want (someone) to…",
  "creo-que": "I think that…",
  ojala: "I hope / if only",
  porque: "because",
  cuando: "when",
  "espero-que": "I hope that…",
  "es-verdad-que": "it's true that…",
  "para-que": "so that…",
  "no-creo-que": "I don't think that…",
  aunque: "although / even if",
  "antes-de-que": "before…",
  "estoy-seguro-de-que": "I'm sure that…",
  "es-importante-que": "it's important that…",
  "hasta-que": "until",
  "me-alegra-que": "I'm glad that…",
  "ya-que": "since / given that",
  "es-posible-que": "it's possible that…",
  "en-cuanto": "as soon as",
  "dudo-que": "I doubt that…",
  "a-menos-que": "unless",
};

/** Series 9 «subjuntivo2» (2027-01): expressions not used in series 4, same builder. */
export const EXPR_EN_2 = {
  "es-necesario-que": "it's necessary that…",
  "tal-vez": "maybe / perhaps",
  "sin-que": "without (someone doing)…",
  "despues-de-que": "after…",
  "prefiero-que": "I prefer that…",
  "si-condicional": "if (real)",
  "me-molesta-que": "it bothers me that…",
  "como-si": "as if…",
};

const TAG = { subjuntivo: ["SUBJUNTIVO", "estar"], indicativo: ["INDICATIVO", "ser"] };

export async function subjuntivoShorts(repoRoot, table = EXPR_EN, series = "subjuntivo") {
  const root = pathToFileURL(`${repoRoot}/app/indicativo-o-subjuntivo/`);
  const { expresiones } = await import(new URL("expresiones.ts", root));
  const { parseItem } = await import(new URL("data.ts", root));
  const bySlug = Object.fromEntries(expresiones.map((e) => [e.slug, e]));
  return Object.keys(table).map((slug, i) => {
    const e = bySlug[slug];
    if (!e) throw new Error(`Unknown expression: ${slug}`);
    const items = e.items.map((raw) => {
      const it = parseItem(raw);
      const form = it.options[it.answer];
      return { ...it, form, full: `${it.before}${form}${it.after}`, gap: `${it.before}___${it.after}` };
    });
    let ex;
    if (e.mood === "depende") {
      const ind = items.find((x) => x.correctMood === "indicativo");
      const sub = items.find((x) => x.correctMood === "subjuntivo");
      ex = [ind, sub];
    } else ex = items.slice(0, 2);
    const q = items.find((x) => !ex.includes(x));
    const en = table[slug];
    const teach = ex.map((x, k) => {
      const [T, cls] = TAG[x.correctMood];
      return { tag: T, tagClass: cls, eq: k === 0 ? [e.expr, T] : [en, T], ex: { full: x.full, form: x.form, voice: k ? "m" : "f" } };
    });
    const moodLine = e.mood === "depende" ? `«${e.expr}» (${en}) → indicativo o subjuntivo, depende.` : `«${e.expr}» (${en}) → ${e.mood}.`;
    return {
      id: `subj-${slug}`,
      series,
      index: i,
      path: `/indicativo-o-subjuntivo/${slug}`,
      title: `«${e.expr}» = ${en}: INDICATIVO or SUBJUNTIVO? | Spanish in 30 seconds`,
      hook: { lines: ["INDICATIVO", "SUBJUNTIVO"], sep: "o", say: `${e.expr}: ¿indicativo o subjuntivo?` },
      teach,
      quiz: { gap: q.gap, options: q.options, answer: q.answer, full: q.full, form: q.form, voice: "f", say: "¿Cuál es?" },
      cta: { say: "Practica gratis en SpanishCue." },
      meta: {
        lines: [moodLine, ex.map((x) => x.full).join("\n")],
        hashtags: "#spanish #learnspanish #subjunctive #spanishsubjunctive #spanishgrammar #español #shorts",
        tags: ["learn spanish", "spanish subjunctive", "indicativo o subjuntivo", `${e.expr.toLowerCase()} subjunctive`, "spanish grammar", "spanish lesson", "español"],
      },
    };
  });
}

export const subjuntivo2Shorts = (repoRoot) => subjuntivoShorts(repoRoot, EXPR_EN_2, "subjuntivo2");
