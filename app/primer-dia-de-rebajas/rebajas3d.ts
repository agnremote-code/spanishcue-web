// Almacenes Ferrer · the great department store of Valdeluz (1924) in
// three.js on the first morning of the January sales. A stone facade with
// tall display windows and the brass doors; inside, five floors round an
// atrium of cream marble, iron-and-brass balustrades, three flights of brass
// escalators (1958) and, over it all, the stained-glass dome. Rails of
// coats, a wall of shoes, perfume counters, the customer-service desk, the
// grand piano of 1924, fitting rooms with velvet curtains, self-checkouts,
// sofas, a wall of televisions, a train layout, the stockroom cages, the
// staff canteen and, on the roof, the Café Mirador over the city and its
// cathedral. Warm practical lights inside (brass chandeliers, shop lamps);
// the January sky outside goes from the low sun of half past nine to noon.
// Everything solid comes from layout.mjs, so what you see is what you bump into.
import * as THREE from 'three';
import { batchStatic, canvas, random } from '../noche-abierta/build3d';
import { addBlobShadow, animatePerson, createPerson, setMood, setPose, type Look, type Person } from '../noche-abierta/people3d';
import { fitSurfaces, surface } from '../mundo-real/real3d';
import {
  ATRIUM, BUILDING, CAFE, CHATTER, COLUMNS, CROWD, DOME, ESCALATORS, FILLERS, FLOORS, FLOOR_H, FURNITURE, LIFTS, LIFT_SHAFT, SCENES, STREET, WALKERS, WALLS, WINDOWS,
  walkerAt, yOf, type Floor, type Furniture, type Walker,
} from './layout.mjs';

export { yOf };
export type Npc = { person: Person; floor: Floor; scene?: string; main?: boolean; x: number; z: number; y: number; heading: number; baseMood: string; seated?: boolean; talk?: string; key?: string; body?: string; seed: number; angryUntil?: number; kids?: number; hanging?: boolean; queue?: boolean; shop?: boolean };
export type Mover = { walker: Walker; floor: Floor; person: Person; offset: number; x: number; z: number; moving?: boolean; body?: string; seed: number; key: string; angryUntil?: number; heading?: number };
export type Spot = { id: string; floor: Floor; group: THREE.Group; ring: THREE.Mesh; gem: THREE.Mesh; material: THREE.MeshBasicMaterial };
export type Body = { x: number; z: number; radius?: number; who: Npc | Mover };
export type Rebajas = {
  npcs: Npc[];
  movers: Mover[];
  spots: Spot[];
  animate: (t: number, dt: number, px: number, pz: number, floor: Floor, camera: THREE.Camera) => void;
  setSceneMood: (id: string | null, mood: string | null) => void;
  /** 0 the low sun of half past nine, 1 half past one, 2 the change of shift at two. */
  setDay: (phase: number) => void;
  /** The hands of the clock over the brass doors. */
  setClock: (hhmm: string) => void;
  /** Before ten the shoppers wait outside; from ten the store is full. */
  setDoors: (open: boolean) => void;
  /** The zero of the window sign: missing («-5 %») or back («-50 %»). */
  setSale: (fixed: boolean) => void;
  bodies: (floor: Floor) => Body[];
  say: (who: Npc | Mover, text: string, seconds?: number, yell?: boolean) => void;
};

export const talking = new WeakSet<Person>();

// ---------------------------------------------------------------- the day
// A clear 7th of January: the sun low in the south-east at half past nine,
// at its highest about one, still low; the interior keeps its warm lamps.
export type DayLight = { sun: THREE.Color; sunK: number; dir: THREE.Vector3; hemiSky: THREE.Color; hemiGround: THREE.Color; hemiK: number; skyTop: THREE.Color; skyLow: THREE.Color };
export function dayLight(phase: number): DayLight {
  const p = Number.isFinite(phase) ? Math.max(0, Math.min(2, phase)) : 0;
  const k = Math.min(1, p);
  const az = -0.9 + k * 0.9;
  const elev = 0.22 + k * 0.28;
  const dir = new THREE.Vector3(Math.sin(az), elev * 1.4 + 0.25, Math.cos(az)).normalize();
  return {
    sun: new THREE.Color('#ffd8b0').lerp(new THREE.Color('#fff2e0'), k),
    sunK: 0.8 + k * 0.6,
    dir,
    hemiSky: new THREE.Color('#b8c8e0').lerp(new THREE.Color('#d8e4f0'), k), hemiGround: new THREE.Color('#6a5040'),
    hemiK: 0.5 + k * 0.3,
    skyTop: new THREE.Color('#3a6aa8').lerp(new THREE.Color('#4a80c0'), k),
    skyLow: new THREE.Color('#e8c0a0').lerp(new THREE.Color('#c8d8e8'), k),
  };
}

// ---------------------------------------------------------------- helpers
const MATS = new Map<string, THREE.MeshStandardMaterial>();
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
function sign(text: string, bg = '#1a1a22', fg = '#f4e8c8', w = 512, h = 128, font = 'Georgia, serif', border = true) {
  return canvas(w, h, ctx => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    if (border) { ctx.strokeStyle = fg; ctx.lineWidth = 5; ctx.strokeRect(7, 7, w - 14, h - 14); }
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const lines = text.split('\n');
    const size = Math.round(h * (lines.length > 1 ? 0.3 : 0.46));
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
  setPose(person, pose, Boolean(opts.seat) || pose === 'sit');
  if (opts.mood) setMood(person, opts.mood);
  addBlobShadow(person, 0.8);
  return person;
}
const Lk = (skin: string, age: string, body: string, hairStyle: string, hairColor: string, top: string, topColor: string, bottom: string, bottomColor: string, extras: string[] = [], seed = 0, build?: string): Look =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras, seed, ...(build ? { build } : {}) });
// The seventeen guests who talk, in the order of CROWD and invitados.mjs.
const CROWD_LOOKS: Look[] = [
  Lk('#e2b896', 'old', 'f', 'curly', '#d8d8d8', 'coat', '#6a2a3a', 'skirt', '#2a2a30', ['scarf'], 401), // Remedios
  Lk('#8d5a3c', 'young', 'm', 'cap', '#120d0b', 'jacket', '#e8a020', 'pants', '#1a1a22', ['phone'], 402), // Edu
  Lk('#e8c0a0', 'adult', 'f', 'bob', '#1a1210', 'sweater', '#1a1a1a', 'pants', '#1a1a1a', ['earrings'], 403, 'slim'), // Chelo
  Lk('#c99468', 'young', 'm', 'short', '#2a1a12', 'suit', '#1a1a22', 'pants', '#1a1a22', [], 404, 'slim'), // Íñigo
  Lk('#c48f69', 'adult', 'm', 'short', '#6a6a6a', 'uniform', '#1a1a22', 'pants', '#1a1a22', ['mustache'], 405), // Leandro
  Lk('#a8724e', 'adult', 'f', 'bun', '#3a2416', 'uniform', '#7a1a2a', 'skirt', '#1a1a22', ['earrings'], 406), // Amparo
  Lk('#e2b896', 'old', 'm', 'bald', '#c8c8c8', 'uniform', '#3a4a5a', 'pants', '#3a4a5a', ['mustache'], 407), // Nicanor
  Lk('#b9825c', 'young', 'f', 'long', '#120d0b', 'coat', '#2a8a7a', 'jeans', '#24304a', ['phone'], 408), // Flor
  Lk('#f0d6c0', 'old', 'f', 'bob', '#c8a070', 'coat', '#1f2a44', 'skirt', '#2a2a30', ['earrings', 'handbag'], 409), // Sagrario
  Lk('#dcae88', 'old', 'm', 'short', '#d8d8d8', 'shirt', '#e8e4dc', 'pants', '#2a2a30', [], 410), // Germán
  Lk('#c99468', 'young', 'f', 'ponytail', '#3a2416', 'uniform', '#1a1a22', 'pants', '#1a1a22', [], 411, 'slim'), // Olivia
  Lk('#e8c0a0', 'elderly', 'm', 'short', '#e8e8e8', 'sweater', '#6a5a3a', 'pants', '#3a3028', [], 412), // Fausto
  Lk('#5a3a28', 'adult', 'f', 'afro', '#120d0b', 'uniform', '#1a2a4a', 'pants', '#1a1a22', [], 413), // Wendy
  Lk('#e2b896', 'young', 'm', 'curly', '#5a3a1a', 'sweater', '#c83a2a', 'jeans', '#24304a', [], 414), // Benjamín
  Lk('#a8724e', 'adult', 'f', 'bun', '#2a1a12', 'apron', '#f0ece4', 'pants', '#2a2a30', [], 415, 'heavy'), // Rocío
  Lk('#c48f69', 'old', 'm', 'cap', '#8a8a8a', 'jacket', '#3a4a3a', 'pants', '#2a2a30', [], 416), // Isidro
  Lk('#f0d6c0', 'elderly', 'f', 'bun', '#e8e8e8', 'coat', '#8a6a4a', 'skirt', '#3a2a2a', ['scarf'], 417), // Carmela
];
// Shoppers in winter coats and scarves.
const SHOPPERS: Look[] = [
  Lk('#c99468', 'young', 'f', 'long', '#120d0b', 'coat', '#2a2a2a', 'jeans', '#24304a', ['handbag'], 501),
  Lk('#8d5a3c', 'adult', 'm', 'short', '#120d0b', 'coat', '#5a4a3a', 'pants', '#1a1a22', ['scarf'], 502),
  Lk('#e8c0a0', 'adult', 'f', 'bob', '#6a2a18', 'coat', '#a83a3a', 'pants', '#2a2a3a', [], 503),
  Lk('#a8724e', 'old', 'm', 'cap', '#c8c8c8', 'jacket', '#3a4a3a', 'pants', '#2a2a2a', [], 504),
  Lk('#5a3a28', 'young', 'm', 'short', '#120d0b', 'hoodie', '#3a3a8a', 'jeans', '#24304a', ['headphones'], 505),
  Lk('#dcae88', 'adult', 'f', 'curly', '#3a2416', 'coat', '#c8b8a0', 'skirt', '#2a2a30', ['handbag'], 506),
  Lk('#c48f69', 'adult', 'm', 'curly', '#2a1a12', 'jacket', '#2a5a4a', 'jeans', '#24304a', [], 507),
  Lk('#f0d6c0', 'old', 'f', 'bun', '#e8e8e8', 'coat', '#5a3a6a', 'skirt', '#2a2a2a', ['scarf'], 508),
  Lk('#b9825c', 'adult', 'f', 'ponytail', '#120d0b', 'sweater', '#e8a0a0', 'jeans', '#24304a', [], 509, 'heavy'),
  Lk('#e2b896', 'teen', 'm', 'short', '#5a3a1a', 'hoodie', '#6a6a6a', 'jeans', '#24304a', ['phone'], 510),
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

function skyDome() {
  const material = new THREE.ShaderMaterial({
    uniforms: { uTop: { value: new THREE.Color('#3a6aa8') }, uLow: { value: new THREE.Color('#e8c0a0') }, uSun: { value: new THREE.Vector3(1, 0.3, 0.3) } },
    vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 vDir; uniform vec3 uTop; uniform vec3 uLow; uniform vec3 uSun;
      void main() {
        float h = clamp(vDir.y, 0.0, 1.0);
        vec3 col = mix(uLow, uTop, pow(h, 0.55));
        float s = max(dot(normalize(vDir), normalize(uSun)), 0.0);
        col += vec3(1.0, 0.88, 0.7) * (pow(s, 90.0) * 1.2 + pow(s, 8.0) * 0.2);
        gl_FragColor = vec4(col, 1.0);
      }`,
    side: THREE.BackSide, depthWrite: false, fog: false,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), material);
  dome.renderOrder = -4; dome.frustumCulled = false;
  return { dome, material };
}

// The stained glass of the dome: rays of amber, cobalt and emerald round a sun.
function stainedGlass() {
  return canvas(1024, 512, ctx => {
    const colors = ['#c8902a', '#2a4a9a', '#2a7a5a', '#a82a3a', '#e8c060', '#3a6ac8'];
    for (let i = 0; i < 48; i++) {
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillRect((i * 1024) / 48, 0, 1024 / 48 + 1, 512);
    }
    for (let y = 0; y < 512; y += 64) { ctx.fillStyle = 'rgba(255,240,200,.25)'; ctx.fillRect(0, y, 1024, 22); }
    ctx.strokeStyle = '#1a1410'; ctx.lineWidth = 5;
    for (let i = 0; i <= 48; i++) { ctx.beginPath(); ctx.moveTo((i * 1024) / 48, 0); ctx.lineTo((i * 1024) / 48, 512); ctx.stroke(); }
    for (let y = 0; y <= 512; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke(); }
    ctx.fillStyle = '#ffe8a0'; ctx.fillRect(0, 0, 1024, 30);
  });
}

// ---------------------------------------------------------------- the store
export function buildRebajas(scene: THREE.Scene, opts: { low: boolean; shadows: boolean; real: boolean }): Rebajas {
  const real = opts.real;
  const world = new THREE.Group();
  world.name = 'almacenes-ferrer';
  scene.add(world);
  const statics = new THREE.Group();
  world.add(statics);
  const keep: THREE.Object3D[] = [];
  const rnd = random(1924);

  // Materials: photographic in realistic mode, plain colours on phones.
  const marble = real ? surface('marble_01', '#efe6d6') : std('#e6dccb', 0.35);
  const parquet = real ? surface('laminate_floor_02', '#c89a68') : std('#b48a5a', 0.7);
  const carpet = real ? surface('dirty_carpet', '#8a3a3a') : std('#7a3030', 0.95);
  const plaster = real ? surface('plastered_wall_04', '#efe4d0') : std('#e6dac4', 0.92);
  const ceiling = real ? surface('ceiling_interior', '#f4ece0') : std('#ece4d6', 0.95);
  const stone = real ? surface('concrete_wall_008', '#e0d0b0') : std('#d4c4a4', 0.9);
  const cobbles = real ? surface('cobblestone_floor_04', '#a09890') : std('#8a847c', 0.95);
  const asphalt = real ? surface('asphalt_02', '#4a4846') : std('#46464a', 0.95);
  const tableWood = real ? surface('wood_table_001', '#6a4228') : std('#5a3a22', 0.6);
  const planks = real ? surface('wood_planks', '#a8804e') : std('#8a6a40', 0.8);
  const terrace = real ? surface('floor_tiles_06', '#c8a888') : std('#b89878', 0.8);
  const concrete = real ? surface('concrete_floor_02', '#b8b0a4') : std('#a8a098', 0.9);
  const tiles = real ? surface('large_floor_tiles_02', '#e0d8c8') : std('#d0c8b8', 0.8);
  const plate = real ? surface('metal_plate', '#7a8088', { metalness: 0.5 }) : std('#6a7078', 0.6, 0.5);
  const brass = std('#c8a048', 0.28, 0.85), dark = std('#2a2826', 0.7), black = std('#121214', 0.4), white = std('#f2efe8', 0.6);
  const ivory = std('#f4ecd8', 0.5), velvet = std('#6a1a2a', 0.95), green = std('#2a5a3a', 0.9), steel = std('#a8b0b8', 0.3, 0.85), red = std('#c8202a', 0.6);
  const glassMat = new THREE.MeshStandardMaterial({ color: '#d8e8ee', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false });
  const lampMat = new THREE.MeshStandardMaterial({ color: '#fff4d8', emissive: '#ffd890', emissiveIntensity: 2.4, roughness: 0.4 });
  const winMat = new THREE.MeshStandardMaterial({ color: '#2a3040', emissive: '#c8d8e8', emissiveIntensity: 0.7, roughness: 0.2 });
  const screenMat = new THREE.MeshStandardMaterial({ color: '#0a1420', emissive: '#4a8ac8', emissiveIntensity: 1.1, roughness: 0.3 });
  const faceMat = new THREE.MeshStandardMaterial({ color: '#f4ecd8', roughness: 0.5, emissive: '#fff0c8', emissiveIntensity: 0.25 });
  const fabric = ['#2a2a2a', '#8a2a2a', '#2a4a7a', '#c8b8a0', '#3a5a3a', '#6a4a6a', '#c87a2a', '#e8e0d0', '#1f2a44', '#a85a6a'].map(c => std(c, 0.95));
  const pick = <T,>(list: T[]) => list[Math.floor(rnd() * list.length)];

  const X0 = BUILDING.x0, X1 = BUILDING.x1, Z0 = BUILDING.z0, Z1 = BUILDING.z1;
  const W = X1 - X0, D = Z1 - Z0;
  const floorMat: Record<Floor, THREE.Material> = { baja: marble, primera: parquet, segunda: carpet, tercera: parquet, azotea: terrace };

  // ------------------------------------------------------------ floors and ceilings
  // Each slab is 0.3 m thick with the atrium cut out (above the ground floor);
  // on the roof the dome stands over the hole.
  FLOORS.forEach((f, i) => {
    const y = yOf(f);
    const mat = floorMat[f];
    if (i === 0) { flat(add(statics, B(W, 0.3, D), mat, 0, -0.15, 0)); return; }
    const parts: [number, number, number, number][] = [
      [X0, X1, Z0, ATRIUM.z0], [X0, X1, ATRIUM.z1, Z1], [X0, ATRIUM.x0, ATRIUM.z0, ATRIUM.z1], [ATRIUM.x1, X1, ATRIUM.z0, ATRIUM.z1],
    ];
    for (const [x0, x1, z0, z1] of parts) {
      flat(add(statics, B(x1 - x0, 0.3, z1 - z0), mat, (x0 + x1) / 2, y - 0.15, (z0 + z1) / 2));
      flat(add(statics, B(x1 - x0, 0.02, z1 - z0), ceiling, (x0 + x1) / 2, y - 0.31, (z0 + z1) / 2));
    }
    // The moulded edge of the slab round the atrium, in cream and gold.
    for (const [x, z, w, d] of [[0, ATRIUM.z0, ATRIUM.x1 - ATRIUM.x0, 0.2], [0, ATRIUM.z1, ATRIUM.x1 - ATRIUM.x0, 0.2], [ATRIUM.x0, 0, 0.2, ATRIUM.z1 - ATRIUM.z0], [ATRIUM.x1, 0, 0.2, ATRIUM.z1 - ATRIUM.z0]])
      add(statics, B(w + 0.2, 0.5, d + 0.2), ivory, x, y - 0.4, z);
  });
  // The carpet of fashion and a marble path through the ground floor.
  flat(add(statics, B(12, 0.02, 30), tiles, -14, yOf('primera') + 0.012, 0));
  flat(add(statics, B(6, 0.02, 14), std('#7a2a2a', 0.95), 0, 0.012, 9));

  // ------------------------------------------------------------ outer walls, inside
  const H = FLOOR_H;
  FLOORS.slice(0, 4).forEach((f, i) => {
    const y = yOf(f);
    add(statics, B(0.4, H, D), plaster, X0 - 0.2, y + H / 2, 0);
    add(statics, B(0.4, H, D), plaster, X1 + 0.2, y + H / 2, 0);
    add(statics, B(W + 0.8, H, 0.4), plaster, 0, y + H / 2, Z0 - 0.2);
    if (i > 0) add(statics, B(W + 0.8, H, 0.4), plaster, 0, y + H / 2, Z1 + 0.2);
    // Wainscot, cornice and tall windows on the side walls.
    for (const s of [-1, 1]) {
      add(statics, B(0.06, 1.0, D), tableWood, s * (X1 - 0.03), y + 0.5, 0);
      add(statics, B(0.2, 0.25, D), ivory, s * (X1 - 0.1), y + H - 0.5, 0);
      for (let z = -12; z <= 12; z += 6) flat(add(statics, new THREE.PlaneGeometry(2.2, 2.6), winMat, s * (X1 - 0.02), y + 2.6, z, -s * Math.PI / 2));
    }
  });
  // The front of the ground floor: stone piers, the brass doors, the display windows.
  const facadeZ = Z1;
  for (const [x0, x1] of [[X0, WINDOWS[0].x0], [WINDOWS[0].x1, -3], [3, WINDOWS[1].x0], [WINDOWS[1].x1, X1]]) add(statics, B(x1 - x0, H, 0.5), stone, (x0 + x1) / 2, H / 2, facadeZ + 0.05);
  for (const w of WINDOWS) {
    add(statics, B(w.x1 - w.x0, 0.7, 0.5), stone, (w.x0 + w.x1) / 2, 0.35, facadeZ + 0.05);
    add(statics, B(w.x1 - w.x0, H - 4.2, 0.5), stone, (w.x0 + w.x1) / 2, 4.2 + (H - 4.2) / 2, facadeZ + 0.05);
    flat(add(statics, new THREE.PlaneGeometry(w.x1 - w.x0, 3.5), glassMat, (w.x0 + w.x1) / 2, 2.45, facadeZ + 0.3));
    // The window floor, its back, brass frame and the mannequins in coats with suitcases.
    flat(add(statics, B(w.x1 - w.x0, 0.06, w.z1 - w.z0), planks, (w.x0 + w.x1) / 2, 0.72, (w.z0 + w.z1) / 2));
    add(statics, B(w.x1 - w.x0, 3.5, 0.1), velvet, (w.x0 + w.x1) / 2, 2.45, w.z0);
    add(statics, B(w.x1 - w.x0, 0.08, 0.08), brass, (w.x0 + w.x1) / 2, 0.72, facadeZ + 0.32);
    for (let x = w.x0 + 1.4; x < w.x1 - 0.8; x += 2.6) {
      const g = new THREE.Group(); g.position.set(x, 0.75, (w.z0 + w.z1) / 2); statics.add(g);
      add(g, C(0.16, 0.22, 1.2), pick(fabric), 0, 0.95, 0);
      add(g, C(0.12, 0.12, 0.5), white, 0, 1.75, 0);
      add(g, new THREE.SphereGeometry(0.11, 12, 10), white, 0, 2.08, 0);
      add(g, C(0.03, 0.03, 0.5), brass, 0, 0.25, 0);
      add(g, B(0.5, 0.36, 0.18), std(pick(['#7a4a2a', '#2a3a5a', '#8a2a2a']), 0.6), 0.45, 0.2, 0.1);
    }
  }
  // The brass doors: two revolving doors' frames, open today.
  add(statics, B(6.2, 0.4, 0.6), brass, 0, 4.0, facadeZ + 0.05);
  for (const x of [-3.05, -0.05, 2.95]) add(statics, B(0.12, 4, 0.12), brass, x, 2, facadeZ + 0.2);
  // The facade above the ground floor, its windows and the name in gold letters.
  const tall = 4 * H;
  add(statics, B(W + 1, tall, 0.6), stone, 0, H + tall / 2, facadeZ + 0.1);
  for (let level = 1; level < 4; level++) for (let x = -16; x <= 16; x += 4) {
    flat(add(statics, new THREE.PlaneGeometry(2.2, 2.8), winMat, x, yOf(FLOORS[level]) + 2.4, facadeZ + 0.42));
    add(statics, B(2.6, 0.18, 0.3), ivory, x, yOf(FLOORS[level]) + 0.9, facadeZ + 0.5);
  }
  flat(add(statics, new THREE.PlaneGeometry(22, 1.6), signMat('ALMACENES FERRER', '#1a1612', '#e8c060', 2048, 160, 'Georgia, serif', 0.5), 0, H + 0.9, facadeZ + 0.42));
  add(statics, B(W + 1.6, 0.6, 1.2), ivory, 0, 4 * H + 0.3 + H - H, facadeZ + 0.3);
  // The sale banner over the windows: its zero fell off last night.
  const saleCanvas = document.createElement('canvas'); saleCanvas.width = 1024; saleCanvas.height = 192;
  const saleTex = new THREE.CanvasTexture(saleCanvas); saleTex.colorSpace = THREE.SRGBColorSpace;
  const drawSale = (fixed: boolean) => {
    const ctx = saleCanvas.getContext('2d'); if (!ctx) return;
    ctx.fillStyle = '#c8102a'; ctx.fillRect(0, 0, 1024, 192);
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 104px Arial, sans-serif';
    ctx.fillText(fixed ? 'REBAJAS HASTA -50 %' : 'REBAJAS HASTA -5 %', 512, 100);
    if (fixed) { ctx.strokeStyle = '#ffe8a0'; ctx.lineWidth = 6; ctx.strokeRect(690, 40, 80, 120); }
    saleTex.needsUpdate = true;
  };
  drawSale(false);
  const saleMat = new THREE.MeshStandardMaterial({ map: saleTex, emissive: '#ffffff', emissiveMap: saleTex, emissiveIntensity: 0.35, roughness: 0.6 });
  for (const w of WINDOWS) { const m = flat(add(world, new THREE.PlaneGeometry(w.x1 - w.x0 - 0.6, 1.0), saleMat, (w.x0 + w.x1) / 2, 4.55, facadeZ + 0.34)); keep.push(m); }
  // The clock over the doors (both faces).
  const clockFace = canvas(256, 256, ctx => {
    ctx.fillStyle = '#f4ecd8'; ctx.beginPath(); ctx.arc(128, 128, 124, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a6a2a'; ctx.lineWidth = 10; ctx.stroke();
    ctx.fillStyle = '#1a1410'; ctx.font = '700 30px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ['XII', 'III', 'VI', 'IX'].forEach((n, i) => { const a = (i * Math.PI) / 2; ctx.fillText(n, 128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92); });
  });
  faceMat.map = clockFace;
  const hands: { hour: THREE.Mesh; minute: THREE.Mesh }[] = [];
  for (const [z, ry] of [[facadeZ + 0.45, 0], [facadeZ - 0.25, Math.PI]] as [number, number][]) {
    const g = new THREE.Group(); g.position.set(0, 5.9 - 0.2, z); g.rotation.y = ry; world.add(g); keep.push(g);
    flat(add(g, new THREE.CircleGeometry(0.75, 40), faceMat, 0, 0, 0));
    add(g, new THREE.TorusGeometry(0.78, 0.06, 8, 40), brass, 0, 0, 0);
    const hour = add(g, B(0.06, 0.42, 0.02), black, 0, 0, 0.02); hour.geometry.translate(0, 0.21, 0);
    const minute = add(g, B(0.04, 0.62, 0.02), black, 0, 0, 0.03); minute.geometry.translate(0, 0.31, 0);
    hands.push({ hour, minute });
  }

  // ------------------------------------------------------------ the street and the city
  flat(add(statics, B(STREET.x1 - STREET.x0 + 40, 0.2, 8), cobbles, 0, -0.1, STREET.z0 + 4));
  flat(add(statics, B(STREET.x1 - STREET.x0 + 40, 0.2, 10), asphalt, 0, -0.12, STREET.z0 + 13));
  flat(add(statics, B(STREET.x1 - STREET.x0 + 40, 0.18, 0.3), stone, 0, 0.0, STREET.z0 + 8));
  // The far pavement, in front of the buildings across the street.
  flat(add(statics, B(STREET.x1 - STREET.x0 + 60, 0.2, 4), cobbles, 0, -0.08, STREET.z1 + 1.5));
  flat(add(statics, B(STREET.x1 - STREET.x0 + 60, 0.18, 0.3), stone, 0, 0.0, STREET.z1 - 0.4));
  for (let x = -18; x <= 18; x += 3) flat(add(statics, B(1.6, 0.02, 0.4), white, x, 0.01, STREET.z0 + 13));
  // Buildings across the street, and the towers of the cathedral beyond.
  for (let x = -40; x <= 40; x += 10) {
    const h = 12 + rnd() * 10;
    add(statics, B(9.6, h, 6), std(pick(['#c8b8a0', '#d8c8a8', '#b8a890', '#c8a888']), 0.9), x, h / 2, 40);
    for (let y = 3; y < h - 1; y += 3.2) for (let k = -3; k <= 3; k += 2) flat(add(statics, new THREE.PlaneGeometry(1.2, 1.8), winMat, x + k, y, 36.98, Math.PI));
  }
  for (const s of [-1, 1]) { add(statics, B(5, 42, 5), stone, -30 + s * 5, 21, 70); add(statics, C(0, 2.8, 8, 4), std('#4a5a5a', 0.6, 0.3), -30 + s * 5, 46, 70); }
  add(statics, B(16, 26, 18), stone, -30, 13, 80);
  // Hills over the río Albar, far away.
  for (let k = 0; k < 8; k++) add(statics, new THREE.SphereGeometry(30 + rnd() * 20, 12, 8), std('#7a8a7a', 1), -140 + k * 40, -12, 160 + rnd() * 30);
  // The facade's sides and back from outside, up to the roof parapet.
  for (const s of [-1, 1]) add(statics, B(0.6, 4 * H + 1.2, D + 1), stone, s * (X1 + 0.5), (4 * H + 1.2) / 2, 0);
  add(statics, B(W + 2, 4 * H + 1.2, 0.6), stone, 0, (4 * H + 1.2) / 2, Z0 - 0.5);

  // ------------------------------------------------------------ the atrium
  const balustrade = (y: number) => {
    const e = 0.15;
    const sides: [number, number, number, number][] = [
      [ATRIUM.x0 - e, ATRIUM.z0 - e, ATRIUM.x1 + e, ATRIUM.z0 - e], [ATRIUM.x0 - e, ATRIUM.z1 + e, ATRIUM.x1 + e, ATRIUM.z1 + e],
      [ATRIUM.x0 - e, ATRIUM.z0 - e, ATRIUM.x0 - e, ATRIUM.z1 + e], [ATRIUM.x1 + e, ATRIUM.z0 - e, ATRIUM.x1 + e, ATRIUM.z1 + e],
    ];
    for (const [x0, z0, x1, z1] of sides) {
      const len = Math.hypot(x1 - x0, z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, ry = x0 === x1 ? Math.PI / 2 : 0;
      add(statics, B(len, 0.08, 0.14), brass, cx, y + 1.05, cz, ry);
      add(statics, B(len, 0.06, 0.06), brass, cx, y + 0.12, cz, ry);
      flat(add(statics, new THREE.PlaneGeometry(len, 0.9), glassMat, cx, y + 0.58, cz, ry));
      for (let k = 0; k <= len; k += 1.2) add(statics, B(0.05, 1.0, 0.05), dark, x0 === x1 ? x0 : x0 + k, y + 0.55, x0 === x1 ? z0 + k : z0);
    }
  };
  for (const f of ['primera', 'segunda', 'tercera'] as Floor[]) balustrade(yOf(f));
  // Columns of marble with brass capitals.
  for (const f of ['baja', 'primera', 'segunda', 'tercera'] as Floor[]) for (const [x, z] of COLUMNS) {
    add(statics, C(0.24, 0.26, H - 0.3, 18), marble, x, yOf(f) + (H - 0.3) / 2, z);
    add(statics, B(0.6, 0.3, 0.6), brass, x, yOf(f) + H - 0.45, z);
    add(statics, B(0.56, 0.18, 0.56), ivory, x, yOf(f) + 0.09, z);
  }
  // The stained-glass dome over the atrium: lit from the sky, it glows.
  const glassTex = stainedGlass();
  const domeMat = new THREE.MeshStandardMaterial({ map: glassTex, emissive: '#ffffff', emissiveMap: glassTex, emissiveIntensity: 0.5, roughness: 0.25, side: THREE.DoubleSide });
  const domeMesh = add(world, new THREE.SphereGeometry(1, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), domeMat, 0, yOf('azotea'), 0);
  domeMesh.scale.set((DOME.x1 - DOME.x0) / 2, DOME.top, (DOME.z1 - DOME.z0) / 2); domeMesh.castShadow = false;
  keep.push(domeMesh);
  add(statics, new THREE.TorusGeometry(1, 0.03, 8, 64), brass, 0, yOf('azotea') + 0.1, 0).scale.set(6, 5, 1);
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    const rib = add(statics, new THREE.TorusGeometry(1, 0.012, 4, 24, Math.PI / 2), dark, 0, yOf('azotea'), 0);
    rib.rotation.set(0, a, Math.PI / 2); rib.scale.set(DOME.top, 6 - Math.abs(Math.sin(a)), 1);
  }
  // A brass chandelier hangs from the dome down the atrium.
  const chand = new THREE.Group(); chand.position.set(0, yOf('tercera') + 1.8, 0); statics.add(chand);
  add(chand, C(0.02, 0.02, 4.2, 6), brass, 0, 2.1 + 1, 0);
  add(chand, new THREE.TorusGeometry(1.2, 0.05, 8, 32), brass, 0, 0.6, 0).rotation.x = Math.PI / 2;
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; flat(add(chand, new THREE.SphereGeometry(0.1, 10, 8), lampMat, Math.cos(a) * 1.2, 0.72, Math.sin(a) * 1.2)); }

  // ------------------------------------------------------------ the escalators (1958)
  for (const e of ESCALATORS) {
    const y0 = yOf(e.from), y1 = yOf(e.to);
    const north = e.up === 'north';
    const len = e.z1 - e.z0, rise = y1 - y0;
    const slope = Math.hypot(len, rise);
    const angle = Math.atan2(rise, len);
    const g = new THREE.Group(); g.position.set((e.x0 + e.x1) / 2, (y0 + y1) / 2, (e.z0 + e.z1) / 2); statics.add(g);
    // Lean the flight: up towards -z (north) or +z (south).
    g.rotation.x = north ? angle : -angle;
    const w = e.x1 - e.x0;
    add(g, B(w, 0.6, slope), std('#8a7a6a', 0.6, 0.4), 0, -0.45, 0);
    for (const lane of [-0.75, 0.75]) {
      for (let k = -slope / 2 + 0.2; k < slope / 2; k += 0.4) add(g, B(1.0, 0.06, 0.36), plate, lane, -0.12, k);
      for (const side of [-0.6, 0.6]) {
        add(g, B(0.08, 0.9, slope), brass, lane + side, 0.35, 0);
        add(g, B(0.1, 0.08, slope), black, lane + side, 0.86, 0);
      }
    }
    // Flat landings at both ends.
    add(statics, B(w, 0.1, 1.2), plate, (e.x0 + e.x1) / 2, y0 + 0.05, north ? e.z1 + 0.4 : e.z0 - 0.4);
    // A small sign at the foot: where it goes.
    const label = flat(add(statics, new THREE.PlaneGeometry(1.8, 0.45), signMat(`↑ ${e.to === 'primera' ? '1.ª' : e.to === 'segunda' ? '2.ª' : '3.ª'} PLANTA`, '#1a1612', '#e8c060', 512, 128, 'Georgia, serif'), (e.x0 + e.x1) / 2, y0 + 2.6, north ? e.z1 + 0.9 : e.z0 - 0.9, north ? 0 : Math.PI));
    label.castShadow = false;
  }

  // ------------------------------------------------------------ the panoramic lift
  for (const f of FLOORS) {
    const y = yOf(f), cx = (LIFT_SHAFT.x0 + LIFT_SHAFT.x1) / 2, cz = (LIFT_SHAFT.z0 + LIFT_SHAFT.z1) / 2;
    const tallH = f === 'azotea' ? 3.2 : H;
    flat(add(statics, B(LIFT_SHAFT.x1 - LIFT_SHAFT.x0, tallH, LIFT_SHAFT.z1 - LIFT_SHAFT.z0), glassMat, cx, y + tallH / 2, cz));
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(statics, B(0.1, tallH, 0.1), brass, cx + dx * 1.45, y + tallH / 2, cz + dz * 1.45);
    if (f === 'baja' || f === 'azotea') {
      add(statics, B(2.4, 2.4, 2.4), std('#3a2a1a', 0.5, 0.3), cx, y + 1.3, cz);
      flat(add(statics, new THREE.PlaneGeometry(2, 2), glassMat, cx, y + 1.3, cz + 1.22));
    }
  }

  // ------------------------------------------------------------ walls of the rooms
  for (const [x0, z0, x1, z1, kind, floor] of WALLS) {
    if (kind === 'stone') continue; // the facade, built above
    const len = Math.hypot(x1 - x0, z1 - z0);
    const m = add(statics, B(x0 === x1 ? 0.3 : len, H - 0.3, x0 === x1 ? len : 0.3), plaster, (x0 + x1) / 2, yOf(floor) + (H - 0.3) / 2, (z0 + z1) / 2);
    m.receiveShadow = true;
  }
  // The staff canteen and the stockroom: tiles and concrete.
  flat(add(statics, B(14, 0.02, 7), tiles, 1, yOf('tercera') + 0.014, -12.5));
  flat(add(statics, B(12, 0.02, 18), concrete, 14, yOf('tercera') + 0.014, -7));

  // ------------------------------------------------------------ the roof
  const top = yOf('azotea');
  for (const [x, z, w, d] of [[0, Z1 + 0.2, W + 0.8, 0.4], [0, Z0 - 0.2, W + 0.8, 0.4], [X0 - 0.2, 0, 0.4, D], [X1 + 0.2, 0, 0.4, D]] as [number, number, number, number][]) {
    add(statics, B(w, 1.1, d), stone, x, top + 0.55, z);
    add(statics, B(w + 0.1, 0.1, d + 0.2), ivory, x, top + 1.15, z);
  }
  // The Café Mirador: a glass pavilion with a green-and-cream awning.
  const cafeCx = (CAFE.x0 + CAFE.x1) / 2, cafeCz = (CAFE.z0 + CAFE.z1) / 2;
  flat(add(statics, B(CAFE.x1 - CAFE.x0, 0.02, CAFE.z1 - CAFE.z0), planks, cafeCx, top + 0.014, cafeCz));
  add(statics, B(CAFE.x1 - CAFE.x0, 0.15, CAFE.z1 - CAFE.z0), green, cafeCx, top + 3.9, cafeCz);
  for (let x = CAFE.x0; x <= CAFE.x1; x += 1.5) add(statics, B(0.75, 0.5, 0.1), x % 3 ? white : green, x, top + 3.6, CAFE.z0);
  for (const [x, z] of [[CAFE.x0, CAFE.z0], [CAFE.x1, CAFE.z0], [CAFE.x0, CAFE.z1 - 0.3], [CAFE.x1, CAFE.z1 - 0.3]]) add(statics, B(0.12, 3.9, 0.12), dark, x, top + 1.95, z);
  flat(add(statics, new THREE.PlaneGeometry(4, 0.7), signMat('CAFÉ MIRADOR · 1958', '#2a5a3a', '#f4e8c8', 1024, 160, 'Georgia, serif', 0.3), cafeCx, top + 3.2, CAFE.z0 - 0.08, Math.PI));
  for (let x = CAFE.x0 + 1; x < CAFE.x1; x += 3) { const l = flat(add(statics, new THREE.SphereGeometry(0.14, 10, 8), lampMat, x, top + 3.5, cafeCz)); l.castShadow = false; }

  // ------------------------------------------------------------ hanging signs
  const hang = (floor: Floor, text: string, x: number, z: number, ry = 0, w = 3) => {
    const g = new THREE.Group(); g.position.set(x, yOf(floor) + 3.6, z); g.rotation.y = ry; statics.add(g);
    flat(add(g, new THREE.PlaneGeometry(w, 0.6), signMat(text, '#1a1612', '#e8c060', 1024, 200, 'Georgia, serif', 0.25), 0, 0, 0.03));
    flat(add(g, new THREE.PlaneGeometry(w, 0.6), signMat(text, '#1a1612', '#e8c060', 1024, 200, 'Georgia, serif', 0.25), 0, 0, -0.03, Math.PI));
    add(g, B(w + 0.1, 0.05, 0.08), brass, 0, 0.32, 0);
    for (const s of [-1, 1]) add(g, C(0.01, 0.01, 1.0, 4), brass, s * (w / 2 - 0.1), 0.82, 0);
  };
  hang('baja', 'ZAPATERÍA', -14, 3.2); hang('baja', 'BOLSOS Y COMPLEMENTOS', -14, -7.4, 0, 3.6); hang('baja', 'PERFUMERÍA', -6, 8.2, 0, 2.4);
  hang('baja', 'ATENCIÓN AL CLIENTE', 15, -3.6, 0, 3.6); hang('baja', 'DEVOLUCIONES', 15, 6.4, 0, 3);
  hang('primera', 'MODA MUJER', -12, 0, Math.PI / 2); hang('primera', 'MODA HOMBRE', 12, 0, Math.PI / 2); hang('primera', 'PROBADORES', -2, -10.6, 0, 3);
  hang('segunda', 'HOGAR Y MUEBLES', -12, -2, Math.PI / 2, 3.4); hang('segunda', 'ELECTRÓNICA', 12, 0, Math.PI / 2);
  hang('tercera', 'JUGUETES', -12, -3, Math.PI / 2);
  // Red sale banners down the atrium.
  for (const f of ['primera', 'segunda', 'tercera'] as Floor[]) for (const s of [-1, 1])
    flat(add(statics, new THREE.PlaneGeometry(2.2, 0.8), signMat('REBAJAS', '#c8102a', '#ffffff', 512, 192, 'Arial, sans-serif', 0.2), s * 6.25, yOf(f) - 0.9, 0, s * -Math.PI / 2));
  // Floor names at the top of each escalator.
  const floorLabel: Record<Floor, string> = { baja: 'PLANTA BAJA', primera: 'PRIMERA PLANTA', segunda: 'SEGUNDA PLANTA', tercera: 'TERCERA PLANTA', azotea: 'AZOTEA' };
  for (const f of ['primera', 'segunda', 'tercera'] as Floor[]) flat(add(statics, new THREE.PlaneGeometry(3.2, 0.5), signMat(floorLabel[f], '#1a1612', '#e8c060', 1024, 160, 'Georgia, serif', 0.25), 0, yOf(f) + 3.9, -5.4));

  // ------------------------------------------------------------ furniture
  const shoeColors = ['#1a1a1a', '#6a3a1a', '#8a2a2a', '#c8b8a0', '#2a3a5a', '#e8e0d0', '#a8763a'].map(c => std(c, 0.5));
  for (const f of FURNITURE as Furniture[]) {
    const y = yOf(f.floor);
    const g = new THREE.Group(); g.position.set(f.x, y, f.z); g.rotation.y = (f.rot ?? 0) * Math.PI / 2; statics.add(g);
    const w = f.w, d = f.d;
    switch (f.type) {
      case 'rack': {
        for (const s of [-1, 1]) add(g, C(0.025, 0.025, 1.6, 8), steel, s * (w / 2 - 0.05), 0.8, 0);
        add(g, C(0.02, 0.02, w, 8), steel, 0, 1.55, 0).rotation.z = Math.PI / 2;
        add(g, B(w, 0.04, 0.4), steel, 0, 0.04, 0);
        for (let x = -w / 2 + 0.15; x < w / 2 - 0.1; x += 0.12) {
          const coat = add(g, B(0.08, 0.9 + rnd() * 0.25, 0.42), pick(fabric), x, 1.0, 0);
          coat.castShadow = !opts.low;
        }
        break;
      }
      case 'shoewall': case 'bagwall': case 'toyshelf': {
        add(g, B(w, 3.2, d), tableWood, 0, 1.6, 0);
        for (let level = 0; level < 6; level++) {
          add(g, B(w * 0.95, 0.04, d * 1.02 + 0.05), ivory, 0.02, 0.3 + level * 0.5, 0);
          for (let k = -d / 2 + 0.3; k < d / 2 - 0.2; k += 0.36) {
            const item = f.type === 'shoewall' ? B(0.14, 0.12, 0.28) : f.type === 'bagwall' ? B(0.14, 0.26, 0.3) : B(0.2, 0.3, 0.26);
            add(g, item, f.type === 'toyshelf' ? std(pick(['#e83a3a', '#2a8ae8', '#e8c020', '#3ab85a', '#e87a2a']), 0.6) : pick(shoeColors), w / 2 + 0.03, 0.4 + level * 0.5, k).castShadow = false;
          }
        }
        break;
      }
      case 'display': case 'shoetable': case 'saletable': case 'toytable': case 'shirttable': {
        const h = f.type === 'display' ? 1.0 : f.type === 'shirttable' ? 0.9 : f.type === 'toytable' ? 0.8 : f.type === 'saletable' ? 0.8 : 0.75;
        add(g, B(w, 0.08, d), tableWood, 0, h - 0.04, 0);
        add(g, B(w - 0.1, h - 0.1, d - 0.1), f.type === 'display' ? ivory : tableWood, 0, (h - 0.1) / 2, 0);
        for (let k = 0; k < 6; k++) {
          const item = f.type === 'shirttable' ? B(0.34, 0.2, 0.28) : f.type === 'shoetable' ? B(0.14, 0.12, 0.28) : B(0.24, 0.22, 0.12);
          add(g, item, f.type === 'toytable' ? std(pick(['#e83a3a', '#2a8ae8', '#e8c020', '#3ab85a']), 0.6) : pick(fabric), -w / 2 + 0.3 + (k % 3) * (w - 0.6) / 2, h + 0.1, (k < 3 ? -1 : 1) * d / 4);
        }
        if (f.label) flat(add(g, new THREE.PlaneGeometry(1.2, 0.36), signMat(f.label, '#c8102a', '#ffffff', 512, 150, 'Arial, sans-serif', 0.25), 0, h + 0.5, d / 2 + 0.01));
        break;
      }
      case 'counter': case 'toycounter': case 'canteencounter': case 'barcounter': case 'wrapdesk': {
        const h = f.type === 'barcounter' ? 1.1 : f.type === 'wrapdesk' ? 0.9 : 1.05;
        add(g, B(w, h - 0.06, d), tableWood, 0, (h - 0.06) / 2, 0);
        add(g, B(w + 0.08, 0.06, d + 0.1), f.type === 'counter' ? std('#3a2a20', 0.25, 0.1) : marble, 0, h - 0.03, 0);
        add(g, B(w, 0.06, 0.04), brass, 0, h * 0.5, d / 2 + 0.01);
        if (f.label) flat(add(g, new THREE.PlaneGeometry(Math.min(w - 0.4, 3.6), 0.4), signMat(f.label, '#1a1612', '#e8c060', 1024, 120, 'Georgia, serif', 0.25), 0, h * 0.55, d / 2 + 0.03));
        if (f.type === 'counter') { add(g, B(0.4, 0.3, 0.3), dark, -w / 3, h + 0.15, 0); flat(add(g, new THREE.PlaneGeometry(0.34, 0.22), screenMat, -w / 3, h + 0.18, 0.16)); }
        if (f.type === 'wrapdesk') for (let k = 0; k < 4; k++) add(g, C(0.05, 0.05, 0.8, 10), std(pick(['#c8102a', '#2a5a3a', '#e8c060', '#2a4a9a']), 0.6), -0.6 + k * 0.4, h + 0.06, -0.3).rotation.z = Math.PI / 2;
        if (f.type === 'barcounter') for (let k = 0; k < 3; k++) add(g, C(0.12, 0.15, 0.5, 12), steel, 0, h + 0.25, -1.2 + k * 1.2);
        break;
      }
      case 'perfume': {
        add(g, B(w, 0.95, d), ivory, 0, 0.475, 0);
        flat(add(g, B(w, 0.3, d), glassMat, 0, 1.12, 0));
        for (let k = 0; k < 10; k++) add(g, C(0.035, 0.04, 0.14 + rnd() * 0.08, 8), std(pick(['#e8c8a0', '#c8a0c8', '#a0c8e8', '#e8a0a0']), 0.1, 0.1, { transparent: true, opacity: 0.8 }), -w / 2 + 0.2 + (k % 5) * (w - 0.4) / 4, 1.03, k < 5 ? -0.25 : 0.25).castShadow = false;
        break;
      }
      case 'piano': {
        // A black grand piano of 1924, lid up.
        add(g, B(w, 0.35, d), black, 0, 0.85, 0);
        add(g, B(w, 0.08, 0.3), white, 0, 0.92, d / 2 - 0.15);
        const lid = add(g, B(w, 0.03, d - 0.2), black, 0.3, 1.25, -0.1); lid.rotation.z = 0.55;
        for (const [dx, dz] of [[-0.6, 0.9], [0.6, 0.9], [0, -0.9]]) add(g, C(0.05, 0.04, 0.68, 8), black, dx, 0.34, dz);
        break;
      }
      case 'pianobench': case 'shoebench': case 'bench': {
        const h = f.type === 'pianobench' ? 0.5 : 0.45;
        add(g, B(w, 0.08, d), f.type === 'bench' ? tableWood : f.type === 'pianobench' ? black : velvet, 0, h - 0.04, 0);
        for (const s of [-1, 1]) add(g, B(0.06, h - 0.08, d * 0.8), f.type === 'pianobench' ? black : brass, s * (w / 2 - 0.08), (h - 0.08) / 2, 0);
        break;
      }
      case 'plant': case 'planter': {
        add(g, f.type === 'planter' ? B(w, 0.6, d) : C(0.3, 0.24, 0.5, 14), f.type === 'planter' ? stone : brass, 0, f.type === 'planter' ? 0.3 : 0.25, 0);
        for (let k = 0; k < 5; k++) add(g, new THREE.SphereGeometry(0.28 + rnd() * 0.1, 10, 8), std('#3a6a3a', 0.9), (rnd() - 0.5) * (w - 0.2), 0.8 + rnd() * 0.4, (rnd() - 0.5) * (d - 0.2));
        break;
      }
      case 'mannequin': {
        add(g, C(0.14, 0.2, 1.0), pick(fabric), 0, 1.0, 0);
        add(g, C(0.1, 0.1, 0.4), white, 0, 1.7, 0);
        add(g, new THREE.SphereGeometry(0.11, 12, 10), white, 0, 2.0, 0);
        add(g, C(0.15, 0.2, 0.05, 12), brass, 0, 0.025, 0);
        add(g, C(0.02, 0.02, 0.5), brass, 0, 0.3, 0);
        break;
      }
      case 'cabin': {
        add(g, B(w, 2.4, 0.08), tableWood, 0, 1.2, -d / 2 + 0.04);
        for (const s of [-1, 1]) add(g, B(0.08, 2.4, d), tableWood, s * (w / 2 - 0.04), 1.2, 0);
        add(g, B(w, 0.06, 0.06), brass, 0, 2.3, d / 2 - 0.05);
        // A drawn curtain (Jacinto's cabin) leaves only a narrow gap to peek through.
        const shut = Boolean((f as Furniture & { closed?: boolean }).closed);
        const curtain = add(g, B(w * (shut ? 0.86 : 0.6), 2.1, 0.05), velvet, -w * (shut ? 0.07 : 0.18), 1.2, d / 2 - 0.05); curtain.castShadow = false;
        add(g, B(0.6, 1.4, 0.03), std('#dfe6ea', 0.03, 1), 0, 1.3, -d / 2 + 0.1);
        break;
      }
      case 'mirror': add(g, B(w, 1.9, d), tableWood, 0, 0.95, 0); flat(add(g, new THREE.PlaneGeometry(w - 0.12, 1.75), std('#dfe6ea', 0.03, 1), 0, 0.97, d / 2 + 0.01)); break;
      case 'selfcheckout': {
        add(g, B(w * 0.8, 1.0, d * 0.8), std('#e8e8ea', 0.4, 0.2), 0, 0.5, 0);
        add(g, B(w * 0.7, 0.5, 0.06), dark, 0, 1.3, -0.1).rotation.x = -0.3;
        flat(add(g, new THREE.PlaneGeometry(w * 0.62, 0.42), screenMat, 0, 1.3, -0.06)).rotation.x = -0.3;
        add(g, C(0.05, 0.05, 0.12, 8), red, w * 0.3, 1.1, 0.2);
        break;
      }
      case 'sofa': case 'armchair': {
        const mat = std(f.tone ?? '#8a8c90', 0.95);
        add(g, B(w, 0.4, d), mat, 0, 0.25, 0.05);
        add(g, B(w, 0.55, 0.2), mat, 0, 0.6, -d / 2 + 0.1);
        for (const s of [-1, 1]) add(g, B(0.18, 0.55, d), mat, s * (w / 2 - 0.09), 0.38, 0.05);
        for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, C(0.03, 0.02, 0.06, 6), tableWood, dx * (w / 2 - 0.1), 0.03, dz * (d / 2 - 0.1));
        if (f.type === 'sofa') add(g, B(0.3, 0.06, 0.2), std('#e8c060', 0.6), w / 2 - 0.3, 0.47, d / 2 - 0.1); // price tag
        break;
      }
      case 'bed': {
        add(g, B(w, 0.4, d), tableWood, 0, 0.2, 0);
        add(g, B(w - 0.1, 0.22, d - 0.1), white, 0, 0.5, 0.02);
        add(g, B(w, 1.0, 0.1), tableWood, 0, 0.6, -d / 2);
        for (const s of [-1, 1]) add(g, B(0.6, 0.12, 0.36), ivory, s * 0.45, 0.66, -d / 2 + 0.3);
        add(g, B(w - 0.1, 0.04, d * 0.55), std('#3a5a7a', 0.95), 0, 0.62, d / 4);
        break;
      }
      case 'rug': flat(add(g, B(w, 0.02, d), std('#a86a3a', 0.98), 0, 0.012, 0)); break;
      case 'floorlamp': case 'lamp': {
        const h = f.type === 'lamp' ? 3.6 : 1.6;
        add(g, C(0.03, 0.05, h, 8), f.type === 'lamp' ? dark : brass, 0, h / 2, 0);
        flat(add(g, new THREE.SphereGeometry(f.type === 'lamp' ? 0.22 : 0.18, 12, 10), lampMat, 0, h + 0.1, 0));
        break;
      }
      case 'stanchion': add(g, C(0.05, 0.12, 1.0, 10), brass, 0, 0.5, 0); add(g, C(0.02, 0.02, 2.4, 6), velvet, 0, 0.9, 1.2).rotation.x = Math.PI / 2; break;
      case 'tvwall': {
        add(g, B(w, 3.6, d), dark, 0, 1.8, 0);
        for (let r = 0; r < 4; r++) for (let k = -d / 2 + 0.9; k < d / 2 - 0.5; k += 1.7) {
          const tv = flat(add(g, new THREE.PlaneGeometry(1.5, 0.82), screenMat, -w / 2 - 0.01, 0.6 + r * 0.9, k, -Math.PI / 2)); tv.castShadow = false;
        }
        break;
      }
      case 'techtable': {
        add(g, B(w, 0.95, d), std('#f0f0f2', 0.3), 0, 0.475, 0);
        for (let k = 0; k < 4; k++) { add(g, B(0.3, 0.02, 0.18), dark, -w / 2 + 0.4 + k * 0.55, 0.97, 0); flat(add(g, new THREE.PlaneGeometry(0.28, 0.16), screenMat, -w / 2 + 0.4 + k * 0.55, 0.985, 0)).rotation.x = -Math.PI / 2; }
        break;
      }
      case 'tripod': for (let k = 0; k < 3; k++) { const leg = add(g, C(0.012, 0.012, 1.4, 5), dark, Math.cos(k * 2.1) * 0.15, 0.7, Math.sin(k * 2.1) * 0.15); leg.rotation.z = Math.cos(k * 2.1) * 0.2; } add(g, B(0.1, 0.16, 0.02), dark, 0, 1.45, 0); break;
      case 'trainlayout': {
        add(g, B(w, 0.85, d), tableWood, 0, 0.425, 0);
        flat(add(g, B(w - 0.1, 0.04, d - 0.1), std('#4a7a3a', 0.95), 0, 0.87, 0));
        const track = add(g, new THREE.TorusGeometry(1, 0.025, 4, 48), steel, 0, 0.9, 0); track.rotation.x = Math.PI / 2; track.scale.set((w - 0.6) / 2, (d - 0.6) / 2, 1);
        for (let k = 0; k < 3; k++) add(g, B(0.22, 0.14, 0.12), k ? red : std('#2a6a3a', 0.6), (w - 0.6) / 2 - 0.05, 0.98, -0.3 + k * 0.26);
        add(g, new THREE.ConeGeometry(0.5, 0.5, 6), std('#e8e0d0', 0.9), -0.8, 1.1, -0.3);
        add(g, B(0.4, 0.3, 0.3), std('#c8a070', 0.8), 0.6, 1.0, 0.3);
        break;
      }
      case 'returns': for (let k = 0; k < 9; k++) add(g, B(0.6, 0.32, 0.5), std(pick(['#b88a55', '#a87a45', '#c89a65']), 0.9), -0.8 + (k % 3) * 0.8, 0.17 + Math.floor(k / 3) * 0.33, (rnd() - 0.5) * 0.4); break;
      case 'pallet': add(g, B(w, 0.14, d), planks, 0, 0.07, 0); for (let k = 0; k < 6; k++) add(g, B(0.6, 0.5, 0.6), std(pick(['#b88a55', '#a87a45']), 0.9), -w / 2 + 0.35 + (k % 3) * 0.65, 0.39 + Math.floor(k / 3) * 0.5, 0); break;
      case 'cage': {
        add(g, B(w, 0.06, d), steel, 0, 0.03, 0); add(g, B(w, 0.06, d), steel, 0, 2.4, 0);
        for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.05, 2.4, 0.05), steel, dx * w / 2, 1.2, dz * d / 2);
        flat(add(g, B(w, 2.3, d), std('#9aa2a8', 0.5, 0.6, { transparent: true, opacity: 0.25 }), 0, 1.2, 0));
        for (let k = 0; k < 6; k++) add(g, B(0.5, 0.4, 0.5), std('#b88a55', 0.9), (rnd() - 0.5) * (w - 0.6), 0.25 + (k % 3) * 0.75, (rnd() - 0.5) * (d - 0.6));
        break;
      }
      case 'canteentable': case 'cafetable': {
        add(g, B(w, 0.04, d), f.type === 'cafetable' ? marble : tableWood, 0, 0.73, 0);
        add(g, C(0.04, 0.04, 0.72, 8), dark, 0, 0.36, 0);
        add(g, C(0.22, 0.22, 0.03, 12), dark, 0, 0.015, 0);
        if (f.type === 'cafetable') { add(g, C(0.05, 0.04, 0.08, 10), white, 0.1, 0.79, 0.05); }
        break;
      }
      case 'chair': case 'cafechair': {
        add(g, B(w, 0.05, d), f.type === 'cafechair' ? std('#2a5a3a', 0.5) : tableWood, 0, 0.45, 0);
        add(g, B(w, 0.45, 0.04), f.type === 'cafechair' ? std('#2a5a3a', 0.5) : tableWood, 0, 0.7, -d / 2 + 0.02);
        for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, C(0.015, 0.015, 0.44, 5), dark, dx * (w / 2 - 0.04), 0.22, dz * (d / 2 - 0.04));
        break;
      }
      case 'telescope': add(g, C(0.03, 0.08, 1.1, 8), brass, 0, 0.55, 0); add(g, C(0.07, 0.07, 0.6, 10), brass, 0, 1.2, 0.1).rotation.x = 1.2; break;
      default: break;
    }
  }

  // ------------------------------------------------------------ lights
  // Warm practical lights: brass pendants on every floor, shop lamps.
  const lamps: THREE.PointLight[] = [];
  const pendants: [Floor, number, number, number][] = [
    ['baja', -13, 8, 14], ['baja', -13, -6, 14], ['baja', 13, -2, 14], ['baja', 13, 9, 12], ['baja', 0, 10, 12], ['baja', 0, -10, 12],
    ['primera', -13, -6, 12], ['primera', -13, 7, 12], ['primera', 13, -4, 12], ['primera', 13, 7, 12], ['primera', -1, -12, 10],
    ['segunda', -13, -6, 12], ['segunda', -13, 6, 12], ['segunda', 13, 0, 12],
    ['tercera', -13, -4, 12], ['tercera', -13, 7, 12], ['tercera', 14, -7, 10], ['tercera', 1, -12.5, 10],
  ];
  for (const [f, x, z, intensity] of pendants) {
    const y = yOf(f) + H - 0.9;
    flat(add(statics, C(0.01, 0.01, 0.6, 4), brass, x, y + 0.55, z));
    flat(add(statics, new THREE.SphereGeometry(0.22, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), brass, x, y + 0.2, z)).rotation.x = Math.PI;
    flat(add(statics, new THREE.SphereGeometry(0.12, 10, 8), lampMat, x, y + 0.1, z));
    if (opts.low && intensity < 12) continue;
    const l = new THREE.PointLight('#ffd8a8', intensity, 16, 1.6);
    l.position.set(x, y, z); world.add(l); lamps.push(l);
  }
  // The atrium: the chandelier and the light through the dome.
  const domeLight = new THREE.PointLight('#ffe8c0', opts.low ? 18 : 26, 30, 1.2);
  domeLight.position.set(0, yOf('tercera') + 2.4, 0); world.add(domeLight);
  const atriumLow = new THREE.PointLight('#ffd8a8', 14, 18, 1.4); atriumLow.position.set(0, 3.8, 0); world.add(atriumLow);
  // Street lamps.
  if (!opts.low) for (const x of [-18, -8, 8, 18]) { const l = new THREE.PointLight('#ffd8a0', 4, 9, 1.6); l.position.set(x, 3.6, 30); world.add(l); }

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
      person.root.position.set(p.x, yOf(s.floor) + (anyP.y ?? 0) + seatLift(anyP.seat), p.z); person.root.rotation.y = p.heading;
      world.add(person.root);
      npcs.push({ person, floor: s.floor, scene: s.id, main: p.main, x: p.x, z: p.z, y: anyP.y ?? 0, heading: p.heading, baseMood: p.mood ?? 'neutral', seated: Boolean(anyP.seat) || p.pose === 'sit', body: (p.look as Look).body, seed: npcs.length * 31 + 7 });
    }
  }
  const crowd = (list: typeof CROWD, talk: boolean) => list.forEach((c, i) => {
    const look = talk ? CROWD_LOOKS[i] : { ...SHOPPERS[i % SHOPPERS.length], seed: 700 + i * 7 };
    const person = makePerson(look, c.pose, { seat: c.seat, mood: c.mood });
    person.root.position.set(c.x, yOf(c.floor) + (c.y ?? 0) + seatLift(c.seat), c.z); person.root.rotation.y = c.heading;
    world.add(person.root);
    npcs.push({ person, floor: c.floor, x: c.x, z: c.z, y: c.y ?? 0, heading: c.heading, baseMood: c.mood ?? 'neutral', seated: Boolean(c.seat), talk: talk ? String(i) : undefined, key: talk ? undefined : `rebajas-${i}`, body: look.body, seed: (talk ? 300 : 500) + i, queue: c.queue, shop: c.shop });
  });
  crowd(CROWD, true);
  crowd(FILLERS, false);
  // Shopping bags in the hands of the shoppers inside.
  for (const n of npcs) if (n.shop && n.person.pose === 'carry') {
    const bag = new THREE.Mesh(B(0.3, 0.36, 0.12), std(pick(['#c8102a', '#1a1612', '#e8c060']), 0.8)); bag.position.set(0.32, 0.62, 0.12); n.person.root.add(bag);
  }
  const movers: Mover[] = [];
  WALKERS.forEach((walker, i) => {
    const person = makePerson(walker.look as Look, 'stand', {});
    world.add(person.root);
    movers.push({ walker, floor: walker.floor, person, offset: i * 13.7, x: walker.path[0][0], z: walker.path[0][1], body: (walker.look as Look).body, seed: 900 + i * 3, key: `paseo-${i}` });
  });

  const spots = SCENES.map(s => { const spot = buildSpot(s.id, s.floor, s.spot.x, s.spot.z); world.add(spot.group); return spot; });
  const liftSpots: Spot[] = [];
  const short: Record<Floor, string> = { baja: 'PLANTA BAJA', primera: '1.ª PLANTA', segunda: '2.ª PLANTA', tercera: '3.ª PLANTA', azotea: 'AZOTEA' };
  for (const l of LIFTS) {
    const spot = buildSpot(l.id, l.floor, l.x, l.z, '#ffc860');
    spot.gem.visible = false;
    const up = FLOORS.indexOf(l.to) > FLOORS.indexOf(l.floor);
    const label = sign(`${up ? '↑' : '↓'} ${short[l.to]}`, '#2a2010', '#ffd890', 256, 96, 'Arial, sans-serif');
    const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: label, transparent: true, depthTest: true, toneMapped: false }));
    tag.scale.set(1.3, 0.48, 1); tag.position.y = 2.4; spot.group.add(tag);
    world.add(spot.group);
    liftSpots.push(spot);
  }

  // ------------------------------------------------------------ the sky
  const sky = new THREE.Group(); sky.name = 'cielo'; scene.add(sky);
  const dome = skyDome(); sky.add(dome.dome);

  // ------------------------------------------------------------ speech bubbles
  const bubbles: { sprite: THREE.Sprite; until: number; npc: Npc | Mover }[] = [];
  let nextBubble = 3, nowT = 0;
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
  function setDay(k: number) {
    const L = dayLight(k);
    (dome.material.uniforms.uTop as { value: THREE.Color }).value.copy(L.skyTop);
    (dome.material.uniforms.uLow as { value: THREE.Color }).value.copy(L.skyLow);
    (dome.material.uniforms.uSun as { value: THREE.Vector3 }).value.copy(L.dir);
    winMat.emissive.copy(L.skyLow).lerp(L.skyTop, 0.3);
    domeMat.emissiveIntensity = 0.7 + Math.min(1, k) * 0.35;
  }
  setDay(0);
  function setClock(hhmm: string) {
    const [h, m] = hhmm.split(':').map(Number);
    const minutes = (h % 12) * 60 + m;
    for (const hand of hands) { hand.minute.rotation.z = -(m / 60) * Math.PI * 2; hand.hour.rotation.z = -(minutes / 720) * Math.PI * 2; }
  }
  setClock('09:30');
  let doorsKey: boolean | null = null;
  function setDoors(open: boolean) {
    if (open === doorsKey) return;
    doorsKey = open;
    for (const n of npcs) {
      if (n.queue) n.person.root.userData.hidden = open;
      if (n.shop) n.person.root.userData.hidden = !open;
    }
  }
  setDoors(false);
  let saleKey: boolean | null = null;
  function setSale(fixed: boolean) { if (fixed !== saleKey) { saleKey = fixed; drawSale(fixed); } }

  function bodies(floor: Floor): Body[] {
    const out: Body[] = [];
    for (const n of npcs) if (n.floor === floor && !n.person.root.userData.hidden) out.push({ x: n.x, z: n.z, who: n });
    for (const m of movers) if (m.floor === floor) out.push({ x: m.x, z: m.z, who: m });
    return out;
  }

  const wp = new THREE.Vector3();
  const farD = opts.low ? 30 : 46;
  let farTick = 0;
  function animate(t: number, dt: number, px: number, pz: number, floor: Floor, camera: THREE.Camera) {
    nowT = t;
    sky.position.copy(camera.position);
    for (const spot of spots) {
      spot.gem.position.y = 2.3 + Math.sin(t * 2 + spot.group.position.x) * 0.12;
      spot.gem.rotation.y += dt * 1.5;
      wp.set(spot.group.position.x, spot.group.position.y + spot.gem.position.y, spot.group.position.z);
      spot.gem.visible = spot.floor === floor && spot.material.opacity > 0.5 && wp.distanceToSquared(camera.position) > 1.96;
      spot.group.visible = spot.floor === floor;
      spot.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.03);
    }
    for (const l of liftSpots) { l.group.visible = l.floor === floor; l.ring.scale.setScalar(1 + Math.sin(t * 2.4) * 0.05); }
    for (const m of movers) {
      const at = walkerAt(m.walker, t + m.offset);
      m.x = at.x; m.z = at.z; m.moving = at.moving; m.heading = at.heading;
      const d = Math.max(Math.abs(at.x - px), Math.abs(at.z - pz));
      const visible = d < farD && (m.floor === floor || Math.abs(FLOORS.indexOf(m.floor) - FLOORS.indexOf(floor)) === 1);
      m.person.root.visible = visible;
      m.person.root.position.set(at.x, yOf(m.floor) + 0.02, at.z);
      m.person.root.rotation.y = at.heading;
      if (visible) animatePerson(m.person, dt, at.moving ? m.walker.speed : 0, false);
    }
    farTick++;
    for (const npc of npcs) {
      if (npc.person.root.userData.hidden) { npc.person.root.visible = false; continue; }
      const d = Math.max(Math.abs(npc.x - px), Math.abs(npc.z - pz));
      // Across the atrium the floor above and below can be seen.
      const near = Math.abs(FLOORS.indexOf(npc.floor) - FLOORS.indexOf(floor));
      npc.person.root.visible = near === 0 ? d < farD : near === 1 && d < farD * 0.55;
      if (!npc.person.root.visible) continue;
      const kids = npc.person.root.children.length;
      if ((d > 22 || npc.floor !== floor) && kids === npc.kids && (farTick + npc.seed) % 30 !== 0) continue;
      npc.kids = kids;
      animatePerson(npc.person, d > 22 ? 0 : dt, 0, talking.has(npc.person));
    }
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.npc.person.root.getWorldPosition(wp); world.worldToLocal(wp); b.sprite.position.set(wp.x, wp.y + 2.25, wp.z);
      if (t > b.until) { b.sprite.removeFromParent(); (b.sprite.material as THREE.SpriteMaterial).map?.dispose(); b.sprite.material.dispose(); bubbles.splice(i, 1); }
    }
    if (t > nextBubble) {
      nextBubble = t + 2.5 + Math.random() * 3;
      const pool = [...npcs.filter(n => !n.main && n.floor === floor && n.person.root.visible), ...movers.filter(m => m.floor === floor)].filter(n => { const dd = Math.hypot(n.x - px, n.z - pz); return dd > 1.5 && dd < 11; });
      if (pool.length && bubbles.length < 2) {
        const npc = pool[Math.floor(Math.random() * pool.length)];
        if (!bubbles.some(b => b.npc === npc)) say(npc, CHATTER[Math.floor(Math.random() * CHATTER.length)]);
      }
    }
  }

  return { npcs, movers, spots, animate, setSceneMood, setDay, setClock, setDoors, setSale, bodies, say };
}
