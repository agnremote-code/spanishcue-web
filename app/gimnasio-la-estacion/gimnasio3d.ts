// Gimnasio La Estación · the old Estación del Norte of Monteclaro (1912) in
// three.js on the first Monday of 2027. A great iron-and-glass railway shed:
// red brick walls with tall arched windows, riveted cast-iron columns, an
// arched glass roof on iron ribs, the big station clock over the old ticket
// windows (now the reception) and the split-flap departures board, whose rows
// now show the clients' goals and flip as the day is played. On the floor of
// the hall: treadmills facing the board, squat racks, press benches, the big
// mirror, the mats, andén uno, the running track beside the rails of track
// four and, on them, the 1925 steam locomotive «Rosalía» turned into a
// climbing wall. Under the iron gallery: the ring in the old left-luggage
// hall, the canteen with its smoothies, the changing rooms in the old waiting
// room, the pulley machine and the broken lift; on it, the station master's
// office, physio, yoga, cycling and the balcony. The light through the glass
// roof goes from the January dawn to the evening lamps. Everything solid
// comes from layout.mjs, so what you see is what you bump into.
import * as THREE from 'three';
import { batchStatic, canvas, random } from '../noche-abierta/build3d';
import { addBlobShadow, animatePerson, createPerson, setMood, setPose, type Look, type Person } from '../noche-abierta/people3d';
import { fitSurfaces, surface } from '../mundo-real/real3d';
import {
  ALTILLO_Y, ANDEN, BALCONY, BOARD, CHATTER, CICLO, CLOCK, COLUMN_Z, CROWD, FILLERS, FURNITURE, GALLERY, LIFTS, LOCO, RAILS_X, ROOF, SCENES, STAIRS, TRACK, WALKERS, WALLS, YOGA,
  walkerAt, type Floor, type Walker,
} from './layout.mjs';

export type Npc = { person: Person; floor: Floor; scene?: string; main?: boolean; x: number; z: number; y: number; heading: number; baseMood: string; seated?: boolean; talk?: string; key?: string; body?: string; seed: number; angryUntil?: number; kids?: number; hanging?: boolean };
export type Mover = { walker: Walker; floor: Floor; person: Person; offset: number; x: number; z: number; moving?: boolean; body?: string; seed: number; key: string; angryUntil?: number; heading?: number };
export type Spot = { id: string; floor: Floor; group: THREE.Group; ring: THREE.Mesh; gem: THREE.Mesh; material: THREE.MeshBasicMaterial };
export type Body = { x: number; z: number; radius?: number; who: Npc | Mover };
export type BoardRow = { time: string; text: string };
export type Gimnasio = {
  npcs: Npc[];
  movers: Mover[];
  spots: Spot[];
  animate: (t: number, dt: number, px: number, pz: number, floor: Floor, camera: THREE.Camera) => void;
  setSceneMood: (id: string | null, mood: string | null) => void;
  /** 0 at seven (dawn), 1 the last circle before the final class (dusk), 2 the evening (lamps). */
  setDay: (phase: number) => void;
  /** The hands of the big station clock. */
  setClock: (hhmm: string) => void;
  /** The rows of the departures board; `fresh` is the row that flips now. */
  setBoard: (rows: BoardRow[], fresh: number | null, whole: boolean) => void;
  bodies: (floor: Floor) => Body[];
  say: (who: Npc | Mover, text: string, seconds?: number, yell?: boolean) => void;
};

export const talking = new WeakSet<Person>();
export const yOf = (floor: string) => (floor === 'altillo' ? ALTILLO_Y : 0);

// ---------------------------------------------------------------- the day
// The light of a January Monday in Monteclaro: dark at seven (the lamps are
// on), sunrise about half past eight, the low winter sun crossing the glass
// roof from east to west, sunset about six, night at seven and after.
export type DayLight = { sun: THREE.Color; sunK: number; dir: THREE.Vector3; hemiSky: THREE.Color; hemiGround: THREE.Color; hemiK: number; skyTop: THREE.Color; skyLow: THREE.Color; lamps: number; windows: THREE.Color };
export function dayLight(phase: number): DayLight {
  const p = Number.isFinite(phase) ? Math.max(0, Math.min(2, phase)) : 0;
  const hour = p <= 1 ? 7 + 12 * p : 19 + 2 * (p - 1);
  const rise = 8.4, set = 18.1;
  const t = Math.max(0, Math.min(1, (hour - rise) / (set - rise)));
  const e = hour > rise && hour < set ? Math.sin(Math.PI * t) : -Math.min(1, Math.min(Math.abs(hour - rise), Math.abs(hour - set)) / 1.5);
  const up = Math.max(0, e), low = 1 - Math.min(1, up * 2.2);
  const az = Math.PI * t;
  const elev = 0.12 + up * 0.55;
  const dir = new THREE.Vector3(Math.cos(az), elev * 1.6 + 0.2, Math.sin(az) * 0.9 + 0.35).normalize();
  const night = Math.max(0, -e);
  const sun = new THREE.Color('#ffd2a0').lerp(new THREE.Color('#fff4e4'), Math.min(1, up * 1.8));
  const skyTop = new THREE.Color('#0b1224').lerp(new THREE.Color('#4a78b8'), up > 0 ? Math.min(1, 0.35 + up) : 0.25 * (1 - night));
  const skyLow = new THREE.Color('#1a1828').lerp(new THREE.Color('#e8a070'), (1 - night) * low).lerp(new THREE.Color('#c4d6e6'), up * 1.2 > 1 ? 1 : up * 1.2);
  return {
    sun, sunK: up > 0 ? 0.6 + up * 2.0 : 0.15 * (1 - night),
    dir,
    hemiSky: skyTop.clone().lerp(new THREE.Color('#ffffff'), 0.45), hemiGround: new THREE.Color('#5a4030'),
    hemiK: 0.35 + up * 0.55,
    skyTop, skyLow,
    lamps: up > 0.3 ? 0.55 : 1,
    windows: skyLow.clone().lerp(skyTop, 0.4).multiplyScalar(0.6 + up * 0.9),
  };
}

// ---------------------------------------------------------------- helpers
const MATS = new Map<string, THREE.MeshStandardMaterial>();
// One material per colour, so the static batches merge every piece that shares it.
const std = (color: string, roughness = 0.85, metalness = 0, extra: THREE.MeshStandardMaterialParameters = {}) => {
  const key = `${color}|${roughness}|${metalness}|${JSON.stringify(extra)}`;
  let m = MATS.get(key);
  if (!m) { m = new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra }); MATS.set(key, m); }
  return m;
};
const B = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const C = (rt: number, rb: number, h: number, s = 14) => new THREE.CylinderGeometry(rt, rb, h, s);
function add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0, ry = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}
const flat = (m: THREE.Mesh) => { m.castShadow = false; return m; };
function sign(text: string, bg = '#1a1a22', fg = '#f4e8c8', w = 512, h = 128, font = 'Georgia, serif') {
  return canvas(w, h, ctx => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = fg; ctx.lineWidth = 5; ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const lines = text.split('\n');
    const size = Math.round(h * (lines.length > 1 ? 0.3 : 0.42));
    ctx.font = `700 ${size}px ${font}`;
    lines.forEach((line, i) => ctx.fillText(line, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.15 + 2, w - 30));
  });
}
function signMat(text: string, bg?: string, fg?: string, w?: number, h?: number, font?: string, glow = 0) {
  const map = sign(text, bg, fg, w, h, font);
  return new THREE.MeshStandardMaterial({ map, roughness: 0.6, ...(glow ? { emissive: '#ffffff', emissiveMap: map, emissiveIntensity: glow } : {}) });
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

// ---------------------------------------------------------------- people
function makePerson(look: Look, pose: string, opts: { seat?: boolean; mood?: string }) {
  const person = createPerson(look, false);
  person.root.userData.person = true; // the no-ghost QA check finds people by this tag
  setPose(person, pose, Boolean(opts.seat) || pose === 'sit' || pose === 'bike');
  if (opts.mood) setMood(person, opts.mood);
  addBlobShadow(person, 0.8);
  return person;
}
const Lk = (skin: string, age: string, body: string, hairStyle: string, hairColor: string, top: string, topColor: string, bottom: string, bottomColor: string, extras: string[] = [], seed = 0, build?: string): Look =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras, seed, ...(build ? { build } : {}) });
// The seventeen regulars who talk, in the order of CROWD, REGULARS and invitados.mjs.
const CROWD_LOOKS: Look[] = [
  Lk('#e8c0a0', 'young', 'f', 'ponytail', '#6a3a1a', 'jacket', '#1f3a5a', 'pants', '#1a1a22', ['earrings'], 401), // Nerea
  Lk('#dcae88', 'old', 'm', 'bald', '#d8d8d8', 'coat', '#2a2a3a', 'pants', '#2a2a2a', ['mustache', 'glasses'], 402), // Don Fermín
  Lk('#c99468', 'old', 'f', 'bob', '#e8e8e8', 'tshirt', '#e8c020', 'pants', '#2a2a30', [], 403, 'slim'), // Yolanda
  Lk('#a8724e', 'adult', 'm', 'short', '#2a2a2a', 'uniform', '#3a5a6a', 'pants', '#2a3a4a', [], 404), // Iván
  Lk('#b9825c', 'adult', 'f', 'curly', '#120d0b', 'tshirt', '#c0306a', 'pants', '#1a1a22', [], 405), // Mariela
  Lk('#8d5a3c', 'adult', 'm', 'buzz', '#2a2a2a', 'tshirt', '#1a1a1a', 'shorts', '#2a2a2a', ['mustache'], 406, 'athletic'), // Lorenzo
  Lk('#f0d6c0', 'adult', 'f', 'ponytail', '#c89050', 'tshirt', '#3a8a5a', 'shorts', '#1a1a22', ['cap'], 407, 'slim'), // Begoña
  Lk('#5a3a28', 'young', 'm', 'short', '#120d0b', 'jacket', '#d84a1a', 'pants', '#2a2a2a', ['backpack', 'phone'], 408), // Wilmer
  Lk('#c48f69', 'adult', 'f', 'braids', '#2a1a12', 'tshirt', '#e85a2a', 'pants', '#2a2a40', [], 409, 'athletic'), // Celeste
  Lk('#e2b896', 'elderly', 'm', 'short', '#e8e8e8', 'sweater', '#6a5a3a', 'pants', '#3a3028', ['glasses'], 410), // Don Anselmo
  Lk('#dcae88', 'young', 'm', 'curly', '#2a1a12', 'hoodie', '#6a6a6a', 'shorts', '#1a1a22', ['headphones'], 411), // Rubén
  Lk('#e8c0a0', 'young', 'f', 'bun', '#1a1210', 'tshirt', '#1a1a22', 'pants', '#1a1a22', [], 412, 'slim'), // Alba
  Lk('#c99468', 'adult', 'm', 'short', '#2a1a12', 'scrubs', '#2a6a8a', 'pants', '#2a6a8a', [], 413), // Óliver
  Lk('#e2b896', 'adult', 'f', 'long', '#5a3a1a', 'tshirt', '#8ab8a0', 'pants', '#3a3a4a', [], 414, 'slim'), // Inma
  Lk('#b9825c', 'adult', 'm', 'short', '#120d0b', 'tshirt', '#e8d020', 'shorts', '#1a1a22', [], 415), // Jonathan
  Lk('#f0d6c0', 'elderly', 'f', 'bun', '#e8e8e8', 'coat', '#7a3a5a', 'skirt', '#2a2a2a', ['glasses', 'earrings'], 416), // Doña Pura
  Lk('#ecc9a8', 'young', 'm', 'short', '#120d0b', 'jacket', '#3a3a4a', 'jeans', '#24304a', ['backpack', 'phone'], 417), // Kenji
];
// Members training: tank tops, leggings, tracksuits, caps.
const SPORT: Look[] = [
  Lk('#c99468', 'young', 'f', 'ponytail', '#120d0b', 'tshirt', '#2a2a2a', 'pants', '#1a1a22', [], 501, 'slim'),
  Lk('#8d5a3c', 'adult', 'm', 'buzz', '#120d0b', 'tshirt', '#c8202a', 'shorts', '#1a1a22', [], 502, 'athletic'),
  Lk('#e8c0a0', 'young', 'f', 'bun', '#6a2a18', 'tshirt', '#5a8ad8', 'pants', '#2a2a3a', [], 503),
  Lk('#a8724e', 'adult', 'm', 'short', '#2a2a2a', 'hoodie', '#4a4a4a', 'shorts', '#2a2a2a', ['cap'], 504),
  Lk('#5a3a28', 'young', 'm', 'short', '#120d0b', 'tshirt', '#f0f0f0', 'shorts', '#1a1a22', [], 505, 'athletic'),
  Lk('#dcae88', 'adult', 'f', 'long', '#3a2416', 'tshirt', '#e8a020', 'pants', '#1a1a22', [], 506),
  Lk('#c48f69', 'adult', 'm', 'curly', '#2a1a12', 'jacket', '#2a5a4a', 'pants', '#2a2a30', [], 507),
  Lk('#f0d6c0', 'young', 'f', 'ponytail', '#c89050', 'tshirt', '#7a3a8a', 'shorts', '#1a1a22', [], 508, 'slim'),
  Lk('#b9825c', 'adult', 'f', 'curly', '#120d0b', 'tshirt', '#3a8a8a', 'pants', '#2a2a30', [], 509, 'heavy'),
  Lk('#e2b896', 'adult', 'm', 'short', '#5a3a1a', 'tshirt', '#3a3a8a', 'shorts', '#2a2a2a', ['beard'], 510),
];
// Los Madrugadores: twelve retirees who train at half past seven since 2016.
const OLD: Look[] = [
  Lk('#e2b896', 'old', 'f', 'bob', '#e8e8e8', 'tshirt', '#e85a5a', 'pants', '#2a2a40', ['glasses'], 601),
  Lk('#a8724e', 'old', 'm', 'bald', '#c8c8c8', 'jacket', '#2a4a8a', 'pants', '#2a2a2a', ['mustache'], 602),
  Lk('#c99468', 'elderly', 'f', 'bun', '#e8e8e8', 'jacket', '#8a2a5a', 'pants', '#1a1a22', [], 603),
  Lk('#8d5a3c', 'old', 'm', 'short', '#d8d8d8', 'tshirt', '#e8e8e8', 'shorts', '#2a2a2a', ['cap'], 604),
  Lk('#f0d6c0', 'old', 'f', 'curly', '#d8d8d8', 'jacket', '#3a7a5a', 'pants', '#2a2a30', ['earrings'], 605),
  Lk('#dcae88', 'elderly', 'm', 'bald', '#e8e8e8', 'jacket', '#6a6a6a', 'pants', '#2a2a2a', ['glasses'], 606),
  Lk('#c48f69', 'old', 'm', 'short', '#c8c8c8', 'sweater', '#6a3a2a', 'pants', '#3a3028', [], 607),
];

// ---------------------------------------------------------------- spots
function buildSpot(id: string, floor: Floor, x: number, z: number, color = '#ffffff'): Spot {
  const group = new THREE.Group();
  group.position.set(x, yOf(floor) + 0.04, z);
  const material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.18, 48), material);
  ring.rotation.x = -Math.PI / 2;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.98, 48), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.14, depthWrite: false, toneMapped: false }));
  disc.rotation.x = -Math.PI / 2;
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11), material);
  gem.position.y = 2.3;
  group.add(ring, disc, gem);
  return { id, floor, group, ring, gem, material };
}

// ---------------------------------------------------------------- the sky over the glass
function skyDome() {
  const material = new THREE.ShaderMaterial({
    uniforms: { uTop: { value: new THREE.Color('#0b1224') }, uLow: { value: new THREE.Color('#1a1828') }, uSun: { value: new THREE.Vector3(1, 0.3, 0.3) }, uSunK: { value: 0 } },
    vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 vDir; uniform vec3 uTop; uniform vec3 uLow; uniform vec3 uSun; uniform float uSunK;
      void main() {
        float h = clamp(vDir.y, 0.0, 1.0);
        vec3 col = mix(uLow, uTop, pow(h, 0.5));
        float s = max(dot(normalize(vDir), normalize(uSun)), 0.0);
        col += vec3(1.0, 0.85, 0.6) * (pow(s, 64.0) * 1.6 + pow(s, 6.0) * 0.25) * uSunK;
        gl_FragColor = vec4(col, 1.0);
      }`,
    side: THREE.BackSide, depthWrite: false, fog: false,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), material);
  dome.renderOrder = -4; dome.frustumCulled = false;
  return { dome, material };
}

// ---------------------------------------------------------------- the departures board
// A split-flap board: every character on its own little black flap with a
// split across the middle, cream letters, the hour on the left.
const BOARD_W = 2048, BOARD_H = 768;
function drawBoard(ctx: CanvasRenderingContext2D, rows: BoardRow[], fresh: number | null, k: number, whole: boolean, rnd: () => number) {
  ctx.fillStyle = '#121214'; ctx.fillRect(0, 0, BOARD_W, BOARD_H);
  const shown = whole ? rows : rows.slice(-8);
  const offset = rows.length - shown.length;
  const lines = Math.max(whole ? 18 : 9, shown.length + 1);
  const rowH = BOARD_H / lines;
  const cell = Math.min(rowH * 0.62, 34);
  const cols = Math.floor((BOARD_W - 60) / cell);
  const flap = (ch: string, x: number, y: number, h: number, color = '#f4ead0') => {
    ctx.fillStyle = '#26262a'; ctx.fillRect(x + 1, y + 2, cell - 3, h - 4);
    ctx.fillStyle = '#060607'; ctx.fillRect(x + 1, y + h / 2 - 1, cell - 3, 2);
    if (ch !== ' ') { ctx.fillStyle = color; ctx.fillText(ch, x + cell / 2, y + h / 2 + 1); }
  };
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${Math.round(rowH * 0.62)}px "Helvetica Neue", Arial, sans-serif`;
  const header = 'HORA  SALIDAS · METAS DE LOS SOCIOS            ESTACIÓN DEL NORTE';
  for (let c = 0; c < cols; c++) flap(header[c] ?? ' ', 30 + c * cell, 4, rowH * 0.92, '#f2b705');
  const pool = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ0123456789·';
  for (let r = 0; r < lines - 1; r++) {
    const row = shown[r];
    const flipping = row && fresh != null && offset + r === fresh && k < 1;
    const text = row ? `${row.time}  ${row.text.toUpperCase()}` : '';
    const y = (r + 1) * rowH + 2;
    for (let c = 0; c < cols; c++) {
      let ch = text[c] ?? ' ';
      // The flaps of the new row spin and settle from left to right.
      if (flipping && c / Math.max(1, text.length) > k * 1.15 - 0.15) ch = text[c] || rnd() < 0.5 ? pool[Math.floor(rnd() * pool.length)] : ' ';
      flap(ch, 30 + c * cell, y, rowH * 0.92, flipping ? '#ffe9a8' : '#f4ead0');
    }
  }
}

// ---------------------------------------------------------------- the station
export function buildGimnasio(scene: THREE.Scene, opts: { low: boolean; shadows: boolean; real: boolean }): Gimnasio {
  const real = opts.real;
  const world = new THREE.Group();
  world.name = 'estacion-del-norte';
  scene.add(world);
  const statics = new THREE.Group();
  world.add(statics);
  // The gallery: everything on it is placed in gallery coordinates.
  const upper = new THREE.Group();
  upper.position.y = ALTILLO_Y;
  statics.add(upper);
  const keep: THREE.Object3D[] = [];
  const rnd = random(1912);
  const m4 = new THREE.Matrix4();

  // Materials: photographic in realistic mode, plain colours on phones.
  const concrete = real ? surface('concrete_floor_02', '#c8bca8') : std('#a89c88', 0.9);
  const brick = real ? surface('red_brick_03', '#c07a5a') : std('#9a5038', 0.88);
  const stoneTile = real ? surface('large_floor_tiles_02', '#d8ccb4') : std('#c0b49c', 0.9);
  const tiles = real ? surface('floor_tiles_06', '#e8e0d0') : std('#d8d0c0', 0.8);
  const planks = real ? surface('wood_planks', '#a8804e') : std('#8a6a40', 0.8);
  const parquet = real ? surface('laminate_floor_02', '#d8b080') : std('#c09060', 0.7);
  const plaster = real ? surface('plastered_wall_04', '#ece4d4') : std('#e0d8c8', 0.92);
  const tableWood = real ? surface('wood_table_001', '#7a5a3a') : std('#5a3a22', 0.75);
  const plate = real ? surface('metal_plate', '#6a7470', { metalness: 0.5 }) : std('#5a6460', 0.6, 0.5);
  const iron = std('#2c3a36', 0.55, 0.6); // the green-black paint of station ironwork
  const steel = std('#9aa2a8', 0.35, 0.85), chrome = std('#d0d6da', 0.18, 0.95), black = std('#141416', 0.55), rubber = std('#55606a', 0.92);
  const dark = std('#2a2c30', 0.7), white = std('#ecebe6', 0.6), cream = std('#efe6cf', 0.8), red = std('#a8202a', 0.6), brass = std('#c8a048', 0.3, 0.8);
  const leather = std('#1c1c1e', 0.55), blueMat = std('#2a4a7a', 0.9), greyMat = std('#6a6e74', 0.9), wood = std('#8a6038', 0.75), redBag = std('#7a1a1a', 0.5);
  const tartan = std('#a8463a', 0.95), laneWhite = std('#f2efe8', 0.8), yellow = std('#e8c020', 0.7), lockerGreen = std('#5a7468', 0.5, 0.4);
  const glassMat = new THREE.MeshStandardMaterial({ color: '#cfe2ea', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
  const partition = new THREE.MeshStandardMaterial({ color: '#d8e8ec', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.28, depthWrite: false });
  const mirrorMat = new THREE.MeshStandardMaterial({ color: '#dfe6ea', roughness: 0.03, metalness: 1 });
  const windowMat = new THREE.MeshStandardMaterial({ color: '#2a3040', emissive: '#c4d6e6', emissiveIntensity: 0.9, roughness: 0.2 });
  const lampMat = new THREE.MeshStandardMaterial({ color: '#fff4d8', emissive: '#ffd890', emissiveIntensity: 2.0, roughness: 0.4 });
  const faceMat = new THREE.MeshStandardMaterial({ roughness: 0.5, emissive: '#ffffff', emissiveIntensity: 0.1 });

  const H = ROOF.spring, HW = ROOF.half;
  const roofY = (x: number) => H + (ROOF.ridge - H) * Math.sqrt(Math.max(0, 1 - (x / HW) ** 2));

  // ------------------------------------------------------------ the floor
  const ground = add(statics, B(56, 0.2, 100), concrete, 0, -0.1, 0); flat(ground);
  const patch = (x0: number, x1: number, z0: number, z1: number, mat: THREE.Material, y = 0.006, parent: THREE.Object3D = statics) => flat(add(parent, B(x1 - x0, 0.02, z1 - z0), mat, (x0 + x1) / 2, y, (z0 + z1) / 2));
  patch(-13, 18, -26, -6, rubber, 0.008); // the weights floor
  patch(TRACK.x0, TRACK.x1, TRACK.z0, TRACK.z1, tartan, 0.01); // the track on the old platform
  for (const x of [-24.1, -22.6]) patch(x - 0.03, x + 0.03, TRACK.z0, TRACK.z1, laneWhite, 0.022);
  patch(ANDEN.x0, ANDEN.x1, ANDEN.z0, ANDEN.z1, stoneTile, 0.012); // andén uno
  for (const [x0, x1, z0, z1] of [[ANDEN.x0, ANDEN.x1, ANDEN.z0, ANDEN.z0 + 0.25], [ANDEN.x0, ANDEN.x1, ANDEN.z1 - 0.25, ANDEN.z1], [ANDEN.x0, ANDEN.x0 + 0.25, ANDEN.z0, ANDEN.z1], [ANDEN.x1 - 0.25, ANDEN.x1, ANDEN.z0, ANDEN.z1]]) patch(x0, x1, z0, z1, yellow, 0.024);
  // The edge of the old platform along the rails, with its yellow line.
  patch(-20.6, -20.0, TRACK.z0, TRACK.z1, stoneTile, 0.02); patch(-20.15, -20.0, TRACK.z0, TRACK.z1, yellow, 0.03);
  patch(18.4, 25.6, -8, 13, tiles, 0.01); patch(18.4, 25.6, 13, 34, tiles, 0.01); patch(18.4, 25.6, -28, -8, rubber, 0.01);
  // Track four: two rails on their sleepers, the whole length of the hall.
  for (let z = TRACK.z0 + 0.4; z < TRACK.z1; z += 0.72) flat(add(statics, B(2.5, 0.08, 0.24), std('#4a3a2a', 0.95), RAILS_X, 0.04, z));
  for (const s of [-1, 1]) {
    flat(add(statics, B(0.08, 0.12, TRACK.z1 - TRACK.z0), steel, RAILS_X + s * 0.72, 0.1, (TRACK.z0 + TRACK.z1) / 2));
    flat(add(statics, B(0.16, 0.04, TRACK.z1 - TRACK.z0), std('#4a4440', 0.6, 0.5), RAILS_X + s * 0.72, 0.03, (TRACK.z0 + TRACK.z1) / 2));
  }
  // The buffer stop at the north end of track four.
  add(statics, B(2.6, 0.9, 0.5), red, RAILS_X, 0.75, TRACK.z0 - 0.2);
  for (const s of [-1, 1]) add(statics, C(0.18, 0.18, 0.4, 12), black, RAILS_X + s * 0.8, 0.9, TRACK.z0 + 0.2).rotation.x = Math.PI / 2;

  // ------------------------------------------------------------ the brick shed
  const wallH = H;
  const brickWall = (x0: number, x1: number, z0: number, z1: number) => add(statics, B(x1 - x0, wallH, z1 - z0), brick, (x0 + x1) / 2, wallH / 2, (z0 + z1) / 2);
  brickWall(-26.3, -25.7, -48.3, 48.3); brickWall(25.7, 26.3, -48.3, 48.3);
  brickWall(-26.3, 26.3, -48.3, -47.7); brickWall(-26.3, -3, 47.7, 48.3); brickWall(7, 26.3, 47.7, 48.3);
  add(statics, B(10, wallH - 4.2, 0.6), brick, 2, 4.2 + (wallH - 4.2) / 2, 48);
  // A stone cornice where the roof springs.
  for (const s of [-1, 1]) add(statics, B(0.9, 0.4, 96.6), std('#d8ccb0', 0.9), s * 25.75, wallH + 0.2, 0);
  // Tall arched windows in the side walls, full of the light of the day.
  const arch = (x: number, z: number, ry: number, w: number, y0: number, y1: number) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; statics.add(g);
    flat(add(g, new THREE.PlaneGeometry(w, y1 - y0), windowMat, 0, (y0 + y1) / 2, 0));
    flat(add(g, new THREE.CircleGeometry(w / 2, 20, 0, Math.PI), windowMat, 0, y1, 0));
    flat(add(g, B(0.08, y1 - y0 + w / 2, 0.06), iron, 0, (y0 + y1 + w / 2) / 2, 0.02));
    for (let k = 1; k < 4; k++) flat(add(g, B(w, 0.06, 0.06), iron, 0, y0 + (y1 - y0) * k / 4, 0.02));
    flat(add(g, B(w + 0.5, 0.25, 0.3), std('#d8ccb0', 0.9), 0, y0 - 0.12, 0.05));
  };
  for (let z = -42; z <= 42; z += 7) arch(-25.68, z, Math.PI / 2, 2.6, 5.2, 9.6);
  for (let z = -42; z <= 42; z += 7) arch(25.68, z, -Math.PI / 2, 2.2, 7.0, 10.2);
  // Riveted cast-iron pilasters along the walls.
  const rivets: THREE.Vector3[] = [];
  for (let z = -45.5; z <= 45.5; z += 7) for (const s of [-1, 1]) {
    add(statics, B(0.22, wallH, 0.5), iron, s * 25.62, wallH / 2, z);
    for (let y = 0.6; y < wallH; y += 0.45) rivets.push(new THREE.Vector3(s * 25.5, y, z - 0.17), new THREE.Vector3(s * 25.5, y, z + 0.17));
  }
  // The end walls above the brick: a glazed fan of iron and glass under the arch.
  for (const zEnd of [-47.75, 47.75]) {
    const shape = new THREE.Shape();
    shape.moveTo(-HW, 0);
    for (let i = 0; i <= 32; i++) { const x = -HW + (2 * HW * i) / 32; shape.lineTo(x, roofY(x) - H); }
    shape.lineTo(HW, 0); shape.lineTo(-HW, 0);
    const fan = flat(add(statics, new THREE.ShapeGeometry(shape), glassMat, 0, H, zEnd));
    fan.receiveShadow = false;
    for (let x = -24; x <= 24; x += 3) { const h = roofY(x) - H; flat(add(statics, B(0.12, h, 0.12), iron, x, H + h / 2, zEnd)); }
    for (const f of [0.35, 0.7]) for (let i = 0; i < 24; i++) {
      const a0 = Math.PI * i / 24, a1 = Math.PI * (i + 1) / 24;
      const p0 = new THREE.Vector2(-Math.cos(a0) * HW * 0.98, H + (ROOF.ridge - H) * Math.sin(a0) * f), p1 = new THREE.Vector2(-Math.cos(a1) * HW * 0.98, H + (ROOF.ridge - H) * Math.sin(a1) * f);
      const seg = flat(add(statics, B(p0.distanceTo(p1) + 0.05, 0.12, 0.12), iron, (p0.x + p1.x) / 2, (p0.y + p1.y) / 2, zEnd));
      seg.rotation.z = Math.atan2(p1.y - p0.y, p1.x - p0.x);
    }
  }

  // ------------------------------------------------------------ the arched glass roof
  const barrel = new THREE.CylinderGeometry(1, 1, 96, 48, 1, true, Math.PI / 2, Math.PI);
  barrel.rotateX(Math.PI / 2); barrel.scale(HW, ROOF.ridge - H, 1); barrel.translate(0, H, 0);
  const roofGlass = new THREE.Mesh(barrel, glassMat); roofGlass.castShadow = false; roofGlass.receiveShadow = false; roofGlass.renderOrder = 2;
  world.add(roofGlass);
  // Iron ribs every four metres, purlins along the hall, tie rods across it.
  const N = 26;
  const arc = (k: number) => { const a = Math.PI * k / N; return new THREE.Vector2(-Math.cos(a) * HW, H + (ROOF.ridge - H) * Math.sin(a)); };
  for (let z = -46; z <= 46; z += 4) {
    for (let i = 0; i < N; i++) {
      const p0 = arc(i), p1 = arc(i + 1);
      const seg = add(statics, B(p0.distanceTo(p1) + 0.04, z % 12 === 2 ? 0.55 : 0.3, 0.16), iron, (p0.x + p1.x) / 2, (p0.y + p1.y) / 2 - 0.12, z);
      seg.rotation.z = Math.atan2(p1.y - p0.y, p1.x - p0.x); seg.receiveShadow = false;
    }
    if ((z + 46) % 12 === 0) {
      flat(add(statics, C(0.04, 0.04, 2 * HW - 0.4, 6), iron, 0, H + 0.3, z)).rotation.z = Math.PI / 2;
      flat(add(statics, C(0.03, 0.03, ROOF.ridge - H - 0.5, 6), iron, 0, (H + ROOF.ridge) / 2, z));
    }
  }
  for (let i = 1; i < N; i += 2) { const p = arc(i); const purlin = add(statics, B(0.12, 0.16, 96), iron, p.x, p.y - 0.1, 0); purlin.receiveShadow = false; }
  // A raised lantern along the ridge.
  add(statics, B(3.6, 0.15, 94), iron, 0, ROOF.ridge + 0.05, 0).receiveShadow = false;

  // ------------------------------------------------------------ the gallery
  const gw = GALLERY.x1 - GALLERY.x0, gz = (GALLERY.z0 + GALLERY.z1) / 2, gd = GALLERY.z1 - GALLERY.z0;
  add(statics, B(gw, 0.3, gd), iron, (GALLERY.x0 + GALLERY.x1) / 2, ALTILLO_Y - 0.2, gz);
  patch(GALLERY.x0, 25.7, GALLERY.z0, GALLERY.z1, planks, 0.0, upper);
  add(statics, B(BALCONY.x1 - BALCONY.x0, 0.3, BALCONY.z1 - BALCONY.z0), iron, (BALCONY.x0 + BALCONY.x1) / 2, ALTILLO_Y - 0.2, (BALCONY.z0 + BALCONY.z1) / 2);
  patch(BALCONY.x0, BALCONY.x1, BALCONY.z0, BALCONY.z1, planks, 0.0, upper);
  patch(YOGA.x0 + 0.15, 25.6, YOGA.z0 + 0.15, YOGA.z1 - 0.15, parquet, 0.012, upper); // the yoga studio's sprung floor
  patch(CICLO.x0 + 0.15, 25.6, CICLO.z0 + 0.15, CICLO.z1 - 0.15, rubber, 0.012, upper); // the cycling room's rubber floor
  // Girders under the gallery and the fascia with the name of the gym.
  add(statics, B(0.3, 0.7, gd), iron, GALLERY.x0 + 0.15, ALTILLO_Y - 0.6, gz);
  for (let z = GALLERY.z0; z <= GALLERY.z1; z += 3) flat(add(statics, B(gw, 0.35, 0.16), iron, (GALLERY.x0 + GALLERY.x1) / 2, ALTILLO_Y - 0.5, z));
  const fascia = signMat('GIMNASIO LA ESTACIÓN · ESTACIÓN DEL NORTE · 1912', '#1f2a26', '#e8d8a0', 2048, 128, 'Georgia, serif', 0.15);
  flat(add(statics, new THREE.PlaneGeometry(24, 1.5), fascia, GALLERY.x0 - 0.02, ALTILLO_Y - 0.5, 12, -Math.PI / 2));
  // Cast-iron columns with their bases and capitals.
  for (const z of COLUMN_Z) {
    add(statics, C(0.16, 0.2, ALTILLO_Y - 0.5, 12), iron, 18, (ALTILLO_Y - 0.5) / 2, z);
    add(statics, B(0.42, 0.3, 0.42), iron, 18, 0.15, z);
    add(statics, C(0.32, 0.16, 0.4, 12), iron, 18, ALTILLO_Y - 0.65, z);
    for (let y = 0.6; y < ALTILLO_Y - 0.8; y += 0.5) rivets.push(new THREE.Vector3(17.8, y, z));
  }
  // The railing over the hall, and round the balcony.
  const rail = (x0: number, z0: number, x1: number, z1: number) => {
    const len = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(x1 - x0, z1 - z0);
    add(upper, B(0.06, 0.06, len), iron, (x0 + x1) / 2, 1.05, (z0 + z1) / 2, ry).receiveShadow = false;
    flat(add(upper, B(0.04, 0.04, len), iron, (x0 + x1) / 2, 0.12, (z0 + z1) / 2, ry));
    for (let k = 0; k <= len; k += 0.3) flat(add(upper, B(0.025, 0.95, 0.025), iron, x0 + (x1 - x0) * k / len, 0.58, z0 + (z1 - z0) * k / len));
  };
  rail(18, GALLERY.z0, 18, STAIRS.z0); rail(18, STAIRS.z1, 18, BALCONY.z0); rail(18, BALCONY.z1, 18, GALLERY.z1);
  rail(BALCONY.x0, BALCONY.z0, BALCONY.x0, BALCONY.z1); rail(BALCONY.x0, BALCONY.z0, 18, BALCONY.z0); rail(BALCONY.x0, BALCONY.z1, 18, BALCONY.z1);
  // The plain railing beside the stair top (the stairs come up below it).
  rail(18, STAIRS.z0, 18, STAIRS.z1);

  // ------------------------------------------------------------ walls of the rooms
  for (const [x0, z0, x1, z1, kind, floor] of WALLS) {
    const up = floor === 'altillo';
    const h = up ? 3 : ALTILLO_Y - 0.35;
    const mat = kind === 'brick' ? brick : kind === 'glass' ? partition : plaster;
    const len = Math.hypot(x1 - x0, z1 - z0);
    const m = add(up ? upper : statics, x0 === x1 ? B(0.3, h, len) : B(len, h, 0.3), mat, (x0 + x1) / 2, h / 2, (z0 + z1) / 2);
    if (kind === 'glass') { m.castShadow = false; flat(add(up ? upper : statics, x0 === x1 ? B(0.1, 0.1, len) : B(len, 0.1, 0.1), iron, (x0 + x1) / 2, h, (z0 + z1) / 2)); }
  }
  // Door signs.
  for (const d of [
    { up: false, x: 18.2, y: 3.4, z: -17, text: 'CONSIGNA · BOXEO', ry: -Math.PI / 2 },
    { up: false, x: 18.2, y: 3.4, z: 23, text: 'SALA DE ESPERA · VESTUARIOS', ry: -Math.PI / 2 },
    { up: false, x: 17.4, y: 3.9, z: 2, text: 'CANTINA · BATIDOS', ry: -Math.PI / 2 },
    { up: true, x: 21.82, y: 2.5, z: -33.5, text: 'JEFE DE ESTACIÓN', ry: -Math.PI / 2 },
    { up: true, x: 19.82, y: 2.6, z: 18.5, text: 'ESTUDIO DE YOGA', ry: -Math.PI / 2 },
    { up: true, x: 19.82, y: 2.6, z: 39.8, text: 'SALA DE CICLO', ry: -Math.PI / 2 },
    { up: true, x: 25.5, y: 2.2, z: -24, text: 'FISIOTERAPIA', ry: -Math.PI / 2 },
  ]) flat(add(d.up ? upper : statics, new THREE.PlaneGeometry(2.2, 0.42), signMat(d.text, '#1f2a26', '#efe0b0', 512, 96, 'Georgia, serif'), d.x, d.y, d.z, d.ry));

  // ------------------------------------------------------------ the clock and the ticket windows
  // The old ticket windows, now the reception: a wooden front with five arched windows.
  const tw = new THREE.Group(); tw.position.set(0, 0, -47.66); statics.add(tw);
  add(tw, B(14.4, 3.6, 0.2), tableWood, 0, 1.8, 0.1);
  for (let k = -2; k <= 2; k++) {
    flat(add(tw, new THREE.PlaneGeometry(1.6, 1.4), windowMat, k * 2.7, 1.9, 0.21));
    flat(add(tw, new THREE.CircleGeometry(0.8, 16, 0, Math.PI), windowMat, k * 2.7, 2.6, 0.21));
    flat(add(tw, B(1.8, 0.1, 0.3), brass, k * 2.7, 1.15, 0.3));
  }
  flat(add(tw, new THREE.PlaneGeometry(6, 0.55), signMat('TAQUILLAS · RECEPCIÓN', '#2a2018', '#f0dca0', 1024, 96), 0, 3.25, 0.22));
  flat(add(tw, new THREE.PlaneGeometry(9, 0.9), signMat('ESTACIÓN DEL NORTE', '#efe6cf', '#2a2018', 1024, 112, 'Georgia, serif'), 0, 6.2, 0.05));
  // The clock: bronze rim, cream face with Roman numerals, two hands.
  const clock = new THREE.Group(); clock.position.set(CLOCK.x, CLOCK.y, -47.62); statics.add(clock);
  const faceTex = canvas(512, 512, ctx => {
    ctx.fillStyle = '#f4ecd6'; ctx.beginPath(); ctx.arc(256, 256, 250, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2a2018'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(256, 256, 236, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#1a1410'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '700 44px Georgia, serif';
    const roman = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    roman.forEach((r, i) => { const a = (i / 12) * Math.PI * 2; ctx.fillText(r, 256 + Math.sin(a) * 192, 256 - Math.cos(a) * 192); });
    for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2; ctx.fillRect(256 + Math.sin(a) * 225 - 2, 256 - Math.cos(a) * 225 - 2, i % 5 ? 3 : 6, i % 5 ? 3 : 6); }
    ctx.font = 'italic 600 24px Georgia, serif'; ctx.fillText('Monteclaro · 1912', 256, 330);
  });
  faceMat.map = faceTex; faceMat.emissiveMap = faceTex;
  add(clock, C(CLOCK.r + 0.25, CLOCK.r + 0.25, 0.3, 48), brass, 0, 0, 0).rotation.x = Math.PI / 2;
  flat(add(clock, new THREE.CircleGeometry(CLOCK.r, 48), faceMat, 0, 0, 0.17));
  const handMat = std('#141414', 0.5, 0.4);
  const hourHand = new THREE.Group(); hourHand.position.z = 0.2; clock.add(hourHand);
  flat(add(hourHand, B(0.18, 1.3, 0.04), handMat, 0, 0.55, 0));
  const minuteHand = new THREE.Group(); minuteHand.position.z = 0.24; clock.add(minuteHand);
  flat(add(minuteHand, B(0.11, 2.0, 0.04), handMat, 0, 0.9, 0));
  flat(add(clock, new THREE.SphereGeometry(0.14, 10, 8), brass, 0, 0, 0.28));
  keep.push(hourHand, minuteHand);
  // An iron bracket below and two lamps on the clock.
  for (const s of [-1, 1]) add(statics, C(0.04, 0.04, 1.2, 6), iron, s * 2.8, CLOCK.y - 2.4, -47.4).rotation.x = 0.6;

  // ------------------------------------------------------------ the departures board
  const boardCanvas = document.createElement('canvas'); boardCanvas.width = BOARD_W; boardCanvas.height = BOARD_H;
  const boardCtx = boardCanvas.getContext('2d')!;
  const boardTex = new THREE.CanvasTexture(boardCanvas); boardTex.colorSpace = THREE.SRGBColorSpace; boardTex.anisotropy = 4;
  const bw = BOARD.x1 - BOARD.x0, bh = BOARD.y1 - BOARD.y0, bx = (BOARD.x0 + BOARD.x1) / 2, by = (BOARD.y0 + BOARD.y1) / 2;
  add(statics, B(bw + 0.5, bh + 0.5, 0.35), iron, bx, by, -47.55);
  const boardFace = flat(add(statics, new THREE.PlaneGeometry(bw, bh), new THREE.MeshStandardMaterial({ map: boardTex, emissive: '#ffffff', emissiveMap: boardTex, emissiveIntensity: 0.45, roughness: 0.5 }), bx, by, -47.36));
  keep.push(boardFace);
  flat(add(statics, new THREE.PlaneGeometry(4.6, 0.5), signMat('SALIDAS', '#1f2a26', '#f2b705', 512, 64, 'Georgia, serif'), bx, BOARD.y1 + 0.55, -47.36));
  let boardRows: BoardRow[] = [], boardFresh: number | null = null, boardWhole = false, flipAt = -10, flipping = false, nowT = 0, lastDraw = -1;
  const boardRnd = random(4);
  const redrawBoard = (k: number) => { drawBoard(boardCtx, boardRows, boardFresh, k, boardWhole, boardRnd); boardTex.needsUpdate = true; };
  redrawBoard(1);

  // ------------------------------------------------------------ hanging signs and lamps
  const hang = (text: string, x: number, z: number, y: number, ry = 0, w = 2.4) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; statics.add(g);
    flat(add(g, B(w, 0.6, 0.06), std('#1f2a26', 0.7), 0, 0, 0));
    const m = signMat(text, '#1f2a26', '#efe0b0', 512, 128, 'Georgia, serif');
    flat(add(g, new THREE.PlaneGeometry(w - 0.1, 0.5), m, 0, 0, 0.035)); flat(add(g, new THREE.PlaneGeometry(w - 0.1, 0.5), m, 0, 0, -0.035, Math.PI));
    for (const s of [-1, 1]) flat(add(g, C(0.01, 0.01, roofY(x) - y - 1, 4), iron, s * (w / 2 - 0.2), (roofY(x) - y - 1) / 2 + 0.3, 0));
  };
  hang('ANDÉN 1', (ANDEN.x0 + ANDEN.x1) / 2, ANDEN.z0 + 1, 4.6);
  hang('VÍA 4', RAILS_X, -12, 4.8);
  hang('VÍA 4 · ROSALÍA', RAILS_X, 22, 7.8, 0, 3.2);
  hang('PISTA', (TRACK.x0 + TRACK.x1) / 2, -18, 4.2);
  hang('ZONA DE PESAS', 8, -26.5, 5.2, 0, 3);
  hang('SALA DE SUELO', -5.5, -7.5, 5.2, 0, 3);
  // Industrial enamel lamps hanging over the hall.
  const lampPts: THREE.Vector3[] = [];
  for (const x of [-14, -2, 10]) for (let z = -42; z <= 42; z += 12) {
    const y = 7.2;
    flat(add(statics, C(0.012, 0.012, roofY(x) - y, 4), iron, x, y + (roofY(x) - y) / 2, z));
    add(statics, new THREE.ConeGeometry(0.55, 0.4, 16, 1, true), std('#2f4a3e', 0.5, 0.3, { side: THREE.DoubleSide }), x, y, z).castShadow = false;
    lampPts.push(new THREE.Vector3(x, y - 0.18, z));
  }
  const bulbMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 10, 8), lampMat, lampPts.length);
  lampPts.forEach((p, i) => { m4.makeTranslation(p.x, p.y, p.z); bulbMesh.setMatrixAt(i, m4); });
  world.add(bulbMesh);
  const rivetMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 6, 4), iron, rivets.length);
  rivets.forEach((p, i) => { m4.makeTranslation(p.x, p.y, p.z); rivetMesh.setMatrixAt(i, m4); });
  rivetMesh.castShadow = false; world.add(rivetMesh);

  // ------------------------------------------------------------ the stairs
  {
    const steps = 20, run = (STAIRS.x1 - STAIRS.x0) / steps, rise = ALTILLO_Y / steps, sw = STAIRS.z1 - STAIRS.z0, sz = (STAIRS.z0 + STAIRS.z1) / 2;
    for (let i = 0; i < steps; i++) add(statics, B(run + 0.02, 0.06, sw - 0.3), plate, STAIRS.x0 + run * (i + 0.5), rise * (i + 1) - 0.03, sz);
    const len = Math.hypot(STAIRS.x1 - STAIRS.x0, ALTILLO_Y), ang = Math.atan2(ALTILLO_Y, STAIRS.x1 - STAIRS.x0);
    for (const s of [-1, 1]) {
      const str = add(statics, B(len, 0.35, 0.12), iron, (STAIRS.x0 + STAIRS.x1) / 2, ALTILLO_Y / 2, sz + s * (sw / 2 - 0.1)); str.rotation.z = ang;
      const hr = add(statics, B(len, 0.06, 0.06), iron, (STAIRS.x0 + STAIRS.x1) / 2, ALTILLO_Y / 2 + 1.0, sz + s * (sw / 2 - 0.1)); hr.rotation.z = ang; hr.castShadow = false;
      for (let k = 0; k <= 8; k++) { const x = STAIRS.x0 + (STAIRS.x1 - STAIRS.x0) * k / 8; flat(add(statics, B(0.03, 1.0, 0.03), iron, x, rise * steps * k / 8 + 0.5, sz + s * (sw / 2 - 0.1))); }
    }
  }

  // ------------------------------------------------------------ the locomotive Rosalía (1925)
  {
    const g = new THREE.Group(); g.position.set((LOCO.x0 + LOCO.x1) / 2, 0, (LOCO.z0 + LOCO.z1) / 2); statics.add(g);
    const len = LOCO.z1 - LOCO.z0, half = len / 2, w = LOCO.x1 - LOCO.x0;
    const paint = std('#18191a', 0.45, 0.35), wheelRed = std('#8a1c1c', 0.5, 0.2), smoke = std('#222324', 0.7, 0.3);
    add(g, B(w - 0.4, 0.35, len - 0.4), paint, 0, 1.25, 0); // frame
    add(g, B(w, 0.06, len - 0.2), paint, 0, 1.45, 0); // running boards
    for (const s of [-1, 1]) {
      for (const z of [-1.6, 0.4, 2.4]) { const wh = add(g, C(0.85, 0.85, 0.18, 22), wheelRed, s * (w / 2 - 0.35), 0.85, z); wh.rotation.z = Math.PI / 2; add(g, C(0.12, 0.12, 0.22, 10), brass, s * (w / 2 - 0.33), 0.85, z).rotation.z = Math.PI / 2; }
      for (const z of [-5.4, -4.4, 4.6, 5.8]) { const wh = add(g, C(0.45, 0.45, 0.16, 16), wheelRed, s * (w / 2 - 0.35), 0.48, z); wh.rotation.z = Math.PI / 2; }
      add(g, B(0.08, 0.14, 4.4), steel, s * (w / 2 - 0.2), 0.85, 0.4); // coupling rod
      add(g, C(0.32, 0.32, 1.6, 14), paint, s * (w / 2 - 0.45), 1.15, -4.9).rotation.x = Math.PI / 2; // cylinders
    }
    // Boiler, smokebox, chimney (six metres up), domes and brass bands.
    const boiler = add(g, C(1.15, 1.15, 8.2, 28), paint, 0, 2.6, -2.5); boiler.rotation.x = Math.PI / 2;
    add(g, C(1.22, 1.22, 1.2, 28), smoke, 0, 2.6, -6.4).rotation.x = Math.PI / 2;
    add(g, C(0.9, 0.9, 0.08, 24), smoke, 0, 2.6, -7.04).rotation.x = Math.PI / 2;
    add(g, C(0.14, 0.14, 0.1, 10), brass, 0, 2.6, -7.1).rotation.x = Math.PI / 2;
    add(g, C(0.36, 0.44, 2.4, 16), smoke, 0, 4.8, -6.1);
    add(g, C(0.5, 0.38, 0.3, 16), smoke, 0, 6.0, -6.1);
    add(g, C(0.42, 0.5, 0.7, 16), brass, 0, 4.0, -2.6); add(g, new THREE.SphereGeometry(0.42, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), brass, 0, 4.35, -2.6);
    add(g, C(0.36, 0.42, 0.5, 16), paint, 0, 3.9, -4.4);
    for (const z of [-5.4, -3.6, -1.2, 1.1]) flat(add(g, C(1.17, 1.17, 0.08, 28), brass, 0, 2.6, z)).rotation.x = Math.PI / 2;
    // Buffer beam and buffers.
    add(g, B(w, 0.5, 0.25), red, 0, 1.15, -half + 0.12);
    for (const s of [-1, 1]) add(g, C(0.2, 0.2, 0.5, 14), steel, s * 0.85, 1.15, -half - 0.2).rotation.x = Math.PI / 2;
    // The cab and the tender.
    add(g, B(w, 2.6, 3.0), paint, 0, 2.7, 3.0);
    add(g, B(w + 0.3, 0.12, 3.4), paint, 0, 4.06, 3.0);
    for (const s of [-1, 1]) flat(add(g, new THREE.PlaneGeometry(0.9, 0.7), std('#0a0c10', 0.2, 0.4), s * (w / 2 + 0.01), 3.4, 2.4, s * Math.PI / 2));
    add(g, B(w - 0.2, 2.1, 2.3), paint, 0, 2.45, 5.75);
    flat(add(g, B(w - 0.5, 0.25, 2.0), std('#0c0c0c', 0.95), 0, 3.6, 5.75));
    // Nameplates: the front and the climbing side.
    const plateMat = signMat('ROSALÍA · 1925', '#c8a048', '#1a1410', 512, 128, 'Georgia, serif');
    flat(add(g, new THREE.PlaneGeometry(1.4, 0.36), plateMat, 0, 1.95, -half - 0.02, Math.PI));
    flat(add(g, new THREE.PlaneGeometry(1.4, 0.36), plateMat, w / 2 + 0.02, 2.2, 3.0, Math.PI / 2));
    // A plywood climbing panel bolted along the climbing side, up to the chimney.
    add(g, B(0.12, 2.5, 6.6), std('#c8a878', 0.85), w / 2 - 0.12, 4.9, -2.6);
    // Coloured holds on the boiler, the panel, the cab and the tender.
    const holdColors = ['#e83a3a', '#f2b705', '#2a8ae8', '#3ab85a', '#e86ab8', '#f07a2a', '#ffffff', '#6a3ab8'].map(c => std(c, 0.85));
    const holdGeo = new THREE.DodecahedronGeometry(0.085, 0);
    for (let i = 0; i < 150; i++) {
      const z = -6 + rnd() * 12.5, yTry = 1.6 + rnd() * 4.4;
      let x: number | null = null;
      if (z > 1.5 && z < 4.5 && yTry < 4) x = w / 2 + 0.05;
      else if (z > 4.6 && z < 6.9 && yTry < 3.5) x = w / 2 - 0.05;
      else if (z < 0.7 && yTry > 3.65 && yTry < 6.1 && z > -5.9) x = w / 2 - 0.02;
      else if (z < 1.5 && yTry < 3.7 && yTry > 1.5) { const dy = yTry - 2.6; x = Math.sqrt(Math.max(0, 1.15 * 1.15 - dy * dy)) + 0.04; }
      if (x == null) continue;
      const h = add(g, holdGeo, holdColors[i % holdColors.length], x, yTry, z); h.scale.set(0.6, 0.8 + rnd() * 0.8, 0.8 + rnd() * 0.9); h.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); h.castShadow = false;
    }
    // The anchor beam above the wall and the ropes.
    add(statics, B(0.25, 0.3, 15), iron, -16.9, 9, 11);
    for (const z of [4.5, 17.5]) flat(add(statics, C(0.02, 0.02, roofY(-16.9) - 9, 4), iron, -16.9, 9 + (roofY(-16.9) - 9) / 2, z));
    for (const z of [7.6, 15.4]) flat(add(statics, C(0.014, 0.014, 8.85, 6), std('#e85a2a', 0.8), -16.85, 4.55, z));
    flat(add(statics, C(0.014, 0.014, 3.6, 6), std('#3a8ae8', 0.8), -16.85, 7.1, 12)); // Sofi's rope, up to her harness
    flat(add(statics, C(0.014, 0.014, 5.0, 6), std('#3a8ae8', 0.8), -16.0, 2.5, 12.6)); // and down to Celeste
  }

  // ------------------------------------------------------------ furniture
  const dumbbell = (parent: THREE.Object3D, x: number, y: number, z: number, r: number, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
    flat(add(g, C(0.02, 0.02, 0.32, 6), chrome, 0, 0, 0)).rotation.z = Math.PI / 2;
    for (const s of [-1, 1]) flat(add(g, C(r, r, 0.07, 6), black, s * 0.14, 0, 0)).rotation.z = Math.PI / 2;
  };
  const barbell = (parent: THREE.Object3D, y: number, z: number, plates: number, along = 'x') => {
    const g = new THREE.Group(); g.position.set(0, y, z); if (along === 'z') g.rotation.y = Math.PI / 2; parent.add(g);
    add(g, C(0.016, 0.016, 2.2, 8), chrome, 0, 0, 0).rotation.z = Math.PI / 2;
    for (const s of [-1, 1]) for (let k = 0; k < plates; k++) { const p = add(g, C(0.225 - k * 0.04, 0.225 - k * 0.04, 0.045, 18), k % 2 ? std('#2a4a8a', 0.6) : black, s * (0.7 + k * 0.05), 0, 0); p.rotation.z = Math.PI / 2; }
  };
  for (const item of FURNITURE) {
    const g = new THREE.Group();
    const up = item.floor === 'altillo';
    g.position.set(item.x, 0, item.z);
    g.rotation.y = -(item.rot ?? 0) * Math.PI / 2;
    (up ? upper : statics).add(g);
    const { w, d } = item;
    switch (item.type) {
      case 'counter': {
        add(g, B(w, 1.0, d), tableWood, 0, 0.5, 0);
        flat(add(g, B(w + 0.1, 0.06, d + 0.1), std('#e8e2d8', 0.25, 0.05), 0, 1.03, 0));
        flat(add(g, B(0.5, 0.35, 0.05), black, -2.5, 1.25, -0.1)); flat(add(g, B(0.4, 0.02, 0.3), black, -2.5, 1.07, 0.1));
        for (let k = 0; k < 6; k++) flat(add(g, B(0.4, 0.07, 0.3), k % 2 ? white : std('#d8e4ec', 0.95), 2 + (k % 3) * 0.45, 1.1 + Math.floor(k / 3) * 0.07, 0));
        flat(add(g, C(0.08, 0.1, 0.08, 12), brass, 0.6, 1.1, 0.2));
        break;
      }
      case 'treadmill': {
        add(g, B(w, 0.16, d), black, 0, 0.08, 0.1);
        flat(add(g, B(w - 0.24, 0.02, d - 0.3), rubber, 0, 0.17, 0.15));
        for (const s of [-1, 1]) { add(g, B(0.06, 1.25, 0.08), steel, s * (w / 2 - 0.05), 0.72, -d / 2 + 0.15); flat(add(g, B(0.05, 0.05, 0.6), steel, s * (w / 2 - 0.05), 1.05, -d / 2 + 0.45)); }
        add(g, B(w, 0.3, 0.14), black, 0, 1.36, -d / 2 + 0.12).rotation.x = -0.4;
        flat(add(g, new THREE.PlaneGeometry(0.4, 0.2), std('#1a3040', 0.2, 0, { emissive: '#2a6a8a', emissiveIntensity: 0.5 }), 0, 1.4, -d / 2 + 0.2)).rotation.x = -0.4 - Math.PI / 2 + Math.PI / 2;
        break;
      }
      case 'rack': {
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.08, 2.3, 0.08), iron, a * (w / 2 - 0.04), 1.15, b * (d / 2 - 0.04));
        for (const b of [-1, 1]) add(g, B(w, 0.08, 0.08), iron, 0, 2.3, b * (d / 2 - 0.04));
        for (const a of [-1, 1]) { add(g, B(0.08, 0.08, d), iron, a * (w / 2 - 0.04), 2.3, 0); flat(add(g, B(0.06, 0.06, d), steel, a * (w / 2 - 0.04), 0.55, 0)); }
        barbell(g, 1.4, -d / 2 + 0.06, 3);
        break;
      }
      case 'platetree': {
        add(g, B(w, 0.06, d), black, 0, 0.03, 0); add(g, C(0.04, 0.04, 1.1, 8), steel, 0, 0.58, 0);
        for (let k = 0; k < 5; k++) { const p = add(g, C(0.22 - k * 0.02, 0.22 - k * 0.02, 0.05, 18), k % 2 ? std('#2a4a8a', 0.6) : black, 0.1 - (k % 2) * 0.2, 0.35 + k * 0.15, 0); p.rotation.z = Math.PI / 2; }
        break;
      }
      case 'pressbench': {
        add(g, B(0.32, 0.1, d - 0.1), leather, 0, 0.42, 0.05);
        add(g, B(0.08, 0.36, 0.08), steel, 0, 0.18, d / 2 - 0.25); add(g, B(0.08, 0.36, 0.08), steel, 0, 0.18, -d / 2 + 0.35);
        add(g, B(0.5, 0.04, 0.08), steel, 0, 0.02, d / 2 - 0.25); add(g, B(0.5, 0.04, 0.08), steel, 0, 0.02, -d / 2 + 0.35);
        for (const s of [-1, 1]) add(g, B(0.07, 1.25, 0.07), steel, s * 0.55, 0.62, -d / 2 + 0.08);
        flat(add(g, B(1.18, 0.05, 0.08), steel, 0, 0.03, -d / 2 + 0.08));
        barbell(g, 1.12, -d / 2 + 0.1, 3);
        break;
      }
      case 'dumbbells': {
        add(g, B(w, 0.06, d), steel, 0, 0.88, 0); add(g, B(w, 0.06, d), steel, 0, 0.5, 0);
        for (const a of [-1, 0, 1]) add(g, B(0.06, 0.9, d), iron, a * (w / 2 - 0.05), 0.45, 0);
        for (let k = 0; k < 10; k++) { dumbbell(g, -w / 2 + 0.35 + k * 0.58, 0.97, 0, 0.06 + k * 0.006); dumbbell(g, -w / 2 + 0.35 + k * 0.58, 0.6, 0, 0.09 + k * 0.007); }
        break;
      }
      case 'mirror': {
        add(g, B(w, 2.6, d), iron, 0, 1.3, -0.04);
        flat(add(g, new THREE.PlaneGeometry(w - 0.2, 2.3), mirrorMat, 0, 1.3, d / 2 + 0.005));
        break;
      }
      case 'legpress': {
        add(g, B(w, 0.1, d), black, 0, 0.05, 0);
        add(g, B(0.6, 0.5, 0.7), leather, 0, 0.45, d / 2 - 0.45).rotation.x = -0.3;
        const sled = add(g, B(0.7, 0.06, 0.6), steel, 0, 0.9, -d / 2 + 0.5); sled.rotation.x = 0.8;
        for (const s of [-1, 1]) { add(g, B(0.06, 1.2, 0.06), iron, s * 0.4, 0.6, -d / 2 + 0.3).rotation.x = -0.6; add(g, C(0.22, 0.22, 0.06, 16), black, s * 0.48, 0.9, -d / 2 + 0.5).rotation.z = Math.PI / 2; }
        break;
      }
      case 'tripod': {
        for (let k = 0; k < 3; k++) { const leg = add(g, C(0.012, 0.012, 1.5, 5), black, Math.sin(k * 2.1) * 0.18, 0.72, Math.cos(k * 2.1) * 0.18); leg.rotation.set(Math.cos(k * 2.1) * 0.25, 0, -Math.sin(k * 2.1) * 0.25); }
        add(g, new THREE.TorusGeometry(0.22, 0.025, 8, 24), new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fff4e8', emissiveIntensity: 1.2 }), 0, 1.6, 0).castShadow = false;
        flat(add(g, B(0.08, 0.15, 0.01), black, 0, 1.6, 0));
        break;
      }
      case 'mat': flat(add(g, B(w, 0.04, d), item.x < 0 && !up ? blueMat : greyMat, 0, 0.02, 0)); break;
      case 'crashmat': flat(add(g, B(w, 0.3, d), std('#2a3a5a', 0.95), 0, 0.15, 0)); break;
      case 'balls': for (const [a, b, r, c] of [[-0.2, -0.1, 0.32, '#3a7ad8'], [0.2, 0.15, 0.28, '#d8463a'], [0.15, -0.25, 0.18, '#2a2a2a']] as const) add(g, new THREE.SphereGeometry(r, 18, 12), std(c, 0.6), a, r, b); break;
      case 'column': case 'railing': case 'void': case 'loco': case 'stairs': break;
      case 'liftshaft': {
        if (up) break;
        const sh = 9.2;
        add(g, B(w, sh, d), iron, 0, sh / 2, 0);
        const grille = canvas(128, 256, ctx => { ctx.fillStyle = '#1c2622'; ctx.fillRect(0, 0, 128, 256); ctx.strokeStyle = '#8a9a90'; ctx.lineWidth = 3; for (let i = -256; i < 256; i += 18) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + 256, 256); ctx.stroke(); ctx.beginPath(); ctx.moveTo(i + 256, 0); ctx.lineTo(i, 256); ctx.stroke(); } });
        const gm = new THREE.MeshStandardMaterial({ map: grille, roughness: 0.5, metalness: 0.4 });
        flat(add(g, new THREE.PlaneGeometry(1.3, 2.3), gm, 0, 1.15, -d / 2 - 0.01, Math.PI));
        flat(add(g, new THREE.PlaneGeometry(1.3, 2.3), gm, 0, ALTILLO_Y + 1.15, -d / 2 - 0.01, Math.PI));
        const out = signMat('ASCENSOR\nAVERIADO', '#f4f0e0', '#a8202a', 256, 128, 'Arial, sans-serif');
        flat(add(g, new THREE.PlaneGeometry(0.7, 0.35), out, 0, 1.6, -d / 2 - 0.02, Math.PI));
        flat(add(g, new THREE.PlaneGeometry(0.7, 0.35), out, 0, ALTILLO_Y + 1.6, -d / 2 - 0.02, Math.PI));
        break;
      }
      case 'pulley': {
        for (const s of [-1, 1]) { add(g, B(0.3, 2.3, 0.3), iron, s * (w / 2 - 0.15), 1.15, 0); add(g, B(0.22, 0.6, 0.12), black, s * (w / 2 - 0.15), 0.4, 0.16); }
        add(g, B(w, 0.12, 0.12), iron, 0, 2.3, 0);
        for (const s of [-1, 1]) { flat(add(g, C(0.006, 0.006, 1.2, 4), black, s * (w / 2 - 0.4), 1.6, 0.18)); add(g, B(0.16, 0.04, 0.04), brass, s * (w / 2 - 0.4), 1.0, 0.18); }
        flat(add(g, new THREE.PlaneGeometry(0.42, 0.3), signMat('AVERIADA', '#f4f0e0', '#a8202a', 256, 128, 'Arial, sans-serif'), 0, 1.3, 0.07)).rotation.z = 0.08;
        break;
      }
      case 'wheelchair': {
        add(g, B(0.46, 0.05, 0.42), black, 0, 0.48, 0); add(g, B(0.46, 0.48, 0.05), black, 0, 0.74, -0.22);
        for (const s of [-1, 1]) { const wh = add(g, new THREE.TorusGeometry(0.29, 0.025, 8, 24), steel, s * 0.3, 0.3, -0.04); wh.rotation.y = Math.PI / 2; add(g, C(0.05, 0.05, 0.04, 10), black, s * 0.2, 0.06, 0.26).rotation.z = Math.PI / 2; }
        break;
      }
      case 'ring': {
        add(g, B(w, 0.8, d), std('#3a3a40', 0.9), 0, 0.4, 0);
        flat(add(g, B(w + 0.05, 0.03, d + 0.05), std('#2a4a8a', 0.95), 0, 0.81, 0));
        const corners: [number, number, THREE.Material][] = [[-1, -1, red], [1, -1, blueMat], [-1, 1, blueMat], [1, 1, red]];
        for (const [a, b, mat] of corners) { add(g, C(0.07, 0.07, 1.4, 10), steel, a * (w / 2 - 0.1), 1.5, b * (d / 2 - 0.1)); add(g, B(0.2, 1.1, 0.2), mat, a * (w / 2 - 0.12), 1.4, b * (d / 2 - 0.12)); }
        for (const y of [1.2, 1.55, 1.9]) for (const s of [-1, 1]) {
          flat(add(g, B(w - 0.2, 0.035, 0.035), white, 0, y, s * (d / 2 - 0.1)));
          flat(add(g, B(0.035, 0.035, d - 0.2), white, s * (w / 2 - 0.1), y, 0));
        }
        add(g, B(0.8, 0.25, 0.4), wood, -w / 2 - 0.2, 0.12, d / 2 - 0.6); add(g, B(0.8, 0.25, 0.4), wood, -w / 2 - 0.2, 0.37, d / 2 - 0.6);
        break;
      }
      case 'bag': {
        add(g, C(0.28, 0.28, 1.2, 16), redBag, 0, 1.1, 0);
        add(g, C(0.29, 0.29, 0.08, 16), black, 0, 1.72, 0);
        flat(add(g, C(0.01, 0.01, 0.9, 4), steel, 0, 2.2, 0));
        flat(add(g, B(0.12, 0.08, 0.12), iron, 0, 4.7, 0)); flat(add(g, C(0.015, 0.015, 2.1, 4), iron, 0, 3.7, 0));
        break;
      }
      case 'cantina': {
        add(g, B(w, 1.05, d), tableWood, 0, 0.52, 0);
        flat(add(g, B(w + 0.12, 0.05, d + 0.1), std('#b8bcc0', 0.3, 0.8), 0, 1.07, 0));
        flat(add(g, B(0.5, 0.35, 2.4), std('#e8f0f0', 0.05, 0, { transparent: true, opacity: 0.35 }), 0, 1.27, -2.4));
        const fruits = ['#e8c020', '#e85a2a', '#d8302a', '#6ab82a', '#7a2a6a'].map(c => std(c, 0.6));
        for (let k = 0; k < 14; k++) flat(add(g, new THREE.SphereGeometry(0.06, 10, 8), fruits[k % fruits.length], -0.1 + (k % 3) * 0.1, 1.17, -3.4 + k * 0.15));
        for (let k = 0; k < 3; k++) { add(g, C(0.09, 0.07, 0.28, 12), std('#e8f0f0', 0.1, 0, { transparent: true, opacity: 0.6 }), 0, 1.24, 0.6 + k * 0.7); add(g, B(0.18, 0.12, 0.18), black, 0, 1.14, 0.6 + k * 0.7); }
        for (let k = 0; k < 5; k++) flat(add(g, C(0.04, 0.035, 0.14, 10), std(['#f4e8a0', '#f0b0c0', '#c0e0a0'][k % 3], 0.4), -0.2, 1.17, 2.2 + k * 0.25));
        // Shelves on the brick behind, the menu board and a pendant lamp.
        for (const y of [1.6, 2.1]) flat(add(g, B(0.3, 0.04, d - 1), wood, 1.7, y, 0));
        for (let k = 0; k < 16; k++) flat(add(g, C(0.05, 0.05, 0.22, 8), std(['#c8a040', '#4a6a3a', '#e8e0d0', '#8a3a2a'][k % 4], 0.4), 1.7, (k % 2 ? 1.73 : 2.23), -4 + k * 0.5));
        const menu = canvas(512, 384, ctx => {
          ctx.fillStyle = '#20302a'; ctx.fillRect(0, 0, 512, 384); ctx.strokeStyle = '#c8a048'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 502, 374);
          ctx.fillStyle = '#f4f0e0'; ctx.textAlign = 'center'; ctx.font = '700 46px Georgia, serif'; ctx.fillText('CANTINA · 1994', 256, 62);
          ctx.font = '32px "Segoe Print", "Comic Sans MS", cursive';
          ['Batido de plátano', 'Batido de fresa', 'Zumo de naranja', 'Café con leche', 'Tostada con aguacate'].forEach((t, i) => ctx.fillText(t, 256, 128 + i * 52));
        });
        flat(add(g, new THREE.PlaneGeometry(2.2, 1.65), new THREE.MeshStandardMaterial({ map: menu, roughness: 0.9 }), 1.86, 3.2, 0, -Math.PI / 2));
        break;
      }
      case 'stool': add(g, C(0.2, 0.2, 0.06, 14), leather, 0, 0.7, 0); add(g, C(0.03, 0.03, 0.68, 8), chrome, 0, 0.35, 0); add(g, C(0.18, 0.2, 0.03, 14), chrome, 0, 0.015, 0); break;
      case 'cafetable': {
        add(g, C(0.42, 0.42, 0.04, 20), std('#e8e2d8', 0.3), 0, 0.74, 0); add(g, C(0.04, 0.04, 0.72, 8), iron, 0, 0.36, 0); add(g, C(0.25, 0.25, 0.03, 16), iron, 0, 0.015, 0);
        if (item.z < 0) for (let k = 0; k < 9; k++) flat(add(g, B(0.04, 0.015, 0.08), white, -0.2 + (k % 5) * 0.09, 0.765, -0.1 + Math.floor(k / 5) * 0.2)).rotation.y = k * 0.4; // the dominoes
        else { add(g, C(0.05, 0.04, 0.1, 10), white, 0.1, 0.81, 0); add(g, C(0.06, 0.05, 0.16, 10), std('#e8f0f0', 0.1, 0, { transparent: true, opacity: 0.6 }), -0.15, 0.84, 0.1); }
        break;
      }
      case 'cafechair': {
        add(g, B(0.44, 0.05, 0.44), wood, 0, 0.44, 0); add(g, B(0.44, 0.5, 0.05), wood, 0, 0.72, -0.2);
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.04, 0.44, 0.04), wood, a * 0.19, 0.22, b * 0.19);
        break;
      }
      case 'bike': {
        add(g, B(0.08, 0.06, 1.0), black, 0, 0.06, 0);
        add(g, C(0.24, 0.24, 0.06, 20), steel, 0, 0.36, -0.36).rotation.z = Math.PI / 2;
        const post = add(g, B(0.07, 0.8, 0.07), black, 0, 0.5, 0.18); post.rotation.x = -0.25;
        add(g, B(0.07, 0.75, 0.07), black, 0, 0.62, -0.26).rotation.x = 0.2;
        add(g, B(0.2, 0.06, 0.28), leather, 0, 0.9, 0.28);
        add(g, B(0.46, 0.04, 0.04), black, 0, 1.02, -0.36); add(g, B(0.04, 0.04, 0.2), black, 0, 1.02, -0.46);
        flat(add(g, B(0.12, 0.1, 0.02), std('#2a6a8a', 0.3, 0, { emissive: '#2a6a8a', emissiveIntensity: 0.3 }), 0, 1.08, -0.4));
        break;
      }
      case 'lockers': {
        const lt = canvas(512, 256, ctx => {
          ctx.fillStyle = '#5a7468'; ctx.fillRect(0, 0, 512, 256);
          for (let c = 0; c < 8; c++) for (let r = 0; r < 2; r++) {
            const x = c * 64, y = r * 128; ctx.strokeStyle = '#2a3a32'; ctx.lineWidth = 3; ctx.strokeRect(x + 2, y + 2, 60, 124);
            ctx.fillStyle = '#2a3a32'; for (let k = 0; k < 4; k++) ctx.fillRect(x + 18, y + 14 + k * 7, 28, 3);
            ctx.fillStyle = '#c8c0a0'; ctx.fillRect(x + 48, y + 60, 6, 14); ctx.fillStyle = '#f4f0e0'; ctx.font = '700 16px Arial'; ctx.fillText(String(1 + c + r * 8 + Math.round(item.z) * 3), x + 18, y + 100);
          }
        }, true);
        lt.repeat.set(d / 4.8, 1);
        add(g, B(w, 2.0, d), lockerGreen, 0, 1.0, 0);
        flat(add(g, new THREE.PlaneGeometry(d, 2.0), new THREE.MeshStandardMaterial({ map: lt, roughness: 0.5, metalness: 0.3 }), -w / 2 - 0.005, 1.0, 0, -Math.PI / 2));
        break;
      }
      case 'woodbench': {
        for (let k = 0; k < 4; k++) add(g, B(0.1, 0.04, d), wood, -w / 2 + 0.07 + k * 0.105, 0.44, 0);
        for (const s of [-1, 1]) { add(g, B(w, 0.42, 0.06), iron, 0, 0.21, s * (d / 2 - 0.2)); add(g, B(0.06, 0.45, 0.06), iron, -w / 2 + 0.03, 0.66, s * (d / 2 - 0.2)); }
        for (let k = 0; k < 3; k++) add(g, B(0.03, 0.08, d), wood, -w / 2 + 0.03, 0.55 + k * 0.13, 0);
        break;
      }
      case 'scale': {
        add(g, B(w, 0.08, d), std('#e8e8e4', 0.4, 0.2), 0, 0.04, 0);
        add(g, B(0.08, 1.4, 0.08), std('#e8e8e4', 0.4, 0.2), 0, 0.75, -d / 2 + 0.05);
        add(g, B(0.5, 0.05, 0.05), steel, 0.1, 1.42, -d / 2 + 0.05); add(g, B(0.05, 0.08, 0.06), black, 0.25, 1.42, -d / 2 + 0.05);
        break;
      }
      case 'desk': {
        add(g, B(w, 0.06, d), tableWood, 0, 0.76, 0);
        for (const s of [-1, 1]) add(g, B(0.4, 0.74, d - 0.05), tableWood, s * (w / 2 - 0.2), 0.37, 0);
        flat(add(g, B(0.3, 0.1, 0.2), brass, -0.3, 0.84, 0)); flat(add(g, B(0.14, 0.03, 0.06), black, -0.3, 0.9, 0.08)); // the old telegraph
        add(g, C(0.02, 0.02, 0.4, 6), brass, 0.45, 0.98, -0.2); add(g, new THREE.ConeGeometry(0.14, 0.14, 12, 1, true), std('#2f4a3e', 0.5, 0.3, { side: THREE.DoubleSide }), 0.45, 1.16, -0.2);
        for (let k = 0; k < 4; k++) flat(add(g, B(0.21, 0.004, 0.3), cream, 0.05 + k * 0.02, 0.795 + k * 0.004, 0.05)).rotation.y = k * 0.1;
        // The station master's cap on its nail, and the chair.
        add(g, C(0.13, 0.12, 0.08, 14), std('#1a1f2e', 0.7), 0.3, 1.9, d / 2 + 0.66); flat(add(g, B(0.12, 0.01, 0.08), black, 0.3, 1.86, d / 2 + 0.52));
        add(g, B(0.46, 0.05, 0.46), wood, 0, 0.46, d / 2 + 0.3); add(g, B(0.46, 0.5, 0.05), wood, 0, 0.72, d / 2 + 0.53);
        break;
      }
      case 'cabinet': add(g, B(w, 1.2, d), std('#4a4a3a', 0.6, 0.3), 0, 0.6, 0); for (let k = 0; k < 3; k++) flat(add(g, B(0.16, 0.03, 0.02), brass, 0, 0.3 + k * 0.38, -d / 2 - 0.01)); break;
      case 'physiotable': {
        add(g, B(w, 0.12, d), std('#2a5a6a', 0.6), 0, 0.69, 0); add(g, B(w - 0.1, 0.02, d - 0.1), white, 0, 0.76, 0);
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.05, 0.64, 0.05), steel, a * (w / 2 - 0.06), 0.32, b * (d / 2 - 0.08));
        break;
      }
      case 'wallbars': {
        for (const s of [-1, 1]) add(g, B(0.08, 2.5, 0.08), wood, 0, 1.25, s * (d / 2 - 0.04));
        for (let y = 0.2; y < 2.5; y += 0.16) flat(add(g, C(0.02, 0.02, d - 0.1, 6), wood, 0, y, 0)).rotation.x = Math.PI / 2;
        break;
      }
      case 'rollers': {
        add(g, B(w, 0.9, 0.05), wood, 0, 0.45, -d / 2);
        for (let k = 0; k < 6; k++) add(g, C(0.075, 0.075, 0.45, 12), std(['#2a6ab8', '#2a2a2a', '#e8a020'][k % 3], 0.9), 0, 0.2 + Math.floor(k / 3) * 0.4, -0.35 + (k % 3) * 0.35).rotation.z = Math.PI / 2;
        break;
      }
      case 'plant': add(g, C(0.25, 0.2, 0.4, 14), std('#a8583a', 0.85), 0, 0.2, 0); add(g, new THREE.IcosahedronGeometry(0.45, 1), std('#3a6a2a', 0.9), 0, 0.85, 0).scale.y = 1.4; break;
      case 'speaker': {
        const sp = add(g, B(0.4, 0.6, 0.3), black, 0, 0.2, 0); sp.rotation.z = Math.PI / 2;
        flat(add(g, C(0.12, 0.12, 0.02, 16), dark, 0, 0.36, 0.16)).rotation.x = Math.PI / 2;
        break;
      }
      default: break;
    }
  }

  // ------------------------------------------------------------ rooms dressed
  // The office window over the city and the station's old map.
  const oldMap = canvas(512, 384, ctx => {
    ctx.fillStyle = '#e8dcbc'; ctx.fillRect(0, 0, 512, 384); ctx.strokeStyle = '#5a3a2a'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, 504, 376);
    ctx.fillStyle = '#3a2a1a'; ctx.font = '700 30px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('LÍNEAS DEL NORTE · 1931', 256, 50);
    ctx.lineWidth = 4; ctx.strokeStyle = '#8a2a1a';
    for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(256, 220); ctx.lineTo(60 + k * 100, 90 + (k % 2) * 220); ctx.stroke(); ctx.beginPath(); ctx.arc(60 + k * 100, 90 + (k % 2) * 220, 8, 0, Math.PI * 2); ctx.fill(); }
    ctx.beginPath(); ctx.arc(256, 220, 14, 0, Math.PI * 2); ctx.fillStyle = '#8a2a1a'; ctx.fill();
  });
  flat(add(upper, new THREE.PlaneGeometry(1.6, 1.2), new THREE.MeshStandardMaterial({ map: oldMap, roughness: 0.9 }), 25.62, 1.8, -37.5, -Math.PI / 2));
  // A big window in the yoga studio and a mirror in the cycling room.
  flat(add(upper, new THREE.PlaneGeometry(10, 2.2), windowMat, 25.64, 1.6, 19, -Math.PI / 2));
  flat(add(upper, new THREE.PlaneGeometry(4, 2.2), mirrorMat, 23, 1.4, 43.4, Math.PI));
  // The changing rooms: an old ticket of 1964 framed, and a mirror.
  flat(add(statics, new THREE.PlaneGeometry(3.2, 1.6), mirrorMat, 21.8, 1.7, 13.17));
  // New members' door at the south end, with its sign.
  add(statics, B(3.4, 4.2, 0.2), tableWood, 2, 2.1, 47.62);
  flat(add(statics, new THREE.PlaneGeometry(1.5, 3.6), windowMat, 1.2, 1.9, 47.5, Math.PI)); flat(add(statics, new THREE.PlaneGeometry(1.5, 3.6), windowMat, 2.8, 1.9, 47.5, Math.PI));
  flat(add(statics, new THREE.PlaneGeometry(4.4, 0.6), signMat('SOCIOS NUEVOS · ENTRADA', '#1f2a26', '#efe0b0', 1024, 128, 'Georgia, serif'), 2, 4.6, 47.4, Math.PI));
  flat(add(statics, new THREE.PlaneGeometry(1.2, 1.6), signMat('LUNES\n4 DE ENERO\n180 SOCIOS\nNUEVOS', '#f4f0e0', '#1a1a22', 256, 340, 'Arial, sans-serif'), 5, 1.5, 47.5, Math.PI));

  // ------------------------------------------------------------ lights
  const lamps: { light: THREE.PointLight; base: number }[] = [];
  const lampSpots: [number, number, number, string, number, number, Floor][] = [
    [-14, 6.8, -30, '#ffe0b0', 16, 18, 'nave'], [-2, 6.8, -18, '#ffe0b0', 16, 18, 'nave'], [10, 6.8, -6, '#ffe0b0', 14, 18, 'nave'], [-2, 6.8, 18, '#ffe0b0', 14, 18, 'nave'],
    [0, 6, -40, '#ffd8a0', 14, 16, 'nave'], [-14, 6.8, 30, '#ffe0b0', 12, 18, 'nave'], [10, 6.8, 40, '#ffe0b0', 12, 16, 'nave'],
    [22, 4.6, -18, '#ffd8a0', 9, 12, 'nave'], [22, 4.6, 2, '#ffc890', 10, 12, 'nave'], [22, 4.6, 24, '#fff0d8', 8, 12, 'nave'],
    [22, 2.8, -18, '#fff0d8', 7, 10, 'altillo'], [23, 2.8, 19, '#ffd8a0', 7, 10, 'altillo'], [23, 2.8, 36, '#ffd0a0', 8, 10, 'altillo'], [24, 2.6, -35, '#ffc880', 5, 8, 'altillo'],
  ];
  for (const [x, y, z, color, intensity, range, floor] of lampSpots) {
    if (opts.low && intensity < 12) continue;
    const l = new THREE.PointLight(color, intensity, range, 1.6);
    l.position.set(x, y + yOf(floor), z); world.add(l); lamps.push({ light: l, base: intensity });
  }

  if (real) fitSurfaces(world);
  batchStatic(statics, keep);

  // ------------------------------------------------------------ people
  const npcs: Npc[] = [];
  const seatLift = (seat?: boolean) => (real && seat ? 0.06 : 0);
  // Lucía is six months pregnant: a rounded belly under her T-shirt.
  const belly = (person: Person, color: string) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), std(color, 0.85));
    m.scale.set(1.05, 1.1, 1.0); m.position.set(0, -0.02, 0.1); m.castShadow = true;
    person.parts.torso.add(m);
  };
  for (const s of SCENES) {
    const people = [{ ...s.npc, pose: s.pose, mood: s.mood, look: s.look, main: true }, ...(s.extras ?? []).map(e => ({ ...e, main: false }))];
    for (const p of people) {
      const anyP = p as typeof p & { seat?: boolean; y?: number; pregnant?: boolean };
      const person = makePerson(p.look as Look, p.pose, { seat: anyP.seat, mood: p.mood });
      if (anyP.pregnant) belly(person, (p.look as Look).topColor ?? '#e8b0b8');
      person.root.position.set(p.x, yOf(s.floor) + (anyP.y ?? 0) + seatLift(anyP.seat), p.z); person.root.rotation.y = p.heading;
      world.add(person.root);
      const hanging = (anyP.y ?? 0) > 2;
      if (hanging) {
        // Sofi's harness: a belt round the hips.
        const harness = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 6, 18), std('#2a2a2a', 0.8)); harness.rotation.x = Math.PI / 2; harness.position.y = 0.05; person.parts.hips.add(harness);
      }
      npcs.push({ person, floor: s.floor, scene: s.id, main: p.main, x: p.x, z: p.z, y: anyP.y ?? 0, heading: p.heading, baseMood: p.mood ?? 'neutral', seated: Boolean(anyP.seat) || p.pose === 'sit', body: (p.look as Look).body, seed: npcs.length * 31 + 7, hanging });
    }
  }
  const crowd = (list: typeof CROWD, talk: boolean) => list.forEach((c, i) => {
    const look = talk ? CROWD_LOOKS[i] : { ...(c.old ? OLD[i % OLD.length] : SPORT[i % SPORT.length]), seed: 700 + i * 7 };
    const person = makePerson(look, c.pose, { seat: c.seat, mood: c.mood });
    person.root.position.set(c.x, yOf(c.floor) + (c.y ?? 0) + seatLift(c.seat), c.z); person.root.rotation.y = c.heading;
    world.add(person.root);
    npcs.push({ person, floor: c.floor, x: c.x, z: c.z, y: c.y ?? 0, heading: c.heading, baseMood: c.mood ?? 'neutral', seated: Boolean(c.seat) || c.pose === 'lie', talk: talk ? String(i) : undefined, key: talk ? undefined : `gimnasio-${i}`, body: look.body, seed: (talk ? 300 : 500) + i });
  });
  crowd(CROWD, true);
  crowd(FILLERS, false);
  const movers: Mover[] = [];
  WALKERS.forEach((walker, i) => {
    const person = makePerson(walker.look as Look, walker.run ? 'run' : 'stand', {});
    if (walker.carry) {
      // A pile of clean towels held in front of the chest.
      const pile = new THREE.Group(); pile.position.set(0, 1.0, 0.32); person.root.add(pile);
      for (let k = 0; k < 4; k++) add(pile, B(0.4, 0.07, 0.28), k % 2 ? white : std('#d8e4ec', 0.95), 0, k * 0.07, 0).castShadow = false;
    }
    world.add(person.root);
    movers.push({ walker, floor: walker.floor, person, offset: i * 13.7, x: walker.path[0][0], z: walker.path[0][1], body: (walker.look as Look).body, seed: 900 + i * 3, key: `paseo-${i}` });
  });

  const spots = SCENES.map(s => { const spot = buildSpot(s.id, s.floor, s.spot.x, s.spot.z); world.add(spot.group); return spot; });
  const liftSpots: Spot[] = [];
  for (const l of LIFTS) {
    const spot = buildSpot(l.id, l.floor, l.x, l.z, '#ffc860');
    spot.gem.visible = false;
    const label = sign(l.to === 'altillo' ? '↑ ALTILLO' : '↓ NAVE', '#2a2010', '#ffd890', 256, 96, 'Arial, sans-serif');
    const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: label, transparent: true, depthTest: true, toneMapped: false }));
    tag.scale.set(1.2, 0.45, 1); tag.position.y = 2.4; spot.group.add(tag);
    world.add(spot.group);
    liftSpots.push(spot);
  }

  // ------------------------------------------------------------ the sky and the sun shafts
  const sky = new THREE.Group(); sky.name = 'cielo'; scene.add(sky);
  const dome = skyDome(); sky.add(dome.dome);
  const shaftMat = new THREE.MeshBasicMaterial({ color: '#fff0d0', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const shafts = new THREE.Group(); world.add(shafts);
  if (!opts.low) for (let k = 0; k < 7; k++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(3, 26), shaftMat); s.position.set(-12 + k * 4, 9, -36 + k * 11); shafts.add(s); }

  // ------------------------------------------------------------ speech bubbles
  const bubbles: { sprite: THREE.Sprite; until: number; npc: Npc | Mover }[] = [];
  let nextBubble = 3;
  function say(who: Npc | Mover, text: string, seconds = 3.6, yell = false) {
    const old = bubbles.findIndex(b => b.npc === who);
    if (old >= 0) { const b = bubbles[old]; b.sprite.removeFromParent(); (b.sprite.material as THREE.SpriteMaterial).map?.dispose(); b.sprite.material.dispose(); bubbles.splice(old, 1); }
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleTexture(text, yell), transparent: true, depthTest: true, toneMapped: false }));
    sprite.scale.set(2.2, 0.55, 1);
    world.add(sprite);
    bubbles.push({ sprite, until: nowT + seconds, npc: who });
  }
  function setSceneMood(id: string | null, mood: string | null) {
    for (const npc of npcs) if (npc.scene) setMood(npc.person, id && mood && npc.scene === id && npc.main ? mood : npc.baseMood);
  }

  // ------------------------------------------------------------ the day
  let sunDir = new THREE.Vector3(1, 0.4, 0.3);
  function setDay(k: number) {
    const L = dayLight(k);
    (dome.material.uniforms.uTop as { value: THREE.Color }).value.copy(L.skyTop);
    (dome.material.uniforms.uLow as { value: THREE.Color }).value.copy(L.skyLow);
    (dome.material.uniforms.uSun as { value: THREE.Vector3 }).value.copy(L.dir);
    (dome.material.uniforms.uSunK as { value: number }).value = L.sunK > 0.5 ? 1 : L.sunK;
    windowMat.emissive.copy(L.windows);
    lampMat.emissiveIntensity = 0.8 + L.lamps * 1.6;
    faceMat.emissiveIntensity = L.lamps > 0.9 ? 0.45 : 0.08;
    for (const l of lamps) l.light.intensity = l.base * (0.45 + L.lamps * 0.55);
    sunDir = L.dir.clone();
    shaftMat.opacity = L.sunK > 0.6 ? Math.min(0.05, (L.sunK - 0.6) * 0.04) : 0;
    const yaw = Math.atan2(sunDir.x, sunDir.z), tilt = Math.atan2(Math.hypot(sunDir.x, sunDir.z), sunDir.y);
    for (const s of shafts.children) { s.rotation.set(0, 0, 0); s.rotateY(yaw); s.rotateX(tilt); }
  }
  setDay(0);
  function setClock(hhmm: string) {
    const [h, m] = hhmm.split(':').map(Number);
    const minutes = ((h % 12) * 60 + m);
    minuteHand.rotation.z = -(m / 60) * Math.PI * 2; hourHand.rotation.z = -(minutes / 720) * Math.PI * 2;
  }
  setClock('07:00');
  function setBoard(rows: BoardRow[], fresh: number | null, whole: boolean) {
    const same = rows.length === boardRows.length && rows.every((r, i) => r.text === boardRows[i]?.text) && whole === boardWhole;
    boardRows = rows; boardWhole = whole;
    if (same) return;
    boardFresh = fresh;
    if (fresh != null) { flipAt = nowT; flipping = true; } else redrawBoard(1);
  }

  function bodies(floor: Floor): Body[] {
    const out: Body[] = [];
    for (const n of npcs) if (n.floor === floor && !n.hanging) out.push({ x: n.x, z: n.z, who: n });
    for (const m of movers) if (m.floor === floor) out.push({ x: m.x, z: m.z, who: m });
    return out;
  }

  const wp = new THREE.Vector3();
  const farD = opts.low ? 34 : 52;
  let farTick = 0;
  function animate(t: number, dt: number, px: number, pz: number, floor: Floor, camera: THREE.Camera) {
    nowT = t;
    sky.position.copy(camera.position);
    for (const spot of spots) {
      spot.gem.position.y = 2.3 + Math.sin(t * 2 + spot.group.position.x) * 0.12;
      spot.gem.rotation.y += dt * 1.5;
      // The follow camera can pass right by a gem (2.3 m up): hide it there so it never fills the screen.
      wp.set(spot.group.position.x, spot.group.position.y + spot.gem.position.y, spot.group.position.z);
      spot.gem.visible = spot.material.opacity > 0.5 && wp.distanceToSquared(camera.position) > 1.96;
      spot.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.03);
    }
    for (const l of liftSpots) l.ring.scale.setScalar(1 + Math.sin(t * 2.4) * 0.05);
    // The board: the new row's flaps spin for a second and a half.
    if (flipping) {
      const k = (t - flipAt) / 1.6;
      if (k >= 1) { flipping = false; redrawBoard(1); }
      else if (t - lastDraw > 1 / 18) { lastDraw = t; redrawBoard(k); }
    }
    // People who move.
    for (const m of movers) {
      const at = walkerAt(m.walker, t + m.offset);
      m.x = at.x; m.z = at.z; m.moving = at.moving; m.heading = at.heading;
      const d = Math.max(Math.abs(at.x - px), Math.abs(at.z - pz));
      const visible = d < farD;
      m.person.root.visible = visible;
      m.person.root.position.set(at.x, yOf(m.floor) + 0.02, at.z);
      m.person.root.rotation.y = at.heading;
      if (visible) animatePerson(m.person, dt, at.moving ? m.walker.speed : 0, false);
    }
    farTick++;
    for (const npc of npcs) {
      const d = Math.max(Math.abs(npc.x - px), Math.abs(npc.z - pz));
      // From the hall the gallery can be seen over the railing, and the hall from the gallery.
      npc.person.root.visible = npc.floor === floor ? d < farD : d < farD * 0.7;
      if (!npc.person.root.visible) continue;
      const kids = npc.person.root.children.length;
      if ((d > 24 || npc.floor !== floor) && kids === npc.kids && (farTick + npc.seed) % 30 !== 0) continue;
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
      const pool = [...npcs.filter(n => !n.main && n.floor === floor), ...movers.filter(m => m.floor === floor)].filter(n => { const dd = Math.hypot(n.x - px, n.z - pz); return dd > 1.5 && dd < 11; });
      if (pool.length && bubbles.length < 2) {
        const npc = pool[Math.floor(Math.random() * pool.length)];
        if (!bubbles.some(b => b.npc === npc)) say(npc, CHATTER[Math.floor(Math.random() * CHATTER.length)]);
      }
    }
  }

  return { npcs, movers, spots, animate, setSceneMood, setDay, setClock, setBoard, bodies, say };
}
