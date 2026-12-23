import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { build } from "esbuild";

// Lo que pidió un suscriptor PRO (22/12/2026, EnglishCue) y Ale quiso también aquí: la respuesta correcta no
// siempre en el mismo lugar, una pista útil al equivocarse y un modo sin distracciones.
const require = createRequire(import.meta.url);
const live = "app/grammar-classroom/live";
await build({ entryPoints: [`${live}/order.ts`, `${live}/hints.ts`, `${live}/levels.ts`, `${live}/registry.ts`], bundle: true, platform: "node", format: "cjs", jsx: "automatic", external: ["react", "react-dom", "three"], loader: { ".css": "empty", ".webp": "empty", ".png": "empty", ".mp3": "empty", ".svg": "empty", ".jpg": "empty" }, outdir: "node_modules/.cache/feedback-peter", outbase: live, logLevel: "error" });
const load = (name) => require(`../node_modules/.cache/feedback-peter/${name}.js`);
const { optionOrders, tileOrder } = load("order");
const { givesAway, hintFor, normalize, sentenceHint } = load("hints");
const { getLiveLesson, liveLessonIds } = load("registry");
const lessons = liveLessonIds.map(getLiveLesson);
const blocks = lessons.flatMap((lesson) => lesson.stages.flatMap((stage) => stage.steps.flatMap((step) => step.blocks.map((block) => ({ lesson, block })))));
const lists = blocks.flatMap(({ lesson, block }) => {
  const choice = (items) => ({ lesson, items: items.map((i) => ({ text: i.prompt, options: i.options, answer: i.answer, why: i.why })) });
  if (block.kind === "choice") return [choice(block.items)];
  if (block.kind === "listen") return [choice([block.gist]), choice(block.details)];
  if (block.kind === "fix") return [{ lesson, items: block.items.map((i) => i.options && { text: i.sentence, options: i.options, answer: i.answer ?? 0, why: i.why }) }];
  if (block.kind === "chat-fill") return [{ lesson, items: block.lines.map((l) => l.options && { text: l.text, options: l.options, answer: l.answer ?? 0, why: l.why ?? "" }) }];
  return [];
});

test("la opción correcta se reparte entre las posiciones", () => {
  const places = [0, 0, 0];
  for (const { lesson, items } of lists) {
    const orders = optionOrders(items);
    assert.deepEqual(orders, optionOrders(items), "siempre el mismo orden");
    let run = 0, previous = -1;
    items.forEach((item, i) => {
      if (!item) return;
      assert.deepEqual([...orders[i]].sort(), item.options.map((_, k) => k), `${lesson.id}: cada opción una vez`);
      const place = orders[i].indexOf(item.answer);
      run = place === previous ? run + 1 : 1; previous = place;
      if (item.options.length === 3) places[place]++;
      assert.ok(run < 3 || item.options.length < 3, `${lesson.id}: ${item.text}: tres veces seguidas en el mismo lugar`);
    });
  }
  const total = places.reduce((a, b) => a + b);
  for (const count of places) assert.ok(count / total > 0.28 && count / total < 0.39, `equilibrado: ${places}`);
  assert.deepEqual(optionOrders([{ text: "x", options: ["sí", "no", "Las dos son correctas"], answer: 2 }])[0].at(-1), 2, "«Las dos…» va al final");
});

test("las fichas de palabras nunca llegan ya ordenadas", () => {
  for (const { lesson, block } of blocks) if (block.kind === "build") for (const item of block.items) {
    const solved = (said) => item.accept.some((a) => normalize(a) === normalize(said));
    const order = tileOrder(item.tiles, solved);
    if (new Set(item.tiles).size < item.tiles.length) continue;
    assert.ok(!solved(order.map((i) => item.tiles[i]).join(" ")) || item.tiles.length < 2, `${lesson.id}: ${item.accept[0]}`);
  }
});

test("el primer error da una pista sin la respuesta; el segundo, la explicación", () => {
  let targeted = 0, all = 0;
  for (const { items } of lists) for (const item of items) if (item) {
    all++;
    const hint = hintFor(item, 1, "fallback");
    if (hint !== "fallback") { targeted++; assert.ok(!givesAway(hint.replace(/^Pista: /, ""), item.options, item.answer), hint); }
    assert.ok(hintFor(item, 2, "fallback").includes(item.why));
  }
  assert.ok(targeted / all > 0.75, `${targeted} de ${all}`);
  assert.equal(hintFor({ options: ["estaba", "estuvo"], answer: 0, why: "Es una descripción: estaba." }, 1, "fallback"), "Pista: Es una descripción: ___.");
  assert.equal(hintFor({ options: ["estaba", "estuvo"], answer: 0, why: "estaba" }, 1, "fallback"), "fallback");
  assert.match(sentenceHint("Yo café tomo", ["Yo tomo café."]), /«Yo…»/);
  assert.match(sentenceHint("café yo tomo", ["Yo tomo café."]), /primera palabra/);
});

test("el modo sin distracciones oculta al personaje", () => {
  const classroom = readFileSync(`${live}/LiveClassroom.tsx`, "utf8");
  assert.match(classroom, /data-tool="focus"/);
  assert.match(classroom, /data-focus=\{focus\}/);
  assert.match(readFileSync(`${live}/live.css`, "utf8"), /data-focus="on"\] :is\(\.gl-rail,\.gl-coach,\.gl-side-mascot/);
});
