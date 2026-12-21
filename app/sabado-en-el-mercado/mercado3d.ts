// Sábado en el mercado · the Mercado Central de Almadena (1906) in three.js:
// the street with its outdoor stalls under striped awnings, plane trees,
// lampposts and a white van; the brick hall with its iron and glass roof
// and the clock over the main door; inside, the fruit and vegetable aisle,
// flowers, eggs and the bakery La Espiga, the ham aisle and the butcher's
// with its cold room, the bar El Reloj in a ring of counters in the middle,
// cheese and pickles with their barrels, the fish on ice, the spices and the
// melons, the loading dock with its pallets and the lorry at the gate, and
// the manager's glass office. Everything solid is drawn from layout.mjs, so
// what you see is what you bump into. In realistic mode tiles, brick, wood
// and cobbles are photographic surfaces (app/mundo-real) and the people get
// real bodies (enableRealPeople, called by World3D before this runs).
import * as THREE from 'three';
import { batchStatic, canvas, random } from '../noche-abierta/build3d';
import { addBlobShadow, animatePerson, createPerson, setMood, setPose, type Look, type Person } from '../noche-abierta/people3d';
import { fitSurfaces, surface } from '../mundo-real/real3d';
import {
  BAR, CALLE, CHATTER, CROWD, DOORS, FILLERS, FURNITURE, MUELLE, NAVE, OFICINA, PATIO, PESCADERIA, SCENES, WALKERS, WALLS, footprint, walkerAt, type Walker,
} from './layout.mjs';

export type Npc = { person: Person; scene?: string; main?: boolean; x: number; z: number; y: number; heading: number; baseMood: string; seated?: boolean; talk?: string; key?: string; body?: string; seed: number; angryUntil?: number; kids?: number; queue?: boolean; hidden?: boolean };
export type Mover = { walker: Walker; person: Person; offset: number; x: number; z: number; moving?: boolean; body?: string; seed: number; key: string; angryUntil?: number; heading?: number };
export type Spot = { id: string; group: THREE.Group; ring: THREE.Mesh; gem: THREE.Mesh; material: THREE.MeshBasicMaterial };
export type Body = { x: number; z: number; radius?: number; who: Npc | Mover };
export type Mercado = {
  npcs: Npc[];
  movers: Mover[];
  spots: Spot[];
  animate: (t: number, dt: number, px: number, pz: number, camera: THREE.Camera) => void;
  setSceneMood: (id: string | null, mood: string | null) => void;
  /** The day: 0 the blue light before dawn at half past six, 1 the midday sun, 2 the shutter comes down at two. */
  setSky: (phase: number) => void;
  /** How full the market is: 1 from ten to one, lower at dawn and before closing. */
  setCrowd: (level: number) => void;
  bodies: () => Body[];
  say: (who: Npc | Mover, text: string, seconds?: number, yell?: boolean) => void;
};

// People currently speaking in an open scene.
export const talking = new WeakSet<Person>();

const std = (color: string, roughness = 0.85, metalness = 0, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
const B = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const C = (rt: number, rb: number, h: number, s = 14) => new THREE.CylinderGeometry(rt, rb, h, s);
const S = (r: number, w = 12, h = 9) => new THREE.SphereGeometry(r, w, h);
function add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0, ry = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}
function sign(text: string, bg = '#2a2420', fg = '#f4ead8', w = 512, h = 128, font = 'Georgia, serif') {
  return canvas(w, h, ctx => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = fg; ctx.lineWidth = 6; ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const lines = text.split('\n');
    const size = Math.round(h * (lines.length > 1 ? 0.26 : 0.44));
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

// ---------------------------------------------------------------- textures
// The striped canvas of an awning, the façades of Almadena in daylight.
function awningTexture(a: string, b: string) {
  const t = canvas(256, 64, ctx => {
    for (let k = 0; k < 8; k++) { ctx.fillStyle = k % 2 ? b : a; ctx.fillRect(k * 32, 0, 32, 64); }
    ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(0, 54, 256, 10);
  });
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function facadeTexture(seed: number) {
  const t = canvas(128, 256, ctx => {
    const r = random(seed);
    ctx.fillStyle = ['#e8d8bc', '#d8b890', '#c8a07a', '#f0e6d4', '#b8c8c0'][seed % 5]; ctx.fillRect(0, 0, 128, 256);
    for (let y = 10; y < 246; y += 26) for (let x = 10; x < 118; x += 22) {
      ctx.fillStyle = '#3a4a58'; ctx.fillRect(x, y, 12, 16);
      if (r() < 0.4) { ctx.fillStyle = '#2a6a4a'; ctx.fillRect(x - 1, y, 3, 16); ctx.fillRect(x + 10, y, 3, 16); }
      if (r() < 0.2) { ctx.fillStyle = '#c84a3a'; ctx.fillRect(x - 1, y + 16, 14, 2); }
    }
  }, true);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
// The goods on a counter: little piles of colour, drawn with a few spheres and boxes.
const GOODS: Record<string, string[]> = {
  fruit: ['#e8862a', '#d8302a', '#e8c040', '#7ab040'], veg: ['#3a8a3a', '#c83a2a', '#e8a030', '#6a3a6a'], fish: ['#b8c4cc', '#d8dee2', '#e88a6a'],
  ham: ['#8a2a22', '#a8402a'], meat: ['#b8303a', '#d86a6a'], sausage: ['#7a2a1a', '#a8502a'], poultry: ['#f0d8b0', '#e8c8a0'],
  cheese: ['#f2d880', '#e8c060', '#f8ecc0'], olives: ['#4a6a2a', '#2a2a1a', '#8a9a3a'], spices: ['#d8502a', '#e8b030', '#8a4a1a', '#c83030'],
  melons: ['#c8c858', '#8aa840'], eggs: ['#f2ead8', '#d8b890'], flowers: ['#e84a7a', '#f2e040', '#f2f2f2', '#c83a3a', '#8a4ac8'], bread: ['#c8904a', '#e0b070', '#a86a30'],
};
const AWNINGS: [string, string][] = [['#c83a3a', '#f2ece0'], ['#2a6a4a', '#f2ece0'], ['#2a4a8a', '#f2ece0'], ['#e8a030', '#f2ece0'], ['#7a2a5a', '#f2ece0']];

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
// The seventeen who talk, in the order of CROWD and invitados.mjs, dressed
// for a mild Saturday morning: aprons behind the counters, jackets in front.
const CROWD_LOOKS: Look[] = [
  Lk('#e2b896', 'old', 'f', 'bob', '#d8d8d8', 'coat', '#5a3a4a', 'skirt', '#2a2a2a', ['glasses'], 401), // Paquita
  Lk('#c99468', 'adult', 'm', 'cap', '#3a2416', 'shirt', '#e8c040', 'pants', '#3a3028', ['beard'], 402), // Ramón
  Lk('#f0d0b4', 'old', 'f', 'bun', '#c8c8c8', 'sweater', '#7a3a3a', 'skirt', '#3a3030', ['glasses'], 403), // Nieves
  Lk('#8d5a3c', 'young', 'm', 'short', '#120d0b', 'apron', '#2a5a3a', 'jeans', '#24304a', [], 404), // Abdel
  Lk('#dcae88', 'adult', 'f', 'curly', '#3a2416', 'apron', '#6a8a3a', 'pants', '#1e1e24', ['earrings'], 405), // Marisa
  Lk('#e8c0a0', 'young', 'm', 'curly', '#6a3a1a', 'apron', '#3a6a2a', 'jeans', '#24304a', ['glasses'], 406), // Julián
  Lk('#b9825c', 'old', 'f', 'bun', '#e8e8e8', 'apron', '#e8d8a0', 'skirt', '#2a2a2a', ['earrings'], 407), // Encarna
  Lk('#d8a882', 'elderly', 'm', 'short', '#9a9a9a', 'apron', '#f2ede2', 'pants', '#2a2a2a', ['mustache'], 408), // Gaspar
  Lk('#c48f69', 'adult', 'f', 'ponytail', '#2a1a12', 'apron', '#e8eef2', 'pants', '#2a2a30', [], 409), // Aurora
  Lk('#e2b896', 'young', 'm', 'buzz', '#2a1a12', 'tshirt', '#3a5a8a', 'jeans', '#24304a', [], 410), // Fede
  Lk('#5a3a28', 'young', 'f', 'braids', '#120d0b', 'jacket', '#c84a3a', 'jeans', '#24304a', ['earrings'], 411), // Celeste
  Lk('#a8724e', 'adult', 'f', 'long', '#120d0b', 'apron', '#8a5a2a', 'pants', '#2a2a30', [], 412), // Yolanda
  Lk('#e8c0a0', 'adult', 'm', 'short', '#5a4a3a', 'jacket', '#4a4a5a', 'pants', '#2a2a30', ['glasses'], 413), // Ignacio
  Lk('#dcae88', 'adult', 'f', 'bob', '#3a2416', 'sweater', '#2a6a8a', 'pants', '#1e1e24', ['earrings'], 414), // Marta
  Lk('#8d5a3c', 'adult', 'm', 'short', '#120d0b', 'apron', '#d8502a', 'pants', '#2a2a30', ['beard'], 415), // Samir
  Lk('#f0d6c0', 'young', 'm', 'short', '#c89050', 'apron', '#f2ede2', 'jeans', '#24304a', [], 416), // Nacho
  Lk('#c99468', 'young', 'f', 'long', '#6a2a18', 'jacket', '#5a7a3a', 'jeans', '#24304a', [], 417), // Tere
];
const VISITORS: Look[] = [
  Lk('#c99468', 'adult', 'f', 'long', '#120d0b', 'apron', '#c84a3a', 'pants', '#2a2a30', [], 601),
  Lk('#8d5a3c', 'adult', 'm', 'short', '#120d0b', 'apron', '#f2ede2', 'pants', '#2a2a30', [], 602),
  Lk('#e8c0a0', 'young', 'f', 'ponytail', '#6a2a18', 'apron', '#2a5a3a', 'jeans', '#24304a', [], 603),
  Lk('#a8724e', 'old', 'm', 'short', '#9a9a9a', 'apron', '#e8eef2', 'pants', '#3a3028', ['mustache'], 604),
  Lk('#5a3a28', 'young', 'm', 'buzz', '#120d0b', 'apron', '#1e1e24', 'pants', '#2a2a2a', [], 605),
  Lk('#dcae88', 'adult', 'f', 'bun', '#3a2416', 'apron', '#e8c040', 'pants', '#2a2a30', [], 606),
  Lk('#c48f69', 'adult', 'm', 'curly', '#2a1a12', 'apron', '#f2ede2', 'jeans', '#24304a', [], 607),
  Lk('#f0d6c0', 'old', 'f', 'bob', '#c8c8c8', 'coat', '#8a3a3a', 'skirt', '#2a2a2a', ['glasses'], 608),
  Lk('#b9825c', 'adult', 'f', 'ponytail', '#120d0b', 'jacket', '#e04080', 'jeans', '#24304a', [], 609),
  Lk('#e2b896', 'elderly', 'm', 'short', '#e8e8e8', 'sweater', '#2a3a4a', 'pants', '#2a2a2a', ['glasses', 'hat'], 610),
  Lk('#a8724e', 'adult', 'm', 'short', '#120d0b', 'tshirt', '#e8e4da', 'jeans', '#24304a', [], 611),
  Lk('#e8c0a0', 'young', 'f', 'long', '#3a2416', 'sweater', '#3a8a8a', 'jeans', '#24304a', [], 612),
  Lk('#8d5a3c', 'old', 'f', 'bun', '#c8c8c8', 'coat', '#3a5a3a', 'skirt', '#2a2a2a', [], 613),
  Lk('#dcae88', 'adult', 'm', 'cap', '#2a1a12', 'jacket', '#2a3a5a', 'pants', '#2a2a30', [], 614),
  Lk('#c48f69', 'young', 'm', 'curly', '#120d0b', 'hoodie', '#e0a030', 'jeans', '#24304a', [], 615),
  Lk('#f0d6c0', 'adult', 'f', 'bob', '#6a3a1a', 'coat', '#c8a050', 'pants', '#1e1e24', ['scarf'], 616),
];

// ---------------------------------------------------------------- spots
function buildSpot(id: string, x: number, z: number): Spot {
  const group = new THREE.Group();
  group.position.set(x, 0.04, z);
  const material = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.18, 48), material);
  ring.rotation.x = -Math.PI / 2;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.98, 48), new THREE.MeshBasicMaterial({ color: '#ffd890', transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false }));
  disc.rotation.x = -Math.PI / 2;
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11), material);
  gem.position.y = 2.3;
  group.add(ring, disc, gem);
  return { id, group, ring, gem, material };
}

// ---------------------------------------------------------------- the sky
const SKY_R = 420;
// A Saturday in Almadena: the blue light before dawn at half past six, a
// clear morning sky by nine, the full sun at midday, a warm early afternoon.
function skyDome() {
  const geo = new THREE.SphereGeometry(SKY_R * 1.02, 48, 24);
  const material = new THREE.ShaderMaterial({
    uniforms: { uPhase: { value: 0 } },
    vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 vDir; uniform float uPhase;
      void main() {
        float h = clamp(vDir.y, -0.1, 1.0);
        float day = clamp(uPhase * 1.6, 0.0, 1.0);
        float late = clamp(uPhase - 1.0, 0.0, 1.0);
        vec3 zenith = mix(vec3(0.16, 0.22, 0.42), vec3(0.22, 0.46, 0.82), day);
        vec3 horizon = mix(vec3(0.92, 0.66, 0.56), vec3(0.74, 0.86, 0.96), day);
        horizon = mix(horizon, vec3(0.92, 0.84, 0.72), late * 0.5);
        vec3 col = mix(horizon, zenith, pow(max(h, 0.0), 0.5));
        if (vDir.y < 0.0) col = horizon * 0.7;
        gl_FragColor = vec4(col, 1.0);
      }`,
    side: THREE.BackSide, depthWrite: false, fog: false,
  });
  const dome = new THREE.Mesh(geo, material);
  dome.renderOrder = -4;
  dome.frustumCulled = false;
  return { dome, material };
}
// Almadena all round: blocks of flats with green shutters and the river bank to the south.
function town(low: boolean) {
  const group = new THREE.Group();
  const rnd = random(1906);
  const n = low ? 28 : 56;
  const mats = [0, 1, 2, 3, 4].map(i => new THREE.MeshBasicMaterial({ map: facadeTexture(i), fog: true }));
  for (const m of mats) { m.map!.wrapS = m.map!.wrapT = THREE.RepeatWrapping; }
  const roofMat = new THREE.MeshBasicMaterial({ color: '#a8543a' });
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rnd() * 0.05;
    const r = 70 + rnd() * 50;
    const h = 9 + rnd() * 16, w = 12 + rnd() * 12;
    const x = Math.sin(a) * r, z = Math.cos(a) * r;
    const m = mats[i % mats.length].clone(); m.map = mats[i % mats.length].map!.clone(); m.map.needsUpdate = true; m.map.repeat.set(w / 10, h / 14);
    const b = new THREE.Mesh(B(w, h, w * 0.8), m);
    b.position.set(x, h / 2 - 0.2, z); b.lookAt(0, h / 2, 0);
    group.add(b);
    const roof = new THREE.Mesh(B(w + 0.6, 0.6, w * 0.8 + 0.6), roofMat); roof.position.set(x, h + 0.1, z); roof.rotation.copy(b.rotation); group.add(roof);
  }
  return group;
}

// ---------------------------------------------------------------- the market
export function buildMercado(scene: THREE.Scene, opts: { low: boolean; shadows: boolean; real: boolean }): Mercado {
  const real = opts.real;
  const world = new THREE.Group();
  world.name = 'mercado-de-almadena';
  scene.add(world);
  const statics = new THREE.Group();
  world.add(statics);
  const keep: THREE.Object3D[] = [];

  // Materials: photographic in realistic mode, plain colours on phones.
  const cobbles = real ? surface('cobblestone_floor_04', '#9a948c') : std('#7a746c', 0.95);
  const asphalt = real ? surface('asphalt_02', '#4a4846') : std('#46464a', 0.95);
  const tiles = real ? surface('floor_tiles_06', '#c8b8a0') : std('#c2b29a', 0.7);
  const concrete = real ? surface('concrete_floor_02', '#8a8884') : std('#8a8884', 0.9);
  const brick = real ? surface('plastered_wall_04', '#a8583a') : std('#a2553a', 0.9);
  const stone = real ? surface('concrete_wall_008', '#d8c8a8') : std('#cdbd9c', 0.9);
  const wood = real ? surface('wood_table_001', '#6a4228') : std('#6a4228', 0.6);
  const lightWood = real ? surface('wood_planks', '#b08a5a') : std('#b08a5a', 0.75);
  const metal = std('#9aa0a8', 0.35, 0.75), iron = std('#2a4a3e', 0.55, 0.6), dark = std('#1e2024', 0.7), white = std('#f0ede6', 0.5);
  const steel = std('#c8ccd0', 0.25, 0.8), marbleTop = std('#e8e4dc', 0.3), leaf = std('#3a6a2a', 0.9), ice = std('#e8f2f6', 0.2, 0, { transparent: true, opacity: 0.85 });
  const glassMat = std('#cfe2ea', 0.05, 0, { transparent: true, opacity: 0.25, depthWrite: false });
  const roofGlass = std('#d8e8ee', 0.1, 0, { transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide });
  const lampMat = new THREE.MeshStandardMaterial({ color: '#fff4d8', emissive: '#ffd890', emissiveIntensity: 1.2, roughness: 0.4 });

  // ------------------------------------------------------------ floors
  const ground = add(statics, B(820, 0.2, 820), asphalt, 0, -0.1, 0); ground.castShadow = false;
  const patch = (r: { x0: number; x1: number; z0: number; z1: number }, mat: THREE.Material, y = 0.01) => { const m = add(statics, B(r.x1 - r.x0, 0.02, r.z1 - r.z0), mat, (r.x0 + r.x1) / 2, y, (r.z0 + r.z1) / 2); m.castShadow = false; return m; };
  patch({ x0: CALLE.x0 + 2, x1: CALLE.x1 - 2, z0: NAVE.z1, z1: CALLE.z1 - 2 }, cobbles, 0.006); // the street
  patch({ x0: NAVE.x0 - 3, x1: NAVE.x1 + 3, z0: NAVE.z0 - 3, z1: NAVE.z1 }, stone, 0.004); // the pavement round the hall
  patch(NAVE, tiles, 0.012);
  patch(MUELLE, concrete, 0.014);
  patch(OFICINA, std('#8a6a4a', 0.7), 0.015);
  patch(PATIO, concrete, 0.008);
  patch(BAR, std('#a89070', 0.6), 0.014);
  // Wet tiles at the fish market.
  add(statics, B(PESCADERIA.x1 - PESCADERIA.x0 - 4, 0.01, 4), std('#9aa8ae', 0.15, 0.1), (PESCADERIA.x0 + PESCADERIA.x1) / 2, 0.02, -21).castShadow = false;

  // ------------------------------------------------------------ walls and roof
  const WALL_H = 6, ROOF_Y = 9.4;
  for (const seg of WALLS as [number, number, number, number, string][]) {
    const [x0, z0, x1, z1, kind] = seg;
    const len = Math.hypot(x1 - x0, z1 - z0), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    const ang = x0 === x1 ? 0 : Math.PI / 2;
    if (kind === 'glass') {
      // The office: a wooden plinth, glass above, a ceiling at 3.2.
      add(statics, B(0.12, 1.0, len), wood, mx, 0.5, mz, ang);
      add(statics, B(0.06, 2.2, len), glassMat, mx, 2.1, mz, ang).castShadow = false;
      add(statics, B(0.14, 0.1, len), wood, mx, 3.2, mz, ang).castShadow = false;
      continue;
    }
    // Brick up to six metres with a stone band, then a row of glass up to the roof.
    add(statics, B(0.4, WALL_H, len), brick, mx, WALL_H / 2, mz, ang);
    add(statics, B(0.5, 0.3, len + 0.1), stone, mx, WALL_H + 0.15, mz, ang).castShadow = false;
    add(statics, B(0.1, ROOF_Y - WALL_H - 0.3, len), roofGlass, mx, (ROOF_Y + WALL_H + 0.3) / 2, mz, ang).castShadow = false;
  }
  // Iron pilasters along the walls every six metres (inside the wall line, never in an aisle).
  for (let x = NAVE.x0; x <= NAVE.x1; x += 6) for (const z of [NAVE.z0, NAVE.z1]) add(statics, B(0.5, ROOF_Y, 0.5), iron, x, ROOF_Y / 2, z).castShadow = false;
  for (let z = NAVE.z0 + 5; z < NAVE.z1; z += 6) for (const x of [NAVE.x0, NAVE.x1]) if (Math.abs(z + 5) > 2) add(statics, B(0.5, ROOF_Y, 0.5), iron, x, ROOF_Y / 2, z).castShadow = false;
  // Lintels over the doors and the sign above each one.
  for (const d of DOORS as { x: number; z: number; w: number; label: string; face: string }[]) {
    const office = d.label === 'ADMINISTRACIÓN';
    const from = office ? 2.4 : d.w > 3.5 ? 4.2 : 3.2;
    const top = office ? 3.2 : WALL_H;
    const alongX = d.face === 'south' || d.face === 'north';
    const thick = office ? 0.12 : 0.4;
    add(statics, alongX ? B(d.w, top - from, thick) : B(thick, top - from, d.w), office ? wood : brick, d.x, (top + from) / 2, d.z);
    const main = d.z === NAVE.z1;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(main ? 4.2 : office ? 1.4 : 2.4, main ? 0.6 : office ? 0.24 : 0.4), new THREE.MeshBasicMaterial({ map: sign(d.label, main ? '#2a4a3e' : '#f2ece0', main ? '#f2e2c0' : '#2a4a3e', 1024, 160), toneMapped: false }));
    const off = thick / 2 + 0.02;
    const y = office ? 2.75 : from + 0.45;
    if (d.face === 'south') { m.position.set(d.x, y, d.z + off); }
    else if (d.face === 'north') { m.position.set(d.x, y, d.z - off); m.rotation.y = Math.PI; }
    else if (d.face === 'east') { m.position.set(d.x + off, y, d.z); m.rotation.y = Math.PI / 2; }
    else { m.position.set(d.x - off, y, d.z); m.rotation.y = -Math.PI / 2; }
    world.add(m); keep.push(m);
  }
  // The clock over the main door (seven minutes fast, until this morning).
  const clockTex = canvas(256, 256, ctx => {
    ctx.fillStyle = '#f4ecd8'; ctx.beginPath(); ctx.arc(128, 128, 124, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2a4a3e'; ctx.lineWidth = 10; ctx.stroke();
    ctx.fillStyle = '#1a1a1a'; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; ctx.fillRect(128 + Math.sin(a) * 100 - 4, 128 - Math.cos(a) * 100 - 4, 8, 8); }
  });
  clockTex.colorSpace = THREE.SRGBColorSpace;
  const clock = new THREE.Group(); clock.position.set(0, 7.6, NAVE.z1 + 0.32); world.add(clock);
  hang(clock, new THREE.Mesh(new THREE.CircleGeometry(1.1, 32), new THREE.MeshStandardMaterial({ map: clockTex, roughness: 0.6 })));
  add(clock, new THREE.TorusGeometry(1.15, 0.08, 8, 32), iron).castShadow = false;
  const hourHand = add(clock, B(0.08, 0.55, 0.02), dark, 0, 0, 0.03); hourHand.geometry.translate(0, 0.27, 0); hourHand.castShadow = false;
  const minuteHand = add(clock, B(0.05, 0.85, 0.02), dark, 0, 0, 0.05); minuteHand.geometry.translate(0, 0.42, 0); minuteHand.castShadow = false;
  // A gable over the main door with the year.
  const gable = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-6, 0), new THREE.Vector2(6, 0), new THREE.Vector2(0, 2.6)])), brick);
  gable.position.set(0, ROOF_Y - 0.2, NAVE.z1 + 0.22); world.add(gable); keep.push(gable);
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 0.5), new THREE.MeshBasicMaterial({ map: sign('MERCADO CENTRAL DE ALMADENA', '#f2ece0', '#2a4a3e', 1024, 120), toneMapped: false }));
  plaque.position.set(0, 6.4, NAVE.z1 + 0.24); world.add(plaque); keep.push(plaque);
  // The iron and glass roof: trusses across the hall, glass panes between them, a ridge lantern.
  {
    const span = NAVE.x1 - NAVE.x0, depth = NAVE.z1 - NAVE.z0, cx = (NAVE.x0 + NAVE.x1) / 2, cz = (NAVE.z0 + NAVE.z1) / 2;
    for (const s of [-1, 1]) {
      const pane = add(statics, B(span / 2 + 0.6, 0.05, depth), roofGlass, cx + s * span / 4, ROOF_Y + 1.2, cz); pane.rotation.z = -s * Math.atan2(2.4, span / 2); pane.castShadow = false;
    }
    for (let z = NAVE.z0 + 2; z < NAVE.z1; z += 4) {
      add(statics, B(span, 0.18, 0.18), iron, cx, ROOF_Y, z).castShadow = false;
      for (const s of [-1, 1]) { const raf = add(statics, B(span / 2 + 0.4, 0.14, 0.14), iron, cx + s * span / 4, ROOF_Y + 1.2, z); raf.rotation.z = -s * Math.atan2(2.4, span / 2); raf.castShadow = false; }
      add(statics, B(0.12, 2.4, 0.12), iron, cx, ROOF_Y + 1.2, z).castShadow = false;
    }
    add(statics, B(4, 1.0, depth), roofGlass, cx, ROOF_Y + 2.9, cz).castShadow = false;
    add(statics, B(4.2, 0.12, depth + 0.2), iron, cx, ROOF_Y + 3.45, cz).castShadow = false;
    // The office ceiling.
    add(statics, B(OFICINA.x1 - OFICINA.x0, 0.1, OFICINA.z1 - OFICINA.z0), std('#ece6da', 0.9), (OFICINA.x0 + OFICINA.x1) / 2, 3.25, (OFICINA.z0 + OFICINA.z1) / 2).castShadow = false;
  }

  // ------------------------------------------------------------ furniture
  const rnd = random(7);
  const lightsAt: [number, number, number, string, number, number][] = [];
  function hang(parent: THREE.Object3D, mesh: THREE.Mesh) { parent.add(mesh); keep.push(mesh); return mesh; }
  const pile = (parent: THREE.Object3D, goods: string, w: number, d: number, y: number) => {
    const colors = GOODS[goods] ?? GOODS.fruit;
    const mats = colors.map(c => std(c, goods === 'fish' ? 0.3 : 0.7, goods === 'fish' ? 0.3 : 0));
    const cols = Math.max(2, Math.floor(w / 0.5));
    for (let k = 0; k < cols; k++) {
      const m = mats[k % mats.length], x = -w / 2 + (k + 0.5) * (w / cols);
      if (goods === 'fish') { const f = add(parent, S(0.12, 8, 6), m, x, y + 0.06, 0); f.scale.set(2.4, 0.5, 0.8); f.rotation.y = rnd() * 0.6 - 0.3; f.castShadow = false; continue; }
      if (goods === 'ham' || goods === 'sausage') { const h = add(parent, S(0.14, 8, 6), m, x, y + 0.9, -d / 2 + 0.1); h.scale.set(0.8, 2.2, 0.8); h.castShadow = false; add(parent, B(0.01, 0.4, 0.01), dark, x, y + 1.35, -d / 2 + 0.1).castShadow = false; continue; }
      if (goods === 'bread' || goods === 'cheese') { const b = add(parent, C(0.14, 0.15, goods === 'cheese' ? 0.14 : 0.1, 12), m, x, y + 0.07, 0); if (goods === 'bread') b.scale.set(1.6, 1, 0.8); b.castShadow = false; continue; }
      if (goods === 'flowers') { for (let j = 0; j < 3; j++) { const st = add(parent, C(0.01, 0.01, 0.5, 4), leaf, x + (j - 1) * 0.08, y + 0.25, 0); st.castShadow = false; add(parent, S(0.07, 6, 5), mats[(k + j) % mats.length], x + (j - 1) * 0.08, y + 0.52, 0).castShadow = false; } continue; }
      if (goods === 'melons') { const ml = add(parent, S(0.16, 10, 8), m, x, y + 0.14, 0); ml.scale.set(1.3, 1, 1); ml.castShadow = false; continue; }
      if (goods === 'spices' || goods === 'olives') { add(parent, C(0.18, 0.2, 0.22, 10), std('#c8b088', 0.9), x, y + 0.11, 0).castShadow = false; add(parent, C(0.02, 0.17, 0.1, 10), m, x, y + 0.26, 0).castShadow = false; continue; }
      // Fruit, vegetables, eggs, meat: a crate with a heap on top.
      add(parent, B(w / cols - 0.06, 0.12, d * 0.7), lightWood, x, y + 0.06, 0).castShadow = false;
      const heap = add(parent, S(0.2, 8, 6), m, x, y + 0.14, 0); heap.scale.set((w / cols) * 2.2, 0.6, d * 1.6); heap.castShadow = false;
    }
  };
  let stallNo = 0;
  for (const item of FURNITURE as { type: string; x: number; z: number; w: number; d: number; rot?: number; color?: string; goods?: string; name?: string; van?: boolean }[]) {
    const f = footprint(item), w = f.x1 - f.x0, d = f.z1 - f.z0, x = item.x, z = item.z;
    const g = new THREE.Group(); g.position.set(x, 0, z);
    const textured = ['stall', 'board', 'car', 'truck', 'easel', 'coldroom'].includes(item.type);
    (textured ? world : statics).add(g);
    const face = ((item.rot ?? 0) * Math.PI) / 2;
    const turned = new THREE.Group(); turned.rotation.y = face; g.add(turned);
    switch (item.type) {
      case 'stall': {
        // The counter faces +z in its own frame: goods on top, the sign on a frame above the stallholder.
        const W = item.w, Dp = item.d;
        add(turned, B(W, 0.9, Dp), wood, 0, 0.45);
        add(turned, B(W + 0.06, 0.05, Dp + 0.06), item.goods === 'fish' ? steel : marbleTop, 0, 0.92);
        if (item.goods === 'fish') add(turned, B(W - 0.2, 0.06, Dp - 0.2), ice, 0, 0.97).castShadow = false;
        pile(turned, item.goods ?? 'fruit', W - 0.3, Dp - 0.2, 0.95);
        const outside = z > NAVE.z1;
        const [a, b] = AWNINGS[stallNo++ % AWNINGS.length];
        for (const s of [-1, 1]) add(turned, B(0.06, 2.6, 0.06), outside ? metal : iron, s * (W / 2 - 0.05), 1.3, -Dp / 2 - 0.9).castShadow = false;
        if (outside) {
          // A striped awning over the street stall.
          const aw = hang(turned, new THREE.Mesh(new THREE.PlaneGeometry(W + 0.4, 2.6), new THREE.MeshStandardMaterial({ map: awningTexture(a, b), roughness: 0.9, side: THREE.DoubleSide })));
          aw.rotation.x = -Math.PI / 2 + 0.25; aw.position.set(0, 2.55, -0.3);
          for (const s of [-1, 1]) add(turned, B(0.05, 2.3, 0.05), metal, s * (W / 2 + 0.1), 1.15, Dp / 2 + 0.6).castShadow = false;
        }
        const label = hang(turned, new THREE.Mesh(new THREE.PlaneGeometry(Math.min(W, 3.2), 0.42), new THREE.MeshBasicMaterial({ map: sign(item.name ?? 'PUESTO', a, '#ffffff', 1024, 136), toneMapped: false, side: THREE.DoubleSide })));
        label.position.set(0, 2.45, -Dp / 2 - 0.9);
        break;
      }
      case 'tree': add(g, C(0.18, 0.24, 3.2, 8), std('#6a5a48', 0.95), 0, 1.6); { const c = add(g, S(2.2, 10, 8), leaf, 0, 4.6, 0); c.scale.set(1, 0.8, 1); c.castShadow = false; } break;
      case 'lamppost': add(g, C(0.06, 0.1, 4.2, 8), iron, 0, 2.1); add(g, B(0.35, 0.45, 0.35), std('#f2ecd8', 0.4), 0, 4.4, 0).castShadow = false; break;
      case 'bench': {
        add(turned, B(item.w, 0.06, item.d), lightWood, 0, 0.44); add(turned, B(item.w, 0.4, 0.05), lightWood, 0, 0.72, -item.d / 2 + 0.03);
        for (const s of [-1, 1]) add(turned, B(0.06, 0.44, item.d), iron, s * (item.w / 2 - 0.15), 0.22, 0);
        break;
      }
      case 'car': {
        // The white van of the honey seller, back doors open.
        const paint = std(item.color ?? '#e8e4da', 0.35, 0.4);
        add(g, B(w, 1.8, d * 0.7), paint, 0, 1.15, -d * 0.15); add(g, B(w, 1.1, d * 0.3), paint, 0, 0.8, d * 0.35);
        add(g, B(w - 0.1, 0.5, 0.04), glassMat, 0, 1.45, d * 0.5 + 0.01).castShadow = false;
        for (const a of [-1, 1]) for (const s of [-1, 1]) { const wh = add(g, C(0.34, 0.34, 0.24, 14), dark, s * (w / 2 - 0.08), 0.34, a * (d / 2 - 0.8)); wh.rotation.z = Math.PI / 2; }
        break;
      }
      case 'truck': {
        const paint = std(item.color ?? '#d8d2c4', 0.4, 0.3);
        add(g, B(w, 2.6, d * 0.72), paint, 0, 1.75, -d * 0.14);
        add(g, B(w, 1.9, d * 0.26), std('#2a5a8a', 0.4, 0.4), 0, 1.4, d * 0.37); add(g, B(w - 0.1, 0.6, 0.04), glassMat, 0, 1.9, d / 2 + 0.01).castShadow = false;
        const side = hang(g, new THREE.Mesh(new THREE.PlaneGeometry(d * 0.6, 0.8), new THREE.MeshBasicMaterial({ map: sign('FRUTAS DEL VALLE', '#f2ece0', '#2a5a8a', 1024, 160), side: THREE.DoubleSide })));
        side.rotation.y = Math.PI / 2; side.position.set(w / 2 + 0.02, 2.0, -d * 0.14);
        for (const a of [-1, 1]) for (const s of [-1, 1]) { const wh = add(g, C(0.45, 0.45, 0.3, 14), dark, s * (w / 2 - 0.1), 0.45, a * (d / 2 - 1.0)); wh.rotation.z = Math.PI / 2; }
        break;
      }
      case 'desk': add(turned, B(item.w, 0.06, item.d), wood, 0, 0.76); add(turned, B(item.w, 0.72, 0.05), wood, 0, 0.37, -item.d / 2 + 0.03); for (const s of [-1, 1]) add(turned, B(0.05, 0.72, item.d), wood, s * (item.w / 2 - 0.03), 0.37, 0); add(turned, B(0.5, 0.32, 0.04), dark, 0.4, 0.98, -0.15); add(turned, B(0.3, 0.02, 0.22), white, -0.4, 0.8, 0.05).castShadow = false; break;
      case 'scale': {
        // The public scale of 1906, for anyone who doubts their kilo.
        add(g, B(w * 0.8, 0.9, d * 0.8), iron, 0, 0.45); add(g, B(w, 0.05, d), steel, 0, 0.92);
        add(g, C(0.03, 0.03, 0.6, 6), iron, 0, 1.25, -0.25);
        const dial = hang(g, new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), new THREE.MeshBasicMaterial({ map: canvas(128, 128, ctx => { ctx.fillStyle = '#f4ecd8'; ctx.beginPath(); ctx.arc(64, 64, 62, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#c83a3a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(64, 64); ctx.lineTo(96, 30); ctx.stroke(); }) })));
        dial.position.set(0, 1.6, -0.24);
        break;
      }
      case 'board': {
        const m = hang(turned, new THREE.Mesh(new THREE.PlaneGeometry(item.w, 1.3), new THREE.MeshBasicMaterial({ map: canvas(512, 280, ctx => {
          ctx.fillStyle = '#b89060'; ctx.fillRect(0, 0, 512, 280);
          const r = random(5); for (let k = 0; k < 9; k++) { ctx.fillStyle = ['#f2ece0', '#f2e080', '#c8e0f2', '#f2c8c8'][k % 4]; ctx.save(); ctx.translate(30 + (k % 3) * 160 + r() * 20, 20 + Math.floor(k / 3) * 85 + r() * 10); ctx.rotate(r() * 0.2 - 0.1); ctx.fillRect(0, 0, 120, 70); ctx.restore(); }
        }) })));
        m.position.set(0, 1.6, 0.04);
        add(turned, B(item.w + 0.1, 1.4, 0.04), wood, 0, 1.6, 0).castShadow = false;
        break;
      }
      case 'coldroom': {
        add(g, B(w, 2.6, d), white, 0, 1.3);
        add(g, B(1.0, 2.1, 0.06), steel, 0, 1.05, d / 2 + 0.02).castShadow = false;
        add(g, B(0.05, 0.4, 0.06), dark, 0.4, 1.1, d / 2 + 0.07).castShadow = false;
        break;
      }
      case 'bar': {
        add(g, B(w, 1.05, d), wood, 0, 0.525); add(g, B(w + 0.08, 0.05, d + 0.08), marbleTop, 0, 1.07);
        const long = w > d;
        for (let k = 0; k < 4; k++) add(g, C(0.04, 0.035, 0.08, 10), white, long ? -w / 2 + 0.6 + k * (w - 1.2) / 3 : 0, 1.13, long ? 0 : -d / 2 + 0.5 + k * (d - 1) / 3).castShadow = false;
        if (long && z > BAR.z0 + 6) add(g, B(0.5, 0.45, 0.4), steel, 1.6, 1.32, 0);
        break;
      }
      case 'hightable': add(g, C(w / 2, w / 2, 0.04, 16), wood, 0, 1.04); add(g, C(0.04, 0.05, 1.0, 8), iron, 0, 0.5); add(g, C(0.24, 0.26, 0.03, 14), iron, 0, 0.015); add(g, C(0.035, 0.03, 0.12, 8), std('#8a2a1a', 0.3), 0.1, 1.12, 0).castShadow = false; break;
      case 'barrel': { const b = add(g, C(w / 2 - 0.04, w / 2 - 0.08, 0.9, 14), wood, 0, 0.45); b.scale.set(1, 1, 1); for (const y of [0.15, 0.75]) add(g, C(w / 2 - 0.02, w / 2 - 0.02, 0.05, 14), iron, 0, y).castShadow = false; add(g, C(w / 2 - 0.1, w / 2 - 0.1, 0.02, 14), std('#4a5a2a', 0.5), 0, 0.91).castShadow = false; break; }
      case 'icebox': add(g, B(w, 0.85, d), std('#e8eef2', 0.4), 0, 0.425); add(g, B(w - 0.1, 0.06, d - 0.1), ice, 0, 0.88).castShadow = false; break;
      case 'crate': for (let k = 0; k < 2; k++) add(g, B(w - 0.02, 0.38, d - 0.02), lightWood, 0, 0.2 + k * 0.4, 0); pile(g, item.x > 0 ? 'melons' : 'veg', w - 0.2, d - 0.2, 0.8); break;
      case 'pallet': add(g, B(w, 0.14, d), lightWood, 0, 0.07); for (let k = 0; k < 2; k++) add(g, B(w - 0.1, 0.22, d - 0.1), std(['#b89a6a', '#8a7a6a'][k], 0.95), 0, 0.25 + k * 0.23, 0); break;
      case 'handtruck': { add(g, B(0.5, 0.04, 0.3), metal, 0, 0.04, 0.1); for (const s of [-1, 1]) { add(g, C(0.02, 0.02, 1.2, 6), metal, s * 0.2, 0.62, -0.12); const wh = add(g, C(0.12, 0.12, 0.06, 12), dark, s * 0.24, 0.12, -0.1); wh.rotation.z = Math.PI / 2; } add(g, B(0.42, 0.4, 0.3), std('#b89a6a', 0.95), 0, 0.26, 0.12); break; }
      case 'shelf': {
        add(g, B(w, 2.2, d), wood, 0, 1.1);
        const long = item.d > item.w, L = long ? item.d : item.w;
        for (let y = 0; y < 4; y++) for (let k = 0; k < Math.floor(L / 0.14); k++) {
          const c = ['#2a3a5a', '#5a2a2a', '#3a4a2a', '#c8b088'][Math.floor(rnd() * 4)];
          const bk = add(g, B(long ? 0.24 : 0.1, 0.34, long ? 0.1 : 0.24), std(c, 0.8), long ? -0.2 : -L / 2 + 0.1 + k * 0.14, 0.45 + y * 0.5, long ? -L / 2 + 0.1 + k * 0.14 : 0.2);
          bk.castShadow = false;
        }
        break;
      }
      case 'easel': {
        // The architect's plan of the new car park, on its easel.
        for (const a of [-1, 1]) { const leg = add(g, B(0.05, 1.9, 0.05), lightWood, a * 0.45, 0.95, 0); leg.rotation.z = -a * 0.12; }
        add(g, B(1.1, 0.05, 0.12), lightWood, 0, 0.75, 0.05);
        const plan = hang(g, new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.75), new THREE.MeshBasicMaterial({ map: canvas(256, 192, ctx => { ctx.fillStyle = '#e8eef2'; ctx.fillRect(0, 0, 256, 192); ctx.strokeStyle = '#2a4a8a'; ctx.lineWidth = 2; for (let k = 0; k < 8; k++) { ctx.strokeRect(20 + k * 28, 40, 22, 50); ctx.strokeRect(20 + k * 28, 110, 22, 50); } ctx.fillStyle = '#2a4a8a'; ctx.font = '700 18px Arial'; ctx.fillText('PARKING · P-1', 20, 26); }) })));
        plan.position.set(0, 1.2, 0.09); plan.rotation.x = -0.1;
        break;
      }
      case 'steps': for (let k = 0; k < 2; k++) add(g, B(item.w, 0.08, item.d / 2), stone, 0, 0.04 + k * 0.04, -k * item.d / 4).castShadow = false; break;
      default: add(g, B(w, 0.8, d), dark, 0, 0.4);
    }
  }

  // ------------------------------------------------------------ the dog
  // Lucero, brown with one white ear, asleep by the dock after his fourteen breakfasts. Not solid, not a person.
  {
    const dog = new THREE.Group(); dog.position.set(18.8, 0, -22.6); dog.rotation.y = 0.6; world.add(dog);
    const fur = std('#8a5a32', 0.95);
    const body = add(dog, S(0.28, 10, 8), fur, 0, 0.22, 0); body.scale.set(0.9, 0.7, 1.6);
    add(dog, S(0.16, 10, 8), fur, 0, 0.26, 0.48);
    add(dog, B(0.08, 0.14, 0.04), std('#f2ece0', 0.9), 0.1, 0.38, 0.46).castShadow = false;
    add(dog, B(0.08, 0.14, 0.04), fur, -0.1, 0.38, 0.46).castShadow = false;
    add(dog, B(0.07, 0.05, 0.1), dark, 0, 0.24, 0.64).castShadow = false;
    const tail = add(dog, C(0.03, 0.02, 0.3, 6), fur, 0, 0.24, -0.5); tail.rotation.x = 1.2; tail.castShadow = false;
  }

  // ------------------------------------------------------------ lights
  // Pendant lamps over the aisles and the bar; daylight does most of the work.
  const lamps: { light: THREE.PointLight; base: number }[] = [];
  const lampSpots: [number, number, number, string, number, number][] = [
    [-20, 5.2, 8, '#fff0d8', 4, 14], [20, 5.2, 8, '#fff0d8', 4, 14], [-20, 5.2, -5, '#fff0d8', 4, 14], [0, 4.2, -5, '#ffd8a0', 5, 10],
    [18, 5.2, -5, '#fff0d8', 4, 14], [-20, 5.2, -19, '#e8f4ff', 5, 16], [0, 5.2, -19, '#fff0d8', 4, 14], [16, 5.2, -19, '#fff0d8', 3, 12], [26, 3.0, -20, '#fff4e8', 3, 8],
    ...lightsAt,
  ];
  for (const [x, y, z, color, intensity, range] of lampSpots) {
    if (opts.low && intensity < 4) continue;
    const l = new THREE.PointLight(color, intensity, range, 1.6);
    l.position.set(x, y, z); world.add(l); lamps.push({ light: l, base: intensity });
    if (y > 4) {
      add(statics, C(0.01, 0.01, ROOF_Y - y, 4), dark, x, (ROOF_Y + y) / 2, z).castShadow = false;
      add(statics, C(0.08, 0.4, 0.3, 14, ), std('#2a4a3e', 0.5, 0.4), x, y + 0.15, z).castShadow = false;
      add(statics, S(0.1, 8, 6), lampMat, x, y, z).castShadow = false;
    }
  }

  if (real) fitSurfaces(world);
  batchStatic(statics, keep);

  // ------------------------------------------------------------ people
  const npcs: Npc[] = [];
  // Realistic bodies sit a little lower than the simple ones: lift them so their shoes stay on the floor.
  const seatLift = (seat?: boolean) => (seat ? (real ? 0.06 : 0.04) : 0);
  for (const s of SCENES) {
    const people = [{ ...s.npc, pose: s.pose, mood: s.mood, look: s.look, main: true }, ...(s.extras ?? []).map(e => ({ ...e, main: false }))];
    for (const p of people) {
      const anyP = p as typeof p & { seat?: boolean; y?: number };
      const person = makePerson(p.look as Look, p.pose, { seat: anyP.seat, mood: p.mood });
      person.root.position.set(p.x, (anyP.y ?? 0) + seatLift(anyP.seat), p.z); person.root.rotation.y = p.heading;
      world.add(person.root);
      npcs.push({ person, scene: s.id, main: p.main, x: p.x, z: p.z, y: anyP.y ?? 0, heading: p.heading, baseMood: p.mood ?? 'neutral', seated: Boolean(anyP.seat) || p.pose === 'sit' || p.pose === 'lie', body: (p.look as Look).body, seed: npcs.length * 31 + 7 });
    }
  }
  const crowd = (list: typeof CROWD, talk: boolean) => list.forEach((c, i) => {
    const any = c as typeof c & { seat?: boolean; y?: number; mood?: string };
    const look = talk ? CROWD_LOOKS[i] : { ...VISITORS[i % VISITORS.length], seed: 600 + i * 7 };
    const person = makePerson(look, c.pose, { seat: any.seat, mood: any.mood });
    person.root.position.set(c.x, (any.y ?? 0) + seatLift(any.seat), c.z); person.root.rotation.y = c.heading;
    world.add(person.root);
    // Stallholders (the first seven fillers) stay all morning; customers come and go.
    npcs.push({ person, x: c.x, z: c.z, y: any.y ?? 0, heading: c.heading, baseMood: any.mood ?? 'neutral', seated: Boolean(any.seat), talk: talk ? String(i) : undefined, key: talk ? undefined : `mercado-${i}`, body: look.body, seed: (talk ? 300 : 500) + i, queue: !talk && i >= 7 });
  });
  crowd(CROWD, true);
  crowd(FILLERS, false);
  const movers: Mover[] = [];
  WALKERS.forEach((walker, i) => {
    const person = makePerson(walker.look as Look, 'stand', {});
    if ((walker as Walker & { carry?: boolean }).carry) {
      // The porter's stack of fruit boxes.
      const held = new THREE.Group(); held.position.set(0, 1.0, 0.34); person.root.add(held);
      for (let k = 0; k < 2; k++) add(held, B(0.5, 0.22, 0.36), lightWood, 0, k * 0.23, 0).castShadow = false;
      add(held, S(0.2, 8, 6), std('#e8862a', 0.7), 0, 0.42, 0).scale.set(1.1, 0.4, 0.8);
    }
    world.add(person.root);
    movers.push({ walker, person, offset: i * 13.7, x: walker.path[0][0], z: walker.path[0][1], body: (walker.look as Look).body, seed: 900 + i * 3, key: `paseo-${i}` });
  });

  const spots = SCENES.map(s => { const spot = buildSpot(s.id, s.spot.x, s.spot.z); world.add(spot.group); return spot; });

  // ------------------------------------------------------------ the sky
  const sky = new THREE.Group(); sky.name = 'cielo'; scene.add(sky);
  const dome = skyDome(); sky.add(dome.dome);
  world.add(town(opts.low));
  const sun = new THREE.Mesh(new THREE.CircleGeometry(10, 24), new THREE.MeshBasicMaterial({ color: '#fff4d8', fog: false, toneMapped: false }));
  sky.add(sun);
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


  // ------------------------------------------------------------ the day
  let k = 0;
  function applySky() {
    (dome.material.uniforms.uPhase as { value: number }).value = k;
    // The sun climbs from the east at dawn to high in the south at midday, then drifts west.
    const a = -1.2 + Math.min(k, 1) * 1.1 + Math.max(0, k - 1) * 0.5, el = 0.12 + Math.min(k, 1) * 0.9 - Math.max(0, k - 1) * 0.15;
    sun.position.set(Math.sin(a) * 330, Math.sin(el) * 330, -Math.cos(a) * 330); sun.lookAt(0, 0, 0);
    const fogCol = k < 0.3 ? '#c8b0a8' : '#c8d8e4';
    if (scene.fog) (scene.fog as THREE.Fog).color.set(fogCol);
    if (scene.background instanceof THREE.Color) scene.background.set(fogCol);
    // The pendant lamps matter at dawn; at midday the glass roof lets the sun in.
    for (const l of lamps) l.light.intensity = l.base * (k < 0.3 ? 1 : 0.45);
    // The clock over the door: from half past six to two.
    const hours = 6.5 + Math.min(k, 1) * 6.75 + Math.max(0, k - 1) * 0.75;
    hourHand.rotation.z = -(hours / 12) * Math.PI * 2; minuteHand.rotation.z = -((hours % 1)) * Math.PI * 2;
  }
  applySky();
  function setSky(phase: number) { k = Number.isFinite(phase) ? Math.max(0, Math.min(2, phase)) : 0; applySky(); }
  // Customers arrive through the morning and thin out before two; stallholders stay.
  function setCrowd(level: number) {
    const v = Number.isFinite(level) ? level : 1;
    for (const n of npcs) if (n.key) n.hidden = n.queue ? (v < 0.6 && n.seed % 2 === 0) || v < 0.35 : false;
  }

  function bodies(): Body[] {
    const out: Body[] = [];
    for (const n of npcs) if (!n.hidden) out.push({ x: n.x, z: n.z, who: n });
    for (const m of movers) out.push({ x: m.x, z: m.z, who: m });
    return out;
  }

  const wp = new THREE.Vector3();
  const far = opts.low ? 34 : 52;
  let farTick = 0;
  function animate(t: number, dt: number, px: number, pz: number, camera: THREE.Camera) {
    clockNow = t;
    sky.position.copy(camera.position);
    for (const spot of spots) {
      spot.gem.position.y = 2.3 + Math.sin(t * 2 + spot.group.position.x) * 0.12;
      spot.gem.rotation.y += dt * 1.5;
      spot.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.03);
    }
    for (const m of movers) {
      const at = walkerAt(m.walker, t + m.offset);
      m.x = at.x; m.z = at.z; m.moving = at.moving; m.heading = at.heading;
      m.person.root.position.set(at.x, 0.04, at.z); // the stride dips a heel a little: keep both shoes on the ground
      m.person.root.rotation.y = at.heading;
      animatePerson(m.person, dt, at.moving ? m.walker.speed : 0, false);
    }
    farTick++;
    for (const npc of npcs) {
      const d = Math.max(Math.abs(npc.x - px), Math.abs(npc.z - pz));
      npc.person.root.visible = !npc.hidden && d < far;
      if (!npc.person.root.visible) continue;
      const kids = npc.person.root.children.length; // grows when the real body arrives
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
      const pool = [...npcs.filter(n => !n.main && !n.hidden), ...movers].filter(n => { const dd = Math.hypot(n.x - px, n.z - pz); return dd > 1.5 && dd < 11; });
      if (pool.length && bubbles.length < 2) {
        const npc = pool[Math.floor(Math.random() * pool.length)];
        if (!bubbles.some(b => b.npc === npc)) say(npc, CHATTER[Math.floor(Math.random() * CHATTER.length)]);
      }
    }
  }

  return { npcs, movers, spots, animate, setSceneMood, setSky, setCrowd, bodies, say };
}
