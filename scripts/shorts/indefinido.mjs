// Series «Indefinido o imperfecto»: one Short per time marker. Sentences and verb forms come from
// app/indefinido-o-imperfecto (the items of the free page /indefinido-o-imperfecto/<slug>), loaded
// with Node's type stripping; only the English glosses are written here. «depende» markers are left
// out because one marker takes both tenses.
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register("./ts-hook.mjs", import.meta.url);

export const MARKER_EN = {
  ayer: "yesterday",
  anoche: "last night",
  "el-otro-dia": "the other day",
  "la-semana-pasada": "last week",
  "el-ano-pasado": "last year",
  "hace-tiempo": "… ago",
  "en-ano": "in + a year (in 1990)",
  "de-repente": "suddenly",
  "un-dia": "one day (in a story)",
  "una-vez": "once, twice…",
  "al-final": "in the end",
  "primero-luego": "first, then, after",
  "todos-los-dias": "every day (habit)",
  normalmente: "usually",
  "de-nino": "as a child",
  antes: "back then, used to",
  mientras: "while",
  "en-aquella-epoca": "in those days",
  "a-menudo": "often, sometimes",
  "hora-y-edad": "time and age",
  "cada-verano": "every summer",
};

const TAG = { indefinido: ["INDEFINIDO", "ser"], imperfecto: ["IMPERFECTO", "estar"] };

export async function indefinidoShorts(repoRoot) {
  const root = pathToFileURL(`${repoRoot}/app/indefinido-o-imperfecto/`);
  const { marcadores } = await import(new URL("marcadores.ts", root));
  const { parsePasado } = await import(new URL("data.ts", root));
  return marcadores.filter((m) => m.uso !== "depende" && MARKER_EN[m.slug]).map((m, i) => {
    const [e1, e2, q] = m.items.slice(0, 3).map((raw) => {
      const it = parsePasado(raw);
      const form = it.options[it.answer];
      return { ...it, form, full: `${it.before}${form}${it.after}`, gap: `${it.before}___${it.after}` };
    });
    const [T, cls] = TAG[m.uso];
    const en = MARKER_EN[m.slug];
    return {
      id: `pasado-${m.slug}`,
      series: "pasado",
      index: i,
      path: `/indefinido-o-imperfecto/${m.slug}`,
      title: `«${m.marker}» = ${en}: INDEFINIDO or IMPERFECTO? | Spanish in 30 seconds`,
      hook: { lines: ["INDEFINIDO", "IMPERFECTO"], sep: "o", say: `${m.marker}: ¿indefinido o imperfecto?` },
      teach: [
        { tag: T, tagClass: cls, eq: [m.marker, T], ex: { full: e1.full, form: e1.form, voice: "f" } },
        { tag: T, tagClass: cls, eq: [en, T], ex: { full: e2.full, form: e2.form, voice: "m" } },
      ],
      quiz: { gap: q.gap, options: q.options, answer: q.answer, full: q.full, form: q.form, voice: "f", say: "¿Cuál es?" },
      cta: { say: "Practica gratis en SpanishCue." },
      meta: {
        lines: [`«${m.marker}» (${en}) → pretérito ${m.uso}.`, `${e1.full}\n${e2.full}`],
        hashtags: "#spanish #learnspanish #preterite #imperfect #spanishgrammar #español #shorts",
        tags: ["learn spanish", "preterite vs imperfect", "indefinido o imperfecto", `${m.marker.toLowerCase()} in spanish`, "spanish grammar", "spanish lesson", "español"],
      },
    };
  });
}
