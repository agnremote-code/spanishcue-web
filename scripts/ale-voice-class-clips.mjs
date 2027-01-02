// Lists the class clips that Ale's cloned voice can replace, lowest level first, for
// scripts/generate-ale-voice-classes.py. Prints JSON: { nivelacion, grammarLive, grammarClassroom, escucha3d, autoestudio }.
// Every voice, women and country accents included (Ale, 2026-12-02: «todo mi voz en TODOS lados»).
import { readFileSync, readdirSync } from "node:fs";
import { build } from "esbuild";

const load = async (contents) => {
  const built = await build({ stdin: { contents, resolveDir: process.cwd(), loader: "ts" }, bundle: true, format: "esm", platform: "node", write: false, logLevel: "error" });
  return import("data:text/javascript;base64," + Buffer.from(built.outputFiles[0].text).toString("base64"));
};

const { clips: nivelacionClips } = await import(new URL("../app/clase-de-nivelacion/content.mjs", import.meta.url));
const nivelacion = nivelacionClips().map((clip) => ({ id: clip.id, text: clip.text, level: "a0" }));

const levels = { 239: "a0" };
const lessonsDir = new URL("../app/grammar-classroom/live/lessons/", import.meta.url);
for (const file of readdirSync(lessonsDir)) {
  const source = readFileSync(new URL(file, lessonsDir), "utf8");
  const id = source.match(/\bid: (\d+)/)?.[1];
  const level = source.match(/\blevel: '([ABC][12])'/)?.[1];
  if (id && level) levels[id] = level.toLowerCase();
}
const grammarLive = JSON.parse(readFileSync(new URL("../app/grammar-classroom/live/audio/clips.json", import.meta.url), "utf8")).clips
  .filter((clip) => levels[clip.id])
  .map((clip) => ({ id: clip.id, text: clip.text, level: levels[clip.id] }));

// Main listening of each grammar class (/audio/grammar-classroom, plus the public sample 40 in /audio/grammar-free), with word timings.
const contexts = { ...JSON.parse(readFileSync(new URL("../app/grammar-classroom/content/legacy-contexts.json", import.meta.url), "utf8")), ...JSON.parse(readFileSync(new URL("../app/grammar-classroom/content/new-lessons.json", import.meta.url), "utf8")) };
const grammarClassroom = Object.entries(contexts).map(([id, lesson]) => ({ id: Number(id), text: lesson.listening.transcript, level: levels[id] ?? "b1" }));

// 3D listenings (app/escucha-3d): the México and USA worlds (PRO; Material ELE prints 12 of their clips) first, then the season worlds.
// `free` only orders the recording queue (scripts/generate-ale-voice-classes.py); it grants no access.
// Every speaker in Ale's voice; lines are recorded one by one and joined with the usual pauses.
const GAMES_3D = (process.env.VOICE_3D_GAMES ?? "usa,mexico,navidad,nochevieja").split(",").filter(Boolean);
const escucha3d = [];
for (const game of GAMES_3D) {
  const dir = new URL(`../app/escucha-3d/content/${game}/`, import.meta.url);
  let files = [];
  try { files = readdirSync(dir).filter((f) => /^[abc][012]\.json$/.test(f)); } catch { continue; }
  for (const file of files.sort()) {
    const data = JSON.parse(readFileSync(new URL(file, dir), "utf8"));
    // VOICE_3D_MAX_LEVEL (e.g. b1): season worlds above it wait for a later cycle.
    const max = process.env.VOICE_3D_MAX_LEVEL;
    if (max && ["a0", "a1", "a2", "b1", "b2", "c1", "c2"].indexOf(data.level.toLowerCase()) > ["a0", "a1", "a2", "b1", "b2", "c1", "c2"].indexOf(max)) continue;
    for (const item of data.items ?? []) {
      escucha3d.push({ key: `${data.game}/${data.level.toLowerCase()}-${item.id}`, game: data.game, level: data.level.toLowerCase(), free: ["usa", "mexico"].includes(data.game), lines: item.lines.map((line) => ({ s: line.s, text: line.text })) });
    }
  }
}

const course = await load(`export { modulesByLevel } from './app/autoestudio/curriculum/course'; export { moduleClips } from './app/autoestudio/curriculum/audio-clips';`);
const seen = new Set();
const autoestudio = [];
for (const [level, modules] of Object.entries(course.modulesByLevel)) {
  for (const mod of modules) {
    for (const clip of course.moduleClips(mod)) {
      if (seen.has(clip.key)) continue;
      seen.add(clip.key);
      // No voice tag = the course's own voice (examples, vocabulary, instructions): the teacher.
      const role = !clip.voice ? "teacher" : "character";
      autoestudio.push({ key: clip.key, text: clip.text, voice: clip.voice ?? "es-MX-f", level, role });
    }
  }
}
process.stdout.write(JSON.stringify({ nivelacion, grammarLive, grammarClassroom, escucha3d, autoestudio }));
