// Gimnasio La Estación · ambient sound made live with WebAudio, so no audio
// files are downloaded for it: the murmur of a busy gym under a glass roof
// (busier as the day goes on), the hum of the ventilation, the whirr of the
// treadmills, plates clanking, gloves on heavy bags, a blender in the canteen,
// water in the changing rooms, a steady gym groove (louder in the cycling
// room, soft in the yoga studio), the three-note chime of the old station PA,
// the clatter of the split-flap board and the trainer's whistle. Each sector
// kind has its own mix; the mix glides when you walk into another sector.
// While a listening plays the whole bed ducks.

type Mix = { murmur: number; hum: number; whirr: number; water: number; music: number; clank: number; thud: number; blender: number; steps: number };
const SILENT: Mix = { murmur: 0, hum: 0, whirr: 0, water: 0, music: 0, clank: 0, thud: 0, blender: 0, steps: 0 };
const m = (part: Partial<Mix>): Mix => ({ ...SILENT, ...part });

// murmur, hum, whirr, water and music are gains (0–1); the rest are events per minute.
export const MIXES: Record<string, Mix> = {
  hall: m({ murmur: 0.5, hum: 0.3, whirr: 0.1, music: 0.35, clank: 6, steps: 4 }),
  weights: m({ murmur: 0.45, hum: 0.25, music: 0.4, clank: 22 }),
  cardio: m({ murmur: 0.35, hum: 0.3, whirr: 0.6, music: 0.35, steps: 10 }),
  track: m({ murmur: 0.3, hum: 0.25, music: 0.25, steps: 30 }),
  ring: m({ murmur: 0.3, hum: 0.2, music: 0.3, thud: 40, clank: 2 }),
  cafe: m({ murmur: 0.55, hum: 0.2, music: 0.2, blender: 3, clank: 4 }),
  lockers: m({ murmur: 0.2, hum: 0.35, water: 0.45, clank: 5 }),
  studio: m({ murmur: 0.08, hum: 0.15, music: 0.08 }),
  cycle: m({ murmur: 0.2, hum: 0.2, whirr: 0.35, music: 0.15 }),
  office: m({ murmur: 0.12, hum: 0.12, music: 0.05 }),
  balcony: m({ murmur: 0.55, hum: 0.25, music: 0.25, clank: 8 }),
};

export type Ambience = {
  start: () => void;
  setKind: (kind: string | null) => void;
  /** 0 at seven, 1 at dusk (the hall is packed), 2 the evening class. */
  setPhase: (phase: number) => void;
  duck: (level: number) => void;
  setMuted: (muted: boolean) => void;
  setVolume: (volume: number) => void;
  /** The three notes of the old station PA before Nerea speaks. */
  chime: () => void;
  /** The split-flap board: a row of flaps clattering into place. */
  flap: () => void;
  /** The trainer's whistle. */
  whistle: () => void;
  dispose: () => void;
};

export function createAmbience(): Ambience {
  let ctx: AudioContext | null = null;
  let master: GainNode, ducker: GainNode;
  let layers: Record<'murmur' | 'hum' | 'whirr' | 'water' | 'music', GainNode>;
  let noise: AudioBuffer, white: AudioBuffer;
  let mix: Mix = MIXES.hall;
  let muted = false, volume = 1, timer = 0, phase = 0, step = 0;

  function brownBuffer(c: AudioContext) {
    const buffer = c.createBuffer(1, c.sampleRate * 4, c.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; data[i] = last * 3.5; }
    return buffer;
  }
  function whiteBuffer(c: AudioContext) {
    const buffer = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }
  function loop(c: AudioContext, buffer: AudioBuffer, filter: AudioNode, out: AudioNode) {
    const src = c.createBufferSource(); src.buffer = buffer; src.loop = true;
    src.connect(filter).connect(out); src.start(0, Math.random() * 2);
  }
  function tone(freq: number, type: OscillatorType, gain: number, attack: number, decay: number, out: AudioNode, at = 0, slide = 0) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + attack + decay);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    o.connect(g).connect(out); o.start(t); o.stop(t + attack + decay + 0.05);
  }
  function burst(duration: number, freq: number, q: number, gain: number, out: AudioNode, buffer?: AudioBuffer, at = 0) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const src = ctx.createBufferSource(); src.buffer = buffer ?? white;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.03, duration / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    src.connect(f).connect(g).connect(out); src.start(t, Math.random() * 2); src.stop(t + duration + 0.05);
  }

  function start() {
    if (ctx) { void ctx.resume(); return; }
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const c = new AC();
    ctx = c;
    noise = brownBuffer(c);
    white = whiteBuffer(c);
    master = c.createGain(); master.gain.value = muted ? 0 : 0.5 * volume;
    ducker = c.createGain(); ducker.gain.value = 1;
    ducker.connect(master).connect(c.destination);
    const gain = () => { const g = c.createGain(); g.gain.value = 0; g.connect(ducker); return g; };
    layers = { murmur: gain(), hum: gain(), whirr: gain(), water: gain(), music: gain() };
    // A big hall: the murmur is wide and a little hollow.
    const mur = c.createBiquadFilter(); mur.type = 'bandpass'; mur.frequency.value = 520; mur.Q.value = 0.6;
    loop(c, noise, mur, layers.murmur);
    const hum = c.createBiquadFilter(); hum.type = 'lowpass'; hum.frequency.value = 160;
    loop(c, noise, hum, layers.hum);
    const whirr = c.createBiquadFilter(); whirr.type = 'bandpass'; whirr.frequency.value = 1400; whirr.Q.value = 2.5;
    const wob = c.createOscillator(); wob.frequency.value = 3.1; const wobG = c.createGain(); wobG.gain.value = 120; wob.connect(wobG).connect(whirr.frequency); wob.start();
    loop(c, white, whirr, layers.whirr);
    const water = c.createBiquadFilter(); water.type = 'highpass'; water.frequency.value = 2200;
    loop(c, white, water, layers.water);
    apply();
    timer = window.setInterval(tick, 150);
  }
  function apply() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const busy = Math.min(2, Math.max(0, phase));
    layers.murmur.gain.setTargetAtTime(mix.murmur * 0.2 * (0.6 + busy * 0.4), t, 1.2);
    layers.hum.gain.setTargetAtTime(mix.hum * 0.25, t, 1.2);
    layers.whirr.gain.setTargetAtTime(mix.whirr * 0.05, t, 1.0);
    layers.water.gain.setTargetAtTime(mix.water * 0.04, t, 1.0);
    layers.music.gain.setTargetAtTime(mix.music * 0.5, t, 1.0);
  }
  // A steady gym groove: kick on the beat, off-beat hat, a warm bass line and
  // a soft chord, 120 bpm, in sixteenth steps of 125 ms (the tick is 150 ms,
  // so it swings a little: it sounds far away, through the hall).
  const BASS = [98, 0, 98, 0, 0, 0, 116.5, 0, 87.3, 0, 87.3, 0, 0, 0, 130.8, 0];
  const CHORDS = [[392, 466, 587], [349, 440, 523], [311, 392, 466], [349, 440, 523]];
  function tick() {
    if (!ctx || muted) return;
    const per = (n: number) => Math.random() < n / 400; // events per minute at ~6.7 ticks a second
    const busy = 0.6 + Math.min(2, phase) * 0.3;
    if (per(mix.clank * busy)) { const f = 1800 + Math.random() * 1600; tone(f, 'triangle', 0.025, 0.002, 0.35, ducker); tone(f * 1.48, 'sine', 0.012, 0.002, 0.25, ducker); burst(0.12, 300, 1, 0.05, ducker, noise); }
    if (per(mix.thud * busy)) { burst(0.14, 140, 0.9, 0.16, ducker, noise); burst(0.03, 1600, 1.5, 0.03, ducker); }
    if (per(mix.blender)) { const at = 0; for (let k = 0; k < 6; k++) burst(0.5, 700 + k * 40, 3, 0.03, ducker, undefined, at + k * 0.45); }
    if (per(mix.steps * busy)) for (let k = 0; k < 6; k++) burst(0.05, 600, 1.2, 0.035, ducker, noise, k * 0.3);
    if (mix.music > 0) {
      const s = step % 16, bar = Math.floor(step / 16) % 4;
      if (s % 4 === 0) { tone(110, 'sine', 0.2, 0.004, 0.18, layers.music, 0, 0.4); }
      if (s % 4 === 2) burst(0.04, 8000, 2, 0.025, layers.music);
      if (BASS[s]) tone(BASS[s], 'triangle', 0.09, 0.01, 0.22, layers.music);
      if (s === 0 || s === 8) for (const f of CHORDS[bar]) tone(f, 'sine', 0.018, 0.04, 0.5, layers.music);
    }
    step++;
  }
  function chime() {
    if (!ctx || muted) return;
    tone(523.25, 'sine', 0.12, 0.01, 0.9, ducker); tone(659.25, 'sine', 0.12, 0.01, 0.9, ducker, 0.4); tone(783.99, 'sine', 0.12, 0.01, 1.3, ducker, 0.8);
  }
  function flap() {
    if (!ctx || muted) return;
    for (let k = 0; k < 26; k++) burst(0.025, 2500 + Math.random() * 1500, 4, 0.04 * (1 - k / 30), ducker, undefined, k * 0.055 + Math.random() * 0.02);
  }
  function whistle() {
    if (!ctx || muted) return;
    // A pea whistle: a high tone with a fast trill.
    const t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 2900;
    const trill = ctx.createOscillator(); trill.frequency.value = 38; const tg = ctx.createGain(); tg.gain.value = 180; trill.connect(tg).connect(o.frequency);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06, t + 0.02); g.gain.setValueAtTime(0.06, t + 0.32); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    o.connect(g).connect(ducker); o.start(t); trill.start(t); o.stop(t + 0.5); trill.stop(t + 0.5);
  }
  return {
    start,
    setKind: (kind) => { mix = (kind && MIXES[kind]) || MIXES.hall; apply(); },
    setPhase: (k) => { phase = k; apply(); },
    duck: (level) => { if (ctx) ducker.gain.setTargetAtTime(level, ctx.currentTime, 0.3); },
    setMuted: (value) => { muted = value; if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.5 * volume, ctx.currentTime, 0.2); },
    setVolume: (value) => { volume = Math.max(0, Math.min(1, value)); if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.5 * volume, ctx.currentTime, 0.2); },
    chime,
    flap,
    whistle,
    dispose: () => { window.clearInterval(timer); void ctx?.close(); ctx = null; },
  };
}
