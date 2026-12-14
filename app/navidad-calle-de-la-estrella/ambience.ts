// Nochebuena en la Calle de la Estrella · ambient sound made live with
// WebAudio, so no audio files are downloaded for it: the soft winter wind and
// the far sleigh bells on the snowy side, crickets and the fountain on the
// summer side, voices and glasses at the long table, pans in the kitchens,
// the choir humming on the church porch, a boom for every firework at
// midnight and the cheer of the whole street. Each sector kind has its own
// mix; the mix glides when you walk into another sector. While a listening
// plays the whole bed ducks so the voices stay clear.

type Mix = { wind: number; murmur: number; water: number; crickets: number; bells: number; pans: number; glass: number; choir: number; steps: number };
const SILENT: Mix = { wind: 0, murmur: 0, water: 0, crickets: 0, bells: 0, pans: 0, glass: 0, choir: 0, steps: 0 };
const m = (part: Partial<Mix>): Mix => ({ ...SILENT, ...part });

// wind, murmur and water are gains (0–1); the rest are events per minute.
export const MIXES: Record<string, Mix> = {
  snow: m({ wind: 0.5, murmur: 0.15, bells: 6, steps: 10, pans: 4 }),
  summer: m({ wind: 0.08, murmur: 0.2, crickets: 70, pans: 4, glass: 3 }),
  street: m({ wind: 0.25, murmur: 0.3, crickets: 20, bells: 3, steps: 8 }),
  table: m({ wind: 0.12, murmur: 0.6, glass: 16, pans: 4 }),
  choir: m({ wind: 0.15, murmur: 0.1, choir: 10 }),
  plaza: m({ wind: 0.2, murmur: 0.35, water: 0.5, glass: 4, crickets: 15, choir: 2 }),
};

export type Ambience = {
  start: () => void;
  setKind: (kind: string | null) => void;
  /** 0 dusk, 1 deep night, 2 midnight: the street goes quiet towards midnight and cheers at the Star. */
  setSky: (phase: number) => void;
  /** 1 = full ambience; lower while a card is open or a voice plays. */
  duck: (level: number) => void;
  setMuted: (muted: boolean) => void;
  /** Music/ambience volume chosen by the teacher, 0–1. */
  setVolume: (volume: number) => void;
  /** The two notes before the street loudspeaker or Doña Pura's megaphone speaks. */
  chime: () => void;
  /** A firework bursting over the summer side (k: brightness, 0–1). */
  boom: (k: number) => void;
  dispose: () => void;
};

export function createAmbience(): Ambience {
  let ctx: AudioContext | null = null;
  let master: GainNode, ducker: GainNode;
  let layers: Record<'wind' | 'murmur' | 'water', GainNode>;
  let noise: AudioBuffer, white: AudioBuffer;
  let mix: Mix = MIXES.street;
  let muted = false, volume = 1, timer = 0, sky = 0, cheered = false;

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
    layers = { wind: gain(), murmur: gain(), water: gain() };
    // The winter wind: low noise through a slowly sweeping filter.
    const windF = c.createBiquadFilter(); windF.type = 'lowpass'; windF.frequency.value = 380;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.07; const lfoG = c.createGain(); lfoG.gain.value = 200; lfo.connect(lfoG).connect(windF.frequency); lfo.start();
    loop(c, noise, windF, layers.wind);
    // The murmur of the neighbours: band-passed noise.
    const mur = c.createBiquadFilter(); mur.type = 'bandpass'; mur.frequency.value = 520; mur.Q.value = 0.8;
    loop(c, noise, mur, layers.murmur);
    // The fountain in the plaza: bright noise, band-passed.
    const water = c.createBiquadFilter(); water.type = 'bandpass'; water.frequency.value = 1800; water.Q.value = 0.6;
    loop(c, white, water, layers.water);
    apply();
    timer = window.setInterval(tick, 250);
  }
  function apply() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const midnight = sky >= 2;
    layers.wind.gain.setTargetAtTime(mix.wind * 0.45, t, 1.2);
    layers.murmur.gain.setTargetAtTime(mix.murmur * 0.25 * (midnight ? 1.6 : 1 + sky * 0.2), t, 1.2);
    layers.water.gain.setTargetAtTime(mix.water * 0.05, t, 1.2);
    if (midnight && !cheered) { cheered = true; cheer(); }
    if (!midnight) cheered = false;
  }
  function tick() {
    if (!ctx || muted) return;
    const per = (n: number) => Math.random() < n / 240; // events per minute at 4 ticks a second
    if (per(mix.crickets)) { const f = 4200 + Math.random() * 600; for (let i = 0; i < 3; i++) tone(f, 'sine', 0.012, 0.004, 0.04, ducker, i * 0.07); }
    if (per(mix.bells)) { for (let i = 0; i < 5; i++) { const f = 2100 + Math.random() * 500; tone(f, 'triangle', 0.012, 0.002, 0.18, ducker, i * 0.11); } }
    if (per(mix.steps)) { burst(0.12, 900, 1.5, 0.05, ducker); burst(0.12, 820, 1.5, 0.04, ducker, undefined, 0.45); }
    if (per(mix.pans)) tone(900 + Math.random() * 1300, 'triangle', 0.04, 0.002, 0.5, ducker);
    if (per(mix.glass)) tone(2600 + Math.random() * 900, 'sine', 0.03, 0.002, 0.7, ducker);
    if (per(mix.choir)) {
      // A held chord, as if the choir were warming up behind the church door.
      const root = [196, 220, 174.6][Math.floor(Math.random() * 3)];
      for (const r of [1, 1.26, 1.5]) tone(root * r, 'sine', 0.018, 0.6, 2.2, ducker);
    }
  }
  function chime() {
    if (!ctx || muted) return;
    tone(783.99, 'sine', 0.1, 0.01, 0.9, ducker); tone(659.25, 'sine', 0.1, 0.01, 1.2, ducker, 0.45);
  }
  function cheer() {
    if (!ctx || muted) return;
    // The whole street toasts under the Star: a swell of voices and glasses.
    burst(2.6, 700, 0.6, 0.18, ducker, noise, 0.1);
    for (let i = 0; i < 8; i++) tone(2600 + Math.random() * 1000, 'sine', 0.03, 0.002, 0.6, ducker, 0.2 + i * 0.12);
  }
  function boom(k: number) {
    if (!ctx || muted) return;
    // A firework over the summer side: the thump arrives a moment after the light, then the crackle.
    const delay = 0.25 + (1 - Math.min(1, k)) * 0.6;
    burst(1.4 + k * 0.6, 80, 0.8, 0.2 + k * 0.35, ducker, noise, delay);
    for (let i = 0; i < 6; i++) burst(0.05, 3000 + Math.random() * 2000, 3, 0.04, ducker, undefined, delay + 0.4 + i * 0.09 + Math.random() * 0.05);
  }
  return {
    start,
    setKind: (kind) => { mix = (kind && MIXES[kind]) || MIXES.street; apply(); },
    setSky: (phase) => { sky = phase; apply(); },
    duck: (level) => { if (ctx) ducker.gain.setTargetAtTime(level, ctx.currentTime, 0.3); },
    setMuted: (value) => { muted = value; if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.5 * volume, ctx.currentTime, 0.2); },
    setVolume: (value) => { volume = Math.max(0, Math.min(1, value)); if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.5 * volume, ctx.currentTime, 0.2); },
    chime,
    boom,
    dispose: () => { window.clearInterval(timer); void ctx?.close(); ctx = null; },
  };
}
