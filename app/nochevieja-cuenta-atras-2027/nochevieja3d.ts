// Nochevieja: la cuenta atrás a 2027 · Monteclaro in three.js on the last
// night of 2026. Down in the street: the Plaza del Reloj, paved in stone, with
// the Torre del Reloj (1866) in the middle (four glowing faces, the bell la
// Rosario in the belfry), the edificio Aurora (1928) and the blocks round the
// square with their lit windows, the fruit shop of Félix, the ambulance on
// duty, the fountain, the año viejo at the corner of the calle del Olmo and
// the city packed behind the crowd barrier, fuller as midnight comes. Up on
// the roof of the Aurora (24 m): the neighbours' party, the stage, the DJ
// booth, the bar, the gift table, the flowerpots, the washing line where the
// wishes hang, the water tank, the laundry shed, the long table and the stair
// hut. At midnight the fireworks draw «2027» over the tower. Everything solid
// comes from layout.mjs, so what you see is what you bump into.
import * as THREE from 'three';
import { batchStatic, canvas, facadeTextures, random } from '../noche-abierta/build3d';
import { addBlobShadow, animatePerson, createPerson, setMood, setPose, type Look, type Person } from '../noche-abierta/people3d';
import { fitSurfaces, surface } from '../mundo-real/real3d';
import {
  AURORA, BARRIER_Z, CHATTER, CROWD, EAST_BLOCK, FILLERS, FOUNTAIN, FURNITURE, HUT, LIFTS, ROOF_Y, SCENES, SHED, TANK, TOWER, WALKERS, WALLS, WEST_BLOCK,
  footprint, walkerAt, type Floor, type Walker,
} from './layout.mjs';

export type Npc = { person: Person; floor: Floor; scene?: string; main?: boolean; x: number; z: number; y: number; heading: number; baseMood: string; seated?: boolean; talk?: string; key?: string; body?: string; seed: number; angryUntil?: number; kids?: number };
export type Mover = { walker: Walker; floor: Floor; person: Person; offset: number; x: number; z: number; moving?: boolean; body?: string; seed: number; key: string; angryUntil?: number; heading?: number };
export type Spot = { id: string; floor: Floor; group: THREE.Group; ring: THREE.Mesh; gem: THREE.Mesh; material: THREE.MeshBasicMaterial };
export type Body = { x: number; z: number; radius?: number; who: Npc | Mover };
export type Nochevieja = {
  npcs: Npc[];
  movers: Mover[];
  spots: Spot[];
  animate: (t: number, dt: number, px: number, pz: number, floor: Floor, camera: THREE.Camera) => void;
  setSceneMood: (id: string | null, mood: string | null) => void;
  /** 0 at nine, 1 just before the chimes (the square fills up), 2 the new year (fireworks). */
  setNight: (phase: number) => void;
  /** The four faces of the tower: stopped at 20:47 until Ezequiel fixes it. */
  setClock: (hhmm: string) => void;
  /** How many wishes hang on the washing line. */
  setWall: (n: number) => void;
  /** The bell swings and the fireworks start. */
  chime: () => void;
  bodies: (floor: Floor) => Body[];
  say: (who: Npc | Mover, text: string, seconds?: number, yell?: boolean) => void;
};

export const talking = new WeakSet<Person>();
export const yOf = (floor: string) => (floor === 'azotea' ? ROOF_Y : 0);

const std = (color: string, roughness = 0.85, metalness = 0, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
const B = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const C = (rt: number, rb: number, h: number, s = 14) => new THREE.CylinderGeometry(rt, rb, h, s);
function add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0, ry = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}
function sign(text: string, bg = '#1a1a22', fg = '#f4e8c8', w = 512, h = 128, font = 'Georgia, serif') {
  return canvas(w, h, ctx => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = fg; ctx.lineWidth = 5; ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const lines = text.split('\n');
    const size = Math.round(h * (lines.length > 1 ? 0.3 : 0.42));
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
// Box UVs in tiles of the facade texture (12 m × 12.8 m: 4 × 4 windows), so
// windows keep their size on every face of every building.
function facadeBox(w: number, h: number, d: number) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv as THREE.BufferAttribute;
  // Faces in order +x, -x, +y, -y, +z, -z; four vertices each.
  const sizes: [number, number][] = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) {
    const i = f * 4 + k;
    uv.setXY(i, uv.getX(i) * sizes[f][0] / 12, uv.getY(i) * sizes[f][1] / 12.8);
  }
  return g;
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
const Lk = (skin: string, age: string, body: string, hairStyle: string, hairColor: string, top: string, topColor: string, bottom: string, bottomColor: string, extras: string[] = [], seed = 0): Look =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras, seed });
// The seventeen who talk, in the order of CROWD and invitados.mjs, dressed for
// a cold last night of the year (coats and scarves in the square, party
// clothes on the roof).
const CROWD_LOOKS: Look[] = [
  Lk('#f0d6c0', 'young', 'm', 'short', '#3a2a1a', 'coat', '#2a3a5a', 'jeans', '#24304a', ['scarf', 'backpack'], 401), // Iker
  Lk('#e2b896', 'adult', 'f', 'bob', '#5a3a1a', 'coat', '#7a2a3a', 'pants', '#1a1a22', ['scarf', 'bag'], 402), // Begoña
  Lk('#8d5a3c', 'adult', 'f', 'braids', '#120d0b', 'coat', '#e8a020', 'pants', '#2a2a30', ['hat'], 403), // Wendy
  Lk('#c99468', 'elderly', 'm', 'short', '#d8d8d8', 'coat', '#3a3a3a', 'pants', '#2a2a2a', ['mustache', 'hat'], 404), // Don Aurelio
  Lk('#e8c0a0', 'adult', 'f', 'long', '#2a1a12', 'coat', '#4a6a8a', 'jeans', '#24304a', ['earrings', 'scarf'], 405), // Sofía
  Lk('#dcae88', 'adult', 'm', 'buzz', '#3a2a1a', 'jacket', '#e8e0d0', 'pants', '#2a2a2a', ['beard'], 406), // Bruno
  Lk('#d8a882', 'young', 'f', 'ponytail', '#6a3a1a', 'dress', '#c0306a', 'skirt', '#c0306a', ['earrings'], 407), // Nerea
  Lk('#3a2418', 'young', 'm', 'short', '#120d0b', 'suit', '#2a2a3a', 'pants', '#2a2a3a', [], 408), // Óliver
  Lk('#e8c0a0', 'elderly', 'f', 'bun', '#e8e8e8', 'coat', '#5a4a6a', 'skirt', '#2a2a2a', ['glasses', 'scarf'], 409), // Doña Pura
  Lk('#c48f69', 'old', 'm', 'bald', '#a0a0a0', 'sweater', '#4a5a4a', 'pants', '#2a2a2a', ['glasses'], 410), // Joaquín
  Lk('#b9825c', 'adult', 'f', 'curly', '#2a1a12', 'dress', '#1a6a6a', 'skirt', '#1a6a6a', ['earrings'], 411), // Inma
  Lk('#f0d6c0', 'teen', 'm', 'curly', '#c89050', 'hoodie', '#3a3a8a', 'jeans', '#24304a', ['headphones'], 412), // Kevin
  Lk('#a8724e', 'adult', 'f', 'afro', '#120d0b', 'jacket', '#e8c020', 'jeans', '#24304a', [], 413), // Celeste
  Lk('#e2b896', 'adult', 'm', 'short', '#2a2a2a', 'shirt', '#8a1a2a', 'pants', '#1a1a22', ['glasses'], 414), // Rubén
  Lk('#c99468', 'adult', 'f', 'long', '#120d0b', 'dress', '#d8b040', 'skirt', '#d8b040', ['earrings'], 415), // Mariela
  Lk('#dcae88', 'elderly', 'm', 'short', '#e8e8e8', 'suit', '#3a3028', 'pants', '#3a3028', ['mustache', 'glasses'], 416), // Don Anselmo
  Lk('#e8c0a0', 'young', 'f', 'bob', '#1a1210', 'sweater', '#c84a2a', 'jeans', '#24304a', [], 417), // Alba
];
const PARTY: Look[] = [
  Lk('#c99468', 'adult', 'f', 'long', '#120d0b', 'dress', '#2a2a6a', 'skirt', '#2a2a6a', ['earrings'], 501),
  Lk('#8d5a3c', 'adult', 'm', 'short', '#120d0b', 'shirt', '#e8e0d0', 'pants', '#1a1a22', [], 502),
  Lk('#e8c0a0', 'young', 'f', 'ponytail', '#6a2a18', 'sweater', '#e8c040', 'jeans', '#24304a', [], 503),
  Lk('#a8724e', 'old', 'm', 'short', '#9a9a9a', 'suit', '#2a2a2a', 'pants', '#2a2a2a', ['mustache'], 504),
  Lk('#5a3a28', 'young', 'm', 'buzz', '#120d0b', 'jacket', '#8a1a2a', 'pants', '#2a2a2a', [], 505),
  Lk('#dcae88', 'adult', 'f', 'bun', '#3a2416', 'dress', '#6a1a3a', 'skirt', '#6a1a3a', ['earrings'], 506),
  Lk('#c48f69', 'adult', 'm', 'curly', '#2a1a12', 'sweater', '#2a5a4a', 'pants', '#3a3028', ['glasses'], 507),
  Lk('#f0d6c0', 'old', 'f', 'bob', '#c8c8c8', 'coat', '#8a3a3a', 'skirt', '#2a2a2a', ['glasses', 'scarf'], 508),
];
const STREET: Look[] = [
  Lk('#e2b896', 'adult', 'm', 'short', '#3a2a1a', 'coat', '#3a3a4a', 'jeans', '#24304a', ['scarf'], 601),
  Lk('#c99468', 'young', 'f', 'long', '#2a1a12', 'coat', '#c84a5a', 'pants', '#1a1a22', ['scarf'], 602),
  Lk('#8d5a3c', 'adult', 'm', 'cap', '#120d0b', 'jacket', '#2a4a3a', 'pants', '#2a2a2a', [], 603),
  Lk('#f0d6c0', 'elderly', 'f', 'bun', '#e8e8e8', 'coat', '#4a3a5a', 'skirt', '#2a2a2a', ['glasses'], 604),
  Lk('#b9825c', 'teen', 'f', 'ponytail', '#120d0b', 'hoodie', '#e8a020', 'jeans', '#24304a', [], 605),
  Lk('#a8724e', 'adult', 'm', 'short', '#2a2a2a', 'coat', '#5a4a3a', 'pants', '#1a1a22', ['beard', 'hat'], 606),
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

// ---------------------------------------------------------------- the night sky
const SKY_R = 420;
function skyDome() {
  const geo = new THREE.SphereGeometry(SKY_R * 1.02, 48, 24);
  const material = new THREE.ShaderMaterial({
    uniforms: { uFlash: { value: 0 }, uTint: { value: new THREE.Color('#ffffff') } },
    vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 vDir; uniform float uFlash; uniform vec3 uTint;
      void main() {
        float h = clamp(vDir.y, -0.1, 1.0);
        vec3 zenith = vec3(0.012, 0.02, 0.06), horizon = vec3(0.10, 0.10, 0.18);
        vec3 col = mix(horizon, zenith, pow(max(h, 0.0), 0.45));
        // The orange glow of the city lights on the horizon.
        col += vec3(0.20, 0.10, 0.04) * exp(-max(h, 0.0) * 9.0);
        col += uFlash * uTint * 0.35 * exp(-max(h, 0.0) * 2.0);
        if (vDir.y < 0.0) col = vec3(0.05, 0.04, 0.05);
        gl_FragColor = vec4(col, 1.0);
      }`,
    side: THREE.BackSide, depthWrite: false, fog: false,
  });
  const dome = new THREE.Mesh(geo, material);
  dome.renderOrder = -4;
  dome.frustumCulled = false;
  return { dome, material };
}
function stars(n: number) {
  const pos = new Float32Array(n * 3);
  const rnd = random(2027);
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, y = 0.12 + rnd() * 0.88, r = Math.sqrt(1 - y * y);
    pos.set([Math.cos(a) * r * SKY_R * 0.95, y * SKY_R * 0.95, Math.sin(a) * r * SKY_R * 0.95], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color: '#e8eeff', size: 1.4, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.85, depthWrite: false }));
  p.renderOrder = -3; p.frustumCulled = false;
  return p;
}

// The «2027» the last fireworks draw over the tower: points sampled from text.
function textPoints(text: string, max: number) {
  const el = document.createElement('canvas'); el.width = 320; el.height = 120;
  const ctx = el.getContext('2d')!;
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 320, 120);
  ctx.fillStyle = '#fff'; ctx.font = '900 104px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 160, 62);
  const data = ctx.getImageData(0, 0, 320, 120).data;
  const out: [number, number][] = [];
  for (let y = 0; y < 120; y += 3) for (let x = 0; x < 320; x += 3) if (data[(y * 320 + x) * 4] > 128) out.push([x / 320 - 0.5, 0.5 - y / 120]);
  const step = Math.max(1, out.length / max);
  const pick: [number, number][] = [];
  for (let i = 0; i < out.length; i += step) pick.push(out[Math.floor(i)]);
  return pick;
}

// ---------------------------------------------------------------- the city
export function buildNochevieja(scene: THREE.Scene, opts: { low: boolean; shadows: boolean; real: boolean }): Nochevieja {
  const real = opts.real;
  const world = new THREE.Group();
  world.name = 'monteclaro';
  scene.add(world);
  const statics = new THREE.Group();
  world.add(statics);
  // The roof of the Aurora: everything on it is placed in roof coordinates.
  const roof = new THREE.Group();
  roof.position.y = ROOF_Y;
  statics.add(roof);
  const keep: THREE.Object3D[] = [];
  const rnd = random(3112);
  // Things that move or change every frame stay out of the static batches.
  const anim: { beacons: THREE.Mesh[]; lifts: Spot[] } = { beacons: [], lifts: [] };

  // Materials: photographic in realistic mode, plain colours on phones.
  const cobbles = real ? surface('cobblestone_floor_04', '#9a9088') : std('#6e6862', 0.95);
  const asphalt = real ? surface('asphalt_02', '#6a6a6a') : std('#2e3034', 0.95);
  const pavement = real ? surface('concrete_floor_02', '#a8a098') : std('#7a7670', 0.95);
  const roofFloor = real ? surface('large_floor_tiles_02', '#b89a80') : std('#8a6e58', 0.92);
  const stone = real ? surface('concrete_wall_008', '#c8b89a') : std('#b0a084', 0.92);
  const plaster = real ? surface('plastered_wall_04', '#e8dcc8') : std('#d8ccb8', 0.92);
  const brick = real ? surface('red_brick_03', '#b86a4a') : std('#9a5038', 0.85);
  const wood = real ? surface('wood_planks', '#8a6a4a') : std('#6a4a30', 0.8);
  const tableWood = real ? surface('wood_table_001', '#7a5a3a') : std('#5a3a22', 0.75);
  const tin = real ? surface('metal_plate', '#9aa0a4', { metalness: 0.5 }) : std('#7a8088', 0.5, 0.5);
  const metal = std('#6a7078', 0.4, 0.7), dark = std('#1a1c20', 0.7), white = std('#ecebe6', 0.6), black = std('#0e0e10', 0.5);
  const cloth = std('#f2ece0', 0.95), redCloth = std('#a8202a', 0.9), gold = std('#d8b24a', 0.3, 0.7), bronze = std('#8a6a3a', 0.35, 0.8);
  const water = std('#1a3048', 0.1, 0.3), leaf = std('#2f5a2a', 0.9), terracotta = std('#a8583a', 0.85), lemon = std('#e8d020', 0.6);
  const glassMat = std('#1a2430', 0.1, 0.5, { transparent: true, opacity: 0.6 });
  const shopGlow = new THREE.MeshStandardMaterial({ color: '#2a2418', emissive: '#ffd8a0', emissiveIntensity: 1.2, roughness: 0.5 });
  const lampMat = new THREE.MeshStandardMaterial({ color: '#fff4d8', emissive: '#ffd890', emissiveIntensity: 2.2, roughness: 0.4 });
  const faceMat = new THREE.MeshStandardMaterial({ color: '#f4ecd0', emissive: '#ffeab0', emissiveIntensity: 0.9, roughness: 0.5 });

  // Facade materials: four tints of the same window tiles; the windows glow.
  const facades = [0, 1, 2, 3].map(i => {
    const { map, emissive } = facadeTextures(11 + i * 7);
    return new THREE.MeshStandardMaterial({ map, emissiveMap: emissive, emissive: '#ffffff', emissiveIntensity: 0.9, color: ['#e8d8c0', '#c8b8a8', '#d8c0a0', '#b8c0c8'][i], roughness: 0.9 });
  });
  const block = (x0: number, x1: number, z0: number, z1: number, h: number, mat: THREE.Material, parent: THREE.Object3D = statics) => {
    const m = add(parent, facadeBox(x1 - x0, h, z1 - z0), mat, (x0 + x1) / 2, h / 2, (z0 + z1) / 2);
    // A cornice and a flat roof.
    add(parent, B(x1 - x0 + 0.5, 0.35, z1 - z0 + 0.5), stone, (x0 + x1) / 2, h + 0.17, (z0 + z1) / 2).castShadow = false;
    return m;
  };

  // ------------------------------------------------------------ the ground
  const ground = add(statics, B(900, 0.2, 900), asphalt, 0, -0.1, 0); ground.castShadow = false;
  const patch = (x0: number, x1: number, z0: number, z1: number, mat: THREE.Material, y = 0.006) => { const m = add(statics, B(x1 - x0, 0.02, z1 - z0), mat, (x0 + x1) / 2, y, (z0 + z1) / 2); m.castShadow = false; return m; };
  patch(-44, 44, -80, 6, cobbles, 0.008); // the square and the stretch behind the barrier
  patch(-14, 14, 4.2, 6, pavement, 0.012); // the pavement in front of the Aurora
  patch(-24, -21.5, 6, 40, pavement, 0.012); patch(21.5, 24, 6, 40, pavement, 0.012);
  patch(-14, -11.5, 30, 40, pavement, 0.012); patch(11.5, 14, 30, 40, pavement, 0.012);

  // ------------------------------------------------------------ buildings
  // The Aurora (1928): seven floors, plaster and the warm windows of 28 homes.
  block(AURORA.x0, AURORA.x1, AURORA.z0, AURORA.z1, ROOF_Y, facades[0]);
  block(WEST_BLOCK.x0, WEST_BLOCK.x1, WEST_BLOCK.z0, WEST_BLOCK.z1, 20, facades[1]);
  block(EAST_BLOCK.x0, EAST_BLOCK.x1, EAST_BLOCK.z0, EAST_BLOCK.z1, 21, facades[2]);
  // The city beyond: blocks all round the square and behind the crowd.
  const far = ([
    [-110, -44, -90, -41, 26], [-110, -44, -41, 6, 22], [44, 110, -90, -41, 24], [44, 110, -41, 6, 28],
    [-60, -30, -150, -96, 30], [-24, 24, -160, -100, 18], [30, 60, -150, -96, 34], [-110, -60, -150, -96, 22], [60, 110, -150, -96, 26],
    [-110, -44, 6, 70], [44, 110, 6, 70], [-24, -14, 44, 80], [-10, 10, 44, 80], [14, 24, 44, 80],
  ] as number[][]).map(b => (b.length === 4 ? [b[0], b[1], b[2], b[3], 18 + Math.floor(rnd() * 14)] : b));
  far.forEach(([x0, x1, z0, z1, h], i) => block(x0, x1, z0, z1, h, facades[i % 4]));
  // Rooftop details on the distant blocks (water tanks, antennas).
  for (let i = 0; i < 18; i++) {
    const b = far[i % far.length];
    add(statics, C(0.08, 0.08, 4, 6), metal, b[0] + 4 + rnd() * (b[1] - b[0] - 8), b[4] + 2, b[2] + 4 + rnd() * (b[3] - b[2] - 8)).castShadow = false;
  }

  // The portal of the Aurora: a stone frame, a wooden door, its sign.
  add(statics, B(3.2, 3.4, 0.3), stone, 0, 1.7, AURORA.z0 + 0.12).castShadow = false;
  add(statics, B(2.2, 2.7, 0.08), tableWood, 0, 1.35, AURORA.z0 - 0.04).castShadow = false;
  add(statics, B(2.0, 0.06, 0.04), gold, 0, 2.45, AURORA.z0 - 0.09).castShadow = false;
  const auroraSign = add(statics, new THREE.PlaneGeometry(3.4, 0.6), new THREE.MeshStandardMaterial({ map: sign('EDIFICIO AURORA · 1928', '#2a2018', '#f0dca0'), emissive: '#ffffff', emissiveMap: sign('EDIFICIO AURORA · 1928', '#2a2018', '#f0dca0'), emissiveIntensity: 0.35 }), 0, 3.75, AURORA.z0 - 0.12, Math.PI);
  auroraSign.castShadow = false;
  // A canopy over the door (above head height).
  add(statics, B(4, 0.12, 1.4), dark, 0, 3.2, AURORA.z0 - 0.7).castShadow = false;
  // The fruit shop of Félix on the corner of the calle de la Luna: lit window, awning, sign.
  add(statics, B(9, 2.6, 0.1), shopGlow, 30, 1.5, EAST_BLOCK.z0 - 0.05).castShadow = false;
  for (let k = 0; k < 9; k++) { const s = add(statics, B(1, 0.08, 1.4), k % 2 ? std('#2a6a3a', 0.8) : white, 25.5 + k, 3.1, EAST_BLOCK.z0 - 0.7); s.rotation.x = -0.25; s.castShadow = false; }
  const shopSign = sign('FRUTERÍA FÉLIX · 24 H', '#1a3a22', '#f4f0c8');
  add(statics, new THREE.PlaneGeometry(6, 0.8), new THREE.MeshStandardMaterial({ map: shopSign, emissive: '#ffffff', emissiveMap: shopSign, emissiveIntensity: 0.6 }), 30, 3.9, EAST_BLOCK.z0 - 0.08, Math.PI).castShadow = false;
  // Shopfronts along the calle de la Luna and the calle del Olmo.
  for (const [x, z, ry] of [[EAST_BLOCK.x0 - 0.05, 16, -Math.PI / 2], [EAST_BLOCK.x0 - 0.05, 30, -Math.PI / 2], [WEST_BLOCK.x1 + 0.05, 14, Math.PI / 2], [WEST_BLOCK.x1 + 0.05, 26, Math.PI / 2]] as const) {
    add(statics, new THREE.PlaneGeometry(6, 2.4), shopGlow, x, 1.4, z, ry).castShadow = false;
  }

  // ------------------------------------------------------------ the tower
  // Torre del Reloj (1866): a stone shaft, the clock stage with four glowing
  // faces, the open belfry with la Rosario and a slate spire.
  const tower = new THREE.Group();
  const tx = (TOWER.x0 + TOWER.x1) / 2, tz = (TOWER.z0 + TOWER.z1) / 2, tw = TOWER.x1 - TOWER.x0;
  tower.position.set(tx, 0, tz);
  statics.add(tower);
  add(tower, B(tw, 1.2, tw), stone, 0, 0.6);
  add(tower, B(tw - 0.6, 28, tw - 0.6), stone, 0, 15);
  for (const y of [8, 16, 24]) add(tower, B(tw - 0.2, 0.4, tw - 0.2), stone, 0, y).castShadow = false;
  add(tower, B(tw, 7, tw), stone, 0, 32.5); // the clock stage, 29–36
  add(tower, B(tw + 0.4, 0.5, tw + 0.4), stone, 0, 36.2);
  // Belfry: four corner piers and a roof slab, open arches between them.
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(tower, B(1.4, 5, 1.4), stone, a * (tw / 2 - 0.7), 39, b * (tw / 2 - 0.7));
  add(tower, B(tw + 0.2, 0.6, tw + 0.2), stone, 0, 41.8);
  const spire = add(tower, new THREE.ConeGeometry(tw * 0.62, 9, 4), std('#3a4048', 0.6, 0.2), 0, 46.6); spire.rotation.y = Math.PI / 4;
  add(tower, C(0.05, 0.05, 2.2, 6), bronze, 0, 52.2);
  // The door of the tower and its plaque, facing the square.
  add(tower, B(1.8, 2.8, 0.1), tableWood, 0, 1.4, tw / 2 + 0.02).castShadow = false;
  const plaque = sign('TORRE DEL RELOJ\n1866', '#5a4a2a', '#f0e0b0');
  add(tower, new THREE.PlaneGeometry(1.6, 0.8), new THREE.MeshStandardMaterial({ map: plaque, roughness: 0.4, metalness: 0.4 }), -2.6, 2.2, tw / 2 + 0.02).castShadow = false;
  // La Rosario, hanging in the middle of the belfry.
  const bellPivot = new THREE.Group(); bellPivot.position.set(0, 41.2, 0); tower.add(bellPivot); keep.push(bellPivot);
  const bellGeo = new THREE.LatheGeometry([[0, 0], [0.5, -0.1], [0.75, -0.6], [0.95, -1.5], [1.25, -1.9], [1.3, -2.0], [0, -2.0]].map(([x, y]) => new THREE.Vector2(x, y)), 18);
  add(bellPivot, bellGeo, bronze);
  add(bellPivot, new THREE.SphereGeometry(0.18, 10, 8), dark, 0, -1.95);
  // The four faces, each with an hour and a minute hand.
  const hands: { hour: THREE.Object3D; minute: THREE.Object3D }[] = [];
  const handMat = std('#141414', 0.5, 0.4);
  for (let f = 0; f < 4; f++) {
    const face = new THREE.Group();
    face.rotation.y = f * Math.PI / 2;
    tower.add(face);
    const off = tw / 2 + 0.06;
    add(face, C(2.75, 2.75, 0.12, 40), stone, 0, 33, off - 0.02).rotation.x = Math.PI / 2;
    const disc = add(face, new THREE.CircleGeometry(2.5, 48), faceMat, 0, 33, off + 0.05); disc.castShadow = false;
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      const mark = add(face, B(0.1, k % 3 ? 0.3 : 0.5, 0.02), handMat, Math.sin(a) * 2.15, 33 + Math.cos(a) * 2.15, off + 0.07); mark.rotation.z = -a; mark.castShadow = false;
    }
    const hour = new THREE.Group(); hour.position.set(0, 33, off + 0.1); face.add(hour);
    add(hour, B(0.16, 1.4, 0.03), handMat, 0, 0.6).castShadow = false;
    const minute = new THREE.Group(); minute.position.set(0, 33, off + 0.13); face.add(minute);
    add(minute, B(0.1, 2.1, 0.03), handMat, 0, 0.95).castShadow = false;
    add(face, new THREE.SphereGeometry(0.14, 10, 8), gold, 0, 33, off + 0.15).castShadow = false;
    hands.push({ hour, minute }); keep.push(hour, minute);
  }
  // Floodlights on the tower from the four corners of the base.
  const towerLight = new THREE.SpotLight('#ffe0b0', opts.low ? 0 : 300, 60, 0.5, 0.6, 1.4);
  towerLight.position.set(tx, 1, tz + 14); towerLight.target.position.set(tx, 26, tz); world.add(towerLight, towerLight.target);

  // ------------------------------------------------------------ the square
  // The fountain: a round stone basin with water and a jet.
  const fx = (FOUNTAIN.x0 + FOUNTAIN.x1) / 2, fz = (FOUNTAIN.z0 + FOUNTAIN.z1) / 2, fr = (FOUNTAIN.x1 - FOUNTAIN.x0) / 2;
  add(statics, C(fr, fr, 0.7, 28), stone, fx, 0.35, fz);
  add(statics, C(fr - 0.25, fr - 0.25, 0.04, 28), water, fx, 0.6, fz).castShadow = false;
  add(statics, C(0.35, 0.5, 1.6, 12), stone, fx, 1.1, fz);
  add(statics, C(0.9, 0.3, 0.25, 16), stone, fx, 1.95, fz);
  // The crowd barrier and the city behind it.
  for (let x = -43; x <= 43; x += 2.2) {
    const g = new THREE.Group(); g.position.set(x, 0, BARRIER_Z - 0.2); statics.add(g);
    add(g, B(2.1, 0.05, 0.05), metal, 0, 1.05).castShadow = false; add(g, B(2.1, 0.05, 0.05), metal, 0, 0.25).castShadow = false;
    for (let k = -4; k <= 4; k++) add(g, C(0.015, 0.015, 0.8, 4), metal, k * 0.24, 0.65, 0).castShadow = false;
    for (const s of [-1, 1]) { const foot = add(g, B(0.05, 0.05, 0.6), metal, s * 1.0, 0.03, 0); foot.castShadow = false; }
  }

  // ------------------------------------------------------------ furniture
  for (const item of FURNITURE) {
    const g = new THREE.Group();
    const onRoof = item.floor === 'azotea';
    g.position.set(item.x, 0, item.z);
    g.rotation.y = -(item.rot ?? 0) * Math.PI / 2;
    (onRoof ? roof : statics).add(g);
    const { w, d } = item;
    switch (item.type) {
      case 'ambulance': {
        add(g, B(w, 1.9, d * 0.68), white, 0, 1.45, -d * 0.16);
        add(g, B(w, 1.3, d * 0.3), white, 0, 1.15, d * 0.34);
        add(g, B(w - 0.1, 0.5, 0.04), glassMat, 0, 1.55, d / 2 + 0.01).castShadow = false;
        add(g, B(w + 0.02, 0.25, d * 0.66), std('#e0402a', 0.6), 0, 1.2, -d * 0.16).castShadow = false;
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const wh = add(g, C(0.4, 0.4, 0.3, 14), dark, a * (w / 2 - 0.1), 0.4, b * (d / 2 - 0.9)); wh.rotation.z = Math.PI / 2; }
        const blue = new THREE.MeshBasicMaterial({ color: '#2a6aff', toneMapped: false }), amber = new THREE.MeshBasicMaterial({ color: '#ff9a20', toneMapped: false });
        const l1 = add(g, B(0.4, 0.14, 0.2), blue, -0.6, 2.47, -d * 0.16 + d * 0.3); const l2 = add(g, B(0.4, 0.14, 0.2), amber, 0.6, 2.47, -d * 0.16 + d * 0.3);
        anim.beacons.push(l1, l2); keep.push(l1, l2);
        break;
      }
      case 'crates': for (let k = 0; k < 5; k++) { add(g, B(1.1, 0.5, 1.1), wood, -w / 2 + 0.6 + k * 1.2, 0.25, 0); add(g, new THREE.SphereGeometry(0.42, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), k % 2 ? std('#5a2a5a', 0.5) : std('#9ab84a', 0.5), -w / 2 + 0.6 + k * 1.2, 0.48, 0).scale.y = 0.4; } break;
      case 'van': {
        add(g, B(w, 1.9, d), white, 0, 1.3, 0); add(g, B(0.04, 0.7, d - 0.3), glassMat, w / 2 + 0.01, 1.7, 0).castShadow = false;
        const vs = sign('RADIO MONTECLARO', '#c8202a', '#ffffff');
        for (const s of [-1, 1]) add(g, new THREE.PlaneGeometry(2.6, 0.6), new THREE.MeshBasicMaterial({ map: vs }), -0.4, 1.5, s * (d / 2 + 0.01), s > 0 ? 0 : Math.PI).castShadow = false;
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const wh = add(g, C(0.38, 0.38, 0.25, 14), dark, a * (w / 2 - 0.7), 0.38, b * (d / 2)); wh.rotation.x = Math.PI / 2; }
        add(g, C(0.04, 0.04, 2.2, 6), metal, -1.2, 3.3, 0); add(g, new THREE.SphereGeometry(0.4, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), white, -1.2, 4.3, 0).rotation.x = Math.PI / 3;
        break;
      }
      case 'bench': add(g, B(w, 0.06, d), wood, 0, 0.42); add(g, B(w, 0.4, 0.05), wood, 0, 0.66, -d / 2 + 0.03); for (const s of [-1, 1]) add(g, B(0.06, 0.42, d), metal, s * (w / 2 - 0.15), 0.21, 0); break;
      case 'lamp': {
        add(g, C(0.07, 0.1, 4.2, 8), black, 0, 2.1);
        add(g, B(0.5, 0.06, 0.06), black, 0.2, 4.15, 0);
        add(g, new THREE.SphereGeometry(0.2, 12, 8), lampMat, 0.42, 4.0, 0).castShadow = false;
        break;
      }
      case 'dummy': {
        // The año viejo: two metres of newspaper and old clothes on a chair, with its «2026» sign.
        add(g, B(0.6, 0.06, 0.6), wood, 0, 0.46); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.05, 0.46, 0.05), wood, a * 0.26, 0.23, b * 0.26);
        add(g, B(0.6, 0.5, 0.06), wood, 0, 0.75, -0.28);
        const suit = std('#4a3a2a', 0.95), paper = std('#d8d0b8', 0.95);
        add(g, B(0.56, 0.8, 0.34), suit, 0, 0.92, -0.02);
        for (const s of [-1, 1]) { add(g, B(0.18, 0.18, 0.6), std('#2a2a3a', 0.95), s * 0.15, 0.58, 0.28); add(g, B(0.16, 0.5, 0.16), std('#2a2a3a', 0.95), s * 0.15, 0.25, 0.55); add(g, B(0.15, 0.6, 0.15), suit, s * 0.36, 0.95, 0.02).rotation.z = s * 0.2; }
        add(g, new THREE.SphereGeometry(0.22, 12, 10), paper, 0, 1.5, 0);
        add(g, C(0.25, 0.25, 0.04, 14), std('#2a2a2a', 0.9), 0, 1.66, 0); add(g, C(0.15, 0.16, 0.18, 14), std('#2a2a2a', 0.9), 0, 1.76, 0);
        add(g, B(0.22, 0.04, 0.05), std('#e8e8e8', 0.9), 0, 1.44, 0.2).castShadow = false; // the bushy eyebrows everybody recognises
        const tag = sign('2026', '#f4f0e0', '#1a1a1a', 256, 128, 'Arial, sans-serif');
        add(g, new THREE.PlaneGeometry(0.46, 0.23), new THREE.MeshBasicMaterial({ map: tag }), 0, 1.05, 0.19).castShadow = false;
        break;
      }
      // ---- the roof.
      case 'stage': {
        add(g, B(w, 0.5, d), tableWood, 0, 0.25);
        add(g, B(w, 0.02, d), redCloth, 0, 0.51).castShadow = false;
        for (const s of [-1, 1]) add(g, B(0.25, 3.6, 0.25), metal, s * (w / 2 - 0.15), 2.3, -d / 2 + 0.2);
        add(g, B(w, 0.25, 0.25), metal, 0, 4.1, -d / 2 + 0.2);
        const banner = sign('ADIÓS 2026 · HOLA 2027', '#1a1a3a', '#f4d870', 1024, 128);
        add(g, new THREE.PlaneGeometry(w - 0.6, 0.62), new THREE.MeshStandardMaterial({ map: banner, emissive: '#ffffff', emissiveMap: banner, emissiveIntensity: 0.5, side: THREE.DoubleSide }), 0, 3.65, -d / 2 + 0.22).castShadow = false;
        add(g, C(0.02, 0.02, 1.4, 6), metal, 0, 1.2, d / 2 - 0.5); add(g, new THREE.SphereGeometry(0.05, 8, 6), black, 0, 1.92, d / 2 - 0.5);
        break;
      }
      case 'djbooth': {
        add(g, B(w, 1.0, d), black, 0, 0.5);
        const front = sign('DJ TITO', '#0e0e14', '#40d0ff', 512, 128, 'Arial, sans-serif');
        add(g, new THREE.PlaneGeometry(w - 0.2, 0.5), new THREE.MeshBasicMaterial({ map: front }), 0, 0.55, d / 2 + 0.01).castShadow = false;
        for (const s of [-1, 1]) add(g, C(0.18, 0.18, 0.04, 18), dark, s * 0.6, 1.02, 0);
        const laptop = add(g, B(0.4, 0.02, 0.3), metal, 0, 1.02, -0.1); laptop.castShadow = false;
        add(g, B(0.4, 0.28, 0.02), black, 0, 1.16, -0.25).rotation.x = -0.25;
        for (const s of [-1, 1]) { add(g, B(0.5, 1.3, 0.45), black, s * (w / 2 + 0.3), 0.65, -0.1); add(g, C(0.16, 0.16, 0.02, 16), dark, s * (w / 2 + 0.3), 0.9, 0.13).rotation.x = Math.PI / 2; }
        break;
      }
      case 'bar': {
        add(g, B(w, 1.05, d), tableWood, 0, 0.52);
        add(g, B(w + 0.06, 0.04, d + 0.06), cloth, 0, 1.06).castShadow = false;
        for (let k = 0; k < 3; k++) { add(g, C(0.22, 0.16, 0.14, 14), terracotta, 0, 1.15, -1.5 + k * 1.5); add(g, C(0.2, 0.2, 0.02, 14), std('#6a4a2a', 0.9), 0, 1.22, -1.5 + k * 1.5).castShadow = false; }
        for (let k = 0; k < 6; k++) add(g, C(0.04, 0.045, 0.32, 8), k % 2 ? std('#1a4a2a', 0.2) : std('#d8c070', 0.3), 0.25, 1.24, -2.2 + k * 0.3 + (k > 2 ? 2.4 : 0)).castShadow = false;
        break;
      }
      case 'gifts': {
        add(g, B(w, 0.04, d), tableWood, 0, 0.76); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.05, 0.74, 0.05), tableWood, a * (w / 2 - 0.08), 0.37, b * (d / 2 - 0.08));
        add(g, B(w + 0.1, 0.02, d + 0.1), redCloth, 0, 0.79).castShadow = false;
        const papers = ['#c8a070', '#b88a5a', '#d8b888'];
        for (let k = 0; k < 7; k++) { const s = 0.2 + (k % 3) * 0.08; add(g, B(s, s, s), std(papers[k % 3], 0.95), -w / 2 + 0.3 + k * 0.38, 0.8 + s / 2, (k % 2 ? 0.2 : -0.2)); }
        for (let k = 0; k < 6; k++) add(g, B(0.22, 0.03, 0.16), std('#f4d020', 0.9), 0.9 + (k % 2) * 0.1, 0.83 + Math.floor(k / 2) * 0.03, -0.1).castShadow = false; // yellow for luck
        break;
      }
      case 'pots': {
        for (const [a, b, s] of [[-0.6, -0.6, 0.45], [0.6, -0.6, 0.38], [-0.6, 0.6, 0.4]] as const) { add(g, C(s, s * 0.75, s * 1.2, 14), terracotta, a, s * 0.6, b); add(g, new THREE.IcosahedronGeometry(s * 0.9, 1), leaf, a, s * 1.45, b).scale.y = 0.6; }
        add(g, C(0.55, 0.42, 0.7, 16), terracotta, 0.6, 0.35, 0.6);
        add(g, C(0.05, 0.07, 1.2, 6), std('#4a3a2a', 0.9), 0.6, 1.2, 0.6);
        add(g, new THREE.IcosahedronGeometry(0.65, 1), leaf, 0.6, 2.0, 0.6);
        for (let k = 0; k < 6; k++) add(g, new THREE.SphereGeometry(0.06, 8, 6), lemon, 0.6 + Math.sin(k) * 0.5, 1.8 + (k % 3) * 0.2, 0.6 + Math.cos(k) * 0.5).castShadow = false;
        break;
      }
      case 'chair': {
        const wicker = std('#c8a060', 0.95);
        add(g, B(0.52, 0.06, 0.52), wicker, 0, 0.44); add(g, B(0.52, 0.6, 0.06), wicker, 0, 0.76, -0.24);
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.04, 0.44, 0.04), wicker, a * 0.22, 0.22, b * 0.22);
        break;
      }
      case 'pole': add(g, C(0.05, 0.06, 2.1, 8), metal, 0, 1.05); break;
      case 'washline': add(g, B(w, 0.012, 0.012), white, 0, 1.92).castShadow = false; break;
      case 'tank': {
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, B(0.15, 1.2, 0.15), metal, a * (w / 2 - 0.3), 0.6, b * (d / 2 - 0.3));
        add(g, C(w / 2 - 0.05, w / 2 - 0.05, 2.4, 22), tin, 0, 2.4);
        add(g, C(w / 2, w / 2 - 0.4, 0.4, 22), tin, 0, 3.8);
        break;
      }
      case 'crate': add(g, B(w, 0.44, d), wood, 0, 0.22); break;
      case 'washer': add(g, B(w, 0.85, d), white, 0, 0.42); add(g, C(0.22, 0.22, 0.02, 20), glassMat, 0, 0.5, d / 2 + 0.01).rotation.x = Math.PI / 2; break;
      case 'longtable': {
        add(g, B(w, 0.05, d), tableWood, 0, 0.74);
        for (const a of [-1, 0, 1]) for (const b of [-1, 1]) add(g, B(0.06, 0.72, 0.06), tableWood, a * (w / 2 - 0.2), 0.36, b * (d / 2 - 0.1));
        add(g, B(w + 0.1, 0.01, d + 0.2), cloth, 0, 0.775).castShadow = false;
        for (let k = 0; k < 8; k++) {
          const x = -w / 2 + 0.6 + k * 0.95;
          add(g, C(0.035, 0.04, 0.3, 8), k % 2 ? std('#2a5a2a', 0.2) : std('#c8a020', 0.3), x, 0.93, 0).castShadow = false; // sidra and cava
          add(g, C(0.05, 0.04, 0.1, 10), std('#e8f0f0', 0.1, 0, { transparent: true, opacity: 0.6 }), x + 0.3, 0.83, 0.3).castShadow = false;
          add(g, C(0.05, 0.04, 0.1, 10), std('#e8f0f0', 0.1, 0, { transparent: true, opacity: 0.6 }), x + 0.3, 0.83, -0.3).castShadow = false;
        }
        for (let k = 0; k < 3; k++) add(g, B(0.3, 0.05, 0.12), std('#d8b070', 0.7), -2 + k * 2, 0.8, 0.05).castShadow = false; // turrón
        break;
      }
      case 'hut': {
        add(g, B(w, 2.7, d), plaster, 0, 1.35);
        add(g, B(w + 0.3, 0.15, d + 0.3), dark, 0, 2.78);
        add(g, B(0.06, 2.1, 1.1), tableWood, -w / 2 - 0.02, 1.05, 27.8 - item.z).castShadow = false;
        const es = sign('ESCALERA', '#1a3a22', '#f4f0c8', 256, 64, 'Arial, sans-serif');
        add(g, new THREE.PlaneGeometry(0.9, 0.22), new THREE.MeshBasicMaterial({ map: es }), -w / 2 - 0.05, 2.35, 27.8 - item.z, -Math.PI / 2).castShadow = false;
        add(g, new THREE.SphereGeometry(0.1, 8, 6), lampMat, -w / 2 - 0.15, 2.5, 27.8 - item.z - 0.8).castShadow = false;
        break;
      }
      case 'bucket': add(g, C(0.2, 0.16, 0.36, 14), std('#2a6ab8', 0.5), 0, 0.18); add(g, C(0.18, 0.18, 0.01, 14), water, 0, 0.33).castShadow = false; break;
      case 'antenna': add(g, C(0.04, 0.05, 3.2, 6), metal, 0, 1.6); for (const y of [2.4, 2.8, 3.1]) add(g, B(1.0, 0.03, 0.03), metal, 0, y, 0).castShadow = false; break;
      default: break;
    }
  }

  // The roof: the floor, the low wall round the edge with its railing over the square, the laundry shed.
  const roofSlab = add(roof, B(AURORA.x1 - AURORA.x0, 0.06, AURORA.z1 - AURORA.z0), roofFloor, 0, 0.0, (AURORA.z0 + AURORA.z1) / 2); roofSlab.position.x = (AURORA.x0 + AURORA.x1) / 2; roofSlab.castShadow = false;
  const parapet = (x0: number, z0: number, x1: number, z1: number) => add(roof, B(Math.max(0.3, x1 - x0), 1.0, Math.max(0.3, z1 - z0)), brick, (x0 + x1) / 2, 0.5, (z0 + z1) / 2);
  parapet(AURORA.x0, AURORA.z0, AURORA.x1, AURORA.z0 + 0.3); parapet(AURORA.x0, AURORA.z1 - 0.3, AURORA.x1, AURORA.z1);
  parapet(AURORA.x0, AURORA.z0, AURORA.x0 + 0.3, AURORA.z1); parapet(AURORA.x1 - 0.3, AURORA.z0, AURORA.x1, AURORA.z1);
  // The railing on top of the wall that looks over the square.
  add(roof, B(AURORA.x1 - AURORA.x0, 0.05, 0.05), metal, 0, 1.25, AURORA.z0 + 0.15).castShadow = false;
  for (let x = AURORA.x0 + 0.5; x < AURORA.x1; x += 1.2) add(roof, C(0.02, 0.02, 0.25, 4), metal, x, 1.12, AURORA.z0 + 0.15).castShadow = false;
  for (const [x0, z0, x1, z1] of WALLS.filter(w => w[5] === 'azotea')) add(roof, B(Math.abs(x1 - x0) || 0.3, 2.4, Math.abs(z1 - z0) || 0.3), plaster, (x0 + x1) / 2, 1.2, (z0 + z1) / 2);
  add(roof, B(SHED.x1 - SHED.x0 + 0.4, 0.1, SHED.z1 - SHED.z0 + 0.3), tin, (SHED.x0 + SHED.x1) / 2, 2.45, (SHED.z0 + SHED.z1) / 2);
  add(roof, new THREE.SphereGeometry(0.08, 8, 6), lampMat, -11.8, 2.3, 8.4).castShadow = false;
  void TANK; void HUT;

  // ------------------------------------------------------------ the wall of wishes
  // Papers pegged on the old washing line: one for every circle played.
  const papers: THREE.Mesh[] = [];
  const pastel = ['#f8e8a0', '#f8c8c8', '#c8e8f8', '#d8f0c0', '#f0d0f0', '#fff4e0'];
  for (let i = 0; i < 17; i++) {
    const x = -3.0 + (i + 0.5) * (7.0 / 17);
    const p = add(roof, new THREE.PlaneGeometry(0.28, 0.36), std(pastel[i % pastel.length], 0.95, 0, { side: THREE.DoubleSide }), x, 1.7, 16, (i % 2 ? 0.08 : -0.08));
    p.castShadow = false; p.visible = false;
    add(roof, B(0.03, 0.08, 0.02), std(['#e04040', '#40a0e0', '#40c060'][i % 3], 0.6), x, 1.9, 16).castShadow = false;
    papers.push(p); keep.push(p);
  }

  // ------------------------------------------------------------ string lights
  // Garlands over the streets, round the square and across the roof party.
  const bulbs: THREE.Vector3[] = [];
  const cables: THREE.Vector3[][] = [];
  const garland = (a: THREE.Vector3, b: THREE.Vector3, drop: number, n: number) => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= n; i++) { const t = i / n; const p = a.clone().lerp(b, t); p.y -= Math.sin(t * Math.PI) * drop; pts.push(p); if (i > 0 && i < n) bulbs.push(p.clone().setY(p.y - 0.07)); }
    cables.push(pts);
  };
  for (const z of [10, 18, 26, 34]) { garland(new THREE.Vector3(14, 6, z), new THREE.Vector3(24, 6, z), 0.8, 14); garland(new THREE.Vector3(-24, 6, z), new THREE.Vector3(-14, 6, z), 0.8, 14); }
  garland(new THREE.Vector3(-24, 7, 6), new THREE.Vector3(-4.5, 9, -25.5), 1.6, 30);
  garland(new THREE.Vector3(24, 7, 6), new THREE.Vector3(4.5, 9, -25.5), 1.6, 30);
  garland(new THREE.Vector3(-44, 7, -20), new THREE.Vector3(-4.5, 9, -30), 1.8, 34);
  garland(new THREE.Vector3(44, 7, -20), new THREE.Vector3(4.5, 9, -30), 1.8, 34);
  const R = ROOF_Y;
  garland(new THREE.Vector3(-13.8, R + 2.6, 12), new THREE.Vector3(13.8, R + 2.6, 12), 0.5, 30);
  garland(new THREE.Vector3(-13.8, R + 2.6, 20), new THREE.Vector3(9, R + 2.6, 20), 0.5, 26);
  garland(new THREE.Vector3(-4.9, R + 4.3, 7), new THREE.Vector3(-13.8, R + 2.6, 29.8), 0.8, 26);
  garland(new THREE.Vector3(4.9, R + 4.3, 7), new THREE.Vector3(9, R + 2.8, 26), 0.8, 22);
  garland(new THREE.Vector3(-13.8, R + 2.6, 24), new THREE.Vector3(9, R + 2.8, 28.5), 0.5, 26);
  for (const pts of cables) statics.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#2b241d' })));
  const bulbMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), bulbs.length);
  const bulbColors = ['#ffd27a', '#ff6a6a', '#7ad0ff', '#9aff8a', '#ffb0f0', '#ffd27a'].map(c => new THREE.Color(c).multiplyScalar(1.6));
  const m4 = new THREE.Matrix4();
  bulbs.forEach((p, i) => { m4.makeTranslation(p.x, p.y, p.z); bulbMesh.setMatrixAt(i, m4); bulbMesh.setColorAt(i, bulbColors[i % bulbColors.length]); });
  bulbMesh.frustumCulled = false; world.add(bulbMesh);

  // ------------------------------------------------------------ lights
  const lamps: { light: THREE.PointLight; base: number }[] = [];
  const lampSpots: [number, number, number, string, number, number][] = [
    [0, 3.6, 3.6, '#ffd8a0', 14, 14], [30, 3, 3, '#ffe8c0', 16, 14], [-10, 4, -3, '#ffd890', 12, 16], [10, 4, -3, '#ffd890', 12, 16],
    [0, R + 3.5, 10, '#ffb070', 14, 14], [0, R + 3, 22, '#ffd8a0', 14, 14], [-10, R + 2.6, 16, '#ffd8a0', 10, 12], [9, R + 2.6, 22, '#ffd8a0', 9, 12],
    [-20, 4, 30, '#ffd890', 10, 16], [19, 4, 20, '#ffd890', 10, 16],
  ];
  for (const [x, y, z, color, intensity, range] of lampSpots) {
    if (opts.low && intensity < 12) continue;
    const l = new THREE.PointLight(color, intensity, range, 1.6);
    l.position.set(x, y, z); world.add(l); lamps.push({ light: l, base: intensity });
  }
  const ambulanceLight = new THREE.PointLight('#3a6aff', 0, 9, 1.8); ambulanceLight.position.set(26, 2.8, -10); world.add(ambulanceLight);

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
    const look = talk ? CROWD_LOOKS[i] : { ...(c.floor === 'azotea' ? PARTY[i % PARTY.length] : STREET[i % STREET.length]), seed: 700 + i * 7 };
    const person = makePerson(look, c.pose, { seat: c.seat, mood: c.mood });
    person.root.position.set(c.x, yOf(c.floor) + (c.y ?? 0) + seatLift(c.seat), c.z); person.root.rotation.y = c.heading;
    world.add(person.root);
    npcs.push({ person, floor: c.floor, x: c.x, z: c.z, y: c.y ?? 0, heading: c.heading, baseMood: c.mood ?? 'neutral', seated: Boolean(c.seat), talk: talk ? String(i) : undefined, key: talk ? undefined : `nochevieja-${i}`, body: look.body, seed: (talk ? 300 : 500) + i });
  });
  crowd(CROWD, true);
  crowd(FILLERS, false);
  const movers: Mover[] = [];
  WALKERS.forEach((walker, i) => {
    const person = makePerson(walker.look as Look, 'stand', {});
    if (walker.carry) {
      // A tray of glasses and turrón held in front of the chest.
      const tray = new THREE.Group(); tray.position.set(0, 1.0, 0.34); person.root.add(tray);
      add(tray, B(0.5, 0.03, 0.34), metal).castShadow = false;
      for (let k = 0; k < 4; k++) add(tray, C(0.04, 0.03, 0.12, 8), std('#e8f0f0', 0.1, 0, { transparent: true, opacity: 0.7 }), -0.15 + (k % 2) * 0.3, 0.08, -0.07 + Math.floor(k / 2) * 0.14).castShadow = false;
    }
    world.add(person.root);
    movers.push({ walker, floor: walker.floor, person, offset: i * 13.7, x: walker.path[0][0], z: walker.path[0][1], body: (walker.look as Look).body, seed: 900 + i * 3, key: `paseo-${i}` });
  });

  const spots = SCENES.map(s => { const spot = buildSpot(s.id, s.floor, s.spot.x, s.spot.z); world.add(spot.group); return spot; });
  // The stairs: an amber circle with a sign, up at the portal, down by the hut.
  for (const l of LIFTS) {
    const spot = buildSpot(l.id, l.floor, l.x, l.z, '#ffc860');
    spot.gem.visible = false;
    const label = sign(l.to === 'azotea' ? '↑ AZOTEA' : '↓ PLAZA', '#2a2010', '#ffd890', 256, 96, 'Arial, sans-serif');
    const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: label, transparent: true, depthTest: true, toneMapped: false }));
    tag.scale.set(1.2, 0.45, 1); tag.position.y = 2.4; spot.group.add(tag);
    world.add(spot.group);
    anim.lifts.push(spot);
  }

  // ------------------------------------------------------------ the city behind the barrier
  // Thousands wait in the square for the chimes: simple bodies, instanced,
  // more of them as midnight comes.
  const CROWD_MAX = opts.low ? 500 : 1400;
  const bodyGeo = new THREE.CylinderGeometry(0.2, 0.24, 1.3, 7); bodyGeo.translate(0, 0.65, 0);
  const headGeo = new THREE.SphereGeometry(0.12, 8, 6); headGeo.translate(0, 1.48, 0);
  const crowdBodies = new THREE.InstancedMesh(bodyGeo, std('#ffffff', 0.9), CROWD_MAX);
  const crowdHeads = new THREE.InstancedMesh(headGeo, std('#ffffff', 0.7), CROWD_MAX);
  const coats = ['#2a2a3a', '#5a2a2a', '#2a4a5a', '#3a3a3a', '#6a5a3a', '#7a2a4a', '#1a3a2a', '#c8a040', '#e8e0d0'].map(c => new THREE.Color(c));
  const skins = ['#f0d6c0', '#e2b896', '#c99468', '#a8724e', '#8d5a3c', '#5a3a28'].map(c => new THREE.Color(c));
  const cr = random(1231);
  for (let i = 0; i < CROWD_MAX; i++) {
    // The front rows first, so that a small crowd still lines the barrier.
    const row = Math.floor(i / 140), x = -43 + cr() * 86, z = BARRIER_Z - 0.9 - row * 1.1 - cr() * 0.8;
    const s = 0.9 + cr() * 0.2;
    m4.makeRotationY(cr() * Math.PI * 2).scale(new THREE.Vector3(s, s, s)).setPosition(x, 0, z);
    crowdBodies.setMatrixAt(i, m4); crowdHeads.setMatrixAt(i, m4);
    crowdBodies.setColorAt(i, coats[Math.floor(cr() * coats.length)]); crowdHeads.setColorAt(i, skins[Math.floor(cr() * skins.length)]);
  }
  crowdBodies.castShadow = false; crowdHeads.castShadow = false;
  const crowdGroup = new THREE.Group(); crowdGroup.add(crowdBodies, crowdHeads); world.add(crowdGroup);

  // ------------------------------------------------------------ the sky
  const sky = new THREE.Group(); sky.name = 'cielo'; scene.add(sky);
  const dome = skyDome(); sky.add(dome.dome);
  sky.add(stars(opts.low ? 600 : 1500));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: '#f4f0e0', fog: false }));
  moon.position.set(-160, 230, -260); moon.lookAt(0, 0, 0); moon.renderOrder = -2; sky.add(moon);

  // ------------------------------------------------------------ fireworks
  const FW = opts.low ? 1200 : 3200;
  const fwPos = new Float32Array(FW * 3).fill(-1000);
  const fwCol = new Float32Array(FW * 3);
  const fwVel = new Float32Array(FW * 3);
  const fwLife = new Float32Array(FW);
  const fwGeo = new THREE.BufferGeometry();
  fwGeo.setAttribute('position', new THREE.BufferAttribute(fwPos, 3));
  fwGeo.setAttribute('color', new THREE.BufferAttribute(fwCol, 3));
  const fwMat = new THREE.PointsMaterial({ size: 0.9, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false });
  const fireworks = new THREE.Points(fwGeo, fwMat); fireworks.frustumCulled = false; world.add(fireworks);
  let fwNext = 0;
  const palette = ['#ffd27a', '#ff4a4a', '#4ac8ff', '#9aff6a', '#ff7af0', '#ffffff', '#ffb040'].map(c => new THREE.Color(c));
  const flashLight = new THREE.PointLight('#ffd8a0', 0, 160, 1.2); flashLight.position.set(0, 60, -30); world.add(flashLight);
  let flashK = 0;
  const flashTint = new THREE.Color('#ffffff');
  function burst(x: number, y: number, z: number, n: number, speed: number, color: THREE.Color, life = 2.2) {
    for (let k = 0; k < n; k++) {
      const i = fwNext; fwNext = (fwNext + 1) % FW;
      const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u), v = speed * (0.75 + Math.random() * 0.25);
      fwPos.set([x, y, z], i * 3); fwVel.set([Math.cos(a) * r * v, u * v, Math.sin(a) * r * v], i * 3);
      const c = Math.random() < 0.15 ? palette[5] : color;
      fwCol.set([c.r, c.g, c.b], i * 3); fwLife[i] = life * (0.7 + Math.random() * 0.3);
    }
    flashK = Math.max(flashK, Math.min(1, n / 160)); flashTint.copy(color);
  }
  // «2027»: points that fly out from the top of the tower and hold the shape.
  const shape = textPoints('2027', opts.low ? 260 : 520);
  const sPos = new Float32Array(shape.length * 3).fill(-1000);
  const sGeo = new THREE.BufferGeometry(); sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  const sMat = new THREE.PointsMaterial({ size: 1.1, color: '#ffe08a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false });
  const shapePoints = new THREE.Points(sGeo, sMat); shapePoints.frustumCulled = false; world.add(shapePoints);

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
  let phase = 0, chimeAt = -100;
  function setNight(k: number) {
    phase = Number.isFinite(k) ? Math.max(0, Math.min(2, k)) : 0;
    crowdBodies.count = crowdHeads.count = Math.round(CROWD_MAX * (0.2 + 0.8 * Math.min(1, phase)));
  }
  setNight(0);
  function setClock(hhmm: string) {
    const [h, m] = hhmm.split(':').map(Number);
    const minutes = ((h % 12) * 60 + m);
    for (const hand of hands) { hand.minute.rotation.z = -(m / 60) * Math.PI * 2; hand.hour.rotation.z = -(minutes / 720) * Math.PI * 2; }
  }
  setClock('20:47');
  function setWall(n: number) { papers.forEach((p, i) => { p.visible = i < n; }); }
  function chime() { chimeAt = clockNow; }

  function bodies(floor: Floor): Body[] {
    const out: Body[] = [];
    for (const n of npcs) if (n.floor === floor) out.push({ x: n.x, z: n.z, who: n });
    for (const m of movers) if (m.floor === floor) out.push({ x: m.x, z: m.z, who: m });
    return out;
  }

  const wp = new THREE.Vector3();
  const farD = opts.low ? 34 : 52;
  let farTick = 0, nextPop = 6;
  function animate(t: number, dt: number, px: number, pz: number, floor: Floor, camera: THREE.Camera) {
    clockNow = t;
    sky.position.copy(camera.position);
    for (const spot of spots) {
      spot.gem.position.y = 2.3 + Math.sin(t * 2 + spot.group.position.x) * 0.12;
      spot.gem.rotation.y += dt * 1.5;
      // The follow camera can pass right by a gem (2.3 m up): hide it there so it never fills the screen.
      wp.set(spot.group.position.x, spot.group.position.y + spot.gem.position.y, spot.group.position.z);
      spot.gem.visible = wp.distanceToSquared(camera.position) > 1.96;
      spot.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.03);
    }
    for (const l of anim.lifts) l.ring.scale.setScalar(1 + Math.sin(t * 2.4) * 0.05);
    // The ambulance's beacons take turns.
    const on = Math.floor(t * 3) % 2 === 0;
    if (anim.beacons.length === 2) { anim.beacons[0].visible = on; anim.beacons[1].visible = !on; }
    ambulanceLight.intensity = opts.low ? 0 : on ? 6 : 0;
    // The string lights shimmer a little.
    (bulbMesh.material as THREE.MeshBasicMaterial).color.setScalar(0.85 + Math.sin(t * 2.2) * 0.15);
    // La Rosario swings for the twelve chimes (three seconds each).
    const ct = t - chimeAt;
    bellPivot.rotation.x = ct >= 0 && ct < 36 ? Math.sin(ct * Math.PI * 2 / 3) * 0.45 : 0;
    // Petards far away before midnight; the big show over the tower after it.
    if (phase < 2 && t > nextPop) {
      nextPop = t + 5 + Math.random() * 9;
      const a = Math.random() * Math.PI * 2, r = 120 + Math.random() * 80;
      burst(Math.sin(a) * r, 25 + Math.random() * 20, Math.cos(a) * r, 40, 6, palette[Math.floor(Math.random() * 5)], 1.4);
      flashK *= 0.3;
    }
    if (phase >= 2 && ct > 4 && Math.random() < dt * 2.2) {
      burst((Math.random() - 0.5) * 50, 48 + Math.random() * 22, -30 + (Math.random() - 0.5) * 30, 120 + Math.floor(Math.random() * 80), 11 + Math.random() * 5, palette[Math.floor(Math.random() * palette.length)]);
    }
    for (let i = 0; i < FW; i++) {
      if (fwLife[i] <= 0) continue;
      fwLife[i] -= dt;
      const j = i * 3;
      if (fwLife[i] <= 0) { fwPos[j + 1] = -1000; continue; }
      fwVel[j + 1] -= 6 * dt; fwVel[j] *= 0.985; fwVel[j + 1] *= 0.985; fwVel[j + 2] *= 0.985;
      fwPos[j] += fwVel[j] * dt; fwPos[j + 1] += fwVel[j + 1] * dt; fwPos[j + 2] += fwVel[j + 2] * dt;
      const fade = Math.min(1, fwLife[i] / 0.8) * 0.985;
      fwCol[j] *= fade > 0.99 ? 1 : 0.985; fwCol[j + 1] *= fade > 0.99 ? 1 : 0.985; fwCol[j + 2] *= fade > 0.99 ? 1 : 0.985;
    }
    fwGeo.attributes.position.needsUpdate = true; fwGeo.attributes.color.needsUpdate = true;
    flashK = Math.max(0, flashK - dt * 2.5);
    flashLight.intensity = flashK * (opts.low ? 0 : 60);
    flashLight.color.copy(flashTint);
    (dome.material.uniforms.uFlash as { value: number }).value = flashK;
    (dome.material.uniforms.uTint as { value: THREE.Color }).value.copy(flashTint);
    // «2027» every twelve seconds after midnight: fly out, hold, fade.
    if (phase >= 2 && ct > 6) {
      const cyc = (ct - 6) % 12;
      const fly = Math.min(1, cyc / 1.6), ease = 1 - Math.pow(1 - fly, 3);
      for (let i = 0; i < shape.length; i++) {
        const [u, v] = shape[i];
        const jitter = cyc > 1.6 ? Math.sin(t * 9 + i) * 0.08 : 0;
        sPos.set([u * 44 * ease, 52 + (v * 16.5 + 12) * ease - 12 * (1 - ease) + jitter, -32], i * 3);
      }
      sGeo.attributes.position.needsUpdate = true;
      sMat.opacity = cyc < 7 ? Math.min(1, cyc * 1.5) : Math.max(0, 1 - (cyc - 7) / 1.5);
      if (cyc < dt * 1.2) burst(0, 52, -32, 160, 14, palette[0]);
    } else sMat.opacity = 0;
    // The crowd in the square jumps a little when the year changes.
    crowdGroup.position.y = phase >= 2 ? Math.abs(Math.sin(t * 5)) * 0.12 : 0;
    // People who walk.
    for (const m of movers) {
      const at = walkerAt(m.walker, t + m.offset);
      m.x = at.x; m.z = at.z; m.moving = at.moving; m.heading = at.heading;
      const visible = m.floor === floor || floor === 'azotea';
      m.person.root.visible = visible;
      m.person.root.position.set(at.x, yOf(m.floor) + 0.02, at.z);
      m.person.root.rotation.y = at.heading;
      if (visible) animatePerson(m.person, dt, at.moving ? m.walker.speed : 0, false);
    }
    farTick++;
    for (const npc of npcs) {
      const d = Math.max(Math.abs(npc.x - px), Math.abs(npc.z - pz));
      // From the street the party on the roof can't be seen; from the roof the square can.
      npc.person.root.visible = npc.floor === floor ? d < farD : floor === 'azotea' && d < farD * 0.8;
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

  return { npcs, movers, spots, animate, setSceneMood, setNight, setClock, setWall, chime, bodies, say };
}
