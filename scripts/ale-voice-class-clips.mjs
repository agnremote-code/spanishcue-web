// Lists the class clips that Ale's cloned voice can replace, lowest level first, for
// scripts/generate-ale-voice-classes.py. Prints JSON: { nivelacion, grammarLive, autoestudio }.
// Only the teacher's voice and male characters: women and the deliberate country accents
// (nivelación's «voces del mundo», autoestudio's regional speakers) keep their voices.
import { readFileSync, readdirSync } from "node:fs";
import { build } from "esbuild";

const load = async (contents) => {
  const built = await build({ stdin: { contents, resolveDir: process.cwd(), loader: "ts" }, bundle: true, format: "esm", platform: "node", write: false, logLevel: "error" });
  return import("data:text/javascript;base64," + Buffer.from(built.outputFiles[0].text).toString("base64"));
};

const { clips: nivelacionClips } = await import(new URL("../app/clase-de-nivelacion/content.mjs", import.meta.url));
const nivelacion = nivelacionClips().filter((clip) => clip.voice === "es-MX-JorgeNeural").map((clip) => ({ id: clip.id, text: clip.text, level: "a0" }));

const levels = { 239: "a0" };
const lessonsDir = new URL("../app/grammar-classroom/live/lessons/", import.meta.url);
for (const file of readdirSync(lessonsDir)) {
  const source = readFileSync(new URL(file, lessonsDir), "utf8");
  const id = source.match(/\bid: (\d+)/)?.[1];
  const level = source.match(/\blevel: '([ABC][12])'/)?.[1];
  if (id && level) levels[id] = level.toLowerCase();
}
const MALE = new Set(["es-MX-JorgeNeural", "es-AR-TomasNeural"]);
const grammarLive = JSON.parse(readFileSync(new URL("../app/grammar-classroom/live/audio/clips.json", import.meta.url), "utf8")).clips
  .filter((clip) => MALE.has(clip.voice) && levels[clip.id])
  .map((clip) => ({ id: clip.id, text: clip.text, level: levels[clip.id] }));

const course = await load(`export { modulesByLevel } from './app/autoestudio/curriculum/course'; export { moduleClips } from './app/autoestudio/curriculum/audio-clips';`);
const seen = new Set();
const autoestudio = [];
for (const [level, modules] of Object.entries(course.modulesByLevel)) {
  for (const mod of modules) {
    for (const clip of course.moduleClips(mod)) {
      if (seen.has(clip.key)) continue;
      seen.add(clip.key);
      // No voice tag = the course's own voice (examples, vocabulary, instructions): the teacher.
      const role = !clip.voice ? "teacher" : clip.voice.endsWith("-m") ? "man" : null;
      if (role) autoestudio.push({ key: clip.key, text: clip.text, voice: clip.voice ?? "es-MX-f", level, role });
    }
  }
}
process.stdout.write(JSON.stringify({ nivelacion, grammarLive, autoestudio }));
