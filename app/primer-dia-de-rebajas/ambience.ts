// Primer día de rebajas · ambient sound made live with WebAudio, so no audio
// files are downloaded for it: the murmur of shoppers under the dome (thin
// before ten, a crowd after), footsteps on the marble, hangers on the rails,
// the beeps of the tills and the self-checkouts, cups at the Café Mirador,
// boxes and trolleys in the stockroom, the hum of the televisions, the wind
// and the traffic of the street and the roof. Each sector kind has its own
// mix; the mix glides when you walk into another sector. While a listening
// plays the whole bed ducks so the voices stay clear.

type Mix = { wind: number; murmur: number; hum: number; traffic: number; steps: number; cups: number; tools: number; creak: number };
const SILENT: Mix = { wind: 0, murmur: 0, hum: 0, traffic: 0, steps: 0, cups: 0, tools: 0, creak: 0 };
const m = (part: Partial<Mix>): Mix => ({ ...SILENT, ...part });

// wind, murmur, hum and traffic are gains (0–1); the rest are events per minute.
export const MIXES: Record<string, Mix> = {
  street: m({ wind: 0.35, traffic: 0.45, murmur: 0.4, steps: 6 }),
  hall: m({ murmur: 0.6, steps: 30, creak: 2, hum: 0.15 }),
  atrium: m({ murmur: 0.75, steps: 32, creak: 2, hum: 0.15 }),
  shop: m({ murmur: 0.6, steps: 24, creak: 8, hum: 0.15 }),
  desk: m({ murmur: 0.55, steps: 16, cups: 4, hum: 0.25 }),
  tech: m({ murmur: 0.45, steps: 14, hum: 0.55 }),
  toys: m({ murmur: 0.65, steps: 20, creak: 6, tools: 4 }),
  stock: m({ murmur: 0.06, tools: 18, hum: 0.45, steps: 4 }),
  canteen: m({ murmur: 0.3, cups: 20, steps: 4, hum: 0.3 }),
  cafe: m({ wind: 0.15, murmur: 0.5, cups: 28, steps: 6, traffic: 0.1 }),
  roof: m({ wind: 0.7, traffic: 0.2, murmur: 0.04 }),
};

export type Ambience = {
  start: () => void;
  setKind: (kind: string | null) => void;
  /** phase: 0 half past nine, 1 half past one, 2 the change of shift at two; crowd 0–1 is how full the store is. */
  setSky: (phase: number, crowd?: number) => void;
  /** 1 = full ambience; lower while a card is open or a voice plays. */
  duck: (level: number) => void;
  setMuted: (muted: boolean) => void;
  /** Music/ambience volume chosen by the teacher, 0–1. */
  setVolume: (volume: number) => void;
  /** The three notes of the store's public address before an announcement. */
  chime: () => void;
  dispose: () => void;
};

export function createAmbience(): Ambience {
  let ctx: AudioContext | null = null;
  let master: GainNode, ducker: GainNode;
  let layers: Record<'wind' | 'murmur' | 'hum' | 'traffic', GainNode>;
  let noise: AudioBuffer, white: AudioBuffer;
  let mix: Mix = MIXES.street;
  let muted = false, volume = 1, timer = 0, sky = 0, crowd = 1;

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
  function tone(freq: number, type: OscillatorType, gain: number, attack: number, decay: number, out: AudioNode, at = 0) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    o.connect(g).connect(out); o.start(t); o.stop(t + attack + decay + 0.05);
  }
  function burst(duration: number, freq: number, q: number, gain: number, out: AudioNode, buffer?: AudioBuffer, at = 0) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const src = ctx.createBufferSource(); src.buffer = buffer ?? white;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.08, duration / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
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
    layers = { wind: gain(), murmur: gain(), hum: gain(), traffic: gain() };
    // The November wind: low noise through a slowly sweeping filter.
    const windF = c.createBiquadFilter(); windF.type = 'lowpass'; windF.frequency.value = 420;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.05; const lfoG = c.createGain(); lfoG.gain.value = 220; lfo.connect(lfoG).connect(windF.frequency); lfo.start();
    loop(c, noise, windF, layers.wind);
    // Thousands of voices under stone vaults: two bands of noise, one with a slow swell.
    const mur = c.createBiquadFilter(); mur.type = 'bandpass'; mur.frequency.value = 480; mur.Q.value = 0.7;
    const swell = c.createOscillator(); swell.frequency.value = 0.11; const swellG = c.createGain(); swellG.gain.value = 90; swell.connect(swellG).connect(mur.frequency); swell.start();
    loop(c, noise, mur, layers.murmur);
    const mur2 = c.createBiquadFilter(); mur2.type = 'bandpass'; mur2.frequency.value = 900; mur2.Q.value = 1.2;
    loop(c, white, mur2, layers.murmur);
    // The ventilation of the palace: a low steady hum.
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 60;
    const hf = c.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 120; o.connect(hf).connect(layers.hum); o.start();
    // The square outside: tyres on wet cobbles.
    const tf = c.createBiquadFilter(); tf.type = 'lowpass'; tf.frequency.value = 700;
    const tl = c.createOscillator(); tl.frequency.value = 0.09; const tlG = c.createGain(); tlG.gain.value = 300; tl.connect(tlG).connect(tf.frequency); tl.start();
    loop(c, white, tf, layers.traffic);
    apply();
    timer = window.setInterval(tick, 250);
  }
  function apply() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const closing = sky >= 2 ? 0.15 : 1;
    layers.wind.gain.setTargetAtTime(mix.wind * 0.35, t, 1.2);
    layers.murmur.gain.setTargetAtTime(mix.murmur * 0.22 * Math.max(0.2, crowd) * closing, t, 1.5);
    layers.hum.gain.setTargetAtTime(0.004 + mix.hum * 0.05, t, 1.2);
    layers.traffic.gain.setTargetAtTime(mix.traffic * 0.06 * (0.6 + Math.min(1, sky) * 0.4), t, 1.2);
  }
  function tick() {
    if (!ctx || muted) return;
    const busy = Math.max(0.25, crowd);
    const per = (n: number) => Math.random() < n / 240; // events per minute at 4 ticks a second
    // A heel on marble, with a short echo.
    if (per(mix.steps * busy)) { burst(0.05, 1500 + Math.random() * 600, 3, 0.05, ducker); burst(0.05, 1500, 3, 0.015, ducker, undefined, 0.18); }
    // A spoon on a saucer.
    if (per(mix.cups * busy)) tone(2200 + Math.random() * 1400, 'triangle', 0.03, 0.002, 0.35, ducker);
    // A spatula, a scalpel, a jar set down in the workshop.
    if (per(mix.tools)) { if (Math.random() < 0.5) tone(700 + Math.random() * 500, 'triangle', 0.025, 0.002, 0.2, ducker); else burst(0.25, 3000, 2, 0.02, ducker); }
    // An old floorboard.
    if (per(mix.creak)) tone(160 + Math.random() * 80, 'sawtooth', 0.01, 0.18, 0.45, ducker);
  }
  function chime() {
    if (!ctx || muted) return;
    tone(784, 'sine', 0.09, 0.01, 0.6, ducker); tone(988, 'sine', 0.09, 0.01, 0.6, ducker, 0.32); tone(1175, 'sine', 0.09, 0.01, 0.9, ducker, 0.64);
  }
  return {
    start,
    setKind: (kind) => { mix = (kind && MIXES[kind]) || MIXES.street; apply(); },
    setSky: (phase, level) => { sky = Math.max(0, Math.min(2, phase)); crowd = Math.max(0, Math.min(1, level ?? 1)); apply(); },
    duck: (level) => { if (ctx) ducker.gain.setTargetAtTime(level, ctx.currentTime, 0.3); },
    setMuted: (value) => { muted = value; if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.5 * volume, ctx.currentTime, 0.2); },
    setVolume: (value) => { volume = Math.max(0, Math.min(1, value)); if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.5 * volume, ctx.currentTime, 0.2); },
    chime,
    dispose: () => { window.clearInterval(timer); void ctx?.close(); ctx = null; },
  };
}
