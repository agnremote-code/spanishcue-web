// Refugio de montaña · ambient sound made live with WebAudio, so no audio
// files are downloaded for it: the wind of the Andes round the house (it
// grows through the night and drops before dawn), the hiss of falling snow,
// the crackle and knock of the iron stove, the murmur of thirty-five people,
// pans in the kitchen, the hum of the generator, the static and beeps of the
// radio, the drip of thawing boots, the creak of the bunks, the candles of
// the chapel and the engine of the bus on the road. Each sector kind has its
// own mix; the mix glides when you walk into another sector. While a
// listening plays the whole bed ducks so the voices stay clear.

type Mix = { wind: number; murmur: number; hum: number; hiss: number; crackle: number; pans: number; beep: number; drip: number; creak: number; engine: number };
const SILENT: Mix = { wind: 0, murmur: 0, hum: 0, hiss: 0, crackle: 0, pans: 0, beep: 0, drip: 0, creak: 0, engine: 0 };
const m = (part: Partial<Mix>): Mix => ({ ...SILENT, ...part });

// wind, murmur, hum, hiss and engine are gains (0–1); the rest are events per minute.
export const MIXES: Record<string, Mix> = {
  wind: m({ wind: 0.7, murmur: 0.03 }),
  snow: m({ wind: 0.5, murmur: 0.02 }),
  road: m({ wind: 0.55, engine: 0.35, murmur: 0.06 }),
  fire: m({ wind: 0.08, murmur: 0.5, crackle: 30, pans: 2 }),
  kitchen: m({ wind: 0.06, murmur: 0.25, pans: 16, crackle: 6 }),
  radio: m({ wind: 0.06, murmur: 0.2, hiss: 0.5, beep: 6, crackle: 8 }),
  room: m({ wind: 0.12, murmur: 0.1, creak: 6, drip: 4 }),
  chapel: m({ wind: 0.1, murmur: 0.02, drip: 2 }),
};

export type Ambience = {
  start: () => void;
  setKind: (kind: string | null) => void;
  /** 0 the dusk, 1 the dark of the night, 2 the dawn; with snow the wind outside is stronger. */
  setSky: (phase: number, snow?: boolean) => void;
  /** 1 = full ambience; lower while a card is open or a voice plays. */
  duck: (level: number) => void;
  setMuted: (muted: boolean) => void;
  /** Music/ambience volume chosen by the teacher, 0–1. */
  setVolume: (volume: number) => void;
  /** The two notes before the radio of the refuge speaks. */
  chime: () => void;
  dispose: () => void;
};

export function createAmbience(): Ambience {
  let ctx: AudioContext | null = null;
  let master: GainNode, ducker: GainNode;
  let layers: Record<'wind' | 'murmur' | 'hum' | 'hiss' | 'engine' | 'flakes', GainNode>;
  let noise: AudioBuffer, white: AudioBuffer;
  let mix: Mix = MIXES.snow;
  let muted = false, volume = 1, timer = 0, sky = 0, snowing = false;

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
    layers = { wind: gain(), murmur: gain(), hum: gain(), hiss: gain(), engine: gain(), flakes: gain() };
    // The wind: low noise through a slowly sweeping filter, with gusts.
    const windF = c.createBiquadFilter(); windF.type = 'lowpass'; windF.frequency.value = 380;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.06; const lfoG = c.createGain(); lfoG.gain.value = 260; lfo.connect(lfoG).connect(windF.frequency); lfo.start();
    loop(c, noise, windF, layers.wind);
    // The murmur of people: band-passed noise.
    const mur = c.createBiquadFilter(); mur.type = 'bandpass'; mur.frequency.value = 520; mur.Q.value = 0.8;
    loop(c, noise, mur, layers.murmur);
    // The generator: a low steady hum.
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 50;
    const hf = c.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 140; o.connect(hf).connect(layers.hum); o.start();
    // The radio: hiss of static.
    const hissF = c.createBiquadFilter(); hissF.type = 'bandpass'; hissF.frequency.value = 2400; hissF.Q.value = 0.6;
    loop(c, white, hissF, layers.hiss);
    // The bus idling on the road: a slow diesel throb.
    const e = c.createOscillator(); e.type = 'sawtooth'; e.frequency.value = 34;
    const throb = c.createOscillator(); throb.frequency.value = 5; const throbG = c.createGain(); throbG.gain.value = 3; throb.connect(throbG).connect(e.frequency); throb.start();
    const ef = c.createBiquadFilter(); ef.type = 'lowpass'; ef.frequency.value = 160; e.connect(ef).connect(layers.engine); e.start();
    // Falling snow: a very soft high hiss outside.
    const flakeF = c.createBiquadFilter(); flakeF.type = 'highpass'; flakeF.frequency.value = 5200;
    loop(c, white, flakeF, layers.flakes);
    apply();
    timer = window.setInterval(tick, 250);
  }
  function apply() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const night = sky <= 1 ? sky : Math.max(0, 1 - (sky - 1) * 2);
    const inside = mix !== MIXES.wind && mix !== MIXES.snow && mix !== MIXES.road;
    const blow = (snowing ? 0.3 : 0.1) + night * 0.25;
    layers.wind.gain.setTargetAtTime((mix.wind + (inside ? 0.04 : 1) * blow) * 0.45, t, 1.2);
    layers.murmur.gain.setTargetAtTime(mix.murmur * 0.25 * (1 - night * 0.4), t, 1.2);
    layers.hum.gain.setTargetAtTime((inside ? 0.02 : 0.005) + mix.hum * 0.08, t, 1.2);
    layers.hiss.gain.setTargetAtTime(mix.hiss * 0.03, t, 1.2);
    layers.engine.gain.setTargetAtTime(mix.engine * 0.08, t, 1.2);
    layers.flakes.gain.setTargetAtTime(snowing && !inside ? 0.015 : 0, t, 2);
  }
  function tick() {
    if (!ctx || muted) return;
    const per = (n: number) => Math.random() < n / 240; // events per minute at 4 ticks a second
    if (per(mix.crackle)) { burst(0.03, 2400 + Math.random() * 1800, 4, 0.07, ducker); if (Math.random() < 0.3) burst(0.12, 140, 1.5, 0.12, ducker, noise, 0.05); }
    if (per(mix.pans)) tone(900 + Math.random() * 1300, 'triangle', 0.05, 0.002, 0.5, ducker);
    if (per(mix.beep)) { tone(1200, 'square', 0.015, 0.002, 0.12, ducker); burst(0.6, 1800, 0.8, 0.05, ducker, undefined, 0.15); }
    if (per(mix.drip)) tone(1100 + Math.random() * 700, 'sine', 0.03, 0.002, 0.12, ducker);
    if (per(mix.creak)) tone(180 + Math.random() * 90, 'sawtooth', 0.012, 0.15, 0.5, ducker);
  }
  function chime() {
    if (!ctx || muted) return;
    tone(880, 'sine', 0.1, 0.01, 0.5, ducker); tone(660, 'sine', 0.1, 0.01, 0.8, ducker, 0.3);
  }
  return {
    start,
    setKind: (kind) => { mix = (kind && MIXES[kind]) || MIXES.snow; apply(); },
    setSky: (phase, snow) => { sky = Math.max(0, Math.min(2, phase)); snowing = Boolean(snow); apply(); },
    duck: (level) => { if (ctx) ducker.gain.setTargetAtTime(level, ctx.currentTime, 0.3); },
    setMuted: (value) => { muted = value; if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.5 * volume, ctx.currentTime, 0.2); },
    setVolume: (value) => { volume = Math.max(0, Math.min(1, value)); if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.5 * volume, ctx.currentTime, 0.2); },
    chime,
    dispose: () => { window.clearInterval(timer); void ctx?.close(); ctx = null; },
  };
}
