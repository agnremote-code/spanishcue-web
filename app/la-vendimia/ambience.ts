// La vendimia · ambient sound made live with WebAudio, so no audio files are
// downloaded for it: the wind over the vine rows, leaves and the snip of
// secateurs, the creak and thud of the old press, pans in the field kitchen,
// voices and glasses at the long table, the tractor engine, the hush of the
// cellar, the bells of the sheep on the hill, the rumble of thunder for every
// flash and the rain when the storm breaks. Each sector kind has its own mix;
// the mix glides when you walk into another sector. While a listening plays
// the whole bed ducks so the voices stay clear.

type Mix = { wind: number; murmur: number; hum: number; leaves: number; snip: number; press: number; pans: number; glass: number; bell: number; drip: number };
const SILENT: Mix = { wind: 0, murmur: 0, hum: 0, leaves: 0, snip: 0, press: 0, pans: 0, glass: 0, bell: 0, drip: 0 };
const m = (part: Partial<Mix>): Mix => ({ ...SILENT, ...part });

// wind, murmur, hum and leaves are gains (0–1); the rest are events per minute.
export const MIXES: Record<string, Mix> = {
  wind: m({ wind: 0.6, leaves: 0.2, murmur: 0.04 }),
  vines: m({ wind: 0.4, leaves: 0.55, murmur: 0.12, snip: 40 }),
  yard: m({ wind: 0.3, leaves: 0.1, murmur: 0.3, press: 3 }),
  press: m({ wind: 0.15, murmur: 0.3, press: 18, drip: 20 }),
  kitchen: m({ wind: 0.15, murmur: 0.3, pans: 16 }),
  table: m({ wind: 0.2, leaves: 0.2, murmur: 0.6, glass: 14, pans: 3 }),
  engine: m({ wind: 0.25, hum: 0.7 }),
  room: m({ wind: 0.05, murmur: 0.06 }),
  cellar: m({ wind: 0.02, hum: 0.08, drip: 8 }),
  hill: m({ wind: 0.75, leaves: 0.1, bell: 5 }),
};

export type Ambience = {
  start: () => void;
  setKind: (kind: string | null) => void;
  /** 0 a clear morning, 1 the storm over the sierra, 2 the storm breaking: the wind grows, the rain comes in. */
  setSky: (phase: number) => void;
  /** 1 = full ambience; lower while a card is open or a voice plays. */
  duck: (level: number) => void;
  setMuted: (muted: boolean) => void;
  /** Music/ambience volume chosen by the teacher, 0–1. */
  setVolume: (volume: number) => void;
  /** The two notes before the local radio or the winery megaphone speaks. */
  chime: () => void;
  /** Thunder after a lightning flash (k: brightness, 0–1). */
  thunder: (k: number) => void;
  dispose: () => void;
};

export function createAmbience(): Ambience {
  let ctx: AudioContext | null = null;
  let master: GainNode, ducker: GainNode;
  let layers: Record<'wind' | 'murmur' | 'hum' | 'leaves' | 'rain', GainNode>;
  let noise: AudioBuffer, white: AudioBuffer;
  let mix: Mix = MIXES.wind;
  let muted = false, volume = 1, timer = 0, sky = 0;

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
    layers = { wind: gain(), murmur: gain(), hum: gain(), leaves: gain(), rain: gain() };
    // The wind: low noise through a slowly sweeping filter.
    const windF = c.createBiquadFilter(); windF.type = 'lowpass'; windF.frequency.value = 420;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.08; const lfoG = c.createGain(); lfoG.gain.value = 240; lfo.connect(lfoG).connect(windF.frequency); lfo.start();
    loop(c, noise, windF, layers.wind);
    // Leaves: high, soft noise that comes and goes with the wind.
    const leafF = c.createBiquadFilter(); leafF.type = 'highpass'; leafF.frequency.value = 2600;
    loop(c, white, leafF, layers.leaves);
    // The murmur of people: band-passed noise.
    const mur = c.createBiquadFilter(); mur.type = 'bandpass'; mur.frequency.value = 520; mur.Q.value = 0.8;
    loop(c, noise, mur, layers.murmur);
    // The tractor engine: a slow diesel throb.
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 38;
    const throb = c.createOscillator(); throb.frequency.value = 6; const throbG = c.createGain(); throbG.gain.value = 4; throb.connect(throbG).connect(o.frequency); throb.start();
    const hf = c.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 180; o.connect(hf).connect(layers.hum); o.start();
    // The rain: wide white noise, low-passed.
    const rainF = c.createBiquadFilter(); rainF.type = 'lowpass'; rainF.frequency.value = 5200;
    loop(c, white, rainF, layers.rain);
    apply();
    timer = window.setInterval(tick, 250);
  }
  function apply() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const storm = Math.min(2, Math.max(0, sky));
    const roofed = mix === MIXES.room || mix === MIXES.cellar;
    layers.wind.gain.setTargetAtTime((mix.wind + (roofed ? 0.05 : 0.25) * storm) * 0.5, t, 1.2);
    layers.leaves.gain.setTargetAtTime(mix.leaves * 0.05 * (1 + storm * 0.6), t, 1.2);
    layers.murmur.gain.setTargetAtTime(mix.murmur * 0.25, t, 1.2);
    layers.hum.gain.setTargetAtTime(mix.hum * 0.09, t, 1.2);
    layers.rain.gain.setTargetAtTime(storm > 1 ? (roofed ? 0.03 : 0.09) * (storm - 1) : 0, t, 2);
  }
  function tick() {
    if (!ctx || muted) return;
    const per = (n: number) => Math.random() < n / 240; // events per minute at 4 ticks a second
    if (per(mix.snip)) { burst(0.04, 4200, 6, 0.08, ducker); burst(0.03, 3600, 6, 0.06, ducker, undefined, 0.06); }
    if (per(mix.press)) { tone(160 + Math.random() * 60, 'sawtooth', 0.02, 0.3, 0.9, ducker); burst(0.25, 120, 1.2, 0.3, ducker, noise, 1.1); }
    if (per(mix.pans)) tone(900 + Math.random() * 1300, 'triangle', 0.05, 0.002, 0.5, ducker);
    if (per(mix.glass)) tone(2600 + Math.random() * 900, 'sine', 0.03, 0.002, 0.7, ducker);
    if (per(mix.bell)) { const f = 680 + Math.random() * 260; tone(f, 'triangle', 0.035, 0.003, 0.9, ducker); tone(f * 2.7, 'sine', 0.012, 0.003, 0.5, ducker); }
    if (per(mix.drip)) tone(1100 + Math.random() * 700, 'sine', 0.03, 0.002, 0.12, ducker);
  }
  function chime() {
    if (!ctx || muted) return;
    tone(659.25, 'sine', 0.12, 0.01, 0.9, ducker); tone(523.25, 'sine', 0.12, 0.01, 1.2, ducker, 0.45);
  }
  function thunder(k: number) {
    if (!ctx || muted) return;
    // The closer the flash, the sooner and louder the rumble.
    const delay = 0.4 + (1 - Math.min(1, k)) * 2.2;
    burst(2.8 + k * 1.5, 70, 0.7, 0.25 + k * 0.45, ducker, noise, delay);
    burst(1.2, 180, 1, 0.12 + k * 0.2, ducker, noise, delay + 0.1);
  }
  return {
    start,
    setKind: (kind) => { mix = (kind && MIXES[kind]) || MIXES.wind; apply(); },
    setSky: (phase) => { sky = phase; apply(); },
    duck: (level) => { if (ctx) ducker.gain.setTargetAtTime(level, ctx.currentTime, 0.3); },
    setMuted: (value) => { muted = value; if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.5 * volume, ctx.currentTime, 0.2); },
    setVolume: (value) => { volume = Math.max(0, Math.min(1, value)); if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.5 * volume, ctx.currentTime, 0.2); },
    chime,
    thunder,
    dispose: () => { window.clearInterval(timer); void ctx?.close(); ctx = null; },
  };
}
