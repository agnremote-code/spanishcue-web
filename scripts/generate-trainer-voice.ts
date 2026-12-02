/**
 * Generates Ale's cloned voice (ElevenLabs) for the conjugation trainer as static MP3s in
 * public/audio/entrenador, plus public/datos/entrenador-voz.json. Runs in GitHub Actions
 * (.github/workflows/trainer-voice.yml) with the ELEVENLABS_API_KEY repository secret; needs ffmpeg.
 *
 * One MP3 per verb and tense (about 1,300 files instead of 7,800 static assets): each form is
 * recorded alone, then the forms are joined with short silences and the manifest stores where each
 * one starts and ends (text → [file, start, end]); the trainer plays it with a media fragment (#t=).
 *
 * Safe to re-run: groups already on disk are skipped, and the run reads the account's remaining
 * characters first and stops before spending more than VOICE_BUDGET_SHARE of them, in priority
 * order (app/practicar-conjugacion/voice-clips.ts). Audio generated during a paid plan keeps its
 * commercial licence after the plan is cancelled (ElevenLabs help centre).
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { voiceClipGroups, type VoiceClipGroup } from "../app/practicar-conjugacion/voice-clips";

const HERE = fileURLToPath(import.meta.url);
const ROOT = join(dirname(HERE), "..");
const OUT = join(ROOT, "public/audio/entrenador");
const MANIFEST = join(ROOT, "public/datos/entrenador-voz.json"); // /audio holds MP3s only
const API = "https://api.elevenlabs.io/v1";
const KEY = process.env.ELEVENLABS_API_KEY ?? "";
const VOICE_NAME = process.env.ELEVENLABS_VOICE_NAME || "Ale SpanishCue";
const MODEL = process.env.ELEVENLABS_MODEL || "eleven_multilingual_v2";
const LIMIT = Number(process.env.VOICE_LIMIT || 0); // 0 = everything that fits
const BUDGET_SHARE = Number(process.env.VOICE_BUDGET_SHARE || 0.95);
const CONCURRENCY = Number(process.env.VOICE_CONCURRENCY || 2);
/** VOICE_RECOVER_ONLY=1: only download what the history already has, spend nothing. */
const RECOVER_ONLY = process.env.VOICE_RECOVER_ONLY === "1";
/** Creator plan: 100,000 characters a month; 95,000 leaves room for retries. */
const MONTH_CAP = Number(process.env.VOICE_MONTH_CAP || 95000);

type Manifest = { voice: string; model: string; month?: string; characters?: number; groups: Record<string, string>; clips: Record<string, [string, number, number]> };
const MONTH = new Date().toISOString().slice(0, 7);
const RATE = 44100;
const GAP = 0.35; // seconds of silence before and after each form
const PAD = 0.08; // the played window starts and ends this far into the silence

export function groupFile(id: string) {
  return `${id.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.mp3`;
}

/** Decodes an MP3 to mono 16-bit PCM at RATE. */
export function decode(mp3: Buffer, dir: string): Buffer {
  const input = join(dir, "in.mp3");
  writeFileSync(input, mp3);
  return execFileSync("ffmpeg", ["-v", "error", "-i", input, "-ac", "1", "-ar", String(RATE), "-f", "s16le", "-"], { maxBuffer: 64 << 20 });
}

/** Joins the forms with silences, encodes one MP3 and returns each form's [start, end] in seconds. */
export function buildGroup(pcms: Buffer[], out: string, dir: string): [number, number][] {
  const gap = Buffer.alloc(Math.round(GAP * RATE) * 2);
  const parts: Buffer[] = [];
  const spans: [number, number][] = [];
  let samples = 0;
  for (const pcm of pcms) {
    parts.push(gap); samples += gap.length / 2;
    const start = samples / RATE;
    parts.push(pcm); samples += pcm.length / 2;
    spans.push([Math.max(0, +(start - PAD).toFixed(2)), +(samples / RATE + PAD).toFixed(2)]);
  }
  parts.push(gap);
  const raw = join(dir, "group.pcm");
  writeFileSync(raw, Buffer.concat(parts));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "s16le", "-ar", String(RATE), "-ac", "1", "-i", raw, "-codec:a", "libmp3lame", "-b:a", "64k", "-write_xing", "1", out]);
  return spans;
}

async function api(path: string, init: RequestInit = {}) {
  const response = await fetch(`${API}${path}`, { ...init, headers: { "xi-api-key": KEY, ...(init.headers ?? {}) } });
  if (!response.ok) throw Object.assign(new Error(`${path}: HTTP ${response.status} ${(await response.text()).slice(0, 300)}`), { status: response.status });
  return response;
}

async function findVoice(): Promise<string> {
  if (process.env.ELEVENLABS_VOICE_ID) return process.env.ELEVENLABS_VOICE_ID;
  const { voices } = (await (await api("/voices")).json()) as { voices: { voice_id: string; name: string; category: string }[] };
  const mine = voices.filter((voice) => voice.category === "cloned");
  const voice = mine.find((item) => item.name.trim().toLowerCase() === VOICE_NAME.toLowerCase()) ?? (mine.length === 1 ? mine[0] : undefined);
  if (!voice) throw new Error(`No cloned voice named «${VOICE_NAME}». Cloned voices: ${mine.map((item) => item.name).join(", ") || "none"}`);
  console.log(`Voice: ${voice.name}`);
  return voice.voice_id;
}

/** Audio already generated for this voice (ElevenLabs history): downloading it again costs no credits.
 *  Needs the key permission «History: Read»; without it the run says so and records normally. */
const history = new Map<string, string>();
async function loadHistory(voice: string) {
  let after = "";
  try {
    for (let page = 0; page < 100; page++) {
      const query = `/history?page_size=1000&voice_id=${voice}${after ? `&start_after_history_item_id=${after}` : ""}`;
      const data = (await (await api(query)).json()) as { history: { history_item_id: string; text: string }[]; has_more: boolean; last_history_item_id: string };
      for (const item of data.history) if (!history.has(item.text)) history.set(item.text, item.history_item_id);
      if (!data.has_more || !data.history.length) break;
      after = data.last_history_item_id;
    }
    console.log(`History: ${history.size} texts already generated can be downloaded for free.`);
  } catch (error) {
    console.log(`History not readable (${(error as Error).message.slice(0, 120)}): add «History: Read» to the key to recover earlier generations.`);
  }
}
let recovered = 0;

async function synthesize(voice: string, text: string): Promise<Buffer> {
  const saved = history.get(text);
  if (saved) {
    try {
      const audio = Buffer.from(await (await api(`/history/${saved}/audio`)).arrayBuffer());
      if (audio.length >= 1000) { recovered += 1; return audio; }
    } catch { /* fall through to a new generation */ }
  }
  if (RECOVER_ONLY) throw Object.assign(new Error(`not in history: ${text}`), { notInHistory: true });
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await api(`/text-to-speech/${voice}?output_format=mp3_44100_64`, {
        method: "POST",
        headers: { "content-type": "application/json", accept: "audio/mpeg" },
        body: JSON.stringify({ text, model_id: MODEL, voice_settings: { stability: 0.55, similarity_boost: 0.85, style: 0, use_speaker_boost: true } }),
      });
      const audio = Buffer.from(await response.arrayBuffer());
      if (audio.length < 1000) throw new Error(`Empty audio for «${text}»`);
      return audio;
    } catch (error) {
      const status = (error as { status?: number }).status;
      if (attempt >= 4 || (status && status < 500 && status !== 429)) throw error;
      await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
    }
  }
}

/** Characters this run may spend: from the account when the key may read it (permission user_read),
 *  else from MONTH_CAP minus everything already recorded this month (trainer manifest + class ledger). */
async function remainingBudget(manifest: Manifest): Promise<number> {
  try {
    const sub = (await (await api("/user/subscription")).json()) as { character_count: number; character_limit: number; tier: string };
    console.log(`Plan ${sub.tier}: ${sub.character_count}/${sub.character_limit} characters used.`);
    return Math.floor((sub.character_limit - sub.character_count) * BUDGET_SHARE);
  } catch (error) {
    if ((error as { status?: number }).status !== 401) throw error;
    const ledgerPath = join(ROOT, "docs/voz-ale/ledger.json");
    const ledger = existsSync(ledgerPath) ? JSON.parse(readFileSync(ledgerPath, "utf8")) : {};
    const classChars = ledger.month === MONTH ? Number(ledger.characters ?? 0) : 0;
    const trainerChars = manifest.month === MONTH ? manifest.characters ?? 0 : 0;
    const budget = Math.max(0, MONTH_CAP - trainerChars - classChars);
    console.log(`The key cannot read the plan; using the month cap ${MONTH_CAP} minus ${trainerChars + classChars} already recorded = ${budget}.`);
    return budget;
  }
}

async function main() {
  if (!KEY) throw new Error("ELEVENLABS_API_KEY is missing (repository secret).");
  mkdirSync(OUT, { recursive: true });
  const voice = await findVoice();
  await loadHistory(voice);
  const blank: Manifest = { voice, model: MODEL, groups: {}, clips: {} };
  const saved: Manifest | null = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : null;
  const manifest: Manifest = saved && saved.voice === voice && saved.groups ? { ...saved, model: MODEL } : blank;

  if (manifest.month !== MONTH) { manifest.month = MONTH; manifest.characters = 0; }
  let budget = await remainingBudget(manifest);

  const groups = voiceClipGroups();
  const todo: VoiceClipGroup[] = [];
  for (const group of groups) {
    if (manifest.groups[group.id] === groupFile(group.id) && existsSync(join(OUT, groupFile(group.id)))) continue;
    const cost = group.texts.reduce((sum, text) => sum + (history.has(text) ? 0 : text.length), 0); // history is free
    if (RECOVER_ONLY) { if (cost === 0) todo.push(group); continue; }
    if (cost > budget || (LIMIT && todo.length >= LIMIT)) break; // priority order: stop, never skip ahead
    budget -= cost;
    todo.push(group);
  }
  console.log(`${Object.keys(manifest.groups).length}/${groups.length} groups already recorded; generating ${todo.length} now.`);

  let done = 0;
  const save = () => writeFileSync(MANIFEST, `${JSON.stringify({
    voice: manifest.voice, model: manifest.model, month: manifest.month, characters: manifest.characters,
    groups: Object.fromEntries(Object.entries(manifest.groups).sort()),
    clips: Object.fromEntries(Object.entries(manifest.clips).sort()),
  })}\n`);
  const worker = async () => {
    const dir = mkdtempSync(join(tmpdir(), "voz-"));
    try {
      while (todo.length) {
        const group = todo.shift()!;
        const pcms: Buffer[] = [];
        for (const text of group.texts) pcms.push(decode(await synthesize(voice, text), dir));
        const file = groupFile(group.id);
        const spans = buildGroup(pcms, join(OUT, file), dir);
        group.texts.forEach((text, index) => { manifest.clips[text] = [file, ...spans[index]]; });
        manifest.groups[group.id] = file;
        manifest.characters = (manifest.characters ?? 0) + group.texts.reduce((sum, text) => sum + (history.has(text) ? 0 : text.length), 0);
        if (++done % 25 === 0) { save(); console.log(`${done} groups…`); }
      }
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  };
  try {
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  } finally {
    save();
    console.log(`Recovered ${recovered} forms from history at no cost. Generated ${done} groups. Manifest holds ${Object.keys(manifest.groups).length}/${groups.length} groups, ${Object.keys(manifest.clips).length} forms.`);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === HERE) main().catch((error) => { console.error(error instanceof Error ? error.message : error); process.exit(1); });
