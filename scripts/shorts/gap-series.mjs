// Shared builder for Shorts made from the gap-exercise families in app/ejercicios-gramatica/families.ts
// (items "sentence|correct|wrong[|wrong]"). Each table entry names two options, their English glosses
// and a test per option; a Short teaches one example of each option, then quizzes a third sentence
// (the quiz answer alternates between the options along the series).
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register("./ts-hook.mjs", import.meta.url);

const cap = (s) => s[0].toUpperCase() + s.slice(1);

export async function loadFamily(repoRoot, key) {
  const mod = await import(pathToFileURL(`${repoRoot}/app/ejercicios-gramatica/families.ts`).href);
  if (!mod[key]) throw new Error(`Unknown family: ${key}`);
  return mod[key];
}

/** table: { [pageSlug]: { opts: [A, B], en: [glossA, glossB], a: RegExp, b: RegExp, say?: string } } */
export function gapShorts(family, table, { series, hashtags, tags = [] }) {
  const bySlug = Object.fromEntries(family.pages.map((p) => [p.slug, p]));
  return Object.entries(table).map(([slug, d], i) => {
    const p = bySlug[slug];
    if (!p) throw new Error(`Unknown page: ${family.key}/${slug}`);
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
    const other = q.wrong.find((w) => (q.side === 0 ? d.b : d.a).test(w)) || q.wrong[0];
    const options = q.side === 0 ? [q.form, other] : [other, q.form];
    const [A, B] = d.opts;
    const [enA, enB] = d.en;
    const say = d.say || `¿${p.name.replace(/[¿?]/g, "")}?`;
    return {
      id: `${series}-${slug}`,
      series,
      index: i,
      path: `${family.path}/${slug}`,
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
        hashtags,
        tags: ["learn spanish", `${A.toLowerCase()} vs ${B.toLowerCase()}`, `${A.toLowerCase()} o ${B.toLowerCase()}`, ...tags, "spanish grammar", "spanish lesson", "español"],
      },
    };
  });
}
