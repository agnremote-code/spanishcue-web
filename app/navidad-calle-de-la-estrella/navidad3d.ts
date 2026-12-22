// Nochebuena en la Calle de la Estrella in three.js: one street of sixteen
// houses where the even pavement (west) lies under snow and the odd one
// (east) is a warm summer night, garlands of bulbs swinging across the road,
// the long table of the dinner on the white line, the plaza with the church,
// the big screen and the Star hanging over everything since 1951. Snow falls
// only on the winter side; fireflies glow on the summer side. At midnight the
// Star lights up, the screen shows the wishes and fireworks burst over the far
// end of summer. Everything solid is drawn from layout.mjs, so what you see is
// what you bump into. Static geometry is merged (batchStatic); bulbs, flakes
// and fireflies are instanced or points, so the night stays light on phones.
import * as THREE from 'three';
import { batchStatic, canvas, random } from '../noche-abierta/build3d';
import { addBlobShadow, animatePerson, createPerson, setMood, setPose, type Look, type Person } from '../noche-abierta/people3d';
import { fitSurfaces, surface } from '../mundo-real/real3d';
import {
  BOUNDS, CHATTER, CROWD, FILLERS, FURNITURE, HOUSES, PLAZA, SCENES, STAR, TABLE, WALKERS, WALLS, footprint, walkerAt, type Walker,
} from './layout.mjs';
import { WISHES } from './story.mjs';

export type Npc = { person: Person; scene?: string; main?: boolean; x: number; z: number; y: number; heading: number; baseMood: string; seated?: boolean; talk?: string; key?: string; body?: string; seed: number; angryUntil?: number; kids?: number };
export type Mover = { walker: Walker; person: Person; offset: number; x: number; z: number; moving?: boolean; body?: string; seed: number; key: string; angryUntil?: number; heading?: number };
export type Spot = { id: string; group: THREE.Group; ring: THREE.Mesh; gem: THREE.Mesh; material: THREE.MeshBasicMaterial };
export type Body = { x: number; z: number; radius?: number; who: Npc | Mover };
export type Navidad = {
  npcs: Npc[];
  movers: Mover[];
  spots: Spot[];
  animate: (t: number, dt: number, px: number, pz: number, camera: THREE.Camera) => void;
  setSceneMood: (id: string | null, mood: string | null) => void;
  /** The night: 0 dusk at six, 1 deep night before midnight, 2 midnight (the Star, the screen and the fireworks). */
  setSky: (phase: number) => void;
  bodies: () => Body[];
  say: (who: Npc | Mover, text: string, seconds?: number, yell?: boolean) => void;
  /** Called with the strength of every firework burst (the lesson plays the boom). */
  onBoom: (fn: (k: number) => void) => void;
};

// People currently speaking in an open scene.
export const talking = new WeakSet<Person>();

const std = (color: string, roughness = 0.85, metalness = 0, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
const glowMat = (color: string, intensity = 2) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: 0.4 });
const B = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const C = (rt: number, rb: number, h: number, s = 14) => new THREE.CylinderGeometry(rt, rb, h, s);
function add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0, ry = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}
function sign(text: string, bg = '#1a2a4a', fg = '#f8ecc8', w = 512, h = 128, font = 'Georgia, serif') {
  return canvas(w, h, ctx => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = fg; ctx.lineWidth = 6; ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const lines = text.split('\n');
    const size = Math.round(h * (lines.length > 1 ? 0.3 : 0.44));
    ctx.font = `700 ${size}px ${font}`;
    lines.forEach((line, i) => ctx.fillText(line, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.15 + 2));
  });
}
function bubbleTexture(text: string, yell = false) {
  return canvas(512, 128, ctx => {
    ctx.fillStyle = yell ? 'rgba(200,20,20,.96)' : 'rgba(255,255,255,.94)';
    ctx.beginPath(); ctx.roundRect(8, 8, 496, 92, 26); ctx.fill();
    ctx.beginPath(); ctx.moveTo(230, 98); ctx.lineTo(256, 124); ctx.lineTo(270, 98); ctx.fill();
    ctx.fillStyle = yell ? '#ffffff' : '#1a2230'; ctx.font = `${yell ? 800 : 600} ${text.length > 30 ? 24 : 30}px Arial, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text.length > 44 ? text.slice(0, 43) + '…' : text, 256, 54);
  });
}
// A soft round dot for snowflakes, fireflies, stars and sparks.
function dotTexture() {
  const t = canvas(64, 64, ctx => {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.8)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  });
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------------------------------------------------------------- people
function makePerson(look: Look, pose: string, opts: { seat?: boolean; mood?: string }) {
  const person = createPerson(look, false);
  person.root.userData.person = true; // the no-ghost QA check finds people by this tag
  setPose(person, pose, Boolean(opts.seat) || pose === 'sit');
  if (opts.mood) setMood(person, opts.mood);
  addBlobShadow(person, 0.8);
  return person;
}
const Lk = (skin: string, age: string, body: string, hairStyle: string, hairColor: string, top: string, topColor: string, bottom: string | null, bottomColor: string | null, extras: string[] = [], seed = 0): Look =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, ...(bottom ? { bottom, bottomColor: bottomColor ?? undefined } : {}), extras, seed });
// The seventeen who talk, in the order of CROWD and invitados.mjs: coats on
// the snowy side, shirts on the summer side.
const CROWD_LOOKS: Look[] = [
  Lk('#d8a882', 'adult', 'm', 'short', '#3a2a1a', 'coat', '#4a3a2a', 'pants', '#2a2a30', ['cap', 'mustache'], 301), // Gregorio
  Lk('#a8724e', 'adult', 'f', 'ponytail', '#120d0b', 'shirt', '#6ab8c8', 'pants', '#2a3a5a', [], 302), // Yesenia
  Lk('#b9825c', 'elderly', 'm', 'short', '#d8d8d8', 'coat', '#2a3a5a', 'pants', '#2a2a2a', ['hat'], 303), // Don Ramiro
  Lk('#f0d6c0', 'adult', 'f', 'bob', '#8a2a2a', 'shirt', '#e8a0c0', 'skirt', '#2a2a30', ['earrings'], 304), // Marisa
  Lk('#8d5a3c', 'adult', 'f', 'curly', '#120d0b', 'coat', '#c8302a', 'jeans', '#24304a', ['earrings'], 305), // Yamilé
  Lk('#a8724e', 'adult', 'm', 'short', '#120d0b', 'coat', '#5a3a6a', 'pants', '#2a2a30', [], 306), // Wilson
  Lk('#b9825c', 'old', 'f', 'bun', '#c8c8c8', 'coat', '#3a5a3a', 'skirt', '#2a2a2a', ['glasses'], 307), // Doña Ofelia
  Lk('#e8c0a0', 'old', 'm', 'bald', '#e8e8e8', 'sweater', '#8a2a2a', 'pants', '#3a3028', ['glasses'], 308), // Don Benito
  Lk('#f0d6c0', 'young', 'f', 'long', '#c89050', 'sweater', '#e8e0d0', 'jeans', '#24304a', [], 309), // Julia
  Lk('#a8724e', 'teen', 'm', 'short', '#120d0b', 'shirt', '#2a6ac8', 'shorts', '#2a2a30', ['cap'], 310), // Brayan
  Lk('#e2b896', 'adult', 'm', 'curly', '#3a2416', 'coat', '#3a4a3a', 'jeans', '#24304a', ['beard'], 311), // Esteban
  Lk('#d8a882', 'adult', 'm', 'short', '#2a2a2a', 'coat', '#1a1a1e', 'pants', '#1a1a1e', ['glasses'], 312), // Padre Iván
  Lk('#c99468', 'teen', 'f', 'braids', '#2a1a12', 'coat', '#1e3a6a', 'skirt', '#2a2a2a', [], 313), // Abril
  Lk('#c48f69', 'adult', 'm', 'short', '#4a4a4a', 'shirt', '#e8a020', 'pants', '#2a3a5a', ['cap'], 314), // Héctor
  Lk('#e2b896', 'adult', 'f', 'ponytail', '#3a2416', 'jacket', '#2a2a30', 'jeans', '#24304a', ['glasses'], 315), // Inés
  Lk('#c99468', 'young', 'f', 'bun', '#120d0b', 'shirt', '#f4f0ea', 'skirt', '#1a1a1e', [], 316), // Rocío
  Lk('#e8c0a0', 'young', 'm', 'short', '#6a4a2a', 'coat', '#7a5a3a', 'jeans', '#24304a', ['beard'], 317), // Matías
];
const WINTER: Look[] = [
  Lk('#c99468', 'adult', 'f', 'long', '#2a1a12', 'coat', '#8a2a3a', 'jeans', '#24304a', [], 501),
  Lk('#e2b896', 'adult', 'm', 'short', '#3a2416', 'coat', '#2a3a5a', 'pants', '#2a2a2a', ['hat'], 502),
  Lk('#8d5a3c', 'elderly', 'f', 'bun', '#d0d0d0', 'coat', '#4a5a3a', 'skirt', '#2a2a2a', ['glasses'], 503),
  Lk('#f0d6c0', 'young', 'm', 'curly', '#c89050', 'sweater', '#c8402a', 'jeans', '#24304a', [], 504),
];
const SUMMER: Look[] = [
  Lk('#a8724e', 'adult', 'f', 'ponytail', '#120d0b', 'shirt', '#e8d040', 'shorts', '#2a3a5a', [], 601),
  Lk('#c48f69', 'adult', 'm', 'short', '#2a2a2a', 'shirt', '#f4f0ea', 'shorts', '#3a5a4a', ['cap'], 602),
  Lk('#5a3a28', 'young', 'm', 'buzz', '#120d0b', 'shirt', '#2a8a6a', 'shorts', '#2a2a30', [], 603),
  Lk('#e8c0a0', 'adult', 'f', 'bob', '#6a3a1a', 'shirt', '#e86a8a', 'skirt', '#2a2a40', ['earrings'], 604),
];
const KIDS: Look[] = [
  Lk('#b9825c', 'child', 'f', 'braids', '#120d0b', 'coat', '#e04080', 'jeans', '#24304a', [], 701),
  Lk('#e2b896', 'child', 'm', 'short', '#3a2416', 'coat', '#3a7ac8', 'pants', '#2a2a30', [], 702),
  Lk('#8d5a3c', 'child', 'm', 'curly', '#120d0b', 'coat', '#e8a020', 'jeans', '#24304a', [], 703),
];

// ---------------------------------------------------------------- spots
function buildSpot(id: string, x: number, z: number): Spot {
  const group = new THREE.Group();
  group.position.set(x, 0.05, z);
  const material = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.18, 48), material);
  ring.rotation.x = -Math.PI / 2;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.98, 48), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.14, depthWrite: false, toneMapped: false }));
  disc.rotation.x = -Math.PI / 2;
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11), material);
  gem.position.y = 2.3;
  group.add(ring, disc, gem);
  return { id, group, ring, gem, material };
}

// ---------------------------------------------------------------- the sky
const SKY_R = 420;
// A night dome split like the street: cold violet-blue over the winter side,
// warm deep blue over the summer side, a last glow of dusk low in the west at six.
function skyDome() {
  const geo = new THREE.SphereGeometry(SKY_R * 1.02, 48, 24);
  const material = new THREE.ShaderMaterial({
    uniforms: { uNight: { value: 0 }, uFlash: { value: 0 } },
    vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 vDir; uniform float uNight; uniform float uFlash;
      void main() {
        float h = clamp(vDir.y, -0.1, 1.0);
        float east = smoothstep(-0.25, 0.25, vDir.x);
        vec3 zenithW = vec3(0.04, 0.05, 0.14), horizonW = vec3(0.22, 0.26, 0.42);
        vec3 zenithE = vec3(0.03, 0.04, 0.12), horizonE = vec3(0.16, 0.12, 0.26);
        vec3 zenith = mix(zenithW, zenithE, east), horizon = mix(horizonW, horizonE, east);
        float n = clamp(uNight, 0.0, 1.0);
        zenith *= 1.0 - n * 0.45; horizon *= 1.0 - n * 0.5;
        vec3 col = mix(horizon, zenith, pow(max(h, 0.0), 0.5));
        float dusk = max(0.0, -vDir.x) * exp(-max(h, 0.0) * 9.0) * (1.0 - n);
        col += dusk * vec3(0.55, 0.22, 0.12);
        col += uFlash * vec3(0.35, 0.25, 0.12);
        if (vDir.y < 0.0) col = horizon * 0.6;
        gl_FragColor = vec4(col, 1.0);
      }`,
    side: THREE.BackSide, depthWrite: false, fog: false,
  });
  const dome = new THREE.Mesh(geo, material);
  dome.renderOrder = -4;
  dome.frustumCulled = false;
  return { dome, material };
}

// ---------------------------------------------------------------- the street
export function buildNavidad(scene: THREE.Scene, opts: { low: boolean; shadows: boolean; real: boolean }): Navidad {
  const real = opts.real;
  const world = new THREE.Group();
  world.name = 'calle-de-la-estrella';
  scene.add(world);
  const statics = new THREE.Group();
  world.add(statics);
  const keep: THREE.Object3D[] = [];
  const dot = dotTexture();

  // Materials: photographic in realistic mode, plain colours on phones.
  const asphalt = real ? surface('asphalt_02', '#5a5a60') : std('#3a3a40', 0.95);
  const warmTiles = real ? surface('large_floor_tiles_02', '#c8a888') : std('#a88a6a', 0.9);
  const cobbles = real ? surface('cobblestone_floor_04', '#a8a0a0') : std('#8a8480', 0.92);
  const grass = real ? surface('leafy_grass', '#7a8a5a') : std('#4a6a3a', 0.98);
  const plaster = real ? surface('plastered_wall_04', '#ffffff') : std('#e8dcc8', 0.92);
  const brick = real ? surface('red_brick_03', '#c88a6a') : std('#a8583a', 0.85);
  const wood = real ? surface('wood_planks', '#8a6a4a') : std('#7a5a3a', 0.8);
  const darkWood = real ? surface('wood_table_001', '#6a4a30') : std('#5a3a22', 0.75);
  const wallTrim = std('#e8dcc4', 0.8), shutter = std('#2f5a4a', 0.7);
  const windowWarm = std('#ffcf80', 0.5, 0, { emissive: '#ffb050', emissiveIntensity: 1.1 }), windowDark = std('#1c2230', 0.4, 0.3);
  const stone = real ? surface('concrete_wall_008', '#c8bcaa') : std('#b0a898', 0.92);
  const snow = real ? surface('plastered_wall_04', '#f2f6ff', { emissive: '#1a2440', emissiveIntensity: 0.45, roughness: 0.85, metalness: 0 }) : std('#cfd8e6', 0.85, 0, { emissive: '#101830', emissiveIntensity: 0.2 });
  const ice = std('#cfe2f0', 0.15, 0.1, { transparent: true, opacity: 0.85 });
  const metal = std('#3a3c40', 0.45, 0.7), dark = std('#141518', 0.7), white = std('#f2f0ea', 0.6);
  const paint = std('#f4f0ea', 0.7), roofTile = std('#8a3a2a', 0.8), roofSlate = std('#3a3a48', 0.8);
  const trunkMat = std('#4a3a2a', 0.95), pineMat = std('#1e3a2a', 0.9), palmTrunk = std('#7a6248', 0.95), palmLeaf = std('#2f5a2b', 0.9);
  const cloth = std('#f4ece0', 0.95), redCloth = std('#a8202a', 0.9), glass = std('#d8e8e0', 0.05, 0, { transparent: true, opacity: 0.45 });
  const winGlow = glowMat('#ffb860', 1.5), winCool = glowMat('#ffd898', 1.15), lampMat = glowMat('#fff0c8', 3.2), ember = glowMat('#ff6a20', 1.6);
  const flower = std('#d8307a', 0.8), flowerOrange = std('#f08a2a', 0.8), leaf = std('#2a5a2a', 0.9);
  const water = std('#4a7ab8', 0.1, 0.2, { transparent: true, opacity: 0.8 });

  // ------------------------------------------------------------ the ground
  const ground = add(statics, B(640, 0.2, 640), asphalt, 0, -0.1, 0); ground.castShadow = false;
  const patch = (x0: number, x1: number, z0: number, z1: number, mat: THREE.Material, y = 0.006) => { const m = add(statics, B(x1 - x0, 0.02, z1 - z0), mat, (x0 + x1) / 2, y, (z0 + z1) / 2); m.castShadow = false; return m; };
  // The winter half: snow over the west half of the road, the pavement and the yards.
  patch(-40, 0, -48, 70, snow, 0.012);
  // The summer half: warm tiles on the pavement, grass in the yards.
  patch(5, 9, -48, 62, warmTiles, 0.012);
  patch(9, 30, -48, 62, grass, 0.01);
  // The plaza: cobbles, half dusted with snow on the west.
  patch(PLAZA.x0, PLAZA.x1, PLAZA.z0, PLAZA.z1, cobbles, 0.008);
  patch(PLAZA.x0, 0, PLAZA.z0, PLAZA.z1, snow, 0.014);
  // The white line down the middle of the road, from the entrance to the plaza.
  { const line = add(statics, B(0.3, 0.02, 112), paint, 0, 0.02, 6); line.castShadow = false; }
  // Kerbs along both pavements.
  for (const x of [-5, 5]) add(statics, B(0.2, 0.16, 110), stone, x, 0.08, 7).castShadow = false;

  // ------------------------------------------------------------ the houses
  // Every house: a two-storey front with lit windows, a door with a wreath
  // (winter) or a string of flowers (summer), a pitched roof heavy with snow
  // on the west and a flat terracotta roof with a terrace on the east.
  const facadeW = ['#d9b77e', '#b9674c', '#8fa79a', '#7d93b5', '#e2cfa8', '#9c5050', '#b8ad7c', '#c98f5f'];
  const facadeE = ['#f2c14e', '#e8846a', '#5fb8a8', '#f4d8a0', '#e06a5a', '#8cc66a', '#e890b0', '#f8c850'];
  const bulbs: { x: number; y: number; z: number; color: string }[] = [];
  const BULB_COLORS = ['#ffd27a', '#ff4a4a', '#5aff7a', '#ffd27a', '#7ab8ff', '#ffd27a'];
  for (const h of HOUSES) {
    const i = h.n;
    const g = new THREE.Group(); statics.add(g);
    const front = h.east ? h.x0 : h.x1; // the facade faces the street
    const out = h.east ? -1 : 1;
    const wall = std((h.east ? facadeE : facadeW)[i % 8], 0.9);
    const height = 6.6;
    // Realistic plaster tinted in each house's own colour, so the street reads as painted fronts.
    add(g, B(h.x1 - h.x0, height, h.z1 - h.z0), real ? surface('plastered_wall_04', (h.east ? facadeE : facadeW)[i % 8]) : wall, h.x, height / 2, h.z);
    // A plinth and a cornice in stone frame every front.
    add(g, B(0.12, 0.7, h.z1 - h.z0 + 0.1), stone, front + out * 0.04, 0.35, h.z).castShadow = false;
    add(g, B(0.3, 0.22, h.z1 - h.z0 + 0.3), wallTrim, front + out * 0.12, height - 0.1, h.z).castShadow = false;
    add(g, B(0.14, 0.12, h.z1 - h.z0 + 0.1), wallTrim, front + out * 0.06, 3.05, h.z).castShadow = false;
    // Door, wreath or flowers, the step.
    add(g, B(0.08, 2.2, 1.2), darkWood, front + out * 0.05, 1.1, h.z).castShadow = false;
    add(g, B(0.6, 0.12, 1.8), stone, front + out * 0.3, 0.06, h.z);
    if (!h.east) { const wr = add(g, new THREE.TorusGeometry(0.28, 0.08, 8, 18), pineMat, front + out * 0.12, 1.75, h.z, Math.PI / 2); wr.castShadow = false; add(g, new THREE.SphereGeometry(0.06, 8, 6), glowMat('#ff3a3a', 1.2), front + out * 0.16, 1.48, h.z).castShadow = false; }
    else for (let k = 0; k < 7; k++) add(g, new THREE.SphereGeometry(0.12, 6, 5), k % 2 ? flower : flowerOrange, front + out * 0.12, 2.35 + Math.sin(k / 6 * Math.PI) * 0.15, h.z - 0.75 + k * 0.25).castShadow = false;
    // Windows: two on the ground floor, three upstairs, warm light behind.
    for (const [y, zs] of [[1.5, [-2.8, 2.8]], [4.4, [-3.2, 0, 3.2]]] as [number, number[]][]) {
      for (const dz of zs) {
        add(g, B(0.06, 1.3, 1.1), (i + dz) % 3 ? winGlow : winCool, front + out * 0.04, y, h.z + dz).castShadow = false;
        add(g, B(0.1, 0.08, 1.3), paint, front + out * 0.07, y - 0.7, h.z + dz).castShadow = false;
        // Frame, a cross bar and open shutters, like real windows.
        add(g, B(0.1, 1.42, 0.08), paint, front + out * 0.07, y, h.z + dz - 0.59).castShadow = false;
        add(g, B(0.1, 1.42, 0.08), paint, front + out * 0.07, y, h.z + dz + 0.59).castShadow = false;
        add(g, B(0.1, 0.08, 1.2), paint, front + out * 0.07, y + 0.67, h.z + dz).castShadow = false;
        add(g, B(0.08, 1.3, 0.05), paint, front + out * 0.07, y, h.z + dz).castShadow = false;
        for (const sd of [-1, 1]) add(g, B(0.06, 1.34, 0.5), h.east ? std(['#2f7a8a', '#3a8a4a', '#c8602a', '#2a5a9a'][i % 4], 0.7) : shutter, front + out * 0.09, y, h.z + dz + sd * 0.88).castShadow = false;
        if (h.east && y > 3) { add(g, B(0.7, 0.06, 1.6), stone, front + out * 0.35, y - 0.75, h.z + dz); for (let k = 0; k < 5; k++) add(g, C(0.015, 0.015, 0.7, 4), metal, front + out * 0.66, y - 0.4, h.z + dz - 0.7 + k * 0.35).castShadow = false; }
      }
    }
    // The roof.
    if (!h.east) {
      const half = (h.x1 - h.x0) / 2, rise = 2.4, slope = Math.hypot(half, rise);
      for (const s of [-1, 1]) {
        const plane = add(g, B(slope, 0.2, h.z1 - h.z0 + 0.6), roofSlate, h.x + s * half / 2, height + rise / 2, h.z);
        plane.rotation.z = -s * Math.atan2(rise, half);
        const cap = add(g, B(slope, 0.18, h.z1 - h.z0 + 0.7), snow, h.x + s * half / 2, height + rise / 2 + 0.16, h.z);
        cap.rotation.z = -s * Math.atan2(rise, half); cap.castShadow = false;
      }
      // Gable ends.
      for (const zz of [h.z0, h.z1]) { const gable = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-half, 0), new THREE.Vector2(half, 0), new THREE.Vector2(0, rise)])), wall); gable.position.set(h.x, height, zz + (zz === h.z0 ? -0.01 : 0.01)); gable.rotation.y = zz === h.z0 ? Math.PI : 0; g.add(gable); }
      // Icicles under the eaves on the street side.
      for (let k = 0; k < 12; k++) { const ic = add(g, new THREE.ConeGeometry(0.05, 0.35 + (k % 3) * 0.12, 5), ice, front + out * 0.25, height - 0.2, h.z0 + 0.6 + k * 0.85); ic.rotation.x = Math.PI; ic.castShadow = false; }
      // A chimney with a little snow.
      add(g, B(0.7, 1.6, 0.7), brick, h.x - out * 1.5, height + 2.2, h.z + 2.5); add(g, B(0.8, 0.16, 0.8), snow, h.x - out * 1.5, height + 3.05, h.z + 2.5).castShadow = false;
    } else {
      add(g, B(h.x1 - h.x0 + 0.3, 0.3, h.z1 - h.z0 + 0.3), roofTile, h.x, height + 0.15, h.z);
      add(g, B(0.15, 0.8, h.z1 - h.z0), wall, front + out * 0.05, height + 0.7, h.z);
      // Bougainvillea climbing the corner of the facade.
      for (let k = 0; k < 9; k++) add(g, new THREE.IcosahedronGeometry(0.45, 0), k % 3 ? flower : leaf, front + out * 0.3, 0.8 + k * 0.62, h.z1 - 0.6 + Math.sin(k) * 0.3).castShadow = false;
    }
    // Lights along the eaves and the door frame.
    const eave = h.east ? height + 1.05 : height - 0.05;
    for (let k = 0; k <= 20; k++) bulbs.push({ x: front + out * 0.3, y: eave, z: h.z0 + 0.2 + k * ((h.z1 - h.z0 - 0.4) / 20), color: h.east ? BULB_COLORS[(k + i) % BULB_COLORS.length] : (k % 2 ? '#bfe0ff' : '#fff2d0') });
    for (let k = 0; k < 9; k++) { const a = (k / 8) * Math.PI; bulbs.push({ x: front + out * 0.12, y: 1.1 + Math.sin(a) * 1.4, z: h.z + Math.cos(a) * 0.8, color: BULB_COLORS[k % BULB_COLORS.length] }); }
    // The house number on a little plaque by the door.
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.36), new THREE.MeshStandardMaterial({ map: sign(String(i), h.east ? '#1e5a8a' : '#f2f0ea', h.east ? '#ffffff' : '#1e2a4a', 128, 96), roughness: 0.6 }));
    plaque.position.set(front + out * 0.06, 2.0, h.z + 1.1); plaque.rotation.y = h.east ? -Math.PI / 2 : Math.PI / 2; world.add(plaque); keep.push(plaque);
  }

  // ------------------------------------------------------------ fences and walls
  // The old plaza walls in warm ochre plaster, like the colonial fronts round a real plaza.
  const oldWall = real ? surface('plastered_wall_04', '#d6b07e') : std('#c8a070', 0.9);
  for (const seg of WALLS as [number, number, number, number, string][]) {
    const [x0, z0, x1, z1, kind] = seg;
    const len = Math.hypot(x1 - x0, z1 - z0), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    const ang = x0 === x1 ? 0 : Math.PI / 2;
    if (kind === 'fence') {
      const winter = mx < 0;
      const mat = winter ? paint : wood;
      const n = Math.max(1, Math.round(len / 0.35));
      for (let k = 0; k <= n; k++) add(statics, B(0.08, 0.9, 0.08), mat, x0 + (x1 - x0) * k / n, 0.45, z0 + (z1 - z0) * k / n).castShadow = false;
      for (const y of [0.3, 0.7]) add(statics, B(0.05, 0.07, len), mat, mx, y, mz, ang).castShadow = false;
      if (winter) add(statics, B(0.14, 0.06, len), snow, mx, 0.93, mz, ang).castShadow = false;
      continue;
    }
    add(statics, B(0.4, 3.4, len), oldWall, mx, 1.7, mz, ang);
    add(statics, B(0.56, 0.16, len), wallTrim, mx, 3.3, mz, ang).castShadow = false;
    if (mx < 0 || (x0 === x1 && x0 < 0)) add(statics, B(0.5, 0.1, len), snow, mx, 3.45, mz, ang).castShadow = false;
    // The old plaza walls: a row of shuttered windows facing the plaza, some lit for Nochebuena.
    const inX = x0 === x1 ? Math.sign(-mx) : 0, inZ = x0 === x1 ? 0 : 1;
    const bays = Math.floor(len / 3.2);
    for (let k = 0; k < bays; k++) {
      const f = (k + 0.5) / bays, px = x0 + (x1 - x0) * f + inX * 0.21, pz = z0 + (z1 - z0) * f + inZ * 0.21;
      const lit = ((k * 7 + Math.round(len)) % 3) !== 0;
      add(statics, B(0.04, 1.0, 0.8), lit ? windowWarm : windowDark, px, 2.0, pz, ang).castShadow = false;
      add(statics, B(0.06, 0.08, 1.0), wallTrim, px + inX * 0.02, 1.46, pz + inZ * 0.02, ang).castShadow = false;
      for (const s of [-1, 1]) add(statics, B(0.05, 1.0, 0.36), shutter, px + inX * 0.02 + (inZ ? s * 0.6 : 0), 2.0, pz + inZ * 0.02 + (inX ? s * 0.6 : 0), ang).castShadow = false;
    }
  }

  // ------------------------------------------------------------ furniture
  const anim = { flames: [] as THREE.Mesh[], pinata: null as THREE.Object3D | null, tails: [] as THREE.Object3D[], steam: [] as THREE.Mesh[] };
  const rnd = random(24);
  const lampLights: [number, number, number][] = [];
  let screenMat: THREE.MeshBasicMaterial | null = null;
  for (const item of FURNITURE as { type: string; x: number; z: number; w: number; d: number; rot?: number; n?: number; east?: boolean }[]) {
    if (item.type === 'house') continue;
    const f = footprint(item), w = f.x1 - f.x0, d = f.z1 - f.z0, x = item.x, z = item.z;
    const g = new THREE.Group(); g.position.set(x, 0, z); statics.add(g);
    const face = ((item.rot ?? 0) * Math.PI) / 2;
    const winter = x < 0;
    switch (item.type) {
      case 'lamp': {
        add(g, C(0.07, 0.1, 4.2, 8), metal, 0, 2.1, 0);
        add(g, C(0.02, 0.02, 0.6, 6), metal, x < 0 ? 0.3 : -0.3, 4.15, 0).rotation.z = Math.PI / 2;
        add(g, B(0.34, 0.42, 0.34), lampMat, x < 0 ? 0.55 : -0.55, 3.95, 0).castShadow = false;
        add(g, new THREE.ConeGeometry(0.3, 0.2, 4), metal, x < 0 ? 0.55 : -0.55, 4.25, 0).rotation.y = Math.PI / 4;
        if (winter) add(g, B(0.4, 0.06, 0.4), snow, 0.55, 4.36, 0).castShadow = false;
        // A red bow on every lamp post.
        add(g, new THREE.TorusGeometry(0.12, 0.04, 6, 12), redCloth, 0, 2.6, x < 0 ? 0.1 : -0.1).castShadow = false;
        lampLights.push([x + (x < 0 ? 0.55 : -0.55), 3.8, z]);
        break;
      }
      case 'pine': {
        add(g, C(0.12, 0.16, 1.0, 7), trunkMat, 0, 0.5, 0);
        for (let k = 0; k < 4; k++) {
          add(g, new THREE.ConeGeometry(1.15 - k * 0.24, 1.3, 9), pineMat, 0, 1.2 + k * 0.75, 0);
          add(g, new THREE.ConeGeometry(1.0 - k * 0.24, 0.5, 9), snow, 0, 1.55 + k * 0.75, 0).castShadow = false;
        }
        add(g, new THREE.OctahedronGeometry(0.2), glowMat('#ffe070', 2.2), 0, 4.4, 0).castShadow = false;
        for (let k = 0; k < 18; k++) { const a = k * 2.4, yy = 1.0 + (k / 18) * 3.0, r = 1.05 - (k / 18) * 0.85; bulbs.push({ x: x + Math.sin(a) * r, y: yy, z: z + Math.cos(a) * r, color: BULB_COLORS[k % BULB_COLORS.length] }); }
        break;
      }
      case 'palm': {
        let y = 0; const height = 5.2, lean = (rnd() - 0.5) * 0.14;
        for (let k = 0; k < 5; k++) { const hh = height / 5; const piece = add(g, C(0.17 - k * 0.015, 0.19 - k * 0.015, hh, 8), palmTrunk, lean * y, y + hh / 2, 0); piece.rotation.z = -lean; y += hh; }
        for (let k = 0; k < 9; k++) {
          const pivot = new THREE.Group(); pivot.position.set(lean * y, y, 0); pivot.rotation.y = (k / 9) * Math.PI * 2 + rnd() * 0.3; g.add(pivot);
          const frond = add(pivot, new THREE.ConeGeometry(0.32, 2.6, 4), palmLeaf, 1.1, -0.35, 0); frond.scale.set(1, 1, 0.18); frond.rotation.z = -Math.PI / 2 - 0.45 - rnd() * 0.4;
        }
        // Lights wrapped round the trunk.
        for (let k = 0; k < 16; k++) { const a = k * 1.3; bulbs.push({ x: x + Math.sin(a) * 0.24 + lean * (k / 16) * height, y: 0.4 + (k / 16) * (height - 0.6), z: z + Math.cos(a) * 0.24, color: k % 2 ? '#ffd27a' : '#ff8a3a' }); }
        break;
      }
      case 'longtable': {
        // The long table: one cloth, red on the snowy half and white on the summer half; candles and plates all along.
        const inner = new THREE.Group(); inner.rotation.y = face; g.add(inner);
        add(inner, B(item.w, 0.06, item.d), wood, 0, 0.77);
        for (let k = -4; k <= 4; k++) for (const b of [-1, 1]) add(inner, B(0.08, 0.75, 0.08), wood, k * (item.w / 8.6), 0.375, b * (item.d / 2 - 0.1));
        add(inner, B(item.w - 0.1, 0.012, item.d / 2), redCloth, 0, 0.806, item.d / 4).castShadow = false; // the west half (winter side after the turn)
        add(inner, B(item.w - 0.1, 0.012, item.d / 2), cloth, 0, 0.806, -item.d / 4).castShadow = false;
        for (let k = 0; k < 20; k++) {
          const px = -item.w / 2 + 0.5 + k * (item.w - 1) / 19;
          for (const s of [-1, 1]) { add(inner, C(0.13, 0.11, 0.02, 14), white, px, 0.82, s * 0.36).castShadow = false; add(inner, C(0.03, 0.025, 0.12, 8), glass, px + 0.2, 0.88, s * 0.22).castShadow = false; }
          if (k % 3 === 1) { add(inner, C(0.03, 0.03, 0.22, 8), white, px, 0.93, 0).castShadow = false; const fl = add(inner, new THREE.ConeGeometry(0.025, 0.07, 6), glowMat('#ffb040', 3), px, 1.08, 0); fl.castShadow = false; anim.flames.push(fl); }
          if (k % 4 === 2) add(inner, C(0.18, 0.15, 0.1, 14), std(k % 8 === 2 ? '#c86a2a' : '#e8c070', 0.8), px + 0.3, 0.86, 0).castShadow = false;
        }
        break;
      }
      case 'bench': { const inner = new THREE.Group(); inner.rotation.y = face; g.add(inner); add(inner, B(item.w, 0.06, item.d), wood, 0, 0.42); for (let k = -3; k <= 3; k++) add(inner, B(0.06, 0.4, item.d - 0.06), wood, k * (item.w / 6.6), 0.2, 0); if (winter) add(inner, B(item.w, 0.04, item.d), snow, 0, 0.46, 0).castShadow = false; break; }
      case 'chair': { const inner = new THREE.Group(); inner.rotation.y = face; g.add(inner); add(inner, B(0.46, 0.05, 0.46), darkWood, 0, 0.44); add(inner, B(0.46, 0.5, 0.05), darkWood, 0, 0.72, -0.21); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(inner, B(0.04, 0.44, 0.04), darkWood, a * 0.2, 0.22, b * 0.2); break; }
      case 'van': {
        // Dayana's delivery van, seen first from behind at the entrance: rear doors, windows, lights and a wreath.
        const body = std('#2f5a9e', 0.35, 0.3);
        add(g, B(w, 1.9, d), body, 0, 1.25, 0);
        const rear = d / 2 + 0.015, glassDark = std('#141c26', 0.1, 0.7);
        add(g, B(0.03, 1.6, 0.02), dark, 0, 1.25, rear).castShadow = false;
        for (const s of [-1, 1]) {
          add(g, B(w / 2 - 0.25, 0.5, 0.02), glassDark, s * w / 4, 1.75, rear).castShadow = false;
          add(g, B(0.16, 0.34, 0.03), std('#c01818', 0.3, 0, { emissive: '#ff2a1a', emissiveIntensity: 1.4 }), s * (w / 2 - 0.12), 0.95, rear).castShadow = false;
          add(g, B(0.06, 0.04, 0.05), std('#c8c8c8', 0.3, 0.8), s * 0.12, 1.2, rear + 0.02).castShadow = false;
        }
        add(g, B(w + 0.06, 0.2, 0.18), dark, 0, 0.45, rear);
        add(g, B(0.7, 0.16, 0.02), std('#f2f2ee', 0.5), 0, 0.68, rear + 0.1).castShadow = false;
        { const wreath = add(g, new THREE.TorusGeometry(0.26, 0.08, 8, 18), std('#1f5a32', 0.8), -w / 4, 1.2, rear + 0.05); wreath.castShadow = false;
          add(g, new THREE.SphereGeometry(0.06, 8, 6), std('#c81e1e', 0.5), -w / 4, 0.95, rear + 0.1).castShadow = false; } add(g, B(w - 0.1, 0.7, 1.1), std('#1a222b', 0.1, 0.6), 0, 1.65, -d / 2 + 0.3).castShadow = false;
        for (const a of [-1, 1]) for (const b of [-1, 1]) { const wh = add(g, C(0.38, 0.38, 0.26, 14), dark, a * (w / 2 - 0.05), 0.38, b * (d / 2 - 0.9)); wh.rotation.z = Math.PI / 2; }
        add(g, B(w + 0.02, 0.3, d - 1.6), std('#e0a020', 0.6), 0, 1.0, 0.4).castShadow = false;
        add(g, B(w + 0.04, 0.12, d), snow, -0.0, 2.24, 0).castShadow = false;
        for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.5), new THREE.MeshStandardMaterial({ map: sign('REPARTO 24 H', '#e0a020', '#1a1a1a', 512, 116, 'Arial, sans-serif'), roughness: 0.6 })); m.position.set(s * (w / 2 + 0.02), 1.5, 0.6); m.rotation.y = s * Math.PI / 2; g.add(m); keep.push(m); }
        break;
      }
      case 'parcels': for (let k = 0; k < 5; k++) { const bx = add(g, B(0.4 + (k % 2) * 0.15, 0.3, 0.35), std(k % 2 ? '#b8905a' : '#a8804a', 0.9), -w / 2 + 0.3 + (k % 3) * 0.4, 0.15 + Math.floor(k / 3) * 0.3, (k % 2 - 0.5) * 0.4); bx.rotation.y = rnd() * 0.6; } break;
      case 'pinata': {
        // Lupita's seven-pointed piñata on a rope across the yard gate.
        const p = new THREE.Group(); p.position.set(0, 2.7, 0); g.add(p); anim.pinata = p;
        add(p, new THREE.SphereGeometry(0.28, 12, 10), std('#e8c040', 0.7), 0, 0, 0);
        const colors = ['#e83a8a', '#3a8ae8', '#e8e83a', '#3ae88a', '#e86a3a', '#a83ae8', '#e83a3a'];
        for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; const c = add(p, new THREE.ConeGeometry(0.1, 0.55, 8), std(colors[k], 0.7), Math.sin(a) * 0.42, Math.cos(a) * 0.42, 0); c.rotation.z = -a; }
        add(g, C(0.01, 0.01, 2.6, 4), dark, 0, 3.0, 0).rotation.x = Math.PI / 2;
        break;
      }
      case 'dog': {
        // Lola, Don Anselmo's old dog, lying by his door.
        const inner = new THREE.Group(); inner.rotation.y = Math.PI / 2; g.add(inner);
        const fur = std('#b8905a', 1);
        add(inner, new THREE.SphereGeometry(0.22, 10, 8), fur, 0, 0.18, 0).scale.set(1, 0.8, 1.7);
        add(inner, new THREE.SphereGeometry(0.13, 10, 8), fur, 0, 0.24, 0.38);
        add(inner, new THREE.SphereGeometry(0.05, 6, 5), dark, 0, 0.24, 0.51);
        for (const s of [-1, 1]) add(inner, new THREE.SphereGeometry(0.06, 6, 5), std('#8a6a3a', 1), s * 0.09, 0.33, 0.34).scale.set(0.6, 1.2, 0.6);
        const tail = new THREE.Group(); tail.position.set(0, 0.2, -0.36); inner.add(tail); add(tail, C(0.025, 0.035, 0.3, 6), fur, 0, 0, -0.12).rotation.x = Math.PI / 2; anim.tails.push(tail);
        break;
      }
      case 'steps': { const inner = new THREE.Group(); inner.rotation.y = face; g.add(inner); add(inner, B(item.w, 0.18, item.d), stone, 0, 0.09, 0); add(inner, B(item.w, 0.18, item.d / 2), stone, 0, 0.27, -item.d / 4); break; }
      case 'choctable': {
        add(g, B(w, 0.04, d), white, 0, 0.78); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, C(0.015, 0.015, 0.76, 5), metal, a * (w / 2 - 0.06), 0.38, b * (d / 2 - 0.06));
        add(g, C(0.26, 0.22, 0.34, 16), metal, 0, 0.97, -0.3); add(g, C(0.24, 0.24, 0.02, 16), std('#4a2414', 0.3), 0, 1.13, -0.3).castShadow = false;
        for (let k = 0; k < 4; k++) add(g, C(0.05, 0.04, 0.09, 8), white, -0.2 + (k % 2) * 0.4, 0.85, 0.3 + Math.floor(k / 2) * 0.25).castShadow = false;
        add(g, C(0.14, 0.14, 0.18, 12), std('#d8a050', 0.8), 0, 0.89, 0.55).castShadow = false; // a panetón
        for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 5), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.18, depthWrite: false })); s.position.set(x, 1.3 + k * 0.2, z - 0.3); world.add(s); anim.steam.push(s); }
        break;
      }
      case 'grill': { add(g, B(w, 0.8, d), brick, 0, 0.4); add(g, B(w - 0.2, 0.04, d - 0.2), metal, 0, 0.84); for (let k = 0; k < 6; k++) add(g, B(0.16, 0.04, 0.08), ember, -w / 2 + 0.3 + k * 0.2, 0.83, 0).castShadow = false; for (let k = 0; k < 4; k++) add(g, B(0.3, 0.05, 0.16), std('#6a2a1a', 0.7), -0.45 + k * 0.3, 0.88, 0.1).castShadow = false; break; }
      case 'snowman': {
        add(g, new THREE.SphereGeometry(0.42, 14, 12), snow, 0, 0.4, 0); add(g, new THREE.SphereGeometry(0.3, 14, 12), snow, 0, 1.0, 0); add(g, new THREE.SphereGeometry(0.21, 14, 12), snow, 0, 1.43, 0);
        add(g, new THREE.ConeGeometry(0.04, 0.22, 8), std('#e86a1a', 0.7), 0.24, 1.43, 0).rotation.z = -Math.PI / 2;
        add(g, C(0.16, 0.18, 0.24, 12), dark, 0, 1.68, 0); add(g, C(0.26, 0.26, 0.02, 12), dark, 0, 1.56, 0);
        add(g, new THREE.TorusGeometry(0.22, 0.05, 6, 14), redCloth, 0, 1.22, 0).rotation.x = Math.PI / 2;
        break;
      }
      case 'church': {
        // The church front on the plaza: stone, a tall door, a round window glowing and a little bell gable.
        add(g, B(w, 9, d), stone, 0, 4.5, 0);
        add(g, B(1.8, 3.2, 0.1), darkWood, 0, 1.6, d / 2 + 0.03).castShadow = false;
        const rose = add(g, C(0.9, 0.9, 0.08, 24), glowMat('#ffb860', 1.6), 0, 5.6, d / 2 + 0.03); rose.rotation.x = Math.PI / 2; rose.castShadow = false;
        add(g, B(3, 2.6, d * 0.6), stone, 0, 10.2, 0);
        add(g, C(0.35, 0.45, 0.6, 12), std('#a8803a', 0.4, 0.7), 0, 10.2, d * 0.32);
        add(g, B(w + 0.2, 0.2, d + 0.2), snow, 0, 9.1, 0).castShadow = false;
        for (const s of [-1, 1]) add(g, B(1.2, 0.3, 1.6), stone, s * 3.2, 0.15, d / 2 + 0.8);
        add(g, B(6, 0.3, 1.4), stone, 0, 0.15, d / 2 + 0.7);
        const wreath = add(g, new THREE.TorusGeometry(0.5, 0.12, 8, 20), pineMat, 0, 3.6, d / 2 + 0.1); wreath.castShadow = false;
        break;
      }
      case 'screen': {
        add(g, B(w, 0.3, d), metal, 0, 0.15); for (const s of [-1, 1]) add(g, B(0.25, 5.4, 0.25), metal, s * (w / 2 - 0.3), 2.7, 0);
        add(g, B(w, 3.6, 0.3), dark, 0, 3.8, -0.1);
        screenMat = new THREE.MeshBasicMaterial({ map: screenTexture('Calle de la Estrella', 'Nochebuena 2026'), toneMapped: false });
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.4, 3.3), screenMat); panel.position.set(x, 3.8, z + 0.07); world.add(panel); keep.push(panel);
        break;
      }
      case 'fountain': {
        add(g, C(w / 2, w / 2 + 0.1, 0.6, 24), stone, 0, 0.3); add(g, C(0.18, 0.24, 1.3, 10), stone, 0, 0.9); add(g, C(0.5, 0.3, 0.16, 16), stone, 0, 1.55);
        // Half frozen, half running: ice on the west half, water on the east.
        const iceHalf = add(g, new THREE.CylinderGeometry(w / 2 - 0.12, w / 2 - 0.12, 0.04, 24, 1, false, Math.PI, Math.PI), ice, 0, 0.6, 0); iceHalf.castShadow = false;
        const waterHalf = add(g, new THREE.CylinderGeometry(w / 2 - 0.12, w / 2 - 0.12, 0.04, 24, 1, false, 0, Math.PI), water, 0, 0.58, 0); waterHalf.castShadow = false;
        break;
      }
      case 'stand': add(g, C(0.02, 0.03, 1.1, 6), metal, 0, 0.55, 0); { const p = add(g, B(0.5, 0.36, 0.02), dark, 0, 1.15, 0); p.rotation.x = -0.4; } break;
      case 'firecrates': { add(g, B(w, 0.6, d), std('#8a5a2a', 0.9), 0, 0.3); for (let k = 0; k < 6; k++) add(g, C(0.05, 0.05, 0.5, 8), std(['#e83a3a', '#3a8ae8', '#e8c83a'][k % 3], 0.6), -w / 2 + 0.25 + (k % 3) * (w / 3), 0.85, (Math.floor(k / 3) - 0.5) * 0.4).castShadow = false; break; }
      default: add(g, B(w, 0.8, d), dark, 0, 0.4);
    }
  }

  // ------------------------------------------------------------ a canopy of lights over the plaza
  // From the top of the Estrella, strings of warm bulbs fan out to the plaza edges, like a fairground tent.
  {
    const cable = new THREE.LineBasicMaterial({ color: '#1a1a1a' });
    const top = new THREE.Vector3(STAR.x, STAR.y - 1.2, STAR.z);
    const ends: [number, number][] = [];
    for (let k = 0; k <= 6; k++) ends.push([PLAZA.x0 + 1 + (k / 6) * (PLAZA.x1 - PLAZA.x0 - 2), PLAZA.z1 - 0.6]);
    for (const zz of [-62, -57]) { ends.push([PLAZA.x0 + 1, zz]); ends.push([PLAZA.x1 - 1, zz]); }
    ends.forEach(([ex, ez], j) => {
      const end = new THREE.Vector3(ex, 4.4, ez);
      const points: THREE.Vector3[] = [];
      for (let k = 0; k <= 28; k++) { const t = k / 28; const p = top.clone().lerp(end, t); p.y -= Math.sin(t * Math.PI) * 1.1; points.push(p); }
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), cable); world.add(line); keep.push(line);
      points.forEach((p, k) => { if (k % 2 === 1) bulbs.push({ x: p.x, y: p.y - 0.06, z: p.z, color: (k + j) % 3 ? '#ffd27a' : '#fff2d0' }); });
    });
  }

  // ------------------------------------------------------------ garlands across the street
  // Between the lamps of the two pavements hang strings of bulbs, sagging,
  // in the colours of every country; a curtain of white lights frames the plaza.
  {
    const LAMP_Z = [52, 38, 26, 14, 2, -10, -22, -34, -46];
    const cable = new THREE.LineBasicMaterial({ color: '#1a1a1a' });
    LAMP_Z.forEach((z, j) => {
      const from = new THREE.Vector3(-8.4, 4.25, z), to = new THREE.Vector3(8.4, 4.25, z);
      const points: THREE.Vector3[] = [];
      for (let k = 0; k <= 32; k++) { const t = k / 32; const p = from.clone().lerp(to, t); p.y += 1.8 * (1 - Math.abs(t - 0.5) * 2) * 0 + 1.0 - Math.sin(t * Math.PI) * 1.3; points.push(p); }
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), cable); world.add(line); keep.push(line);
      points.forEach((p, k) => { if (k % 2 === 0) bulbs.push({ x: p.x, y: p.y - 0.08, z: p.z, color: BULB_COLORS[(k / 2 + j) % BULB_COLORS.length] }); });
      // A paper star hanging in the middle of every other garland.
      if (j % 2 === 0) { const mid = points[16]; const st = add(world, starGeometry(0.42, 0.18, 0.08), glowMat(j % 4 === 0 ? '#ffd040' : '#ff5a5a', 1.4), mid.x, mid.y - 0.55, mid.z); st.castShadow = false; keep.push(st); }
    });
    // The garland along the long table, on poles at both ends.
    for (const zz of [TABLE.z0 + 0.3, TABLE.z1 - 0.3]) add(statics, C(0.05, 0.06, 3.4, 8), metal, 0, 1.7, zz).castShadow = false;
    for (let k = 0; k <= 40; k++) { const t = k / 40; const zz = TABLE.z0 + 0.3 + t * (TABLE.z1 - TABLE.z0 - 0.6); bulbs.push({ x: 0, y: 3.35 - Math.sin(t * Math.PI) * 0.9, z: zz, color: k % 2 ? '#fff2d0' : '#ffd27a' }); }
    // The plaza: strings from the Star to the corners.
    const corners: [number, number, number][] = [[-22, 6.5, -48.5], [22, 6.5, -48.5], [-22, 6.5, -63], [22, 6.5, -63]];
    for (const [cx, cy, cz] of corners) {
      const from = new THREE.Vector3(STAR.x, STAR.y + 1.2, STAR.z), to = new THREE.Vector3(cx, cy, cz);
      const points: THREE.Vector3[] = [];
      for (let k = 0; k <= 28; k++) { const t = k / 28; const p = from.clone().lerp(to, t); p.y -= Math.sin(t * Math.PI) * 1.4; points.push(p); }
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), cable); world.add(line); keep.push(line);
      points.forEach((p, k) => { if (k > 2 && k % 2 === 0) bulbs.push({ x: p.x, y: p.y - 0.06, z: p.z, color: '#fff2d0' }); });
    }
  }
  // All the bulbs of the street in one instanced mesh.
  const bulbMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 6, 5), new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }), bulbs.length);
  {
    const m4 = new THREE.Matrix4(), col = new THREE.Color();
    bulbs.forEach((b, i) => { m4.makeTranslation(b.x, b.y, b.z); bulbMesh.setMatrixAt(i, m4); col.set(b.color).multiplyScalar(1.6); bulbMesh.setColorAt(i, col); });
    bulbMesh.frustumCulled = false; world.add(bulbMesh); keep.push(bulbMesh);
  }

  // ------------------------------------------------------------ the Star
  // A big five-pointed star of iron and glass over the plaza, with bulbs along
  // its edges. Dark all night; at midnight it lights up by itself.
  const star = new THREE.Group(); star.position.set(STAR.x, STAR.y, STAR.z); world.add(star);
  const starGlass = new THREE.MeshStandardMaterial({ color: '#c8b078', emissive: '#ffd060', emissiveIntensity: 0.0, roughness: 0.3, metalness: 0.3, transparent: true, opacity: 0.85 });
  const starFrame = std('#2a2a2e', 0.5, 0.8);
  { const m = add(star, starGeometry(2.6, 1.1, 0.35), starGlass, 0, 0, 0); m.castShadow = false; keep.push(m); const fr = add(star, starGeometry(2.75, 1.17, 0.18), starFrame, 0, 0, -0.12); fr.castShadow = false; keep.push(fr); }
  const starBulbs: THREE.Vector3[] = [];
  for (let k = 0; k < 10; k++) {
    const a0 = (k / 10) * Math.PI * 2, a1 = ((k + 1) / 10) * Math.PI * 2;
    const r0 = k % 2 ? 1.17 : 2.75, r1 = k % 2 ? 2.75 : 1.17;
    for (let j = 0; j < 6; j++) { const t = j / 6; starBulbs.push(new THREE.Vector3(Math.sin(a0) * r0 * (1 - t) + Math.sin(a1) * r1 * t, Math.cos(a0) * r0 * (1 - t) + Math.cos(a1) * r1 * t, 0.22)); }
  }
  const starBulbMat = new THREE.MeshBasicMaterial({ color: '#4a4030', toneMapped: false });
  const starBulbMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 6, 5), starBulbMat, starBulbs.length);
  starBulbs.forEach((p, i) => starBulbMesh.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y, p.z)));
  star.add(starBulbMesh); keep.push(starBulbMesh);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: '#ffd878', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.scale.set(14, 14, 1); star.add(halo);
  const starLight = new THREE.PointLight('#ffd890', 0, 70, 1.4); starLight.position.set(0, -1, 0); star.add(starLight);

  // ------------------------------------------------------------ lights
  // Warm street lamps: real point lights on computers (the closest ones), only glowing bulbs on phones.
  const lamps: THREE.PointLight[] = [];
  const maxLights = opts.low ? 0 : 10;
  for (let i = 0; i < Math.min(maxLights, lampLights.length); i++) {
    const l = new THREE.PointLight('#ffc27a', 7, 16, 1.7); world.add(l); lamps.push(l);
  }
  // A warm glow on the long table and a cold moonlight over the snow.
  const tableLight = opts.low ? null : new THREE.PointLight('#ffb870', 6, 16, 1.6);
  if (tableLight) { tableLight.position.set(0, 3.0, 2); world.add(tableLight); }

  if (real) fitSurfaces(world);
  batchStatic(statics, keep);

  // ------------------------------------------------------------ people
  const npcs: Npc[] = [];
  const seatLift = (seat?: boolean) => (real && seat ? 0.06 : 0);
  for (const s of SCENES) {
    const people = [{ ...s.npc, pose: s.pose, mood: s.mood, look: s.look, main: true }, ...(s.extras ?? []).map(e => ({ ...e, main: false }))];
    for (const p of people) {
      const anyP = p as typeof p & { seat?: boolean; y?: number };
      const person = makePerson(p.look as Look, p.pose, { seat: anyP.seat, mood: p.mood });
      person.root.position.set(p.x, (anyP.y ?? 0) + seatLift(anyP.seat), p.z); person.root.rotation.y = p.heading;
      world.add(person.root);
      npcs.push({ person, scene: s.id, main: p.main, x: p.x, z: p.z, y: anyP.y ?? 0, heading: p.heading, baseMood: p.mood ?? 'neutral', seated: Boolean(anyP.seat) || p.pose === 'sit', body: (p.look as Look).body, seed: npcs.length * 31 + 7 });
    }
  }
  let kid = 0;
  const crowd = (list: typeof CROWD, talk: boolean) => list.forEach((c, i) => {
    const any = c as typeof c & { seat?: boolean; y?: number; mood?: string; child?: boolean };
    const pool = c.x < 0 ? WINTER : SUMMER;
    const look = talk ? CROWD_LOOKS[i] : any.child ? { ...KIDS[kid++ % KIDS.length] } : { ...pool[i % pool.length], seed: 500 + i * 7 };
    const person = makePerson(look, c.pose, { seat: any.seat, mood: any.mood });
    person.root.position.set(c.x, (any.y ?? 0) + seatLift(any.seat), c.z); person.root.rotation.y = c.heading;
    if (any.child) {
      // The children of the posada each carry a candle in a paper cup.
      const candle = new THREE.Group(); candle.position.set(0.18, 0.75, 0.22); person.root.add(candle);
      add(candle, C(0.04, 0.035, 0.1, 8), white).castShadow = false;
      const fl = add(candle, new THREE.ConeGeometry(0.02, 0.06, 6), glowMat('#ffb040', 3), 0, 0.09, 0); fl.castShadow = false; anim.flames.push(fl);
    }
    world.add(person.root);
    npcs.push({ person, x: c.x, z: c.z, y: any.y ?? 0, heading: c.heading, baseMood: any.mood ?? 'neutral', seated: Boolean(any.seat), talk: talk ? String(i) : undefined, key: talk ? undefined : `navidad-${i}`, body: look.body, seed: (talk ? 300 : 500) + i });
  });
  crowd(CROWD, true);
  crowd(FILLERS, false);
  const movers: Mover[] = [];
  WALKERS.forEach((walker, i) => {
    const person = makePerson(walker.look as Look, 'stand', {});
    if ((walker as Walker & { carry?: boolean }).carry) {
      // A folding chair carried to the long table.
      const ch = new THREE.Group(); ch.position.set(0, 0.95, 0.32); ch.rotation.x = -0.2; person.root.add(ch);
      add(ch, B(0.44, 0.04, 0.4), darkWood, 0, 0, 0).castShadow = false; add(ch, B(0.44, 0.4, 0.04), darkWood, 0, 0.2, -0.2).castShadow = false;
    }
    world.add(person.root);
    movers.push({ walker, person, offset: i * 13.7, x: walker.path[0][0], z: walker.path[0][1], body: (walker.look as Look).body, seed: 900 + i * 3, key: `paseo-${i}` });
  });

  const spots = SCENES.map(s => { const spot = buildSpot(s.id, s.spot.x, s.spot.z); world.add(spot.group); return spot; });

  // ------------------------------------------------------------ the sky
  const sky = new THREE.Group(); sky.name = 'cielo'; scene.add(sky);
  const dome = skyDome(); sky.add(dome.dome);
  // Stars on the dome (they travel with the camera).
  {
    const n = opts.low ? 500 : 1400, pos = new Float32Array(n * 3), r = random(1951);
    for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, y = 0.08 + r() * 0.92, rr = Math.sqrt(1 - y * y) * SKY_R * 0.95; pos.set([Math.cos(a) * rr, y * SKY_R * 0.95, Math.sin(a) * rr], i * 3); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: dot, color: '#dfe8ff', size: 2.2, sizeAttenuation: false, transparent: true, depthWrite: false, fog: false }));
    pts.renderOrder = -3; pts.frustumCulled = false; sky.add(pts);
  }
  // A big pale moon over the winter side.
  { const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: '#eef4ff', transparent: true, depthWrite: false, fog: false })); moon.position.set(-220, 160, -200); moon.scale.set(36, 36, 1); moon.renderOrder = -3; sky.add(moon); }
  // Far rooftops of the city all round, a dark silhouette with lit windows.
  {
    const r = random(7), n = opts.low ? 26 : 48;
    const sil = new THREE.MeshBasicMaterial({ color: '#0e1220', fog: false });
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, h = 18 + r() * 40, w = 30 + r() * 40, rad = 260 + r() * 40;
      const b = new THREE.Mesh(B(w, h, 12), sil); b.position.set(Math.sin(a) * rad, h / 2 - 2, Math.cos(a) * rad); b.lookAt(0, h / 2, 0); b.renderOrder = -2; sky.add(b);
    }
  }

  // ------------------------------------------------------------ snow and fireflies
  // Flakes fall around the camera, but only where x < 0: the winter side.
  const FLAKES = opts.low ? 700 : 2200;
  const flakePos = new Float32Array(FLAKES * 3);
  const flakes = Array.from({ length: FLAKES }, () => ({ x: -rnd() * 30, y: rnd() * 16, z: (rnd() - 0.5) * 60, v: 0.6 + rnd() * 0.8, p: rnd() * 6 }));
  const flakeGeo = new THREE.BufferGeometry(); flakeGeo.setAttribute('position', new THREE.BufferAttribute(flakePos, 3));
  const flakeMat = new THREE.PointsMaterial({ map: dot, color: '#ffffff', size: 0.12, transparent: true, depthWrite: false, opacity: 0.9 });
  const snowPts = new THREE.Points(flakeGeo, flakeMat); snowPts.frustumCulled = false; world.add(snowPts);
  // Fireflies drifting over the summer yards.
  const FLIES = opts.low ? 60 : 180;
  const flyPos = new Float32Array(FLIES * 3);
  const flies = Array.from({ length: FLIES }, () => ({ x: 9.5 + rnd() * 14, y: 0.4 + rnd() * 2.2, z: -46 + rnd() * 96, p: rnd() * 10 }));
  const flyGeo = new THREE.BufferGeometry(); flyGeo.setAttribute('position', new THREE.BufferAttribute(flyPos, 3));
  const flyMat = new THREE.PointsMaterial({ map: dot, color: '#d8ff7a', size: 0.16, transparent: true, depthWrite: false, opacity: 0.85, blending: THREE.AdditiveBlending });
  const flyPts = new THREE.Points(flyGeo, flyMat); flyPts.frustumCulled = false; world.add(flyPts);

  // ------------------------------------------------------------ fireworks at midnight
  const SPARKS = opts.low ? 600 : 1800;
  const sparkPos = new Float32Array(SPARKS * 3), sparkCol = new Float32Array(SPARKS * 3);
  const sparks = Array.from({ length: SPARKS }, () => ({ x: 0, y: -50, z: 0, vx: 0, vy: 0, vz: 0, life: 0 }));
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkCol, 3));
  const sparkMat = new THREE.PointsMaterial({ map: dot, size: 0.6, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const sparkPts = new THREE.Points(sparkGeo, sparkMat); sparkPts.frustumCulled = false; world.add(sparkPts);
  let boomFn: (k: number) => void = () => {};
  let nextBurst = 0, sparkAt = 0, flashK = 0, flashAt = -10;
  const FIRE_COLORS = ['#ff4a4a', '#ffd040', '#4aa8ff', '#7aff6a', '#ff7ae0', '#ffffff'];
  function burst(t: number) {
    const cx = 10 + rnd() * 30, cy = 22 + rnd() * 14, cz = -70 - rnd() * 30;
    const col = new THREE.Color(FIRE_COLORS[Math.floor(rnd() * FIRE_COLORS.length)]);
    const n = opts.low ? 120 : 260;
    for (let i = 0; i < n; i++) {
      const s = sparks[sparkAt]; sparkAt = (sparkAt + 1) % SPARKS;
      const u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, r = Math.sqrt(1 - u * u), sp = 7 + rnd() * 3;
      s.x = cx; s.y = cy; s.z = cz; s.vx = r * Math.cos(a) * sp; s.vy = u * sp; s.vz = r * Math.sin(a) * sp; s.life = 1.6 + rnd() * 0.8;
      const i3 = ((sparkAt + SPARKS - 1) % SPARKS) * 3; sparkCol[i3] = col.r; sparkCol[i3 + 1] = col.g; sparkCol[i3 + 2] = col.b;
    }
    flashAt = t; flashK = 0.5 + rnd() * 0.5;
    boomFn(flashK);
  }

  // ------------------------------------------------------------ speech bubbles
  const bubbles: { sprite: THREE.Sprite; until: number; npc: Npc | Mover }[] = [];
  let nextBubble = 3, clockNow = 0;
  function say(who: Npc | Mover, text: string, seconds = 3.6, yell = false) {
    const old = bubbles.findIndex(b => b.npc === who);
    if (old >= 0) { const b = bubbles[old]; b.sprite.removeFromParent(); (b.sprite.material as THREE.SpriteMaterial).map?.dispose(); b.sprite.material.dispose(); bubbles.splice(old, 1); }
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleTexture(text, yell), transparent: true, depthTest: true, toneMapped: false }));
    sprite.scale.set(2.2, 0.55, 1);
    world.add(sprite);
    bubbles.push({ sprite, until: clockNow + seconds, npc: who });
  }
  function setSceneMood(id: string | null, mood: string | null) {
    for (const npc of npcs) if (npc.scene) setMood(npc.person, id && mood && npc.scene === id && npc.main ? mood : npc.baseMood);
  }

  // ------------------------------------------------------------ the night
  let k = 0, wishAt = 0, wish = -1;
  function applySky() {
    (dome.material.uniforms.uNight as { value: number }).value = Math.min(1, k);
    const lit = k >= 2;
    starGlass.emissiveIntensity = lit ? 2.6 : 0.0;
    starBulbMat.color.set(lit ? '#fff4c0' : '#4a4030');
    (halo.material as THREE.SpriteMaterial).opacity = lit ? 0.75 : 0;
    starLight.intensity = lit ? 26 : 0;
    if (scene.fog) { const fog = scene.fog as THREE.Fog; fog.color.set(k < 0.3 ? '#2a3050' : '#141a30'); fog.far = 140 - Math.min(1, k) * 30; }
    if (!lit && screenMat && wish !== -1) { wish = -1; screenMat.map?.dispose(); screenMat.map = screenTexture('Calle de la Estrella', 'Nochebuena 2026'); }
  }
  applySky();
  function setSky(phase: number) { k = Number.isFinite(phase) ? Math.max(0, Math.min(2, phase)) : 0; applySky(); }

  function bodies(): Body[] {
    const out: Body[] = [];
    for (const n of npcs) out.push({ x: n.x, z: n.z, who: n });
    for (const m of movers) out.push({ x: m.x, z: m.z, who: m });
    return out;
  }

  const wp = new THREE.Vector3();
  const far = opts.low ? 34 : 52;
  let farTick = 0, lampTick = 0;
  function animate(t: number, dt: number, px: number, pz: number, camera: THREE.Camera) {
    clockNow = t;
    sky.position.copy(camera.position);
    for (const spot of spots) {
      spot.gem.position.y = 2.3 + Math.sin(t * 2 + spot.group.position.x) * 0.12;
      spot.gem.rotation.y += dt * 1.5;
      spot.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.03);
    }
    for (let i = 0; i < anim.flames.length; i++) { const fl = anim.flames[i]; fl.scale.set(1, 0.75 + Math.sin(t * (9 + i * 2.3) + i) * 0.25, 1); }
    if (anim.pinata) anim.pinata.rotation.z = Math.sin(t * 1.3) * 0.15;
    for (const tail of anim.tails) tail.rotation.y = Math.sin(t * 6) * 0.5;
    anim.steam.forEach((s, i) => { const k2 = ((t * 0.4 + i / 3) % 1); s.position.y = 1.25 + k2 * 0.8; (s.material as THREE.MeshBasicMaterial).opacity = 0.2 * (1 - k2); s.scale.setScalar(1 + k2 * 1.5); });
    // The closest street lamps get the real lights.
    if (lamps.length && lampTick++ % 20 === 0) {
      const sorted = lampLights.slice().sort((a, b) => Math.hypot(a[0] - px, a[2] - pz) - Math.hypot(b[0] - px, b[2] - pz));
      lamps.forEach((l, i) => { const p = sorted[i]; if (p) l.position.set(p[0], p[1], p[2]); });
    }
    // The bulbs twinkle a little (a slow shimmer on the whole garland).
    (bulbMesh.material as THREE.MeshBasicMaterial).color.setScalar(0.85 + Math.sin(t * 2.2) * 0.15);
    // Snow on the winter side, around the camera.
    const cx = camera.position.x, cz = camera.position.z;
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y -= f.v * dt; f.x += Math.sin(t * 0.7 + f.p) * 0.12 * dt;
      if (f.y < 0 || f.x > -0.05 || Math.abs(f.z - cz) > 30) { f.y = 10 + rnd() * 6; f.x = Math.min(-0.1, cx + (rnd() - 0.5) * 50); if (f.x > -0.1) f.x = -0.1 - rnd() * 20; f.z = cz + (rnd() - 0.5) * 60; }
      flakePos[i * 3] = f.x; flakePos[i * 3 + 1] = f.y; flakePos[i * 3 + 2] = f.z;
    }
    flakeGeo.attributes.position.needsUpdate = true;
    for (let i = 0; i < flies.length; i++) {
      const f = flies[i];
      flyPos[i * 3] = f.x + Math.sin(t * 0.5 + f.p) * 0.8; flyPos[i * 3 + 1] = f.y + Math.sin(t * 0.9 + f.p * 2) * 0.3; flyPos[i * 3 + 2] = f.z + Math.cos(t * 0.4 + f.p) * 0.8;
    }
    flyGeo.attributes.position.needsUpdate = true;
    flyMat.opacity = 0.55 + Math.sin(t * 3) * 0.3;
    // Midnight: the screen shows the wishes one after another, fireworks over the far end of summer.
    if (k >= 2) {
      if (t > wishAt && screenMat) {
        wishAt = t + 4.5; wish = (wish + 1) % WISHES.length;
        screenMat.map?.dispose(); screenMat.map = screenTexture(WISHES[wish], wish < 2 ? 'SpanishCue' : 'Deseos de SpanishCue'); screenMat.needsUpdate = true;
      }
      if (t > nextBurst) { burst(t); nextBurst = t + 0.9 + rnd() * 1.6; }
    }
    let live = false;
    for (let i = 0; i < SPARKS; i++) {
      const s = sparks[i];
      if (s.life > 0) {
        live = true;
        s.life -= dt; s.vy -= 4.5 * dt; s.vx *= 0.985; s.vy *= 0.985; s.vz *= 0.985;
        s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
        sparkPos[i * 3] = s.x; sparkPos[i * 3 + 1] = s.y; sparkPos[i * 3 + 2] = s.z;
        if (s.life <= 0) sparkPos[i * 3 + 1] = -50;
      }
    }
    if (live) { sparkGeo.attributes.position.needsUpdate = true; sparkGeo.attributes.color.needsUpdate = true; }
    const fa = t - flashAt;
    (dome.material.uniforms.uFlash as { value: number }).value = fa < 0.6 ? flashK * (1 - fa / 0.6) * 0.6 : 0;
    // The Star breathes once it is lit.
    if (k >= 2) { starGlass.emissiveIntensity = 2.4 + Math.sin(t * 2) * 0.4; halo.scale.setScalar(13 + Math.sin(t * 2) * 1.2); }
    // People who walk.
    for (const m of movers) {
      const at = walkerAt(m.walker, t + m.offset);
      m.x = at.x; m.z = at.z; m.moving = at.moving; m.heading = at.heading;
      m.person.root.position.set(at.x, 0.02, at.z);
      m.person.root.rotation.y = at.heading;
      animatePerson(m.person, dt, at.moving ? m.walker.speed : 0, false);
    }
    farTick++;
    for (const npc of npcs) {
      const d = Math.max(Math.abs(npc.x - px), Math.abs(npc.z - pz));
      npc.person.root.visible = d < far;
      const kids = npc.person.root.children.length;
      if (d > 24 && kids === npc.kids && (farTick + npc.seed) % 30 !== 0) continue;
      npc.kids = kids;
      animatePerson(npc.person, d > 24 ? 0 : dt, 0, talking.has(npc.person));
    }
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.npc.person.root.getWorldPosition(wp); world.worldToLocal(wp); b.sprite.position.set(wp.x, wp.y + 2.25, wp.z);
      if (t > b.until) { b.sprite.removeFromParent(); (b.sprite.material as THREE.SpriteMaterial).map?.dispose(); b.sprite.material.dispose(); bubbles.splice(i, 1); }
    }
    if (t > nextBubble) {
      nextBubble = t + 2.5 + Math.random() * 3;
      const pool = [...npcs.filter(n => !n.main), ...movers].filter(n => { const dd = Math.hypot(n.x - px, n.z - pz); return dd > 1.5 && dd < 11; });
      if (pool.length && bubbles.length < 2) {
        const npc = pool[Math.floor(Math.random() * pool.length)];
        if (!bubbles.some(b => b.npc === npc)) say(npc, CHATTER[Math.floor(Math.random() * CHATTER.length)]);
      }
    }
  }

  void BOUNDS;
  return { npcs, movers, spots, animate, setSceneMood, setSky, bodies, say, onBoom: (fn) => { boomFn = fn; } };
}

// A flat five-pointed star, extruded.
function starGeometry(outer: number, inner: number, depth: number) {
  const shape = new THREE.Shape();
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2, r = k % 2 ? inner : outer;
    const x = Math.sin(a) * r, y = Math.cos(a) * r;
    if (k === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

// The big screen of the plaza: a dark blue panel with a line of text.
function screenTexture(text: string, small: string) {
  const t = canvas(1024, 384, ctx => {
    const g = ctx.createLinearGradient(0, 0, 0, 384); g.addColorStop(0, '#0e1a3a'); g.addColorStop(1, '#1a0e2a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1024, 384);
    ctx.fillStyle = '#ffd878'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '600 28px Arial, sans-serif'; ctx.fillText(small, 512, 52);
    const words = text.split(' '); const lines: string[] = []; let line = '';
    ctx.font = `700 ${text.length > 60 ? 40 : text.length > 30 ? 52 : 70}px Georgia, serif`;
    for (const w of words) { const next = line ? `${line} ${w}` : w; if (ctx.measureText(next).width > 940) { lines.push(line); line = w; } else line = next; }
    if (line) lines.push(line);
    ctx.fillStyle = '#ffffff';
    const size = text.length > 60 ? 46 : text.length > 30 ? 58 : 76;
    lines.forEach((l, i) => ctx.fillText(l, 512, 210 + (i - (lines.length - 1) / 2) * size));
  });
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
