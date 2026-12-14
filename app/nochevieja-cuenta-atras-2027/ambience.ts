// Nochevieja: la cuenta atrás a 2027 · ambient sound made live with WebAudio,
// so no audio files are downloaded for it: the cold wind, the murmur of the
// crowd in the Plaza del Reloj (louder as midnight comes), the hum of the
// city, petards far away, glasses at the party, a soft party groove on the
// roof, the twelve strokes of la Rosario and the booms of the fireworks.
// Each sector kind has its own mix; the mix glides when you walk into
// another sector. While a listening plays the whole bed ducks.

type Mix = { wind: number; murmur: number; hum: number; music: number; pops: number; glass: number; horn: number };
const SILENT: Mix = { wind: 0, murmur: 0, hum: 0, music: 0, pops: 0, glass: 0, horn: 0 };
const m = (part: Partial<Mix>): Mix => ({ ...SILENT, ...part });

// wind, murmur, hum and music are gains (0–1); the rest are events per minute.
export const MIXES: Record<string, Mix> = {
  square: m({ wind: 0.35, murmur: 0.55, hum: 0.25, pops: 5, horn: 1 }),
  street: m({ wind: 0.3, murmur: 0.2, hum: 0.35, pops: 4, horn: 3 }),
  party: m({ wind: 0.2, murmur: 0.45, hum: 0.1, music: 0.7, pops: 3, glass: 14 }),
  roof: m({ wind: 0.55, murmur: 0.25, hum: 0.2, music: 0.35, pops: 5, glass: 3 }),
  room: m({ wind: 0.08, murmur: 0.1, music: 0.15, pops: 2 }),
};

export type Ambience = {
  start: () => void;
  setKind: (kind: string | null) => void;
  /** 0 at nine, 1 just before midnight (the square roars), 2 the new year. */
  setPhase: (phase: number) => void;
  duck: (level: number) => void;
  setMuted: (muted: boolean) => void;
  setVolume: (volume: number) => void;
  /** The two notes before Radio Monteclaro or Maite's microphone speaks. */
  chime: () => void;
  /** One stroke of la Rosario, the bell of the tower. */
  bell: () => void;
  /** A firework bursting over the tower. */
  boom: (k?: number) => void;
  dispose: () => void;
};

export function createAmbience(): Ambience {
  let ctx: AudioContext | null = null;
  let master: GainNode, ducker: GainNode;
  let layers: Record<'wind' | 'murmur' | 'hum' | 'music', GainNode>;
  let noise: AudioBuffer, white: AudioBuffer;
  let mix: Mix = MIXES.square;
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
    layers = { wind: gain(), murmur: gain(), hum: gain(), music: gain() };
    const windF = c.createBiquadFilter(); windF.type = 'lowpass'; windF.frequency.value = 380;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.07; const lfoG = c.createGain(); lfoG.gain.value = 220; lfo.connect(lfoG).connect(windF.frequency); lfo.start();
    loop(c, noise, windF, layers.wind);
    const mur = c.createBiquadFilter(); mur.type = 'bandpass'; mur.frequency.value = 480; mur.Q.value = 0.7;
    loop(c, noise, mur, layers.murmur);
    const hum = c.createBiquadFilter(); hum.type = 'lowpass'; hum.frequency.value = 140;
    loop(c, noise, hum, layers.hum);
    apply();
    timer = window.setInterval(tick, 150);
  }
  function apply() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const crowd = Math.min(2, Math.max(0, phase));
    layers.wind.gain.setTargetAtTime(mix.wind * 0.35, t, 1.2);
    layers.murmur.gain.setTargetAtTime(mix.murmur * 0.22 * (0.6 + crowd * 0.5), t, 1.2);
    layers.hum.gain.setTargetAtTime(mix.hum * 0.25, t, 1.2);
    layers.music.gain.setTargetAtTime(mix.music * 0.5, t, 1.0);
  }
  // A soft party groove on the roof: bass and a chord on the off-beat, 100 bpm, in sixteenth steps of 150 ms.
  const BASS = [110, 0, 0, 0, 82.4, 0, 0, 0, 98, 0, 0, 0, 73.4, 0, 82.4, 0];
  const CHORDS = [[440, 554, 659], [330, 415, 494], [392, 494, 587], [294, 370, 440]];
  function tick() {
    if (!ctx || muted) return;
    const per = (n: number) => Math.random() < n / 400; // events per minute at ~6.7 ticks a second
    if (per(mix.pops)) { const k = Math.random(); burst(0.08, 900 + k * 800, 1.5, 0.08 + k * 0.08, ducker); burst(0.4, 200, 0.8, 0.05, ducker, noise, 0.05); }
    if (per(mix.glass)) tone(2600 + Math.random() * 900, 'sine', 0.025, 0.002, 0.6, ducker);
    if (per(mix.horn)) { const f = 330 + Math.random() * 60; tone(f, 'square', 0.012, 0.02, 0.35, ducker); }
    if (mix.music > 0) {
      const s = step % 16, bar = Math.floor(step / 16) % 4;
      if (BASS[s]) tone(BASS[s], 'triangle', 0.12, 0.01, 0.28, layers.music);
      if (s % 4 === 2) for (const f of CHORDS[bar]) tone(f, 'sine', 0.025, 0.01, 0.18, layers.music);
      if (s % 2 === 0) burst(0.03, 7000, 2, 0.03, layers.music);
    }
    step++;
  }
  function chime() {
    if (!ctx || muted) return;
    tone(659.25, 'sine', 0.12, 0.01, 0.9, ducker); tone(523.25, 'sine', 0.12, 0.01, 1.2, ducker, 0.45);
  }
  function bell() {
    if (!ctx || muted) return;
    // A big bronze bell: a low hum, the strike tone and inharmonic partials, long decay.
    const f = 196;
    tone(f * 0.5, 'sine', 0.22, 0.005, 4.5, ducker);
    tone(f, 'sine', 0.3, 0.003, 3.6, ducker);
    tone(f * 1.2, 'sine', 0.12, 0.003, 2.4, ducker);
    tone(f * 2.0, 'sine', 0.1, 0.003, 2.0, ducker);
    tone(f * 2.76, 'sine', 0.05, 0.002, 1.2, ducker);
    burst(0.05, 2400, 3, 0.1, ducker);
  }
  function boom(k = 1) {
    if (!ctx || muted) return;
    burst(1.6 + k, 80, 0.6, 0.25 + k * 0.25, ducker, noise, 0.25);
    burst(0.3, 1800, 1.2, 0.06 * k, ducker, undefined, 0.3);
    for (let i = 0; i < 6; i++) burst(0.05, 3000 + Math.random() * 3000, 4, 0.03, ducker, undefined, 0.6 + Math.random() * 0.8);
  }
  return {
    start,
    setKind: (kind) => { mix = (kind && MIXES[kind]) || MIXES.square; apply(); },
    setPhase: (k) => { phase = k; apply(); },
    duck: (level) => { if (ctx) ducker.gain.setTargetAtTime(level, ctx.currentTime, 0.3); },
    setMuted: (value) => { muted = value; if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.5 * volume, ctx.currentTime, 0.2); },
    setVolume: (value) => { volume = Math.max(0, Math.min(1, value)); if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.5 * volume, ctx.currentTime, 0.2); },
    chime,
    bell,
    boom,
    dispose: () => { window.clearInterval(timer); void ctx?.close(); ctx = null; },
  };
}
