import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readdirSync } from "node:fs";
import { build } from "esbuild";

// Peter, suscriptor PRO de EnglishCue (22/12/2026): unos ocho ejercicios por clase, de fácil a difícil. Ale lo pidió también aquí.
// La práctica de cada clase termina con Práctica mixta (media), Completa las frases (difícil) y un Desafío (difícil),
// después de los pasos que ya tenía: ocho o más en total. LESSONS=g106,g107 revisa solo esos archivos.
const require = createRequire(import.meta.url);
const live = "app/grammar-classroom/live";
const only = process.env.LESSONS?.split(",").map((s) => s.trim());
const cache = `node_modules/.cache/practica-ocho${only ? `-${only[0]}` : ""}`;
const files = readdirSync(`${live}/lessons`).filter((f) => f.endsWith(".ts") && (!only || only.includes(f.replace(".ts", ""))));
await build({ entryPoints: [`${live}/hints.ts`, `${live}/levels.ts`, ...files.map((f) => `${live}/lessons/${f}`)], bundle: true, platform: "node", format: "cjs", outdir: cache, outbase: live, logLevel: "error", external: ["react"], loader: { ".css": "empty", ".json": "json" } });
const load = (name) => require(`../${cache}/${name}.js`);
const { hintFor, normalize } = load("hints");
const { stepLevel } = load("levels");
const lessons = files.map((f) => ((m) => m.lesson ?? Object.values(m).find((v) => v?.stages))(load(`lessons/${f.replace(".ts", "")}`)));
const RANK = { easy: 0, medium: 1, hard: 2 };
const plain = (t) => normalize(t.replace(/\*\*|\[\[|\|[a-z]+\]\]|\]\]/g, ""));

test("la práctica tiene ocho pasos o más y va de fácil a difícil", () => {
  assert.ok(lessons.length > 0);
  for (const lesson of lessons) {
    const stage = lesson.stages.find((s) => s.id === "practicar");
    assert.ok(stage.steps.length >= 8, `${lesson.id}: ${stage.steps.map((s) => s.title).join(" / ")}`);
    const levels = stage.steps.map((step) => stepLevel(stage, step));
    assert.deepEqual(levels.slice(-3), ["medium", "hard", "hard"], `${lesson.id}`);
    for (let i = 1; i < levels.length; i++) assert.ok(RANK[levels[i]] >= RANK[levels[i - 1]], `${lesson.id}: ${levels.join(" ")}`);
  }
});

test("los tres pasos nuevos están completos, variados y se pueden comprobar", () => {
  for (const lesson of lessons) {
    const id = lesson.id;
    const stage = lesson.stages.find((s) => s.id === "practicar");
    const [mixed, complete, challenge] = stage.steps.slice(-3).map((step) => step.blocks.filter((b) => b.kind !== "guide"));
    // Earlier sentences in the lesson, so the new ones are new.
    const seen = new Set(lesson.stages.flatMap((s) => s.steps.slice(0, s.id === "practicar" ? -3 : undefined)).flatMap((st) => st.blocks).flatMap((b) =>
      b.items?.map((i) => plain(i.prompt ?? i.sentence ?? i.text ?? (i.accept?.[0] ?? ""))) ?? []));

    assert.equal(mixed.length, 1, `${id} mixed`); assert.equal(mixed[0].kind, "choice", `${id} mixed`);
    const choice = mixed[0].items;
    assert.ok(choice.length >= 8, `${id}: ${choice.length} mixed items`);
    assert.ok(new Set(choice.map((i) => i.answer)).size >= 2, `${id}: the right option is always in the same place in the data`);
    for (const item of choice) {
      assert.ok(item.prompt.includes("___") || item.context, `${id}: ${item.prompt}`);
      assert.ok(item.options.length >= 3 && new Set(item.options.map(plain)).size === item.options.length, `${id}: ${item.prompt}`);
      assert.ok(item.answer >= 0 && item.answer < item.options.length, `${id}: ${item.prompt}`);
      assert.ok(!seen.has(plain(item.prompt)), `${id}: repeated «${item.prompt}»`);
      assert.match(hintFor(item, 1, "FALLBACK"), /^Pista: /, `${id}: «${item.why}» gives the answer away and cannot be a hint`);
    }

    assert.equal(complete.length, 1, `${id} complete`); assert.equal(complete[0].kind, "rewrite", `${id} complete`);
    assert.ok(complete[0].items.length >= 6, `${id}: ${complete[0].items.length} items to complete`);
    for (const item of complete[0].items) {
      assert.ok(item.prompt.includes("___") && item.instruction && item.accept.length, `${id}: ${item.prompt}`);
      for (const a of item.accept) assert.ok(plain(a).split(" ").length >= plain(item.prompt.replace(/\(.*?\)/g, "").replace(/___/g, "")).split(" ").filter(Boolean).length, `${id}: «${a}» is shorter than «${item.prompt}»`);
      assert.ok(!seen.has(plain(item.accept[0])), `${id}: repeated «${item.accept[0]}»`);
    }

    assert.equal(challenge.length, 1, `${id} challenge`); assert.equal(challenge[0].kind, "fix", `${id} challenge`);
    const fix = challenge[0].items;
    assert.ok(fix.length >= 6, `${id}: ${fix.length} challenge items`);
    assert.ok(fix.some((i) => i.ok) && fix.filter((i) => !i.ok).length >= 3, `${id}: the challenge needs right and wrong sentences`);
    for (const item of fix) {
      assert.ok(!seen.has(plain(item.sentence)), `${id}: repeated «${item.sentence}»`);
      if (item.ok) { assert.ok(!item.options, `${id}: ${item.sentence}`); continue; }
      assert.ok(item.options?.length >= 3 && item.answer >= 0 && item.answer < item.options.length, `${id}: ${item.sentence}`);
      assert.notEqual(plain(item.options[item.answer]), plain(item.sentence.replace(/\s*\(.*?\)\s*$/, "")), `${id}: the correction is the same sentence`);
      assert.match(hintFor({ options: item.options, answer: item.answer, why: item.why }, 1, "FALLBACK"), /^Pista: /, `${id}: «${item.why}» gives the correction away`);
    }
  }
});
