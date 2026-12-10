// Native recorded voices for «Learn with Chunks» (same pipeline as «Habla ya»: es-MX Dalia / Jorge
// neural voices packed into MP3 sprites by scripts/generate-habla-ya-audio.py; the manifest is keyed
// by a hash of the spoken text, so the class text never travels in plain). Lines without a clip fall
// back to the best Spanish voice of the device, never a novelty or English one.
export const cleanSpoken = (text: string) => text.replace(/\[\[|\]\]/g, '').replace(/\([^)]*\)/g, '').replace(/[«»—]/g, '').replace(/_+/g, '').replace(/\s+/g, ' ').trim();
function fnv1a(text: string) {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(text)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
type Clip = [string, number, number];
let clips: Record<string, Clip> | null = null;
let clipsFor = '';
export function loadClips(slug: string) {
  if (clipsFor === slug || typeof window === 'undefined') return;
  clipsFor = slug;
  clips = null;
  fetch(`/datos/habla-ya-voz/${slug}.json`)
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => { if (clipsFor === slug) clips = (data as { clips?: Record<string, Clip> } | null)?.clips ?? null; })
    .catch(() => { /* the device voice stays as the fallback */ });
}
const BAD_VOICE = /(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|compact|espeak)/i;
const GOOD_VOICE = /(natural|online|neural|premium|enhanced|mejorada|google|paulina|m[oó]nica|dalia|jorge|elena|tom[aá]s|salom[eé]|helena|sabina|laura|pablo|ximena|elvira|[aá]lvaro)/i;
function bestSpanishVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices().filter((v) => /^es([-_]|$)/i.test(v.lang) && !BAD_VOICE.test(v.name));
  const score = (v: SpeechSynthesisVoice) => (GOOD_VOICE.test(v.name) ? 0 : 2) + (/^es[-_](MX|419|US|AR|CO)/i.test(v.lang) ? 0 : 1);
  return voices.sort((a, b) => score(a) - score(b))[0] ?? null;
}
let player: HTMLAudioElement | null = null;
let queueId = 0;
export function stopAll() {
  queueId++;
  player?.pause();
  player = null;
  try { window.speechSynthesis?.cancel(); } catch { /* no engine */ }
}
function speakDevice(clean: string): Promise<void> {
  return new Promise((resolve) => {
    try {
      const synth = window.speechSynthesis;
      if (!synth || !clean) { resolve(); return; }
      const u = new SpeechSynthesisUtterance(clean);
      const voice = bestSpanishVoice();
      if (voice) u.voice = voice;
      u.lang = voice?.lang ?? 'es-MX';
      u.rate = 0.9;
      u.onend = () => resolve();
      u.onerror = () => resolve();
      synth.speak(u);
    } catch { resolve(); }
  });
}
function playOne(text: string, id: number): Promise<void> {
  return new Promise((resolve) => {
    if (id !== queueId) { resolve(); return; }
    const clean = cleanSpoken(text);
    const clip = clips?.[fnv1a(clean)];
    if (clip && typeof Audio !== 'undefined') {
      const [file, start, end] = clip;
      const a = new Audio(`/audio/habla-ya/${file}#t=${start},${end}`);
      player = a;
      let done = false;
      const finish = () => { if (done) return; done = true; a.pause(); resolve(); };
      a.addEventListener('pause', finish);
      a.addEventListener('ended', finish);
      a.addEventListener('timeupdate', () => { if (a.currentTime >= end) finish(); });
      a.play().catch(() => { done = true; speakDevice(clean).then(resolve); });
      return;
    }
    speakDevice(clean).then(resolve);
  });
}
/** Plays one line; resolves when it ends. */
export function speak(text: string) {
  stopAll();
  return playOne(text, queueId);
}
/** Several lines in a row (a whole dialogue). `onLine` marks the line being spoken. */
export async function speakAll(texts: string[], onLine?: (k: number) => void) {
  stopAll();
  const id = queueId;
  for (let k = 0; k < texts.length; k++) {
    if (id !== queueId) return;
    onLine?.(k);
    await playOne(texts[k], id);
    await new Promise((r) => window.setTimeout(r, 300));
  }
  if (id === queueId) onLine?.(-1);
}
export function chime(ok: boolean) {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    (ok ? [660, 990] : [300]).forEach((f, i) => {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
      const at = ctx.currentTime + i * 0.12;
      g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.14, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.35);
      o.start(at); o.stop(at + 0.4);
    });
    window.setTimeout(() => ctx.close(), 900);
  } catch { /* silent */ }
}
