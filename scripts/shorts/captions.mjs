// Captions and transcript for a Short: exactly what the native voices say, in Spanish.
// build.mjs writes <id>.srt from its own timeline; `node scripts/shorts/captions.mjs --series X --dir D`
// rebuilds the .srt files and meta.json transcripts of Shorts already rendered (timings read from the
// audio with ffmpeg silencedetect, matched in order to the spoken lines).
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

/** Spoken lines in order, one per scene (same order as build.mjs scenes()). */
export function spokenLines(s) {
  return [s.hook.say, ...s.teach.map((t) => t.ex.full), s.quiz.say, s.quiz.full, s.cta.say];
}

/** Line shown in captions: the quiz question also carries the gapped sentence on screen. */
function captionText(s, i, lines) {
  return i === lines.length - 3 ? `${s.quiz.gap}\n${lines[i]}` : lines[i];
}

const stamp = (t) => {
  const ms = Math.max(0, Math.round(t * 1000));
  const h = String(Math.floor(ms / 3600000)).padStart(2, "0");
  const m = String(Math.floor(ms / 60000) % 60).padStart(2, "0");
  const sec = String(Math.floor(ms / 1000) % 60).padStart(2, "0");
  return `${h}:${m}:${sec},${String(ms % 1000).padStart(3, "0")}`;
};

/** cues: [{start, end}] in the order of spokenLines(s). */
export function toSrt(s, cues) {
  const lines = spokenLines(s);
  return cues.map((c, i) => `${i + 1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${captionText(s, i, lines)}\n`).join("\n");
}

/** Plain transcript for the description. */
export function transcript(s) {
  return `Transcript (Spanish):\n${spokenLines(s).join("\n")}`;
}

/** Description with the transcript added once, before the links. */
export function withTranscript(description, s) {
  if (description.includes("Transcript (Spanish):")) return description;
  const at = description.indexOf("Free practice quiz:");
  const t = transcript(s);
  return at < 0 ? `${description}\n\n${t}` : `${description.slice(0, at)}${t}\n\n${description.slice(at)}`;
}

export function cuesFromAudio(file, count) {
  const r = execFileSync("bash", ["-c", `ffmpeg -hide_banner -i "$1" -af silencedetect=noise=-38dB:d=0.12 -f null - 2>&1`, "_", file]).toString();
  const total = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString().trim());
  const silences = [];
  let open = null;
  for (const m of r.matchAll(/silence_(start|end): ([\d.]+)/g)) {
    if (m[1] === "start") open = Number(m[2]);
    else { silences.push([open ?? 0, Number(m[2])]); open = null; }
  }
  if (open !== null) silences.push([open, total]);
  const speech = [];
  let cursor = 0;
  for (const [a, b] of silences) { if (a - cursor > 0.05) speech.push({ start: cursor, end: a }); cursor = b; }
  if (total - cursor > 0.05) speech.push({ start: cursor, end: total });
  // Pauses inside one line are short; between lines build.mjs leaves at least 0.5 s.
  for (let gap = 0.3; speech.length > count && gap < 1.2; gap += 0.05) {
    for (let i = speech.length - 1; i > 0 && speech.length > count; i--) {
      if (speech[i].start - speech[i - 1].end < gap) { speech[i - 1].end = speech[i].end; speech.splice(i, 1); }
    }
  }
  if (speech.length !== count) return null;
  return speech.map((c, i) => ({ start: Math.max(0, c.start - 0.05), end: i + 1 < speech.length ? Math.min(c.end + 1.5, speech[i + 1].start - 0.05) : total }));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = Object.fromEntries(process.argv.slice(2).join(" ").split("--").filter(Boolean).map((p) => p.trim().split(/\s+/)));
  const { serEstarShorts } = await import("./ser-estar.mjs");
  const { porParaShorts } = await import("./por-para.mjs");
  const { indefinidoShorts } = await import("./indefinido.mjs");
  const { subjuntivoShorts, subjuntivo2Shorts } = await import("./subjuntivo.mjs");
  const { dudasShorts } = await import("./dudas.mjs");
  const { gustarShorts } = await import("./gustar.mjs");
  const { imperativoShorts } = await import("./imperativo.mjs");
  const { pronombresShorts } = await import("./pronombres.mjs");
  const SERIES = { "ser-estar": serEstarShorts, "por-para": porParaShorts, pasado: indefinidoShorts, subjuntivo: subjuntivoShorts, subjuntivo2: subjuntivo2Shorts, dudas: dudasShorts, gustar: gustarShorts, imperativo: imperativoShorts, pronombres: pronombresShorts };
  const all = await SERIES[args.series](args.repo || ".");
  const metaFile = args.meta || join(args.dir, "meta.json");
  const meta = JSON.parse(readFileSync(metaFile, "utf8"));
  const failed = [];
  for (const s of all) {
    const mp4 = join(args.dir, `${s.id}.mp4`);
    if (!existsSync(mp4) || !meta[s.id]) continue;
    const cues = cuesFromAudio(mp4, spokenLines(s).length);
    if (!cues) { failed.push(s.id); continue; }
    writeFileSync(join(args.dir, `${s.id}.srt`), toSrt(s, cues));
    meta[s.id].description = withTranscript(meta[s.id].description, s);
    meta[s.id].captions = `${s.id}.srt`;
  }
  writeFileSync(metaFile, JSON.stringify(meta, null, 2));
  console.log(JSON.stringify({ series: args.series, failed }));
}
